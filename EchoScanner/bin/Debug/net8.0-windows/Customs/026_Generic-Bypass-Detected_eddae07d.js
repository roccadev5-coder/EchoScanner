// Generic-Bypass-Detected
// UUID: eddae07d-3927-4b0b-9fe8-3a668a76de69
// Deobfuscated from 026_Generic-Bypass-Detected_eddae07d.json; detection messages, rules and paths preserved.
(function (runtime) {
  const collectFiles = async (filePath, input) => {
    await runtime.walk(filePath, async filePath2 => {
      try {
        await input(filePath2);
      } catch (error) {
        runtime.log("[Prefetch] Error processing " + filePath2 + ": " + error.message);
      }
    });
  };
  const yaraRules = `
rule prefetch_valid {
    strings:
        $mam_signature = { 4D 41 4D }
    condition:
        $mam_signature at 0
}

rule contains_any_string {
    strings:
        $g1 = "a"
        $g2 = /./
    condition:
        any of them
}`;
  const scanYaraMatches = async () => {
    const cache = new Map();
    const fileNames = ["systemsettingsadminflows.exe", "audiodg.exe", "dllhost.exe", "mpcmdrun.exe", "ngentask.exe", "nvcplui.exe", "ui32.exe", "searchhost.exe", "nvcontainer.exe", "searchapp.exe", "gameinputsvc.exe", "farmingsimulator2022game.exe", "securityhealthservice.exe", "lockapp.exe", "loginui.exe", "nvdisplay.container.exe", "runtimebroker.exe", "logonui.exe", "atieclxx.exe", "csrss.exe", "dwm.exe", "fontdrvhost.exe", "mousocoreworker.exe", "svchost.exe", "winlogon.exe"];
    await collectFiles("C:/Windows/Prefetch", async filePath3 => {
      const lowercaseText = filePath3.substring(filePath3.lastIndexOf("\\") + 1).toLowerCase();
      if (!lowercaseText.endsWith(".pf")) {
        return;
      }
      const lowercaseText2 = lowercaseText.replace(new RegExp("-(\\w+)\\.pf$", ""), "").toLowerCase();
      if (lowercaseText2.startsWith("op-")) {
        return;
      }
      let entries = [];
      try {
        entries = runtime.yara(filePath3, yaraRules) || [];
        if (!Array.isArray(entries)) {
          entries = [];
        }
      } catch (error2) {
        runtime.log("[Prefetch] YARA error: " + filePath3 + " | " + error2.message);
        return;
      }
      let prefetchEntry;
      try {
        prefetchEntry = await runtime.prefetch(filePath3);
      } catch (error3) {
        runtime.log("[Prefetch] Read error: " + filePath3);
        return;
      }
      if (!prefetchEntry || typeof prefetchEntry !== "object" || Object.keys(prefetchEntry).length === 0) {
        runtime.log("[Prefetch] Invalid or unreadable file: " + lowercaseText2);
        return;
      }
      if (!Array.isArray(prefetchEntry.last_run_times) || prefetchEntry.last_run_times.length === 0) {
        runtime.log("[Prefetch] Missing execution timestamps: " + lowercaseText2);
        return;
      }
      const hash2 = prefetchEntry.hash;
      if (!hash2) {
        runtime.log("[Prefetch] Missing hash: " + lowercaseText2);
        return;
      }
      const value = Math.max(...prefetchEntry.last_run_times.map(Number).filter(Number.isFinite));
      if (!Number.isFinite(value)) {
        return;
      }
      if (cache.has(hash2)) {
        runtime.log("[Prefetch] Duplicate hash: " + lowercaseText2 + " | " + ("Previous: " + cache.get(hash2)));
      }
      const lastWriteTime = runtime.lastWrite(filePath3);
      if (Number.isFinite(lastWriteTime)) {
        const value2 = Math.abs(lastWriteTime - value);
        if (value2 > 600 && value2 < 86400 && !fileNames.some(entry => {
          return lowercaseText2.includes(entry);
        })) {
          runtime.log("[Prefetch] Timestamp anomaly: " + lowercaseText2 + " | " + ("Last run: " + runtime.secondsToHms(runtime.time() - value) + " | ") + ("Last write: " + runtime.secondsToHms(runtime.time() - lastWriteTime)));
        }
      }
      cache.set(hash2, lowercaseText2);
    });
    runtime.log("[Prefetch] Analysis completed.");
    runtime.log("[Prefetch] Unique hashes: " + cache.size);
  };
  return scanYaraMatches()["catch"](input2 => {
    runtime.log("[Prefetch] Fatal error: " + input2.message);
  });
})({
  get global() {
    return global;
  },
  get walk() {
    return walk;
  },
  get log() {
    return log;
  },
  get yara() {
    return yara;
  },
  get prefetch() {
    return prefetch;
  },
  get lastWrite() {
    return lastWrite;
  },
  get secondsToHms() {
    return secondsToHms;
  },
  get time() {
    return time;
  }
});
