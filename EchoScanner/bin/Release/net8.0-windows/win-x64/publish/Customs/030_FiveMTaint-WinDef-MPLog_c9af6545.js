// FiveMTaint-WinDef-MPLog
// UUID: c9af6545-91fb-4f49-b878-f71f0a4f82a6
// Deobfuscated from 030_FiveMTaint-WinDef-MPLog_c9af6545.json; detection messages, rules and paths preserved.
(function (runtime) {
  function setFunctionLength(input, value = 1) {
    Object.defineProperty(input, "length", {
      value: value,
      configurable: false
    });
    return input;
  }
  function collectFiles(cache, input2, filePath, winDefMPLogScannerText, entries, input3, input32, input4, input5, input6, seenValues, walkResult) {
    "use strict";

    cache = Object.create(null);
    input2 = void 0;
    function dispatchOperation(input7, input8, input9, value2 = {
      "23WG5Z": 1,
      "7ZE97N": 1
    }, input10, input11, mfqIAzyPvN, record) {
      mfqIAzyPvN = void 0;
      record = {
        "23WG5Z": function () {
          var [value3] = input2;
          try {
            if (runtime.typeOfLog === "function") {
              runtime.log(String(value3));
            }
          } catch (error) {}
        },
        "7ZE97N": function (input12, fileContent, parts, instance, instance2, input13, enabled, input14, input142, input15, input152, input16) {
          var [filePath2] = input2;
          try {
            if (filePath2 === null || typeof filePath2 === "undefined") {
              return;
            }
            filePath2 = String(filePath2);
            input12 = splitText(filePath2);
            if (!input12 || input12.indexOf("MPLog-") !== 0) {
              return;
            }
            if (runtime.typeOfReadFile !== "function") {
              input2 = [winDefMPLogScannerText + " readFile() is unavailable."];
              dispatchOperation("23WG5Z", "amq68JMRyv", "ROBhoeDYmc").MfqIAzyPvN;
              return;
            }
            fileContent = runtime.readFile(filePath2);
            if (fileContent === null || typeof fileContent === "undefined" || fileContent === "") {
              return;
            }
            input4++;
            parts = String(fileContent).split(new RegExp("\\r\\n|\\n|\\r", ""));
            instance = new Array(parts.length);
            instance2 = new Array(parts.length);
            for (input13 = 0; input13 < parts.length; input13++) {
              instance[input13] = replaceText(parts[input13]);
              instance2[input13] = instance[input13].toLowerCase();
            }
            enabled = false;
            for (input14 = 0; input14 < instance.length; input14++) {
              input142 = instance2[input14];
              if (!input142) {
                continue;
              }
              for (input15 = 0; input15 < entries.length; input15++) {
                input152 = entries[input15];
                if (!matchesPattern(input142, input152._containLC)) {
                  continue;
                }
                if (runCheck(input142, input152._blacklistSet)) {
                  continue;
                }
                input16 = filePath2 + "::" + input152.name + "::" + input14;
                if (seenValues.has(input16)) {
                  continue;
                }
                seenValues.add(input16);
                enabled = true;
                input6++;
                input2 = [winDefMPLogScannerText + " MATCH | rule=" + input152.name + " | file=" + filePath2 + " | line=" + (input14 + 1)];
                dispatchOperation("23WG5Z");
                runCheck2(filePath2, instance, input14, input152.context, input152.name);
              }
            }
            if (enabled) {
              input5++;
            }
          } catch (error2) {
            input2 = [winDefMPLogScannerText + " file error | " + String(filePath2) + " | " + String(error2)];
            new dispatchOperation("23WG5Z", "amq68JMRyv", "ROBhoeDYmc").MfqIAzyPvN;
          }
        }
      };
      if (input8 === "DLYhu3Yed3") {
        input2 = [];
      }
      if (input8 === "VRhdDNvKfS") {
        function runCheck3() {
          var runCheck4 = function (...value4) {
            input2 = value4;
            return record[input7].apply(this);
          };
          var input72;
          input72 = value2[input7];
          if (input72) {
            setFunctionLength(runCheck4, input72);
          }
          return runCheck4;
        }
        mfqIAzyPvN = cache[input7] || (cache[input7] = runCheck3());
      } else {
        mfqIAzyPvN = record[input7]();
      }
      return input9 === "ROBhoeDYmc" ? {
        MfqIAzyPvN: mfqIAzyPvN
      } : mfqIAzyPvN;
    }
    if (runtime.typeOfPlatform !== "undefined" && runtime.platform !== "windows") {
      return;
    }
    filePath = "C:\\ProgramData\\Microsoft\\Windows Defender\\Support";
    winDefMPLogScannerText = "[WinDef MPLog Scanner]";
    entries = [{
      name: "ReportLowfiSuspicious",
      contain: ["ReportLowfi(", "c:\\windows\\system32"],
      blacklist: ["c:\\windows\\system32\\cmd.exe", "\\driverstore\\"],
      context: 5
    }, {
      name: "FiveMTaint",
      contain: ["FiveM_GTAProcess.exe", "is tainted: TaintType:0x2"],
      blacklist: ["csrss.exe ("],
      context: 5
    }, {
      name: "x4Taint",
      contain: ["is tainted: TaintType:0x4"],
      blacklist: [],
      context: 2
    }, {
      name: "x4TaintType2",
      contain: ["originally tainted by: TaintType:0x4"],
      blacklist: [],
      context: 2
    }, {
      name: "WinDefSus",
      contain: ["[RTP] [MpRtp] Engine VFZ lofi/sample/expensive"],
      blacklist: [],
      context: 1
    }];
    for (input3 = 0; input3 < entries.length; input3++) {
      input32 = entries[input3];
      if (!Array.isArray(input32.contain)) {
        input32.contain = [input32.contain];
      }
      if (!Array.isArray(input32.blacklist)) {
        input32.blacklist = [];
      }
      input32._containLC = input32.contain.map(function (entry) {
        if (entry instanceof RegExp) {
          return entry;
        }
        return String(entry).toLowerCase();
      });
      input32._blacklistSet = new Set(input32.blacklist.filter(function (entry2) {
        return entry2 !== null && typeof entry2 !== "undefined" && String(entry2).length > 0;
      }).map(function (entry3) {
        return String(entry3).toLowerCase();
      }));
      if (typeof input32.context !== "number" || input32.context < 0) {
        input32.context = 5;
      }
    }
    function replaceText(input17, input18, input19, normalizedText, trimmedText, match2, match3) {
      if (input17 === null || typeof input17 === "undefined") {
        return "";
      }
      normalizedText = String(input17).replace(new RegExp("\\u0000", "g"), "");
      trimmedText = normalizedText.trim();
      if (trimmedText.length > 0 && trimmedText.charAt(0) === "[" && trimmedText.charAt(trimmedText.length - 1) === "]") {
        match2 = trimmedText.match(new RegExp("\\b\\S\\b", "g"));
        match3 = trimmedText.match(new RegExp(" ", "g"));
        if (match2 && match2.length >= 20 && match3 && match3.length >= 20) {
          normalizedText = trimmedText.replace(new RegExp("^\\[\\s*|\\s*\\]$", "g"), "");
          normalizedText = normalizedText.replace(new RegExp("(\\S)\\s(?=\\S)", "g"), "$1");
          normalizedText = normalizedText.replace(new RegExp("[ \\t]{3,}", "g"), "  ");
          return normalizedText;
        }
      }
      return normalizedText;
    }
    function matchesPattern(input20, input21, input22, input23, input24, input242, matches) {
      for (input24 = 0; input24 < input21.length; input24++) {
        input242 = input21[input24];
        if (input242 instanceof RegExp) {
          input242.lastIndex = 0;
          matches = input242.test(input20);
          input242.lastIndex = 0;
          if (!matches) {
            return false;
          }
        } else {
          if (!input20.includes(input242)) {
            return false;
          }
        }
      }
      return true;
    }
    function runCheck(input25, input26, values2, input27) {
      if (!input26 || input26.size === 0) {
        return false;
      }
      values2 = input26.values();
      for (input27 of values2) if (input25.includes(input27)) {
        return true;
      }
      return false;
    }
    function splitText(input28, input29, input30, normalizedText2, parts2) {
      normalizedText2 = String(input28).replace(new RegExp("\\/", "g"), "\\");
      parts2 = normalizedText2.split("\\");
      return parts2.length > 0 ? parts2[parts2.length - 1] : "";
    }
    function runCheck2(input31, input33, input34, input35, input36, input37, input38, input39, input40, input41, input42, input43) {
      input39 = Math.max(0, input34 - input35);
      input40 = Math.min(input33.length - 1, input34 + input35);
      input2 = ["\n=== [" + input36 + "] " + input31 + " | hit line " + (input34 + 1) + " | context " + input35 + " ==="];
      dispatchOperation("23WG5Z");
      for (input41 = input39; input41 <= input40; input41++) {
        input42 = input41 === input34 ? ">>" : "  ";
        input43 = String(input41 + 1);
        while (input43.length < 6) input43 = " " + input43;
        input2 = [input42 + " " + input43 + " | " + input33[input41]];
        dispatchOperation("23WG5Z");
      }
      input2 = ["=== end ===\n"];
      dispatchOperation("23WG5Z");
    }
    input4 = 0;
    input5 = 0;
    input6 = 0;
    seenValues = new Set();
    try {
      if (runtime.typeOfWalk !== "function") {
        input2 = [winDefMPLogScannerText + " walk() is unavailable."];
        dispatchOperation("23WG5Z", "amq68JMRyv", "ROBhoeDYmc").MfqIAzyPvN;
        return;
      }
      input2 = [winDefMPLogScannerText + " scan started | " + filePath];
      new dispatchOperation("23WG5Z", "amq68JMRyv", "ROBhoeDYmc").MfqIAzyPvN;
      walkResult = runtime.walk(filePath, function (filePath3) {
        input2 = [filePath3];
        dispatchOperation("7ZE97N");
      });
      if (walkResult && typeof walkResult.then === "function") {
        walkResult.then(function () {
          input2 = [winDefMPLogScannerText + " scan completed | files=" + input4 + " | matchedFiles=" + input5 + " | hits=" + input6];
          dispatchOperation("23WG5Z", "amq68JMRyv", "ROBhoeDYmc").MfqIAzyPvN;
        }, function (input44) {
          input2 = [winDefMPLogScannerText + " walk failed | " + String(input44)];
          dispatchOperation("23WG5Z");
        });
      } else {
        input2 = [winDefMPLogScannerText + " scan completed | files=" + input4 + " | matchedFiles=" + input5 + " | hits=" + input6];
        dispatchOperation("23WG5Z");
      }
    } catch (error3) {
      input2 = [winDefMPLogScannerText + " scanner error | " + String(error3)];
      dispatchOperation("23WG5Z");
    }
  }
  return collectFiles();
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
  set module(input45) {
    return module = input45;
  },
  get log() {
    return log;
  },
  get readFile() {
    return readFile;
  },
  get platform() {
    return platform;
  },
  get walk() {
    return walk;
  },
  get typeOfLog() {
    return typeof log;
  },
  get typeOfReadFile() {
    return typeof readFile;
  },
  get typeOfPlatform() {
    return typeof platform;
  },
  get typeOfWalk() {
    return typeof walk;
  }
});
