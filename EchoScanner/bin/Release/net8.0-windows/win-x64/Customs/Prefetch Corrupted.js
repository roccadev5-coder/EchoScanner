function detectCorruptedPrefetch() {
    try {
        var corrupted = [];
        var files = walk("C:/Windows/Prefetch/");
        if (!files || files.length === 0) {
            log("Prefetch directory is empty or unavailable");
            return;
        }

        for (var i = 0; i < files.length; i++) {
            var filePath = String(files[i] || "");
            if (!filePath.toLowerCase().endsWith(".pf")) continue;
            try {
                var info = file(filePath);
                if (info && info.exists && Number(info.length) < 1024) {
                    corrupted.push(filePath.split("\\").pop());
                }
            } catch (e) {
            }
        }

        if (corrupted.length >= 10) {
            result("Multiple corrupted or zero-byte prefetch files detected: " +
                corrupted.slice(0, 10).join(", "), warning);
        } else {
            log("Corrupted prefetch files: " + corrupted.length);
        }
    } catch (e) {
        log("Prefetch corruption check failed: " + e);
    }
}

detectCorruptedPrefetch();
