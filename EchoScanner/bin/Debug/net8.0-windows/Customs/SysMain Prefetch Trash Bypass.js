// uuid: ed80c2d5-bbc0-4ca3-9e7b-403678828f25
// name: heaven scent

const fn = arg1 => {
    return arg1.split(new RegExp("[/\\\\]", "")).pop();
  },
  fn_2 = (arg1_2, arg2) => {
    return walk(arg1_2, async arg1_3 => {
      return arg2(arg1_3);
    });
  },
  serviceInfoResult = serviceInfo("sysmain");
if (serviceInfoResult.state === "RUNNING") {
  const pid_2 = serviceInfoResult.pid,
    processInfoResult = processInfo(pid_2);
  fn_2("C:\\Program Files\\Google\\Chrome\\Application", async arg1_4 => {
    let fnResult = fn(arg1_4);
    if (fnResult.toLowerCase() === "chrome.exe") {
      let flag = false,
        list = [];
      await fn_2("C:\\Windows\\Prefetch", async arg1_5 => {
        let fnResult_2 = fn(arg1_5);
        list.push(fnResult_2);
        if (fnResult_2.toLowerCase().includes("chrome.exe")) {
          flag = true;
        }
        if (fnResult_2.toLowerCase().includes("brave.exe")) {
          const fileSizeResult = fileSize(arg1_5);
          if (fileSizeResult === 0 && !this.braveAlertTriggered) {
            result("Trash Method Bypass in Instance [NDS]", severe);
            this.braveAlertTriggered = true;
          }
        }
      });
      if (!flag) {
        result("SysMain Prefetch Trash Bypass #1", severe);
      }
      if (list.length > 70) {
        let found = list.some(item => {
          return item.toLowerCase().includes("powershell.exe");
        });
        if (!found) {}
      }
    }
  });
}
return fn_2("" + currentUserFolder + "\\AppData\\Roaming\\Microsoft\\Windows\\PowerShell\\PSReadLine", async arg1_6 => {
  const fnResult_3 = fn(arg1_6);
  if (fnResult_3.toLowerCase() === "consolehost_history.txt") {
    const fileSizeResult_2 = fileSize(arg1_6);
    if (fileSizeResult_2 === 0) {
      result("SysMain Prefetch Trash Bypass #2", severe);
    }
  }
});