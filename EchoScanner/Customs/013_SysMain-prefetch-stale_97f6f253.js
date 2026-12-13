// SysMain-prefetch-stale
// UUID: 97f6f253-b5d6-4205-a8a1-cce7ad0f10a7
// Deobfuscated from 013_SysMain-prefetch-stale_97f6f253.json; detection messages, rules and paths preserved.
(function (runtime) {
  function multiplyValues(input, input2, input3) {
    switch (input) {
      case "qHlPea5":
        return input2 * input3;
    }
  }
  let processEntry = runtime.serviceInfo("sysmain");
  if (processEntry && processEntry.pid) {
    let value = null;
    let count = 0;
    runtime.walk("c:/windows/prefetch", filePath => {
      const lastWriteTime = runtime.lastWrite(filePath);
      if (lastWriteTime > count) {
        count = lastWriteTime;
        value = filePath;
      }
    });
    const timestamp = runtime.time();
    if (value) {
      const value2 = timestamp - count;
      const value3 = multiplyValues("qHlPea5", 15, 60);
      if (value2 > value3) {
        runtime.result("7czxc6hafdztqcd7kf2z", runtime.severe);
        runtime.log("l. r. " + new Date(count * 1000).toLocaleString());
      }
    }
  }
})({
  get global() {
    return global;
  },
  get serviceInfo() {
    return serviceInfo;
  },
  get walk() {
    return walk;
  },
  get lastWrite() {
    return lastWrite;
  },
  get time() {
    return time;
  },
  get result() {
    return result;
  },
  get severe() {
    return severe;
  },
  get log() {
    return log;
  }
});
