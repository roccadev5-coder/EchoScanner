// uuid: 4eb7af15-b14f-437f-8827-1bfe97a89e69
// name: TEMAKI APERTADO

function func(arg1, pAwhRa_4, arg3) {
  switch (arg1) {
    case "OdtwMx":
      return pAwhRa_4 * arg3;
  }
}
const text = "dKLCkLal;",
  flag = false,
  fn = (arg1_2, arg2) => {
    let text_5 = "";
    for (let num = 0; num < arg1_2.length; num++) {
      const lQhowcE_2 = (arg1_2.charCodeAt(num) ^ arg2.charCodeAt(num % arg2.length)).toString(16);
      text_5 += ("00" + lQhowcE_2).slice(-2);
    }
    return text_5;
  },
  fn_2 = arg1_3 => {
    if (flag) {
      log(arg1_3);
    } else {
      log(fn(arg1_3, text));
    }
  };
let text_2 = "C:/Windows/Prefetch",
  text_3 = "dwm.exe-",
  text_4 = "dwm.exe",
  funcResult = func("OdtwMx", 5, 60);
const fn_3 = arg1_4 => {
    const text_6 = arg1_4.toLowerCase(),
      index = text_6.lastIndexOf("\\"),
      index_2 = text_6.lastIndexOf("/"),
      v = index > index_2 ? index : index_2;
    return text_6.substring(v + 1);
  },
  fn_4 = () => {
    const processIDsResult = processIDs(text_4);
    if (!processIDsResult?.length) {
      return 0;
    }
    let num_2 = 0;
    for (const item of processIDsResult) {
      const processInfoResult = processInfo(item);
      if (!processInfoResult?.start_time) {
        continue;
      }
      if (num_2 === 0 || processInfoResult.start_time < num_2) {
        num_2 = processInfoResult.start_time;
      }
    }
    return num_2;
  };
let fn_5 = () => {
    const list = [];
    walk(text_2, arg1_5 => {
      const fn_3Result = fn_3(arg1_5);
      if (fn_3Result.startsWith(text_3) && fn_3Result.endsWith(".pf")) {
        list.push(arg1_5);
      }
    });
    return list;
  },
  fn_6 = async () => {
    if (platform !== "windows") {
      return;
    }
    const fn_4Result = fn_4();
    if (!fn_4Result) {
      return;
    }
    const fn_5Result = fn_5();
    if (!fn_5Result.length) {
      return;
    }
    for (const item_2 of fn_5Result) {
      const prefetchResult = await prefetch(item_2);
      if (!prefetchResult?.last_run_times?.length) {
        continue;
      }
      const lQhowcE_5 = Math.max(...prefetchResult.last_run_times);
      if (lQhowcE_5 <= fn_4Result + funcResult) {
        continue;
      }
      const value = lQhowcE_5 - fn_4Result;
      result("DWM Prefetch Relaunch #1", severe);
      fn_2("[prefetch: " + item_2 + "]");
      fn_2("[hash: " + prefetchResult.hash + " | run_count: " + prefetchResult.run_count + "]");
      fn_2("[live dwm session started: " + secondsToHms(time() - fn_4Result) + " ago]");
      fn_2("[prefetch last run: " + secondsToHms(time() - lQhowcE_5) + " ago]");
      fn_2("[launch gap after live session: " + secondsToHms(value) + "]");
    }
  };
return fn_6();