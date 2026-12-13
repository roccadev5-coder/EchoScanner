// uuid: fbf27173-8501-4550-98c5-e71f396718ca
// name: COLD

const AqYgYny = "\nrule embaixador {\n    strings:\n        $emb1 = {42 00 6F 00 6F 00 74 00 30 00 30 00 30 00 31 00 01 00 00 00 86 00 55 00 45 00 46 00 49 00 3A}\n        $emb2 = {42 00 6F 00 6F 00 74 00 30 00 30 00 30 00 31 00 55 00 45 00 46 00 49 00 3A}\n        $emb3 = {42 00 6F 00 6F 00 74 00 30 00 30 00 30 00 31 00 01 00 00 00 98 00 55 00 45 00 46 00 49 00 3A}\n        \n        $x1 = {30 00 30 00 30 00 31 00 55 00 45 00 46 00 49 00  3A 00 43 00 44 00 2F 00 44 00 56 00 44}\n    condition:\n        any of ($emb*) and not any of ($x*)\n}",
  fn = arg1 => {
    return arg1.split(new RegExp("[/\\\\]", "")).pop();
  };
let flag = false;
const text = "C:\\Windows\\Logs\\";
let list = [];
walk(text, arg1_2 => {
  const fnResult = fn(arg1_2);
  if (fnResult.endsWith(".log")) {
    const lastWriteResult = lastWrite(arg1_2);
    if (lastWriteResult !== 0) {
      list.push({
        path: arg1_2,
        lastWrite: lastWriteResult
      });
    }
  }
});
list.sort((arg1_3, arg2) => {
  return arg2.lastWrite - arg1_3.lastWrite;
});
const list_2 = list.slice(0, 10);
for (const item of list_2) {
  if (flag) {
    break;
  }
  const yaraResult = yara(item.path, AqYgYny);
  if (yaraResult.length > 0) {
    flag = true;
    result("UEFI Boot Entry Log Scan #1", severe);
  }
}