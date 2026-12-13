// uuid: ec9a1f01-6b6f-4f11-a9ce-4431f8243ced
// name: anybodyelse

const fn = arg1 => {
    return arg1.split(new RegExp("[/\\\\]", "")).pop().trim();
  },
  fn_2 = (arg1_2, arg2) => {
    if (!arg1_2 || typeof arg1_2 !== "string") {
      return null;
    }
    let flag = false;
    const walkResult = walk(arg1_2, async arg1_3 => {
      flag = true;
      await arg2(arg1_3);
    });
    if (!flag) {
      result("Found Generic Bypass Injection! [[Dress]]", severe);
      return null;
    }
    return walkResult;
  };
return fn_2("C:\\Program Files\\WindowsPowerShell\\Modules\\PSReadline", async arg1_4 => {
  const hYfimz_9 = fn(arg1_4),
    list = ["Microsoft.PowerShell.PSReadline.dll", "Microsoft.PowerShell.PSReadline.Resources.dll", "Microsoft.PowerShell.PSReadline.psm1", "PSReadline.psm1", "PSReadLine.format.ps1xml", "PSReadline.psd1"],
    text = hYfimz_9.toLowerCase(),
    list_2 = list.map(item => {
      return item.toLowerCase();
    });
  if (text === "microsoft.powershell.psreadline.dll") {} else {
    if (!list_2.includes(text)) {
      result("Found Generic Bypass Injection! [[Fly]]", severe);
    }
  }
});