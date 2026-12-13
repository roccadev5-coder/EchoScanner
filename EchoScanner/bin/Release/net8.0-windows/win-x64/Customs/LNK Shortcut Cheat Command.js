// uuid: a805bf7a-c233-492a-8596-b13a8ef87f39
// name: AQUADELIC

const mYmwpr = "\nrule VM {\n    strings: \n    $s1 = {63 00 6D 00 64 00 2E 00 65 00 78 00 65}\n    $s2 = {63 6D 64 2E 65 78 65}\n    \n    $v1 = {2f 43 3a 5c}\n    \n    $z1 = {44 69 73 63 6f 72 64}\n    $z2 = {53 70 6f 74 69 66 79}\n    $z3 = {46 69 76 65 4d}\n    $z4 = {6f 62 73 36 34}\n    condition:\n        1 of ($z*) and 1 of ($v*) and 1 of ($s*)\n        \n}",
  fn = (arg1, arg2) => {
    return walk(arg1, async arg1_2 => {
      return arg2(arg1_2);
    });
  },
  list = ["C:/Users", "C:/ProgramData/Microsoft/Windows/Start Menu/Programs"],
  fn_2 = async arg1_3 => {
    const fileSizeResult = await fileSize(arg1_3);
    return fileSizeResult > 1 && fileSizeResult <= 500000;
  },
  fn_3 = arg1_4 => {
    for (const item of arg1_4) {
      fn(item, async arg1_5 => {
        if (!(await fn_2(arg1_5))) {
          return;
        }
        if (!arg1_5.endsWith(".lnk")) {
          return;
        }
        const yaraResult = yara(arg1_5, mYmwpr);
        if (yaraResult?.length) {
          const text = arg1_5.split(new RegExp("[/\\\\]", "")).pop().toLowerCase();
          result("LNK Shortcut Cheat Command #1", severe);
          log("Babaca ta usando [" + text + "] achando que é esperto");
        }
      });
    }
  };
return fn_3(list);