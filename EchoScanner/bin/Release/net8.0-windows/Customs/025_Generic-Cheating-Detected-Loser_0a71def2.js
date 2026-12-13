// Generic-Cheating-Detected-Loser
// UUID: 0a71def2-019e-4a4f-9be5-0d8354253f52
// Deobfuscated from 025_Generic-Cheating-Detected-Loser_0a71def2.json; detection messages, rules and paths preserved.
(function (runtime) {
  const fiveMModuleIntegrityCheckText = "FiveM Module Integrity Check";
  const yaraRules = `
import "pe"
import "math"

rule VM {
    strings:
        $u2 = {68 2E 72 73 72 63}
        $u3 = {68 2E 72 65 6C 6F 63}
        $u4 = {40 2E 77 69 6E 6C 69 63 65}
        $u5 = {42 2E 69 64 61 74 61}
        $u6 = {2E 62 6F 6F 74}
        $u7 = {78 69 6E 70 75 74 31 5F 34 2E 64 6C 6C}
        $u8 = {40 2E 64 65 74 6F 75 72}

        $x1 = {61 6E 74 69 63 68 65 61 74 40 65 6D 61 63 6C 61 62 2E 63 6F 6D}
        $x2 = {40 2E 62 65 30}
        $x3 = {42 61 74 74 6C 45 79 65}
        $x4 = {52 00 69 00 6F 00 74 00 20 00 47 00 61 00 6D 00 65 00 73}
        $x5 = {5C 44 72 73 5C 6E 76 64 72 73 64 62 25 64 2E 62 69 6E}
        $x6 = {63 6C 6F 75 64 2E 62 6C 75 65 73 74 61 63 6B 73 2E 63 6F 6D}
        $x7 = {74 69 6B 74 6F 6B 76 2E 63 6F 6D}
        $x8 = {53 00 4B 00 6C 00 61 00 75 00 6E 00 63 00 68 00 65 00 72}
        $x9 = {41 00 4E 00 54 00 49 00 43 00 48 00 45 00 41 00 54 00 45 00 58 00 50 00 45 00 52 00 54 00 2E 00 43 00 4F 00 4D 00}
        $x10 = {54 00 6F 00 70 00 61 00 7A 00 20 00 4F 00 46 00 44}
        $x11 = {41 43 45 53 61 66 65}
        $x12 = {4D 54 41 3A 53 41}
        $x13 = {4B 52 41 46 54 4F 4E 2C 20 49 6E 63}
        $x14 = {4B 65 79 62 6F 61 72 64 20 53 70 6C 69 74 74 65 72}
        $x15 = {57 65 6C 6C 62 69 61 2E 63 6F 6D}
        $x16 = {55 42 49 53 4F 46 54 20 45 4E 54 45 52 54 41 49 4E 4D 45 4E 54 20 49 4E 43 2E 30}
        $x17 = {48 49 54 50 41 57 20 43 4F}
        $x18 = {53 6C 69 6D 44 58 2E 44 65 73 69 67 6E}
        $x19 = {67 65 74 5F 78 62 6F 78 43 6F 6E 74 72 6F 6C 6C 65 72 44 50 61 64}
        $x20 = {5C 52 65 6C 65 61 73 65 78 36 34 5C 54 53 34}
        $x21 = {54 65 6E 6F 72 73 68 61 72 65 20 28 48 6F 6E 67 6B 6F 6E 67}
        $x22 = {43 00 4F 00 47 00 4E 00 4F 00 53 00 50 00 48 00 45 00 52 00 45 00 20 00 50 00 54 00 45}
        $x23 = {4C 41 42 20 52 49 56 41 53}

    condition:
        uint16(0) == 0x5a4d and
        any of ($u*) and
        not any of ($x*) and
        filesize > 1MB and filesize < 65MB and
        math.entropy(0, filesize) > 7
}

rule genious {
    strings:
        $s1 = {66 74 6E 6E 68 79 7A 6D 64 74 68 6C 6E 75 64 6F 6A 6E 69 6B 2E 70 64 62}
    condition:
        uint16(0) == 0x5a4d and $s1
}

rule cafeina {
    strings:
        $s1 = {69 6D 67 75 69 5F 69 6D 70 6C 5F 64 78 31 31}
        $s2 = {69 6D 67 75 69 5F 69 6D 70 6C 5F 77 69 6E 33 32}
        $s3 = {69 6D 67 75 69 5F 69 6D 70 6C 5F 64 78 39}
    condition:
        uint16(0) == 0x5a4d and 1 of ($s*)
}

rule interlude {
    strings:
        $s1 = {40 2E 74 68 65 6D 69 64 61}
        $s2 = {40 2E 77 69 6E 6C 69 63 65}
        $s3 = {40 2E 74 61 67 67 61 6E 74}
    condition:
        uint16(0) == 0x5a4d and 1 of ($s*)
}

rule hfsazx {
    strings:
        $x1 = {4B 65 79 41 75 74 68 41 70 70}
    condition:
        uint16(0) == 0x5a4d and not pe.is_signed and 1 of ($x*)
}

rule luzazul {
    strings:
        $x1 = {73 6B 5F 6C 61 75 6E 63 68 65 72 2E 70 64 62}
    condition:
        uint16(0) == 0x5a4d and not pe.is_signed and 1 of ($x*)
}

rule luzamarela {
    strings:
        $x1 = {73 6B 72 69 70 74 2E 64 6C 6C}
        $x2 = {2E 74 68 65 6D 69 64 61}
    condition:
        uint16(0) == 0x5a4d and all of them
}

rule finesse {
    strings:
        $x1 = {40 2E 6D 65 6D}
        $x2 = {62 63 72 79 70 74 2E 64 6C 6C}
    condition:
        uint16(0) == 0x5a4d and not pe.is_signed and all of them
}

rule piquezin {
    strings:
        $iu1 = "Normaliz.dll" nocase
        $iu2 = "d3dx9_43.dll" nocase
        $iu3 = "d3dx10_43.dll" nocase
        $iu4 = "D3DXCreateTextureFromFileInMemoryEx" nocase
        $iu5 = "VCRUNTIME140_1.dll" nocase
        $iu6 = "WININET.dll" nocase
        $iu7 = "grcWindow" nocase ascii wide
        $iu8 = "pistol_mk2" nocase ascii wide
        $iu9 = "d3d11.dll" nocase ascii wide
        $iu10 = "D3D11CreateDeviceAndSwapChain" nocase
        $iu11 = "d3dx11_43.dll" nocase
        $iu12 = "D3DX11CreateShaderResourceViewFromMemory" nocase
        $iu13 = "D3DCOMPILER_43.dll" nocase
        $iu14 = "B.idata" nocase
        $iu15 = "D3DXVec3Transform" nocase
        $iu16 = "requireAdministrator" nocase
        $x1 = {53 6C 69 6D 44 58 2E 44 65 73 69 67 6E}
    condition:
        uint16(0) == 0x5a4d and 7 of ($iu*) and not any of ($x*)
}

rule empirees {
    strings:
        $u1 = {44 69 72 65 63 74 33 44 43 72 65 61 74 65 39}
        $u2 = {53 74 72 69 6e 67 46 72 6f 6d 47 55 49 44 32}
        $u3 = {64 33 64 39 2e 64 6c 6c}
        $u4 = {50 52 4F 43 5F}
        $u5 = {48 69 64 44 5F 47 65 74 4D 61 6E 75 66 61 63 74 75 72 65 72 53 74 72 69 6E 67}
        $u6 = {43 46 47 4D 47 52 33 32 2E 64 6C 6C}
    condition:
        uint16(0) == 0x5a4d and 6 of ($u*)
}

rule biririru {
    strings:
        $s1 = {5F 73 74 61 74 36 34 69 33 32}
        $s2 = {5F 5F 70 5F 5F 63 6F 6D 6D 6F 64 65}
        $s3 = {5F 5F 43 78 78 46 72 61 6D 65 48 61 6E 64 6C 65 72 34}
        $s4 = {5F 63 6F 6E 66 69 67 74 68 72 65 61 64 6C 6F 63 61 6C 65}
        $s5 = {56 43 52 55 4E 54 49 4D 45 31 34 30 2E 64 6C 6C}
        $s6 = {56 43 52 55 4E 54 49 4D 45 31 34 30 5F 31 2E 64 6C 6C}
        $s7 = {73 74 61 74 36 34 69 33 32}
        $s8 = {47 65 74 4D 6F 64 75 6C 65 48 61 6E 64 6C 65 41}
        $s9 = {56 35 69}
        $s10 = {68 2E 72 65 6C 6F 63}
        $s11 = {2E 62 6F 6F 74}
        $s12 = {40 2E 77 69 6E 6C 69 63 65}
        $s13 = {42 2E 69 64 61 74 61}
        $s14 = {57 72 69 74 65 50 72 6f 63 65 73 73 4d 65 6D 6F 72 79}
    condition:
        uint16(0) == 0x5a4d and 10 of ($s*) and not pe.is_signed
}

rule biritinha {
    strings:
        $yiu1 = {48 65 61 70 41 6c 6c 6f 63}
        $yiu2 = {75 69 41 63 63 65 73 73}
        $yiu3 = {53 65 74 54 68 72 65 61 64 43 6f 6e 74 65 78 74}
        $yiu4 = {47 65 74 50 72 6f 63 41 64 64 72 65 73 73}
        $yiu5 = {55 6e 6c 6f 61 64 55 73 65 72 50 72 6f 66 69 6c 65}
        $yiu6 = {4c 6f 61 64 4c 69 62 72 61 72 79 41}
        $yiu7 = {68 2e 72 65 6c 6f 63}
    condition:
        all of them
}

rule abarth {
    strings:
        $s1 = {40 2E 70 65 64 72 69 6E 30}
    condition:
        uint16(0) == 0x5a4d and all of them and not pe.is_signed
}

rule fazom {
    strings:
        $b = {43 4F 44 45 5C 47 61 6D 65 5C 50 72 6F 6A 65 63 74 4C 6F 61 64 65 72 5C}
    condition:
        $b
}

rule digitaum {
    strings:
        $b = {42 00 6C 00 75 00 65 00 6C 00 61 00 6B 00 65 00 20 00 62 00 79 00 20 00 43 00 6F 00 6E 00 72 00 61 00 64 00 6F 00}
    condition:
        $b
}

rule trgff {
    strings:
        $s1 = {66 69 76 65 6D 2D 70 72 65 6D 69 75 6D 2E 64 6C 6C}
        $s2 = {43 6C 72 4C 6F 61 64 65 72 2E 64 6C 6C}
    condition:
        uint16(0) == 0x5a4d and all of them and not pe.is_signed
}

rule zotac {
    strings:
        $s1 = {40 2E 64 65 74 6F 75 72 63}
        $s2 = {63 00 68 00 72 00 6F 00 6D 00 65 00 2E 00 65 00 78 00 65 00}
        $s3 = {6F 62 73 36 34 2E 70 64 62}
        $s4 = {4D 00 53 00 43 00 4F 00 52 00 45 00 45 00 2E 00 44 00 4C 00 4C 00}
    condition:
        uint16(0) == 0x5a4d and all of them and not pe.is_signed
}

rule lookin {
    strings:
        $s1 = {2E 70 64 61 74 61}
        $s2 = {68 2E 72 65 6C 6F 63}
        $s3 = {6D 00 73 00 63 00 6F 00 72 00 65 00 65 00 2E 00 64 00 6C 00 6C 00}
        $s4 = {61 73 49 6e 76 6f 6b 65 72}
        $s5 = {43 72 65 61 74 65 50 72 6f 63 65 73 73}
        $d1 = {41 00 4E 00 54 00 49 00 43 00 48 00 45 00 41 00 54 00 45 00 58 00 50 00 45 00 52 00 54 00 2E 00 43 00 4F 00 4D 00}
        $d2 = {43 00 4F 00 47 00 4E 00 4F 00 53 00 50 00 48 00 45 00 52 00 45 00 20 00 50 00 54 00 45}
    condition:
        5 of ($s*) and not any of ($d*)
}

rule nyuyu {
    strings:
        $s1 = {2E 68 64 72 30}
        $s2 = {2E 68 64 72 31}
        $s3 = {2E 68 64 72 32}
    condition:
        uint16(0) == 0x5a4d and 2 of ($s*)
}

rule manorocheda {
    strings:
        $ok1 = {4C 6F 61 64 4C 69 62 72 61 72 79 41}
        $ok2 = {57 72 69 74 65 50 72 6F 63 65 73 73 4D 65 6D 6F 72 79}
        $ok3 = {47 65 74 4D 6F 64 75 6C 65 48 61 6E 64 6C 65 41}
        $ok4 = {56 43 52 55 4E 54 49 4D 45 31 34 30 2E 64 6C 6C}
        $ok5 = {61 73 49 6E 76 6F 6B 65 72}
        $ok6 = {68 2E 72 73 72 63}
    condition:
        all of them
}
`;
  const record = {
    "SPACE RP": "Space RP",
    ALEXANDRIA: "Alexandria Roleplay",
    "ALTO ASTRAL": "Alto Astral",
    "BAHAMAS ROLEPLAY": "Bahamas Roleplay",
    "BERLIM ROLEPLAY": "Berlim Roleplay",
    "BRASIL ROLEPLAY": "Brasil Roleplay",
    "CENTRAL RP": "Central RP",
    "CAPITAL ROLEPLAY": "Capital RJ",
    "CIDADE ALTA": "Cidade Alta RJ",
    "CIDADE BELA RJ": "Bela RJ",
    "CIDADE EUPHORIA": "Cidade Euphoria",
    "CIDADE NOBRE": "Cidade Nobre",
    "CIDADE SANTA": "Cidade Santa",
    "COLD ROLEPLAY": "Cold Roleplay",
    "COMPLEXO RJ": "Complexo RJ",
    "DEATH FREEROAM PVP": "Death Freeroam PvP",
    "FIRE EVOLUTION": "Fire Evolution",
    FFLOWW: "Flow RP",
    "FLUXO ROLEPLAY": "Fluxo Roleplay",
    "FOGUETE PVP": "Foguete PvP",
    GOAT: "GOAT",
    "HAZE EVOLUTION": "Haze Evolution",
    "HYPE RP": "Hype",
    KUSH: "Kush Network",
    "LADO LESTE": "Lado Leste",
    "LAPA RP": "Lapa Roleplay",
    "LESTE ROLEPLAY": "Leste Roleplay",
    "LOTUS ROLEPLAY": "Lotus Roleplay",
    "LIBERTY CITY": "Liberty City",
    "LISBOA ROLEPLAY": "Lisboa Roleplay",
    "MARESIA RP": "Maresia Roleplay",
    "MARVEL ROLEPLAY": "Marvel Roleplay",
    "METROPOLE RJ": "Metropole RJ",
    "NEO CITY": "Neo City",
    "NEXUS ROLEPLAY": "Nexus Roleplay",
    "NOVA ERA RJ": "Nova Era RJ",
    ORION: "Orion Roleplay",
    "PARAISOPOLIS OFICIAL": "Paraisopolis SP",
    "REPUBLICA RJ": "Republica RJ",
    "REVOADA RJ": "Revoada RJ",
    SATURNORP: "Saturno RP",
    "THUG LIFE RJ": "Thug Life RJ",
    "TOKYO ROLEPLAY": "Tokyo RP",
    "OCEANIA ROLEPLAY": "Oceania Roleplay",
    UNIVERSERP: "Universe RP",
    "UNIVERSO ROLEPLAY": "Universo Roleplay",
    "VICE CITY": "Vice City RP",
    "VAPO-GROUP": "Vapo PvP",
    VIDIGAL: "Vidigal RJ",
    "VILA ALTA": "Vila Alta",
    WINSPVP: "Wins PvP",
    "ZK CHALLENGE": "ZK Challenge",
    "ZTK PVP": "ZTK PvP",
    "ZK PVP": "ZK PvP"
  };
  const writeLog = input => {
    try {
      runtime.log("[" + fiveMModuleIntegrityCheckText + "] " + input);
    } catch (error) {}
  };
  const reportDetection = (message2, input2) => {
    try {
      runtime.result(message2, input2);
    } catch (error2) {
      writeLog("Result error: " + error2.message);
    }
  };
  const normalizeString = input3 => {
    return String(input3).replace(new RegExp("\\x00", "g"), "").split(new RegExp("[\\\\/]", "")).pop().toLowerCase();
  };
  const replaceText = input4 => {
    return String(input4 || "").replace(new RegExp("\\x00", "g"), "").replace("FiveM\xC2\xAE by Cfx.re - ", "").trim();
  };
  const scanYaraMatches = yaraRules2 => {
    try {
      const matches = runtime.yara(yaraRules2, yaraRules);
      return Array.isArray(matches) ? matches : [];
    } catch (error3) {
      writeLog("YARA error: " + yaraRules2 + " | " + error3.message);
      return [];
    }
  };
  const inspectProcesses = async () => {
    writeLog("Starting analysis.");
    if (runtime.typeOfPlatform !== "undefined" && runtime.platform !== "windows") {
      writeLog("Unsupported platform.");
      return;
    }
    let entries = [];
    try {
      entries = runtime.processIDs("*_GTAProcess.exe") || [];
    } catch (error4) {
      writeLog("Process lookup failed: " + error4.message);
      return;
    }
    if (!Array.isArray(entries) || entries.length === 0) {
      reportDetection("FiveM process not detected", runtime.warning);
      writeLog("FiveM not opened.");
      return;
    }
    for (const entry of entries) {
      let processDetails;
      try {
        processDetails = runtime.processInfo(entry);
      } catch (error5) {
        writeLog("Process information failed for PID " + entry + ": " + error5.message);
        continue;
      }
      if (!processDetails) {
        continue;
      }
      const timestamp = runtime.time();
      const value = replaceText(processDetails.window_title);
      let nothingText = "Nothing";
      if (value) {
        const uppercaseText = value.toUpperCase();
        const value2 = Object.keys(record).find(entry2 => {
          return uppercaseText.includes(entry2);
        });
        nothingText = value2 ? record[value2] : value;
      }
      let unknownText = "Unknown";
      try {
        if (Number.isFinite(processDetails.start_time)) {
          unknownText = runtime.calcTime(timestamp - processDetails.start_time);
        }
      } catch (error6) {}
      writeLog("Server: " + nothingText);
      writeLog("Session: " + unknownText);
      reportDetection("FiveM Session [[" + unknownText + "]] Server [[" + nothingText + "]]", runtime.good);
      if (!Array.isArray(processDetails.modules)) {
        writeLog("Module list unavailable.");
        continue;
      }
      const entries2 = [];
      const fileNames = ["d3dcompiler_46e.dll", "steamclient64.dll", "tier0_s64.dll", "vstdlib_s64.dll", "gameoverlayrenderer64.dll", "bink2w64.dll", "gfsdk_txaa_alpharesolve.win64.dll", "medal-hook64.dll"];
      const patterns = ["\\local\\amd\\dxcache\\", "\\windows\\registration\\", "\\windowsapps\\", "\\windows\\caches\\", "\\driverstore\\filerepository\\", "\\appdata\\local\\fontcache\\", "\\winsxs\\"];
      for (const text of processDetails.modules) {
        if (typeof text !== "string") {
          continue;
        }
        const lowercaseText = text.replace(new RegExp("\\x00", "g"), "").toLowerCase();
        const value3 = normalizeString(lowercaseText);
        if (fileNames.includes(value3)) {
          continue;
        }
        if (lowercaseText.endsWith("_gtaprocess.exe") || lowercaseText.endsWith(".nvph") || lowercaseText.endsWith(".toc")) {
          continue;
        }
        if (patterns.some(entry3 => {
          return lowercaseText.includes(entry3);
        })) {
          continue;
        }
        if (lowercaseText.includes("normaliz.dll")) {
          writeLog("Module observed: " + value3);
        }
        if (lowercaseText.includes("d3dx9_43.dll")) {
          writeLog("Module observed: " + value3);
        }
        entries2.push(lowercaseText);
      }
      writeLog("Modules inspected: " + entries2.length);
      for (const entry4 of entries2) {
        const value4 = scanYaraMatches(entry4);
        if (value4.length > 0) {
          const value5 = normalizeString(entry4);
          writeLog("YARA matches in " + value5 + ": " + value4.join(", "));
          writeLog("Module path: " + entry4);
          reportDetection("YARA Module Match [[" + value5 + "]]", runtime.warning);
        }
      }
    }
    try {
      const processEntry = runtime.serviceInfo("dps");
      if (processEntry && processEntry.pid) {
        const strings2 = runtime.strings([processEntry.pid], ["FiveM"], true);
        if (Array.isArray(strings2) && strings2.length === 0) {
          writeLog("DPS service string check returned no matches.");
        }
      }
    } catch (error7) {
      writeLog("DPS check failed: " + error7.message);
    }
    writeLog("Analysis completed.");
  };
  return inspectProcesses()["catch"](input5 => {
    writeLog("Fatal error: " + input5.message);
  });
})({
  get global() {
    return global;
  },
  get log() {
    return log;
  },
  get result() {
    return result;
  },
  get yara() {
    return yara;
  },
  get platform() {
    return platform;
  },
  get processIDs() {
    return processIDs;
  },
  get warning() {
    return warning;
  },
  get processInfo() {
    return processInfo;
  },
  get time() {
    return time;
  },
  get calcTime() {
    return calcTime;
  },
  get good() {
    return good;
  },
  get serviceInfo() {
    return serviceInfo;
  },
  get strings() {
    return strings;
  },
  get typeOfPlatform() {
    return typeof platform;
  }
});
