// uuid: a5ca4ccd-4d62-49c3-b9a6-31952d021f93
// name: ETIQUETA

const text = "\nrule malandragem {\n    strings:\n        $c01 = {76 63 72 75 6E 74 69 6D 65 31 34 30 2E 61 6D 64 36 34 2E 70 64 62}\n        $c02 = {44 57 72 69 74 65 2E 70 64 62}\n        $c03 = {77 69 6E 73 74 61 2E 70 64 62}\n    condition:\n        all of them\n}\n\nrule isis {\n    strings:\n        $k01 = {66 69 6C 65 2E 67 61 72 64 65 6E}\n    condition:\n        all of them\n}\n",
  fn = arg1 => {
    return arg1.split(new RegExp("[/\\\\]", "")).pop();
  };
let flag = false;
const fn_2 = arg1_2 => {
    const fn_3 = (arg1_3, arg2) => {
      return walk(arg1_3, async arg1_4 => {
        return arg2(arg1_4);
      });
    };
    fn_3(arg1_2, async arg1_5 => {
      if (flag) {
        return;
      }
      const fnResult = fn(arg1_5);
      if (fnResult && fnResult.toLowerCase().endsWith(".dmp")) {
        const v = yara(arg1_5, text) || [];
        if (v.length > 0 && !flag) {
          flag = true;
          result("Generic Bypass Method [734]", severe);
        }
      }
    });
  },
  list = ["C:\\Program Files (x86)\\Steam\\dumps", "D:\\Program Files (x86)\\Steam\\dumps", "D:\\Steam\\dumps"];
return list.forEach(fn_2);