// uuid: bd3572d5-05d7-4213-afd7-21a4c49a705c
// name: CHEIO DE PRAGUINHA

const text = "\nrule check_fullscreen {\n    strings:\n        $1 = \"<Windowed value=\\\"0\\\" />\" nocase\n        \n    condition:\n        any of them\n}\n";
return walk("" + currentUserFolder + "/AppData/Roaming/CitizenFX", async arg1 => {
  if (arg1.endsWith("gta5_settings.xml")) {
    const yaraResult = yara(arg1, text);
    if (!yaraResult?.length) {
      result("tsUhi9W5BDACvNjsRcr6", warning);
    }
  }
});