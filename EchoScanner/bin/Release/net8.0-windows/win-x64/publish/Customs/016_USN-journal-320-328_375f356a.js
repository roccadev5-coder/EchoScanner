// USN-journal-320-328
// UUID: 375f356a-b79d-432a-90ac-6741c820cf51
// Deobfuscated from 016_USN-journal-320-328_375f356a.json; detection messages, rules and paths preserved.
(function (runtime) {
  const decodeCharacterCodes = input => {
    return input.map(entry => {
      return String.fromCharCode(entry);
    }).join("");
  };
  const dKLCkLalText = "dKLCkLal;";
  const enabled = false;
  const sliceValue = (text, text2) => {
    if (!text2 || !text2.length) {
      return text;
    }
    let text3 = "";
    for (let index = 0; index < text.length; index++) {
      const value = (text.charCodeAt(index) ^ text2.charCodeAt(index % text2.length)).toString(16);
      text3 += ("00" + value).slice(-2);
    }
    return text3;
  };
  const writeLog = input2 => {
    enabled ? runtime.log(String(input2)) : runtime.log(sliceValue(String(input2), dKLCkLalText));
  };
  const entries = [{
    name: "320",
    extensions: [".exe", ".odl", ".pf", ".log", ".jrs", ".xml", ".jtx", ".ldb", ".dll", ".tmp", ".json", ".node", ".parc", ".pak", ".fsx", ".java"],
    required_reasons: [decodeCharacterCodes([100, 97, 116, 97, 95, 111, 118, 101, 114, 119, 114, 105, 116, 101]), decodeCharacterCodes([100, 97, 116, 97, 95, 116, 114, 117, 110, 99]), decodeCharacterCodes([100, 97, 116, 97, 95, 101, 120, 116, 101, 110, 100]), decodeCharacterCodes([98, 97, 115, 105, 99, 95, 105, 110, 102, 111, 95, 99, 104, 97, 110, 103, 101]), decodeCharacterCodes([99, 108, 111, 115, 101])],
    level: runtime.severe
  }, {
    name: "328",
    extensions: [".odl", ".pf", ".jrs", ".ldb", ".dll", ".json", ".node", ".parc", ".pak", ".fsx", ".java"],
    required_reasons: [decodeCharacterCodes([100, 97, 116, 97, 95, 111, 118, 101, 114, 119, 114, 105, 116, 101]), decodeCharacterCodes([100, 97, 116, 97, 95, 116, 114, 117, 110, 99]), decodeCharacterCodes([100, 97, 116, 97, 95, 101, 120, 116, 101, 110, 100])],
    level: runtime.warning
  }];
  const inspectJournal = () => {
    const timestamp2 = runtime.time();
    const value2 = timestamp2 - 5400;
    const cache = new Map();
    let journalEntries;
    try {
      journalEntries = runtime.journal();
    } catch (error) {
      runtime.log("Error al consultar journal().");
      return;
    }
    if (!Array.isArray(journalEntries)) {
      runtime.log("Error: journal() no devolvi\xF3 una lista v\xE1lida.");
      return;
    }
    for (const fileEntry of journalEntries) {
      if (!fileEntry || typeof fileEntry.path !== "string" || typeof fileEntry.reason !== "string") {
        continue;
      }
      const ts2 = Number(fileEntry.timestamp);
      if (!Number.isFinite(ts2)) {
        continue;
      }
      if (ts2 < value2 || ts2 > timestamp2) {
        continue;
      }
      const lowercaseText = fileEntry.path.toLowerCase();
      const lowercaseText2 = fileEntry.reason.toLowerCase();
      const filteredEntries = entries.filter(entry2 => {
        return entry2.extensions.some(entry3 => {
          return lowercaseText.endsWith(entry3);
        });
      });
      if (filteredEntries.length === 0) {
        continue;
      }
      const value3 = "" + lowercaseText + "_" + ts2;
      if (!cache.has(value3)) {
        cache.set(value3, {
          path: lowercaseText,
          ts: ts2,
          reasons: new Set()
        });
      }
      cache.get(value3).reasons.add(lowercaseText2);
    }
    for (const fileEntry2 of cache.values()) for (const entry4 of entries) {
      if (!entry4.extensions.some(entry5 => {
        return fileEntry2.path.endsWith(entry5);
      })) {
        continue;
      }
      const value4 = entry4.required_reasons.every(entry6 => {
        return fileEntry2.reasons.has(entry6);
      });
      if (!value4) {
        continue;
      }
      const value5 = timestamp2 - fileEntry2.ts;
      const secondsToHmsResult = runtime.secondsToHms(value5);
      const value6 = new Date(fileEntry2.ts * 1000).toLocaleString();
      runtime.result("pue9cz5gyi94tm7uavdd [" + entry4.name + "]", entry4.level);
      writeLog("[path: " + fileEntry2.path + "]");
      writeLog("[triggered: " + entry4.name + "]");
      writeLog("[activity: " + secondsToHmsResult + " atras]");
      writeLog("[date: " + value6 + "]");
      break;
    }
  };
  return inspectJournal();
})({
  get global() {
    return global;
  },
  get log() {
    return log;
  },
  get severe() {
    return severe;
  },
  get warning() {
    return warning;
  },
  get time() {
    return time;
  },
  get journal() {
    return journal;
  },
  get secondsToHms() {
    return secondsToHms;
  },
  get result() {
    return result;
  }
});
