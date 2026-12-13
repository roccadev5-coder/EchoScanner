// uuid: 296fe4e5-0dbd-48cb-a145-c1d712f22b39
// name: KRYD

const text = "\nrule EE {\n    strings:\n        $emb1 = {42 00 6F 00 6F 00 74 00 30 00 30 00 30 00 31 00 01 00 00 00 86 00 55 00 45 00 46 00 49 00 3A}\n        $emb2 = {42 00 6F 00 6F 00 74 00 30 00 30 00 30 00 31 00 55 00 45 00 46 00 49 00 3A}\n        \n        $x1 = {30 00 30 00 30 00 31 00 55 00 45 00 46 00 49 00  3A 00 43 00 44 00 2F 00 44 00 56 00 44}\n    condition:\n        any of ($emb*) and not any of ($x*)\n}\n",
  fn = arg1 => {
    return arg1.split(new RegExp("[/\\\\]", "")).pop();
  };
let flag = false;
const fn_2 = (arg1_2, arg2) => {
  return walk(arg1_2, async arg1_3 => {
    return arg2(arg1_3);
  });
};
return fn_2("C:\\Windows\\Logs\\", async arg1_4 => {
  if (flag) {
    return;
  }
  const fnResult = fn(arg1_4);
  if (fnResult.endsWith(".log")) {
    const yaraResult = yara(arg1_4, text);
    if (yaraResult.length > 0) {
      flag = true;
      result("UEFI Boot0001 Log Scan #1", severe);
    }
  }
});