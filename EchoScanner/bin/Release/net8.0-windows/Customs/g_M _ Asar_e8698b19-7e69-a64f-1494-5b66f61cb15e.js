// uuid: e8698b19-7e69-a64f-1494-5b66f61cb15e
// name: g_M | Asar

return function v() {
  var v_2, v_3, v_4, v_5, v_6, v_7, v_8, v_9, v_10, v_11, v_12, v_13, v_14, v_15, v_16, v_17, v_18, v_19, v_20, v_21, v_22, v_23, v_22, v_24, v_25, Hbivvc, v_26;
  function func(...args) {
    var [item] = args;
    return String(item || "").replace(new RegExp("\\\\", "g"), "/");
  }
  function func_2(...args_2) {
    var v_45;
    var v_46;
    var v_47;
    var v_48;
    var v_49;
    var v_50;
    var v_51;
    var v_52;
    var v_53;
    var v_54;
    var v_55;
    var v_56;
    var v_57;
    var v_58;
    var [item_2, item_3, Hbivvc_1, item_4] = args_2;
    v_45 = func(item_2);
    v_46 = v_45.toLowerCase();
    if (v_15[v_46]) {
      return;
    }
    v_15[v_46] = true;
    v_47 = fileSize(v_45);
    if (typeof v_47 === "string") {
      v_47 = Number(v_47);
    }
    if (!v_47 || v_47 > 5242880) {
      return;
    }
    v_48 = item_3 === "extra_js" && v_47 > 51200;
    v_49 = "";
    try {
      v_49 = String(readFile(v_45, "utf-8") || "");
    } catch (err) {
      return;
    }
    v_50 = v_49.replace(new RegExp("\\r?\\n", "g"), "");
    if (item_3 === "core_index" && v_2.test(v_50)) {
      return;
    }
    if (item_3 === "module_index" && v_4.test(v_50)) {
      return;
    }
    v_51 = func_5(v_49, v_48 ? v_9 : v_6);
    v_52 = v_51;
    if (item_3 !== "core_index" && item_3 !== "asar_override") {
      v_52 = func_6(v_51);
    }
    v_53 = false;
    for (v_54 = 0; v_54 < v_51.length; v_54 += 1) {
      if (v_7[v_51[v_54]]) {
        v_53 = true;
        break;
      }
    }
    if (!v_53) {
      return;
    }
    v_55 = 0;
    try {
      v_55 = Number(lastWrite(v_45)) || 0;
    } catch (err_2) {}
    v_56 = "";
    try {
      v_56 = sha1(v_45);
    } catch (err_3) {}
    v_57 = "MODIFIZIERT";
    if (item_3 === "extra_js" || item_3 === "asar_override") {
      v_57 = "ZUSAETZLICHE_DATEI";
    } else {
      if (item_3 === "core_index") {
        v_57 = v_3.test(v_49) ? "INJIZIERT" : "ERSETZT";
      } else {
        if (item_3 === "module_index") {
          v_57 = v_4.test(v_50) ? "INJIZIERT" : "ERSETZT";
        }
      }
    }
    v_58 = {
      Path: v_45,
      Variante: Hbivvc_1,
      AppVersion: item_4,
      Modul: func_7(v_46),
      Kontext: item_3,
      Typ: v_57,
      Bewertung: "HOCHVERDAECHTIG",
      Groesse: v_47,
      Zeilen: v_49.split(new RegExp("\\r?\\n", "")).length,
      GeaendertAm: v_55,
      SHA1: v_56,
      Muster: v_52,
      AlleMuster: v_51
    };
    if (item_3 === "core_index" || item_3 === "module_index" || item_3 === "asar_override") {
      v_58.Vorschau = v_49.length > 3000 ? v_49.slice(0, 1500) + "\n[...GEKUERZT...]\n" + v_49.slice(-800) : v_49;
    }
    v_14.push(v_58);
  }
  if ("undefined" !== typeof platform && platform && "windows" !== String(platform).toLowerCase()) {
    return;
  }
  v_2 = new RegExp("^\\s*module\\.exports\\s*=\\s*require\\s*\\(\\s*['\"]\\.\\/core\\.asar['\"]\\s*\\)\\s*;?\\s*$", "");
  v_3 = new RegExp("module\\.exports\\s*=\\s*require\\s*\\(\\s*['\"]\\.\\/core\\.asar['\"]\\s*\\)", "");
  v_4 = new RegExp("^\\s*module\\.exports\\s*=\\s*require\\s*\\(\\s*['\"]\\.\\/[a-zA-Z0-9_.-]+\\.asar['\"]\\s*\\)\\s*;?\\s*$", "");
  v_5 = new RegExp("\\/modules\\/([^\\/]+)\\/", "i");
  v_6 = [[new RegExp("require\\s*\\(\\s*['\"][A-Z]:", "i"), "Externer Require"], [new RegExp("https?:\\/\\/", "i"), "HTTP-URL"], [new RegExp("\\beval\\s*\\(", "i"), "eval()"], [new RegExp("\\bBuffer\\b", ""), "Buffer-Op"], [new RegExp("VirtualAlloc|WriteProcessMemory|ReadProcessMemory|GetProcAddress|LoadLibrary|CreateThread|OpenProcess|CreateRemoteThread|NtReadVirtualMemory|NtWriteVirtualMemory|DeviceIoControl|SetWindowsHookEx", "i"), "Native-API"], [new RegExp("\\.token|mtoken|discord.*storage|leveldb", "i"), "Token-Zugriff"], [new RegExp("api\\/webhooks\\/", "i"), "Webhook"], [new RegExp("child_process", ""), "Child-Process"], [new RegExp("atob|btoa|FromBase64|fromCharCode", "i"), "Encoding"], [new RegExp("require\\s*\\(\\s*['\"](?:fs|net|http|https|os)['\"]\\)", ""), "Stdlib-Import"], [new RegExp("\\bkoffi\\b|\\bffi[-_]?napi\\b|\\bref[-_]?napi\\b|\\bsbffi\\b|\\bfastcall\\b|\\bffi\\b", "i"), "FFI-Modul"], [new RegExp("\\bedge-js\\b|\\belectron-edge\\b|\\bedge_coreclr\\b|\\bedge_nativeclr\\b", "i"), "CLR-Bruecke"], [new RegExp("\\bmemoryjs\\b", "i"), "Speicher-Modul"], [new RegExp("process\\.dlopen\\s*\\(", "i"), "DLL-Laden"], [new RegExp("\\brobotjs\\b|\\bnut-js\\b|\\b@nut-tree\\b", "i"), "Eingabe-Automation"], [new RegExp("\\\\\\\\\\.\\\\pipe\\\\", "i"), "Named-Pipe"], [new RegExp("(?:\\\\x[0-9a-f]{2}){4,}|(?:\\\\u[0-9a-f]{4}){3,}", "i"), "Obfuskation"], [new RegExp("discord(?:app)?\\.com\\/api", "i"), "Discord-API"], [new RegExp("CryptUnprotect|crypt32", "i"), "DPAPI"], [new RegExp("HKLM|HKCU|RegOpenKey", "i"), "Registry"], [new RegExp("FindWindow|GetAsyncKeyState", "i"), "Window-API"], [new RegExp("EtwEvent|NtTrace", "i"), "ETW-Patch"], [new RegExp("\\.exe['\"]?\\s*\\)", ""), "EXE-Referenz"], [new RegExp("WebSocket|XMLHttpRequest|\\.send\\s*\\(", "i"), "Netzwerk-IO"]];
  v_7 = {
    ["Native-API"]: 1,
    ["FFI-Modul"]: 1,
    ["Window-API"]: 1,
    ["ETW-Patch"]: 1,
    ["CLR-Bruecke"]: 1,
    ["Speicher-Modul"]: 1,
    ["DLL-Laden"]: 1,
    ["Eingabe-Automation"]: 1,
    ["Named-Pipe"]: 1
  };
  v_8 = {
    ["Stdlib-Import"]: 1,
    ["Buffer-Op"]: 1,
    ["Netzwerk-IO"]: 1,
    ["HTTP-URL"]: 1,
    ["Child-Process"]: 1,
    ["Discord-API"]: 1,
    Registry: 1,
    Encoding: 1,
    ["EXE-Referenz"]: 1
  };
  v_9 = [];
  for (v_10 = 0; v_10 < v_6.length; v_10 += 1) {
    var v_27;
    v_27 = v_6[v_10][1];
    if (!v_8[v_27] && v_27 !== "Token-Zugriff" && v_27 !== "ETW-Patch" && v_27 !== "eval()" && v_27 !== "Obfuskation") {
      v_9.push(v_6[v_10]);
    }
  }
  v_11 = time() + 90;
  v_12 = false;
  v_13 = {};
  v_14 = [];
  v_15 = Object.create(null);
  v_16 = [];
  v_17 = Object.create(null);
  v_18 = [];
  v_19 = [];
  v_20 = Object.create(null);
  function func_3() {
    if (v_12) {
      return true;
    }
    if (time() < v_11) {
      return false;
    }
    v_12 = true;
    return true;
  }
  function func_4(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
    arg4 = String(arg1);
    arg5 = arg4.lastIndexOf("/");
    arg6 = arg4.lastIndexOf("\\");
    arg7 = arg5 > arg6 ? arg5 : arg6;
    return arg7 >= 0 ? arg4.substring(arg7 + 1) : arg4;
  }
  function func_5(arg1_2, arg2_2, arg3_2 = [], arg4_2) {
    for (arg4_2 = 0; arg4_2 < arg2_2.length; arg4_2 += 1) {
      if (arg2_2[arg4_2][0].test(arg1_2)) {
        arg3_2.push(arg2_2[arg4_2][1]);
      }
    }
    return arg3_2;
  }
  function func_6(arg1_3, arg2_3, arg3_3, arg4_3, arg5_2) {
    arg4_3 = [];
    for (arg5_2 = 0; arg5_2 < arg1_3.length; arg5_2 += 1) {
      if (!v_8[arg1_3[arg5_2]]) {
        arg4_3.push(arg1_3[arg5_2]);
      }
    }
    return arg4_3;
  }
  function func_7(arg1_4, arg2_4, arg3_4, arg4_4) {
    arg4_4 = v_5.exec(arg1_4);
    return arg4_4 ? arg4_4[1] : "unbekannt";
  }
  v_21 = [];
  try {
    v_21 = subDirs("C:/Users") || [];
  } catch (err_4) {}
  for (v_22 = 0; v_22 < v_21.length; v_22 += 1) {
    v_21[v_22] = func_4(v_21[v_22]);
  }
  v_23 = ["Discord", "DiscordPTB", "DiscordCanary", "DiscordDevelopment"];
  for (v_22 = 0; v_22 < v_21.length; v_22 += 1) {
    var v_28, v_29;
    if (func_3()) {
      break;
    }
    v_28 = "C:/Users/" + v_21[v_22] + "/AppData/Local";
    for (v_29 = 0; v_29 < v_23.length; v_29 += 1) {
      var v_30, v_31, v_32;
      if (func_3()) {
        break;
      }
      v_30 = v_28 + "/" + v_23[v_29];
      v_31 = [];
      try {
        v_31 = subDirs(v_30) || [];
      } catch (err_5) {
        continue;
      }
      for (v_32 = 0; v_32 < v_31.length; v_32 += 1) {
        var v_33, v_34, v_35, v_36, v_37;
        if (func_3()) {
          break;
        }
        v_33 = func_4(v_31[v_32]);
        if (v_33.indexOf("app-") !== 0) {
          continue;
        }
        v_34 = v_23[v_29].toLowerCase();
        v_20[v_34 + "/" + v_33] = true;
        v_35 = v_30 + "/" + v_33 + "/modules";
        try {
          walk(v_35, function (arg1_5) {
            var v_59;
            if (func_3()) {
              throw v_13;
            }
            v_59 = base(arg1_5).toLowerCase();
            if (String(arg1_5).indexOf("node_modules") >= 0) {
              return;
            }
            if (v_59 === "index.js") {
              var v_60;
              v_60 = String(arg1_5).toLowerCase().indexOf("discord_desktop_core") >= 0;
              func_2(arg1_5, v_60 ? "core_index" : "module_index", v_34, v_33);
            } else {
              if (v_59.length > 3 && v_59.substring(v_59.length - 3) === ".js") {
                func_2(arg1_5, "extra_js", v_34, v_33);
              }
            }
          });
        } catch (err_6) {
          if (err_6 === v_13) {
            break;
          }
          v_19.push("WALK " + v_34 + "/" + v_33 + ": " + String(err_6).slice(0, 200));
        }
        v_36 = v_30 + "/" + v_33 + "/resources/app";
        v_37 = [];
        try {
          walk(v_36, function (arg1_6) {
            var v_61;
            if (func_3()) {
              throw v_13;
            }
            v_61 = base(arg1_6).toLowerCase();
            v_37.push(func(arg1_6));
            if (v_61.length > 3 && v_61.substring(v_61.length - 3) === ".js") {
              func_2(arg1_6, "asar_override", v_34, v_33);
            }
          });
        } catch (err_7) {
          if (err_7 === v_13) {
            break;
          }
        }
        if (v_37.length) {
          v_18.push({
            Pfad: v_36,
            Variante: v_34,
            AppVersion: v_33,
            Dateien: v_37.length,
            Liste: v_37.length > 30 ? v_37.slice(0, 30) : v_37
          });
        }
      }
    }
    if (!v_17.bd) {
      var v_38;
      v_38 = "C:/Users/" + v_21[v_22] + "/AppData/Roaming/BetterDiscord";
      try {
        var subDirsResult = subDirs(v_38);
        if (subDirsResult && subDirsResult.length) {
          v_17.bd = true;
          v_16.push({
            Mod: "BetterDiscord",
            Path: v_38
          });
        }
      } catch (err_8) {}
    }
    if (!v_17.vc) {
      var v_39, v_40;
      v_39 = ["C:/Users/" + v_21[v_22] + "/AppData/Roaming/Vencord", "C:/Users/" + v_21[v_22] + "/AppData/Local/Vencord", "C:/Users/" + v_21[v_22] + "/Downloads/Vencord"];
      for (v_40 = 0; v_40 < v_39.length; v_40 += 1) {
        try {
          var subDirsResult_2 = subDirs(v_39[v_40]);
          if (subDirsResult_2 && subDirsResult_2.length) {
            v_17.vc = true;
            v_16.push({
              Mod: "Vencord",
              Path: v_39[v_40]
            });
            break;
          }
        } catch (err_9) {}
      }
    }
  }
  v_24 = [];
  v_25 = new RegExp("koffi|ffi[-_]?napi|ffi_bindings|ref[-_]?napi|ref\\.node|sbffi|fastcall|edge_coreclr|edge_nativeclr|memoryjs|robotjs|nut-js|nut-tree", "i");
  Hbivvc = ["Discord.exe", "DiscordPTB.exe", "DiscordCanary.exe", "DiscordDevelopment.exe"];
  for (v_26 = 0; v_26 < Hbivvc.length; v_26 += 1) {
    var v_41, v_42;
    if (func_3()) {
      break;
    }
    v_41 = [];
    try {
      v_41 = processIDs(Hbivvc[v_26]) || [];
    } catch (err_10) {}
    for (v_42 = 0; v_42 < v_41.length; v_42 += 1) {
      try {
        var processInfoResult = processInfo(v_41[v_42]),
          v_43;
        if (!processInfoResult) {
          continue;
        }
        v_43 = undefined;
        try {
          v_43 = JSON.stringify(processInfoResult.modules);
        } catch (err_11) {
          continue;
        }
        if (!v_43 || v_43 === "null" || v_43 === "[]") {
          continue;
        }
        if (v_25.test(v_43)) {
          var v_44;
          v_44 = v_43.match(v_25);
          v_24[v_24.length] = {
            Prozess: Hbivvc[v_26],
            Pid: v_41[v_42],
            Match: v_44 ? v_44[0] : "?",
            Exe: processInfoResult.exe || "",
            CommandLine: processInfoResult.command_line || ""
          };
        }
      } catch (err_12) {}
    }
  }
  if (v_14.length) {
    try {
      metadata("tag.discord_cheat_injection", "1");
    } catch (err_13) {}
  }
  if (v_24.length) {
    try {
      metadata("tag.discord_cheat_module", "1");
    } catch (err_14) {}
  }
  if (v_19.length) {
    log("DISCORD JS ERRORS", v_19);
  }
  log("DISCORD JS SCAN", {
    DiscordInstallationen: Object.keys(v_20).length,
    Befunde: v_14.length,
    AsarOverrides: v_18.length,
    ClientMods: v_16.length ? v_16 : "keine",
    CheatModule: v_24.length,
    TimedOut: v_12
  });
  if (v_14.length) {
    log("DISCORD JS BEFUNDE", v_14);
  }
  if (v_18.length) {
    log("DISCORD ASAR OVERRIDES", v_18);
  }
  if (v_24.length) {
    log("DISCORD CHEAT-MODULE GELADEN", v_24);
  }
}();