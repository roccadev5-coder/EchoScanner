// uuid: c3739941-d1cd-40d5-b82b-7ff8311fc44d
// name: we think too much

const text = "rule bitchass {\n    strings:\n        $u1 = \"import java.util.*;\"\n        $u2 = \"byte[] payload = url.openStream().readAllBytes();\"\n    condition:\n         all of them\n}\n\nrule bcascas {\n    strings:\n        $u1 = \"import java.util.*;\"\n        $u2 = \"URL url = URI.create(\"\n    condition:\n         all of them\n}\n\nrule bfgasgc {\n    strings:\n        $u1 = \"Nal Windows Driver Unload: Starting\"\n        $u2 = \"iqvw64e.pdb\"\n        $u3 = \"MmUnmapIoSpace\"\n    condition:\n         all of them\n}",
  fn = (arg1, arg2) => {
    return walk(arg1, async arg1_2 => {
      return arg2(arg1_2);
    });
  },
  list = ["WinSxS", "Cache_Data", "PDFelement11", "CrossFire BR", "assettocorsa", "PummelParty_Data", "\\Copilot\\service\\dist", "WindowsApps"],
  obj = {},
  list_2 = ["" + currentUserFolder + "\\AppData\\Local\\Temp", "C:\\Windows\\System32", "C:\\Windows\\SysWOW64", "C:\\Windows\\Temp", "G:/", "H:/", "J:/", "K:/", "L:/", "M:/", "N:/", "O:/", "P:/", "Q:/", "R:/", "S:/", "T:/", "U:/", "V:/", "W:/", "X:/", "Y:/", "z:/"],
  fn_2 = async arg1_3 => {
    const fileSizeResult = await fileSize(arg1_3);
    return fileSizeResult > 3000 && fileSizeResult <= 375680;
  },
  fn_3 = arg1_4 => {
    for (const item of arg1_4) {
      fn(item, async arg1_5 => {
        if (list.some(item_2 => {
          return arg1_5.includes(item_2);
        })) {
          return;
        }
        if (!(await fn_2(arg1_5))) {
          return;
        }
        if (!arg1_5.endsWith(".gz") && !arg1_5.endsWith(".js") && !arg1_5.endsWith(".db") && !arg1_5.endsWith(".mo") && !arg1_5.endsWith(".old") && !arg1_5.endsWith(".exe") && !arg1_5.endsWith(".etl") && !arg1_5.endsWith(".pdb") && !arg1_5.endsWith(".bin") && !arg1_5.endsWith(".tmp") && !arg1_5.endsWith(".dat") && !arg1_5.endsWith(".ocx") && !arg1_5.endsWith(".mui") && !arg1_5.endsWith(".txt") && !arg1_5.endsWith(".log") && !arg1_5.endsWith(".map") && !arg1_5.endsWith(".toc") && !arg1_5.endsWith(".ini") && !arg1_5.endsWith(".dmp") && !arg1_5.endsWith(".lng") && !arg1_5.endsWith(".wcx") && !arg1_5.endsWith(".tmp") && !arg1_5.endsWith(".blb") && !arg1_5.endsWith(".jrs") && !arg1_5.endsWith(".pnf") && !arg1_5.endsWith(".pak") && !arg1_5.endsWith(".cfg") && !arg1_5.endsWith(".xml") && !arg1_5.endsWith(".spa") && !arg1_5.endsWith(".dll") && !arg1_5.endsWith(".ico") && !arg1_5.endsWith(".ttf") && !arg1_5.endsWith(".sig") && !arg1_5.endsWith(".sys") && !arg1_5.endsWith(".gfx") && !arg1_5.endsWith(".cpl") && !arg1_5.endsWith(".odl") && !arg1_5.endsWith(".idl") && !arg1_5.endsWith(".fbx") && !arg1_5.endsWith(".xsd") && !arg1_5.endsWith(".vdf") && !arg1_5.endsWith(".ldb") && !arg1_5.endsWith(".bdic") && !arg1_5.endsWith(".java") && !arg1_5.endsWith(".parc") && !arg1_5.endsWith(".info") && !arg1_5.endsWith(".nvph") && !arg1_5.endsWith(".open") && !arg1_5.endsWith(".asar") && !arg1_5.endsWith(".node") && !arg1_5.endsWith(".json") && !arg1_5.endsWith(".meta") && !arg1_5.endsWith(".effect") && !arg1_5.endsWith(".tflite") && !arg1_5.endsWith(".nvlgstg") && !arg1_5.endsWith(".manifest") && !arg1_5.endsWith(".fingerprint") && arg1_5.includes(".")) {
          return;
        }
        const yaraResult = yara(arg1_5, text);
        if (yaraResult?.length) {
          const text_2 = arg1_5.split(new RegExp("[/\\\\]", "")).pop().toLowerCase();
          if (!obj[text_2]) {
            obj[text_2] = [];
          }
          result("upmsb5gf8ajuvddjkei5 [[" + text_2 + "]]", severe);
          obj[text_2] = {
            directory: arg1_5,
            sha: sha1(arg1_5),
            pe: pe(arg1_5)
          };
          log(obj[text_2]);
        }
      });
    }
  };
return fn_3(list_2);