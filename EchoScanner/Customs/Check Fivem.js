function findFiveM() {
    var found = false;
    var ps = processes();
    for (var i = 0; i < ps.length; i++) {
        if (String(ps[i].name || "").toLowerCase() === "fivem.exe") {
            found = true;
            log("FiveM is running");
            break;
        }
    }

    if (!found) {
        var amc = amcache();
        for (var j = 0; j < amc.length; j++) {
            var entry = amc[j];
            if (!entry.path || entry.trusted) continue;
            if (String(entry.file_name || "").toLowerCase() === "fivem.exe") {
                found = true;
                log("FiveM found in Amcache");
                break;
            }
        }
    }

    if (found) {
        result("FiveM is installed", good);
    } else {
        log("FiveM was not found");
    }
}

findFiveM();
