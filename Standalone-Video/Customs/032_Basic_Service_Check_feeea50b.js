// Basic Service Check
// UUID: feeea50b-b74a-4c9b-93e7-159aec4579c4
// Deobfuscated from 032_Basic_Service_Check_feeea50b.json; detection messages, rules and paths preserved.
(function (runtime) {
  var cache;
  var value;
  cache = Object.create(null);
  value = void 0;
  function dispatchOperation(input, input2, input3, value2 = {
    m9OyMQ: 1
  }, input4, input5, eMqIu7Gd9B, record) {
    eMqIu7Gd9B = void 0;
    record = {
      m9OyMQ: function (input6, input7) {
        var [value3] = value;
        const date = new Date();
        const value4 = Math.floor((date.getTime() - value3 * 1000) / 1000);
        const record2 = {
          year: 31536000,
          month: 2592000,
          week: 604800,
          day: 86400,
          hour: 3600,
          minute: 60,
          second: 1
        };
        for (const [entry, entry2] of Object.entries(record2)) {
          const value5 = Math.floor(value4 / entry2);
          if (value5 > 0) {
            return "" + value5 + " " + entry + (value5 > 1 ? "s" : "") + " ago";
          }
        }
        return "just now";
      }
    };
    if (input2 === "Zg2Nx01lO7") {
      value = [];
    }
    if (input2 === "EtR0R5xZqp") {
      function runCheck() {
        var runCheck2 = function (...value6) {
          value = value6;
          return record[input].apply(this);
        };
        var input8;
        input8 = value2[input];
        if (input8) {
          setFunctionLength(runCheck2, input8);
        }
        return runCheck2;
      }
      eMqIu7Gd9B = cache[input] || (cache[input] = runCheck());
    } else {
      eMqIu7Gd9B = record[input]();
    }
    if (input3 === "nlhA1gmY8v") {
      return {
        eMqIu7Gd9B: eMqIu7Gd9B
      };
    } else {
      return eMqIu7Gd9B;
    }
  }
  function setFunctionLength(input9, value7 = 1) {
    Object.defineProperty(input9, "length", {
      value: value7,
      configurable: false
    });
    return input9;
  }
  const patterns = ["eventlog", "dcomlaunch", "plugplay", "schedule", "sysmain", "bam", "diagtrack"];
  runtime.log("=======================| Critical Services Check |=======================");
  return patterns.forEach(entry3 => {
    const processEntry = runtime.serviceInfo(entry3);
    if (!processEntry) {
      runtime.result("Missing critical service [[" + entry3 + "]]");
      runtime.log("=============================================================");
      return;
    }
    if (processEntry.state !== "RUNNING") {
      runtime.result("Critical service not running [[" + entry3 + "]] (state=" + processEntry.state + ")");
      runtime.log("=============================================================");
      return;
    }
    if (!processEntry.pid || processEntry.pid === 0) {
      runtime.result("Critical service [[" + entry3 + "]] running but PID unavailable");
      runtime.log("=============================================================");
      return;
    }
    const processDetails = runtime.processInfo(processEntry.pid);
    if (!processDetails) {
      runtime.result("Failed to retrieve process info for [[" + entry3 + "]]");
      runtime.log("=============================================================");
      return;
    }
    runtime.log("Found " + processEntry.display_name);
    runtime.log("State: " + processEntry.state);
    runtime.log("Started: " + (value = [processDetails.start_time], dispatchOperation("m9OyMQ")));
    runtime.log("Query: " + entry3);
    runtime.log("=============================================================");
  });
})({
  get global() {
    return global;
  },
  get log() {
    return log;
  },
  get serviceInfo() {
    return serviceInfo;
  },
  get result() {
    return result;
  },
  get processInfo() {
    return processInfo;
  }
});
