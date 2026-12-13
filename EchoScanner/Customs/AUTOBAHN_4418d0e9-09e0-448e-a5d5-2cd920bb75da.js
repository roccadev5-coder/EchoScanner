// uuid: 4418d0e9-09e0-448e-a5d5-2cd920bb75da
// name: AUTOBAHN

const text = "import \"pe\"\nimport \"math\"\n\nrule gangsterr {\n    strings: \n      $u1 = {6E 00 6F 00 69 00 73 00 65 00 77 00 61 00 72 00 65 00 2E 00 70 00 75 00 62}\n      $u2 = {6E 6F 69 73 65 77 61 72 65 2E 70 75 62}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n}\n\nrule gangstado {\n    strings: \n      $u1 = {73 00 71 00 75 00 61 00 72 00 65 00 77 00 65 00 62}\n      $u2 = {73 71 75 61 72 65 77 65 62}\n      \n    condition:\n         any of ($u*)\n}\n\nrule after {\n    strings: \n      $u1 = {56 65 6E 63 6F 72 64 69 6E 73 74 61 6C 6C 65 72 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n}\n\nrule beiramar {\n    strings: \n      $u1 = {5C 00 72 00 75 00 6E 00 64 00 6C 00 6C 00 33 00 32 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 72 75 6E 64 6C 6C 33 32 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n}\n\nrule boomzin {\n    strings: \n      $u1 = {5C 00 6D 00 73 00 65 00 64 00 67 00 65 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 6D 73 65 64 67 65 2E 65 78 65}\n\n      $z1 = {5C 00 53 00 79 00 73 00 74 00 65 00 6D 00 33 00 32 00 5C 00 61 00 75 00 64 00 69 00 6F 00 64 00 67 00 2E 00 65 00 78 00 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and not any of ($z*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n}\n\nrule toxico {\n    strings: \n      $u1 = {5C 00 63 00 74 00 66 00 6D 00 6F 00 6E 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 63 74 66 6D 6F 6E 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n}\n\nrule fasano {\n    strings: \n      $u1 = {5C 00 57 00 6D 00 69 00 50 00 72 00 76 00 53 00 45 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 57 6D 69 50 72 76 53 45 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n}\n\nrule mofita {\n    strings: \n      $u1 = {73 00 70 00 6F 00 74 00 69 00 66 00 79 00 73 00 65 00 74 00 75 00 70 00 2E 00 65 00 78 00 65}\n      $u2 = {73 70 6F 74 69 66 79 73 65 74 75 70 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n}\n\nrule verymoney {\n    strings: \n      $u1 = {5C 00 3F 00 3F 00 5C 00 43 00 3A 00 5C 00 57 00 69 00 6E 00 64 00 6F 00 77 00 73 00 5C 00 53 00 79 00 73 00 74 00 65 00 6D 00 33 00 32 00 5C 00 4C 00 73 00 61 00 49 00 73 00 6F 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 3F 3F 5C 43 3A 5C 57 69 6E 64 6F 77 73 5C 53 79 73 74 65 6D 33 32 5C 4C 73 61 49 73 6F 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n}\n\nrule culpasua {\n    strings: \n      $u1 = {5C 00 64 00 78 00 64 00 69 00 61 00 67 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 64 78 64 69 61 67 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n\n}\n\nrule margiela {\n    strings: \n      $u1 = {5C 00 64 00 6C 00 6C 00 68 00 6F 00 73 00 74 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 64 6C 6C 68 6F 73 74 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n\n}\n\nrule newshoes {\n    strings: \n      $u1 = {5C 00 3F 00 3F 00 5C 00 43 00 3A 00 5C 00 50 00 72 00 6F 00 67 00 72 00 61 00 6D 00 20 00 46 00 69 00 6C 00 65 00 73 00 5C 00 4C 00 47 00 48 00 55 00 42 00 5C 00 6C 00 67 00 68 00 75 00 62 00 5F 00 61 00 67 00 65 00 6E 00 74 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 3F 3F 5C 43 3A 5C 50 72 6F 67 72 61 6D 20 46 69 6C 65 73 5C 4C 47 48 55 42 5C 6C 67 68 75 62 5F 61 67 65 6E 74 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n\n}\n\nrule gladyoucame {\n    strings: \n      $u1 = {5C 00 3F 00 3F 00 5C 00 43 00 3A 00 5C 00 50 00 72 00 6F 00 67 00 72 00 61 00 6D 00 20 00 46 00 69 00 6C 00 65 00 73 00 5C 00 53 00 6F 00 75 00 6E 00 64 00 70 00 61 00 64 00 5C 00 53 00 6F 00 75 00 6E 00 64 00 70 00 61 00 64 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 3F 3F 5C 43 3A 5C 50 72 6F 67 72 61 6D 20 46 69 6C 65 73 5C 53 6F 75 6E 64 70 61 64 5C 53 6F 75 6E 64 70 61 64 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n\n}\n\nrule medleyvinte {\n    strings: \n      $u1 = {5C 00 3F 00 3F 00 5C 00 43 00 3A 00 5C 00 57 00 69 00 6E 00 64 00 6F 00 77 00 73 00 5C 00 53 00 79 00 73 00 74 00 65 00 6D 00 33 00 32 00 5C 00 52 00 75 00 6E 00 74 00 69 00 6D 00 65 00 42 00 72 00 6F 00 6B 00 65 00 72 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 3F 3F 5C 43 3A 5C 57 69 6E 64 6F 77 73 5C 53 79 73 74 65 6D 33 32 5C 52 75 6E 74 69 6D 65 42 72 6F 6B 65 72 2E 65 78 65}\n      \n      $z1 = {5C 00 53 00 79 00 73 00 74 00 65 00 6D 00 33 00 32 00 5C 00 61 00 75 00 64 00 69 00 6F 00 64 00 67 00 2E 00 65 00 78 00 65}\n      $z2 = {6E 00 36 00 34 00 2D 00 73 00 68 00 69 00 70 00 70 00 69 00 6E 00 67 00 2E 00 65 00 78 00 65}\n      \n      $x1 = {4D 70 4F 41 56 2E 70 64 62} \n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and not any of ($z*) and math.entropy(0,filesize) > 2.79\n \n}\n\nrule etsvc {\n    strings: \n      $u1 = {5C 00 3F 00 3F 00 5C 00 43 00 3A 00 5C 00 57 00 69 00 6E 00 64 00 6F 00 77 00 73 00 5C 00 53 00 79 00 73 00 74 00 65 00 6D 00 33 00 32 00 5C 00 77 00 69 00 6E 00 76 00 65 00 72 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 3F 3F 5C 43 3A 5C 57 69 6E 64 6F 77 73 5C 53 79 73 74 65 6D 33 32 5C 77 69 6E 76 65 72 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n\n}\n\nrule neurotico {\n    strings: \n      $u1 = {43 00 3A 00 5C 00 57 00 69 00 6E 00 64 00 6F 00 77 00 73 00 5C 00 53 00 79 00 73 00 74 00 65 00 6D 00 33 00 32 00 5C 00 65 00 76 00 65 00 6E 00 74 00 76 00 77 00 72 00 2E 00 65 00 78 00 65}\n      $u2 = {43 3A 5C 57 69 6E 64 6F 77 73 5C 53 79 73 74 65 6D 33 32 5C 65 76 65 6E 74 76 77 72 2E 65 78 65}\n\n      $z1 = {5C 00 53 00 79 00 73 00 74 00 65 00 6D 00 33 00 32 00 5C 00 61 00 75 00 64 00 69 00 6F 00 64 00 67 00 2E 00 65 00 78 00 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and not any of ($z*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n\n}\n\nrule cmfda {\n    strings: \n      $u1 = {5C 3F 3F 5C 43 3A 5C 50 72 6F 67 72 61 6D 20 46 69 6C 65 73 5C 45 6C 65 63 74 72 6F 6E 69 63 20 41 72 74 73 5C 45 41 20 44 65 73 6B 74 6F 70 5C 45 41 20 44 65 73 6B 74 6F 70 5C 45 41 44 65 73 6B 74 6F 70 2E 65 78 65}\n\n      $z1 = {5C 00 53 00 79 00 73 00 74 00 65 00 6D 00 33 00 32 00 5C 00 61 00 75 00 64 00 69 00 6F 00 64 00 67 00 2E 00 65 00 78 00 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and not any of ($z*) and 3 of ($x*) and math.entropy(0,filesize) > 2.96\n\n}\n\nrule eiraff {\n    strings: \n      $u1 = {5C 41 70 70 44 61 74 61 5C 52 6F 61 6D 69 6E 67 5C 53 70 6F 74 69 66 79 5C 53 70 6F 74 69 66 79 2E 65 78 65}\n\n      $z1 = {5C 00 53 00 79 00 73 00 74 00 65 00 6D 00 33 00 32 00 5C 00 61 00 75 00 64 00 69 00 6F 00 64 00 67 00 2E 00 65 00 78 00 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and not any of ($z*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n\n}\n\nrule futuro {\n    strings: \n      $u1 = {5C 00 45 00 78 00 69 00 74 00 4C 00 61 00 67 00 2E 00 65 00 78 00 65}\n      $u2 = {5C 45 78 69 74 4C 61 67 2E 65 78 65}\n\n      $x1 = {4D 70 4F 41 56 2E 70 64 62}\n      $x2 = {6C 65 67 69 74 69 6D 61 63 79 2E 70 64 62}\n      $x3 = {5C 00 6B 00 73 00 75 00 73 00 65 00 72 00 2E 00 64 00 6C 00 6C}\n      \n    condition:\n         any of ($u*) and 3 of ($x*) and math.entropy(0,filesize) > 2.95\n}",
  obj = {
    gangsterr: {
      message: "Generic Bypass Method",
      priority: 0,
      display: "VVS"
    },
    gangstado: {
      message: "Generic Bypass Method",
      priority: 0,
      display: "MTK"
    },
    after: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "VencordInstaller.exe"
    },
    beiramar: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "rundll32.exe"
    },
    boomzin: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "msedge.exe"
    },
    toxico: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "ctfmon.exe"
    },
    fasano: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "WmiPrvSE.exe"
    },
    mofita: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "SpotifySetup.exe"
    },
    verymoney: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "LsaIso.exe"
    },
    culpasua: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "dxdiag.exe"
    },
    margiela: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "dllhost.exe"
    },
    newshoes: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "lghub_agent.exe"
    },
    gladyoucame: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "Soundpad.exe"
    },
    medleyvinte: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "RuntimeBroker.exe"
    },
    etsvc: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "winver.exe"
    },
    neurotico: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "eventvwr.exe"
    },
    cmfda: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "EADesktop.exe"
    },
    eiraff: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "Spotify.exe"
    },
    futuro: {
      message: "i9c9fofdcjkfp609jir4",
      priority: 1,
      display: "Exitlag.exe"
    }
  },
  fn = (arg1, arg2) => {
    return walk(arg1, async arg1_2 => {
      return arg2(arg1_2);
    });
  },
  list = ["" + currentUserFolder + "\\AppData\\Local\\FiveM", "" + currentUserFolder + "\\Downloads", "D:\\FiveM", "E:\\FiveM"],
  fn_2 = async arg1_3 => {
    const fileSizeResult = await fileSize(arg1_3);
    return fileSizeResult > 10 && fileSizeResult <= 56428800;
  },
  set = new Set(),
  list_2 = [],
  list_3 = [],
  fn_3 = (arg1_4, arg2_2) => {
    if (arg1_4 === 0) {
      list_2.push(arg2_2);
    } else {
      list_3.push(arg2_2);
    }
  },
  fn_4 = async arg1_5 => {
    for (const item of arg1_5) {
      await fn(item, async arg1_6 => {
        if (!(await fn_2(arg1_6))) {
          return;
        }
        if (!arg1_6.endsWith(".dmp")) {
          return;
        }
        const yaraResult = yara(arg1_6, text);
        if (!yaraResult || yaraResult.length === 0) {
          return;
        }
        for (const item_2 of yaraResult) {
          if (set.has(item_2)) {
            continue;
          }
          set.add(item_2);
          const v = obj[item_2];
          if (!v) {
            continue;
          }
          const v_2 = v.display ?? item_2,
            v_3 = v.priority ?? 0,
            v_4 = v_3 === 0 ? "t6hhk7f6pj8gkusje29g" : v.message ?? "Generic Bypass Method in",
            v_5 = v_3 === 0 ? "[" + v_2 + "]" : "[[" + v_2 + "]]",
            v_6 = v_3 === 1 ? " [911]" : "";
          fn_3(v_3, "" + v_4 + " " + v_5 + v_6);
        }
      });
    }
    for (const item_3 of list_2) {
      result(item_3, severe);
    }
    for (const item_4 of list_3) {
      result(item_4, severe);
    }
  };
return (async () => {
  await fn_4(list);
})();