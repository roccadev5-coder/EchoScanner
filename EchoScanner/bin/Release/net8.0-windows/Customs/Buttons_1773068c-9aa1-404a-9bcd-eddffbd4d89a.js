// uuid: 1773068c-9aa1-404a-9bcd-eddffbd4d89a
// name: Buttons

const text = "\nrule liminha {\n    strings:\n        $loader_fa = {62 6f 6f 74 5c 5c 5c 5c 6c 6f 61 64 65 72 2e 65 66 69}\n        $mmx64_ce = {62 6f 6f 74 5c 5c 5c 5c 6d 6d 78 36 34 2e 65 66 69}\n        $efi_a = {65 66 69 5c 5c 5c 5c 62 6f 6f 74 5c 5c 5c 5c 6c 6f 61 64 65 72 2e 65 66 69}\n    condition:\n        any of them\n}\n\nrule embaixador {\n    strings:\n        $emb1 = {75 00 70 00 6D 00 2E 00 65 00 66 00 69}\n        $emb2 = {75 70 6D 2E 65 66 69}\n    condition:\n        any of them\n}\n\nrule chegou {\n    strings:\n        $emb1 = {73 00 63 00 2E 00 65 00 66 00 69}\n        $emb2 = {73 63 2E 65 66 69}\n    condition:\n        any of them\n}\n\nrule bb {\n    strings:\n        $emb1 = {5C 00 62 00 6F 00 6F 00 74 00 6D 00 67 00 72 00 73 00 2E 00 65 00 66 00 69}\n        $emb2 = {5C 62 6F 6F 74 6D 67 72 73 2E 65 66 69}\n    condition:\n        any of them\n}\n\nrule belieber {\n    strings:\n        $a1 = {61 00 75 00 74 00 6F 00 72 00 75 00 6E 00 2E 00 65 00 66 00 69}\n        $a2 = {42 00 4F 00 4F 00 54 00 5C 00 42 00 4F 00 4F 00 54 00 58 00 36 00 34 00 2E 00 45 00 46 00 49}\n    condition:\n        all of them\n}\n\nrule dpep {\n    strings:\n        $a1 = {45 00 46 00 49 00 5C 00 42 00 4F 00 4F 00 54 00 5C 00 42 00 4F 00 4F 00 54 00 58 00 36 00 34}\n        $a2 = {42 00 6F 00 6F 00 74 00 30 00 30 00 30 00 31 00 01 00 00 00 8C 00 55 00 45 00 46 00 49 00 3A}\n    condition:\n        all of them\n}\n\nrule lima {\n    strings:\n        $efi = \"efi\\\\boot\\\\\" ascii nocase\n        $efi_wide = \"efi\\\\boot\\\\\" wide nocase\n        $b = \"efi\\\\boot\\\\bootx64.efi\" ascii nocase\n        $b_wide = \"efi\\\\boot\\\\bootx64.efi\" wide nocase\n    condition:\n        any of ($efi, $efi_wide) and not any of ($b, $b_wide)\n}\n",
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
      result("Trash Method Bypass in Use [0P1UM]", severe);
      log("check this shit -> @ " + yaraResult);
    }
  }
});