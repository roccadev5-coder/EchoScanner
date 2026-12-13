// PVT | Detect Packed File (Themida/WinLicense)
// UUID: 5c959a12-6c09-42cc-aa0f-b9592ca0e2b1
// Deobfuscated from 036_PVT_Detect_Packed_File_Themida_WinLicense__5c959a12.json; detection messages, rules and paths preserved.
(function (runtime) {
  function multiplyValues(input, input2, input3) {
    switch (input) {
      case "lDGga0k":
        return input2 * input3;
    }
  }
  function readPeMetadata(input4, input5) {
    const amcacheResult = runtime.amcache();
    const value = multiplyValues("lDGga0k", 3, 1024) * 1024;
    const value2 = runtime.time() - multiplyValues("lDGga0k", 24, 60) * 60;
    for (let index = 0; index < amcacheResult.length; index++) {
      const fileEntry = amcacheResult[index];
      try {
        if (fileEntry.last_executed && fileEntry.last_executed > value2 && fileEntry.path.endsWith(".exe") && fileEntry.size > value) {
          const peMetadata = runtime.pe(fileEntry.path);
          if (peMetadata.signed) {
            continue;
          }
          let enabled = false;
          let value3 = null;
          if (peMetadata && peMetadata.sections) {
            for (const entry of peMetadata.sections) {
              const lowercaseText = entry.name.toLowerCase();
              if (lowercaseText === ".themida") {
                enabled = true;
                value3 = "Themida";
              } else {
                if (lowercaseText === ".winlice") {
                  enabled = true;
                  value3 = "Winlicense";
                }
              }
            }
          }
          if (peMetadata && peMetadata.imports) {
            const patterns = ["virtualprotect", "loadlibrarya", "getprocaddress", "virtualalloc", "winexec", "messageboxa"];
            let count = 0;
            for (const entry2 of peMetadata.imports) {
              if (entry2.functions) {
                for (const text of entry2.functions) {
                  const lowercaseText2 = text.toLowerCase();
                  for (const entry3 of patterns) {
                    if (lowercaseText2.includes(entry3)) {
                      count++;
                    }
                  }
                }
              }
            }
            if (count >= 3) {
              enabled = true;
              if (!value3) {
                value3 = "Themida";
              }
            }
          }
          if (enabled && value3 && (fileEntry.path.toLowerCase().includes("download") || fileEntry.path.toLowerCase().includes("desktop"))) {
            runtime.result("[[Packed]] File Detection [[" + value3 + "]] in [[" + fileEntry.file_name + "]]", runtime.severe);
            runtime.log("==============================");
            runtime.log("Detected " + value3);
            runtime.log("Path: " + fileEntry.path);
            runtime.log("Size: " + (fileEntry.size / 1024 / 1024).toFixed(2) + " MB");
            runtime.log("Process: " + fileEntry.file_name);
            runtime.log("Last Execution: " + new Date(fileEntry.last_executed * 1000).toLocaleString());
            runtime.log("==============================");
          }
        }
      } catch {
        continue;
      }
    }
  }
  return readPeMetadata();
})({
  get global() {
    return global;
  },
  get amcache() {
    return amcache;
  },
  get time() {
    return time;
  },
  get pe() {
    return pe;
  },
  get result() {
    return result;
  },
  get severe() {
    return severe;
  },
  get log() {
    return log;
  }
});
