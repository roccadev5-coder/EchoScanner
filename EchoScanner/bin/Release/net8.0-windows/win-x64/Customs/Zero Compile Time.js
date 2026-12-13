function checkZeroCompileTimeFiles() {
    var amc = amcache();
    var found = [];

    for (var i = 0; i < amc.length; i++) {
        var entry = amc[i];
        if (entry.compile_time_decoded !== 0) continue;
        if (!entry.path || entry.trusted || !entry.high_risk) continue;
        if (!/\.(exe|dll)$/i.test(entry.path)) continue;

        var info = file(entry.path);
        if (info && info.exists) continue;
        if (signed(entry.path)) continue;

        found.push(entry.file_name);
        if (found.length >= 20) break;
    }

    if (found.length > 0) {
        result("Deleted executable with a zero PE compile timestamp: " +
            found.join(", "), warning);
    }
}

checkZeroCompileTimeFiles();
