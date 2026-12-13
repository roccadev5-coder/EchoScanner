// uuid: b047ed0d-964a-4824-a6d0-3ddf132b5dbb
// name: LEGACY

let GILTPT = "" + currentUserFolder + "/AppData/Local",
  text = "fivemremote";
const fn = arg1 => {
    const text_2 = arg1.toLowerCase().replace(new RegExp("\\\\", "g"), "/");
    return text_2.substring(text_2.lastIndexOf("/") + 1);
  },
  AehnaH = (arg1_2, arg2) => {
    for (const item of arg1_2) {
      if (fn(item) === arg2) {
        return true;
      }
    }
    return false;
  },
  fn_2 = async () => {
    const subDirsResult = subDirs(GILTPT);
    if (!subDirsResult?.length) {
      return;
    }
    if (AehnaH(subDirsResult, text)) {
      result("FiveM Remote Directory #1", severe);
    }
  };
return fn_2();