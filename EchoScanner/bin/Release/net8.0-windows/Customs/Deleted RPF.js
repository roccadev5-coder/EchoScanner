function deletedFiveMRpfFiles() {
    var entries = journal();
    var cutoff = time() - 86400;
    var deleted = new Set();

    for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        if (entry.reason !== "deleted" || !entry.path) continue;
        if (entry.timestamp < cutoff) continue;
        var lower = entry.path.toLowerCase();
        if (!lower.endsWith(".rpf")) continue;
        if (!(lower.indexOf("fivem") >= 0 || lower.indexOf("citizen") >= 0)) continue;
        deleted.add(entry.path);
    }

    if (deleted.size >= 3) {
        result("Multiple FiveM RPF files were deleted in the last 24 hours: " +
            Array.from(deleted).slice(0, 8).join(", "), warning);
    } else {
        log("Deleted FiveM RPF files in the last 24 hours: " + deleted.size);
    }
}

deletedFiveMRpfFiles();
