// uuid: d58674c6-eb1f-e8de-7736-c9cc89522497
// name: g_Overlay

var v, v_2, v_3, v_4, v_5, v_6, v_7, v_8, v_9, v_10, v_11, v_12, v_13, uitUrq, v_14, v_15, v_16, v_17, v_18, esvYni, v_19, v_20, v_21, v_22, v_23, v_24, v_25, v_26, v_27, v_28, v_29, v_30, v_31, v_32, v_33, v_34, v_35, v_36, v_37, v_38, v_39, v_40, v_41, v_42, v_43, v_44, v_45, v_46;
function func(...args) {
  var v_47;
  var [item, item_2, item_3] = args;
  if (!item) {
    return item_3;
  }
  try {
    v_47 = item[item_2];
    return v_47 === undefined || v_47 === null ? item_3 : v_47;
  } catch (err) {
    return item_3;
  }
}
function func_2(...args_2) {
  var [item_4] = args_2;
  return ("0" + String(item_4)).slice(-2);
}
function func_3(...args_3) {
  var v_48;
  var v_49;
  var v_50;
  var [item_5, item_6] = args_3;
  if (!item_5 || !item_5.segments) {
    return null;
  }
  v_48 = item_5.recentSegment;
  if (v_48 && item_6 >= v_48.start && item_6 < v_48.end) {
    return v_48;
  }
  for (v_49 = 0; v_49 < item_5.segments.length; v_49 += 1) {
    v_50 = item_5.segments[v_49];
    if (item_6 >= v_50.start && item_6 < v_50.end) {
      item_5.recentSegment = v_50;
      return v_50;
    }
  }
  return null;
}
function func_4(...args_4) {
  var v_51;
  var v_52;
  var v_53;
  var [item_7] = args_4;
  v_51 = item_7.split("\n");
  for (v_52 = 0; v_52 < v_51.length - 1; v_52 += 1) {
    v_53 = v_51[v_52];
    if (v_53.charCodeAt(v_53.length - 1) === 13) {
      v_51[v_52] = v_53.slice(0, -1);
    }
  }
  return v_51;
}
function func_5(...args_5) {
  var v_54;
  var [item_8] = args_5;
  if (!v_17.test(item_8)) {
    return "";
  }
  for (v_54 = 0; v_54 < v_16.length; v_54 += 1) {
    if (item_8.indexOf(v_16[v_54]) !== -1) {
      return v_16[v_54];
    }
  }
  return "";
}
function func_6(...args_6) {
  var v_55;
  var v_56;
  var v_57;
  var [item_9, item_10] = args_6;
  for (v_55 = 0; v_55 < item_10.length; v_55 += 1) {
    v_56 = item_10[v_55];
    v_57 = v_56[2];
    if (v_56[0] === "state" && v_56[1] === "notAGameCount") {
      item_9.state.notAGameCount = (item_9.state.notAGameCount || 0) + Number(v_57);
    } else {
      item_9[v_56[0]][v_56[1]] = Array.isArray(v_57) ? v_57.slice() : v_57;
    }
  }
}
function func_7(...args_7) {
  var v_58;
  var v_59;
  var [item_11, item_12, item_13, item_14] = args_7;
  v_58 = v_23.exec(item_14);
  v_59 = func_24(item_12[1], item_11.timeContext, item_13);
  return {
    source: item_11,
    line: item_13 + 1,
    pid: Number(item_12[3]),
    rawLine: JSON.stringify(item_14.slice(0, 2048)),
    thread: v_58 ? Number(v_58[1]) : 0,
    rawMoment: func_22(item_12[1]),
    calendar: v_59 ? v_59 * 1000 + Number(item_12[1].slice(-3)) : 0,
    segment: func_3(item_11.timeContext, item_13)
  };
}
function func_8(...args_8) {
  var v_60;
  var v_61;
  var v_62;
  var v_63;
  var v_64;
  var v_65;
  var [item_15, item_16, item_17] = args_8;
  v_60 = func_38(item_15);
  v_61 = (item_16 & 15) === 15 || item_17 === true;
  v_62 = (item_16 & 7) === 7 && (item_16 & 8) === 0;
  v_63 = hIfEhdq();
  v_64 = v_63.high[v_60] === true;
  v_65 = v_63.medium[v_60] === true;
  if (v_64 && v_61) {
    return {
      name: "HIGH",
      rank: 4
    };
  }
  if (v_65 && v_61) {
    return {
      name: "MEDIUM",
      rank: 3
    };
  }
  if (v_64 && v_62) {
    return {
      name: "WATCH",
      rank: 2
    };
  }
  return {
    name: "NORMAL",
    rank: 1
  };
}
function func_9(...args_9) {
  var [item_18, item_19, item_20, item_21, item_22] = args_9;
  if (!item_18 || Number(item_18.rank) < 2) {
    return;
  }
  if (!v_8[item_18.name]) {
    v_8[item_18.name] = {
      name: item_19,
      sources: item_20.join(", "),
      markers: item_21,
      graphics: item_18.graphics || 0,
      stages: item_22,
      reason: item_18.reason || "NVIDIA-Proxy-Marker innerhalb einer Quelle/PID"
    };
  }
  if (Number(item_18.rank) <= v_7) {
    return;
  }
  v_7 = Number(item_18.rank);
  String(item_18.name || "");
  item_20.join(", ");
}
function func_10(...args_10) {
  var v_66;
  var [item_23, item_24, item_25] = args_10;
  v_66 = v_27[item_23] || v_27.capture;
  v_66[func_16(item_24 || "Unknown")] = func_16(item_25 || "Unknown error");
}
function func_11(...args_11) {
  return {
    updates: 0,
    snapshots: 0,
    pairs: 0,
    firstUpdate: "",
    lastUpdate: "",
    firstMoment: null,
    lastMoment: null,
    counterSamples: 0,
    monotone: true,
    firstCounters: null,
    lastCounters: null,
    pendingSnapshot: null
  };
}
function func_12(...args_12) {
  var v_67;
  var v_68;
  var v_69;
  var v_70;
  var v_71;
  var v_72;
  var v_73;
  var v_74;
  var v_75;
  var v_76;
  var v_77;
  var v_78;
  var v_79;
  var v_80;
  var v_81;
  var [item_26, item_27, item_28, item_29, item_30, item_31, item_32] = args_12;
  v_67 = item_30[4];
  v_68 = v_22.exec(v_67);
  v_69 = v_21.exec(v_67);
  v_70 = new RegExp("NVFBC_ERROR_PROTECTED_CONTENT|HandleErrorCB:.*error\\(0x0*79\\)|OnError:.*dwErrorType\\[121\\]|IsDVRDisableRequired YES|StopDVRCapture|DVR Active\\s*=\\s*false", "").test(v_67);
  if (!v_68 && !v_69 && !v_70) {
    return;
  }
  v_71 = func_22(item_30[1]);
  if (v_71 === null) {
    return;
  }
  v_72 = item_30[3];
  v_73 = item_27.containers[v_72];
  if (!v_73 || v_71 < v_73.lastMoment || v_71 - v_73.firstMoment > v_3.protectedContextSeconds * 1000) {
    v_73 = {
      firstMoment: v_71,
      lastMoment: v_71,
      firstRawTime: item_30[1],
      lastRawTime: item_30[1],
      lastCalendarMoment: 0,
      error: false,
      callback79: false,
      disableRequired: false,
      stop: false,
      inactive: false,
      rows: [],
      targets: [],
      shortName: ""
    };
    item_27.containers[v_72] = v_73;
  }
  v_73.lastMoment = v_71;
  v_73.lastRawTime = item_30[1];
  v_73.lastCalendarMoment = func_24(item_30[1], item_27.timeContext, item_31 - 1);
  if (v_67.indexOf("NVFBC_ERROR_PROTECTED_CONTENT") !== -1) {
    v_73.error = true;
  }
  if (new RegExp("HandleErrorCB:.*error\\(0x0*79\\)", "").test(v_67)) {
    v_73.callback79 = true;
  }
  if (new RegExp("IsDVRDisableRequired YES", "").test(v_67)) {
    v_73.disableRequired = true;
  }
  if (new RegExp("StopDVRCapture", "").test(v_67)) {
    v_73.stop = true;
  }
  if (new RegExp("DVR Active\\s*=\\s*false", "").test(v_67)) {
    v_73.inactive = true;
  }
  if (v_69) {
    v_73.shortName = func_16(v_69[1]);
  }
  func_49(v_73, item_28, item_31, item_32);
  if (!v_68) {
    if (v_69) {
      func_20("tag.nvidia_protected_apps", "NVIDIA Protected Content short name: " + v_73.shortName);
    }
    return;
  }
  v_74 = Number(v_68[1]);
  v_75 = func_16(v_68[2]).slice(0, 1024);
  if (!v_75) {
    func_20("tag.nvidia_protected_app_missing", "NVIDIA Protected Content: empty App field | PID=" + v_74 + " | Source: " + item_28 + ":" + item_31);
  }
  v_76 = !v_75 ? func_37(item_27.nameTargets[String(item_31)]) : null;
  v_77 = v_75 ? func_18(v_75) : v_76 ? v_76.name : "unknown.exe";
  v_78 = func_30(item_26, v_77, item_29, item_28);
  v_78.sourceInfo = {
    path: item_28,
    timeContext: item_27.timeContext,
    order: item_27.sourceOrder
  };
  v_78.sourceLabels[item_29] = true;
  v_79 = {
    pid: v_74,
    emitterPid: Number(v_72),
    path: v_75,
    source: item_28,
    line: item_31,
    rawTime: item_30[1],
    rawMoment: v_71,
    context: v_73,
    calendarMoment: func_24(item_30[1], item_27.timeContext, item_31 - 1),
    recovery: v_76,
    targetLine: JSON.stringify(item_32.slice(0, 2048))
  };
  v_80 = v_78.protectedEpisodes[0];
  v_81 = v_80 && v_80.context === v_73 && v_80.pid === v_74;
  v_79.firstRawTime = v_81 ? v_80.firstRawTime : v_79.rawTime;
  v_79.firstCalendarMoment = v_81 ? v_80.firstCalendarMoment : v_79.calendarMoment;
  func_20("tag.nvidia_protected_apps", "NVIDIA Protected Content target: " + v_77 + " PID=" + v_74);
  if (!v_78.protectedEpisodes.length) {
    if (v_31 >= v_3.maxExtraInstances) {
      v_30 += 1;
      return;
    }
    v_31 += 1;
  }
  v_79.sourceInfo = v_78.sourceInfo;
  v_78.protectedEpisodes = [v_79];
}
function func_13(...args_13) {
  var v_82;
  var v_83;
  var v_84;
  var v_85;
  var v_86;
  var v_87;
  var v_88;
  var v_89;
  var v_90;
  var v_91;
  var v_92;
  var v_93;
  var v_94;
  var v_95;
  var v_96;
  var v_97;
  var v_98;
  var v_99;
  var v_100;
  var v_101;
  var v_102;
  var v_103;
  var uitUrq_2;
  var v_104;
  var v_105;
  var v_106;
  var [item_33] = args_13;
  v_6 = 0;
  v_82 = {
    Others: Object.create(null),
    ProtectedContent: Object.create(null),
    Watchlist: Object.create(null)
  };
  v_83 = Object.create(null);
  v_84 = Object.create(null);
  v_85 = Object.keys(item_33);
  for (v_86 = 0; v_86 < v_85.length; v_86 += 1) {
    v_87 = item_33[v_85[v_86]];
    v_88 = func_38(v_87.name);
    if (v_87.latestSession) {
      v_83[v_88] = func_51(v_83[v_88], v_87.latestSession, false);
    }
    if (v_87.latestQualifiedSession) {
      v_84[v_88] = func_51(v_84[v_88], v_87.latestQualifiedSession, true);
    }
  }
  v_89 = Object.keys(v_83).sort();
  for (v_90 = 0; v_90 < v_89.length; v_90 += 1) {
    v_91 = v_89[v_90];
    v_92 = v_84[v_91] || v_83[v_91];
    v_93 = func_43(v_92);
    v_94 = func_45(v_92);
    v_95 = v_92.watchlistTier ? func_41(v_92, v_92.name) : null;
    if (v_95) {
      func_9(v_95, v_92.name, v_95.sources, v_95.markers, v_95.stages);
    }
    if (!v_84[v_91]) {
      v_96 = func_46(v_93, v_94);
      if (func_58(v_92)) {
        v_96 = {
          Stage: v_96,
          Pid: v_92.pid
        };
        func_59(v_96, v_92);
      }
      v_82.Others[v_92.name] = v_96;
      continue;
    }
    v_97 = {
      Capturecore: Object.create(null),
      Stage: func_46(v_93, v_94),
      firstSeen: func_25(v_92.firstSeenRaw, v_92.firstSeenTimestamp),
      lastSeen: func_25(v_92.lastSeenRaw, v_92.lastSeenTimestamp),
      Pid: v_92.pid
    };
    func_55(v_97.Capturecore, v_92);
    v_97.Capturecore["raw lines"] = Object.create(null);
    func_59(v_97, v_92);
    v_82.Watchlist[v_92.name] = v_97;
  }
  v_98 = Date.now();
  func_62(item_33, v_82, v_84);
  func_15("protectedOutput", v_98);
  v_99 = Date.now();
  v_100 = func_39(JSON.stringify(v_82));
  v_101 = Object.keys(v_84).sort();
  for (v_102 = 0; v_102 < v_101.length; v_102 += 1) {
    v_103 = v_84[v_101[v_102]];
    uitUrq_2 = v_82.Watchlist[v_103.name].Capturecore;
    v_104 = Math.max(0, Math.min(v_3.maxSessionLogBytes - v_6, 480000 - v_100 - 128));
    v_105 = func_60(v_103.rawRows, v_104, v_103.rawRowsStart);
    uitUrq_2["raw lines"] = v_105.lines;
    v_100 += func_39(JSON.stringify(v_105.lines)) - 2;
    v_6 += v_105.bytes;
    v_106 = v_103.rawRowsOmitted + v_105.omitted;
    if (v_106) {
      uitUrq_2["Ausgelassene Zeilen (Echo-Loglimit)"] = v_106;
      v_100 += func_39(JSON.stringify({
        ["Ausgelassene Zeilen (Echo-Loglimit)"]: v_106
      })) - 1;
    }
  }
  func_15("rawOutput", v_99);
  v_2.counts.constructedOutputBytes = v_100;
  v_2.counts.supplementalOmitted = v_30;
  v_2.counts.others = Object.keys(v_82.Others).length;
  v_2.counts.watchlist = Object.keys(v_82.Watchlist).length;
  v_2.counts.protectedContent = Object.keys(v_82.ProtectedContent).length;
  return v_82;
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
    emptyNameTargets: 0,
    sessionBoundaryChecks: 0,
    supplementalRows: 0,
    protectedRows: 0,
    fieldRows: 0,
    payloadCacheHits: 0,
    payloadCacheMisses: 0,
    displayFormats: 0,
    timestampCacheHits: 0
  },
  backend: "Skipped: current output uses CaptureCore only"
};
function func_14(arg1, arg2, arg3, arg4, arg5) {
  arg5 = Date.now() - arg1;
  if (arg5 < 0) {
    v_2.clockBackwards += 1;
    return 0;
  }
  return arg5;
}
function func_15(arg1_2, arg2_2, arg3_2) {
  arg3_2 = func_14(arg2_2);
  v_2.phases[arg1_2] = (v_2.phases[arg1_2] || 0) + arg3_2;
  return arg3_2;
}
v_3 = Object.freeze({
  testMode: false,
  testSources: Object.freeze({
    capturePaths: Object.freeze(["C:/Users/tobia/OneDrive/Dokumente/Analyse/Analyse DUMPS/1332779133045968938/YARA_Matches_20260817_143746/CaptureCore.log", "C:/Users/tobia/OneDrive/Dokumente/Analyse/Analyse DUMPS/1332779133045968938/YARA_Matches_20260817_143746/CaptureCore.old", "C:/Users/tobia/OneDrive/Dokumente/Analyse/Analyse DUMPS/Maurice/Test/CaptureCore.log", "C:/Users/tobia/OneDrive/Dokumente/Analyse/Analyse DUMPS/Maurice/Test/CaptureCore.old"])
  }),
  requireGeistDll: false,
  geistDllPath: "C:/Geist.dll",
  maxSessionLogBytes: 400000,
  maxSessionRows: 256,
  maxSourceBytes: 33554432,
  maxPayloadCacheEntries: 256,
  maxPayloadCacheChars: 512,
  maxExtraInstances: 96,
  maxExtraRows: 12,
  maxExtraOutputBytes: 60000,
  overlayApiInitSeconds: 30,
  protectedContextSeconds: 5,
  protectedOverlayLookbackSeconds: 3600,
  protectedNameLookbackSeconds: 3600,
  protectedRefreshSeconds: 60,
  maxNameTargets: 96,
  metadataTags: Object.freeze({
    ["tag.nvidia_protected_apps"]: true,
    ["tag.nvidia_protected_app_missing"]: true,
    ["tag.nvidia_overlay"]: false,
    ["tag.nvidia_capture_watchlist_HIGH"]: true,
    ["tag.nvidia_capture_watchlist_MEDIUM"]: true,
    ["tag.nvidia_capture_watchlist_WATCH"]: true
  }),
  captureHighRiskProcesses: Object.freeze(["WUAssistant.exe", "Wexize Revamp.exe", "SearchIndexer.exe", "Claude Setup.exe", "ntoskrnl.exe", "SearchProtocolHost.exe", "SearchFilterHost.exe", "taskkill.exe", "tasklist.exe", "sc.exe", "net.exe", "net1.exe", "whoami.exe", "runas.exe", "schtasks.exe", "reg.exe", "regsvr32.exe", "wevtutil.exe", "auditpol.exe", "secedit.exe", "gpresult.exe", "gpupdate.exe", "klist.exe", "nltest.exe", "bcdedit.exe", "fsutil.exe", "fltmc.exe", "mountvol.exe", "diskpart.exe", "vssadmin.exe", "wbadmin.exe", "cipher.exe", "compact.exe", "chkdsk.exe", "defrag.exe", "bcdboot.exe", "bdehdcfg.exe", "manage-bde.exe", "repair-bde.exe", "diskshadow.exe", "sfc.exe", "pnputil.exe", "powercfg.exe", "systeminfo.exe", "driverquery.exe", "hostname.exe", "getmac.exe", "ipconfig.exe", "arp.exe", "route.exe", "netstat.exe", "nslookup.exe", "ping.exe", "tracert.exe", "pathping.exe", "netsh.exe", "pktmon.exe", "curl.exe", "quser.exe", "qwinsta.exe", "query.exe", "logoff.exe", "msg.exe", "logman.exe", "typeperf.exe", "relog.exe", "lodctr.exe", "unlodctr.exe", "w32tm.exe", "tzutil.exe", "takeown.exe", "icacls.exe", "cacls.exe", "attrib.exe", "where.exe", "find.exe", "findstr.exe", "fc.exe", "sort.exe", "robocopy.exe", "xcopy.exe", "makecab.exe", "expand.exe", "extrac32.exe", "esentutl.exe", "tar.exe", "certutil.exe", "cmdkey.exe", "certreq.exe", "dism.exe", "UsoClient.exe", "wuauclt.exe", "winget.exe", "shutdown.exe", "timeout.exe", "waitfor.exe", "forfiles.exe", "setx.exe", "subst.exe", "choice.exe", "clip.exe", "openfiles.exe", "wmic.exe", "mofcomp.exe", "winrs.exe", "setspn.exe", "ssh.exe", "scp.exe", "sftp.exe", "ssh-keygen.exe", "ssh-keyscan.exe", "ssh-add.exe", "sshd.exe", "ssh-agent.exe", "lsass.exe", "LsaIso.exe", "InstallUtil.exe", "RegAsm.exe", "RegSvcs.exe", "MSBuild.exe", "cmstp.exe", "odbcconf.exe", "mavinject.exe", "services.exe", "wininit.exe", "MpCmdRun.exe", "cscript.exe"]),
  captureMediumRiskProcesses: Object.freeze(["cmd.exe", "powershell.exe", "pwsh.exe", "wscript.exe", "mshta.exe", "conhost.exe", "rundll32.exe", "dllhost.exe", "RuntimeBroker.exe", "taskhostw.exe", "verclsid.exe", "WmiPrvSE.exe", "svchost.exe", "spoolsv.exe", "winlogon.exe", "csrss.exe", "fontdrvhost.exe", "sihost.exe", "WerFault.exe", "WerFaultSecure.exe", "WerMgr.exe", "steamerrorreporter.exe", "steamerrorreporter64.exe", "msiexec.exe", "dismhost.exe", "TiWorker.exe", "TrustedInstaller.exe", "MoUsoCoreWorker.exe", "setuphost.exe", "CompatTelRunner.exe", "devicecensus.exe", "SecurityHealthService.exe", "pcalua.exe"]),
  capturePaths: Object.freeze(["C:/ProgramData/NVIDIA Corporation/ShadowPlay/CaptureCore.log", "C:/ProgramData/NVIDIA Corporation/ShadowPlay/CaptureCore.old"])
});
v_4 = Object.create(null);
v_5 = Object.create(null);
v_6 = 0;
v_7 = 0;
v_8 = Object.create(null);
function func_16(arg1_3) {
  return String(null == arg1_3 ? "" : arg1_3).replace(new RegExp("[\\r\\n\\x00]+", "g"), " ").trim();
}
function func_17(arg1_4) {
  return func_16(arg1_4).replace(new RegExp("\\\\", "g"), "/");
}
function func_18(arg1_5, arg2_3, arg3_3, arg4_2) {
  arg4_2 = func_17(arg1_5).split("/");
  return arg4_2[arg4_2.length - 1] || "";
}
function func_19(arg1_6, arg2_4, arg3_4, arg4_3, arg5_2) {
  arg3_4 = func_16(arg1_6);
  if (Array.isArray(arg2_4)) {
    for (arg4_3 = 0; arg4_3 < arg2_4.length; arg4_3 += 1) {
      arg5_2 = func_18(arg2_4[arg4_3]);
      if (new RegExp("\\.(?:exe|dll)$", "i").test(arg5_2)) {
        return arg5_2;
      }
    }
  }
  if (new RegExp("\\.(?:exe|dll)$", "i").test(arg3_4)) {
    return arg3_4;
  }
  return arg3_4 ? arg3_4 + ".exe" : "unknown.exe";
}
function func_20(arg1_7, arg2_5, arg3_5, arg4_4, arg5_3, arg6) {
  arg5_3 = func_16(arg1_7);
  if (!v_3.metadataTags[arg5_3]) {
    return;
  }
  if (!arg5_3 || v_4[arg5_3]) {
    return;
  }
  v_4[arg5_3] = true;
  arg6 = Date.now();
  try {
    metadata(arg5_3, "1");
    v_5[arg5_3] = func_16(arg2_5 || "Triggered");
  } catch (err_2) {
    func_10("capture", "metadata:" + arg5_3, "Failed to set metadata tag");
  } finally {
    func_15("metadataWrites", arg6);
  }
}
function func_21() {
  if (!v_3.requireGeistDll) {
    return true;
  }
  try {
    return Number(fileSize(v_3.geistDllPath)) > 0;
  } catch (err_3) {
    func_10("execution", "Geist.dll gate", "fileSize failed");
    return false;
  }
}
v_9 = new RegExp("^(\\d{1,2}):(\\d{2}):(\\d{2}):(\\d{2})[:.](\\d{3})$", "");
v_10 = new RegExp("(\\d{4})-(\\d{2})-(\\d{2}) (\\d{2}):(\\d{2}):(\\d{2})\\.\\d{3}\\|NVFBC\\|", "");
v_11 = new RegExp("^\\[(?:(\\d{1,2}):\\d{2}:\\d{2}:\\d{2}[:.]\\d{3}|([^\\]]+))\\]\\[[^\\]]*\\]\\[[^:\\]]+:\\d+:[^\\]]*\\]", "");
function func_22(arg1_8, arg2_6, arg3_6, arg4_5, arg5_4) {
  arg5_4 = v_9.exec(arg1_8);
  if (!arg5_4 || Number(arg5_4[1]) < 1 || Number(arg5_4[1]) > 31 || Number(arg5_4[2]) > 23 || Number(arg5_4[3]) > 59 || Number(arg5_4[4]) > 59) {
    return null;
  }
  return (Number(arg5_4[1]) * 86400 + Number(arg5_4[2]) * 3600 + Number(arg5_4[3]) * 60 + Number(arg5_4[4])) * 1000 + Number(arg5_4[5]);
}
function func_23(arg1_9, arg2_7, arg3_7, arg4_6, arg5_5, arg6_2, arg7, arg8, arg9, arg10, arg11, arg12, arg13, arg14, arg15, arg16, arg17, arg18, arg19, arg20) {
  arg4_6 = {
    segments: [],
    nvfbcLines: 0,
    unparsedLines: 0
  };
  arg5_5 = {
    start: 0,
    end: arg1_9.length,
    months: Object.create(null)
  };
  arg4_6.segments.push(arg5_5);
  arg6_2 = 0;
  for (arg7 = 0; arg7 < arg1_9.length; arg7 += 1) {
    arg8 = arg1_9[arg7];
    arg9 = v_11.exec(arg8);
    if (arg9) {
      arg10 = arg9[1];
      if (arg10 === undefined) {
        arg11 = v_9.exec(arg9[2]);
        if (arg11) {
          arg10 = arg11[1];
        }
      }
      if (arg10 !== undefined) {
        arg12 = Number(arg10);
        if (arg6_2 - arg12 > 15) {
          arg5_5.end = arg7;
          arg5_5 = {
            start: arg7,
            end: arg1_9.length,
            months: Object.create(null)
          };
          arg4_6.segments.push(arg5_5);
        }
        arg6_2 = arg12;
      }
    } else {
      if (arg8.trim()) {
        arg4_6.unparsedLines += 1;
      }
    }
    if (arg8.indexOf("|NVFBC|") === -1) {
      continue;
    }
    arg13 = v_10.exec(arg8);
    if (!arg13) {
      continue;
    }
    arg4_6.nvfbcLines += 1;
    arg14 = Date.UTC(Number(arg13[1]), Number(arg13[2]) - 1, Number(arg13[3]));
    if (new Date(arg14).getUTCDate() !== Number(arg13[3]) || new Date(arg14).getUTCMonth() !== Number(arg13[2]) - 1) {
      continue;
    }
    for (arg15 = -1; arg15 <= 1; arg15 += 1) {
      arg16 = new Date(arg14 + arg15 * 86400000);
      if (arg6_2 !== arg16.getUTCDate()) {
        continue;
      }
      arg17 = arg16.getUTCFullYear() + "-" + func_2(arg16.getUTCMonth() + 1);
      arg5_5.months[arg17] = [arg16.getUTCFullYear(), arg16.getUTCMonth()];
      break;
    }
  }
  for (arg18 = 0; arg18 < arg4_6.segments.length; arg18 += 1) {
    arg19 = arg4_6.segments[arg18];
    arg20 = Object.keys(arg19.months);
    arg19.calendar = arg20.length === 1 ? arg19.months[arg20[0]] : null;
    arg19.days = Object.create(null);
  }
  return arg4_6;
}
function func_24(arg1_10, arg2_8, arg3_8, arg4_7, arg5_6, arg6_3, arg7_2, arg8_2, arg9_2, arg10_2, arg11_2, arg12_2) {
  arg6_3 = func_3(arg2_8, arg3_8);
  if (!arg6_3 || !arg6_3.calendar) {
    return 0;
  }
  if (arg6_3.cachedRawTime === arg1_10) {
    v_2.counts.timestampCacheHits += 1;
    return arg6_3.cachedTimestamp;
  }
  arg7_2 = v_9.exec(arg1_10);
  if (!arg7_2) {
    return 0;
  }
  arg8_2 = Number(arg7_2[1]);
  if (arg8_2 < 1 || arg8_2 > 31 || Number(arg7_2[2]) > 23 || Number(arg7_2[3]) > 59 || Number(arg7_2[4]) > 59) {
    return 0;
  }
  arg9_2 = arg6_3.days[arg8_2];
  if (arg9_2 === undefined) {
    arg10_2 = arg6_3.calendar;
    arg11_2 = Date.UTC(arg10_2[0], arg10_2[1], arg8_2);
    arg9_2 = new Date(arg11_2).getUTCDate() === arg8_2 ? arg11_2 / 1000 : null;
    arg6_3.days[arg8_2] = arg9_2;
  }
  arg12_2 = arg9_2 === null ? 0 : arg9_2 + Number(arg7_2[2]) * 3600 + Number(arg7_2[3]) * 60 + Number(arg7_2[4]);
  arg6_3.cachedRawTime = arg1_10;
  arg6_3.cachedTimestamp = arg12_2;
  return arg12_2;
}
v_12 = {
  raw: "",
  calendar: -1,
  text: ""
};
function func_25(arg1_11, arg2_9, arg3_9, arg4_8, arg5_7, arg6_4, arg7_3, arg8_3) {
  v_2.counts.displayFormats += 1;
  arg5_7 = arg1_11.slice(0, -4);
  arg6_4 = v_9.exec(arg1_11);
  if (!arg6_4) {
    return func_16(arg1_11);
  }
  if (v_12.raw === arg5_7 && v_12.calendar === arg2_9) {
    return v_12.text;
  }
  arg7_3 = arg2_9 ? new Date(arg2_9 * 1000) : null;
  arg8_3 = func_2(arg6_4[1]) + "." + (arg7_3 ? func_2(arg7_3.getUTCMonth() + 1) + "." + arg7_3.getUTCFullYear() : "??.????") + " " + arg6_4[2] + ":" + arg6_4[3] + ":" + arg6_4[4];
  v_12 = {
    raw: arg5_7,
    calendar: arg2_9,
    text: arg8_3
  };
  return arg8_3;
}
function func_26(arg1_12, arg2_10, arg3_10, arg4_9, arg5_8, arg6_5, arg7_4) {
  arg5_8 = Date.now();
  arg6_5 = {};
  v_2.files[arg1_12] = arg6_5;
  arg7_4 = func_27(arg1_12, arg2_10, arg6_5);
  arg6_5.readInclusiveMs = func_14(arg5_8);
  arg6_5.status = arg7_4 ? "read" : v_27[arg2_10][arg1_12] || "empty or unavailable";
  if (arg7_4) {
    v_2.counts.sourceBytes += arg7_4.size;
    v_2.counts.sourceFiles += 1;
  }
  return arg7_4;
}
function func_27(arg1_13, arg2_11, arg3_11, arg4_10, arg5_9, arg6_6, arg7_5) {
  arg4_10 = 0;
  arg5_9 = 0;
  arg6_6 = Date.now();
  try {
    arg4_10 = Number(fileSize(arg1_13)) || 0;
  } catch (err_4) {
    func_10(arg2_11, arg1_13, "fileSize failed");
    return null;
  } finally {
    arg3_11.sizeMs = func_14(arg6_6);
    arg3_11.bytes = arg4_10;
  }
  if (arg4_10 <= 0) {
    return null;
  }
  if (arg4_10 > v_3.maxSourceBytes) {
    func_10(arg2_11, arg1_13, "NVIDIA log exceeds maxSourceBytes");
    return null;
  }
  arg7_5 = Date.now();
  try {
    return {
      path: arg1_13,
      size: arg4_10,
      modifiedAt: arg5_9,
      text: String(readFile(arg1_13, "utf-8") || "")
    };
  } catch (err_5) {
    func_10(arg2_11, arg1_13, "readFile failed");
    return null;
  } finally {
    arg3_11.readFileMs = func_14(arg7_5);
  }
}
function func_28(arg1_14, arg2_12, arg3_12, arg4_11, arg5_10, arg6_7, arg7_6) {
  arg3_12 = {
    captureSources: []
  };
  if (v_3.testMode === true) {
    for (arg4_11 = 0; arg4_11 < v_3.testSources.capturePaths.length; arg4_11 += 1) {
      arg5_10 = func_26(v_3.testSources.capturePaths[arg4_11], "capture");
      if (arg5_10) {
        arg3_12.captureSources.push(arg5_10);
      }
    }
    return arg3_12;
  }
  for (arg6_7 = 0; arg6_7 < v_3.capturePaths.length; arg6_7 += 1) {
    arg7_6 = func_26(v_3.capturePaths[arg6_7], "capture");
    if (arg7_6) {
      arg3_12.captureSources.push(arg7_6);
    }
  }
  return arg3_12;
}
v_13 = Object.freeze({
  uiIndex: "appSettings",
  isGame: "appSettings",
  isLauncher: "appSettings",
  isBlacklisted: "appSettings",
  isEnableHook: "appSettings",
  isFSDEnabled: "appSettings",
  isMouseClipEnabled: "appSettings",
  isDx9FOEnabled: "appSettings",
  isCAEnabled: "appSettings",
  proxyShimInstance: "session",
  version: "session",
  hDevice: "session",
  hLogoRenderer: "session",
  hScreenshotCaptureDelegate: "session",
  d3dVersion: "session",
  rendererVersion: "session",
  shadowPlayFlags: "session",
  profileName: "session",
  shimCreateResource: "resources",
  surfaceFormats: "resources",
  clientCreated: "overlay",
  mmfOpened: "overlay",
  slot: "overlay",
  renderSlot: "overlay",
  textureIndex: "overlay",
  overlayPid: "overlay",
  notAGameCount: "state",
  destroyDevice: "state",
  destroySession: "state"
});
uitUrq = Object.freeze({
  isGame: true,
  isLauncher: true,
  isBlacklisted: true,
  isEnableHook: true,
  isFSDEnabled: true,
  isMouseClipEnabled: true,
  isDx9FOEnabled: true,
  isCAEnabled: true,
  shimCreateResource: true,
  clientCreated: true,
  mmfOpened: true,
  destroyDevice: true,
  destroySession: true
});
v_14 = Object.freeze({
  uiIndex: Object.freeze(["m_uiIndex", "uiIndex"]),
  isGame: Object.freeze(["isGame"]),
  isLauncher: Object.freeze(["isLauncher"]),
  isBlacklisted: Object.freeze(["isAppBlackListed", "isBlacklisted"]),
  isEnableHook: Object.freeze(["isEnableHook"]),
  isFSDEnabled: Object.freeze(["isFSDEnabled"]),
  isMouseClipEnabled: Object.freeze(["isMouseClipEnabled"]),
  isDx9FOEnabled: Object.freeze(["isDx9FOEnabled"]),
  isCAEnabled: Object.freeze(["isCAEnabled"])
});
v_15 = Object.freeze({
  ["CAppSettings::ComputeAppSettings"]: "computeAppSettings",
  ["CShadowPlayProxyShim::ShimCreateSession"]: "shimCreateSession",
  CreateSession_V2: "createSessionV2",
  ["CProxyOverlayClient::Open"]: "overlayClientOpen"
});
function func_29(arg1_15, arg2_13, arg3_13, arg4_12, arg5_11, arg6_8, arg7_7) {
  arg3_13 = func_16(arg2_13).replace(new RegExp("^[\"']|[\"']$", "g"), "");
  if (!arg3_13) {
    return undefined;
  }
  if (uitUrq[arg1_15]) {
    if (new RegExp("^(?:1|true)$", "i").test(arg3_13)) {
      return true;
    }
    if (new RegExp("^(?:0|false)$", "i").test(arg3_13)) {
      return false;
    }
  }
  if (arg1_15 === "surfaceFormats") {
    arg4_12 = arg3_13.replace(new RegExp("^\\[|\\]$", "g"), "").split(new RegExp("[;,]", ""));
    arg5_11 = [];
    for (arg6_8 = 0; arg6_8 < arg4_12.length && arg5_11.length < 64; arg6_8 += 1) {
      arg7_7 = func_16(arg4_12[arg6_8]);
      if (arg7_7) {
        arg5_11.push(arg7_7);
      }
    }
    return arg5_11.length ? arg5_11 : undefined;
  }
  if (new RegExp("^-?\\d+$", "").test(arg3_13)) {
    return Number(arg3_13);
  }
  if (new RegExp("^0x[0-9a-f]+$", "i").test(arg3_13)) {
    return parseInt(arg3_13, 16);
  }
  return arg3_13;
}
function func_30(arg1_16, arg2_14, arg3_14, arg4_13, arg5_12, arg6_9, arg7_8, arg8_4, arg9_3) {
  arg7_8 = func_19(arg2_14, []);
  arg8_4 = arg7_8.toLowerCase().replace(new RegExp("\\.exe$", ""), "");
  arg9_3 = (arg4_13 || arg3_14) + "|" + arg8_4;
  if (!arg1_16[arg9_3]) {
    arg1_16[arg9_3] = func_48(arg7_8);
    arg1_16[arg9_3].sourceLabel = arg3_14;
  }
  return arg1_16[arg9_3];
}
v_16 = Object.freeze(["QueryShadowPlayDdiShimStatusIN", "CAppSettings::ComputeAppSettings", "CShadowPlayProxyShim::ShimCreateSession", "CreateSession_V2", "CProxyOverlayClient::Open", "ShimCreateResource", "ShimDestroySession"]);
v_17 = new RegExp("QueryShadowPlayDdiShimStatusIN|CAppSettings::ComputeAppSettings|CShadowPlayProxyShim::ShimCreateSession|CreateSession_V2|CProxyOverlayClient::Open|ShimCreateResource|ShimDestroySession", "");
v_18 = new RegExp("^[A-Za-z_][A-Za-z0-9_:]*:\\s*", "");
esvYni = new RegExp("([A-Za-z][A-Za-z0-9_]*)\\s*[:=]\\s*(\"[^\"]*\"|\\[[^\\]]*\\]|[^,|]+)(?=\\s*[,|]|$)", "g");
v_19 = null;
function func_31(arg1_17, arg2_15, arg3_15, arg4_14, arg5_13, arg6_10, arg7_9) {
  if (v_19) {
    return v_19;
  }
  arg1_17 = [];
  arg2_15 = Object.keys(v_14);
  for (arg3_15 = 0; arg3_15 < arg2_15.length; arg3_15 += 1) {
    arg4_14 = arg2_15[arg3_15];
    arg5_13 = v_14[arg4_14];
    arg6_10 = [];
    for (arg7_9 = 0; arg7_9 < arg5_13.length; arg7_9 += 1) {
      arg6_10.push({
        needle: arg5_13[arg7_9].toLowerCase(),
        pattern: new RegExp("(?:^|\\s)" + arg5_13[arg7_9] + "\\s*:\\s*([^\\s,|]+)", "i")
      });
    }
    arg1_17.push({
      name: arg4_14,
      aliases: arg6_10
    });
  }
  v_19 = arg1_17;
  return arg1_17;
}
function func_32(arg1_18, arg2_16, arg3_16, arg4_15, arg5_14, arg6_11, arg7_10, arg8_5, arg9_4, arg10_3, arg11_3, arg12_3, arg13_2, arg14_2, arg15_2, arg16_2, arg17_2, arg18_2, arg19_2, arg20_2, arg21, arg22, arg23) {
  arg4_15 = [];
  arg5_14 = String(arg1_18 || "").replace(v_18, "");
  arg6_11 = new RegExp("Proxyshim instance\\s*\\(([^)]+)\\)", "i").exec(arg1_18);
  if (arg6_11) {
    arg4_15.push(["session", "proxyShimInstance", func_29("proxyShimInstance", arg6_11[1])]);
  }
  arg7_10 = new RegExp("pArgs->ver\\s*=\\s*(0x[0-9a-f]+|\\d+)", "i").exec(arg1_18);
  if (arg7_10) {
    arg4_15.push(["session", "version", func_29("version", arg7_10[1])]);
  }
  arg8_5 = new RegExp("\\bProfilename\\s*=\\s*(.*)$", "i").exec(arg1_18);
  if (arg8_5) {
    arg4_15.push(["session", "profileName", func_16(arg8_5[1]).slice(0, 512)]);
  }
  arg9_4 = new RegExp("\\bslot\\s+(\\d+)(?:\\s+renderSlot\\s+(\\d+)\\s+texIdx\\s+(\\d+))?", "i").exec(arg1_18);
  if (arg9_4 && new RegExp("CProxyOverlayClient::(?:ctor|Open)", "").test(arg1_18)) {
    arg4_15.push(["overlay", "slot", Number(arg9_4[1])]);
    if (arg9_4[2] !== undefined) {
      arg4_15.push(["overlay", "renderSlot", Number(arg9_4[2])]);
    }
    if (arg9_4[3] !== undefined) {
      arg4_15.push(["overlay", "textureIndex", Number(arg9_4[3])]);
    }
  }
  if (new RegExp("\\bMMF opened\\b", "i").test(arg1_18)) {
    arg4_15.push(["overlay", "mmfOpened", true]);
  }
  if (new RegExp("CProxyOverlayClient::Open:.*\\bMMF opened\\b", "i").test(arg1_18)) {
    arg4_15.push(["overlay", "clientCreated", true]);
  }
  arg10_3 = new RegExp("CProxyOverlayManager::ManageSlotLifecycle:.*entered\\s*\\(pid\\s+(\\d+)\\)", "i").exec(arg1_18);
  if (arg10_3) {
    arg4_15.push(["overlay", "overlayPid", Number(arg10_3[1])]);
  }
  if (new RegExp("\\bShimCreateResource\\b", "").test(arg1_18)) {
    arg4_15.push(["resources", "shimCreateResource", true]);
  }
  if (new RegExp("Not a game, not initialising", "").test(arg1_18)) {
    arg4_15.push(["state", "notAGameCount", 1]);
  }
  if (new RegExp("\\bShimDestroySession\\b", "").test(arg1_18)) {
    arg4_15.push(["state", "destroySession", true]);
  }
  if (new RegExp("\\bShimDestroyDevice\\b", "").test(arg1_18)) {
    arg4_15.push(["state", "destroyDevice", true]);
  }
  if (arg5_14.indexOf(":") === -1 && arg5_14.indexOf("=") === -1) {
    return arg4_15;
  }
  arg11_3 = esvYni;
  arg11_3.lastIndex = 0;
  arg12_3 = undefined;
  while ((arg12_3 = arg11_3.exec(arg5_14)) !== null) {
    arg13_2 = arg12_3[1];
    arg14_2 = v_13[arg13_2];
    if (!arg14_2) {
      continue;
    }
    arg15_2 = func_29(arg13_2, arg12_3[2]);
    if (arg15_2 !== undefined) {
      arg4_15.push([arg14_2, arg13_2, arg15_2]);
    }
  }
  arg11_3.lastIndex = 0;
  if (arg5_14.indexOf(":") === -1) {
    return arg4_15;
  }
  arg16_2 = arg5_14.toLowerCase();
  arg17_2 = func_31();
  for (arg18_2 = 0; arg18_2 < arg17_2.length; arg18_2 += 1) {
    arg19_2 = arg17_2[arg18_2].aliases;
    for (arg20_2 = 0; arg20_2 < arg19_2.length; arg20_2 += 1) {
      if (arg16_2.indexOf(arg19_2[arg20_2].needle) === -1) {
        continue;
      }
      arg21 = arg19_2[arg20_2].pattern.exec(arg5_14);
      if (!arg21) {
        continue;
      }
      arg22 = arg17_2[arg18_2].name;
      arg23 = func_29(arg22, arg21[1]);
      if (arg23 !== undefined) {
        arg4_15.push(["appSettings", arg22, arg23]);
      }
      break;
    }
  }
  return arg4_15;
}
function func_33(arg1_19, arg2_17, arg3_17) {
  if (arg1_19.lastSeenRaw === arg2_17 && arg1_19.lastSeenTimestamp === arg3_17) {
    return;
  }
  if (arg3_17) {
    if (!arg1_19.firstSeenTimestamp || arg3_17 < arg1_19.firstSeenTimestamp || arg3_17 === arg1_19.firstSeenTimestamp && Number(arg2_17.slice(-3)) < Number(arg1_19.firstSeenRaw.slice(-3))) {
      arg1_19.firstSeenTimestamp = arg3_17;
      arg1_19.firstSeenRaw = arg2_17;
    }
    if (!arg1_19.lastSeenTimestamp || arg3_17 > arg1_19.lastSeenTimestamp || arg3_17 === arg1_19.lastSeenTimestamp && Number(arg2_17.slice(-3)) > Number(arg1_19.lastSeenRaw.slice(-3))) {
      arg1_19.lastSeenTimestamp = arg3_17;
      arg1_19.lastSeenRaw = arg2_17;
    }
  } else {
    if (!arg1_19.firstSeenRaw) {
      arg1_19.firstSeenRaw = arg2_17;
    }
    arg1_19.lastSeenTimestamp = 0;
    arg1_19.lastSeenRaw = arg2_17;
  }
}
v_20 = new RegExp("^\\[([^\\]]+)\\]\\[[^\\]]*\\]\\[([^:\\]]+):(\\d+):[^\\]]*\\]\\s*(.*)$", "");
v_21 = new RegExp("Protected app short name:\\s*([^,|\\r\\n]{1,260})", "i");
v_22 = new RegExp("Protected Content is running by PID:\\s*(\\d+)\\s+App:\\s*(.*)$", "i");
v_23 = new RegExp("^\\[[^\\]]+\\]\\[[^\\]]*\\]\\[[^:\\]]+:\\d+:\\s*(\\d+)\\]", "");
function func_34(arg1_20, arg2_18) {
  if (arg1_20.rawMoment === null || arg2_18.rawMoment === null) {
    return null;
  }
  if (arg1_20.source === arg2_18.source) {
    if (arg1_20.segment !== arg2_18.segment) {
      return null;
    }
    return arg1_20.rawMoment - arg2_18.rawMoment;
  }
  if (arg1_20.source.group !== arg2_18.source.group || !arg1_20.calendar || !arg2_18.calendar) {
    return null;
  }
  return arg1_20.calendar - arg2_18.calendar;
}
function func_35(arg1_21, arg2_19, arg3_18, arg4_16, arg5_15, arg6_12, arg7_11, arg8_6, arg9_5) {
  arg8_6 = func_19(arg4_16, []);
  if (!arg8_6 || new RegExp("^unknown\\.exe$", "i").test(arg8_6)) {
    return;
  }
  arg9_5 = arg1_21[arg2_19];
  if (!arg9_5) {
    arg9_5 = {
      name: arg8_6,
      anchor: arg3_18,
      distance: Math.abs(arg5_15),
      conflict: false
    };
    arg1_21[arg2_19] = arg9_5;
  } else {
    if (arg9_5.name.toLowerCase() !== arg8_6.toLowerCase()) {
      arg9_5.conflict = true;
    } else {
      if (Math.abs(arg5_15) < arg9_5.distance) {
        arg9_5.anchor = arg3_18;
        arg9_5.distance = Math.abs(arg5_15);
      }
    }
  }
}
function func_36(arg1_22, arg2_20, arg3_19, arg4_17, arg5_16, arg6_13, arg7_12, arg8_7, arg9_6, arg10_4, arg11_4, arg12_4, arg13_3, arg14_3, arg15_3, arg16_3, arg17_3, arg18_3, arg19_3, arg20_3, arg21_2, arg22_2, arg23_2, arg24, arg25, uitUrq_5, arg27, arg28, arg29, arg30, arg31, arg32, esvYni_3, arg34, arg35, arg36, arg37, arg38, arg39, arg40, arg41, arg42, arg43, arg44, arg45, arg46, arg47, arg48, arg49, arg50, arg51, arg52) {
  arg2_20 = Date.now();
  arg3_19 = [];
  arg4_17 = [];
  arg5_16 = Object.create(null);
  arg6_13 = Object.create(null);
  for (arg7_12 = 0; arg7_12 < arg1_22.length; arg7_12 += 1) {
    arg8_7 = arg1_22[arg7_12];
    arg9_6 = v_2.files[arg8_7.path];
    if (!arg9_6) {
      arg9_6 = {};
      v_2.files[arg8_7.path] = arg9_6;
    }
    arg10_4 = Date.now();
    arg11_4 = func_4(arg8_7.text);
    arg9_6.splitMs = func_15("splitLines", arg10_4);
    v_2.counts.sourceLines += arg11_4.length;
    arg12_4 = Date.now();
    arg13_3 = {
      input: arg8_7,
      lines: arg11_4,
      timeContext: func_23(arg11_4),
      group: func_57(arg8_7.path),
      targets: Object.create(null),
      shortTruncated: false
    };
    arg3_19.push(arg13_3);
    arg9_6.calendarMs = func_15("calendarAnchors", arg12_4);
    arg14_3 = Date.now();
    arg15_3 = arg8_7.text.indexOf("Protected Content is running by PID:") !== -1;
    for (arg16_3 = 0; arg15_3 && arg16_3 < arg11_4.length; arg16_3 += 1) {
      if (arg11_4[arg16_3].indexOf("Protected Content is running by PID:") === -1) {
        continue;
      }
      arg17_3 = v_20.exec(arg11_4[arg16_3]);
      arg18_3 = arg17_3 && v_22.exec(arg17_3[4]);
      if (!arg18_3) {
        continue;
      }
      arg19_3 = func_7(arg13_3, arg17_3, arg16_3, arg11_4[arg16_3]);
      arg19_3.targetPid = Number(arg18_3[1]);
      arg19_3.empty = !func_16(arg18_3[2]);
      if (arg4_17.length >= v_3.maxNameTargets) {
        arg20_3 = arg4_17.shift();
        arg20_3.source.shortTruncated = true;
        if (arg20_3.empty) {
          v_30 += 1;
        }
      }
      arg4_17.push(arg19_3);
    }
    arg9_6.nameTargetsMs = func_15("nameTargets", arg14_3);
  }
  for (arg21_2 = 0; arg21_2 < arg4_17.length; arg21_2 += 1) {
    arg22_2 = arg4_17[arg21_2];
    arg22_2.source.targets[String(arg22_2.line)] = arg22_2;
    arg23_2 = arg22_2.source.group + "|" + arg22_2.targetPid;
    if (arg22_2.empty) {
      v_2.counts.emptyNameTargets += 1;
      if (!arg5_16[arg23_2]) {
        arg5_16[arg23_2] = [];
      }
      arg5_16[arg23_2].push(arg22_2);
    }
    arg24 = arg22_2.source.input.path + "|" + arg22_2.pid + "|" + arg22_2.thread;
    if (!arg6_13[arg24]) {
      arg6_13[arg24] = [];
    }
    arg6_13[arg24].push(arg22_2);
  }
  if (!Object.keys(arg5_16).length) {
    func_15("prepareSourcesInclusive", arg2_20);
    return arg3_19;
  }
  arg25 = Date.now();
  for (uitUrq_5 = 0; uitUrq_5 < arg3_19.length; uitUrq_5 += 1) {
    arg27 = arg3_19[uitUrq_5];
    arg28 = Date.now();
    for (arg29 = 0; arg29 < arg27.lines.length; arg29 += 1) {
      arg30 = arg27.lines[arg29];
      arg31 = v_20.exec(arg30);
      if (!arg31) {
        continue;
      }
      arg32 = v_21.exec(arg31[4]);
      esvYni_3 = new RegExp("CCaptureSession::RefreshScreenShotSettings:.*PC is running by PID:\\s*(\\d+)\\s+App:\\s*(.*?)\\s+captureproc:\\s*(\\d+)", "i").exec(arg31[4]);
      arg34 = !new RegExp("^(?:CNTNR|OVERLAY|HELPR|OSCUI)$", "i").test(arg31[2]) ? arg5_16[arg27.group + "|" + Number(arg31[3])] : null;
      arg35 = esvYni_3 && func_16(esvYni_3[2]) ? arg5_16[arg27.group + "|" + Number(esvYni_3[1])] : null;
      if (!arg32 && !arg34 && !arg35) {
        continue;
      }
      arg36 = func_7(arg27, arg31, arg29, arg30);
      arg37 = arg32 && arg36.thread && !arg27.shortTruncated ? arg6_13[arg27.input.path + "|" + arg36.pid + "|" + arg36.thread] : null;
      if (arg37) {
        arg38 = 0;
        arg39 = false;
        for (arg40 = 0; arg40 < arg37.length; arg40 += 1) {
          arg41 = arg37[arg40];
          arg42 = func_34(arg36, arg41);
          if (arg42 === null || Math.abs(arg42) > v_3.protectedContextSeconds * 1000) {
            continue;
          }
          if (arg38 && arg38 !== arg41.targetPid) {
            arg39 = true;
          }
          arg38 = arg41.targetPid;
        }
        if (!arg39) {
          for (arg43 = 0; arg43 < arg37.length; arg43 += 1) {
            arg44 = arg37[arg43];
            arg45 = func_34(arg36, arg44);
            if (arg44.empty && arg45 !== null && Math.abs(arg45) <= v_3.protectedContextSeconds * 1000) {
              func_35(arg44, "short", arg36, arg32[1], arg45);
            }
          }
        }
      }
      arg46 = [arg34, arg35];
      for (arg47 = 0; arg47 < arg46.length; arg47 += 1) {
        arg48 = arg46[arg47];
        if (!arg48) {
          continue;
        }
        for (arg49 = 0; arg49 < arg48.length; arg49 += 1) {
          arg50 = arg48[arg49];
          if (!arg50.empty) {
            continue;
          }
          arg51 = func_34(arg36, arg50);
          arg52 = (arg47 ? v_3.protectedRefreshSeconds : v_3.protectedNameLookbackSeconds) * 1000;
          if (arg51 === null || Math.abs(arg51) > arg52) {
            continue;
          }
          if (!arg47 && (arg51 > 0 || arg27 === arg50.source && arg36.line > arg50.line)) {
            continue;
          }
          func_35(arg50, arg47 ? "refresh" : "header", arg36, arg47 ? func_18(func_16(esvYni_3[2])) : arg31[2], arg51);
        }
      }
    }
    v_2.files[arg27.input.path].nameAnchorsMs = func_14(arg28);
  }
  func_15("nameAnchors", arg25);
  func_15("prepareSourcesInclusive", arg2_20);
  return arg3_19;
}
function func_37(arg1_23, arg2_21, arg3_20, arg4_18, arg5_17, arg6_14) {
  if (!arg1_23 || !arg1_23.empty) {
    return null;
  }
  arg2_21 = [arg1_23.short, arg1_23.header, arg1_23.refresh];
  arg3_20 = null;
  arg4_18 = ["Protected app short name", "CaptureCore-PID-Header", "CCaptureSession::RefreshScreenShotSettings"];
  for (arg5_17 = 0; arg5_17 < arg2_21.length; arg5_17 += 1) {
    arg6_14 = arg2_21[arg5_17];
    if (!arg6_14) {
      continue;
    }
    if (arg6_14.conflict || arg3_20 && arg6_14.name.toLowerCase() !== arg3_20.name.toLowerCase()) {
      return null;
    }
    if (!arg3_20) {
      arg3_20 = {
        name: arg6_14.name,
        source: arg4_18[arg5_17] + "; " + arg6_14.anchor.source.input.path + ":" + arg6_14.anchor.line,
        line: arg6_14.anchor.line,
        rawLine: arg6_14.anchor.rawLine
      };
    }
  }
  return arg3_20;
}
function func_38(arg1_24) {
  return func_16(arg1_24).toLowerCase().replace(new RegExp("\\.exe$", ""), "").trim();
}
v_24 = null;
function hIfEhdq(arg1_25, arg2_22, arg3_21, arg4_19, arg5_18) {
  if (v_24) {
    return v_24;
  }
  arg1_25 = {
    high: Object.create(null),
    medium: Object.create(null)
  };
  arg2_22 = v_3.captureHighRiskProcesses;
  arg3_21 = v_3.captureMediumRiskProcesses;
  for (arg4_19 = 0; arg4_19 < arg2_22.length; arg4_19 += 1) {
    arg1_25.high[func_38(arg2_22[arg4_19])] = true;
  }
  for (arg5_18 = 0; arg5_18 < arg3_21.length; arg5_18 += 1) {
    arg1_25.medium[func_38(arg3_21[arg5_18])] = true;
  }
  v_24 = arg1_25;
  return arg1_25;
}
function oDeAugY(arg1_26, arg2_23, arg3_22) {
  arg2_23 = func_38(arg1_26);
  arg3_22 = hIfEhdq();
  if (arg3_22.high[arg2_23] === true) {
    return "HIGH-RISK";
  }
  if (arg3_22.medium[arg2_23] === true) {
    return "MEDIUM-RISK";
  }
  return "";
}
v_25 = new RegExp("[^\\x00-\\x7f]", "");
function func_39(arg1_27, arg2_24, arg3_23, arg4_20) {
  if (!v_25.test(arg1_27)) {
    return arg1_27.length;
  }
  arg2_24 = 0;
  for (arg3_23 = 0; arg3_23 < arg1_27.length; arg3_23 += 1) {
    arg4_20 = arg1_27.charCodeAt(arg3_23);
    arg4_20 < 128 ? arg2_24 += 1 : arg4_20 < 2048 ? arg2_24 += 2 : arg4_20 >= 55296 && arg4_20 <= 56319 && arg3_23 + 1 < arg1_27.length && arg1_27.charCodeAt(arg3_23 + 1) >= 56320 && arg1_27.charCodeAt(arg3_23 + 1) <= 57343 ? (arg2_24 += 4, arg3_23 += 1) : arg2_24 += 3;
  }
  return arg2_24;
}
function func_40(arg1_28, arg2_25) {
  arg2_25 = 0;
  if (!arg1_28) {
    return arg2_25;
  }
  if (arg1_28.computeAppSettings) {
    arg2_25 |= 1;
  }
  if (arg1_28.shimCreateSession) {
    arg2_25 |= 2;
  }
  if (arg1_28.createSessionV2) {
    arg2_25 |= 4;
  }
  if (arg1_28.overlayClientOpen) {
    arg2_25 |= 8;
  }
  return arg2_25;
}
function func_41(arg1_29, arg2_26, arg3_24, arg4_21, arg5_19, arg6_15, arg7_13, arg8_8, arg9_7, arg10_5, arg11_5, arg12_5) {
  arg4_21 = Object.keys(arg1_29.instanceStages);
  arg5_19 = {
    name: "NORMAL",
    rank: 1,
    markers: 0,
    stages: Object.create(null),
    sources: Object.keys(arg1_29.sourceLabels).sort()
  };
  for (arg6_15 = 0; arg6_15 < arg4_21.length; arg6_15 += 1) {
    arg7_13 = arg1_29.instanceStages[arg4_21[arg6_15]];
    arg8_8 = func_40(arg7_13);
    arg9_7 = arg1_29.supplementalByPid[arg4_21[arg6_15]];
    arg10_5 = !!(arg9_7 && arg9_7.directEpisodes.some(function (item_34) {
      return item_34.created;
    }));
    arg11_5 = arg1_29.graphicsByPid[arg4_21[arg6_15]] || 0;
    arg12_5 = func_8(arg2_26, arg8_8, arg11_5 === 3);
    if (arg12_5.rank > arg5_19.rank) {
      arg5_19.name = arg12_5.name;
      arg5_19.rank = arg12_5.rank;
      arg5_19.markers = arg8_8;
      arg5_19.stages = arg7_13;
      arg5_19.graphics = arg11_5;
      arg5_19.reason = arg10_5 ? "Direktes NVIDIA-Overlay erfolgreich erstellt" : arg11_5 === 3 ? "Grafik 3/3: erfolgreicher NVIDIA-Grafikclient innerhalb derselben Quelle/App/PID" : "NVIDIA-Proxy-Marker innerhalb einer Quelle/PID";
    }
  }
  return arg5_19;
}
function func_42(arg1_30, arg2_27, arg3_25, arg4_22) {
  arg1_30 = ["HIGH", "MEDIUM", "WATCH"];
  for (arg2_27 = 0; arg2_27 < arg1_30.length; arg2_27 += 1) {
    arg3_25 = arg1_30[arg2_27];
    if (arg3_25 === "WATCH" && (v_8.HIGH || v_8.MEDIUM)) {
      continue;
    }
    arg4_22 = v_8[arg3_25];
    if (!arg4_22) {
      continue;
    }
    func_20("tag.nvidia_capture_watchlist_" + arg3_25, "Who: " + arg4_22.name + " | Severity: " + arg3_25 + " | Why: " + arg4_22.reason + " | Source: " + arg4_22.sources + " | markers=" + arg4_22.markers + "/15 | Grafik=" + arg4_22.graphics + "/3" + " | ComputeAppSettings=" + (func(arg4_22.stages, "computeAppSettings", false) ? "YES" : "NO") + " | ShimCreateSession=" + (func(arg4_22.stages, "shimCreateSession", false) ? "YES" : "NO") + " | CreateSessionV2=" + (func(arg4_22.stages, "createSessionV2", false) ? "YES" : "NO") + " | OverlayClientOpen=" + (func(arg4_22.stages, "overlayClientOpen", false) ? "YES" : "NO"));
  }
}
function func_43(arg1_31, arg2_28, arg3_26, arg4_23, arg5_20, arg6_16) {
  arg2_28 = func(arg1_31, "instanceStages", Object.create(null));
  arg3_26 = Object.keys(arg2_28);
  arg4_23 = 0;
  for (arg5_20 = 0; arg5_20 < arg3_26.length; arg5_20 += 1) {
    arg6_16 = func_40(arg2_28[arg3_26[arg5_20]]);
    if (arg6_16 > arg4_23) {
      arg4_23 = arg6_16;
    }
  }
  return arg4_23;
}
function func_44(arg1_32, arg2_29, arg3_27) {
  arg3_27 = 0;
  if (arg2_29 === "CAppSettings::ComputeAppSettings" || new RegExp("(?:NVSP2::CreateOverlayApiInterface|NvOverlayApi_CreateInterface)", "").test(arg1_32)) {
    arg3_27 = 1;
  }
  if (arg2_29 === "CShadowPlayProxyShim::ShimCreateSession" || arg2_29 === "CreateSession_V2" || arg2_29 === "CProxyOverlayClient::Open" || arg2_29 === "ShimCreateResource" || new RegExp("COverlayApi::(?:CreateOverlay:\\s*ver=|StartOverlay)", "").test(arg1_32)) {
    arg3_27 = 2;
  }
  if (new RegExp("CProxyOverlayClient::Open:.*\\bMMF opened\\b", "i").test(arg1_32) || new RegExp("COverlayApi::CreateOverlay:\\s*hr\\[(?:0|0x0+)\\]\\s+slot\\[\\d+\\]\\s+clientType\\[\\d+\\]", "i").test(arg1_32)) {
    arg3_27 = 3;
  }
  return arg3_27;
}
function func_45(arg1_33, arg2_30, arg3_28, arg4_24) {
  arg2_30 = Object.keys(arg1_33.graphicsByPid);
  arg3_28 = 0;
  for (arg4_24 = 0; arg4_24 < arg2_30.length; arg4_24 += 1) {
    arg3_28 = Math.max(arg3_28, arg1_33.graphicsByPid[arg2_30[arg4_24]]);
  }
  return arg3_28;
}
function func_46(arg1_34, arg2_31) {
  return "Stage " + arg1_34 + "/15 (Grafik " + arg2_31 + "/3)";
}
function func_47(arg1_35, arg2_32, arg3_29, arg4_25, arg5_21, arg6_17, arg7_14, arg8_9) {
  if (arg1_35 === undefined || arg1_35 === null || arg2_32 > 20) {
    return undefined;
  }
  if (typeof arg1_35 === "string") {
    return arg1_35.trim() ? arg1_35 : undefined;
  }
  if (typeof arg1_35 === "number") {
    return isFinite(arg1_35) ? arg1_35 : undefined;
  }
  if (typeof arg1_35 === "boolean") {
    return arg1_35;
  }
  if (typeof arg1_35 !== "object") {
    return undefined;
  }
  arg3_29 = Array.isArray(arg1_35);
  arg4_25 = arg3_29 ? [] : Object.create(null);
  arg5_21 = Object.keys(arg1_35);
  for (arg6_17 = 0; arg6_17 < arg5_21.length; arg6_17 += 1) {
    arg7_14 = arg5_21[arg6_17];
    try {
      arg8_9 = func_47(arg1_35[arg7_14], arg2_32 + 1);
      if (arg8_9 === undefined) {
        continue;
      }
      arg3_29 ? arg4_25.push(arg8_9) : arg4_25[arg7_14] = arg8_9;
    } catch (err_6) {}
  }
  return Object.keys(arg4_25).length ? arg4_25 : undefined;
}
v_26 = "nvidia-overlay-20261010-01";
v_27 = {
  capture: Object.create(null),
  backend: Object.create(null),
  execution: Object.create(null)
};
function func_48(arg1_36) {
  return {
    name: func_19(arg1_36, []),
    watchlistTier: oDeAugY(arg1_36),
    logPids: Object.create(null),
    instanceStages: Object.create(null),
    sourceLabels: Object.create(null),
    graphicsByPid: Object.create(null),
    firstSeen: "",
    lastSeen: "",
    firstSeenTimestamp: 0,
    lastSeenTimestamp: 0,
    firstSeenRaw: "",
    lastSeenRaw: "",
    appSettings: Object.create(null),
    session: Object.create(null),
    resources: Object.create(null),
    overlay: Object.create(null),
    state: Object.create(null),
    sessionLinesByPid: Object.create(null),
    supplementalByPid: Object.create(null),
    protectedEpisodes: [],
    dateBasis: ""
  };
}
v_28 = 0;
v_29 = Object.create(null);
v_30 = 0;
v_31 = 0;
v_32 = new RegExp("CreateOverlayApiInterface|NvOverlayApi_CreateInterface|COverlayApi::(?:CreateOverlay|StartOverlay|UpdateOverlay|DestroyOverlay)|CProxyOverlayClient::Snapshot", "");
function func_49(arg1_37, arg2_33, arg3_30, arg4_26) {
  if (arg1_37.rows.length >= v_3.maxExtraRows) {
    arg1_37.rows.shift();
    arg1_37.rowsOmitted = (arg1_37.rowsOmitted || 0) + 1;
  }
  arg1_37.rows.push({
    source: arg2_33,
    line: arg3_30,
    text: JSON.stringify(arg4_26.slice(0, 2048))
  });
}
function func_50(arg1_38, arg2_34, arg3_31, arg4_27, arg5_22, arg6_18, arg7_15, arg8_10, arg9_8, arg10_6, arg11_6, arg12_6, arg13_4, arg14_4, arg15_4, arg16_4, arg17_4, arg18_4, arg19_4, arg20_4, arg21_3) {
  if (!v_32.test(arg3_31)) {
    if (new RegExp("ShimDestroySession|CProxyOverlayClient::Close", "").test(arg3_31) && arg1_38.supplementalByPid[arg2_34]) {
      arg1_38.supplementalByPid[arg2_34].currentDirect = null;
      arg1_38.supplementalByPid[arg2_34].currentActivity = null;
    }
    return;
  }
  arg7_15 = arg1_38.supplementalByPid[arg2_34];
  if (!arg7_15) {
    arg8_10 = arg1_38.sourceInfo.path + "|" + func_38(arg1_38.name);
    if (!v_29[arg8_10]) {
      if (v_28 >= v_3.maxExtraInstances) {
        v_30 += 1;
        return;
      }
      v_28 += 1;
      v_29[arg8_10] = true;
    }
    arg7_15 = {
      pid: Number(arg2_34),
      directEpisodes: [],
      activities: [],
      currentDirect: null,
      currentActivity: null
    };
    arg1_38.supplementalByPid[arg2_34] = arg7_15;
  }
  arg9_8 = func_22(arg4_27);
  if (arg9_8 === null) {
    return;
  }
  arg10_6 = new RegExp("(?:NVSP2::CreateOverlayApiInterface|NvOverlayApi_CreateInterface)", "").test(arg3_31);
  arg11_6 = new RegExp("COverlayApi::CreateOverlay:\\s*ver=", "").test(arg3_31);
  if (arg10_6 && (!arg7_15.currentDirect || new RegExp("NVSP2::CreateOverlayApiInterface", "").test(arg3_31))) {
    if (arg7_15.directEpisodes.length < 12) {
      arg7_15.currentDirect = {
        pid: Number(arg2_34),
        source: arg1_38.sourceInfo.path,
        firstSeen: arg4_27,
        firstLine: arg5_22,
        createdAt: "",
        firstMoment: arg9_8,
        interfaceSeen: false,
        requestSeen: false,
        created: false,
        parameters: Object.create(null),
        rows: []
      };
      arg7_15.directEpisodes.push(arg7_15.currentDirect);
    } else {
      arg7_15.currentDirect = null;
      v_30 += 1;
    }
    arg7_15.currentActivity = null;
  }
  arg12_6 = arg7_15.currentDirect;
  if (arg12_6 && (arg9_8 < arg12_6.firstMoment || arg9_8 - arg12_6.firstMoment > v_3.overlayApiInitSeconds * 1000)) {
    arg12_6 = null;
  }
  if (arg12_6) {
    if (new RegExp("NvOverlayApi_CreateInterface", "").test(arg3_31)) {
      arg12_6.interfaceSeen = true;
    }
    if (arg11_6 && arg12_6.requestSeen && arg7_15.directEpisodes.length < 12) {
      arg12_6 = {
        pid: Number(arg2_34),
        source: arg1_38.sourceInfo.path,
        firstSeen: arg4_27,
        firstLine: arg5_22,
        createdAt: "",
        firstMoment: arg9_8,
        interfaceSeen: true,
        requestSeen: false,
        created: false,
        parameters: Object.create(null),
        rows: []
      };
      arg7_15.directEpisodes.push(arg12_6);
      arg7_15.currentDirect = arg12_6;
    }
    if (arg11_6) {
      arg12_6.requestSeen = arg12_6.interfaceSeen;
      arg13_4 = new RegExp("\\b(ver|fmt|pitch|nBufs|type)=(0x[0-9a-f]+|\\d+)", "gi");
      arg14_4 = undefined;
      while ((arg14_4 = arg13_4.exec(arg3_31)) !== null) {
        arg12_6.parameters[arg14_4[1]] = func_29(arg14_4[1], arg14_4[2]);
      }
      arg15_4 = new RegExp("(?:^|\\s)(\\d+)x(\\d+)(?=\\s|$)", "").exec(arg3_31);
      if (arg15_4) {
        arg12_6.parameters.width = Number(arg15_4[1]);
        arg12_6.parameters.height = Number(arg15_4[2]);
      }
    }
    arg16_4 = new RegExp("COverlayApi::CreateOverlay:\\s*hr\\[([^\\]]+)\\]\\s+slot\\[(\\d+)\\]\\s+clientType\\[(\\d+)\\]", "i").exec(arg3_31);
    if (arg16_4) {
      arg12_6.hr = arg16_4[1];
      arg12_6.slot = Number(arg16_4[2]);
      arg12_6.clientType = Number(arg16_4[3]);
      arg12_6.created = arg12_6.interfaceSeen && arg12_6.requestSeen && new RegExp("^(?:0|0x0+)$", "i").test(arg16_4[1]);
      if (arg12_6.created) {
        arg12_6.createdAt = arg4_27;
        arg12_6.createdLine = arg5_22;
      }
    }
    if (arg10_6 || arg11_6 || arg16_4 || new RegExp("StartOverlay", "").test(arg3_31)) {
      func_49(arg12_6, arg1_38.sourceInfo.path, arg5_22, arg6_18);
    }
  }
  if (new RegExp("COverlayApi::DestroyOverlay", "").test(arg3_31)) {
    arg7_15.currentDirect = null;
    arg7_15.currentActivity = null;
    return;
  }
  arg17_4 = arg3_31.indexOf("COverlayApi::UpdateOverlay") !== -1;
  arg18_4 = arg3_31.indexOf("CProxyOverlayClient::Snapshot") !== -1;
  if (!arg17_4 && !arg18_4) {
    return;
  }
  arg19_4 = arg7_15.currentActivity;
  if (!arg19_4) {
    if (arg7_15.activities.length >= 12) {
      v_30 += 1;
      return;
    }
    arg19_4 = func_11();
    arg19_4.source = arg1_38.sourceInfo.path;
    arg19_4.pid = Number(arg2_34);
    arg7_15.activities.push(arg19_4);
    arg7_15.currentActivity = arg19_4;
  }
  if (arg18_4) {
    arg19_4.snapshots += 1;
    arg19_4.pendingSnapshot = arg9_8;
    arg20_4 = new RegExp("uiUpdate\\s*[:=]\\s*(\\d+).*uiRender\\s*[:=]\\s*(\\d+)", "").exec(arg3_31);
    if (arg20_4) {
      arg21_3 = [Number(arg20_4[1]), Number(arg20_4[2])];
      if (arg19_4.lastCounters && (arg21_3[0] < arg19_4.lastCounters[0] || arg21_3[1] < arg19_4.lastCounters[1])) {
        arg19_4.monotone = false;
      }
      if (!arg19_4.firstCounters) {
        arg19_4.firstCounters = arg21_3;
      }
      arg19_4.lastCounters = arg21_3;
      arg19_4.counterSamples += 1;
    }
  }
  if (arg17_4) {
    arg19_4.updates += 1;
    if (!arg19_4.firstUpdate) {
      arg19_4.firstUpdate = arg4_27;
      arg19_4.firstMoment = arg9_8;
    }
    arg19_4.lastUpdate = arg4_27;
    arg19_4.lastMoment = arg9_8;
    if (arg19_4.pendingSnapshot !== null && arg9_8 >= arg19_4.pendingSnapshot && arg9_8 - arg19_4.pendingSnapshot <= 50) {
      arg19_4.pairs += 1;
    }
    arg19_4.pendingSnapshot = null;
  }
}
function func_51(arg1_39, arg2_35, arg3_32, arg4_28, arg5_23, arg6_19, arg7_16, arg8_11, arg9_9, arg10_7, arg11_7, arg12_7, arg13_5) {
  if (arg1_39 === arg2_35) {
    return arg2_35;
  }
  if (!arg1_39) {
    return arg2_35;
  }
  arg4_28 = arg1_39.sourceInfo.path;
  arg5_23 = arg2_35.sourceInfo.path;
  arg6_19 = arg3_32 ? arg1_39.qualifyingLine : arg1_39.firstLine || arg1_39.line;
  arg7_16 = arg3_32 ? arg2_35.qualifyingLine : arg2_35.firstLine || arg2_35.line;
  if (arg4_28 === arg5_23) {
    return arg7_16 >= arg6_19 ? arg2_35 : arg1_39;
  }
  arg8_11 = arg3_32 ? arg1_39.qualifyingCalendar : arg1_39.firstSeenTimestamp || arg1_39.calendarMoment;
  arg9_9 = arg3_32 ? arg2_35.qualifyingCalendar : arg2_35.firstSeenTimestamp || arg2_35.calendarMoment;
  arg10_7 = arg3_32 ? arg1_39.qualifyingRawTime : arg1_39.firstSeenRaw || arg1_39.rawTime;
  arg11_7 = arg3_32 ? arg2_35.qualifyingRawTime : arg2_35.firstSeenRaw || arg2_35.rawTime;
  if (arg8_11) {
    arg8_11 += Number(arg10_7.slice(-3)) / 1000;
  }
  if (arg9_9) {
    arg9_9 += Number(arg11_7.slice(-3)) / 1000;
  }
  if (arg8_11 && arg9_9 && arg8_11 !== arg9_9) {
    return arg9_9 > arg8_11 ? arg2_35 : arg1_39;
  }
  if (func_57(arg4_28) === func_57(arg5_23)) {
    arg12_7 = new RegExp("CaptureCore\\.log$", "i").test(arg4_28);
    arg13_5 = new RegExp("CaptureCore\\.log$", "i").test(arg5_23);
    if (arg12_7 !== arg13_5) {
      return arg13_5 ? arg2_35 : arg1_39;
    }
  }
  return arg2_35.sourceInfo.order < arg1_39.sourceInfo.order ? arg2_35 : arg1_39;
}
v_33 = new RegExp("CAppSettings::ComputeAppSettings|CShadowPlayProxyShim::ShimCreateSession|CreateSession_V2|CreateOverlayApiInterface|NvOverlayApi_CreateInterface|COverlayApi::(?:CreateOverlay|UpdateOverlay)|CProxyOverlayClient::(?:Open|Snapshot)", "i");
v_34 = new RegExp("Protected Content is running by PID:|Protected app short name:|NVFBC_ERROR_PROTECTED_CONTENT|HandleErrorCB:|OnError:|IsDVRDisableRequired YES|StopDVRCapture|DVR Active", "i");
v_35 = new RegExp("CreateOverlayApiInterface|NvOverlayApi_CreateInterface|COverlayApi::(?:CreateOverlay|StartOverlay|UpdateOverlay|DestroyOverlay)|CProxyOverlayClient::(?:Snapshot|Close)|ShimDestroySession", "");
v_36 = new RegExp("ShimDestroySession|ShimDestroyDevice|CProxyOverlayClient::Close|COverlayApi::DestroyOverlay", "");
v_37 = new RegExp("CShadowPlayProxyShim::ShimCreateSession:\\s*(?:IN\\b|MsHybrid\\b)", "");
v_38 = new RegExp("CreateSession_V2:\\s*Proxyshim instance\\b", "");
v_39 = new RegExp("NVSP2::CreateOverlayApiInterface", "");
v_40 = new RegExp("COverlayApi::CreateOverlay:\\s*ver=", "");
v_41 = new RegExp("CProxyOverlayClient::Open:.*\\bMMF opened\\b", "i");
v_42 = new RegExp("NvOverlayApi_CreateInterface|CProxyOverlayClient::Open|CProxyOverlayClient::Snapshot|COverlayApi::UpdateOverlay", "");
v_43 = new RegExp("COverlayApi::CreateOverlay:\\s*hr\\[(?:0|0x0+)\\]", "i");
v_44 = Object.create(null);
v_45 = [];
v_46 = 0;
function func_52(arg1_40, arg2_36, arg3_33, arg4_29) {
  arg2_36 = arg1_40.length <= v_3.maxPayloadCacheChars && v_3.maxPayloadCacheEntries > 0;
  arg3_33 = arg2_36 ? v_44[arg1_40] : null;
  if (arg3_33) {
    v_2.counts.payloadCacheHits += 1;
    return arg3_33;
  }
  v_2.counts.payloadCacheMisses += 1;
  arg4_29 = func_5(arg1_40);
  arg3_33 = {
    event: arg4_29,
    boundary: v_33.test(arg1_40),
    supplemental: v_35.test(arg1_40),
    protection: v_34.test(arg1_40),
    close: v_36.test(arg1_40),
    graphics: func_44(arg1_40, arg4_29)
  };
  if (arg3_33.boundary) {
    arg3_33.compute = arg4_29 === "CAppSettings::ComputeAppSettings";
    arg3_33.shimEntry = v_37.test(arg1_40);
    arg3_33.proxyArgs = v_38.test(arg1_40);
    arg3_33.apiInit = v_39.test(arg1_40);
    arg3_33.apiRequest = v_40.test(arg1_40);
    arg3_33.mmfSuccess = v_41.test(arg1_40);
    arg3_33.apiCreated = v_43.test(arg1_40);
    arg3_33.start = arg3_33.compute || arg3_33.shimEntry || arg3_33.proxyArgs || arg3_33.apiInit || arg3_33.apiRequest || v_42.test(arg1_40);
  }
  if (arg2_36) {
    v_45.length < v_3.maxPayloadCacheEntries ? v_45.push(arg1_40) : (delete v_44[v_45[v_46]], v_45[v_46] = arg1_40, v_46 = (v_46 + 1) % v_3.maxPayloadCacheEntries);
    v_44[arg1_40] = arg3_33;
  }
  return arg3_33;
}
function func_53(arg1_41, arg2_37, arg3_34, arg4_30, arg5_24, arg6_20, arg7_17, arg8_12, arg9_10, arg10_8, arg11_8, arg12_8, arg13_6, arg14_5) {
  if (!arg1_41.sessionsByPid) {
    arg1_41.sessionsByPid = Object.create(null);
  }
  arg4_30 = arg1_41.sessionsByPid[arg2_37];
  if (arg4_30 && !arg3_34.boundary) {
    return arg4_30;
  }
  v_2.counts.sessionBoundaryChecks += 1;
  arg5_24 = arg4_30 && arg4_30.instanceStages[arg2_37];
  arg6_20 = arg5_24 && arg3_34.compute ? func_40(arg5_24) : 0;
  arg7_17 = arg3_34.compute;
  arg8_12 = arg3_34.shimEntry;
  arg9_10 = arg3_34.proxyArgs;
  arg10_8 = arg3_34.apiInit;
  arg11_8 = arg3_34.apiRequest;
  arg12_8 = arg3_34.mmfSuccess;
  arg13_6 = arg3_34.start;
  arg14_5 = arg4_30 && (arg4_30.closed && arg13_6 || arg7_17 && (arg6_20 & 14) !== 0 || arg8_12 && arg4_30.shimEntrySeen || arg9_10 && arg4_30.proxyArgsSeen || arg10_8 && arg4_30.apiInitSeen || arg11_8 && arg4_30.apiCreatedSeen || arg12_8 && arg4_30.mmfSuccessSeen);
  if (!arg4_30 || arg14_5) {
    arg4_30 = func_48(arg1_41.name);
    arg4_30.pid = Number(arg2_37);
    arg4_30.firstLine = 0;
    arg4_30.rawRows = [];
    arg4_30.rawRowsStart = 0;
    arg4_30.rawRowsOmitted = 0;
    arg1_41.sessionsByPid[arg2_37] = arg4_30;
  }
  if (arg8_12) {
    arg4_30.shimEntrySeen = true;
  }
  if (arg9_10) {
    arg4_30.proxyArgsSeen = true;
  }
  if (arg10_8) {
    arg4_30.apiInitSeen = true;
  }
  if (arg12_8) {
    arg4_30.mmfSuccessSeen = true;
  }
  if (arg3_34.apiCreated) {
    arg4_30.apiCreatedSeen = true;
  }
  return arg4_30;
}
function func_54(arg1_42, arg2_38, arg3_35, arg4_31, arg5_25, arg6_21, arg7_18, arg8_13, arg9_11, arg10_9, arg11_9, arg12_9, arg13_7, arg14_6, arg15_5, arg16_5, arg17_5, arg18_5, arg19_5, arg20_5, arg21_4, arg22_3, arg23_3, arg24_2, arg25_2, arg26, arg27_2, uitUrq_6, arg29_2) {
  arg2_38 = Object.create(null);
  v_28 = 0;
  v_29 = Object.create(null);
  v_30 = 0;
  v_31 = 0;
  arg3_35 = func_36(arg1_42);
  for (arg4_31 = 0; arg4_31 < arg1_42.length; arg4_31 += 1) {
    arg5_25 = arg1_42[arg4_31];
    arg6_21 = new RegExp("\\.old$", "i").test(arg5_25.path) ? "CaptureCore.old" : "CaptureCore.log";
    arg7_18 = arg3_35[arg4_31];
    arg8_13 = arg7_18.lines;
    arg9_11 = arg7_18.timeContext;
    arg10_9 = {
      containers: Object.create(null),
      nameTargets: arg7_18.targets,
      timeContext: arg9_11,
      sourceOrder: arg4_31
    };
    arg11_9 = Date.now();
    arg12_9 = Object.create(null);
    arg13_7 = {
      path: arg5_25.path,
      modifiedAt: arg5_25.modifiedAt,
      timeContext: arg9_11,
      order: arg4_31
    };
    for (arg14_6 = 0; arg14_6 < arg8_13.length; arg14_6 += 1) {
      arg15_5 = arg8_13[arg14_6];
      arg16_5 = v_20.exec(arg15_5);
      if (!arg16_5) {
        continue;
      }
      v_2.counts.parsedHeaders += 1;
      arg17_5 = arg12_9[arg16_5[2]];
      if (!arg17_5) {
        arg17_5 = func_30(arg2_38, arg16_5[2], arg6_21, arg5_25.path);
        arg12_9[arg16_5[2]] = arg17_5;
      }
      arg18_5 = Number(arg16_5[3]) || 0;
      arg19_5 = String(arg18_5);
      arg20_5 = arg16_5[4];
      arg21_4 = func_52(arg20_5);
      arg22_3 = arg21_4.event;
      arg23_3 = func_53(arg17_5, arg19_5, arg21_4);
      arg24_2 = func_24(arg16_5[1], arg9_11, arg14_6);
      if (!arg23_3.firstLine) {
        arg23_3.sourceInfo = arg13_7;
        arg17_5.sourceInfo = arg13_7;
        arg23_3.firstLine = arg14_6 + 1;
        arg23_3.sourceLabels[arg6_21] = true;
        arg23_3.logPids[arg19_5] = true;
        arg23_3.instanceStages[arg19_5] = Object.create(null);
        arg17_5.latestSession = func_51(arg17_5.latestSession, arg23_3, false);
      }
      if (v_15[arg22_3]) {
        arg23_3.instanceStages[arg19_5][v_15[arg22_3]] = true;
      }
      if (arg21_4.graphics > (arg23_3.graphicsByPid[arg19_5] || 0)) {
        arg23_3.graphicsByPid[arg19_5] = arg21_4.graphics;
      }
      func_33(arg23_3, arg16_5[1], arg24_2);
      if (arg21_4.supplemental) {
        v_2.counts.supplementalRows += 1;
        func_50(arg23_3, arg19_5, arg20_5, arg16_5[1], arg14_6 + 1, arg15_5);
      }
      if (arg21_4.protection) {
        v_2.counts.protectedRows += 1;
        func_12(arg2_38, arg10_9, arg5_25.path, arg6_21, arg16_5, arg14_6 + 1, arg15_5);
      }
      if (arg23_3.watchlistTier) {
        v_2.counts.fieldRows += 1;
        arg25_2 = {
          line: arg14_6 + 1,
          text: JSON.stringify(arg15_5.slice(0, 2048))
        };
        arg23_3.rawRows.length >= v_3.maxSessionRows ? (arg23_3.rawRows[arg23_3.rawRowsStart] = arg25_2, arg23_3.rawRowsStart = (arg23_3.rawRowsStart + 1) % v_3.maxSessionRows, arg23_3.rawRowsOmitted += 1) : arg23_3.rawRows.push(arg25_2);
        func_6(arg23_3, func_32(arg20_5));
      }
      if (!arg23_3.closed && arg21_4.close) {
        arg23_3.closed = true;
        arg23_3.closedRawTime = arg16_5[1];
        arg23_3.closedCalendar = arg24_2;
      }
      arg26 = arg23_3.watchlistTier ? func_40(arg23_3.instanceStages[arg19_5]) : 0;
      arg27_2 = arg23_3.watchlistTier && (arg26 === 15 || arg23_3.graphicsByPid[arg19_5] === 3);
      uitUrq_6 = arg23_3.watchlistTier === "HIGH-RISK" && (arg26 & 7) === 7 && (arg26 & 8) === 0;
      if ((arg27_2 || uitUrq_6) && !arg23_3.qualifyingLine) {
        arg23_3.qualifyingLine = arg14_6 + 1;
        arg23_3.qualifyingCalendar = arg24_2;
        arg23_3.qualifyingRawTime = arg16_5[1];
      }
      if (arg27_2) {
        if (!arg23_3.confirmedLine) {
          arg23_3.confirmedLine = arg14_6 + 1;
          arg23_3.qualifyingLine = arg23_3.confirmedLine;
          arg23_3.qualifyingCalendar = arg24_2;
          arg23_3.qualifyingRawTime = arg16_5[1];
          arg17_5.latestQualifiedSession = func_51(arg17_5.latestQualifiedSession, arg23_3, true);
        }
      }
    }
    arg29_2 = func_15("sessionParsing", arg11_9);
    if (!v_2.files[arg5_25.path]) {
      v_2.files[arg5_25.path] = {};
    }
    v_2.files[arg5_25.path].parseMs = arg29_2;
    v_2.files[arg5_25.path].lines = arg8_13.length;
  }
  return arg2_38;
}
function func_55(arg1_43, arg2_39, arg3_36, arg4_32, arg5_26, arg6_22, arg7_19, arg8_14) {
  arg3_36 = [["appSettings", "OverlaySettings", ["isBlacklisted", "isCAEnabled", "isDx9FOEnabled", "isEnableHook", "isFSDEnabled", "isGame", "isLauncher", "isMouseClipEnabled", "uiIndex"]], ["session", "session", ["d3dVersion", "hDevice", "hLogoRenderer", "hScreenshotCaptureDelegate", "rendererVersion", "shadowPlayFlags", "proxyShimInstance", "version", "profileName"]], ["overlay", "overlay", ["slot", "renderSlot", "textureIndex", "mmfOpened", "clientCreated", "overlayPid"]], ["resources", "resources", ["shimCreateResource", "surfaceFormats"]], ["state", "state", ["notAGameCount", "destroyDevice", "destroySession"]]];
  for (arg4_32 = 0; arg4_32 < arg3_36.length; arg4_32 += 1) {
    arg5_26 = arg3_36[arg4_32];
    if (!arg1_43[arg5_26[1]]) {
      arg1_43[arg5_26[1]] = Object.create(null);
    }
    for (arg6_22 = 0; arg6_22 < arg5_26[2].length; arg6_22 += 1) {
      arg7_19 = arg5_26[2][arg6_22];
      if (Object.prototype.hasOwnProperty.call(arg1_43[arg5_26[1]], arg7_19)) {
        continue;
      }
      arg8_14 = func(arg2_39[arg5_26[0]], arg7_19, undefined);
      if (typeof arg8_14 === "boolean" || typeof arg8_14 === "number" && isFinite(arg8_14) || typeof arg8_14 === "string" && arg8_14.length <= 512 || Array.isArray(arg8_14)) {
        arg1_43[arg5_26[1]][arg7_19] = arg7_19 === "profileName" && arg8_14 === "" ? "(leer)" : arg8_14;
      }
    }
  }
}
function func_56(arg1_44, arg2_40) {
  arg2_40 = {
    pairedCount: arg1_44.pairs,
    pairingWindowMs: 50,
    snapshotCount: arg1_44.snapshots,
    updateCount: arg1_44.updates
  };
  if (arg1_44.counterSamples) {
    arg2_40.monotoneCounters = arg1_44.monotone;
  }
  if (arg1_44.firstMoment !== null && arg1_44.lastMoment > arg1_44.firstMoment) {
    arg2_40.durationSeconds = Math.round(arg1_44.lastMoment - arg1_44.firstMoment) / 1000;
    arg2_40.updatesPerSecond = Math.round(arg1_44.updates / arg2_40.durationSeconds * 1000) / 1000;
  }
  return arg2_40;
}
function func_57(arg1_45) {
  return func_17(arg1_45).replace(new RegExp("\\/[^/]+$", ""), "").toLowerCase();
}
function func_58(arg1_46, arg2_41) {
  arg2_41 = arg1_46.supplementalByPid[String(arg1_46.pid)];
  return arg2_41 && arg2_41.activities.length ? arg2_41.activities[arg2_41.activities.length - 1] : null;
}
function func_59(arg1_47, arg2_42, arg3_37, arg4_33, arg5_27, arg6_23) {
  arg3_37 = func_58(arg2_42);
  if (!arg3_37) {
    return;
  }
  arg4_33 = func_56(arg3_37);
  arg5_27 = Object.keys(arg4_33);
  for (arg6_23 = 0; arg6_23 < arg5_27.length; arg6_23 += 1) {
    arg1_47[arg5_27[arg6_23]] = arg4_33[arg5_27[arg6_23]];
  }
}
function func_60(arg1_48, arg2_43, arg3_38, arg4_34, arg5_28, arg6_24, arg7_20, arg8_15, arg9_12, arg10_10) {
  arg4_34 = Object.create(null);
  arg5_28 = 0;
  arg6_24 = 0;
  for (arg7_20 = arg1_48.length - 1; arg7_20 >= 0; arg7_20 -= 1) {
    arg8_15 = arg1_48[(arg7_20 + (arg3_38 || 0)) % arg1_48.length];
    arg9_12 = String(arg8_15.line);
    if (Object.prototype.hasOwnProperty.call(arg4_34, arg9_12)) {
      continue;
    }
    arg10_10 = func_39(JSON.stringify(arg8_15.text)) + arg9_12.length + 6;
    if (arg5_28 + arg10_10 > arg2_43) {
      arg6_24 += 1;
      continue;
    }
    arg5_28 += arg10_10;
    arg4_34[arg9_12] = arg8_15.text;
  }
  return {
    lines: arg4_34,
    bytes: arg5_28,
    omitted: arg6_24
  };
}
function func_61(arg1_49, arg2_44, arg3_39, arg4_35, arg5_29, arg6_25, arg7_21) {
  if (arg1_49.pid !== arg2_44.pid || func_57(arg1_49.source) !== func_57(arg2_44.sourceInfo.path)) {
    return false;
  }
  arg3_39 = arg1_49.calendarMoment ? arg1_49.calendarMoment * 1000 + Number(arg1_49.rawTime.slice(-3)) : arg1_49.rawMoment;
  arg4_35 = arg2_44.firstSeenTimestamp ? arg2_44.firstSeenTimestamp * 1000 + Number(arg2_44.firstSeenRaw.slice(-3)) : func_22(arg2_44.firstSeenRaw);
  arg5_29 = arg2_44.closed ? arg2_44.closedRawTime : arg2_44.lastSeenRaw;
  arg6_25 = arg2_44.closed ? arg2_44.closedCalendar : arg2_44.lastSeenTimestamp;
  arg7_21 = arg6_25 ? arg6_25 * 1000 + Number(arg5_29.slice(-3)) : func_22(arg5_29);
  if (!!arg1_49.calendarMoment !== !!arg2_44.firstSeenTimestamp) {
    if (arg1_49.source !== arg2_44.sourceInfo.path) {
      return false;
    }
    arg3_39 = arg1_49.rawMoment;
    arg4_35 = func_22(arg2_44.firstSeenRaw);
    arg7_21 = func_22(arg5_29);
  }
  if (arg4_35 === null || arg3_39 < arg4_35) {
    return false;
  }
  if (arg2_44.closed) {
    return arg7_21 !== null && arg3_39 <= arg7_21;
  }
  return arg7_21 !== null && arg3_39 - arg7_21 <= v_3.protectedOverlayLookbackSeconds * 1000;
}
function func_62(arg1_50, arg2_45, arg3_40, arg4_36, arg5_30, arg6_26, arg7_22, arg8_16, arg9_13, arg10_11, arg11_10, arg12_10, arg13_8, arg14_7, arg15_6, arg16_6, arg17_6, arg18_6, arg19_6, arg20_6, arg21_5, arg22_4, arg23_4, arg24_3, arg25_3) {
  arg4_36 = Object.create(null);
  arg5_30 = Object.keys(arg1_50);
  for (arg6_26 = 0; arg6_26 < arg5_30.length; arg6_26 += 1) {
    arg7_22 = arg1_50[arg5_30[arg6_26]];
    if (!arg7_22.protectedEpisodes.length) {
      continue;
    }
    arg8_16 = arg7_22.protectedEpisodes[0];
    arg9_13 = func_38(arg7_22.name);
    arg8_16.name = arg7_22.name;
    arg4_36[arg9_13] = func_51(arg4_36[arg9_13], arg8_16, false);
  }
  arg10_11 = Object.keys(arg4_36).sort(function (arg1_51, arg2_46) {
    return (arg3_40[arg2_46] ? 1 : 0) - (arg3_40[arg1_51] ? 1 : 0) || (arg1_51 < arg2_46 ? -1 : 1);
  });
  arg11_10 = 0;
  arg12_10 = func_39(JSON.stringify(arg2_45));
  arg13_8 = 0;
  for (arg14_7 = 0; arg14_7 < arg10_11.length; arg14_7 += 1) {
    arg15_6 = arg10_11[arg14_7];
    arg16_6 = arg4_36[arg15_6];
    arg17_6 = arg16_6.context;
    arg18_6 = arg17_6.rows.slice();
    arg18_6.push({
      line: arg16_6.line,
      text: arg16_6.targetLine
    });
    arg19_6 = func_60(arg18_6, v_3.maxExtraOutputBytes);
    arg20_6 = {
      callback79Observed: arg17_6.callback79,
      correlationWindowSeconds: v_3.protectedContextSeconds,
      dvrDisableRequiredObserved: arg17_6.disableRequired,
      dvrInactiveObserved: arg17_6.inactive,
      ["melder Pid"]: arg16_6.emitterPid,
      ["raw lines"]: arg19_6.lines,
      firstSeen: func_25(arg16_6.firstRawTime, arg16_6.firstCalendarMoment),
      lastSeen: func_25(arg17_6.lastRawTime, arg17_6.lastCalendarMoment),
      nvfbcErrorObserved: arg17_6.error,
      pid: arg16_6.pid,
      protectedContent: true,
      stopDvrCaptureObserved: arg17_6.stop
    };
    if (arg16_6.recovery) {
      arg20_6["recovert name"] = arg16_6.recovery.name;
      arg20_6.source = arg16_6.recovery.source;
      arg20_6["raw line"] = Object.create(null);
      arg20_6["raw line"][String(arg16_6.recovery.line)] = arg16_6.recovery.rawLine;
    }
    arg20_6.targetLine = arg16_6.targetLine;
    arg21_5 = (arg17_6.rowsOmitted || 0) + arg19_6.omitted;
    if (arg21_5) {
      arg20_6["Ausgelassene Zeilen (Echo-Loglimit)"] = arg21_5;
    }
    arg22_4 = arg3_40[arg15_6];
    arg23_4 = !!(arg22_4 && func_61(arg16_6, arg22_4));
    arg24_3 = func_39(JSON.stringify(arg20_6));
    arg25_3 = (arg24_3 + arg16_6.name.length + 32) * (arg23_4 ? 2 : 1);
    if (arg11_10 + arg25_3 > v_3.maxExtraOutputBytes || arg12_10 + arg25_3 > 480000) {
      v_30 += 1;
      continue;
    }
    arg11_10 += arg25_3;
    arg2_45.ProtectedContent[arg16_6.name] = arg20_6;
    arg12_10 += func_39(JSON.stringify(arg16_6.name)) + 1 + arg24_3 + (arg13_8 ? 1 : 0);
    arg13_8 += 1;
    if (arg23_4) {
      arg2_45.Watchlist[arg22_4.name].ProtectedContent = arg20_6;
      arg12_10 += 20 + arg24_3;
    }
  }
}
function func_63(arg1_52, arg2_47, arg3_41) {
  try {
    arg3_41 = func_47(arg2_47, 0);
    if (arg3_41 === undefined) {
      return false;
    }
    if (arg1_52 === "NVIDIA CAPTURE") {
      v_2.counts.outputBytes = func_39(JSON.stringify(arg3_41));
    }
    log(arg1_52, arg3_41);
    return true;
  } catch (err_7) {
    func_10("capture", "output", "NVIDIA output failed");
    return false;
  }
}
function func_64(arg1_53, arg2_48, arg3_42, arg4_37, arg5_31, arg6_27, arg7_23, arg8_17, arg9_14, arg10_12, arg11_11) {
  arg1_53 = Date.now();
  if (typeof platform !== "undefined" && String(platform).toLowerCase() !== "windows") {
    v_2.status = "skipped: non-Windows";
    func_15("gate", arg1_53);
    return;
  }
  arg2_48 = func_21();
  func_15("gate", arg1_53);
  if (!arg2_48) {
    v_2.status = "skipped: Geist.dll gate";
    return;
  }
  v_2.activePhase = "sourceRead";
  arg3_42 = Date.now();
  arg4_37 = func_28();
  func_15("sourceReadInclusive", arg3_42);
  if (!arg4_37.captureSources.length) {
    v_2.status = "no readable CaptureCore logs";
    v_2.activePhase = "finished";
    return;
  }
  v_2.activePhase = "captureParse";
  arg5_31 = Date.now();
  arg6_27 = func_54(arg4_37.captureSources);
  func_15("captureParseInclusive", arg5_31);
  v_2.activePhase = "buildOutput";
  arg7_23 = Date.now();
  arg8_17 = func_13(arg6_27);
  func_15("buildOutputInclusive", arg7_23);
  v_2.activePhase = "captureLog";
  arg9_14 = Date.now();
  arg10_12 = func_63("NVIDIA CAPTURE", arg8_17);
  func_15("captureLog", arg9_14);
  v_2.activePhase = "watchlistMetadata";
  arg11_11 = Date.now();
  if (arg10_12) {
    func_42();
  }
  func_15("watchlistMetadata", arg11_11);
  v_2.status = arg10_12 ? "complete" : "output failed";
  if (arg10_12 && (Object.keys(v_27.capture).length || Object.keys(v_27.execution).length)) {
    v_2.status = "complete with errors";
  }
  v_2.activePhase = "finished";
}
try {
  func_64();
} catch (err_8) {
  v_2.status = "failed";
  func_10("execution", "unhandled", func_16(err_8).slice(0, 512));
} finally {
  v_2.revision = v_26;
  v_2.errors = v_27;
  v_2.metadata = v_5;
  v_2.counts.errors = Object.keys(v_27.capture).length + Object.keys(v_27.execution).length;
  v_2.totalMs = func_14(v);
  v_2.timingNote = "Inclusive phases overlap; total excludes final debug serialization/logging; 0 ms is below clock resolution";
  func_63("NVIDIA DEBUG", v_2);
}