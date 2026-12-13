// DriverCheck_PWSH
// UUID: 77946e46-ecd3-497c-810d-7253497dbe97
// Deobfuscated from 029_DriverCheck_PWSH_77946e46.json; detection messages, rules and paths preserved.
(function (runtime) {
  function writeLog(input, input2, filePath, fileSize2) {
    if (runtime.typeOfPlatform !== "undefined" && runtime.platform !== "windows") {
      return;
    }
    filePath = "C:\\Users\\admin\\Music\\hello.py";
    try {
      if (runtime.typeOfFileSize !== "function") {
        runtime.log("[g_DriverCheck] fileSize() is unavailable.");
      } else {
        fileSize2 = runtime.fileSize(filePath);
        runtime.log("[g_DriverCheck] File size: " + fileSize2);
        if (typeof fileSize2 === "number" && fileSize2 === 0) {
          return;
        }
      }
    } catch (error) {
      runtime.log("[g_DriverCheck] File check error: " + String(error));
    }
  }
  return writeLog();
})({
  get global() {
    return global;
  },
  get platform() {
    return platform;
  },
  get log() {
    return log;
  },
  get fileSize() {
    return fileSize;
  },
  get typeOfPlatform() {
    return typeof platform;
  },
  get typeOfFileSize() {
    return typeof fileSize;
  }
});
