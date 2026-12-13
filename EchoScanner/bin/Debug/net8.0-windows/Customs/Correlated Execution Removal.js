// Read-only correlation. USN deletion alone is not evidence of execution or cheating.
// See README-correlated.md for interpretation, sources and collection limits.
(function () {
    function pathKey(value) {
        var p = String(value || "").trim().replace(/\//g, "\\").toLowerCase();
        if (p.indexOf("\\\\?\\") === 0) p = p.substring(4);
        if (p.indexOf("\\??\\") === 0) p = p.substring(4);
        return /^[a-z]:\\/.test(p) || /^\\device\\harddiskvolume\d+\\/.test(p) ? p : "";
    }
    function name(value) { return String(value || "").replace(/\//g, "\\").split("\\").pop().toLowerCase(); }
    function list(fn) { try { return fn() || []; } catch (_) { return []; } }
    var now = time(), cutoff = now - 7 * 86400;
    var bams = list(bam), pfs = list(function () { return prefetch(); }), changes = list(journal);
    var bamByPath = new Map(), prefetchByName = new Map(), seen = new Set(), emitted = 0, examined = 0, comparisons = 0;

    for (var b = 0; b < bams.length && b < 10000; b++) {
        var entry = bams[b], key = pathKey(entry.path), stamp = Number(entry.timestamp);
        if (!key || entry.trusted || !Number.isFinite(stamp) || stamp < cutoff || stamp > now + 60) continue;
        if (!bamByPath.has(key)) bamByPath.set(key, []);
        bamByPath.get(key).push(entry);
    }
    for (var p = 0; p < pfs.length && p < 5000; p++) {
        var pf = pfs[p], executable = name(pf.executable);
        if (!executable || Number(pf.run_count) < 1) continue;
        if (!prefetchByName.has(executable)) prefetchByName.set(executable, []);
        prefetchByName.get(executable).push(pf);
    }
    for (var j = 0; j < changes.length && j < 30000 && emitted < 8; j++) {
        var change = changes[j], fullPath = pathKey(change.path), deleted = Number(change.timestamp);
        if (!fullPath || seen.has(fullPath) || change.reason !== "deleted" || change.directory) continue;
        if (!Number.isFinite(deleted) || deleted < cutoff || deleted > now + 60 || !/\.exe$/.test(fullPath)) continue;
        if (change.trusted || !change.high_risk || !suspiciousName(name(fullPath))) continue;
        if (++examined > 128) break;
        // The host returns newest changes first; inspect each path's latest deletion once.
        seen.add(fullPath);
        var executions = bamByPath.get(fullPath) || [], candidates = prefetchByName.get(name(fullPath)) || [];
        var evidence = null;
        for (var x = 0; x < executions.length && x < 8 && !evidence; x++) {
            var executed = Number(executions[x].timestamp);
            if (executed > deleted || deleted - executed > 86400) continue;
            for (var k = 0; k < candidates.length && k < 32 && !evidence; k++) {
                var candidate = candidates[k], references = candidate.files_accessed || [], exactPath = false;
                for (var r = 0; r < references.length && r < 5000; r++) {
                    if (++comparisons > 200000) return;
                    if (pathKey(references[r]) === fullPath) { exactPath = true; break; }
                }
                if (!exactPath) continue; // Never join unrelated executables by basename alone.
                var runs = candidate.last_run_times || [];
                for (var t = 0; t < runs.length && t < 8; t++) {
                    var run = Number(runs[t]);
                    if (Number.isFinite(run) && run >= cutoff && run <= deleted && Math.abs(run - executed) <= 300) {
                        evidence = { path: change.path, bam_time: executed, bam_source: executions[x].source,
                            prefetch: candidate.path, prefetch_run: run, usn_time: deleted, usn: change.usn };
                        break;
                    }
                }
            }
        }
        if (!evidence) continue;
        seen.add(fullPath); emitted++;
        log("Sources: exact-path BAM + Prefetch executable/reference/time + USN deletion. " + JSON.stringify(evidence));
        result("Review: flagged executable has correlated execution and later removal: " + change.path, warning);
    }
})();
