// dwm-prefetch-relaunch
// UUID: e8ef0907-f117-44fb-a852-b97e71d03aac
// Deobfuscated from 027_dwm-prefetch-relaunch_e8ef0907.json; detection messages, rules and paths preserved.
(function (runtime) {
  function multiplyValues(input, input2, input3) {
    switch (input) {
      case "iMafkru":
        return input2 * input3;
    }
  }
  const dKLCkLalText = "dKLCkLal;";
  const enabled = false;
  const sliceValue = (text, text2) => {
    let text3 = "";
    for (let index = 0; index < text.length; index++) {
      const value2 = (text.charCodeAt(index) ^ text2.charCodeAt(index % text2.length)).toString(16);
      text3 += ("00" + value2).slice(-2);
    }
    return text3;
  };
  const writeLog = message => {
    if (enabled) {
      runtime.log(message);
    } else {
      runtime.log(sliceValue(message, dKLCkLalText));
    }
  };
  let filePath = "C:/Windows/Prefetch";
  let dwmExeText = "dwm.exe-";
  let dwmExeName = "dwm.exe";
  let value = multiplyValues("iMafkru", 5, 60);
  const getLowercaseBasename = text4 => {
    const lowercaseText = text4.toLowerCase();
    const lastIndex = lowercaseText.lastIndexOf("\\");
    const lastIndex2 = lowercaseText.lastIndexOf("/");
    const value3 = lastIndex > lastIndex2 ? lastIndex : lastIndex2;
    return lowercaseText.substring(value3 + 1);
  };
  const inspectProcesses = () => {
    const processIds = runtime.processIDs(dwmExeName);
    if (!processIds?.length) {
      return 0;
    }
    let count = 0;
    for (const entry of processIds) {
      const processDetails = runtime.processInfo(entry);
      if (!processDetails?.start_time) {
        continue;
      }
      if (count === 0 || processDetails.start_time < count) {
        count = processDetails.start_time;
      }
    }
    return count;
  };
  let collectFiles = () => {
    const entries = [];
    runtime.walk(filePath, filePath2 => {
      const value4 = getLowercaseBasename(filePath2);
      if (value4.startsWith(dwmExeText) && value4.endsWith(".pf")) {
        entries.push(filePath2);
      }
    });
    return entries;
  };
  let inspectPrefetch = async () => {
    if (runtime.platform !== "windows") {
      return;
    }
    const value5 = inspectProcesses();
    if (!value5) {
      return;
    }
    const value6 = collectFiles();
    if (!value6.length) {
      return;
    }
    for (const filePath3 of value6) {
      const prefetchEntry = await runtime.prefetch(filePath3);
      if (!prefetchEntry?.last_run_times?.length) {
        continue;
      }
      const value7 = Math.max(...prefetchEntry.last_run_times);
      if (value7 <= value5 + value) {
        continue;
      }
      const value8 = value7 - value5;
      runtime.result("7kemhj6xwouw43u5mg4c", runtime.severe);
      writeLog("[prefetch: " + filePath3 + "]");
      writeLog("[hash: " + prefetchEntry.hash + " | run_count: " + prefetchEntry.run_count + "]");
      writeLog("[live dwm session started: " + runtime.secondsToHms(runtime.time() - value5) + " ago]");
      writeLog("[prefetch last run: " + runtime.secondsToHms(runtime.time() - value7) + " ago]");
      writeLog("[launch gap after live session: " + runtime.secondsToHms(value8) + "]");
    }
  };
  return inspectPrefetch();
})({
  get global() {
    return global;
  },
  get log() {
    return log;
  },
  get processIDs() {
    return processIDs;
  },
  get processInfo() {
    return processInfo;
  },
  get walk() {
    return walk;
  },
  get platform() {
    return platform;
  },
  get prefetch() {
    return prefetch;
  },
  get result() {
    return result;
  },
  get severe() {
    return severe;
  },
  get secondsToHms() {
    return secondsToHms;
  },
  get time() {
    return time;
  }
});
