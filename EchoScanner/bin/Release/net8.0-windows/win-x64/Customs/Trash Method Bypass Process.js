// uuid: caa50c91-8033-4cb9-8d49-a3648a672735
// name: Godly

const inzmtC = arg1 => {
    return arg1.split(new RegExp("[/\\\\]", "")).pop();
  },
  fn = (arg1_2, arg2) => {
    return walk(arg1_2, arg1_3 => {
      return arg2(arg1_3);
    });
  };
function func(arg1_4, arg2_2) {
  const list = ["obs64.exe", "chrome.exe", "msedge.exe", "brave,exe", "discord.exe", "discordcanary.exe", "steam.exe", "spotify.exe"],
    SoOmyM_7 = serviceInfo("sysmain");
  list.forEach(item => {
    const processIDsResult = processIDs(item);
    if (processIDsResult.length > 0) {
      processInfo(processIDsResult[0]);
      let flag = false;
      fn("C:\\Windows\\Prefetch", arg1_5 => {
        let text = inzmtC(arg1_5).toLowerCase(),
          total = text.split(".exe")[0] + ".exe",
          text_2 = item.toLowerCase();
        if (total === text_2) {
          flag = true;
        }
      });
      if (!flag && SoOmyM_7.state === "RUNNING") {
        const pid_2 = SoOmyM_7.pid,
          processInfoResult = processInfo(pid_2);
        result("Trash Method Bypass in Instance [30] [[" + item + "]]", severe);
        log("suck me loser");
      }
    }
  });
}
return func();