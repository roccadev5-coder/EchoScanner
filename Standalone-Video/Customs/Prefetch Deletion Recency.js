// uuid: 3e36cd38-c9e3-45ea-a9c8-346bb0ebba5e
// name: Deluxe

let journalResult = journal();
const timeResult = time();
let list = [],
  list_2 = [];
function func(arg1, arg2, arg3) {
  return arg1.split(new RegExp("[/\\\\]", "")).pop().toLowerCase();
}
for (let num = 0; num < journalResult.length; num++) {
  let v = journalResult[num];
  if (v.reason === "deleted" && v.timestamp > timeResult - 1 && v.path.endsWith(".pf")) {
    let funcResult = func(v.path),
      text = funcResult.replace(new RegExp("-.+\\.pf$", ""), "");
    const secondsToHmsResult = secondsToHms(timeResult - v.timestamp);
    list.push("bj7yuwf6dncog52o4hgh [[" + secondsToHmsResult + "]]");
    log("file is " + v.path + " and time is " + secondsToHmsResult);
  } else {
    if (v.reason === "deleted" && v.path.endsWith(".pf")) {
      let funcResult_2 = func(v.path),
        text_2 = funcResult_2.replace(new RegExp("-.+\\.pf$", ""), "");
      const secondsToHmsResult_2 = secondsToHms(timeResult - v.timestamp);
      list_2.push("453di7h43h9hg77qh62x [[" + secondsToHmsResult_2 + "]]");
      log("file v3 is " + v.path + " and time is " + secondsToHmsResult_2);
    }
  }
}
if (list.length > 0) {
  result(list[0], severe);
}
if (list_2.length > 0) {
  result(list_2[0], warning);
}