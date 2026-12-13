function deletedPrefetchFiles() {
    var entries = journal();
    var cutoff = time() - 7 * 86400;
    var deleted = [];

    for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        if (entry.reason !== "deleted" || !entry.path) continue;
        if (entry.timestamp < cutoff) continue;
        var lower = entry.path.toLowerCase();
        if (lower.indexOf("\\prefetch\\") < 0 || !lower.endsWith(".pf")) continue;
        deleted.push(entry.path.split("\\").pop());
    }

    if (deleted.length >= 5) {
        result("Multiple prefetch files were deleted in the last 7 days: " +
            deleted.slice(0, 10).join(", "), warning);
    } else {
        log("Deleted prefetch files in the last 7 days: " + deleted.length);
    }
}

deletedPrefetchFiles();
