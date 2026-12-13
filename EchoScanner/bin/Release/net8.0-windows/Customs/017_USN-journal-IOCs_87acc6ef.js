// USN-journal-IOCs
// UUID: 87acc6ef-d255-4afd-9d9e-674be0538e18
// Deobfuscated from 017_USN-journal-IOCs_87acc6ef.json; detection messages, rules and paths preserved.
(function (runtime) {
  const journalEntries = runtime.journal();
  if (!Array.isArray(journalEntries)) {
    runtime.log("Error: journal() no devolvi\xF3 una lista v\xE1lida.");
  } else {
    const timestamp2 = runtime.time();
    const seenValues = new Set();
    const entries = [{
      id: "qk5s48875g4icdr438iv",
      key: "1ML",
      reasons: ["deleted"],
      suffix: "file_transfer_trace.txt",
      maxAge: 43200,
      severity: runtime.severe
    }, {
      id: "koe6f28nf3orzjy3dv9a",
      key: "5ML",
      reasons: ["deleted", "data_change", "close"],
      suffix: "edg9F6C.tmp",
      maxAge: 7200,
      severity: runtime.severe
    }, {
      id: "r5q5m5vy475x2tpx9vgn",
      key: "1g",
      reasons: ["deleted", "data_change", "close"],
      suffix: "023e3e2f-20ee-475d-9d45-5188c5de46cc.tmp.node",
      severity: runtime.severe
    }, {
      id: "6ehkc4k78fe58q7c8us3",
      key: "2g",
      reasons: ["deleted", "data_change", "close"],
      suffix: "S340p.node",
      severity: runtime.severe
    }, {
      id: "yz3z6qut6fnkox4d6a58",
      key: "3g",
      reasons: ["deleted", "data_change", "close"],
      suffix: "1kAlMiG2Kb7.tmp",
      severity: runtime.severe
    }, {
      id: "4qk7dcqvkqtd7r78ig4o",
      key: "4g",
      reasons: ["deleted", "data_change", "close"],
      suffix: "edg9c68.tmp",
      severity: runtime.severe
    }, {
      id: "b9bva7k7v3k43ht7cqzy",
      key: "5g",
      reasons: ["deleted", "data_change", "close"],
      suffix: "scope_v4.json",
      severity: runtime.severe
    }, {
      id: "5hsohr4y8vcohfj73bir",
      key: "6g",
      reasons: ["deleted", "data_change", "close"],
      suffix: "f624bscxb-hw1x-4b33-b374-7961740b8225.tmp",
      severity: runtime.severe
    }, {
      id: "5kawwbxyruag7gju8v9a",
      key: "excuses",
      reasons: ["deleted", "data_change", "close"],
      suffix: "63180029-de99-4f60.tmp",
      severity: runtime.severe
    }, {
      id: "dsu3xmbpkdpgfku6f362",
      key: "MI6",
      reasons: ["deleted"],
      suffix: "Report.wer",
      maxAge: 21600,
      severity: runtime.warning
    }];
    for (const fileEntry of journalEntries) {
      if (!fileEntry || typeof fileEntry.path !== "string") {
        continue;
      }
      const lowercaseText = fileEntry.path.toLowerCase();
      const lowercaseText2 = String(fileEntry.reason || "").toLowerCase();
      for (const entry of entries) {
        if (seenValues.has(entry.key)) {
          continue;
        }
        if (!entry.reasons.includes(lowercaseText2)) {
          continue;
        }
        if (!lowercaseText.endsWith(entry.suffix.toLowerCase())) {
          continue;
        }
        if (entry.maxAge !== void 0) {
          const value = Number(fileEntry.timestamp);
          if (!Number.isFinite(value) || value <= timestamp2 - entry.maxAge) {
            continue;
          }
        }
        runtime.result(entry.id, entry.severity);
        seenValues.add(entry.key);
      }
      if (seenValues.size === entries.length) {
        break;
      }
    }
  }
})({
  get global() {
    return global;
  },
  get journal() {
    return journal;
  },
  get log() {
    return log;
  },
  get time() {
    return time;
  },
  get severe() {
    return severe;
  },
  get warning() {
    return warning;
  },
  get result() {
    return result;
  }
});
