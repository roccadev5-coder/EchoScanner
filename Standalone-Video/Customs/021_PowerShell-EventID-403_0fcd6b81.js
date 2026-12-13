// PowerShell-EventID-403
// UUID: 0fcd6b81-2e47-4556-af32-93fb65cd5fb7
// Deobfuscated from 021_PowerShell-EventID-403_0fcd6b81.json; detection messages, rules and paths preserved.
(function (runtime) {
  function setFunctionLength(input, value2 = 1) {
    Object.defineProperty(input, "length", {
      value: value2,
      configurable: false
    });
    return input;
  }
  function writeLog(input2, input3, cache, entries, dispatchOperation, serializeData, replaceText, splitText, runCheck, runCheck2, runCheck3, runCheck4, runCheck5) {
    if (!runCheck5) {
      runCheck5 = function (input4, input5, input6) {
        if (!input4) {
          return [];
        }
        if (Array.isArray(input4)) {
          return input4;
        }
        const entries2 = [input4.events, input4.Events, input4.records, input4.Records];
        for (const entry of entries2) if (Array.isArray(entry)) {
          return entry;
        }
        return [input4];
      };
    }
    if (!runCheck4) {
      runCheck4 = function (input7, input8, input9) {
        const value3 = input7.message ?? input7.Message ?? input7.rendered_message ?? input7.RenderedMessage ?? input7.description ?? input7.Description ?? "";
        return replaceText(value3, 2000);
      };
    }
    if (!runCheck3) {
      runCheck3 = function (input10, input11, input12) {
        const value4 = splitText(input10, "Event.System.Computer") ?? splitText(input10, "System.Computer") ?? runCheck(input10, ["computer", "computername", "computer_name"]);
        return replaceText(value4, 120);
      };
    }
    if (!runCheck2) {
      runCheck2 = function (input13, input14, input15) {
        const patterns = ["Event.System.EventID", "System.EventID", "EventID", "event_id", "eventid"];
        let value5;
        for (const entry2 of patterns) {
          value5 = splitText(input13, entry2);
          if (value5 !== void 0 && value5 !== null) {
            break;
          }
        }
        if (value5 === void 0 || value5 === null) {
          value5 = runCheck(input13, ["event_id", "eventid"]);
        }
        if (value5 && typeof value5 === "object") {
          value5 = value5.Value ?? value5.value ?? value5.Text ?? value5.text ?? value5["#text"] ?? value5._text;
        }
        const match2 = serializeData(value5).match(new RegExp("^\\s*(\\d+)\\s*$", ""));
        return match2 ? Number(match2[1]) : 0;
      };
    }
    if (!runCheck) {
      runCheck = function (input16, input17, value6 = 0, input18, input19) {
        if (!input16 || typeof input16 !== "object" || value6 > 12) {
          return void 0;
        }
        for (const text2 of Object.keys(input16)) {
          if (input17.includes(text2.toLowerCase())) {
            return input16[text2];
          }
        }
        for (const entry3 of Object.keys(input16)) {
          const entry32 = input16[entry3];
          if (entry32 && typeof entry32 === "object") {
            const value7 = runCheck(entry32, input17, value6 + 1);
            if (value7 !== void 0 && value7 !== "") {
              return value7;
            }
          }
        }
        return void 0;
      };
    }
    if (!splitText) {
      splitText = function (input20, text3, input21, input22, runCheck6) {
        if (!runCheck6) {
          runCheck6 = function () {
            var runCheck7 = function (input23) {
              var length2 = input23.length;
              var entries3;
              var count3;
              var count4;
              var value8;
              entries3 = [];
              count3 = 0;
              for (count4 = 0; count4 < length2; count4++) entries3.push(count4 !== 0 && input23[count4] > input23[count4 - 1] ? entries3[count4 - 1] + 1 : 1);
              for (value8 = length2 - 1; value8 >= 0; value8--) {
                if (value8 !== length2 - 1 && input23[value8] > input23[value8 + 1]) entries3[value8] = Math.max(entries3[value8], entries3[value8 + 1] + 1);
                count3 += entries3[value8];
              }
              return count3;
            };
            console.log(runCheck7);
          };
        }
        try {
          return text3.split(".").reduce((input24, input25) => {
            if (input24 === void 0 || input24 === null) {
              return void 0;
            }
            return input24[input25];
          }, input20);
        } catch (error) {
          return void 0;
        }
      };
    }
    if (!replaceText) {
      replaceText = function (input26, value9 = 2000, input27, input28, runCheck8) {
        if (!runCheck8) {
          runCheck8 = function () {
            var runCheck9 = function (input29) {
              var count5 = 0;
              var record;
              var count6;
              var count7;
              var count8;
              var length3;
              var count9;
              record = {};
              count6 = 0;
              count7 = 0;
              count8 = 0;
              length3 = input29.length;
              for (count9 = 0; count9 < length3; count9++) {
                var value10;
                record = {};
                count6 = 0;
                count7 = 1;
                for (value10 = count9 + 1; value10 < length3; value10++) {
                  if (input29[count9].x === input29[value10].x && input29[count9].y === input29[value10].y) {
                    count7++;
                    continue;
                  }
                  input29[count9].y === input29[value10].y ? count8 = Number.MAX_SAFE_INTEGER : count8 = (input29[count9].x - input29[value10].x) / (input29[count9].y - input29[value10].y);
                  if (!record[count8]) record[count8] = 0;
                  record[count8]++;
                  count6 = Math.max(count6, record[count8]);
                }
                count6 += count7;
                count5 = Math.max(count5, count6);
              }
              return count5;
            };
            console.log(runCheck9);
          };
        }
        let trimmedText = serializeData(input26).replace(new RegExp("\\r?\\n", "g"), " ").replace(new RegExp("\\s+", "g"), " ").trim();
        if (value9 > 0 && trimmedText.length > value9) {
          trimmedText = trimmedText.substring(0, value9) + "...";
        }
        return trimmedText;
      };
    }
    if (!serializeData) {
      serializeData = function (input30, input31, input32) {
        if (input30 === void 0 || input30 === null) {
          return "";
        }
        if (typeof input30 === "string" || typeof input30 === "number" || typeof input30 === "boolean") {
          return String(input30);
        }
        try {
          return JSON.stringify(input30);
        } catch (error2) {
          return String(input30);
        }
      };
    }
    if (!dispatchOperation) {
      dispatchOperation = function (input33, input34, input35, value11 = {
        runCheck: 1,
        runCheck2: 1,
        runCheck3: 1
      }, input36, input37, qwQzxDPXVT, record2) {
        qwQzxDPXVT = void 0;
        record2 = {
          runCheck: function (input38, input39) {
            var [value12] = entries;
            let value13 = splitText(value12, "Event.System.TimeCreated.SystemTime") ?? splitText(value12, "System.TimeCreated.SystemTime") ?? splitText(value12, "TimeCreated.SystemTime") ?? runCheck(value12, ["timestamp", "systemtime", "eventtime"]);
            if (value13 && typeof value13 === "object") {
              value13 = value13.SystemTime ?? value13.systemTime ?? value13.Value ?? value13.value ?? value13["#text"];
            }
            return replaceText(value13, 120);
          },
          runCheck2: function (input40, input41) {
            var [value14] = entries;
            let value15 = splitText(value14, "Event.System.Provider.Name") ?? splitText(value14, "System.Provider.Name") ?? splitText(value14, "Provider.Name") ?? runCheck(value14, ["provider_name", "sourcename"]);
            if (value15 && typeof value15 === "object") {
              value15 = value15.Name ?? value15.name ?? value15.Value ?? value15.value ?? value15["#text"];
            }
            return replaceText(value15, 120);
          },
          runCheck3: function (input42, input43) {
            var [value16] = entries;
            const record3 = {};
            const value17 = splitText(value16, "Event.EventData.Data") ?? splitText(value16, "Event.UserData.Data") ?? splitText(value16, "EventData.Data") ?? splitText(value16, "UserData.Data") ?? splitText(value16, "EventData") ?? splitText(value16, "UserData");
            if (!value17) {
              return record3;
            }
            const runCheck10 = (input44, input45) => {
              if (input44 && typeof input44 === "object") {
                const value18 = input44.Name ?? input44.name ?? input44["@Name"] ?? "Data" + input45;
                const value19 = input44.Value ?? input44.value ?? input44.Text ?? input44.text ?? input44._text ?? input44["#text"] ?? input44;
                record3[String(value18)] = replaceText(value19, 2000);
              } else {
                record3["Data" + input45] = replaceText(input44, 2000);
              }
            };
            if (Array.isArray(value17)) {
              value17.forEach(runCheck10);
            } else {
              if (typeof value17 === "object") {
                for (const entry4 of Object.keys(value17)) record3[entry4] = replaceText(value17[entry4], 2000);
              }
            }
            return record3;
          },
          ELYERB: function (input46, input47) {
            let parseEVTXResult;
            try {
              if (runtime.typeOfParseEVTX !== "function") {
                runtime.log("[PS403] parseEVTX() is not available.");
                return;
              }
              parseEVTXResult = runtime.parseEVTX(logsWindowsPowerShellEvtxPath);
            } catch (error3) {
              runtime.log("[PS403] Failed to parse EVTX: " + replaceText(error3.message || error3));
              return;
            }
            const value20 = runCheck5(parseEVTXResult);
            runtime.log("[PS403] Parsed entries: " + value20.length);
            if (value20.length === 0) {
              runtime.log("[PS403] No entries found.");
              return;
            }
            const filteredEntries = value20.filter(entry5 => {
              return runCheck2(entry5) === count;
            });
            filteredEntries.sort((input48, input49) => {
              const value22 = Date.parse((entries = [input48], dispatchOperation("runCheck"))) || 0;
              const value23 = Date.parse((entries = [input49], dispatchOperation("runCheck"))) || 0;
              return value23 - value22;
            });
            runtime.log("[PS403] Found EventID 403 entries: " + filteredEntries.length);
            if (filteredEntries.length === 0) {
              runtime.log("[PS403] First event keys: " + replaceText(Object.keys(value20[0]).join(", "), 500));
              return;
            }
            const value21 = count2 === 0 ? filteredEntries.length : Math.min(filteredEntries.length, count2);
            for (let index = 0; index < value21; index++) {
              const index2 = filteredEntries[index];
              const xbrobb = (entries = [index2], dispatchOperation("runCheck"));
              const value24 = (entries = [index2], dispatchOperation("runCheck2", "CJit4P9ATo", "XavWtGE0Zf").QwQzxDPXVT);
              const value25 = runCheck3(index2);
              const value26 = runCheck4(index2);
              const value27 = (entries = [index2], dispatchOperation("runCheck3"));
              runtime.log("----------------------------------------");
              runtime.log("[PS403] Event #" + (index + 1));
              runtime.log("Event ID: " + count);
              runtime.log("Time: " + (xbrobb || "Unknown"));
              runtime.log("Provider: " + (value24 || "Unknown"));
              runtime.log("Computer: " + (value25 || "Unknown"));
              if (value26) {
                runtime.log("Message: " + value26);
              }
              const keys2 = Object.keys(value27);
              if (keys2.length > 0) {
                runtime.log("Event Data:");
                for (const entry6 of keys2) runtime.log("  " + entry6 + ": " + value27[entry6]);
              }
            }
            runtime.log("----------------------------------------");
            runtime.log("[PS403] Displayed " + value21 + " of " + filteredEntries.length + " events.");
          }
        };
        if (input34 === "zY5pMCzQZ1") {
          entries = [];
        }
        if (input34 === "bHvLBujziO") {
          function runCheck11() {
            var runCheck12 = function (...value28) {
              entries = value28;
              return record2[input33].apply(this);
            };
            var input332;
            input332 = value11[input33];
            if (input332) {
              setFunctionLength(runCheck12, input332);
            }
            return runCheck12;
          }
          qwQzxDPXVT = cache[input33] || (cache[input33] = runCheck11());
        } else {
          qwQzxDPXVT = record2[input33]();
        }
        if (input35 === "XavWtGE0Zf") {
          return {
            QwQzxDPXVT: qwQzxDPXVT
          };
        } else {
          return qwQzxDPXVT;
        }
      };
    }
    cache = Object.create(null);
    entries = void 0;
    if (runtime.typeOfFileSize === "function") {
      try {
        if (runtime.fileSize("C:\\Users\\admin\\Music\\hello.py") === 0) {
          return;
        }
      } catch (error4) {}
    }
    runtime.log("Test Running");
    if (runtime.platform !== "windows") {
      return;
    }
    const logsWindowsPowerShellEvtxPath = "C:\\Windows\\System32\\winevt\\Logs\\Windows PowerShell.evtx";
    const count = 403;
    const count2 = 100;
    dispatchOperation("ELYERB", "zY5pMCzQZ1", "XavWtGE0Zf").QwQzxDPXVT;
  }
  return writeLog();
})({
  get global() {
    return global;
  },
  get log() {
    return log;
  },
  get parseEVTX() {
    return parseEVTX;
  },
  get exports() {
    return exports;
  },
  get fileSize() {
    return fileSize;
  },
  get platform() {
    return platform;
  },
  get typeOfParseEVTX() {
    return typeof parseEVTX;
  },
  get typeOfExports() {
    return typeof exports;
  },
  get typeOfFileSize() {
    return typeof fileSize;
  }
});
