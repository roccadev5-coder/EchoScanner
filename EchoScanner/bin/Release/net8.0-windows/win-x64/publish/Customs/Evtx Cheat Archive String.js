// uuid: 4f905412-a8a1-41ae-8560-1a7bcf5455cb
// name: Purpose

const text = "\nrule djboy {\n    strings: \n      $u1 = {65 00 63 00 73 00 74 00 61 00 73 00 79 00 2E 00 7A 00 69 00 70}\n      $u2 = {65 63 73 74 61 73 79 2E 7A 69 70}\n    condition:\n      any of them\n        \n}",
  fn = (arg1, arg2) => {
    return walk(arg1, async arg1_2 => {
      return arg2(arg1_2);
    });
  },
  list = ["C:/Windows/System32/winevt/Logs"];
let flag = false;
const fn_2 = arg1_3 => {
  for (const item of arg1_3) {
    fn(item, async arg1_4 => {
      if (flag) {
        return;
      }
      if (!arg1_4.endsWith(".evtx")) {
        return;
      }
      const yaraResult = yara(arg1_4, text);
      if (yaraResult?.length && !flag) {
        flag = true;
        result("Trash Method Bypass in use [DKC]", severe);
      }
    });
  }
};
return fn_2(list);