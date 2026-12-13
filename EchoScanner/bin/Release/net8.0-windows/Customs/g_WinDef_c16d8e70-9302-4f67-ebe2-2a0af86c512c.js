// uuid: c16d8e70-9302-4f67-ebe2-2a0af86c512c
// name: g_WinDef

return function v() {
  var v_2, v_3, v_4, v_5, v_6, v_7, GotqedC_1, v_8, v_9, v_10, v_11, v_12, v_13, v_14, v_15, v_16, v_17, v_18, v_19, v_20, v_21, v_22, v_23, v_24, v_25, v_26, v_27, v_28, v_29, v_30, v_31, v_32, v_33, v_34, v_35, v_36, v_37, nYzMijk, v_38, v_39;
  function func(...args) {
    var [item] = args;
    return func_10(item).replace(new RegExp("\\\\", "g"), "/").replace(new RegExp("^\\/\\/?\\?\\/", ""), "");
  }
  function func_2(...args_2) {
    var v_46;
    var v_47;
    var v_48;
    var v_49;
    var [GotqedC_6] = args_2;
    v_46 = JSON.stringify(GotqedC_6);
    v_47 = v_46.length;
    for (v_48 = 0; v_48 < v_46.length; v_48 += 1) {
      v_49 = v_46.charCodeAt(v_48);
      if (v_49 > 127) {
        v_47 += v_49 > 2047 ? 2 : 1;
      }
    }
    return v_47;
  }
  function func_3(...args_3) {
    var v_50;
    var v_51;
    var v_52;
    var [item_2] = args_3;
    if (func_5()) {
      throw v_35;
    }
    v_50 = func(item_2);
    v_51 = v_50.toLowerCase();
    if (!new RegExp("\\/MPLog-[^/]+\\.log(?:\\.bak)?$", "i").test(v_50) || v_6[v_51]) {
      return;
    }
    v_6[v_51] = true;
    v_52 = 0;
    try {
      v_52 = Number(lastWrite(v_50)) || 0;
    } catch (GotqedC_10) {
      v_52 = 0;
    }
    v_17.push({
      path: v_50,
      modifiedAt: v_52
    });
  }
  function func_4(...args_4) {
    var v_53;
    var v_54;
    var v_55;
    var GotqedC_11;
    var v_56;
    var v_57;
    var v_58;
    var v_59;
    var [item_3, item_4, item_5] = args_4;
    v_53 = Date.parse(item_5 || "");
    v_54 = false;
    v_55 = false;
    GotqedC_11 = false;
    for (v_56 = item_4; v_56 < item_3.length && v_56 <= item_4 + 90; v_56 += 1) {
      v_57 = func_10(item_3[v_56]);
      v_58 = new RegExp("^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?)", "").exec(v_57);
      if (v_58 && isFinite(v_53)) {
        v_59 = Date.parse(v_58[1]);
        if (isFinite(v_59) && v_59 - v_53 > 10000) {
          break;
        }
      }
      if (v_57.indexOf("AMSI Result:Detected") >= 0) {
        v_54 = true;
      }
      if (new RegExp("MpTamperBulkExcl", "i").test(v_57)) {
        v_55 = true;
      }
      if (v_57.indexOf("MP_THREAT_ACTION_BLOCK") >= 0) {
        GotqedC_11 = true;
      }
    }
    return {
      AmsiDetected: v_54,
      Threat: v_55 ? "Trojan:Win32/MpTamperBulkExcl.H" : "not available",
      Action: GotqedC_11 ? "BLOCK" : "not available",
      Confirmed: v_54 && v_55 && GotqedC_11
    };
  }
  v_2 = Object.freeze({
    requireGeistDll: false,
    geistDllPath: "C:/Geist.dll",
    metadataTags: Object.freeze({
      defenderTamper: "tag.defender_tamper",
      taintedUnknownReason: "tag.tainted_unknown_reason",
      taintedUnexpectedReason: "tag.tainted_unexpected_reason_extension"
    }),
    enrichReasonFiles: false,
    maxReasonFiles: 100,
    maxHashFileBytes: 8388608,
    maxHashTotalBytes: 33554432,
    maxTaintedLogBytes: 280000,
    maxDefenderLogBytes: 120000,
    testMode: false,
    testMpLogRoot: "C:/Users/Tobias/OneDrive/Dokumente/Analyse/Analyse DUMPS",
    defenderSupportPath: "C:/ProgramData/Microsoft/Windows Defender/Support"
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
  v_3 = Object.create(null);
  v_4 = Object.create(null);
  v_5 = Object.create(null);
  v_6 = Object.create(null);
  v_7 = Object.create(null);
  GotqedC_1 = Object.create(null);
  v_8 = Object.create(null);
  v_9 = 0;
  v_10 = 0;
  v_11 = 2;
  v_12 = 2;
  v_13 = 0;
  v_14 = 0;
  v_15 = 0;
  v_16 = 0;
  v_17 = [];
  v_18 = 0;
  v_19 = 0;
  v_20 = 0;
  v_21 = 0;
  v_22 = 0;
  v_23 = 0;
  v_24 = 0;
  v_25 = 0;
  v_26 = 0;
  v_27 = 0;
  v_28 = 0;
  v_29 = 0;
  v_30 = 2000;
  v_31 = Object.create(null);
  v_32 = time();
  v_33 = v_32 + 120;
  v_34 = false;
  v_35 = {};
  function func_5() {
    if (v_34) {
      return true;
    }
    if (time() < v_33) {
      return false;
    }
    v_34 = true;
    return true;
  }
  function func_6(arg1, arg2, arg3, arg4) {
    arg4 = new RegExp("Engine:command line reported as (lowfi|threat):\\s*([^\\r\\n]+?\\.exe)\\s*\\(([\\s\\S]*)\\)\\s*$", "i").exec(arg1);
    if (!arg4) {
      return null;
    }
    return {
      mpLogAssessment: arg4[1].toUpperCase(),
      process: func_10(arg4[2]),
      command: func_10(arg4[3])
    };
  }
  function func_7(arg1_2, arg2_2, arg3_2, arg4_2, arg5, arg6, arg7, arg8, arg9) {
    arg6 = arg1_2[arg2_2];
    arg7 = func_6(arg6);
    arg8 = arg2_2;
    if (!arg7 && new RegExp("Engine:command line reported as (?:lowfi|threat):[^\\r\\n]*?\\.exe\\s*\\(", "i").test(arg6)) {
      while (arg8 + 1 < arg1_2.length && arg8 - arg2_2 < 511) {
        if ((arg8 & 31) === 0 && func_5()) {
          break;
        }
        arg9 = arg1_2[arg8 + 1];
        if (new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}", "").test(arg9) || arg6.length + arg9.length + 1 > 65536) {
          break;
        }
        arg6 += "\n" + arg9;
        arg8 += 1;
      }
      arg7 = func_6(arg6);
    }
    return {
      parsedCommand: arg7,
      lineText: arg6,
      endIndex: arg8
    };
  }
  function func_8(arg1_3, arg2_3, arg3_3, arg4_3) {
    arg4_3 = func_11(arg1_3.process);
    if (new RegExp("^(?:powershell|pwsh)\\.exe$", "i").test(arg4_3)) {
      return true;
    }
    return new RegExp("^cmd\\.exe$", "i").test(arg4_3) && new RegExp("\\/[ck]\\s+[\"']?(?:powershell|pwsh)(?:\\.exe)?\\b", "i").test(arg1_3.command);
  }
  function func_9(arg1_4, arg2_4) {
    arg2_4 = String(arg1_4 || "");
    if (!arg2_4 || v_31[arg2_4]) {
      return;
    }
    v_31[arg2_4] = true;
    try {
      metadata(arg2_4, "1");
    } catch (err_2) {
      func_15("METADATA", arg2_4);
    }
  }
  function func_10(arg1_5, arg2_5, arg3_4) {
    return String(null == arg1_5 ? "" : arg1_5).replace(new RegExp("\\x00", "g"), "").replace(new RegExp("[\\r\\n]+", "g"), " ").trim();
  }
  function func_11(arg1_6, arg2_6, arg3_5, arg4_4) {
    arg4_4 = func(arg1_6);
    return arg4_4.slice(arg4_4.lastIndexOf("/") + 1) || "unknown";
  }
  function func_12(arg1_7, arg2_7, arg3_6) {
    return new RegExp("^(?:n\\/a|not available|unknown)$", "i").test(func_10(arg1_7));
  }
  function func_13(arg1_8, arg2_8, arg3_7) {
    return new RegExp("^RobloxPlayerBeta\\.exe$", "i").test(func_11(arg1_8));
  }
  function func_14(arg1_9, arg2_9, arg3_8, arg4_5, arg5_2) {
    if (func_12(arg1_9)) {
      return false;
    }
    arg4_5 = func(arg1_9);
    if (!new RegExp("^(?:[A-Z]:\\/|\\/\\/)", "i").test(arg4_5)) {
      return false;
    }
    arg5_2 = func_11(arg4_5);
    if (new RegExp("\\.exe[\\uFFFD\\u2000-\\u200B]+$", "i").test(arg5_2)) {
      return true;
    }
    if (new RegExp("\\.(?:exe|dll|sys|pyd|node|tmp)$|\\.exe\\.new$", "i").test(arg5_2)) {
      return false;
    }
    return new RegExp("\\.[^./]+$", "").test(arg5_2);
  }
  function func_15(arg1_10, arg2_10, arg3_9, arg4_6) {
    if (v_18 >= 30) {
      return;
    }
    v_18 += 1;
    v_5[("000" + v_18).slice(-3) + " | " + arg1_10] = func_10(arg2_10);
  }
  function func_16(arg1_11, arg2_11, arg3_10, arg4_7, arg5_3, arg6_2, arg7_2, arg8_2, arg9_2, arg10 = "", arg11, arg12) {
    arg4_7 = func_10(arg1_11);
    arg5_3 = arg4_7.toLowerCase();
    if (GotqedC_1[arg5_3]) {
      return GotqedC_1[arg5_3];
    }
    if (!new RegExp("^(?:[A-Z]:[\\\\/]|\\\\\\\\)", "i").test(arg4_7)) {
      return {
        text: arg4_7,
        status: "UNKNOWN"
      };
    }
    arg6_2 = func(arg4_7);
    if (!v_2.enrichReasonFiles || new RegExp("^\\/\\/", "").test(arg6_2) || v_9 >= v_2.maxReasonFiles || func_5()) {
      arg7_2 = {
        text: arg6_2,
        status: "NOT CHECKED"
      };
      GotqedC_1[arg5_3] = arg7_2;
      return arg7_2;
    }
    v_9 += 1;
    arg8_2 = 0;
    try {
      arg8_2 = Number(fileSize(arg6_2)) || 0;
    } catch (err_3) {
      arg8_2 = 0;
    }
    arg9_2 = arg6_2;
    if (arg8_2 <= 0) {
      arg9_2 += " [MISSING OR UNREADABLE]";
    } else {
      arg11 = arg8_2 <= v_2.maxHashFileBytes && v_10 + arg8_2 <= v_2.maxHashTotalBytes && !func_5();
      if (arg11) {
        v_10 += arg8_2;
        try {
          arg10 = String(sha1(arg6_2) || "").toLowerCase().trim();
        } catch (err_4) {
          arg10 = "";
        }
      }
      arg9_2 += " [SIZE " + arg8_2 + " B | SHA1 " + (arg10 || (arg11 ? "UNAVAILABLE" : "SKIPPED")) + "]";
    }
    arg12 = {
      text: arg9_2,
      status: arg8_2 > 0 ? "EXIST" : "MISSING"
    };
    GotqedC_1[arg5_3] = arg12;
    return arg12;
  }
  function func_17(arg1_12, arg2_12, arg3_11, arg4_8) {
    arg4_8 = new RegExp("Engine:Process[ \\t]+(.+?)(?=[ \\t]+\\((?:PPID|PID):|[ \\t]+(?:is tainted|originally tainted by:))", "i").exec(arg1_12);
    return arg4_8 ? func_10(arg4_8[1]) : "";
  }
  function func_18(arg1_13, arg2_13, arg3_12, arg4_9, arg5_4, GotqedC_39, arg7_3, arg8_3, arg9_3, arg10_2, arg11_2, arg12_2, arg13, arg14, arg15, arg16, arg17, arg18) {
    arg5_4 = func_10(arg2_13);
    GotqedC_39 = func_17(arg5_4);
    if (!GotqedC_39) {
      return;
    }
    arg7_3 = new RegExp("(originally tainted by:|is tainted)", "i").exec(arg5_4);
    arg8_3 = new RegExp("TaintReason:[ \\t]*([^,\\r\\n]{1,500})", "i").exec(arg5_4);
    if (!arg7_3) {
      return;
    }
    arg9_3 = arg8_3 ? func_10(arg8_3[1]) : "not available";
    if (!arg9_3) {
      arg9_3 = "not available";
    }
    arg10_2 = new RegExp("^n\\/a$", "i").test(arg9_3);
    if (arg10_2) {
      func_9(v_2.metadataTags.taintedUnknownReason);
    }
    if (func_13(GotqedC_39) || func_13(arg9_3)) {
      return;
    }
    arg11_2 = arg1_13.toLowerCase() + "\0" + GotqedC_39.toLowerCase() + "\0" + arg7_3[1].toLowerCase() + "\0" + arg9_3.toLowerCase();
    if (v_7[arg11_2]) {
      return;
    }
    v_7[arg11_2] = true;
    v_19 += 1;
    if (arg10_2) {
      v_15 += 1;
    }
    if (arg8_3 && func_14(arg9_3)) {
      v_16 += 1;
      func_9(v_2.metadataTags.taintedUnexpectedReason);
    }
    if (v_11 >= v_2.maxTaintedLogBytes) {
      v_13 += 1;
      return;
    }
    arg12_2 = func_16(arg9_3);
    arg13 = func_11(GotqedC_39);
    arg14 = func_12(arg9_3) ? arg9_3 : func_11(arg9_3);
    if (!v_8[arg13]) {
      v_8[arg13] = Object.create(null);
    }
    arg15 = (v_8[arg13][arg14] || 0) + 1;
    arg16 = arg15 === 1 ? arg14 : arg14 + " (" + arg15 + ")";
    while (v_3[arg13] && v_3[arg13][arg16]) {
      arg15 += 1;
      arg16 = arg14 + " (" + arg15 + ")";
    }
    v_8[arg13][arg14] = arg15;
    arg17 = {
      Raw: arg5_4,
      Source: arg1_13,
      State: arg7_3[1],
      TaintReason: arg12_2.text
    };
    arg18 = func_2(arg17) + func_2(arg16) + 3;
    if (!v_3[arg13]) {
      arg18 += func_2(arg13) + 4;
    }
    if (v_11 + arg18 > v_2.maxTaintedLogBytes) {
      v_13 += 1;
      return;
    }
    v_11 += arg18;
    if (!v_3[arg13]) {
      v_3[arg13] = Object.create(null);
    }
    v_3[arg13][arg16] = arg17;
  }
  v_36 = [["STAFF_DEFENDER_ADD_PS_VOLUME", new RegExp("Add-MpPreference[^\\r\\n]{0,300}-ExclusionPath[ \\t]+['\"]?[A-Z]:\\\\['\"]?([ \\t\\)]|$)", "i")], ["STAFF_DEFENDER_ADD_MPCMDRUN_VOLUME", new RegExp("MpCmdRun(\\.exe)?[^\\r\\n]{0,300}-AddExclusion[^\\r\\n]{0,160}-ExclusionPath[ \\t]+['\"]?[A-Z]:\\\\['\"]?([ \\t\\)]|$)", "i")], ["STAFF_DEFENDER_REMOVE_PS_VOLUME", new RegExp("Remove-MpPreference[^\\r\\n]{0,300}-ExclusionPath[ \\t]+['\"]?[A-Z]:\\\\['\"]?([ \\t\\)]|$)", "i")], ["STAFF_DEFENDER_REMOVE_MPCMDRUN_VOLUME", new RegExp("MpCmdRun(\\.exe)?[^\\r\\n]{0,300}-RemoveExclusion[^\\r\\n]{0,160}-ExclusionPath[ \\t]+['\"]?[A-Z]:\\\\['\"]?([ \\t\\)]|$)", "i")], ["STAFF_DEFENDER_EXCLUSION_PATH", new RegExp("((Add|Remove)-MpPreference|MpCmdRun(\\.exe)?[^\\r\\n]{0,160}-(Add|Remove)Exclusion)[^\\r\\n]{0,300}-ExclusionPath[ \\t]+[^ \\t\\r\\n\\)]", "i")], ["STAFF_DEFENDER_EXCLUSION_PROCESS", new RegExp("(Add|Remove)-MpPreference[^\\r\\n]{0,300}-ExclusionProcess[ \\t]+[^ \\t\\r\\n\\)]", "i")], ["STAFF_DEFENDER_EXCLUSION_EXTENSION", new RegExp("(Add|Remove)-MpPreference[^\\r\\n]{0,300}-ExclusionExtension[ \\t]+[^ \\t\\r\\n\\)]", "i")], ["STAFF_DEFENDER_DISABLE_PROTECTION", new RegExp("Set-MpPreference[^\\r\\n]{0,500}-Disable(RealtimeMonitoring|BehaviorMonitoring|ScriptScanning|IOAVProtection|ArchiveScanning|EmailScanning|IntrusionPreventionSystem|BlockAtFirstSeen)[ \\t]+(\\$true|true|1)", "i")], ["STAFF_DEFENDER_MP_PREFERENCE", new RegExp("(Add|Remove|Set)-MpPreference", "i")]];
  function func_19(arg1_14, arg2_14, arg3_13, arg4_10, arg5_5, arg6_3, arg7_4, arg8_4, arg9_4, GotqedC_44, arg11_3, arg12_3, arg13_2, arg14_2, arg15_2, arg16_2) {
    arg6_3 = [];
    arg7_4 = Object.create(null);
    arg8_4 = [];
    arg9_4 = [];
    for (GotqedC_44 = 0; GotqedC_44 < arg3_13.length; GotqedC_44 += 1) {
      if ((GotqedC_44 & 255) === 0 && func_5()) {
        break;
      }
      arg11_3 = arg3_13[GotqedC_44];
      if (!new RegExp("Engine:Process|Engine:command line reported as|Resource Schema:|DETECTION(?:_CLEAN)?EVENT MPSOURCE_SYSTEM|-MpPreference|MpCmdRun", "i").test(arg11_3)) {
        continue;
      }
      if (new RegExp("Engine:Process", "i").test(arg11_3) && new RegExp("(?:is tainted|originally tainted by:)", "i").test(arg11_3)) {
        func_18(arg1_14, arg11_3);
      }
      if (new RegExp("Engine:command line reported as (?:lowfi|threat):", "i").test(arg11_3)) {
        arg8_4.push(GotqedC_44);
      }
      if (new RegExp("Resource Schema:|DETECTION(?:_CLEAN)?EVENT MPSOURCE_SYSTEM", "i").test(arg11_3)) {
        arg9_4.push(GotqedC_44);
      }
      if (new RegExp("-MpPreference|MpCmdRun", "i").test(arg11_3)) {
        for (arg12_3 = 0; arg12_3 < v_36.length; arg12_3 += 1) {
          arg13_2 = v_36[arg12_3];
          if (!arg7_4[arg13_2[0]] && arg13_2[1].test(arg11_3)) {
            arg7_4[arg13_2[0]] = true;
            arg6_3.push(arg13_2[0]);
          }
        }
      }
    }
    arg14_2 = arg6_3.length > 0;
    if (arg14_2 && !func_5()) {
      arg6_3 = [];
      for (arg15_2 = 0; arg15_2 < v_36.length; arg15_2 += 1) {
        arg16_2 = v_36[arg15_2][0];
        if (arg7_4[arg16_2]) {
          arg6_3.push(arg16_2);
        }
      }
      if (arg2_14.indexOf("AMSI Result:Detected") >= 0) {
        arg6_3.push("STAFF_AMSI_DETECTED");
      }
      if (new RegExp("MpTamperBulkExcl", "i").test(arg2_14)) {
        arg6_3.push("STAFF_TAMPER_BULK_EXCLUSION");
      }
      if (new RegExp("Trojan:Win32\\/MpTamperBulkExcl\\.H", "i").test(arg2_14)) {
        arg6_3.push("STAFF_TAMPER_THREAT_NAME");
      }
      if (arg2_14.indexOf("MP_THREAT_ACTION_BLOCK") >= 0) {
        arg6_3.push("STAFF_TAMPER_BLOCK_ACTION");
      }
    }
    return {
      indicators: arg6_3,
      hasConfig: arg14_2,
      commands: arg8_4,
      persistence: arg9_4
    };
  }
  function func_20(arg1_15, arg2_15, arg3_14, arg4_11, arg5_6, arg6_4, arg7_5, arg8_5, arg9_5, GotqedC_50, arg11_4, arg12_4, arg13_3, arg14_3, arg15_3, arg16_3, arg17_2) {
    arg5_6 = -1;
    for (arg6_4 = arg2_15 + 1; arg6_4 < arg1_15.length && arg6_4 <= arg2_15 + 30; arg6_4 += 1) {
      if (new RegExp("^BEGIN BM telemetry\\s*$", "i").test(arg1_15[arg6_4])) {
        arg5_6 = arg6_4;
        break;
      }
    }
    if (arg5_6 < 0) {
      return {
        ImagePath: "not available",
        ProcessID: "not available",
        TelemetryParents: []
      };
    }
    arg7_5 = "not available";
    arg8_5 = "not available";
    arg9_5 = [];
    for (GotqedC_50 = arg5_6 + 1; GotqedC_50 < arg1_15.length && GotqedC_50 <= arg5_6 + 30; GotqedC_50 += 1) {
      arg11_4 = func_10(arg1_15[GotqedC_50]);
      if (new RegExp("^END BM telemetry$", "i").test(arg11_4)) {
        break;
      }
      arg12_4 = new RegExp("^ImagePath:(.*)$", "i").exec(arg11_4);
      arg13_3 = new RegExp("^ProcessID:(.*)$", "i").exec(arg11_4);
      arg14_3 = new RegExp("Parents:\\s*(.*)$", "i").exec(arg11_4);
      if (arg12_4 && func_10(arg12_4[1])) {
        arg7_5 = func_10(arg12_4[1]);
      }
      if (arg13_3 && func_10(arg13_3[1])) {
        arg8_5 = func_10(arg13_3[1]);
      }
      if (arg14_3 && func_10(arg14_3[1])) {
        arg15_3 = func_10(arg14_3[1]).split(",");
        for (arg16_3 = 0; arg16_3 < arg15_3.length; arg16_3 += 1) {
          arg17_2 = new RegExp("^(.*):(\\d+):(\\d+)$", "").exec(func_10(arg15_3[arg16_3]));
          if (arg17_2) {
            arg9_5.push({
              Path: arg17_2[1],
              ProcessID: arg17_2[2],
              Depth: arg17_2[3]
            });
          }
        }
      }
    }
    return {
      ImagePath: arg7_5,
      ProcessID: arg8_5,
      TelemetryParents: arg9_5
    };
  }
  function func_21(arg1_16, arg2_16, arg3_15 = [], arg4_12, arg5_7, arg6_5, arg7_6, arg8_6, GotqedC_57, arg10_3, arg11_5, arg12_5, arg13_4, arg14_4, arg15_4, arg16_4, arg17_3, arg18_2, arg19, arg20, arg21, arg22, arg23, arg24, arg25, arg26, arg27, arg28, arg29, arg30, arg31, arg32, arg33, arg34, arg35) {
    arg4_12 = -1;
    for (arg5_7 = 0; arg5_7 < arg2_16.length; arg5_7 += 1) {
      if (func_5()) {
        break;
      }
      arg6_5 = arg2_16[arg5_7];
      if (arg6_5 <= arg4_12) {
        continue;
      }
      arg7_6 = arg6_5;
      arg8_6 = func_7(arg1_16, arg6_5);
      if (func_5()) {
        break;
      }
      arg4_12 = arg8_6.endIndex;
      GotqedC_57 = func_10(arg8_6.lineText);
      arg10_3 = arg8_6.parsedCommand;
      if (!arg10_3) {
        continue;
      }
      arg11_5 = func_11(arg10_3.process);
      if (!func_8(arg10_3) && !new RegExp("^MpCmdRun\\.exe$", "i").test(arg11_5)) {
        continue;
      }
      arg12_5 = arg10_3.command;
      if (!new RegExp("(?:(?:Add|Remove|Set)-MpPreference|MpCmdRun(?:\\.exe)?[^\\r\\n]{0,300}-(?:Add|Remove)Exclusion)", "i").test(arg12_5)) {
        continue;
      }
      arg13_4 = [];
      arg14_4 = new RegExp("\\b(Add|Remove|Set)-MpPreference\\b", "i").exec(arg12_5);
      arg15_4 = new RegExp("\\bMpCmdRun(?:\\.exe)?\\b[^\\r\\n]{0,300}?-(Add|Remove)Exclusion\\b", "i").exec(arg12_5);
      arg16_4 = arg14_4 ? arg14_4[1].toUpperCase() : arg15_4 ? arg15_4[1].toUpperCase() : "UNKNOWN";
      arg17_3 = new RegExp("-(ExclusionPath|ExclusionProcess|ExclusionExtension)[ \\t]+(?:\"([^\"]+)\"|'([^']+)'|([^ \\t\\)]+))", "gi");
      arg18_2 = undefined;
      while ((arg18_2 = arg17_3.exec(arg12_5)) !== null) {
        arg19 = arg18_2[1].replace(new RegExp("^Exclusion", "i"), "").toUpperCase();
        arg20 = func_10(arg18_2[2] || arg18_2[3] || arg18_2[4]);
        arg13_4.push({
          Category: "EXCLUSION_CHANGE",
          Type: "EXCLUSION_" + arg19 + "_" + arg16_4,
          Setting: arg18_2[1],
          Value: arg20,
          WholeVolume: "PATH" === arg19 && new RegExp("^[A-Z]:\\\\$", "i").test(arg20)
        });
      }
      arg21 = new RegExp("-Disable(RealtimeMonitoring|BehaviorMonitoring|ScriptScanning|IOAVProtection|ArchiveScanning|EmailScanning|IntrusionPreventionSystem|BlockAtFirstSeen)[ \\t]+(\\$true|true|1)", "gi");
      arg22 = undefined;
      while ((arg22 = arg21.exec(arg12_5)) !== null) {
        arg13_4.push({
          Category: "PROTECTION_WEAKENING",
          Type: "PROTECTION_DISABLED",
          Setting: "Disable" + arg22[1],
          Value: arg22[2],
          WholeVolume: false
        });
      }
      if (arg14_4) {
        arg23 = arg12_5.slice(arg14_4.index + arg14_4[0].length);
        arg24 = new RegExp("-([A-Za-z][A-Za-z0-9]*)[ \\t]+(?:\"([^\"]*)\"|'([^']*)'|([^ \\t\\)]+))", "g");
        arg25 = undefined;
        while ((arg25 = arg24.exec(arg23)) !== null) {
          arg26 = arg25[1];
          arg27 = false;
          for (arg28 = 0; arg28 < arg13_4.length; arg28 += 1) {
            if (String(arg13_4[arg28].Setting).toLowerCase() === arg26.toLowerCase()) {
              arg27 = true;
              break;
            }
          }
          if (!arg27) {
            arg13_4.push({
              Category: "OTHER_CONFIG_CHANGE",
              Type: "OTHER_CONFIG_CHANGE",
              Operation: arg16_4,
              Setting: arg26,
              Value: func_10(arg25[2] || arg25[3] || arg25[4]),
              WholeVolume: false
            });
          }
        }
      }
      if (!arg13_4.length) {
        continue;
      }
      arg29 = new RegExp("^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?)", "").exec(GotqedC_57);
      arg30 = arg29 ? arg29[1] : "not available";
      arg31 = func_20(arg1_16, arg7_6);
      arg32 = func_4(arg1_16, arg7_6, arg30);
      arg33 = [];
      for (arg34 = arg31.TelemetryParents.length - 1; arg34 >= 0; arg34 -= 1) {
        if (String(arg31.TelemetryParents[arg34].Depth) === "1") {
          arg33.push(arg31.TelemetryParents[arg34].Path);
        }
      }
      if (arg31.ImagePath !== "not available" && arg33.indexOf(arg31.ImagePath) < 0) {
        arg33.push(arg31.ImagePath);
      }
      arg35 = arg10_3.process;
      if (arg35 !== "not available" && arg33.indexOf(arg35) < 0) {
        arg33.push(arg35);
      }
      arg3_15.push({
        Timestamp: arg30,
        Manipulations: arg13_4,
        DefenderConfirmation: arg32,
        CommandProcess: arg35,
        ImagePath: arg31.ImagePath,
        ProcessID: arg31.ProcessID,
        TelemetryParents: arg31.TelemetryParents,
        AttackChain: arg33,
        CommandLine: GotqedC_57
      });
    }
    return arg3_15;
  }
  function func_22(arg1_17, arg2_17, arg3_16 = [], arg4_13, arg5_8, arg6_6, arg7_7) {
    for (arg4_13 = 0; arg4_13 < arg1_17.length; arg4_13 += 1) {
      arg5_8 = arg1_17[arg4_13].AttackChain || [];
      arg6_6 = false;
      for (arg7_7 = 0; arg7_7 < arg5_8.length; arg7_7 += 1) {
        if (arg2_17.test(String(arg5_8[arg7_7]))) {
          arg6_6 = true;
          break;
        }
      }
      if (arg6_6 && arg5_8.length > arg3_16.length) {
        arg3_16 = arg5_8.slice(0);
      }
    }
    return arg3_16;
  }
  function func_23(arg1_18, arg2_18, arg3_17, arg4_14, arg5_9, arg6_7, arg7_8, arg8_7, arg9_6, GotqedC_63, arg11_6, arg12_6, arg13_5, arg14_5, arg15_5, arg16_5, arg17_4) {
    function func_26(...args_5) {
      var v_60;
      var v_61;
      var v_62;
      var v_63;
      var [item_6] = args_5;
      v_60 = [];
      v_61 = item_6.Manipulations || [];
      for (v_62 = 0; v_62 < v_61.length; v_62 += 1) {
        v_63 = v_61[v_62];
        if ("EXCLUSION_CHANGE" !== v_63.Category && "PROTECTION_WEAKENING" !== v_63.Category) {
          continue;
        }
        v_60.push([v_63.Category, v_63.Type, v_63.Setting, v_63.Value].join("|").toLowerCase());
      }
      v_60.sort();
      return v_60.join(";");
    }
    arg7_8 = [];
    for (arg8_7 = 0; arg8_7 < arg1_18.length; arg8_7 += 1) {
      arg9_6 = arg1_18[arg8_7];
      if (!arg9_6.TamperCandidate) {
        continue;
      }
      GotqedC_63 = Date.parse(arg9_6.Timestamp || "");
      arg11_6 = func_26(arg9_6);
      arg12_6 = arg7_8.length ? arg7_8[arg7_8.length - 1] : null;
      arg13_5 = arg12_6 && arg11_6 && arg11_6 === arg12_6.Signature && isFinite(GotqedC_63) && isFinite(arg12_6.LastTimeMilliseconds) && GotqedC_63 - arg12_6.LastTimeMilliseconds >= 0 && GotqedC_63 - arg12_6.LastTimeMilliseconds <= v_30;
      if (!arg13_5) {
        arg14_5 = [];
        for (arg15_5 = 0; arg15_5 < arg9_6.Manipulations.length; arg15_5 += 1) {
          arg16_5 = arg9_6.Manipulations[arg15_5];
          if ("EXCLUSION_CHANGE" === arg16_5.Category || "PROTECTION_WEAKENING" === arg16_5.Category) {
            arg14_5.push(arg16_5);
          }
        }
        arg12_6 = {
          Attempt: arg7_8.length + 1,
          StartTime: arg9_6.Timestamp,
          EndTime: arg9_6.Timestamp,
          Observations: 0,
          Manipulations: arg14_5,
          AttackChain: [],
          DefenderConfirmation: {
            AmsiDetected: false,
            Threat: "not available",
            Action: "not available",
            Confirmed: false
          },
          Outcome: "ATTEMPTED",
          Signature: arg11_6,
          LastTimeMilliseconds: GotqedC_63
        };
        arg7_8.push(arg12_6);
      }
      arg12_6.Observations += 1;
      arg12_6.EndTime = arg9_6.Timestamp;
      arg12_6.LastTimeMilliseconds = GotqedC_63;
      if ((arg9_6.AttackChain || []).length > arg12_6.AttackChain.length) {
        arg12_6.AttackChain = arg9_6.AttackChain.slice(0);
      }
      if (arg9_6.DefenderConfirmation && arg9_6.DefenderConfirmation.Confirmed) {
        arg12_6.DefenderConfirmation = arg9_6.DefenderConfirmation;
        arg12_6.Outcome = "BLOCKED";
      }
    }
    for (arg17_4 = 0; arg17_4 < arg7_8.length; arg17_4 += 1) {
      delete arg7_8[arg17_4].Signature;
      delete arg7_8[arg17_4].LastTimeMilliseconds;
    }
    return arg7_8;
  }
  function func_24(arg1_19, arg2_19, arg3_18, arg4_15, arg5_10, arg6_8, arg7_9, arg8_8, arg9_7, GotqedC_75, arg11_7, arg12_7, arg13_6, arg14_6, arg15_6, arg16_6, arg17_5, arg18_3, arg19_2, arg20_2, arg21_2, arg22_2, arg23_2, arg24_2, arg25_2) {
    if (!arg16_6) {
      arg16_6 = function (arg1_20, arg2_20, arg3_19, arg4_16, arg5_11, arg6_9) {
        arg5_11 = arg13_6[arg1_20].concat(arg7_9[arg1_20]);
        for (arg6_9 = 0; arg6_9 < arg5_11.length; arg6_9 += 1) {
          if (arg2_20.test(arg5_11[arg6_9])) {
            return arg5_11[arg6_9];
          }
        }
        return "not available";
      };
    }
    arg6_8 = "";
    arg7_9 = {
      file: [],
      runkey: [],
      regkey: [],
      taskscheduler: [],
      process: []
    };
    for (arg8_8 = 0; arg8_8 < arg3_18.length; arg8_8 += 1) {
      if ((arg8_8 & 255) === 0 && func_5()) {
        break;
      }
      arg9_7 = arg3_18[arg8_8];
      GotqedC_75 = func_10(arg2_19[arg9_7]);
      if (!arg6_8 && GotqedC_75.indexOf("DETECTIONEVENT MPSOURCE_SYSTEM Trojan:Script/Wacatac.H!ml") >= 0) {
        arg6_8 = GotqedC_75;
      }
      arg11_7 = new RegExp("^Resource Schema:(file|runkey|regkey|taskscheduler|process)$", "i").exec(GotqedC_75);
      if (arg11_7 && arg9_7 + 1 < arg2_19.length) {
        arg12_7 = new RegExp("^Resource Path:(.*)$", "i").exec(func_10(arg2_19[arg9_7 + 1]));
        if (arg12_7) {
          arg7_9[arg11_7[1].toLowerCase()].push(func_10(arg12_7[1]));
        }
      }
    }
    arg13_6 = {
      file: [],
      runkey: [],
      regkey: [],
      taskscheduler: [],
      process: []
    };
    arg14_6 = new RegExp("\\b(file|runkey|regkey|taskscheduler|process):([^;]*);", "gi");
    arg15_6 = undefined;
    while ((arg15_6 = arg14_6.exec(arg6_8)) !== null) {
      arg13_6[arg15_6[1].toLowerCase()].push(func_10(arg15_6[2]));
    }
    arg17_5 = new RegExp("Threat Name:Trojan:Script\\/Wacatac\\.H!ml[\\s\\S]{0,1200}?Number of Resources:8", "i").exec(arg1_19);
    arg18_3 = arg16_6("file", new RegExp("\\\\polstore\\.exe$", "i"));
    arg19_2 = arg16_6("runkey", new RegExp("\\\\RUN\\\\+PolicyStorageBroker$", "i"));
    arg20_2 = arg16_6("taskscheduler", new RegExp("\\\\SystemSettingsBrokerAutoStart$", "i"));
    arg21_2 = !!arg6_8 && !!arg17_5 && arg18_3 !== "not available" && arg19_2 !== "not available" && arg20_2 !== "not available";
    arg22_2 = false;
    for (arg23_2 = 0; arg23_2 < arg3_18.length; arg23_2 += 1) {
      if ((arg23_2 & 255) === 0 && func_5()) {
        break;
      }
      arg24_2 = arg3_18[arg23_2];
      arg25_2 = func_10(arg2_19[arg24_2]);
      if (arg25_2.indexOf("DETECTION_CLEANEVENT MPSOURCE_SYSTEM") >= 0 && arg25_2.indexOf("Trojan:Script/Wacatac.H!ml") >= 0 && new RegExp("file:[^;\\r\\n]*\\\\polstore\\.exe;", "i").test(arg25_2) && new RegExp("runkey:[^;\\r\\n]*\\\\RUN\\\\+PolicyStorageBroker;", "i").test(arg25_2) && new RegExp("taskscheduler:[^;\\r\\n]*\\\\SystemSettingsBrokerAutoStart;", "i").test(arg25_2)) {
        arg22_2 = true;
        break;
      }
    }
    return {
      Detected: arg21_2,
      Payload: arg18_3,
      RunKey: arg19_2,
      ScheduledTask: arg20_2,
      Threat: arg21_2 ? "Trojan:Script/Wacatac.H!ml" : "not available",
      Resources: arg17_5 ? 8 : 0,
      Outcome: arg21_2 && arg22_2 ? "REMOVED" : arg21_2 ? "DETECTED" : "UNKNOWN"
    };
  }
  function func_25(arg1_21, arg2_21, arg3_20, arg4_17, arg5_12, arg6_10, GotqedC_79, arg8_9, arg9_8, arg10_4, arg11_8, arg12_8, arg13_7, arg14_7, arg15_7, arg16_7, arg17_6, arg18_4, arg19_3, arg20_3, arg21_3, arg22_3, arg23_3, arg24_3, arg25_3, nYzMijk_2, arg27_2, arg28_2, arg29_2, arg30_2, arg31_2, arg32_2, arg33_2, arg34_2, arg35_2, arg36) {
    arg6_10 = func_21(arg4_17, arg5_12.commands);
    if (func_5()) {
      return;
    }
    GotqedC_79 = arg2_21.indexOf("STAFF_DEFENDER_ADD_PS_VOLUME") >= 0 || arg2_21.indexOf("STAFF_DEFENDER_ADD_MPCMDRUN_VOLUME") >= 0;
    arg8_9 = arg2_21.indexOf("STAFF_DEFENDER_REMOVE_PS_VOLUME") >= 0 || arg2_21.indexOf("STAFF_DEFENDER_REMOVE_MPCMDRUN_VOLUME") >= 0;
    arg9_8 = [];
    arg10_4 = [];
    arg11_8 = 0;
    arg12_8 = 0;
    arg13_7 = 0;
    arg14_7 = 0;
    arg15_7 = false;
    for (arg16_7 = 0; arg16_7 < arg6_10.length; arg16_7 += 1) {
      arg17_6 = arg6_10[arg16_7].Manipulations || [];
      arg18_4 = false;
      for (arg19_3 = 0; arg19_3 < arg17_6.length; arg19_3 += 1) {
        arg20_3 = arg17_6[arg19_3].Type;
        arg21_3 = arg17_6[arg19_3].Category;
        arg13_7 += 1;
        if ("EXCLUSION_CHANGE" === arg21_3 || "PROTECTION_WEAKENING" === arg21_3) {
          arg11_8 += 1;
          arg18_4 = true;
        }
        if ("OTHER_CONFIG_CHANGE" === arg21_3) {
          arg14_7 += 1;
        }
        if (arg9_8.indexOf(arg20_3) < 0) {
          arg9_8.push(arg20_3);
        }
        if (arg10_4.indexOf(arg21_3) < 0) {
          arg10_4.push(arg21_3);
        }
        if (arg17_6[arg19_3].WholeVolume && new RegExp("_ADD$", "").test(arg20_3)) {
          GotqedC_79 = true;
        }
        if (arg17_6[arg19_3].WholeVolume && new RegExp("_REMOVE$", "").test(arg20_3)) {
          arg8_9 = true;
        }
      }
      arg6_10[arg16_7].TamperCandidate = arg18_4;
      arg6_10[arg16_7].Outcome = arg18_4 && arg6_10[arg16_7].DefenderConfirmation.Confirmed ? "BLOCKED" : arg18_4 ? "ATTEMPTED" : "CONFIG_CHANGE";
      if (arg18_4) {
        arg12_8 += 1;
      }
      if (arg18_4 && arg6_10[arg16_7].DefenderConfirmation.Confirmed) {
        arg15_7 = true;
      }
    }
    arg22_3 = func_23(arg6_10);
    arg23_3 = arg22_3.length;
    arg24_3 = arg23_3 > 0;
    arg25_3 = arg13_7 > 0;
    if (!arg25_3 && !GotqedC_79 && !arg8_9) {
      return;
    }
    nYzMijk_2 = arg2_21.indexOf("STAFF_AMSI_DETECTED") >= 0;
    arg27_2 = arg2_21.indexOf("STAFF_TAMPER_BULK_EXCLUSION") >= 0;
    arg28_2 = arg2_21.indexOf("STAFF_TAMPER_THREAT_NAME") >= 0;
    arg29_2 = arg2_21.indexOf("STAFF_TAMPER_BLOCK_ACTION") >= 0;
    arg30_2 = arg15_7 ? "BLOCKED" : arg8_9 ? "REMOVED" : arg24_3 ? "ATTEMPTED" : "CONFIG_CHANGE";
    arg31_2 = func_22(arg6_10, new RegExp("Everything-[^\\\\/]*-Setup\\.exe$", "i"));
    arg32_2 = func_22(arg6_10, new RegExp("\\\\polstore\\.exe$", "i"));
    arg33_2 = func_24(arg3_20, arg4_17, arg5_12.persistence);
    if (func_5()) {
      return;
    }
    if (arg15_7) {
      v_24 += 1;
    }
    if (arg15_7) {
      func_9(v_2.metadataTags.defenderTamper);
    }
    if (GotqedC_79) {
      v_22 += 1;
    }
    if (arg8_9) {
      v_23 += 1;
    }
    if (arg24_3) {
      v_25 += 1;
    }
    v_26 += arg23_3;
    v_27 += arg12_8;
    if (arg14_7 > 0) {
      v_28 += 1;
    }
    v_29 += arg14_7;
    v_20 += 1;
    if (GotqedC_79 || arg8_9) {
      v_21 += 1;
    }
    arg34_2 = (v_20 < 1000 ? ("000" + v_20).slice(-3) : String(v_20)) + " | " + func_11(arg1_21);
    arg35_2 = {
      AttemptedWholeVolumeExclusion: GotqedC_79,
      DefenderConfigTamperAttempt: arg24_3,
      ConfigTamperAttempts: arg23_3,
      ConfigTamperObservations: arg12_8,
      TamperManipulationsObserved: arg11_8,
      TamperIncidents: arg22_3,
      ConfigChangeOccurrences: arg13_7,
      OtherConfigChanges: arg14_7,
      ManipulationCategories: arg10_4,
      ManipulationTypes: arg9_8,
      RemovedWholeVolumeExclusion: arg8_9,
      TemporaryBehaviorInSameMpLog: GotqedC_79 && arg8_9,
      ConfirmedDefenderTamperAttempt: arg15_7,
      Outcome: arg30_2,
      AmsiResultDetected: nYzMijk_2,
      MpTamperBulkExcl: arg27_2,
      ThreatNameMpTamperBulkExcl: arg28_2,
      ThreatActionBlock: arg29_2,
      InitialAttackChain: arg31_2,
      PersistenceAttackChain: arg32_2,
      Persistence: arg33_2,
      Commands: arg6_10,
      Source: arg1_21,
      Matches: arg2_21.filter(function v_64(item_7) {
        return new RegExp("^STAFF_DEFENDER_", "").test(String(item_7));
      })
    };
    arg36 = func_2(arg35_2) + func_2(arg34_2) + 3;
    v_12 + arg36 <= v_2.maxDefenderLogBytes ? (v_12 += arg36, v_4[arg34_2] = arg35_2) : v_14 += 1;
  }
  if (v_2.testMode) {
    try {
      walk(v_2.testMpLogRoot, func_3);
    } catch (err_5) {
      if (err_5 !== v_35) {
        func_15("TEST WALK", v_2.testMpLogRoot);
      }
    }
  } else {
    try {
      walk(v_2.defenderSupportPath, func_3);
    } catch (err_6) {
      if (err_6 !== v_35) {
        func_15("WALK", v_2.defenderSupportPath);
      }
    }
  }
  v_17.sort(function v_65(arg1_22, arg2_22) {
    return arg2_22.modifiedAt - arg1_22.modifiedAt;
  });
  v_37 = v_17;
  nYzMijk = 0;
  for (v_38 = 0; v_38 < v_37.length; v_38 += 1) {
    var PONASP, v_40;
    if (func_5()) {
      break;
    }
    PONASP = v_37[v_38].path;
    v_40 = 0;
    try {
      v_40 = Number(fileSize(PONASP)) || 0;
    } catch (err_7) {
      func_15("SIZE", PONASP);
      continue;
    }
    if (v_40 <= 0 || v_40 > 67108864) {
      func_15("SIZE LIMIT 64 MiB", PONASP);
      continue;
    }
    try {
      var stringResult = String(readFile(PONASP, "utf-8") || ""),
        v_41,
        v_42;
      nYzMijk += 1;
      if (func_5()) {
        break;
      }
      if (stringResult.indexOf("\0") >= 0) {
        stringResult = stringResult.replace(new RegExp("\\x00", "g"), "");
      }
      v_41 = stringResult.split(new RegExp("\\r?\\n", ""));
      v_42 = func_19(PONASP, stringResult, v_41);
      if (func_5()) {
        break;
      }
      if (v_42.hasConfig) {
        func_25(PONASP, v_42.indicators, stringResult, v_41, v_42);
      }
      stringResult = "";
      v_41 = null;
      v_42 = null;
    } catch (err_8) {
      func_15("READ", PONASP);
    }
  }
  v_39 = Object.keys(v_3);
  if (v_39.length) {
    var v_43, v_44;
    v_39.sort(function v_66(arg1_23, arg2_23) {
      var v_67 = new RegExp("^FiveM", "i").test(arg1_23) ? 0 : new RegExp("^nvcontainer\\.exe$", "i").test(arg1_23) ? 1 : 2,
        v_68,
        v_69,
        v_70;
      v_68 = new RegExp("^FiveM", "i").test(arg2_23) ? 0 : new RegExp("^nvcontainer\\.exe$", "i").test(arg2_23) ? 1 : 2;
      if (v_67 !== v_68) {
        return v_67 - v_68;
      }
      v_69 = arg1_23.toLowerCase();
      v_70 = arg2_23.toLowerCase();
      return v_69 < v_70 ? -1 : v_69 > v_70 ? 1 : 0;
    });
    v_43 = Object.create(null);
    for (v_44 = 0; v_44 < v_39.length; v_44 += 1) {
      var v_45 = v_39[v_44];
      v_43[v_45] = v_3[v_45];
    }
    log("Tainted", v_43);
  }
  if (Object.keys(v_4).length) {
    log("DEFENDER CONFIG CHANGES", v_4);
  }
  if (Object.keys(v_5).length) {
    log("TAINTED ERRORS", v_5);
  }
  log("TAINTED SCAN", {
    Mode: v_2.testMode ? "TEST" : "DEFENDER SUPPORT",
    MpLogsFound: v_17.length,
    MpLogsScanned: nYzMijk,
    MaxScanSeconds: 120,
    ElapsedSeconds: time() - v_32,
    TimedOut: v_34,
    TaintedRecords: v_19,
    TaintedUnknownReasons: v_15,
    TaintedUnexpectedReasons: v_16,
    TaintedRecordsOmitted: v_13,
    DefenderRecordsOmitted: v_14,
    ReasonFileEnrichment: v_2.enrichReasonFiles,
    ReasonFilesChecked: v_9,
    ReasonBytesHashed: v_10,
    DefenderConfigTamperLogs: v_25,
    DefenderConfigTamperAttempts: v_26,
    DefenderConfigTamperObservations: v_27,
    OtherConfigChangeLogs: v_28,
    OtherConfigChanges: v_29,
    DefenderConfigChangeLogs: v_20,
    WholeVolumeExclusionLogs: v_21,
    WholeVolumeAddAttempts: v_22,
    WholeVolumeRemoves: v_23,
    ConfirmedDefenderTamperLogs: v_24,
    TemporaryExclusionBehavior: v_22 > 0 && v_23 > 0
  });
}();