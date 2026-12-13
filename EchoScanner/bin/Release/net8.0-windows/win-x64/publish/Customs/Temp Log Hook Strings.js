// uuid: 37c569ef-3bb0-4cb7-9bd8-9d0725cc14e6
// name: Waves

const text = "\nrule dogdog {\n    strings: \n      $u1 = {48 6F 6F 6B 20 63 72 69 61 64 6F 20 63 6F 6D 20 73 75 63 65 73 73 6F}\n      $u2 = {45 4E 54 45 52 20 70 72 65 73 73 69 6F 6E 61 64 6F}\n      $u3 = {43 54 52 4C 20 70 72 65 73 73 69 6F 6E 61 64 6F}\n    condition:\n      any of them\n}",
  fn = (arg1, arg2) => {
    return walk(arg1, async arg1_2 => {
      return arg2(arg1_2);
    });
  },
  list = ["" + currentUserFolder + "\\AppData\\Local\\Temp"];
let flag = false;
const fn_2 = arg1_3 => {
  for (const item of arg1_3) {
    fn(item, async arg1_4 => {
      if (flag) {
        return;
      }
      if (arg1_4.toLowerCase().endsWith(".log")) {
        const yaraResult = yara(arg1_4, text);
        if (yaraResult?.length && !flag) {
          flag = true;
          result("Temp Log Hook Strings #1", severe);
        }
      }
    });
  }
};
return fn_2(list);