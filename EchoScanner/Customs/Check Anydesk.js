function findAnyDesk() {
    var found = false;
    var ps = processes();
    for (var i = 0; i < ps.length; i++) {
        if (String(ps[i].name || "").toLowerCase() === "anydesk.exe") {
            found = true;
            break;
        }
    }

    if (!found) {
        var amc = amcache();
        for (var j = 0; j < amc.length; j++) {
            if (String(amc[j].file_name || "").toLowerCase() === "anydesk.exe") {
                found = true;
                break;
            }
        }
    }

    if (found) {
        result("AnyDesk installed or previously executed; review context", warning);
    } else {
        log("AnyDesk was not found");
    }
}

findAnyDesk();
