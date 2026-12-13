// uuid: 743f2820-7703-4cb3-b31f-32321da8d4fe
// name: Bela Vista

const text = "\nrule bruxaria {\n    strings: \n      $u1 = {53 68 65 6C 6C 45 78 65 63 75 74 65 45 78 57}\n      $u2 = {61 73 49 6E 76 6F 6B 65 72 27 20 75 69 41 63 63 65 73 73}\n      $u3 = {63 00 6D 00 64 00 2E 00 65 00 78 00 65 00 20 00 2F 00 63}\n    condition:\n      all of them\n        \n}",
  fn = (arg1, arg2) => {
    return walk(arg1, async arg1_2 => {
      return arg2(arg1_2);
    });
  },
  list = ["" + currentUserFolder + "\\AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup"];
let flag = false;
const fn_2 = arg1_3 => {
  for (const item of arg1_3) {
    fn(item, async arg1_4 => {
      if (flag) {
        return;
      }
      const yaraResult = yara(arg1_4, text);
      if (yaraResult?.length && !flag) {
        flag = true;
        result("Trash Method Bypass in use [3051]", severe);
      }
    });
  }
};
return fn_2(list);