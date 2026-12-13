function detectGenericSpoofer() {
    var found = new Set();
    var amc = amcache();
    for (var i = 0; i < amc.length; i++) {
        var entry = amc[i];
        if (!entry.path || entry.trusted || !entry.high_risk) continue;
        if (!/\.(exe|dll|sys)$/i.test(entry.path)) continue;
        var name = String(entry.file_name || "").toLowerCase();
        if (name.indexOf("spoofer") < 0) continue;
        if (signed(entry.path)) continue;
        found.add(entry.path);
    }

    var entries = journal();
    for (var j = 0; j < entries.length; j++) {
        var entry = entries[j];
        if (!entry.path || entry.trusted || !entry.high_risk) continue;
        if (!/\.(exe|dll|sys)$/i.test(entry.path)) continue;
        var fileName = entry.path.split("\\").pop().toLowerCase();
        if (fileName.indexOf("spoofer") < 0) continue;
        if (entry.reason !== "created" && entry.reason !== "rename_b") continue;
        found.add(entry.path);
    }

    if (found.size > 0) {
        result("Generic HWID spoofer detected: " +
            Array.from(found).slice(0, 8).join(", "), severe);
    }
}

detectGenericSpoofer();
