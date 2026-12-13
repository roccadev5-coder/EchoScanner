// Trash-Method-Bypass-NDS
// UUID: c02014cf-177f-4a81-a332-7967be537d98
// Deobfuscated from 012_Trash-Method-Bypass-NDS_c02014cf.json; detection messages, rules and paths preserved.
(function (runtime) {
  const splitText = text => {
    if (typeof text !== "string") {
      return "";
    }
    return text.split(new RegExp("[/\\\\]", "")).pop();
  };
  let enabled = false;
  let enabled2 = false;
  let enabled3 = false;
  const collectFiles = async (filePath, input) => {
    if (typeof filePath !== "string" || !filePath) {
      return;
    }
    if (runtime.typeOfWalk !== "function") {
      runtime.log("[ERROR] walk() no est\xE1 disponible.");
      return;
    }
    try {
      await runtime.walk(filePath, async filePath2 => {
        if (typeof filePath2 !== "string") {
          return;
        }
        try {
          await input(filePath2);
        } catch (error) {
          runtime.log("[ERROR] Error procesando archivo: " + String(error));
        }
      });
    } catch (error2) {
      runtime.log("[ERROR] Error recorriendo " + filePath + ": " + String(error2));
    }
  };
  const runCheck = filePath3 => {
    try {
      if (runtime.typeOfFileSize !== "function") {
        return null;
      }
      const fileSize2 = runtime.fileSize(filePath3);
      if (typeof fileSize2 !== "number" || !Number.isFinite(fileSize2)) {
        return null;
      }
      return fileSize2;
    } catch (error3) {
      return null;
    }
  };
  async function reportDetection(input2, input3) {
    if (runtime.typeOfPlatform !== "undefined" && runtime.platform !== "windows") {
      return;
    }
    let value = null;
    try {
      if (runtime.typeOfServiceInfo !== "function") {
        runtime.log("[ERROR] serviceInfo() no est\xE1 disponible.");
        return;
      }
      value = runtime.serviceInfo("sysmain");
    } catch (error4) {
      runtime.log("[ERROR] No se pudo consultar SysMain.");
      return;
    }
    if (!value || String(value.state).toUpperCase() !== "RUNNING") {
      runtime.log("[INFO] SysMain no est\xE1 ejecut\xE1ndose.");
    } else {
      const chromeApplicationDirectory = "C:\\Program Files\\Google\\Chrome\\Application";
      await collectFiles(chromeApplicationDirectory, async input4 => {
        const lowercaseText = splitText(input4).toLowerCase();
        if (lowercaseText !== "chrome.exe") {
          return;
        }
        let enabled4 = false;
        const entries = [];
        await collectFiles("C:\\Windows\\Prefetch", async input5 => {
          const lowercaseText2 = splitText(input5).toLowerCase();
          entries.push(lowercaseText2);
          if (lowercaseText2.includes("chrome.exe")) {
            enabled4 = true;
          }
          if (lowercaseText2.includes("brave.exe") && !enabled) {
            const value2 = runCheck(input5);
            if (value2 === 0) {
              runtime.result("Trash Method Bypass in Instance [NDS]", runtime.severe);
              enabled = true;
            }
          }
        });
        if (!enabled4 && !enabled2) {
          runtime.result("rurx73xzt6y8ui4ucvto", runtime.severe);
          enabled2 = true;
        }
        if (entries.length > 70) {
          const value3 = entries.some(entry => {
            return entry.includes("powershell.exe");
          });
          if (!value3) {}
        }
      });
    }
    if (runtime.typeOfCurrentUserFolder !== "undefined" && runtime.typeOfCurrentUserFolder === "string" && runtime.currentUserFolder.length > 0) {
      const value4 = runtime.currentUserFolder + "\\AppData\\Roaming\\Microsoft\\Windows\\PowerShell\\PSReadLine";
      await collectFiles(value4, async input6 => {
        const lowercaseText3 = splitText(input6).toLowerCase();
        if (lowercaseText3 !== "consolehost_history.txt" || enabled3) {
          return;
        }
        const value5 = runCheck(input6);
        if (value5 === 0) {
          runtime.result("xm8bye6acbtmqqfi67c7", runtime.severe);
          enabled3 = true;
        }
      });
    } else {
      runtime.log("[INFO] currentUserFolder no est\xE1 disponible.");
    }
  }
  return reportDetection();
})({
  get global() {
    return global;
  },
  get require() {
    return require;
  },
  get module() {
    return module;
  },
  set module(input7) {
    return module = input7;
  },
  get log() {
    return log;
  },
  get walk() {
    return walk;
  },
  get fileSize() {
    return fileSize;
  },
  get platform() {
    return platform;
  },
  get serviceInfo() {
    return serviceInfo;
  },
  get result() {
    return result;
  },
  get severe() {
    return severe;
  },
  get currentUserFolder() {
    return currentUserFolder;
  },
  get typeOfWalk() {
    return typeof walk;
  },
  get typeOfFileSize() {
    return typeof fileSize;
  },
  get typeOfPlatform() {
    return typeof platform;
  },
  get typeOfServiceInfo() {
    return typeof serviceInfo;
  },
  get typeOfCurrentUserFolder() {
    return typeof currentUserFolder;
  }
});
