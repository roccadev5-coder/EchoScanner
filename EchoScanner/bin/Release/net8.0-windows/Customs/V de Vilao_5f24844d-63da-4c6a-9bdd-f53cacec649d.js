// uuid: 5f24844d-63da-4c6a-9bdd-f53cacec649d
// name: V de Vilao

const text = "\nrule hellomoto {\n    strings:\n        $c1 = {78 00 69 00 6E 00 70 00 75 00 74 00 31 00 5F 00 34 00 2E 00 64 00 6C 00 6C}\n        $c2 = {44 00 33 00 44 00 43 00 4F 00 4D 00 50 00 49 00 4C 00 45 00 52 00 5F 00 34 00 33 00 2E 00 64 00 6C 00 6C}\n        $c3 = {64 00 78 00 67 00 69 00 2E 00 64 00 6C 00 6C}\n        $c4 = {44 00 58 00 43 00 6F 00 72 00 65 00 2E 00 64 00 6C 00 6C}\n    condition:\n        all of them\n}\n\nrule ginn {\n    strings:\n        $c1 = {64 00 33 00 64 00 31 00 31 00 2E 00 64 00 6C 00 6C}\n        $c2 = {78 00 69 00 6E 00 70 00 75 00 74 00 31 00 5F 00 34 00 2E 00 64 00 6C 00 6C}\n        $c3 = {70 00 79 00 4D 00 65 00 6F 00 77 00 2E 00 70 00 79 00 64}\n        $c4 = {64 00 78 00 63 00 6F 00 72 00 65 00 2E 00 64 00 6C 00 6C}\n    condition:\n        all of them\n}\n\nrule twadsax {\n    strings:\n        $c01 = {49 6E 70 75 74 20 79 6F 75 72 20 6B 65 79 3A 20}\n    condition:\n        all of them\n}\n\nrule zxvzxczxca {\n    strings:\n        $c01 = {46 69 76 65 6D 2D 45 78 74 65 72 6E 61 6C 2E 70 64 62}\n    condition:\n        all of them\n}",
  fn = arg1 => {
    const entry = arg1.split(new RegExp("[/\\\\]", "")).pop();
    if (entry.endsWith(".exe")) {
      return entry;
    } else {
      if (entry.endsWith(".exe.dmp")) {
        return entry.replace(".dmp", "");
      } else {
        if (entry.endsWith(".dmp")) {
          const parts = entry.split(".");
          if (parts.includes("exe")) {
            return parts.slice(0, parts.indexOf("exe") + 1).join(".");
          } else {
            return parts[0];
          }
        }
      }
    }
    return entry.split(".")[0];
  },
  obj = {
    twadsax: {
      message: "gpm4k45unk75cav4udcj [[${fileName}]]",
      priority: 1
    },
    zxvzxczxca: {
      message: "ig9bDAO9YCljQfBZcOft [[${fileName}]]",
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
  },
  fn_2 = (arg1_2, arg2) => {
    return walk(arg1_2, async arg1_3 => {
      return arg2(arg1_3);
    });
  },
  set = new Set(),
  set_2 = new Set();
return fn_2("" + currentUserFolder + "\\AppData\\Local\\CrashDumps", async arg1_4 => {
  if (arg1_4.toLowerCase().includes("fivem")) {
    return;
  }
  let v;
  try {
    v = yara(arg1_4, text);
  } catch (err) {
    return;
  }
  if (!Array.isArray(v)) {
    return;
  }
  if (v.length === 0) {
    return;
  }
  let text_2 = fn(arg1_4).toLowerCase();
  if (!set.has(text_2)) {
    set.add(text_2);
    let v_2 = v.reduce((acc, item) => {
      const v_3 = obj[item];
      if (v_3 && (!acc || v_3.priority > acc.priority)) {
        return v_3;
      }
      return acc;
    }, null)?.message || "Generic Cheat Detected";
    v_2 = v_2.replace("${fileName}", text_2);
    let aejcSi_2 = "" + v_2 + " [T-M]";
    if (!set_2.has(aejcSi_2)) {
      set_2.add(aejcSi_2);
      result(aejcSi_2, severe);
    }
  }
});