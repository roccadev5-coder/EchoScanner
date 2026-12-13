// CrashDumps-T-M
// UUID: 473a46ed-bfe7-4543-a135-d30b600c3c0e
// Deobfuscated from 028_CrashDumps-T-M_473a46ed.json; detection messages, rules and paths preserved.
(function (runtime) {
  const yaraRules = `
rule hellomoto {
    strings:
        $c1 = {78 00 69 00 6E 00 70 00 75 00 74 00 31 00 5F 00 34 00 2E 00 64 00 6C 00 6C}
        $c2 = {44 00 33 00 44 00 43 00 4F 00 4D 00 50 00 49 00 4C 00 45 00 52 00 5F 00 34 00 33 00 2E 00 64 00 6C 00 6C}
        $c3 = {64 00 78 00 67 00 69 00 2E 00 64 00 6C 00 6C}
        $c4 = {44 00 58 00 43 00 6F 00 72 00 65 00 2E 00 64 00 6C 00 6C}
    condition:
        all of them
}

rule ginn {
    strings:
        $c1 = {64 00 33 00 64 00 31 00 31 00 2E 00 64 00 6C 00 6C}
        $c2 = {78 00 69 00 6E 00 70 00 75 00 74 00 31 00 5F 00 34 00 2E 00 64 00 6C 00 6C}
        $c3 = {70 00 79 00 4D 00 65 00 6F 00 77 00 2E 00 70 00 79 00 64}
        $c4 = {64 00 78 00 63 00 6F 00 72 00 65 00 2E 00 64 00 6C 00 6C}
    condition:
        all of them
}

rule twadsax {
    strings:
        $c01 = {49 6E 70 75 74 20 79 6F 75 72 20 6B 65 79 3A 20}
    condition:
        all of them
}`;
  const sliceValue = text => {
    const text2 = text.split(new RegExp("[/\\\\]", "")).pop();
    if (text2.endsWith(".exe")) {
      return text2;
    } else {
      if (text2.endsWith(".exe.dmp")) {
        return text2.replace(".dmp", "");
      } else {
        if (text2.endsWith(".dmp")) {
          const parts = text2.split(".");
          if (parts.includes("exe")) {
            return parts.slice(0, parts.indexOf("exe") + 1).join(".");
          } else {
            return parts[0];
          }
        }
      }
    }
    return text2.split(".")[0];
  };
  const record = {
    twadsax: {
      message: "gpm4k45unk75cav4udcj [[${fileName}]]",
      priority: 1
    },
    ginn: {
      message: "cefg79h5vwqmiouthsys [[${fileName}]]",
      priority: 1
    },
    hellomoto: {
      message: "68udo5bmhzkgrkptmeqn [[${fileName}]]",
      priority: 0
    }
  };
  const collectFiles = (filePath, input) => {
    return runtime.walk(filePath, async filePath2 => {
      return input(filePath2);
    });
  };
  const seenValues = new Set();
  const seenValues2 = new Set();
  return collectFiles("" + runtime.currentUserFolder + "\\AppData\\Local\\CrashDumps", async yaraRules2 => {
    if (yaraRules2.toLowerCase().includes("fivem")) {
      return;
    }
    let matches;
    try {
      matches = runtime.yara(yaraRules2, yaraRules);
    } catch (error) {
      return;
    }
    if (!Array.isArray(matches)) {
      return;
    }
    if (matches.length === 0) {
      return;
    }
    let lowercaseText = sliceValue(yaraRules2).toLowerCase();
    if (!seenValues.has(lowercaseText)) {
      seenValues.add(lowercaseText);
      let value = null;
      let text3 = matches.reduce((input2, input3) => {
        const input32 = record[input3];
        if (input32 && (!input2 || input32.priority > input2.priority)) {
          value = input3;
          return input32;
        }
        return input2;
      }, null)?.message || "Generic Cheat Detected";
      text3 = text3.replace("${fileName}", lowercaseText);
      let message2 = "" + text3 + " [T-M]";
      if (!seenValues2.has(message2)) {
        seenValues2.add(message2);
        runtime.result(message2, runtime.severe);
      }
    }
  });
})({
  get global() {
    return global;
  },
  get walk() {
    return walk;
  },
  get currentUserFolder() {
    return currentUserFolder;
  },
  get yara() {
    return yara;
  },
  get List() {
    return List;
  },
  get result() {
    return result;
  },
  get severe() {
    return severe;
  }
});
