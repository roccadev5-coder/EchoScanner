// TPM_WBCL_CurrentBoot_Logger_Detections
// UUID: 813ad375-69ad-4c8c-a584-1113be3c5be2
// Deobfuscated from 014_TPM_WBCL_CurrentBoot_Logger_Detections_813ad375.json; detection messages, rules and paths preserved.
(function (runtime) {
  try {
    const filePath = "C:\\Users\\admin\\Music\\hello.py";
    if (runtime.typeOfFileSize === "function") {
      const fileSize2 = runtime.fileSize(filePath);
      runtime.log("[TEST] File size: " + fileSize2);
    } else {
      runtime.log("[TEST] fileSize() no est\xE1 disponible.");
    }
  } catch (error) {
    runtime.log("[TEST] Error: " + String(error));
  }
  return runtime.log("Anyad " + runtime.fileSize("C:\\Users\\admin\\Music\\hello.py"));
})({
  get global() {
    return global;
  },
  get fileSize() {
    return fileSize;
  },
  get log() {
    return log;
  },
  get typeOfFileSize() {
    return typeof fileSize;
  }
});
