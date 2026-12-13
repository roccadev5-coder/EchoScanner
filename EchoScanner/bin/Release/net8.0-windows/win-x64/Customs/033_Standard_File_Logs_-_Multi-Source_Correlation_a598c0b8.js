// Standard File Logs - Multi-Source Correlation
// UUID: a598c0b8-1d58-4ee8-899f-a1aa76b8bfe8
// Deobfuscated from 033_Standard_File_Logs_-_Multi-Source_Correlation_a598c0b8.json; detection messages, rules and paths preserved.
(function (runtime) {
  runtime.log("=".repeat(80));
  runtime.log("Executing detection: Standard File Logs");
  runtime.log("=".repeat(80));
  let entries = [];
  let count = 0;
  function runCheck(severity2, description2, input, input2) {
    entries.push({
      severity: severity2,
      description: description2
    });
    if (severity2 === "severe") {
      count += 15;
    } else {
      severity2 === "warning" ? count += 8 : count += 4;
    }
  }
  runtime.log("[1/7] Loading data sources...");
  runtime.log("-".repeat(80));
  let amcacheResult = runtime.amcache();
  let shimcacheResult = runtime.shimcache();
  let userAssistEntries = runtime.userAssist();
  let journalEntries = runtime.journal();
  let dpsResult = runtime.dps();
  let pcaClientResult = runtime.pcaClient();
  runtime.log("Amcache: " + amcacheResult.length + " entries");
  runtime.log("ShimCache: " + shimcacheResult.length + " entries");
  runtime.log("UserAssist: " + userAssistEntries.length + " entries");
  runtime.log("Journal: " + journalEntries.length + " entries");
  runtime.log("DPS: " + dpsResult.length + " entries");
  runtime.log("PCA: " + pcaClientResult.length + " entries");
  runtime.log("State: COMPLETED\n");
  runtime.log("[2/7] Building file database...");
  runtime.log("-".repeat(80));
  let record = {};
  for (let index = 0; index < amcacheResult.length; index++) {
    let fileEntry = amcacheResult[index];
    let lowercaseText = fileEntry.path.toLowerCase();
    if (!record[lowercaseText]) {
      record[lowercaseText] = {
        path: fileEntry.path,
        sources: [],
        hash: fileEntry.sha1,
        size: fileEntry.size,
        lastExecuted: fileEntry.last_executed
      };
    }
    record[lowercaseText].sources.push("amcache");
  }
  for (let index2 = 0; index2 < shimcacheResult.length; index2++) {
    let fileEntry2 = shimcacheResult[index2];
    let lowercaseText2 = fileEntry2.path.toLowerCase();
    if (!record[lowercaseText2]) {
      record[lowercaseText2] = {
        path: fileEntry2.path,
        sources: [],
        timestamp: fileEntry2.timestamp
      };
    }
    record[lowercaseText2].sources.push("shimcache");
  }
  for (let index3 = 0; index3 < userAssistEntries.length; index3++) {
    let fileEntry3 = userAssistEntries[index3];
    let lowercaseText3 = fileEntry3.path.toLowerCase();
    if (!record[lowercaseText3]) {
      record[lowercaseText3] = {
        path: fileEntry3.path,
        sources: [],
        timestamp: fileEntry3.timestamp
      };
    }
    record[lowercaseText3].sources.push("userassist");
  }
  for (let index4 = 0; index4 < journalEntries.length; index4++) {
    let fileEntry4 = journalEntries[index4];
    let lowercaseText4 = fileEntry4.path.toLowerCase();
    if (!record[lowercaseText4]) {
      record[lowercaseText4] = {
        path: fileEntry4.path,
        sources: [],
        reason: fileEntry4.reason,
        timestamp: fileEntry4.timestamp
      };
    }
    if (!record[lowercaseText4].sources.includes("journal")) {
      record[lowercaseText4].sources.push("journal");
    }
    if (fileEntry4.reason === "deleted") {
      record[lowercaseText4].deleted = true;
    }
  }
  let length2 = Object.keys(record).length;
  runtime.log("Total unique files: " + length2);
  runtime.log("State: COMPLETED\n");
  runtime.log("[3/7] Multi-Source File Analysis");
  runtime.log("-".repeat(80));
  let count2 = 0;
  for (let value2 in record) {
    let fileEntry5 = record[value2];
    if (fileEntry5.sources.length >= 3) {
      count2++;
      if (value2.endsWith(".exe") || value2.endsWith(".dll")) {
        runtime.log("[+] " + fileEntry5.path);
        runtime.log("    Sources: " + fileEntry5.sources.join(", "));
        if (fileEntry5.deleted) {
          runCheck("warning", "Multi-source deleted executable: " + fileEntry5.path);
          runtime.log("    Status: DELETED");
        }
      }
    }
  }
  runtime.log("Files in 3+ sources: " + count2);
  runtime.log("State: COMPLETED\n");
  runtime.log("[4/7] Deleted File Analysis");
  runtime.log("-".repeat(80));
  let count3 = 0;
  for (let value3 in record) {
    let fileEntry6 = record[value3];
    if (fileEntry6.deleted && (fileEntry6.sources.includes("amcache") || fileEntry6.sources.includes("shimcache") || fileEntry6.sources.includes("userassist"))) {
      count3++;
      if (value3.endsWith(".exe")) {
        runCheck("warning", "Executed then deleted: " + fileEntry6.path);
        runtime.log("[!] " + fileEntry6.path);
        runtime.log("    Sources: " + fileEntry6.sources.join(", "));
      }
    }
  }
  runtime.log("Deleted but referenced: " + count3);
  runtime.log("State: COMPLETED\n");
  runtime.log("[5/7] Execution Discrepancy Analysis");
  runtime.log("-".repeat(80));
  let count4 = 0;
  for (let value4 in record) {
    let fileEntry7 = record[value4];
    if (fileEntry7.sources.includes("userassist") && !fileEntry7.sources.includes("amcache")) {
      count4++;
      if (value4.endsWith(".exe")) {
        runCheck("good", "UserAssist without Amcache: " + fileEntry7.path);
        runtime.log("[?] " + fileEntry7.path);
      }
    }
  }
  runtime.log("Execution discrepancies: " + count4);
  runtime.log("State: COMPLETED\n");
  runtime.log("[6/7] Recent Activity Correlation");
  runtime.log("-".repeat(80));
  let timestamp2 = runtime.time();
  let value = timestamp2 - 86400;
  let count5 = 0;
  for (let value5 in record) {
    let fileEntry8 = record[value5];
    let enabled = false;
    if (fileEntry8.lastExecuted && fileEntry8.lastExecuted > value) {
      enabled = true;
    }
    if (fileEntry8.timestamp && fileEntry8.timestamp > value) {
      enabled = true;
    }
    if (enabled && fileEntry8.sources.length >= 2) {
      count5++;
      if (value5.endsWith(".exe") && fileEntry8.sources.length >= 3) {
        runCheck("good", "Recent multi-source activity: " + fileEntry8.path);
        runtime.log("[+] Recent: " + fileEntry8.path);
        runtime.log("    Sources: " + fileEntry8.sources.join(", "));
      }
    }
  }
  runtime.log("Recent multi-source files: " + count5);
  runtime.log("State: COMPLETED\n");
  runtime.log("[7/7] Temporary Directory Analysis");
  runtime.log("-".repeat(80));
  let count6 = 0;
  let count7 = 0;
  for (let value6 in record) {
    let fileEntry9 = record[value6];
    if (value6.includes("\\temp\\") || value6.includes("\\appdata\\local\\temp\\") || value6.includes("\\downloads\\")) {
      count6++;
      if (fileEntry9.sources.includes("amcache") || fileEntry9.sources.includes("shimcache") || fileEntry9.sources.includes("userassist")) {
        count7++;
        if (value6.endsWith(".exe")) {
          runCheck("warning", "Temporary file executed: " + fileEntry9.path);
          runtime.log("[!] Temp execution: " + fileEntry9.path);
          runtime.log("    Sources: " + fileEntry9.sources.join(", "));
        }
      }
    }
  }
  runtime.log("Temp files: " + count6);
  runtime.log("Temp executions: " + count7);
  runtime.log("State: COMPLETED\n");
  runtime.log("=".repeat(80));
  runtime.log("FILE LOG CORRELATION RESULTS");
  runtime.log("=".repeat(80));
  if (entries.length === 0) {
    runtime.log("Status: CLEAN - No suspicious file patterns");
    runtime.result("File logs clean - Normal activity patterns", "good");
  } else {
    runtime.log("Total findings: " + entries.length);
    runtime.log("Confidence: " + Math.min(100, count).toFixed(1) + "%");
    runtime.log("");
    for (let index5 = 0; index5 < Math.min(10, entries.length); index5++) runtime.log("  \u2022 " + entries[index5].description);
    if (entries.length > 10) {
      runtime.log("  ... and " + (entries.length - 10) + " more");
    }
    let value7 = entries.some(function (entry) {
      return entry.severity === "severe";
    });
    if (value7 || count >= 60) {
      runtime.log("\nStatus: SUSPICIOUS - Unusual file activity patterns");
      runtime.result("SUSPICIOUS: Unusual file activity detected (" + entries.length + " indicators)", "warning");
    } else {
      runtime.log("\nStatus: LOW RISK");
      runtime.result("Minor file log anomalies (" + entries.length + " findings)", "good");
    }
  }
})({
  get global() {
    return global;
  },
  get log() {
    return log;
  },
  get amcache() {
    return amcache;
  },
  get shimcache() {
    return shimcache;
  },
  get userAssist() {
    return userAssist;
  },
  get journal() {
    return journal;
  },
  get dps() {
    return dps;
  },
  get pcaClient() {
    return pcaClient;
  },
  get time() {
    return time;
  },
  get result() {
    return result;
  }
});
