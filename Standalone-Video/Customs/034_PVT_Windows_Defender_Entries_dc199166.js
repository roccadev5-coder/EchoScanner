// PVT | Windows Defender Entries
// UUID: dc199166-97cf-4a5a-91c0-db2ec36e3ae6
// Deobfuscated from 034_PVT_Windows_Defender_Entries_dc199166.json; detection messages, rules and paths preserved.
(function (runtime) {
  function scanAndReportFiles(input, input2) {
    const filePath = "C:\\ProgramData\\Microsoft\\Windows Defender\\Scans\\History\\Service\\DetectionHistory";
    let count = 0;
    runtime.walk(filePath, filePath2 => {
      count = count + 1;
    });
    if (count != 0) {
      runtime.result("[[x" + count + "]] Windows Defender Entries", runtime.severe);
    }
  }
  return scanAndReportFiles();
})({
  get global() {
    return global;
  },
  get walk() {
    return walk;
  },
  get result() {
    return result;
  },
  get severe() {
    return severe;
  }
});
