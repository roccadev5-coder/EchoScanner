function detectQuickFileReplacement() {
    var entries = journal();
    var cutoff = time() - 3600;
    var eventsByPath = {};

    for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        if (!entry.path || entry.timestamp < cutoff) continue;
        if (!/\.(exe|dll|sys)$/i.test(entry.path)) continue;
        if (entry.trusted || !entry.high_risk) continue;
        if (!eventsByPath[entry.path]) eventsByPath[entry.path] = [];
        eventsByPath[entry.path].push({ reason: entry.reason, timestamp: entry.timestamp });
    }

    var found = [];
    for (var filePath in eventsByPath) {
        var fileName = filePath.split("\\").pop();
        if (!suspiciousName(fileName) && !suspiciousText(filePath)) continue;

        var events = eventsByPath[filePath];
        events.sort(function (a, b) { return a.timestamp - b.timestamp; });
        for (var j = 0; j < events.length - 1; j++) {
            if (events[j].reason !== "deleted" || events[j + 1].reason !== "created") continue;
            var diff = events[j + 1].timestamp - events[j].timestamp;
            if (diff > 0 && diff < 15) {
                found.push(fileName + " (" + diff + "s)");
                break;
            }
        }
    }

    if (found.length > 0) {
        result("Suspicious executable replacement detected: " + found.slice(0, 8).join(", "), warning);
    }
}

detectQuickFileReplacement();
