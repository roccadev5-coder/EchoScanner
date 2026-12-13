using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using EchoScanner.Core.Models;
using EchoScanner.Detectors;

namespace EchoScanner.UI.Services;

/// <summary>
/// Runs the passive HollowsHunter/PE-sieve memory scanner and converts its
/// summary into Echo findings. Dumping, process termination and suspension are
/// explicitly disabled; only finding metadata is returned to Echo.
/// </summary>
internal sealed class HollowsHunterDetector : IDetector, IScanDiagnostics
{
    private const string ResourceName = "EchoScanner.Embedded/hollows_hunter.exe";
    private const string ExpectedSha256 = "56A58A8BBF2CEC9A5C7C68129E8863AF6181FBDFC25226F1A756ABA66B4707";
    private static readonly TimeSpan ScanTimeout = TimeSpan.FromMinutes(3);

    public string Name => "HollowsHunter memory scan";
    public string Category => "Advanced Memory Scan";
    public ScanCoverage Coverage { get; } = new();

    public async Task<List<Detection>> ScanAsync(IProgress<ScanProgress> progress)
    {
        Coverage.Status = "complete";
        Coverage.Examined = 0;
        Coverage.Skipped = 0;
        Coverage.Notes.Clear();
        Coverage.Notes.Add("Passive PE-sieve memory checks: hollowing, manually mapped/injected images, shellcode, hooks and thread anomalies. Findings are heuristic and need review.");
        Coverage.Notes.Add("No process is killed or suspended, and memory dumps are disabled.");

        var processIds = GetTargetProcessIds(out int truncatedProcesses);
        if (processIds.Count == 0)
        {
            Coverage.Status = "partial";
            Coverage.Notes.Add("No eligible process IDs were available for this scan.");
            return [];
        }
        if (truncatedProcesses > 0)
        {
            Coverage.Status = "partial";
            Coverage.Skipped = truncatedProcesses;
            Coverage.Notes.Add($"The process list exceeded the command-line limit; {truncatedProcesses} process(es) were not included.");
        }

        progress?.Report(new ScanProgress(5, "Preparing advanced memory scan...", Category, ScanPhase.Processes));
        string workDirectory = Path.Combine(Path.GetTempPath(), "EchoScanner-HH-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(workDirectory);
        try
        {
            string scannerPath = Path.Combine(workDirectory, "hollows_hunter.exe");
            await ExtractAndVerifyScannerAsync(scannerPath);

            using var process = new Process
            {
                StartInfo = CreateStartInfo(scannerPath, workDirectory, processIds)
            };

            progress?.Report(new ScanProgress(15, "Checking running process memory...", Category, ScanPhase.Processes));
            if (!process.Start()) throw new InvalidOperationException("HollowsHunter did not start.");

            Task<string> stdoutTask = process.StandardOutput.ReadToEndAsync();
            Task<string> stderrTask = process.StandardError.ReadToEndAsync();
            using var timeout = new CancellationTokenSource(ScanTimeout);
            try
            {
                await process.WaitForExitAsync(timeout.Token);
            }
            catch (OperationCanceledException)
            {
                try { process.Kill(entireProcessTree: true); } catch { }
                try { await process.WaitForExitAsync(); } catch { }
                Coverage.Status = "partial";
                Coverage.Notes.Add($"HollowsHunter reached the {ScanTimeout.TotalMinutes:0}-minute limit; results are incomplete.");
                return [];
            }

            string stdout = await stdoutTask;
            string stderr = await stderrTask;
            JsonDocument report = ExtractReport(stdout)
                ?? throw new InvalidOperationException($"HollowsHunter did not return a readable report (exit {process.ExitCode}). {LimitText(stderr, 240)}");

            using (report)
            {
                JsonElement root = report.RootElement;
                Coverage.Examined = ReadInt(root, "scanned_count");
                Coverage.Skipped += ReadInt(root, "failed_count");
                if (Coverage.Skipped > 0)
                {
                    Coverage.Status = "partial";
                    Coverage.Notes.Add($"HollowsHunter could not fully inspect {Coverage.Skipped} process(es), often due to Windows access restrictions.");
                }
                if (process.ExitCode != 0)
                {
                    Coverage.Status = "partial";
                    Coverage.Notes.Add($"HollowsHunter exited with code {process.ExitCode}; treat coverage as incomplete.");
                }

                var detections = new List<Detection>();
                if (root.TryGetProperty("suspicious", out JsonElement suspicious) && suspicious.ValueKind == JsonValueKind.Array)
                {
                    foreach (JsonElement item in suspicious.EnumerateArray())
                    {
                        var indicators = ReadIndicators(item);
                        if (indicators.Count == 0) continue;

                        int pid = ReadInt(item, "pid");
                        string name = ReadString(item, "name") ?? "processo desconhecido";
                        detections.Add(new Detection
                        {
                            Category = Category,
                            Severity = DetectionSeverity.Warning,
                            Source = "HollowsHunter / PE-sieve 0.4.1.1",
                            Timestamp = DateTime.UtcNow,
                            Message = $"Sinais de alteração/injeção em memória em {name} (PID {pid}): {string.Join(", ", indicators.Select(entry => entry.Label))}. Revisar antes de concluir que é cheat.",
                            Details = new
                            {
                                Process = name,
                                Pid = pid,
                                Indicators = indicators.ToDictionary(entry => entry.Key, entry => entry.Value),
                                Interpretation = "Heurística de memória; software legítimo, overlays, instrumentação e JIT também podem gerar sinais."
                            }
                        });
                    }
                }

                Coverage.Notes.Add("A análise avançada exclui o próprio Echo para evitar auto-leitura da memória do scanner.");
                progress?.Report(new ScanProgress(100, "Advanced memory scan finished", Category, ScanPhase.Processes));
                return detections;
            }
        }
        finally
        {
            DeleteTemporaryDirectory(workDirectory);
        }
    }

    private static List<int> GetTargetProcessIds(out int truncatedProcesses)
    {
        truncatedProcesses = 0;
        int ownPid = Environment.ProcessId;
        var ids = new List<int>();
        try
        {
            foreach (Process process in Process.GetProcesses())
            {
                using (process)
                {
                    if (process.Id > 4 && process.Id != ownPid) ids.Add(process.Id);
                }
            }
        }
        catch
        {
            // Keep the PIDs collected before a process enumeration race.
        }

        // Windows command lines are limited; cap the list conservatively and
        // expose the reduced coverage rather than silently overflowing it.
        const int maxPids = 1800;
        if (ids.Count > maxPids)
        {
            truncatedProcesses = ids.Count - maxPids;
            ids = ids.Take(maxPids).ToList();
        }
        return ids;
    }

    private static ProcessStartInfo CreateStartInfo(string scannerPath, string workDirectory, IReadOnlyCollection<int> processIds)
    {
        var info = new ProcessStartInfo
        {
            FileName = scannerPath,
            WorkingDirectory = workDirectory,
            UseShellExecute = false,
            CreateNoWindow = true,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            StandardOutputEncoding = Encoding.UTF8,
            StandardErrorEncoding = Encoding.UTF8
        };

        // /ofilter 2 prevents all artifact dumps. No /kill or /suspend is used.
        foreach (string argument in new[]
        {
            "/quiet", "/json", "/jlvl", "1", "/ofilter", "2", "/report", "5",
            "/hooks", "/iat", "1", "/threads", "/shellc", "1", "/dnet", "1",
            "/dir", workDirectory, "/pid", string.Join(";", processIds)
        })
        {
            info.ArgumentList.Add(argument);
        }
        return info;
    }

    private static async Task ExtractAndVerifyScannerAsync(string destination)
    {
        Assembly assembly = typeof(HollowsHunterDetector).Assembly;
        await using Stream resource = assembly.GetManifestResourceStream(ResourceName)
            ?? throw new FileNotFoundException("The embedded HollowsHunter resource is missing.");
        await using (var output = new FileStream(destination, FileMode.CreateNew, FileAccess.Write, FileShare.None))
        {
            await resource.CopyToAsync(output);
            await output.FlushAsync();
        }

        await using var scanner = File.OpenRead(destination);
        string actualHash = Convert.ToHexString(await SHA256.HashDataAsync(scanner));
        if (!actualHash.Equals(ExpectedSha256, StringComparison.OrdinalIgnoreCase))
            throw new InvalidDataException("The embedded HollowsHunter file failed its SHA-256 integrity check.");
    }

    private static JsonDocument? ExtractReport(string output)
    {
        int propertyIndex = output.IndexOf("\"scan_date_time\"", StringComparison.Ordinal);
        if (propertyIndex < 0) return null;
        int start = output.LastIndexOf('{', propertyIndex);
        if (start < 0) return null;

        int depth = 0;
        bool inString = false;
        bool escaped = false;
        for (int i = start; i < output.Length; i++)
        {
            char current = output[i];
            if (inString)
            {
                if (escaped) escaped = false;
                else if (current == '\\') escaped = true;
                else if (current == '"') inString = false;
                continue;
            }

            if (current == '"') inString = true;
            else if (current == '{') depth++;
            else if (current == '}' && --depth == 0)
            {
                try { return JsonDocument.Parse(output.AsMemory(start, i - start + 1)); }
                catch (JsonException) { return null; }
            }
        }
        return null;
    }

    private static List<(string Key, string Label, object Value)> ReadIndicators(JsonElement item)
    {
        var result = new List<(string, string, object)>();
        AddBoolean("replaced", "imagem do processo possivelmente substituída (hollowing)");
        AddBoolean("hdr_modified", "cabeçalho de imagem alterado");
        AddCount("implanted_pe", "imagem PE implantada/manual map");
        AddCount("implanted_shc", "região de shellcode");
        AddCount("patched", "código em memória alterado/hook");
        AddCount("iat_hooked", "IAT com hook");
        AddCount("unreachable_file", "imagem sem arquivo de referência acessível");
        AddCount("other", "outra anomalia de memória");
        return result;

        void AddBoolean(string key, string label)
        {
            if (ReadBool(item, key)) result.Add((key, label, true));
        }

        void AddCount(string key, string label)
        {
            int count = ReadInt(item, key);
            if (count > 0) result.Add((key, label, count));
        }
    }

    private static bool ReadBool(JsonElement element, string property)
    {
        if (!element.TryGetProperty(property, out JsonElement value)) return false;
        return value.ValueKind switch
        {
            JsonValueKind.True => true,
            JsonValueKind.Number => value.TryGetInt32(out int number) && number > 0,
            JsonValueKind.String => bool.TryParse(value.GetString(), out bool parsed) && parsed,
            _ => false
        };
    }

    private static int ReadInt(JsonElement element, string property)
    {
        if (!element.TryGetProperty(property, out JsonElement value)) return 0;
        if (value.ValueKind == JsonValueKind.Number && value.TryGetInt32(out int number)) return number;
        if (value.ValueKind == JsonValueKind.True) return 1;
        if (value.ValueKind == JsonValueKind.String && int.TryParse(value.GetString(), out number)) return number;
        return 0;
    }

    private static string? ReadString(JsonElement element, string property) =>
        element.TryGetProperty(property, out JsonElement value) && value.ValueKind == JsonValueKind.String
            ? value.GetString()
            : null;

    private static string LimitText(string value, int maxLength) =>
        string.IsNullOrWhiteSpace(value) ? string.Empty : value.Length <= maxLength ? value : value[..maxLength];

    private static void DeleteTemporaryDirectory(string directory)
    {
        try
        {
            string tempRoot = Path.GetFullPath(Path.GetTempPath());
            string target = Path.GetFullPath(directory);
            string prefix = Path.EndsInDirectorySeparator(tempRoot) ? tempRoot : tempRoot + Path.DirectorySeparatorChar;
            if (target.StartsWith(prefix, StringComparison.OrdinalIgnoreCase) &&
                Path.GetFileName(target).StartsWith("EchoScanner-HH-", StringComparison.Ordinal) &&
                Directory.Exists(target))
            {
                Directory.Delete(target, recursive: true);
            }
        }
        catch
        {
            // Temporary cleanup must not mask scan results.
        }
    }
}
