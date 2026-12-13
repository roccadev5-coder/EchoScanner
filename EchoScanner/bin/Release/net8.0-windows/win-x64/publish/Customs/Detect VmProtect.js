function detectVMProtect() {
    var amc = amcache();
    var candidates = [];

    for (var i = 0; i < amc.length; i++) {
        var entry = amc[i];
        if (!entry.path || entry.trusted || !entry.high_risk) continue;
        if (!/\.(exe|dll|sys)$/i.test(entry.path)) continue;
        if (signed(entry.path)) continue;
        candidates.push(entry);
        if (candidates.length >= 150) break;
    }

    var found = [];
    for (var j = 0; j < candidates.length; j++) {
        var entry = candidates[j];
        try {
            var peData = pe(entry.path);
            if (!peData || !peData.sections) continue;

            var protectedFile = false;
            for (var k = 0; k < peData.sections.length; k++) {
                var sectionName = String(peData.sections[k].name || "").toLowerCase();
                if (sectionName.indexOf(".vmp") === 0) {
                    protectedFile = true;
                    break;
                }
            }

            if (!protectedFile && peData.imports) {
                for (var m = 0; m < peData.imports.length; m++) {
                    var importName = String(peData.imports[m].name || "").toLowerCase();
                    if (importName === "vmprotect.dll" || importName === "vmprotect64.dll") {
                        protectedFile = true;
                        break;
                    }
                }
            }

            if (protectedFile) {
                found.push({
                    path: entry.path,
                    name: entry.file_name,
                    suspicious: suspicious(entry.path)
                });
            }
        } catch (e) {
        }
    }

    if (found.length > 0) {
        var suspiciousFiles = found.filter(function (f) { return f.suspicious; });
        var severity = suspiciousFiles.length > 0 ? severe : warning;
        result("VMProtect-packed executable detected in a writable path: " +
            found.slice(0, 8).map(function (f) { return f.name; }).join(", "), severity);
    }
}

detectVMProtect();
