using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Threading.Tasks;
using EchoScanner.Core.Models;
using EchoScanner.Core.Services;
using EchoScanner.Detectors;

namespace EchoScanner.UI.Services
{
    public class ScanEngine
    {
        private readonly List<DetectorStage> _stages;
        private readonly SystemInfoCollector _systemInfoCollector;
        private string _userId = string.Empty;

        private sealed record DetectorStage(IDetector Detector, ScanPhase Phase);

        public ScanEngine()
        {
            _systemInfoCollector = new SystemInfoCollector();
            // A phase only starts after every detector in the previous phase has completed.
            _stages = new List<DetectorStage>
            {
                new(new ProcessScanner(), ScanPhase.Processes),
                new(new MemoryScanner(), ScanPhase.Processes),
                new(new HollowsHunterDetector(), ScanPhase.Processes),
                new(new StringScanner(), ScanPhase.Processes),
                new(new RegistryScanner(), ScanPhase.Heuristics),
                new(new NtfsArtifactScanner(), ScanPhase.Heuristics),
                new(new EventLogScanner(), ScanPhase.Heuristics),
                new(new PrefetchScanner(), ScanPhase.Heuristics),
                new(new DriverScanner(), ScanPhase.Heuristics),
                new(new KernelSecurityScanner(), ScanPhase.Heuristics),
                new(new SystemIntegrityScanner(), ScanPhase.Heuristics),
                new(new YaraScanner(), ScanPhase.Heuristics),
                new(new DownloadScanner(), ScanPhase.Heuristics),
                new(new RemoteAccessScanner(), ScanPhase.Heuristics),
                new(new StaticFileScanner(), ScanPhase.Heuristics),
                new(new CustomDetector(), ScanPhase.CustomDetections)
            };
        }

        public void SetUserId(string userId)
        {
            _userId = userId;
        }

        public async Task<ScanResult> ExecuteScanAsync(IProgress<ScanProgress> progress)
        {
            var scanResult = new ScanResult
            {
                UserId = _userId,
                Timestamp = DateTime.UtcNow
            };

            var stopwatch = Stopwatch.StartNew();

            try
            {
                // Collect system info first (0-5%)
                progress?.Report(new ScanProgress(0, "Collecting system information...", "System", ScanPhase.Initializing));
                scanResult.SystemInfo = await _systemInfoCollector.CollectAsync();
                progress?.Report(new ScanProgress(5, "System info collected", "System", ScanPhase.Initializing));

                // Each detector reports its own 0-100 range. Give it a portion of
                // the overall scan so changing stages never resets the progress bar.
                int detectorIndex = 0;
                int totalDetectors = _stages.Count;

                foreach (var stage in _stages)
                {
                    var detector = stage.Detector;
                    int stageStart = 5 + detectorIndex * 90 / totalDetectors;
                    int stageEnd = 5 + (detectorIndex + 1) * 90 / totalDetectors;
                    detectorIndex++;
                    var detectorStopwatch = Stopwatch.StartNew();
                    var detectorProgress = new DetectorProgress(progress, detector.Category, stageStart, stageEnd, stage.Phase);
                    detectorProgress.Report(new ScanProgress(0, $"Starting {detector.Name.ToLowerInvariant()}...", detector.Category));

                    try
                    {
                        // Run detector
                        var detections = await detector.ScanAsync(detectorProgress);
                        
                        detectorStopwatch.Stop();
                        scanResult.Categories.Add(ScanResultPolicy.Category(detector.Category, detections,
                            detectorStopwatch.ElapsedMilliseconds, (detector as IScanDiagnostics)?.Coverage));
                    }
                    catch (Exception ex)
                    {
                        // Log detector error but continue.  Detector failures are
                        // diagnostics, not security findings, so they must not
                        // appear as warnings on the result page.
                        Console.WriteLine($"Error in detector {detector.Name}: {ex.Message}");

                        scanResult.Categories.Add(new CategoryResult
                        {
                            Name = detector.Category,
                            Status = "error",
                            DetectionCount = 0,
                            Detections = new List<Detection>(),
                            ScanTimeMs = detectorStopwatch.ElapsedMilliseconds,
                            Coverage = new ScanCoverage { Status = "unavailable", Notes = new List<string> { "Detector failed: " + ex.GetType().Name } }
                        });
                    }
                    finally
                    {
                        detectorStopwatch.Stop();
                        detectorProgress.Complete($"{detector.Name} finished");
                    }
                }

                // Calculate summary (95-100%)
                progress?.Report(new ScanProgress(95, "Calculating results...", "Summary", ScanPhase.Finalizing));
                CalculateSummary(scanResult);

                stopwatch.Stop();
                scanResult.DurationSeconds = stopwatch.Elapsed.TotalSeconds;

                progress?.Report(new ScanProgress(100, "Scan complete!", "Complete", ScanPhase.Complete));
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Fatal error in scan engine: {ex.Message}");
                throw;
            }

            return scanResult;
        }

        private sealed class DetectorProgress : IProgress<ScanProgress>
        {
            private readonly IProgress<ScanProgress>? _progress;
            private readonly string _category;
            private readonly ScanPhase _phase;
            private readonly int _start;
            private readonly int _end;
            private readonly object _gate = new object();
            private int _lastPercentage;
            private bool _completed;

            public DetectorProgress(IProgress<ScanProgress>? progress, string category, int start, int end)
                : this(progress, category, start, end, ScanPhase.Unspecified) { }

            public DetectorProgress(IProgress<ScanProgress>? progress, string category, int start, int end, ScanPhase phase)
            {
                _progress = progress;
                _category = category;
                _phase = phase;
                _start = start;
                _end = end;
                _lastPercentage = start;
            }

            public void Report(ScanProgress value)
            {
                if (value == null) return;

                // Forward synchronously: another Progress<T> would queue callbacks
                // that could arrive after the following detector has already begun.
                lock (_gate)
                {
                    if (_completed) return;

                    int percentage = _start + Math.Clamp(value.Percentage, 0, 100) * (_end - _start) / 100;
                    _lastPercentage = Math.Max(_lastPercentage, percentage);
                    _progress?.Report(new ScanProgress(_lastPercentage, value.Message, _category, _phase));
                }
            }

            public void Complete(string message)
            {
                lock (_gate)
                {
                    if (_completed) return;
                    _completed = true;
                    _progress?.Report(new ScanProgress(_end, message, _category, _phase));
                }
            }
        }

        private void CalculateSummary(ScanResult scanResult)
        {
            ScanResultPolicy.Summarize(scanResult);
        }
    }
}
