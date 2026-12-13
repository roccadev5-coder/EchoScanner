// A private executable thread can be legitimate JIT code. Require independent
// aim, ESP and bypass families in this same process; report review evidence only.
(function () {
    function game(name) {
        return /^(?:fivem(?:_b\d+)?_gtaprocess|redm(?:_b\d+)?_gameprocess|gta5|cs2|r5apex|rustclient|fortniteclient-win64-shipping|valorant-win64-shipping|escapefromtarkov|dayz_x64)\.exe$/i.test(String(name || ""));
    }
    function list(fn) { try { return fn() || []; } catch (_) { return []; } }
    function inside(address, base, size) {
        return Number.isSafeInteger(address) && Number.isSafeInteger(base) && Number.isSafeInteger(size) &&
            base > 0 && size > 0 && address >= base && address - base < size;
    }
    var aim = ["silent aim", "silentaim", "triggerbot"], esp = ["skeleton esp", "box esp", "wallhack"],
        bypass = ["anti-cheat bypass", "anticheat bypass", "fivem bypass"];
    var all = list(processes), checked = 0, seen = new Set(), comparisons = 0;
    for (var p = 0; p < all.length && p < 4096 && checked < 2; p++) {
        var process = all[p], pid = Number(process.pid || process.id);
        if (!game(process.name) || !Number.isInteger(pid) || pid <= 4 || seen.has(pid)) continue;
        seen.add(pid); checked++;
        var regions = list(function () { return memoryRegions(pid); }), starts = list(function () { return threads(pid); }),
            images = list(function () { return modules(pid); }), evidence = null;
        if (!images.length) continue; // An unavailable module list cannot establish an unbacked address.
        for (var t = 0; t < starts.length && t < 2048 && !evidence; t++) {
            var thread = starts[t], address = Number(thread.start_address);
            if (thread.in_module !== false || !Number.isSafeInteger(address) || address <= 0) continue;
            var mapped = false;
            for (var m = 0; m < images.length && m < 1024; m++) {
                if (++comparisons > 100000) return;
                if (inside(address, Number(images[m].base), Number(images[m].size))) { mapped = true; break; }
            }
            if (mapped) continue;
            for (var r = 0; r < regions.length && r < 5000; r++) {
                if (++comparisons > 100000) return;
                var region = regions[r];
                if (region.private !== true || region.executable !== true || region.writable !== true || region.readable !== true) continue;
                if (inside(address, Number(region.base), Number(region.size))) {
                    evidence = { pid: pid, process: process.name, thread_id: thread.thread_id,
                        start_address: address, region_base: region.base, region_size: region.size, protection: region.protect };
                    break;
                }
            }
        }
        if (!evidence) continue;
        var matches = list(function () { return strings([pid], aim.concat(esp, bypass), false); }), hits = new Set();
        for (var s = 0; s < matches.length && s < 200; s++) hits.add(String(matches[s]).toLowerCase());
        function family(values) { return values.some(function (value) { return hits.has(value); }); }
        if (!family(aim) || !family(esp) || !family(bypass)) continue;
        evidence.matches = Array.from(hits);
        log("Sources: thread start + private writable/executable region + three process-wide string families. " + JSON.stringify(evidence));
        log("Strings are process-wide; their location in this region is not established. JIT/runtime code needs reviewer context.");
        result("Review: private executable game thread with aim/ESP/bypass indicators in " + process.name + " (PID " + pid + ")", warning);
    }
})();
