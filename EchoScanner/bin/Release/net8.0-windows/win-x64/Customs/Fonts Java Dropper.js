// uuid: 6bd8840f-3805-403a-85e4-0485988681d1
// name: OPEN YOUR MIND

const text = "rule bitchass {\n    strings:\n        $u1 = \"import java.util.*;\"\n        $u2 = \"byte[] payload = url.openStream().readAllBytes();\"\n    condition:\n         all of them\n}\n\nrule asdxzvzb }\n    strings:\n        $u1 = {75 6E 73 69 67 6E 65 64 20 63 68 61 72 20 62 75 66}\n        $u2 = {63 6D 64 2E 65 78 65}\n        $u3 = {30 78 46 46 2C 20 30 78 46 46}\n    condition:\n        any of them\n}\n\nrule bcascas {\n    strings:\n        $u1 = \"import java.util.*;\"\n        $u2 = \"URL url = URI.create(\"\n    condition:\n         all of them\n}\n\nrule bfgasgc {\n    strings:\n        $u1 = \"Nal Windows Driver Unload: Starting\"\n        $u2 = \"iqvw64e.pdb\"\n        $u3 = \"MmUnmapIoSpace\"\n    condition:\n         all of them\n}",
  fn = (arg1, arg2) => {
    return walk(arg1, async arg1_2 => {
      return arg2(arg1_2);
    });
  },
  list = ["WinSxS", "Cache_Data", "PDFelement11", "CrossFire BR", "assettocorsa", "PummelParty_Data", "\\Copilot\\service\\dist", "WindowsApps"],
  obj = {},
  list_2 = ["C:/Windows/Fonts"],
  zelnaFa = async arg1_3 => {
    const fileSizeResult = await fileSize(arg1_3);
    return fileSizeResult > 1 && fileSizeResult <= 37568000;
  },
  fn_2 = arg1_4 => {
    for (const item of arg1_4) {
      fn(item, async arg1_5 => {
        if (list.some(item_2 => {
          return arg1_5.includes(item_2);
        })) {
          return;
        }
        if (!(await zelnaFa(arg1_5))) {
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
return fn_2(list_2);