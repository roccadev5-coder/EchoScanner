function detection() {
    var ps = processes();
    var patterns = [
        "Godmode", "Aimbot", "Fivem Bypass", "Fivem Cheat", "Check if Invisible",
        "Show Fov", "Fov Color", "Target NPC", "Aim Settings", "TriggerBot", "Silent Aim"
    ];
    var gameTokens = ["fivem", "gta5", "rdr2", "cs2", "valorant", "r5apex", "fortnite", "rust", "ark", "dayz", "escapefromtarkov"];
    var scanned = 0;
    var found = [];

    for (var i = 0; i < ps.length && scanned < 25; i++) {
        var p = ps[i];
        if (!p || p.id <= 4 || p.id === 0) continue;
        if (String(p.name || "").toLowerCase().indexOf("echoscanner") >= 0) continue;

        var path = String(p.path || "");
        var name = String(p.name || "").toLowerCase();
        var isGame = gameTokens.some(function (token) { return name.indexOf(token) >= 0 || path.toLowerCase().indexOf(token) >= 0; });
        var interesting = highRisk(path) || suspiciousName(p.name) || isGame;
        if (!interesting) continue;
        if (trusted(path) && !isGame) continue;

        scanned++;
        try {
            var matches = strings([p.id], patterns, false);
            if (matches && matches.length > 0) {
                var required = (trusted(path) && isGame) ? 2 : 1;
                if (matches.length >= required) {
                    found.push({ name: p.name, pid: p.id, matches: matches });
                }
            }
        } catch (e) {
        }
    }

    for (var j = 0; j < found.length; j++) {
        result("Cheat strings found in memory: " + found[j].name, severe);
        log("PID " + found[j].pid + ": " + found[j].matches.join(", "));
    }
}

detection();
