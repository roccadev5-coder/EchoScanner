// uuid: de53cdb0-3b74-430b-8da8-dd21ea987bb0
// name: Jacobs Ladder

const text = "\n\nrule VM {\n    strings:\n        $s1 = {41 69 6D 62 6F 74}\n        $s2 = {69 69 6D 67 75 69 5F 69 6D 70 6C 5F 64 78 31 31}\n    condition:\n        all of them\n}\n\nrule VMA {\n    strings: \n        $s1 = {57 72 69 74 65 50 72 6F 63 65 73 73 4D 65 6D 6F 72 79}\n        $s2 = {56 43 52 55 4E 54 49 4D 45 31 34 30 2E 64 6C 6C}\n    condition:\n        all of them\n        \n}",
  fn = (arg1, arg2) => {
    return walk(arg1, async arg1_2 => {
      return arg2(arg1_2);
    });
  },
  list = ["C:/Windows/System32/wbem", "C:/Windows/System32/Speech", "C:/Windows/System32/spool", "C:/Windows/System32/pt-BR", "C:\\Windows\\System32\\config\\systemprofile\\AppData\\Local"],
  fn_2 = async arg1_3 => {
    const fileSizeResult = await fileSize(arg1_3);
    return fileSizeResult > 1 && fileSizeResult <= 90000000;
  },
  fn_3 = arg1_4 => {
    for (const item of arg1_4) {
      fn(item, async arg1_5 => {
        if (!(await fn_2(arg1_5))) {
          return;
        }
        if (!arg1_5.endsWith(".dll") && !arg1_5.endsWith(".tmp") && !arg1_5.endsWith(".mui") && !arg1_5.endsWith(".mof")) {
          return;
        }
        const yaraResult = yara(arg1_5, text);
        if (yaraResult?.length) {
          const avBhuF_5 = arg1_5.split(new RegExp("[/\\\\]", "")).pop().toLowerCase();
          result("System32 DLL Injection Scan #1", severe);
          log("Babaca ta usando [" + avBhuF_5 + "] achando que é esperto");
        }
      });
    }
  };
return fn_3(list);