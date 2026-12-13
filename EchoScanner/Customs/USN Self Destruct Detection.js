// uuid: 4212cd82-d232-442c-89f3-53329d70431c
// name: Detection Codes

const fn = async (arg1, arg2) => {
    await walk(arg1, async arg1_2 => {
      if (arg1_2 === arg1) {
        await arg2(arg1_2);
      }
    });
  },
  fn_2 = arg1_3 => {
    return arg1_3.substring(0, arg1_3.lastIndexOf("/") + 1);
  },
  fn_3 = arg1_4 => {
    return arg1_4.split(new RegExp("[/\\\\]", "")).pop();
  },
  fn_4 = arg1_5 => {
    return arg1_5.split(".").pop();
  },
  fn_5 = arg1_6 => {
    return arg1_6.endsWith(".exe") || arg1_6.endsWith(".dll");
  },
  fn_6 = arg1_7 => {
    const map = new Map();
    arg1_7.forEach(item => {
      if (item.reason === "rename_a") {
        map.set(item.timestamp, item.path);
      }
    });
    return map;
  },
  fn_7 = async (arg1_8, arg2_2, arg3) => {
    if (fn_5(arg1_8.path)) {
      await fn_8(arg1_8, arg3);
    } else {
      if (arg1_8.reason === "rename_b") {
        await fn_9(arg1_8, arg2_2, arg3);
      }
    }
  },
  fn_8 = async (arg1_9, arg2_3) => {
    fn_2(arg1_9.path);
    fn_3(arg1_9.path);
    const fileSizeResult = fileSize(arg1_9.path);
    if (fileSizeResult < 1 && !arg2_3.has(arg1_9.path)) {
      arg2_3.add(arg1_9.path);
      await fn(arg1_9.path, async arg1_10 => {
        const fn_3Result = fn_3(arg1_10);
        if (arg1_10 === arg1_9.path) {
          if (!arg1_9.path.startsWith("c:/")) {
            result("Found Self Destruct in Instance [[" + fn_3Result + "]]", severe);
          }
          log("generic self destruct " + arg1_10);
        }
      });
    }
  },
  fn_9 = async (arg1_11, arg2_4, arg3_2) => {
    const entry = arg2_4.get(arg1_11.timestamp);
    if (entry) {
      const fn_4Result = fn_4(entry);
      if (fn_4Result === "exe" || fn_4Result === "dll") {
        const fn_4Result_2 = fn_4(arg1_11.path);
        if (fn_4Result_2 !== fn_4Result) {
          const fn_2Result = fn_2(entry),
            fn_2Result_2 = fn_2(arg1_11.path),
            fn_3Result_2 = fn_3(entry);
          if (fn_2Result_2 === fn_2Result && !arg3_2.has(fn_2Result)) {
            log("old: " + entry + " new: " + arg1_11.path);
            arg3_2.add(fn_2Result);
          }
        }
      }
    }
  },
  fn_10 = async arg1_12 => {
    const fn_6Result = fn_6(arg1_12),
      set_2 = new Set();
    for (const item_2 of arg1_12) {
      if (item_2.reason === "data_change" || item_2.reason === "rename_b") {
        await fn_7(item_2, fn_6Result, set_2);
      }
    }
  };
return (async () => {
  const journalResult = journal();
  await fn_10(journalResult);
})();