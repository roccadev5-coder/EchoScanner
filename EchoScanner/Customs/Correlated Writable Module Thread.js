// Correlates an actual game thread start with a writable executable PE code
// section. Unsigned files, unusual paths or PE protection alone do not trigger it.
(function () {
    function game(name) {
        return /^(?:fivem(?:_b\d+)?_gtaprocess|redm(?:_b\d+)?_gameprocess|gta5|cs2|r5apex|rustclient|fortniteclient-win64-shipping|valorant-win64-shipping|escapefromtarkov|dayz_x64)\.exe$/i.test(String(name || ""));
    }
    function list(fn) { try { return fn() || []; } catch (_) { return []; } }
    function inside(address, base, size) {
        return Number.isSafeInteger(address) && Number.isSafeInteger(base) && Number.isSafeInteger(size) &&
            base > 0 && size > 0 && address >= base && address - base < size;
    }
    var all = list(processes), games = 0, emitted = 0, seen = new Set(), comparisons = 0;
    for (var p = 0; p < all.length && p < 4096 && games < 8 && emitted < 8; p++) {
        var process = all[p], pid = Number(process.pid || process.id);
        if (!game(process.name) || !Number.isInteger(pid) || pid <= 4) continue;
        games++;
        var images = list(function () { return modules(pid); }), starts = list(function () { return threads(pid); }),
            regions = list(function () { return memoryRegions(pid); }), inspected = 0;
        for (var m = 0; m < images.length && m < 1024 && inspected < 24 && emitted < 8; m++) {
            var module = images[m], path = String(module.path || ""), key = pid + "|" + path.toLowerCase();
            if (!path || seen.has(key) || module.signed !== false || module.trusted !== false || !highRisk(path) || trusted(path)) continue;
            if (!/\.(dll|asi)$/i.test(path)) continue;
            inspected++;
            var image = null;
            try { image = pe(path); } catch (_) { continue; }
            if (!image || image.is_pe !== true || (image.certificate && image.certificate.signed === true)) continue;
            var base = Number(module.base), imageSize = Number(module.size), sections = image.sections || [], evidence = null;
            for (var s = 0; s < sections.length && s < 96 && !evidence; s++) {
                var section = sections[s], flags = Number(section.characteristics) >>> 0;
                // IMAGE_SCN_CNT_CODE | IMAGE_SCN_MEM_EXECUTE | IMAGE_SCN_MEM_WRITE.
                if ((flags & 0x20) === 0 || (flags & 0x20000000) === 0 || (flags & 0x80000000) === 0) continue;
                var rva = Number(section.virtual_address), size = Number(section.size);
                if (!Number.isSafeInteger(rva) || rva < 0 || !Number.isSafeInteger(size) || size <= 0 ||
                    !Number.isSafeInteger(imageSize) || rva + size > imageSize) continue;
                for (var t = 0; t < starts.length && t < 2048; t++) {
                    if (++comparisons > 200000) return;
                    var thread = starts[t], address = Number(thread.start_address);
                    if (thread.in_module !== true || !inside(address, base, imageSize) || !inside(address, base + rva, size)) continue;
                    var liveWritable = null;
                    for (var r = 0; r < regions.length && r < 5000; r++) {
                        if (++comparisons > 200000) return;
                        var region = regions[r];
                        if (Number(region.type) === 0x1000000 && region.executable === true && region.writable === true &&
                            region.readable === true && inside(address, Number(region.base), Number(region.size))) {
                            liveWritable = region; break;
                        }
                    }
                    if (!liveWritable) continue;
                    evidence = { pid: pid, process: process.name, module: path, module_base: base,
                        section: section.name, section_rva: rva, section_size: size,
                        section_flags: "0x" + flags.toString(16), runtime_protection: liveWritable.protect,
                        thread_id: thread.thread_id, start_address: address };
                    break;
                }
            }
            if (!evidence) continue;
            seen.add(key); emitted++;
            log("Sources: loaded module + unsigned PE + writable/executable code section and live MEM_IMAGE page + exact thread address. " + JSON.stringify(evidence));
            log("A custom runtime, packer or permitted mod can explain this condition; this finding does not prove cheating.");
            result("Review: game thread starts in writable executable code of an unsigned module: " + path + " (PID " + pid + ")", warning);
        }
    }
})();
