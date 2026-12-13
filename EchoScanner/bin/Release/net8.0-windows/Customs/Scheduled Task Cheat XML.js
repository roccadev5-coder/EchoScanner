// uuid: dc4d6de6-fc76-48d3-9413-6bf2681700d9
// name: Nice For What

const text = "rule cadiquee {\n    strings:\n        $ui1 = {3C 00 41 00 72 00 67 00 75 00 6D 00 65 00 6E 00 74 00 73 00 3E}\n        $ui2 = {20 00 20 00 20 00 20 00 3C 00 45 00 78 00 65 00 63 00 3E 00 0D 00 0A 00 20 00 20 00 20 00 20 00 20 00 20 00 3C 00 43 00 6F 00 6D 00 6D 00 61 00 6E 00 64 00 3E}\n        $ui3 = {48 00 69 00 67 00 68 00 65 00 73 00 74 00 41 00 76 00 61 00 69 00 6C 00 61 00 62 00 6C 00 65}\n        $ui4 = {4C 00 6F 00 67 00 6F 00 6E 00 54 00 72 00 69 00 67 00 67 00 65 00 72 00 3E 00 0D 00 0A 00 20 00 20 00 20 00 20 00 20 00 20 00 3C 00 45 00 6E 00 61 00 62 00 6C 00 65 00 64 00 3E 00 74 00 72 00 75 00 65}\n        $ui5 = {55 00 73 00 65 00 55 00 6E 00 69 00 66 00 69 00 65 00 64 00 53 00 63 00 68 00 65 00 64 00 75 00 6C 00 69 00 6E 00 67 00 45 00 6E 00 67 00 69 00  6E 00 65 00 3E 00 74 00 72 00 75 00 65}\n        $a = {44 00 61 00 79 00 73 00 49 00 6E 00 74 00 65 00 72 00 76 00 61 00 6C}\n        $b = {70 00 75 00 73 00 68 00 74 00 6F 00 69 00 6E 00 73 00 74 00 61 00 6C 00 6C}\n        $c = {68 00 70 00 61 00 74 00 63 00 68 00 6D 00 6F 00 6E 00 54 00 61 00 73 00 6B}\n        $d = {53 00 79 00 73 00 6D 00 6F 00 6E 00 2E 00 65 00 78 00 65}\n    condition:\n        5 of ($ui*) and not $a and not $b and not $c and not $d\n}\n\nrule anquem {\n    strings:\n        $ui1 = {37 00 7A 00 46 00 4D 00 2E 00 65 00 78 00 65}\n    condition:\n        all of them\n}\n\nrule uoruam {\n    strings:\n        $ui1 = \"cmd.exe\"\n        $ui2 = \"<Priority>7\"\n        \n        $a = {68 00 70 00 61 00 74 00 63 00 68 00 6D 00 6F 00 6E 00 54 00 61 00 73 00 6B}\n        $d = {53 00 79 00 73 00 6D 00 6F 00 6E 00 2E 00 65 00 78 00 65}\n    condition:\n        2 of ($ui*) and not $a and not $d\n}\n\nrule ducn2 {\n    strings:\n        $ui1 = \"Start-Process cmd\" nocase wide\n        \n        $d = {53 00 79 00 73 00 6D 00 6F 00 6E 00 2E 00 65 00 78 00 65}\n    condition:\n        1 of ($ui*) and not $d\n}\n\n\nrule rettt {\n    strings:\n        $ui1 = {63 00 68 00 72 00 6F 00 6D 00 65 00 2E 00 65 00 78 00 65}\n        $ui2 = {3C 00 50 00 72 00 69 00 6F 00 72 00 69 00 74 00 79 00 3E 00 37}\n    condition:\n        all of them\n}\n",
  fn = (arg1, arg2) => {
    return walk(arg1, async arg1_2 => {
      return arg2(arg1_2);
    });
  };
return fn("C:/Windows/System32/Tasks/", async arg1_3 => {
  let yaraResult = yara(arg1_3, text);
  if (yaraResult.length > 0) {
    result("Scheduled Task Cheat XML #1", severe);
    log(arg1_3);
  }
});