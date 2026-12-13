// uuid: 082af191-c23c-f08a-d35b-ac53d75d7d88
// name: g_M | test overlay vidia

var v, v_2, v_3, v_4, v_5, v_6, v_7, v_8, v_9, v_10, v_11, v_12;
function func(arg1, arg2, arg3) {
  switch (arg1) {
    case "E391QU":
      return arg2 * arg3;
    case "mmL71K":
      return arg2 + arg3;
  }
}
function func_2(...args) {
  var [item] = args;
  return typeof item === "number" && isFinite(item) ? "0x" + item.toString(16).toUpperCase() : undefined;
}
function func_3(...args_2) {
  var v_13;
  var [item_2, item_3] = args_2;
  if (!v_3.metadataTags[item_2] || v_6[item_2]) {
    return;
  }
  v_6[item_2] = true;
  v_13 = Date.now();
  try {
    metadata(item_2, "1");
    v_7[item_2] = func_13(item_3 || "Triggered").slice(0, 1024);
  } catch (err) {
    func_12("capture", "metadata:" + item_2, "Failed to set metadata tag");
  } finally {
    func_11("metadataWrites", v_13);
  }
}
function func_4(...args_3) {
  var v_14;
  var v_15;
  var v_16;
  var v_17;
  v_14 = v_3.testMode === true ? v_3.testSources.capturePaths : v_3.capturePaths;
  v_15 = [];
  for (v_16 = 0; v_16 < v_14.length; v_16 += 1) {
    v_17 = func_18(v_14[v_16]);
    if (v_17) {
      v_15.push(v_17);
    }
  }
  return v_15;
}
function func_5(...args_4) {
  return {
    previousDay: 0,
    offsetMs: 0
  };
}
function func_6(...args_5) {
  var [item_4, item_5, item_6, item_7, item_8, item_9] = args_5;
  v_2.counts.sessions += 1;
  return {
    source: item_4,
    name: item_5,
    pid: item_6,
    firstLine: item_7,
    firstRaw: item_8,
    lastRaw: item_8,
    firstMoment: item_9,
    lastMoment: item_9,
    markers: 0,
    graphics: 0,
    closed: false,
    computeTid: null,
    computeMoment: null,
    openTid: null,
    openMoment: null,
    openLine: 0,
    uiIndex: null,
    isGame: null,
    isBlacklisted: null,
    isEnableHook: null,
    profileSeen: false,
    profile: "",
    d3dVersion: null,
    rendererVersion: null,
    shadowPlayFlags: null,
    win81: null,
    nagTotal: 0,
    nagAfterOpen: [],
    nagRows: 0,
    rows: [],
    ruleB: false,
    protectedEntry: null
  };
}
function func_7(...args_6) {
  var v_18;
  var v_19;
  var v_20;
  var v_21;
  var v_22;
  var v_23;
  var v_24;
  var v_25;
  var v_26;
  var v_27;
  var v_28;
  var v_29;
  var v_30;
  var v_31;
  var v_32;
  var v_33;
  var v_34;
  var v_35;
  var v_36;
  var v_37;
  var v_38;
  var v_39;
  var v_40;
  var v_41;
  var v_42;
  var v_43;
  var v_44;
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
  var [item_10, item_11, item_12] = args_6;
  v_18 = Date.now();
  v_19 = item_10.text.split("\n");
  v_2.counts.sourceLines += v_19.length;
  v_20 = func_5();
  v_21 = Object.create(null);
  v_22 = {
    path: item_10.path,
    index: item_11,
    isCurrent: new RegExp("CaptureCore\\.log$", "i").test(item_10.path),
    sessions: [],
    nvfbcErrors: [],
    stopDvr: [],
    protectedEntries: [],
    gameMoments: [],
    months: Object.create(null),
    monthConflicts: Object.create(null),
    dateAnchors: 0
  };
  item_12.sources.push(v_22);
  for (v_23 = 0; v_23 < v_19.length; v_23 += 1) {
    v_24 = v_19[v_23];
    if (v_24.charCodeAt(v_24.length - 1) === 13) {
      v_24 = v_24.slice(0, -1);
    }
    v_25 = v_10.exec(v_24);
    if (!v_25) {
      continue;
    }
    v_2.counts.parsedHeaders += 1;
    v_26 = v_25[1];
    v_27 = func_19(v_20, v_26);
    if (v_27 === null) {
      v_2.counts.unparsedTimes += 1;
      continue;
    }
    v_28 = v_25[3];
    v_29 = Number(v_25[4]);
    v_30 = Number(v_25[5]);
    v_31 = v_25[6];
    v_32 = v_23 + 1;
    v_33 = v_20.offsetMs;
    if (v_31.indexOf("|NVFBC|") !== -1) {
      v_34 = v_9.exec(v_31);
      if (v_34 && Number(v_34[3]) === v_20.previousDay && !v_22.monthConflicts[v_33]) {
        v_35 = [Number(v_34[1]), Number(v_34[2])];
        v_36 = v_22.months[String(v_33)];
        if (v_36 && (v_36[0] !== v_35[0] || v_36[1] !== v_35[1])) {
          v_22.monthConflicts[v_33] = true;
          v_22.months[String(v_33)] = null;
        } else {
          v_22.months[String(v_33)] = v_35;
          v_22.dateAnchors += 1;
        }
      }
    }
    if (v_31.indexOf("NVFBC_ERROR_PROTECTED_CONTENT") !== -1 && v_31.indexOf("CVideoCapture::Capture") !== -1) {
      v_22.nvfbcErrors.push({
        moment: v_27,
        line: v_32,
        text: v_24.slice(0, 1024)
      });
      v_2.counts.nvfbcProtectedErrors += 1;
    }
    if (v_31.indexOf("StopDVRCapture") !== -1) {
      v_22.stopDvr.push({
        moment: v_27,
        line: v_32,
        text: v_24.slice(0, 1024)
      });
      v_2.counts.stopDvrLines += 1;
    }
    v_37 = v_12.exec(v_31);
    if (v_37) {
      v_2.counts.protectedEntries += 1;
      v_38 = func_13(v_37[2]).slice(0, 1024);
      v_22.protectedEntries.push({
        pid: Number(v_37[1]),
        path: v_38,
        exe: func_14(v_38).toLowerCase(),
        linked: null,
        emitterPid: v_29,
        rawTime: v_26,
        moment: v_27,
        segment: v_33,
        line: v_32,
        text: v_24.slice(0, 1024)
      });
    }
    if (!v_11.test(v_31)) {
      continue;
    }
    v_39 = v_28 + "|" + v_29;
    v_40 = v_21[v_39];
    v_41 = v_31.indexOf("CAppSettings::ComputeAppSettings") !== -1;
    if (v_40 && v_41 && (v_40.closed || (v_40.markers & 14) !== 0)) {
      v_40 = null;
    }
    if (v_40 && v_40.closed && new RegExp("ShimCreateSession|CreateSession_V2|CProxyOverlayClient::Open", "").test(v_31)) {
      v_40 = null;
    }
    if (!v_40) {
      v_40 = func_6(v_22, v_28, v_29, v_32, v_26, v_27);
      v_40.firstSegment = v_33;
      v_21[v_39] = v_40;
      v_22.sessions.push(v_40);
      if (v_3.gameProcessPattern.test(v_28)) {
        v_22.gameMoments.push({
          moment: v_27,
          name: v_28,
          pid: v_29
        });
      }
    }
    v_40.lastRaw = v_26;
    v_40.lastMoment = v_27;
    v_40.lastSegment = v_33;
    v_42 = false;
    if (v_41) {
      v_40.markers |= 1;
      v_40.graphics = Math.max(v_40.graphics, 1);
      if (v_40.computeTid === null) {
        v_40.computeTid = v_30;
        v_40.computeMoment = v_27;
      }
      v_43 = new RegExp("m_uiIndex:\\s*(-?\\d+)", "").exec(v_31);
      v_44 = new RegExp("isGame:\\s*(\\d+)", "").exec(v_31);
      v_45 = new RegExp("isAppBlackListed:\\s*(\\d+)", "").exec(v_31);
      v_46 = new RegExp("isEnableHook:\\s*(\\d+)", "").exec(v_31);
      if (v_43) {
        v_40.uiIndex = Number(v_43[1]);
      }
      if (v_44) {
        v_40.isGame = Number(v_44[1]);
      }
      if (v_45) {
        v_40.isBlacklisted = Number(v_45[1]);
      }
      if (v_46) {
        v_40.isEnableHook = Number(v_46[1]);
      }
      v_42 = true;
    }
    if (v_31.indexOf("CShadowPlayProxyShim::ShimCreateSession") !== -1) {
      v_40.markers |= 2;
      v_40.graphics = Math.max(v_40.graphics, 2);
      v_42 = true;
    }
    if (v_31.indexOf("CreateSession_V2") !== -1) {
      v_40.markers |= 4;
      v_40.graphics = Math.max(v_40.graphics, 2);
      v_47 = new RegExp("d3dVersion\\s*=\\s*(0x[0-9a-f]+|\\d+)", "i").exec(v_31);
      v_48 = new RegExp("rendererVersion\\s*=\\s*(0x[0-9a-f]+|\\d+)", "i").exec(v_31);
      v_49 = new RegExp("shadowPlayFlags\\s*=\\s*(0x[0-9a-f]+|\\d+)", "i").exec(v_31);
      v_50 = new RegExp("\\bProfilename\\s*=\\s?(.*)$", "i").exec(v_31);
      if (v_47) {
        v_40.d3dVersion = Number(v_47[1]);
      }
      if (v_48) {
        v_40.rendererVersion = Number(v_48[1]);
      }
      if (v_49) {
        v_40.shadowPlayFlags = Number(v_49[1]);
      }
      if (v_50) {
        v_40.profileSeen = true;
        v_40.profile = func_13(v_50[1]).slice(0, 256);
      }
      v_42 = true;
    }
    if (v_31.indexOf("CProxyOverlayClient::Open") !== -1) {
      v_40.markers |= 8;
      v_40.graphics = Math.max(v_40.graphics, 2);
      if (new RegExp("\\bMMF opened\\b", "i").test(v_31)) {
        v_40.graphics = 3;
        if (v_40.openMoment === null) {
          v_40.openMoment = v_27;
          v_40.openTid = v_30;
          v_40.openLine = v_32;
        }
      }
      v_42 = true;
    }
    if (new RegExp("COverlayApi::CreateOverlay:\\s*hr\\[(?:0|0x0+)\\]", "i").test(v_31)) {
      v_40.graphics = 3;
      v_42 = true;
    }
    if (new RegExp("CProxyOverlayClient::(?:ctor|Snapshot)|ShimCreateResource", "").test(v_31)) {
      v_42 = true;
    }
    v_51 = new RegExp("IsWin8pt1OrGreater\\((\\d)\\)", "").exec(v_31);
    if (v_51) {
      v_40.win81 = Number(v_51[1]);
      v_42 = true;
    }
    if (v_31.indexOf("Not a game") !== -1) {
      v_40.nagTotal += 1;
      if (v_40.openMoment !== null) {
        if (v_40.nagAfterOpen.length < v_3.burstNagCount) {
          v_40.nagAfterOpen.push(v_27 - v_40.openMoment);
          v_42 = true;
        }
      } else {
        if (v_40.nagRows < v_3.maxNagRowsBeforeOpen) {
          v_40.nagRows += 1;
          v_42 = true;
        }
      }
    }
    if (v_31.indexOf("ShimDestroySession") !== -1) {
      v_40.closed = true;
      v_42 = true;
    }
    if (v_42) {
      func_21(v_40, v_32, v_24);
    }
  }
  v_52 = 0;
  v_53 = Object.keys(v_22.months);
  for (v_54 = 0; v_54 < v_53.length; v_54 += 1) {
    if (v_22.months[v_53[v_54]]) {
      v_52 += 1;
    }
  }
  v_2.files[item_10.path].dateAnchors = v_22.dateAnchors;
  v_2.files[item_10.path].datedMonthSegments = v_52;
  v_2.files[item_10.path].monthSegments = v_20.offsetMs / func("E391QU", 31, 86400000) + 1;
  v_55 = func_11("parse", v_18);
  v_2.files[item_10.path].parseMs = v_55;
  v_2.files[item_10.path].lines = v_19.length;
}
function func_8(...args_7) {
  var v_56;
  var [item_13, item_14] = args_7;
  if (item_14.pid !== item_13.pid) {
    return false;
  }
  v_56 = Math.abs(item_14.firstMoment - item_13.moment);
  if (item_13.exe) {
    return item_13.exe === func_15(item_14.name).toLowerCase() && v_56 <= v_3.protectedLinkMaxSeconds * 1000;
  }
  return v_56 <= v_3.protectedEmptyPathLinkSeconds * 1000;
}
function func_9(...args_8) {
  var [item_15, item_16] = args_8;
  if (!item_15) {
    return item_16;
  }
  if (item_15.source === item_16.source) {
    return item_16.firstLine >= item_15.firstLine ? item_16 : item_15;
  }
  if (item_15.source.isCurrent !== item_16.source.isCurrent) {
    return item_16.source.isCurrent ? item_16 : item_15;
  }
  return item_16.source.index < item_15.source.index ? item_16 : item_15;
}
v = Date.now();
v_2 = {
  status: "running",
  activePhase: "gate",
  clock: "Date.now (wall clock)",
  unit: "ms",
  clockBackwards: 0,
  phases: Object.create(null),
  files: Object.create(null),
  counts: {
    sourceBytes: 0,
    sourceFiles: 0,
    sourceLines: 0,
    parsedHeaders: 0,
    sessions: 0,
    overlaySessions: 0,
    highSessions: 0,
    mediumSessions: 0,
    protectedEntries: 0,
    nvfbcProtectedErrors: 0,
    stopDvrLines: 0,
    unparsedTimes: 0,
    monthRollovers: 0
  }
};
function func_10(arg1_2, arg2_2) {
  arg2_2 = Date.now() - arg1_2;
  if (arg2_2 < 0) {
    v_2.clockBackwards += 1;
    return 0;
  }
  return arg2_2;
}
function func_11(arg1_3, arg2_3, arg3_2, arg4, arg5) {
  arg5 = func_10(arg2_3);
  v_2.phases[arg1_3] = (v_2.phases[arg1_3] || 0) + arg5;
  return arg5;
}
v_3 = Object.freeze({
  testMode: false,
  testSources: Object.freeze({
    capturePaths: Object.freeze(["C:/Users/tobia/OneDrive/Dokumente/Analyse/Analyse DUMPS/Maurice/Test/CaptureCore.log", "C:/Users/tobia/OneDrive/Dokumente/Analyse/Analyse DUMPS/Maurice/Test/CaptureCore.old"])
  }),
  requireGeistDll: false,
  geistDllPath: "C:/Geist.dll",
  capturePaths: Object.freeze(["C:/ProgramData/NVIDIA Corporation/ShadowPlay/CaptureCore.log", "C:/ProgramData/NVIDIA Corporation/ShadowPlay/CaptureCore.old"]),
  maxSourceBytes: 33554432,
  requiredD3dVersion: 182,
  burstNagCount: 3,
  burstWindowMs: 100,
  maxOpenDelayMs: 1000,
  gameProximitySeconds: 600,
  protectedContextSeconds: 5,
  protectedStopSeconds: 30,
  protectedAloneSeverity: "",
  protectedLinkMaxSeconds: 86400,
  protectedEmptyPathLinkSeconds: 3600,
  maxFlaggedNames: 64,
  maxPidsPerName: 24,
  maxRawLinesPerEntry: 40,
  maxNagRowsBeforeOpen: 2,
  maxBurstSamplesPerName: 512,
  maxProtectedEntries: 32,
  maxCandidateNames: 96,
  maxOutputBytes: 450000,
  gameProcessPattern: new RegExp("^(?:FiveM|FiveM_.*GTAProcess|GTA5|GTA5_Enhanced|PlayGTAV|GTAVLauncher|RDR2|ragemp_v|altv)$", "i"),
  suspiciousNamePattern: new RegExp("overlay|hijack|inject|cheat|aimbot|external|method\\d|\\.old-\\d+", "i"),
  devPathPattern: new RegExp("\\\\(?:source|repos)\\\\|\\\\(?:x64|x86|Win32|ARM64)\\\\(?:Release|Debug)\\\\|\\\\(?:build|out|cmake-build-[^\\\\]+)\\\\", "i"),
  metadataTags: Object.freeze({
    ["tag.nvidia_cheat_overlay_HIGH"]: true,
    ["tag.nvidia_cheat_overlay_MEDIUM"]: true,
    ["tag.nvidia_cheat_overlay_protected"]: true
  })
});
v_4 = "nvidia-cheat-overlay-20261021-04";
v_5 = {
  capture: Object.create(null),
  execution: Object.create(null)
};
v_6 = Object.create(null);
v_7 = Object.create(null);
function func_12(arg1_4, arg2_4, arg3_3, arg4_2, arg5_2, arg6) {
  arg6 = v_5[arg1_4] || v_5.capture;
  arg6[func_13(arg2_4 || "Unknown")] = func_13(arg3_3 || "Unknown error");
}
function func_13(arg1_5, arg2_5, arg3_4) {
  return String(arg1_5 === null || arg1_5 === undefined ? "" : arg1_5).replace(new RegExp("[\\r\\n\\x00]+", "g"), " ").trim();
}
function func_14(arg1_6, arg2_6) {
  arg2_6 = func_13(arg1_6).split(new RegExp("[\\\\/]", ""));
  return arg2_6[arg2_6.length - 1] || "";
}
function func_15(arg1_7, arg2_7) {
  arg2_7 = func_13(arg1_7);
  if (!arg2_7) {
    return "unknown.exe";
  }
  return new RegExp("\\.(?:exe|dll)$", "i").test(arg2_7) ? arg2_7 : arg2_7 + ".exe";
}
function func_16(arg1_8, arg2_8, arg3_5, arg4_3, arg5_3, arg6_2) {
  if (!new RegExp("[^\\x00-\\x7f]", "").test(arg1_8)) {
    return arg1_8.length;
  }
  arg4_3 = 0;
  for (arg5_3 = 0; arg5_3 < arg1_8.length; arg5_3 += 1) {
    arg6_2 = arg1_8.charCodeAt(arg5_3);
    if (arg6_2 < 128) {
      arg4_3 += 1;
    } else {
      if (arg6_2 < 2048) {
        arg4_3 += 2;
      } else {
        arg6_2 >= 55296 && arg6_2 <= 56319 && arg5_3 + 1 < arg1_8.length ? (arg4_3 += 4, arg5_3 += 1) : arg4_3 += 3;
      }
    }
  }
  return arg4_3;
}
function func_17(arg1_9, arg2_9) {
  if (!v_3.requireGeistDll) {
    return true;
  }
  try {
    return Number(fileSize(v_3.geistDllPath)) > 0;
  } catch (err_2) {
    func_12("execution", "Geist.dll gate", "fileSize failed");
    return false;
  }
}
function func_18(arg1_10, arg2_10, arg3_6, arg4_4, arg5_4, arg6_3, arg7) {
  arg4_4 = {};
  v_2.files[arg1_10] = arg4_4;
  arg5_4 = Date.now();
  arg6_3 = 0;
  try {
    arg6_3 = Number(fileSize(arg1_10)) || 0;
  } catch (err_3) {
    arg4_4.status = "fileSize failed";
    return null;
  }
  arg4_4.bytes = arg6_3;
  if (arg6_3 <= 0) {
    arg4_4.status = "empty or unavailable";
    return null;
  }
  if (arg6_3 > v_3.maxSourceBytes) {
    arg4_4.status = "exceeds maxSourceBytes";
    func_12("capture", arg1_10, "CaptureCore log exceeds maxSourceBytes");
    return null;
  }
  try {
    arg7 = String(readFile(arg1_10, "utf-8") || "");
    arg4_4.status = "read";
    arg4_4.readMs = func_10(arg5_4);
    v_2.counts.sourceBytes += arg6_3;
    v_2.counts.sourceFiles += 1;
    return {
      path: arg1_10,
      text: arg7
    };
  } catch (err_4) {
    arg4_4.status = "readFile failed";
    func_12("capture", arg1_10, "readFile failed");
    return null;
  }
}
v_8 = new RegExp("^(\\d{1,2}):(\\d{2}):(\\d{2}):(\\d{2})[:.](\\d{3})$", "");
function func_19(arg1_11, arg2_11, arg3_7, arg4_5) {
  arg3_7 = v_8.exec(arg2_11);
  if (!arg3_7) {
    return null;
  }
  arg4_5 = Number(arg3_7[1]);
  if (arg4_5 < 1 || arg4_5 > 31 || Number(arg3_7[2]) > 23 || Number(arg3_7[3]) > 59 || Number(arg3_7[4]) > 59) {
    return null;
  }
  if (arg1_11.previousDay && arg1_11.previousDay - arg4_5 > 15) {
    arg1_11.offsetMs += func("E391QU", 31, 86400000);
    v_2.counts.monthRollovers += 1;
  }
  arg1_11.previousDay = arg4_5;
  return arg1_11.offsetMs + ((arg4_5 * 24 + Number(arg3_7[2])) * 3600 + Number(arg3_7[3]) * 60 + Number(arg3_7[4])) * 1000 + Number(arg3_7[5]);
}
v_9 = new RegExp("(\\d{4})-(\\d{2})-(\\d{2}) \\d{2}:\\d{2}:\\d{2}\\.\\d{3}\\|NVFBC\\|", "");
function func_20(arg1_12, arg2_12, arg3_8, arg4_6, arg5_5, arg6_4, arg7_2, arg8) {
  arg4_6 = v_8.exec(arg1_12 || "");
  if (!arg4_6) {
    return func_13(arg1_12);
  }
  arg5_5 = arg4_6[2] + ":" + arg4_6[3] + ":" + arg4_6[4] + "." + arg4_6[5];
  arg6_4 = arg2_12 && arg2_12.months ? arg2_12.months[String(arg3_8)] : null;
  if (arg6_4) {
    arg7_2 = Number(arg4_6[1]);
    arg8 = new Date(Date.UTC(arg6_4[0], arg6_4[1] - 1, arg7_2));
    if (arg8.getUTCDate() === arg7_2) {
      return ("0" + arg7_2).slice(-2) + "." + ("0" + arg6_4[1]).slice(-2) + "." + arg6_4[0] + " " + arg5_5;
    }
  }
  return "Tag " + ("0" + arg4_6[1]).slice(-2) + ".??.???? " + arg5_5;
}
v_10 = new RegExp("^\\[([^\\]]+)\\]\\[([^\\]]*)\\]\\[([^:\\]]+):\\s*(\\d+):\\s*(\\d+)\\]\\s?(.*)$", "");
v_11 = new RegExp("CAppSettings::ComputeAppSettings|CShadowPlayProxyShim::ShimCreateSession|CreateSession_V2|CProxyOverlayClient::|Not a game|COverlayApi::CreateOverlay|CCursorCompose::CCursorCompose|ShimDestroySession|ShimCreateResource", "");
v_12 = new RegExp("Protected Content is running by PID:\\s*(\\d+)\\s+App:\\s*(.*)$", "i");
function func_21(arg1_13, arg2_13, arg3_9, arg4_7, arg5_6) {
  if (arg1_13.rows.length >= v_3.maxRawLinesPerEntry) {
    arg1_13.rowsOmitted = (arg1_13.rowsOmitted || 0) + 1;
    return;
  }
  arg1_13.rows.push([arg2_13, arg3_9.slice(0, 1024)]);
}
function func_22(arg1_14, arg2_14, arg3_10, arg4_8, arg5_7, arg6_5, arg7_3, arg8_2, arg9) {
  arg4_8 = v_3.burstNagCount - 1;
  arg5_7 = arg1_14.nagAfterOpen.length > arg4_8 ? arg1_14.nagAfterOpen[arg4_8] : null;
  arg6_5 = arg1_14.openMoment !== null && arg1_14.computeMoment !== null ? arg1_14.openMoment - arg1_14.computeMoment : null;
  arg7_3 = {
    stage15: arg1_14.markers === 15,
    graphics3: arg1_14.graphics === 3,
    unknownApp: arg1_14.uiIndex === -1,
    notAGame: arg1_14.isGame === 0 && arg1_14.nagTotal > 0,
    emptyProfile: arg1_14.profileSeen && arg1_14.profile === "",
    d3d11: arg1_14.d3dVersion === v_3.requiredD3dVersion,
    sameThread: arg1_14.openTid !== null && arg1_14.computeTid !== null && arg1_14.openTid === arg1_14.computeTid,
    fastOpen: arg6_5 !== null && arg6_5 >= 0 && arg6_5 <= v_3.maxOpenDelayMs,
    burst: arg5_7 !== null && arg5_7 >= 0 && arg5_7 <= v_3.burstWindowMs,
    protectedContent: false
  };
  arg8_2 = arg7_3.stage15 && arg7_3.graphics3;
  arg9 = arg8_2 && arg7_3.unknownApp && arg7_3.notAGame && arg7_3.emptyProfile && arg7_3.d3d11 && arg7_3.sameThread && arg7_3.fastOpen;
  arg1_14.criteria = arg7_3;
  arg1_14.burstMs = arg5_7;
  arg1_14.openDelayMs = arg6_5;
  arg1_14.overlay = arg8_2;
  arg1_14.ruleB = arg9;
  arg1_14.severity = arg9 ? "MEDIUM" : "";
  if (arg8_2) {
    v_2.counts.overlaySessions += 1;
  }
}
function func_23(arg1_15, arg2_15, arg3_11, arg4_9, arg5_8, arg6_6, arg7_4) {
  for (arg2_15 = 0; arg2_15 < arg1_15.protectedEntries.length; arg2_15 += 1) {
    arg3_11 = arg1_15.protectedEntries[arg2_15];
    for (arg4_9 = 0; arg4_9 < arg1_15.sessions.length; arg4_9 += 1) {
      arg5_8 = arg1_15.sessions[arg4_9];
      if (!func_8(arg3_11, arg5_8)) {
        continue;
      }
      if (arg5_8.overlay && !arg5_8.protectedEntry) {
        arg5_8.protectedEntry = arg3_11;
        arg5_8.criteria.protectedContent = true;
      }
      if (arg5_8.ruleB) {
        arg5_8.severity = "HIGH";
      }
      arg6_6 = arg3_11.linked;
      arg7_4 = arg6_6 && Math.abs(arg5_8.firstMoment - arg3_11.moment) < Math.abs(arg6_6.firstMoment - arg3_11.moment);
      if (!arg6_6 || arg5_8.ruleB && !arg6_6.ruleB || arg5_8.ruleB === arg6_6.ruleB && arg7_4) {
        arg3_11.linked = arg5_8;
      }
    }
  }
}
function func_24(arg1_16, arg2_16, arg3_12, arg4_10, arg5_9, arg6_7, arg7_5, arg8_3) {
  arg4_10 = arg1_16.source.gameMoments;
  arg5_9 = arg1_16.openMoment !== null ? arg1_16.openMoment : arg1_16.firstMoment;
  arg6_7 = null;
  for (arg7_5 = 0; arg7_5 < arg4_10.length; arg7_5 += 1) {
    if (arg4_10[arg7_5].name === arg1_16.name && arg4_10[arg7_5].pid === arg1_16.pid) {
      continue;
    }
    arg8_3 = Math.abs(arg4_10[arg7_5].moment - arg5_9);
    if (arg6_7 === null || arg8_3 < arg6_7.delta) {
      arg6_7 = {
        delta: arg8_3,
        name: arg4_10[arg7_5].name
      };
    }
  }
  if (!arg6_7 || arg6_7.delta > v_3.gameProximitySeconds * 1000) {
    return null;
  }
  return {
    seconds: Math.round(arg6_7.delta / 100) / 10,
    game: func_15(arg6_7.name)
  };
}
function func_25(arg1_17, arg2_17, arg3_13, arg4_11, arg5_10, arg6_8, arg7_6, arg8_4) {
  arg5_10 = arg3_13 === undefined ? v_3.burstWindowMs : arg3_13;
  arg6_8 = arg1_17.slice().sort(function (arg1_18, arg2_18) {
    return arg1_18 - arg2_18;
  });
  arg7_6 = {
    samples: arg6_8.length
  };
  if (arg2_17) {
    arg7_6.missing = arg2_17;
  }
  if (!arg6_8.length) {
    return arg7_6;
  }
  arg7_6.min = arg6_8[0];
  arg7_6.median = arg6_8.length % 2 ? arg6_8[(arg6_8.length - 1) / 2] : (arg6_8[arg6_8.length / 2 - 1] + arg6_8[arg6_8.length / 2]) / 2;
  arg7_6.max = arg6_8[arg6_8.length - 1];
  arg7_6.withinWindow = 0;
  for (arg8_4 = 0; arg8_4 < arg6_8.length; arg8_4 += 1) {
    if (arg6_8[arg8_4] >= 0 && arg6_8[arg8_4] <= arg5_10) {
      arg7_6.withinWindow += 1;
    }
  }
  return arg7_6;
}
function func_26(arg1_19, arg2_19, arg3_14, arg4_12, arg5_11) {
  arg3_14 = Object.keys(arg1_19).sort(function (arg1_20, arg2_20) {
    return arg1_19[arg2_20] - arg1_19[arg1_20] || (arg1_20 < arg2_20 ? -1 : 1);
  });
  arg4_12 = Object.create(null);
  for (arg5_11 = 0; arg5_11 < arg3_14.length && arg5_11 < arg2_19; arg5_11 += 1) {
    arg4_12[arg3_14[arg5_11]] = arg1_19[arg3_14[arg5_11]];
  }
  if (arg3_14.length > arg2_19) {
    arg4_12["(weitere)"] = arg3_14.length - arg2_19;
  }
  return arg4_12;
}
function func_27(arg1_21, arg2_21, arg3_15) {
  arg2_21 = Object.create(null);
  for (arg3_15 = 0; arg3_15 < arg1_21.length; arg3_15 += 1) {
    arg2_21[String(arg1_21[arg3_15][0])] = arg1_21[arg3_15][1];
  }
  return arg2_21;
}
function func_28(arg1_22, arg2_22, arg3_16, arg4_13, arg5_12) {
  arg4_13 = func_24(arg1_22);
  arg5_12 = {
    Source: arg1_22.source.path,
    Pid: arg1_22.pid,
    firstSeen: func_20(arg1_22.firstRaw, arg1_22.source, arg1_22.firstSegment),
    lastSeen: func_20(arg1_22.lastRaw, arg1_22.source, arg1_22.lastSegment),
    Stage: "Stage " + arg1_22.markers + "/15 (Grafik " + arg1_22.graphics + "/3)",
    Criteria: arg1_22.criteria,
    Evidence: {
      uiIndex: arg1_22.uiIndex === null ? undefined : arg1_22.uiIndex,
      isGame: arg1_22.isGame === null ? undefined : arg1_22.isGame,
      isAppBlackListed: arg1_22.isBlacklisted === null ? undefined : arg1_22.isBlacklisted,
      isEnableHook: arg1_22.isEnableHook === null ? undefined : arg1_22.isEnableHook,
      profileName: arg1_22.profileSeen ? arg1_22.profile || "(leer)" : "(nicht geloggt)",
      d3dVersion: func_2(arg1_22.d3dVersion),
      rendererVersion: func_2(arg1_22.rendererVersion),
      shadowPlayFlags: func_2(arg1_22.shadowPlayFlags),
      openDelayMs: arg1_22.openDelayMs === null ? undefined : arg1_22.openDelayMs,
      maxOpenDelayMs: v_3.maxOpenDelayMs,
      computeThread: arg1_22.computeTid === null ? undefined : arg1_22.computeTid,
      openThread: arg1_22.openTid === null ? undefined : arg1_22.openTid,
      notAGameTotal: arg1_22.nagTotal,
      notAGameAfterOpenMs: arg1_22.nagAfterOpen.slice(),
      burstMs: arg1_22.burstMs === null ? "(weniger als " + v_3.burstNagCount + " nach Open)" : arg1_22.burstMs,
      burstWindowMs: v_3.burstWindowMs,
      noManifest: arg1_22.win81 === null ? "(nicht geloggt)" : arg1_22.win81 === 0,
      nearGame: arg4_13 ? arg4_13.game + " ±" + arg4_13.seconds + "s" : "nein (±" + v_3.gameProximitySeconds + "s)",
      suspiciousName: v_3.suspiciousNamePattern.test(arg1_22.name),
      sessionClosed: arg1_22.closed
    },
    ["raw lines"]: func_27(arg1_22.rows)
  };
  if (arg1_22.protectedEntry) {
    arg5_12["Protected Content"] = {
      pid: arg1_22.protectedEntry.pid,
      path: arg1_22.protectedEntry.path || "(leer)",
      seen: func_20(arg1_22.protectedEntry.rawTime, arg1_22.source, arg1_22.protectedEntry.segment),
      line: arg1_22.protectedEntry.line
    };
  }
  if (arg1_22.rowsOmitted) {
    arg5_12["Ausgelassene Zeilen (Echo-Loglimit)"] = arg1_22.rowsOmitted;
  }
  return arg5_12;
}
function func_29(arg1_23, arg2_23, arg3_17, arg4_14, arg5_13, arg6_9, arg7_7, arg8_5, arg9_2, arg10, arg11, arg12, arg13, arg14, arg15, arg16, arg17, arg18, arg19, arg20, arg21, arg22, arg23, arg24, arg25, arg26, arg27, arg28, arg29, arg30, arg31, arg32, arg33, arg34, arg35, arg36, arg37, arg38, arg39, arg40, arg41, fGuAcn, arg43, arg44, arg45, arg46, arg47, arg48, arg49, arg50, arg51) {
  arg2_23 = {
    Flagged: Object.create(null),
    ProtectedContent: Object.create(null),
    Candidates: Object.create(null)
  };
  arg3_17 = Object.create(null);
  for (arg4_14 = 0; arg4_14 < arg1_23.sources.length; arg4_14 += 1) {
    arg5_13 = arg1_23.sources[arg4_14];
    for (arg6_9 = 0; arg6_9 < arg5_13.sessions.length; arg6_9 += 1) {
      func_22(arg5_13.sessions[arg6_9]);
    }
    func_23(arg5_13);
  }
  for (arg7_7 = 0; arg7_7 < arg1_23.sources.length; arg7_7 += 1) {
    arg8_5 = arg1_23.sources[arg7_7];
    for (arg9_2 = 0; arg9_2 < arg8_5.sessions.length; arg9_2 += 1) {
      arg10 = arg8_5.sessions[arg9_2];
      if (arg10.severity === "HIGH") {
        v_2.counts.highSessions += 1;
      }
      if (arg10.severity === "MEDIUM") {
        v_2.counts.mediumSessions += 1;
      }
      arg11 = arg10.name.toLowerCase();
      arg12 = arg3_17[arg11];
      if (!arg12) {
        arg12 = arg3_17[arg11] = {
          name: func_15(arg10.name),
          total: 0,
          overlay: 0,
          high: 0,
          medium: 0,
          pass: {
            unknownApp: 0,
            notAGame: 0,
            emptyProfile: 0,
            d3d11: 0,
            sameThread: 0,
            fastOpen: 0,
            burst: 0,
            protectedContent: 0
          },
          pids: Object.create(null),
          latestHigh: null,
          latestMedium: null,
          latestOverlay: null,
          burstOverlay: [],
          burstFlagged: [],
          openDelays: [],
          burstMissing: 0,
          threads: {
            same: 0,
            different: 0,
            unknown: 0
          },
          d3d: Object.create(null),
          profiles: Object.create(null),
          manifest: {
            yes: 0,
            no: 0,
            unknown: 0
          },
          nearGame: 0
        };
      }
      arg12.total += 1;
      if (arg10.overlay) {
        arg12.overlay += 1;
        arg13 = Object.keys(arg12.pass);
        for (arg14 = 0; arg14 < arg13.length; arg14 += 1) {
          if (arg10.criteria[arg13[arg14]]) {
            arg12.pass[arg13[arg14]] += 1;
          }
        }
        arg12.latestOverlay = func_9(arg12.latestOverlay, arg10);
        if (arg10.openDelayMs !== null && arg12.openDelays.length < v_3.maxBurstSamplesPerName) {
          arg12.openDelays.push(arg10.openDelayMs);
        }
        if (arg10.burstMs === null) {
          arg12.burstMissing += 1;
        } else {
          if (arg12.burstOverlay.length < v_3.maxBurstSamplesPerName) {
            arg12.burstOverlay.push(arg10.burstMs);
          }
        }
        arg10.openTid === null || arg10.computeTid === null ? arg12.threads.unknown += 1 : arg10.openTid === arg10.computeTid ? arg12.threads.same += 1 : arg12.threads.different += 1;
        arg15 = func_2(arg10.d3dVersion) || "(nicht geloggt)";
        arg12.d3d[arg15] = (arg12.d3d[arg15] || 0) + 1;
        arg16 = arg10.profileSeen ? arg10.profile || "(leer)" : "(nicht geloggt)";
        arg12.profiles[arg16] = (arg12.profiles[arg16] || 0) + 1;
        arg10.win81 === null ? arg12.manifest.unknown += 1 : arg10.win81 === 0 ? arg12.manifest.no += 1 : arg12.manifest.yes += 1;
        if (func_24(arg10)) {
          arg12.nearGame += 1;
        }
      }
      if (arg10.severity && arg10.burstMs !== null && arg12.burstFlagged.length < v_3.maxBurstSamplesPerName) {
        arg12.burstFlagged.push(arg10.burstMs);
      }
      if (arg10.severity === "HIGH") {
        arg12.high += 1;
        arg12.latestHigh = func_9(arg12.latestHigh, arg10);
      }
      if (arg10.severity === "MEDIUM") {
        arg12.medium += 1;
        arg12.latestMedium = func_9(arg12.latestMedium, arg10);
      }
      if (arg10.severity) {
        arg12.pids[String(arg10.pid)] = true;
      }
    }
  }
  arg17 = Object.keys(arg3_17).sort(function (arg1_24, arg2_24) {
    var v_57 = arg3_17[arg1_24],
      v_58;
    v_58 = arg3_17[arg2_24];
    return v_58.high - v_57.high || v_58.medium - v_57.medium || (arg1_24 < arg2_24 ? -1 : 1);
  });
  arg18 = 0;
  arg19 = 0;
  for (arg20 = 0; arg20 < arg17.length; arg20 += 1) {
    arg21 = arg3_17[arg17[arg20]];
    if (arg21.overlay && arg19 < v_3.maxCandidateNames) {
      arg19 += 1;
      arg2_23.Candidates[arg21.name] = {
        sessions: arg21.total,
        overlaySessions: arg21.overlay,
        high: arg21.high,
        medium: arg21.medium,
        passOfOverlaySessions: arg21.pass,
        burstMs: func_25(arg21.burstOverlay, arg21.burstMissing),
        openDelayMs: func_25(arg21.openDelays, 0, v_3.maxOpenDelayMs),
        openThread: arg21.threads,
        d3dVersions: arg21.d3d,
        profiles: func_26(arg21.profiles, 8),
        noManifest: arg21.manifest,
        nearGameSessions: arg21.nearGame,
        latestOverlay: arg21.latestOverlay ? "PID " + arg21.latestOverlay.pid + " " + func_20(arg21.latestOverlay.firstRaw, arg21.latestOverlay.source, arg21.latestOverlay.firstSegment) : undefined
      };
    } else {
      if (arg21.overlay) {
        arg1_23.candidatesOmitted = (arg1_23.candidatesOmitted || 0) + 1;
      }
    }
    arg22 = arg21.latestHigh || arg21.latestMedium;
    if (!arg22) {
      continue;
    }
    if (arg18 >= v_3.maxFlaggedNames) {
      arg1_23.flaggedOmitted = (arg1_23.flaggedOmitted || 0) + 1;
      continue;
    }
    arg18 += 1;
    arg23 = Object.keys(arg21.pids).map(Number).sort(function (arg1_25, arg2_25) {
      return arg1_25 - arg2_25;
    });
    arg24 = {
      Severity: arg21.high ? "HIGH" : "MEDIUM",
      Rule: arg21.high ? "A+B: Overlay-Session + Protected Content (gleiche PID)" : "B: Overlay-Session ohne Protected Content",
      Sessions: {
        total: arg21.total,
        overlay: arg21.overlay,
        high: arg21.high,
        medium: arg21.medium
      },
      Pids: arg23.slice(0, v_3.maxPidsPerName),
      BurstMsFlaggedSessions: func_25(arg21.burstFlagged, 0),
      Latest: func_28(arg22)
    };
    if (arg23.length > v_3.maxPidsPerName) {
      arg24.PidsOmitted = arg23.length - v_3.maxPidsPerName;
    }
    arg2_23.Flagged[arg21.name] = arg24;
  }
  arg25 = 0;
  for (arg26 = 0; arg26 < arg1_23.sources.length; arg26 += 1) {
    arg27 = arg1_23.sources[arg26];
    for (arg28 = 0; arg28 < arg27.protectedEntries.length; arg28 += 1) {
      arg29 = arg27.protectedEntries[arg28];
      if (arg25 >= v_3.maxProtectedEntries) {
        arg1_23.protectedOmitted = (arg1_23.protectedOmitted || 0) + 1;
        continue;
      }
      arg30 = arg29.linked;
      arg31 = !!arg30 && arg30.ruleB;
      arg32 = !!arg29.path && v_3.devPathPattern.test(arg29.path.replace(new RegExp("\\/", "g"), "\\"));
      arg33 = arg29.path ? func_14(arg29.path) : arg30 ? func_15(arg30.name) : "unknown.exe";
      arg34 = [];
      arg35 = v_3.protectedContextSeconds * 1000;
      arg36 = v_3.protectedStopSeconds * 1000;
      arg37 = 0;
      for (arg38 = 0; arg38 < arg27.nvfbcErrors.length; arg38 += 1) {
        arg39 = arg27.nvfbcErrors[arg38];
        if (Math.abs(arg39.moment - arg29.moment) > arg35) {
          continue;
        }
        arg37 += 1;
        if (arg34.length < 5) {
          arg34.push([arg39.line, arg39.text]);
        }
      }
      arg34.push([arg29.line, arg29.text]);
      arg40 = false;
      for (arg41 = 0; arg41 < arg27.stopDvr.length; arg41 += 1) {
        fGuAcn = arg27.stopDvr[arg41];
        if (fGuAcn.moment >= arg29.moment - arg35 && fGuAcn.moment - arg29.moment <= arg36) {
          arg40 = true;
          arg34.push([fGuAcn.line, fGuAcn.text]);
          break;
        }
      }
      arg43 = arg31 ? "HIGH" : v_3.protectedAloneSeverity;
      arg44 = arg31 ? "A+B: Protected Content + Overlay-Session (gleiche PID)" : "A: Protected Content ohne Overlay-Session (Hinweis)";
      arg45 = {
        Severity: arg43 || "INFO",
        Rule: arg44,
        pid: arg29.pid,
        ["melder Pid"]: arg29.emitterPid,
        path: arg29.path || "(leer)",
        devPath: arg32,
        seen: func_20(arg29.rawTime, arg27, arg29.segment),
        nvfbcProtectedErrors: arg37,
        stopDvrCaptureObserved: arg40,
        Source: arg27.path,
        ["raw lines"]: func_27(arg34)
      };
      arg30 ? arg45.linkedSession = {
        name: func_15(arg30.name),
        pid: arg30.pid,
        firstSeen: func_20(arg30.firstRaw, arg27, arg30.firstSegment),
        stage: "Stage " + arg30.markers + "/15 (Grafik " + arg30.graphics + "/3)",
        ruleB: arg30.severity || "nein"
      } : arg45.linkedSession = arg29.exe ? "keine Session mit dieser PID und diesem Namen im selben Log" : "keine Session mit dieser PID innerhalb " + v_3.protectedEmptyPathLinkSeconds + " s im selben Log";
      arg46 = "PID " + arg29.pid + " | " + arg33;
      if (arg2_23.ProtectedContent[arg46]) {
        arg46 += " | Zeile " + arg29.line;
      }
      arg2_23.ProtectedContent[arg46] = arg45;
      arg1_23.protectedResults.push({
        severity: arg43,
        devPath: arg32,
        linkedRuleB: arg31,
        name: arg33,
        pid: arg29.pid,
        path: arg29.path
      });
      arg25 += 1;
    }
  }
  arg47 = func_16(JSON.stringify(arg2_23));
  arg48 = Object.keys(arg2_23.Flagged);
  arg49 = 0;
  for (arg50 = arg48.length - 1; arg50 >= 0 && arg47 > v_3.maxOutputBytes; arg50 -= 1) {
    arg51 = arg2_23.Flagged[arg48[arg50]].Latest;
    if (!arg51["raw lines"]) {
      continue;
    }
    arg47 -= func_16(JSON.stringify(arg51["raw lines"]));
    delete arg51["raw lines"];
    arg51["raw lines entfernt (Ausgabelimit)"] = true;
    arg49 += 1;
  }
  v_2.counts.rawLineBlocksDropped = arg49;
  v_2.counts.constructedOutputBytes = arg47;
  v_2.counts.flaggedNames = Object.keys(arg2_23.Flagged).length;
  v_2.counts.candidateNames = Object.keys(arg2_23.Candidates).length;
  v_2.counts.flaggedOmitted = arg1_23.flaggedOmitted || 0;
  v_2.counts.candidatesOmitted = arg1_23.candidatesOmitted || 0;
  v_2.counts.protectedOmitted = arg1_23.protectedOmitted || 0;
  arg1_23.output = arg2_23;
  return arg2_23;
}
function func_30(arg1_26, arg2_26, arg3_18, arg4_15, arg5_14, arg6_10, arg7_8, arg8_6, arg9_3, arg10_2, arg11_2, arg12_2, arg13_2) {
  arg2_26 = arg1_26.output;
  arg3_18 = [];
  arg4_15 = [];
  arg5_14 = Object.keys(arg2_26.Flagged);
  for (arg6_10 = 0; arg6_10 < arg5_14.length; arg6_10 += 1) {
    arg7_8 = arg2_26.Flagged[arg5_14[arg6_10]];
    arg8_6 = arg7_8.Latest["Protected Content"];
    arg9_3 = arg5_14[arg6_10] + " PID=" + arg7_8.Latest.Pid + " (" + arg7_8.Rule + ", " + arg7_8.Sessions.high + " HIGH/" + arg7_8.Sessions.medium + " MEDIUM Sessions, openDelay=" + arg7_8.Latest.Evidence.openDelayMs + "ms, burst=" + arg7_8.Latest.Evidence.burstMs + "ms" + (arg8_6 ? ", Protected=" + arg8_6.path : "") + ")";
    (arg7_8.Severity === "HIGH" ? arg3_18 : arg4_15).push(arg9_3);
  }
  arg10_2 = [];
  for (arg11_2 = 0; arg11_2 < arg1_26.protectedResults.length; arg11_2 += 1) {
    arg12_2 = arg1_26.protectedResults[arg11_2];
    arg13_2 = arg12_2.name + " PID=" + arg12_2.pid + " Path=" + (arg12_2.path || "(leer)");
    arg10_2.push(arg13_2);
    if (arg12_2.linkedRuleB) {
      continue;
    }
    if (arg12_2.severity === "HIGH") {
      arg3_18.push("Protected Content: " + arg13_2);
    } else {
      if (arg12_2.severity === "MEDIUM") {
        arg4_15.push("Protected Content: " + arg13_2);
      }
    }
  }
  if (arg3_18.length) {
    func_3("tag.nvidia_cheat_overlay_HIGH", "Who: " + arg3_18.join(" | "));
  }
  if (arg4_15.length) {
    func_3("tag.nvidia_cheat_overlay_MEDIUM", "Who: " + arg4_15.join(" | "));
  }
  if (arg10_2.length) {
    func_3("tag.nvidia_cheat_overlay_protected", arg10_2.join(" | "));
  }
}
function func_31(arg1_27, arg2_27, arg3_19, arg4_16, arg5_15, arg6_11, arg7_9) {
  if (arg1_27 === undefined || arg1_27 === null || arg2_27 > 20) {
    return undefined;
  }
  if (typeof arg1_27 === "string") {
    return arg1_27.length ? arg1_27 : undefined;
  }
  if (typeof arg1_27 === "number") {
    return isFinite(arg1_27) ? arg1_27 : undefined;
  }
  if (typeof arg1_27 === "boolean") {
    return arg1_27;
  }
  if (typeof arg1_27 !== "object") {
    return undefined;
  }
  arg3_19 = Array.isArray(arg1_27);
  arg4_16 = arg3_19 ? [] : Object.create(null);
  arg5_15 = Object.keys(arg1_27);
  for (arg6_11 = 0; arg6_11 < arg5_15.length; arg6_11 += 1) {
    arg7_9 = func_31(arg1_27[arg5_15[arg6_11]], arg2_27 + 1);
    if (arg7_9 === undefined) {
      continue;
    }
    arg3_19 ? arg4_16.push(arg7_9) : arg4_16[arg5_15[arg6_11]] = arg7_9;
  }
  return arg3_19 ? arg4_16 : Object.keys(arg4_16).length ? arg4_16 : undefined;
}
function func_32(arg1_28, arg2_28, arg3_20) {
  try {
    arg3_20 = func_31(arg2_28, 0);
    if (arg3_20 === undefined) {
      arg3_20 = {
        info: "keine Daten"
      };
    }
    if (arg1_28 === "NVIDIA CHEAT OVERLAY") {
      v_2.counts.outputBytes = func_16(JSON.stringify(arg3_20));
    }
    log(arg1_28, arg3_20);
    return true;
  } catch (err_5) {
    func_12("capture", "output:" + arg1_28, "log failed");
    return false;
  }
}
function func_33(arg1_29, arg2_29, arg3_21, arg4_17, arg5_16, arg6_12, arg7_10, arg8_7, arg9_4, arg10_3) {
  arg1_29 = Date.now();
  if (typeof platform !== "undefined" && String(platform).toLowerCase() !== "windows") {
    v_2.status = "skipped: non-Windows";
    func_11("gate", arg1_29);
    return;
  }
  arg2_29 = func_17();
  func_11("gate", arg1_29);
  if (!arg2_29) {
    v_2.status = "skipped: Geist.dll gate";
    return;
  }
  v_2.activePhase = "sourceRead";
  arg3_21 = Date.now();
  arg4_17 = func_4();
  func_11("sourceRead", arg3_21);
  if (!arg4_17.length) {
    v_2.status = "no readable CaptureCore logs";
    v_2.activePhase = "finished";
    return;
  }
  v_2.activePhase = "parse";
  arg5_16 = {
    sources: [],
    protectedResults: []
  };
  for (arg6_12 = 0; arg6_12 < arg4_17.length; arg6_12 += 1) {
    func_7(arg4_17[arg6_12], arg6_12, arg5_16);
    arg4_17[arg6_12].text = "";
  }
  v_2.activePhase = "evaluate";
  arg7_10 = Date.now();
  arg8_7 = func_29(arg5_16);
  func_11("evaluateAndBuild", arg7_10);
  v_2.activePhase = "log";
  arg9_4 = Date.now();
  arg10_3 = func_32("NVIDIA CHEAT OVERLAY", arg8_7);
  func_11("log", arg9_4);
  v_2.activePhase = "metadata";
  if (arg10_3) {
    func_30(arg5_16);
  }
  v_2.status = arg10_3 ? "complete" : "output failed";
  if (arg10_3 && (Object.keys(v_5.capture).length || Object.keys(v_5.execution).length)) {
    v_2.status = "complete with errors";
  }
  v_2.activePhase = "finished";
}
try {
  func_33();
} catch (err_6) {
  v_2.status = "failed";
  func_12("execution", "unhandled", func_13(err_6 && err_6.stack || err_6).slice(0, 512));
} finally {
  v_2.revision = v_4;
  v_2.rules = {
    B_MEDIUM: "Stage 15/15 + Grafik 3/3 + m_uiIndex -1 + isGame 0 + 'Not a game' + Profil leer + d3dVersion " + func_2(v_3.requiredD3dVersion) + " + Open auf ComputeAppSettings-Thread + MMF opened <= " + v_3.maxOpenDelayMs + " ms nach ComputeAppSettings",
    AB_HIGH: "B_MEDIUM + Protected Content mit gleicher PID und gleichem Namen (ohne Pfad: gleiche PID <= " + v_3.protectedEmptyPathLinkSeconds + " s) im selben Log",
    A: "Protected Content ohne Overlay-Session: " + (v_3.protectedAloneSeverity || "nur Hinweis (tag.nvidia_cheat_overlay_protected)"),
    evidence: v_3.burstNagCount + ". 'Not a game' <= " + v_3.burstWindowMs + " ms nach 'MMF opened' (burst), noManifest, nearGame, suspiciousName, devPath"
  };
  v_2.errors = v_5;
  v_2.metadata = v_7;
  v_2.counts.errors = Object.keys(v_5.capture).length + Object.keys(v_5.execution).length;
  v_2.totalMs = func_10(v);
  v_2.timingNote = "total excludes final debug serialization/logging; 0 ms is below clock resolution";
  func_32("NVIDIA CHEAT OVERLAY DEBUG", v_2);
}