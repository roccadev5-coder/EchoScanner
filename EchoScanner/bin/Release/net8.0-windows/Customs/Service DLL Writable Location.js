// Detect service DLL registrations that point into user-writable drop locations.
// A path match is a review warning, not proof that a cheat was used.
(function () {
    try {
        var list = services();
        var hits = [];
        var seen = {};
        var dropPath = /(?:^|[\\/])(?:windows[\\/]temp|users[\\/][^\\/]+[\\/]appdata[\\/](?:local[\\/]temp|roaming)|users[\\/]public|programdata[\\/]temp|downloads)(?:[\\/]|$)/i;

        for (var i = 0; i < list.length && hits.length < 10; i++) {
            var svc = list[i] || {};
            var dll = String(svc.service_dll || "").trim();
            if (!dll || svc.trusted === true || !dropPath.test(dll)) continue;

            var key = String(svc.name || "") + "|" + dll;
            if (seen[key]) continue;
            seen[key] = true;

            hits.push(String(svc.name || "(serviço sem nome)") + " -> " + dll);
        }

        if (hits.length) {
            result("ServiceDll não confiável em pasta gravável (" + hits.length + ") - " + hits.join(" | "), warning);
        }
    } catch (e) {
        // Service inventory may be unavailable on a restricted Windows account.
    }
})();
