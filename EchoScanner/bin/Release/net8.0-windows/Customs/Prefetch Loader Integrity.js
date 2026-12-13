// uuid: b6e32c62-e81f-c74c-64c3-5358406608a1
// name: g_M | Prefetch

return function v() {
  var v_2, v_3, v_4, v_5, v_6, v_7, v_8, v_9, v_10, v_11, v_12, v_13, v_14, v_15;
  function func(...args) {
    var [item] = args;
    return v_8.slice(0, -1) + item;
  }
  function func_2(...args_2) {
    var v_16;
    var v_17;
    var [item_2] = args_2;
    if (!item_2) {
      return null;
    }
    try {
      v_16 = pe(item_2);
      if (!v_16) {
        return null;
      }
      v_17 = {};
      if (v_16.machine) {
        v_17.machine = v_16.machine;
      }
      if (v_16.timestamp) {
        v_17.peTimestamp = v_16.timestamp;
        v_17.peDate = func_9(v_16.timestamp);
      }
      if (v_16.subsystem) {
        v_17.subsystem = v_16.subsystem;
      }
      if (v_16.image_size) {
        v_17.imageSize = v_16.image_size;
      }
      if (v_16.checksum) {
        v_17.checksum = v_16.checksum;
      }
      if (v_16.linker_version) {
        v_17.linkerVersion = v_16.linker_version;
      }
      if (v_16.os_version) {
        v_17.osVersion = v_16.os_version;
      }
      if (v_16.original_filename) {
        v_17.originalFilename = v_16.original_filename;
      }
      if (v_16.product_name) {
        v_17.productName = v_16.product_name;
      }
      if (v_16.company_name) {
        v_17.companyName = v_16.company_name;
      }
      if (v_16.file_version) {
        v_17.fileVersion = v_16.file_version;
      }
      if (v_16.file_description) {
        v_17.fileDescription = v_16.file_description;
      }
      return v_17;
    } catch (err) {
      return null;
    }
  }
  function func_3(...args_3) {
    var v_18;
    var v_19;
    var v_20;
    var v_21;
    var v_22;
    var eahGiy_24;
    var v_23;
    var v_24;
    var v_25;
    var ybdbkvr_1;
    var v_26;
    var v_27;
    var v_28;
    var v_29;
    var [item_3, item_4] = args_3;
    v_18 = item_3.files_accessed;
    v_19 = func_7((item_3.path || item_4).replace(new RegExp("-[0-9a-f]{8}\\.pf$", "i"), ""));
    v_20 = v_19.length >= 29;
    v_21 = (item_3.last_run_times || []).filter(function (item_5) {
      return item_5 > 0;
    });
    v_22 = [];
    for (eahGiy_24 = 0; eahGiy_24 < v_21.length; eahGiy_24++) {
      v_22.push(func_9(v_21[eahGiy_24]));
    }
    v_23 = {
      exe: v_19,
      exePath: null,
      pfPath: item_4,
      dxA: null,
      runtime: null,
      dxB: null,
      dc47: false,
      dc47Sys: false,
      dc43: false,
      dc43Sys: false,
      whitelisted: null,
      hasXinput: false,
      doubles: 0,
      whitespace: 0,
      noGuid: 0,
      sys32Modules: [],
      legacyDxModules: [],
      allModuleCount: v_18.length,
      runCount: item_3.run_count || v_21.length,
      lastRun: v_21.length ? func_9(Math.max.apply(null, v_21)) : null,
      lastRunRaw: v_21.length ? Math.max.apply(null, v_21) : 0,
      allRunTimes: v_22,
      volumes: item_3.volumes || null,
      dirCount: item_3.directories ? item_3.directories.length : null
    };
    v_24 = {};
    v_25 = {};
    ybdbkvr_1 = {};
    for (v_26 = 0; v_26 < v_18.length; v_26++) {
      v_27 = v_18[v_26];
      if (typeof v_27 !== "string" || !v_27) {
        continue;
      }
      v_24[v_27] ? v_23.doubles++ : v_24[v_27] = true;
      if (new RegExp("\\s{2,}$", "").test(v_27)) {
        v_23.whitespace++;
      }
      if (!v_9.test(v_27)) {
        v_23.noGuid++;
      }
      v_28 = func_7(v_27);
      v_29 = func_8(v_27);
      if (!v_23.exePath && (v_28 === v_19 || v_20 && v_28.indexOf(v_19) === 0)) {
        v_23.exePath = func(v_29);
      }
      if (v_5[v_28] && !v_23.whitelisted) {
        v_23.whitelisted = v_28;
      }
      if (new RegExp("^xinput1_\\d+\\.dll$", "").test(v_28)) {
        v_23.hasXinput = true;
      }
      if (v_28 === "d3dcompiler_47.dll") {
        v_23.dc47 = true;
        if (v_10.test(v_27)) {
          v_23.dc47Sys = true;
        }
      }
      if (v_28 === "d3dcompiler_43.dll") {
        v_23.dc43 = true;
        if (v_10.test(v_27)) {
          v_23.dc43Sys = true;
        }
      }
      if (v_10.test(v_27)) {
        if (!v_23.dxA && v_2[v_28]) {
          v_23.dxA = v_28;
        }
        if (!v_23.runtime && v_3[v_28]) {
          v_23.runtime = v_28;
        }
        if (!v_23.dxB && v_4[v_28]) {
          v_23.dxB = v_28;
        }
        if (!v_25[v_28]) {
          v_25[v_28] = true;
          v_23.sys32Modules.push({
            dll: v_28,
            path: v_27
          });
        }
      }
      if ((v_2[v_28] || v_4[v_28]) && !ybdbkvr_1[v_28]) {
        ybdbkvr_1[v_28] = true;
        v_23.legacyDxModules.push({
          dll: v_28,
          sys32: v_10.test(v_27),
          rawPath: func_8(v_27)
        });
      }
    }
    return v_23;
  }
  function func_4(...args_4) {
    var v_30;
    var v_31;
    var [item_6] = args_4;
    v_30 = func_11(item_6.exePath);
    v_31 = v_30.exists ? func_2(item_6.exePath) : null;
    return {
      exe: item_6.exe,
      path: item_6.exePath,
      exists: v_30.exists,
      size: v_30.size,
      modified: v_30.modified,
      sha1: v_30.sha1,
      pe: v_31
    };
  }
  function func_5(...args_5) {
    var v_32;
    var v_33;
    var [item_7] = args_5;
    v_32 = undefined;
    try {
      v_32 = fileSize(item_7);
    } catch (err_2) {
      return null;
    }
    if (!v_32) {
      return null;
    }
    try {
      v_33 = yara(item_7, v_7);
      return !!(v_33 && v_33.length);
    } catch (err_3) {
      return null;
    }
  }
  v_2 = func_6(["d3dx9_43.dll", "d3dx10_43.dll", "d3dx11_43.dll"]);
  v_3 = func_6(["ws2_32.dll", "vcruntime140.dll", "msvcp140.dll"]);
  v_4 = func_6(["d3dx9_43.dll", "d3dx10_43.dll", "d3dx11_43.dll", "d3dcompiler_43.dll"]);
  v_5 = func_6(["cfx_curl_x86_64.dll", "steamclient.dll", "steam_api.dll", "steam_api64.dll", "steamclient64.dll", "bink2w64.dll", "gfsdk_shadowlib.dll", "gfsdk_txaa_alpharesolve.win64.dll"]);
  v_6 = func_6(["gta5.exe", "werfault.exe"]);
  v_7 = "rule directx_static_import {\n  strings:\n    $a = \"d3d9.dll\" ascii nocase wide\n    $b = \"d3d10.dll\" ascii nocase wide\n    $c = \"d3d11.dll\" ascii nocase wide\n    $d = \"d3dx9_43.dll\" ascii nocase wide\n    $e = \"d3dx10_43.dll\" ascii nocase wide\n    $f = \"d3dx11_43.dll\" ascii nocase wide\n    $g = \"d3dcompiler_43.dll\" ascii nocase wide\n  condition:\n    any of them\n}\n";
  v_8 = currentUserFolder.replace(new RegExp("\\/", "g"), "\\").split("\\")[0] + "\\";
  v_9 = new RegExp("^\\\\VOLUME\\{[0-9a-fA-F-]+\\}\\\\", "i");
  v_10 = new RegExp("\\\\windows\\\\(system32|syswow64)\\\\", "i");
  v_11 = {};
  v_12 = [];
  v_13 = [];
  v_14 = [];
  v_15 = [];
  walk(v_8 + "Windows\\Prefetch", function (arg1) {
    var eahGiy_39, v_34;
    if (!new RegExp("\\.pf$", "i").test(arg1)) {
      return;
    }
    eahGiy_39 = undefined;
    try {
      eahGiy_39 = prefetch(arg1);
    } catch (err_4) {
      return;
    }
    if (!eahGiy_39 || !Array.isArray(eahGiy_39.files_accessed)) {
      return;
    }
    v_34 = func_3(eahGiy_39, arg1);
    func_14(v_34);
    if (v_6[v_34.exe]) {
      return;
    }
    func_15(v_34);
    func_16(v_34);
    func_17(v_34);
  });
  if (v_12.length) {
    log("PrefetchLoader Integrity", v_12);
  }
  if (v_13.length) {
    log("PrefetchLoader Rule A", v_13);
  }
  if (v_14.length) {
    log("PrefetchLoader Rule B", v_14);
  }
  if (v_15.length) {
    log("PrefetchLoader Rule C", v_15);
  }
  function func_6(arg1_2, eahGiy_46 = {}, arg3) {
    for (arg3 = 0; arg3 < (arg1_2 || []).length; arg3++) {
      eahGiy_46[arg1_2[arg3].toLowerCase()] = true;
    }
    return eahGiy_46;
  }
  function func_7(arg1_3, eahGiy_47, arg3_2) {
    return String(arg1_3).split(new RegExp("[\\\\/]", "")).pop().toLowerCase();
  }
  function func_8(arg1_4) {
    return String(arg1_4).replace(new RegExp("^\\\\VOLUME\\{[^}]+\\}", "i"), "");
  }
  function func_9(arg1_5, eahGiy_49, arg3_3) {
    if (!arg1_5 || arg1_5 <= 0) {
      return null;
    }
    return new Date(arg1_5 * 1000).toLocaleString("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }
  function func_10(arg1_6) {
    if (v_11[arg1_6]) {
      return;
    }
    v_11[arg1_6] = true;
    metadata(arg1_6, "1");
  }
  function func_11(arg1_7, eahGiy_51, arg3_4, arg4, arg5, arg6) {
    arg4 = {
      path: arg1_7,
      exists: false,
      size: null,
      modified: null,
      modifiedRaw: 0,
      sha1: null
    };
    if (!arg1_7) {
      return arg4;
    }
    arg5 = undefined;
    try {
      arg5 = fileSize(arg1_7);
    } catch (err_5) {
      return arg4;
    }
    if (typeof arg5 === "string") {
      arg5 = Number(arg5);
    }
    if (!arg5) {
      return arg4;
    }
    arg4.exists = true;
    arg4.size = arg5;
    try {
      arg6 = Number(lastWrite(arg1_7)) || 0;
      arg4.modifiedRaw = arg6;
      arg4.modified = func_9(arg6);
    } catch (err_6) {}
    try {
      arg4.sha1 = sha1(arg1_7);
    } catch (err_7) {}
    return arg4;
  }
  function func_12(arg1_8, eahGiy_54, arg3_5, arg4_2, arg5_2) {
    arg5_2 = func_11(arg1_8.pfPath);
    return {
      pfFile: arg1_8.pfPath,
      pfSize: arg5_2.size,
      pfModified: arg5_2.modified,
      pfSha1: arg5_2.sha1,
      runCount: arg1_8.runCount,
      lastRun: arg1_8.lastRun,
      allRunTimes: arg1_8.allRunTimes,
      modulesLoaded: arg1_8.allModuleCount,
      directoriesAccessed: arg1_8.dirCount,
      volumes: arg1_8.volumes
    };
  }
  function func_13(arg1_9, eahGiy_57, arg3_6) {
    return {
      sys32: arg1_9.sys32Modules,
      legacyDx: arg1_9.legacyDxModules
    };
  }
  function func_14(arg1_10) {
    if (arg1_10.doubles) {
      func_10("tag.prefetch_double");
      v_12.push({
        exe: arg1_10.exe,
        finding: "double",
        count: arg1_10.doubles
      });
    }
    if (arg1_10.whitespace) {
      func_10("tag.prefetch_white");
      v_12.push({
        exe: arg1_10.exe,
        finding: "whitespace",
        count: arg1_10.whitespace
      });
    }
    if (arg1_10.noGuid) {
      func_10("tag.prefetch_module_tamper");
      v_12.push({
        exe: arg1_10.exe,
        finding: "noVolumeGuid",
        count: arg1_10.noGuid
      });
    }
  }
  function func_15(arg1_11, eahGiy_70, arg3_7) {
    if (!arg1_11.hasXinput) {
      return;
    }
    if (!arg1_11.dxA || !arg1_11.runtime) {
      return;
    }
    if (arg1_11.whitelisted) {
      return;
    }
    func_10("tag.prefetch_hit_a");
    v_13.push({
      rule: "A",
      trigger: {
        legacyDx: arg1_11.dxA,
        runtime: arg1_11.runtime
      },
      prefetch: func_12(arg1_11),
      executable: func_4(arg1_11),
      modules: func_13(arg1_11)
    });
  }
  function func_16(arg1_12, eahGiy_75, arg3_8, arg4_3) {
    if (!arg1_12.hasXinput) {
      return;
    }
    if (!arg1_12.dxB || !arg1_12.exePath) {
      return;
    }
    arg4_3 = func_5(arg1_12.exePath);
    if (arg4_3 !== false) {
      return;
    }
    func_10("tag.prefetch_hit_b");
    v_14.push({
      rule: "B",
      trigger: {
        legacyDx: arg1_12.dxB,
        staticImport: false
      },
      prefetch: func_12(arg1_12),
      executable: func_4(arg1_12),
      modules: func_13(arg1_12)
    });
  }
  function func_17(arg1_13, eahGiy_77, arg3_9) {
    if (!arg1_13.hasXinput) {
      return;
    }
    if (!arg1_13.dc47 || !arg1_13.dc43) {
      return;
    }
    if (!arg1_13.dc47Sys && !arg1_13.dc43Sys) {
      return;
    }
    func_10("tag.prefetch_hit_c");
    v_15.push({
      rule: "C",
      trigger: {
        d3dcompiler47: {
          loaded: arg1_13.dc47,
          fromSystem32: arg1_13.dc47Sys
        },
        d3dcompiler43: {
          loaded: arg1_13.dc43,
          fromSystem32: arg1_13.dc43Sys
        }
      },
      prefetch: func_12(arg1_13),
      executable: func_4(arg1_13),
      modules: func_13(arg1_13)
    });
  }
}();