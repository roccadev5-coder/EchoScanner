function checkRecentlyCompiledFiles() {
    var amc = amcache();
    var threshold = time() - 86400;
    var found = [];

    for (var i = 0; i < amc.length; i++) {
        var entry = amc[i];
        if (!entry.path || entry.trusted || !entry.high_risk) continue;
        if (!entry.compile_time_decoded || entry.compile_time_decoded <= threshold) continue;
        if (!/\.(exe|dll|sys)$/i.test(entry.path)) continue;

        var fileName = String(entry.file_name || "");
        if (!suspiciousName(fileName) && !suspicious(entry.path)) continue;
        found.push(fileName);
    }

    if (found.length > 0) {
        result("Recently compiled suspicious executable: " +
            found.slice(0, 10).join(", "), warning);
    } else {
        log("No recently compiled high-risk executables found");
    }
}

checkRecentlyCompiledFiles();
