// uuid: 72edd4de-384e-69ee-35ed-a833275fcaa8
// name: g_Prefetch

return function v() {
  var v_2, v_3, v_4, v_5, v_6, v_7, v_8;
  function func(...args) {
    var v_11;
    var [item, item_2] = args;
    for (v_11 = 0; v_11 < item.paths.length; v_11 += 1) {
      if (item.paths[v_11].endsWith(item_2)) {
        return true;
      }
    }
    return false;
  }
  function func_2(...args_2) {
    var v_12;
    var v_13;
    var v_14;
    var [item_3, item_4] = args_2;
    v_12 = "\\" + String(item_4 || "").toLowerCase();
    for (v_13 = 0; v_13 < item_3.paths.length; v_13 += 1) {
      v_14 = item_3.paths[v_13];
      if (v_14.indexOf("\\program files (x86)\\overwolf\\") !== -1 && v_14.endsWith(v_12)) {
        return true;
      }
    }
    return false;
  }
  v_2 = Object.freeze({
    requireGeistDll: false,
    geistDllPath: "C:/Geist.dll",
    prefetchScoreThreshold: 50,
    metadataScoreThreshold: 80,
    prefetchResultWhitelist: Object.freeze({
      ["NOTEPAD.EXE"]: true,
      ["NOTEPAD++.EXE"]: true,
      REDM_CHROMEBROWSER: true,
      ["REDM_CHROMEBROWSER.EXE"]: true,
      REDM_ROSLAUNCHER: true,
      ["REDM_ROSLAUNCHER.EXE"]: true,
      REDM_ROSSERVICE: true,
      ["REDM_ROSSERVICE.EXE"]: true
    }),
    prefetchSignals: Object.freeze([Object.freeze({
      type: "path",
      value: "\\fivem\\fivem.app\\citizenfx.ini",
      points: 100,
      label: "CitizenFX.ini"
    }), Object.freeze({
      type: "name",
      value: "d3dcompiler_43.dll",
      points: 20,
      label: "D3DCompiler_43"
    }), Object.freeze({
      type: "name",
      value: "d3dx9_43.dll",
      points: 20,
      label: "D3DX9_43"
    }), Object.freeze({
      type: "name",
      value: "d3d11.dll",
      points: 20,
      label: "D3D11"
    }), Object.freeze({
      type: "name",
      value: "dxgi.dll",
      points: 20,
      label: "DXGI"
    }), Object.freeze({
      type: "name",
      value: "d3dx11_43.dll",
      points: 15,
      label: "D3DX11_43"
    }), Object.freeze({
      type: "name",
      value: "d3dx10_43.dll",
      points: 10,
      label: "D3DX10_43"
    }), Object.freeze({
      type: "name",
      value: "d3dcompiler_46.dll",
      points: 10,
      label: "D3DCompiler_46"
    }), Object.freeze({
      type: "name",
      value: "d3dcompiler_47.dll",
      points: 10,
      label: "D3DCompiler_47"
    }), Object.freeze({
      type: "name",
      value: "xinput1_3.dll",
      points: 5,
      label: "XInput1_3"
    }), Object.freeze({
      type: "name",
      value: "xinput1_4.dll",
      points: 5,
      label: "XInput1_4"
    }), Object.freeze({
      type: "name",
      value: "dinput8.dll",
      points: 3,
      label: "DInput8"
    }), Object.freeze({
      type: "name",
      value: "xinput9_1_0.dll",
      points: 3,
      label: "XInput9_1_0"
    }), Object.freeze({
      type: "name",
      value: "d3d9.dll",
      points: 2,
      label: "D3D9"
    }), Object.freeze({
      type: "name",
      value: "opengl32.dll",
      points: 2,
      label: "OpenGL32"
    }), Object.freeze({
      type: "name",
      value: "vulkan-1.dll",
      points: 2,
      label: "Vulkan"
    }), Object.freeze({
      type: "name",
      value: "d3d12.dll",
      points: 2,
      label: "D3D12"
    }), Object.freeze({
      type: "name",
      value: "dwmapi.dll",
      points: 2,
      label: "DWMAPI"
    }), Object.freeze({
      type: "name",
      value: "winmm.dll",
      points: 2,
      label: "WinMM"
    })])
  });
  if (v_2.requireGeistDll) {
    try {
      if (Number(fileSize(v_2.geistDllPath)) <= 0) {
        return;
      }
    } catch (err) {
      return;
    }
  }
  if ("undefined" !== typeof platform && platform && "windows" !== String(platform).toLowerCase()) {
    return;
  }
  v_3 = undefined;
  try {
    v_3 = Number(time()) || 0;
  } catch (err_2) {
    return;
  }
  v_4 = {};
  v_5 = {};
  v_6 = {};
  v_7 = false;
  v_8 = Object.create(null);
  function func_3(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
    arg4 = {
      names: Object.create(null),
      paths: []
    };
    for (arg5 = 0; arg5 < arg1.length; arg5 += 1) {
      arg6 = String(arg1[arg5] || "").replace(new RegExp("\\/", "g"), "\\").toLowerCase();
      if (!arg6) {
        continue;
      }
      arg7 = arg6.split("\\");
      arg4.paths.push(arg6);
      arg4.names[arg7[arg7.length - 1] || ""] = true;
    }
    return arg4;
  }
  function func_4(arg1_2, arg2_2, arg3_2, arg4_2) {
    arg4_2 = String(arg1_2 || "").toUpperCase();
    return new RegExp("^FIVEM(?:_|\\.|$)", "").test(arg4_2) || new RegExp("^CITIZENFX_UNINSTALL_\\d+$", "").test(arg4_2) || "CITIZENMP.EXE" === arg4_2 || "GTA5.EXE" === arg4_2 || "PLAYGTAV.EXE" === arg4_2;
  }
  function func_5(arg1_3, arg2_3, arg3_3, arg4_3, arg5_2, arg6_2) {
    if (!new RegExp("^FIVEM\\s+\\(\\d+\\)\\.EXE$", "i").test(String(arg1_3 || ""))) {
      return false;
    }
    arg5_2 = ["\\appdata\\local\\fivem\\fivem.exe", "\\appdata\\local\\fivem\\fivem.app\\citizenfx.ini", "\\appdata\\local\\fivem\\fivem.app\\botan.dll", "\\appdata\\local\\fivem\\fivem.app\\data\\game-storage\\game_files.dat"];
    for (arg6_2 = 0; arg6_2 < arg5_2.length; arg6_2 += 1) {
      if (!func(arg2_3, arg5_2[arg6_2])) {
        return false;
      }
    }
    return true;
  }
  function func_6(arg1_4, arg2_4, arg3_4, arg4_4, arg5_3) {
    arg5_3 = String(arg1_4 || "").toUpperCase();
    return "OW-OVERLAY.EXE" === arg5_3 && func_2(arg2_4, "ow-overlay.exe") && func_2(arg2_4, "owclient.dll") && func_2(arg2_4, "owutils.dll");
  }
  function func_7(arg1_5, arg2_5, arg3_5, arg4_5, arg5_4, arg6_3, arg7_2, arg8) {
    arg4_5 = 0;
    arg5_4 = [];
    for (arg6_3 = 0; arg6_3 < v_2.prefetchSignals.length; arg6_3 += 1) {
      arg7_2 = v_2.prefetchSignals[arg6_3];
      arg8 = "name" === arg7_2.type ? !!arg1_5.names[arg7_2.value] : func(arg1_5, arg7_2.value);
      if (!arg8) {
        continue;
      }
      arg4_5 += arg7_2.points;
      arg5_4.push(arg7_2.label + " (+" + arg7_2.points + ")");
    }
    return {
      score: Math.min(100, arg4_5),
      matches: arg5_4
    };
  }
  function func_8(arg1_6) {
    var v_15, v_16, v_17, v_18;
    v_15 = String(arg1_6 || "").replace(new RegExp("\\\\", "g"), "/");
    v_16 = v_15.toLowerCase();
    if (!new RegExp("\\.pf$", "i").test(v_15) || v_8[v_16]) {
      return;
    }
    v_8[v_16] = true;
    v_17 = v_15.split("/");
    v_18 = v_17[v_17.length - 1] || v_15;
    try {
      var v_19;
      v_19 = prefetch(v_15);
      if (v_19 && "object" === typeof v_19) {
        var v_20, v_21, v_22, v_23, v_24, v_25, v_26, RyuuOpG, v_27;
        v_20 = Array.isArray(v_19.files_accessed) ? v_19.files_accessed : [];
        v_21 = [];
        v_22 = Object.create(null);
        for (v_23 = 0; v_23 < v_20.length; v_23 += 1) {
          var v_28, v_29, v_30;
          v_28 = String(v_20[v_23] || "").replace(new RegExp("\\\\", "g"), "/");
          v_29 = v_28.split("/");
          v_30 = String(v_29[v_29.length - 1] || "").toLowerCase();
          if (!v_30 || v_22[v_30]) {
            continue;
          }
          v_22[v_30] = true;
          v_21.push(v_30);
        }
        v_24 = new RegExp("^(.+)-[0-9a-f]{8}\\.pf$", "i").exec(v_18);
        v_25 = v_24 ? v_24[1].toUpperCase() : "";
        v_26 = !!v_2.prefetchResultWhitelist[v_25];
        RyuuOpG = func_3(v_20);
        v_27 = false;
        if (!func_4(v_25) && !func_5(v_25, RyuuOpG) && !func_6(v_25, RyuuOpG)) {
          var v_31;
          v_31 = func_7(RyuuOpG);
          if (v_31.score >= v_2.prefetchScoreThreshold) {
            v_27 = true;
            if (v_31.score >= v_2.metadataScoreThreshold) {
              v_5[v_18] = {
                score: v_31.score,
                paths: v_20
              };
            } else {
              v_5[v_18] = {
                score: v_31.score,
                modules: v_21
              };
            }
            if (!v_26 && v_31.score >= v_2.metadataScoreThreshold) {
              v_6[v_18] = "Tag: tag.score_prefetch | Score: " + v_31.score + "/100" + " | Threshold: " + v_2.metadataScoreThreshold + " | Signals: " + v_31.matches.join(", ");
              if (!v_7) {
                v_7 = true;
                try {
                  metadata("tag.score_prefetch", "1");
                } catch (err_3) {}
              }
            }
          }
        }
        if (!v_27) {
          var num = 0,
            v_32;
          try {
            num = Number(lastWrite(v_15)) || 0;
          } catch (err_4) {
            num = 0;
          }
          v_32 = v_3 - num;
          if (num > 0 && v_32 >= 0 && v_32 < 43200) {
            v_4[v_18] = v_21;
          }
        }
      }
    } catch (err_5) {}
  }
  try {
    var v_9;
    v_9 = walk("C:/Windows/Prefetch", func_8);
    if (Array.isArray(v_9)) {
      var v_10;
      for (v_10 = 0; v_10 < v_9.length; v_10 += 1) {
        func_8(v_9[v_10]);
      }
    }
  } catch (err_6) {
    return;
  }
  if (Object.keys(v_6).length) {
    log("METADATA TRIGGERS", v_6);
  }
  if (Object.keys(v_5).length) {
    log("SCORED PREFETCH CANDIDATES", v_5);
  }
  log("Debug Prefetch Info:", v_4);
}();