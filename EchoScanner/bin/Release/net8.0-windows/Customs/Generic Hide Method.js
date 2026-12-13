function checkGenericHideMethod() {
    var entries = journal();
    var cutoff = time() - 86400;
    var renames = [];

    for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];
        if (!entry.path || entry.timestamp < cutoff) continue;
        if (entry.reason !== "rename_a" && entry.reason !== "rename_b") continue;
        if (entry.trusted || !entry.high_risk) continue;
        renames.push(entry);
    }

    renames.sort(function (a, b) { return a.timestamp - b.timestamp; });
    var found = [];

    for (var j = 0; j < renames.length; j++) {
        var first = renames[j];
        if (first.reason !== "rename_a") continue;
        var firstPath = String(first.path);
        var firstName = firstPath.split("\\").pop();
        if (!/\.(exe|dll|sys)$/i.test(firstName)) continue;
        if (!suspiciousName(firstName) && !suspiciousText(firstPath)) continue;

        for (var k = j + 1; k < Math.min(renames.length, j + 12); k++) {
            var second = renames[k];
            if (second.reason !== "rename_b") continue;
            if (Math.abs(second.timestamp - first.timestamp) > 60) continue;
            var secondPath = String(second.path);
            if (!/\.(tmp|node|dat|bin)$/i.test(secondPath)) continue;

            found.push(firstName + " -> " + secondPath.split("\\").pop());
            break;
        }
    }

    if (found.length > 0) {
        result("Executable renamed to an innocent extension: " + found.slice(0, 8).join(", "), severe);
    }
}

checkGenericHideMethod();
