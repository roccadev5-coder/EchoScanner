// uuid: b1bada12-85c8-190c-b73b-79bf82baca9a
// name: g_Powershell

return function v() {
  var v_2, v_3, v_4, v_5, v_6, v_7, v_8, v_9, v_10, v_11, eynlxsp, v_12, v_13, v_14, v_15, v_16, v_17, v_18, v_19, v_20, v_21, v_22, v_23, v_24, v_25, v_26, v_27, v_28, v_29, v_30, v_31, v_32, v_33, v_34, v_35, v_36, v_37, v_38, v_39, v_40, v_41, v_42, v_43, v_44, v_45, v_46, v_47, v_48, v_49, v_50, v_51, v_52, v_53, yukTiv, v_54, v_55, v_56, v_57, v_58, v_59, v_60, AmtjYa, v_61, v_62, QSEHGS, v_63, v_64, v_65, bLqaiAt, v_66, v_67, v_68, v_69, v_70, v_71, v_72, v_73, v_74, v_75, v_76, v_77, v_78, v_79, v_80, v_81, v_82, v_83, v_84, v_85, v_86, v_87, v_88, v_89, v_90, v_91, v_92, v_93;
  function func() {
    if (v_76) {
      return true;
    }
    if (time() < v_75) {
      return false;
    }
    v_76 = true;
    return true;
  }
  function func_2(...args) {
    var [item] = args;
    return String(null == item ? "" : item).replace(new RegExp("[\\r\\n]+", "g"), " ").trim();
  }
  function func_3(...args_2) {
    var v_98;
    var v_99;
    var v_100;
    var v_101;
    var [item_2, item_3, item_4, item_5, item_6, item_7, eynlxsp_1] = args_2;
    v_78 += 1;
    item_7 === "SUS-MUSTER" || item_7 === "SUS-KOMBINATION" ? v_79 += 1 : item_7 === "KODIERT_UNGEPRÜFT" ? v_81 += 1 : v_80 += 1;
    v_98 = item_5.length > 4096 ? item_5.slice(0, 4096) + " [TRUNCATED, original chars: " + item_5.length + "]" : item_5;
    v_99 = ("000000" + v_78).slice(-6);
    v_100 = {
      Source: func_7(item_2),
      Line: item_3,
      Timestamp: item_4,
      MPLogAssessment: eynlxsp_1,
      Assessment: item_7,
      Reasons: item_6,
      Command: v_98
    };
    v_101 = v_99.length + JSON.stringify(v_100).length;
    if (v_83 + v_101 > v_85) {
      v_84 += 1;
      return;
    }
    v_83 += v_101;
    v_82[v_99] = v_100;
  }
  function func_4(...args_3) {
    var v_102;
    var v_103;
    var v_104;
    var v_105;
    var [item_8] = args_3;
    v_102 = v_11.exec(item_8);
    v_103 = v_102 ? v_102.index + v_102[0].length : 0;
    v_104 = item_8.slice(v_103);
    v_105 = eynlxsp.exec(v_104);
    return {
      options: v_105 ? v_104.slice(0, v_105.index) : v_104,
      commandOptionEnd: v_105 && v_12.test(v_105[0]) ? v_103 + v_105.index + v_105[0].length : -1
    };
  }
  function func_5(...args_4) {
    var v_106;
    var v_107;
    var v_108;
    var v_109;
    var v_110;
    var v_111;
    var v_112;
    var v_113;
    var v_114;
    var eynlxsp_2;
    var v_115;
    var [item_9, item_10] = args_4;
    for (v_106 = 0; v_106 < item_10.length; v_106 += 1) {
      if ((v_106 & 255) === 0 && func()) {
        return;
      }
      v_107 = item_10[v_106];
      if (v_107.indexOf(v_74) < 0) {
        continue;
      }
      if (!v_3.test(v_107)) {
        continue;
      }
      v_108 = v_106;
      v_109 = func_11(item_10, v_106);
      if (func()) {
        return;
      }
      v_106 = v_109.endIndex;
      v_110 = v_109.parsedCommand;
      if (!v_110 || !func_12(v_110)) {
        continue;
      }
      v_111 = func_4(v_110.command);
      v_112 = func_14(func_13(v_110.command, v_111));
      v_113 = v_13.test(v_111.options);
      if (v_112.assessment || v_113) {
        v_114 = v_112.assessment || "KODIERT_UNGEPRÜFT";
        eynlxsp_2 = v_112.reasons;
        if (v_113) {
          eynlxsp_2.push("Kodierter Befehl");
        }
        v_115 = v_7.exec(item_10[v_108]);
        func_3(item_9, v_108 + 1, v_115 ? v_115[1] : "not available", v_110.command, eynlxsp_2, v_114, v_110.mpLogAssessment);
      }
    }
  }
  v_2 = Object.freeze({
    requireGeistDll: false,
    geistDllPath: "C:/Geist.dll",
    testMode: false,
    testMpLogRoot: "C:/Users/Tobias/OneDrive/Dokumente/Analyse/Analyse DUMPS",
    defenderSupportPath: "C:/ProgramData/Microsoft/Windows Defender/Support",
    metadataTag: "tag.sus_powershell"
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
  v_3 = new RegExp("Engine:command line reported as (?:lowfi|threat):", "i");
  v_4 = new RegExp("Engine:command line reported as (lowfi|threat):\\s*([^\\r\\n]+?\\.exe)\\s*\\(([\\s\\S]*)\\)\\s*$", "i");
  v_5 = new RegExp("Engine:command line reported as (?:lowfi|threat):[^\\r\\n]*?\\.exe\\s*\\(", "i");
  v_6 = new RegExp("^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}", "");
  v_7 = new RegExp("^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?)", "");
  v_8 = new RegExp("^(?:powershell|pwsh)\\.exe$", "i");
  v_9 = new RegExp("^cmd\\.exe$", "i");
  v_10 = new RegExp("\\/[ck]\\s+[\"']?(?:powershell|pwsh)(?:\\.exe)?\\b", "i");
  v_11 = new RegExp("(?:^|[\\\\/\"'\\s])(?:powershell|pwsh)(?:\\.exe)?(?=\\s|$)", "i");
  eynlxsp = new RegExp("(?:^|\\s)[-\\/](?:Command|c|File|f)\\b", "i");
  v_12 = new RegExp("(?:Command|c)$", "i");
  v_13 = new RegExp("-(?:EncodedCommand|enc|ec|e)(?=\\s|$)", "i");
  v_14 = new RegExp("\\/MPLog-[^/]+\\.log(?:\\.bak)?$", "i");
  v_15 = new RegExp("\\b(?:iex|Invoke-Expression)(?:\\s+-Command)?\\s*\\(?\\s*$", "i");
  v_16 = new RegExp("\\x00", "g");
  v_17 = new RegExp("\\b(?:DownloadString|DownloadData|DownloadFile(?:Async)?|OpenRead|Invoke-WebRequest|Invoke-RestMethod|iwr|irm|Start-BitsTransfer|Resume-BitsTransfer|WebClient|HttpClient|HttpWebRequest|WebRequest|WinHttpRequest|curl(?:\\.exe)?|wget(?:\\.exe)?)\\b", "i");
  v_18 = new RegExp("\\bcertutil(?:\\.exe)?\\b[^\\r\\n]{0,120}?-(?:urlcache|split)\\b", "i");
  v_19 = new RegExp("\\b(?:Invoke-Expression|iex)\\b", "i");
  v_20 = new RegExp("\\b(?:FromBase64String|DeflateStream|GZipStream)\\b", "i");
  v_21 = new RegExp("\\b(?:Assembly\\]::Load|Assembly\\.Load|Reflection\\.Assembly\\]::Load)\\b", "i");
  v_22 = new RegExp("\\b(?:VirtualAlloc(?:Ex)?|NtAllocateVirtualMemory|ZwAllocateVirtualMemory)\\b", "i");
  v_23 = new RegExp("\\b(?:WriteProcessMemory|NtWriteVirtualMemory|ZwWriteVirtualMemory|Marshal\\.Copy)\\b", "i");
  v_24 = new RegExp("\\b(?:CreateRemoteThread|NtCreateThreadEx|ZwCreateThreadEx|RtlCreateUserThread|CreateThread|QueueUserAPC)\\b", "i");
  v_25 = new RegExp("\\b(?:GetProcAddress|GetDelegateForFunctionPointer|DllImport|DefinePInvokeMethod)\\b", "i");
  v_26 = new RegExp("\\b(?:Add|Set)-MpPreference\\b", "i");
  v_27 = new RegExp("-Exclusion(?:Path|Process|Extension|IpAddress)\\b", "i");
  v_28 = new RegExp("-Disable(?:RealtimeMonitoring|BehaviorMonitoring|ScriptScanning|IOAVProtection|BlockAtFirstSeen|IntrusionPreventionSystem)\\s+(?:\\$?true|1)\\b", "i");
  v_29 = new RegExp("\\bMpCmdRun(?:\\.exe)?\\b[^\\r\\n]{0,300}?-AddExclusion\\b", "i");
  v_30 = new RegExp("\\b(?:Stop-Service|Set-Service|sc(?:\\.exe)?\\s+(?:stop|config))\\b", "i");
  v_31 = new RegExp("\\b(?:WinDefend|WdNisSvc|Sense|SecurityHealthService)\\b", "i");
  v_32 = new RegExp("\\b(?:Set-ItemProperty|New-ItemProperty|reg(?:\\.exe)?\\s+add)\\b", "i");
  v_33 = new RegExp("Windows[\\\\ ]Defender", "i");
  v_34 = new RegExp("\\b(?:DisableAntiSpyware|DisableAntiVirus|DisableRealtimeMonitoring)\\b", "i");
  v_35 = new RegExp("(?:-Value\\s+|\\/d\\s+|=\\s*)(?:['\"]?1['\"]?|\\$?true)(?=\\s|;|$)", "i");
  v_36 = new RegExp("\\bTamperProtection\\b", "i");
  v_37 = new RegExp("(?:-Value\\s+|\\/d\\s+|=\\s*)(?:['\"]?0['\"]?|\\$?false)(?=\\s|;|$)", "i");
  v_38 = new RegExp("\\b(?:Clear-EventLog|Clear-WinEvent|Remove-EventLog)\\b|\\bwevtutil(?:\\.exe)?\\s+(?:cl|clear-log)\\b", "i");
  v_39 = new RegExp("\\b(?:EventLogSession|Win32_NTEventlogFile)\\b", "i");
  v_40 = new RegExp("\\b(?:ClearLog|ClearEventLog)\\b", "i");
  v_41 = new RegExp("\\bClear-History\\b", "i");
  v_42 = new RegExp("\\b(?:Remove-Item|rm|del)\\b", "i");
  v_43 = new RegExp("\\b(?:ConsoleHost_history(?:\\.txt)?|HistorySavePath)\\b", "i");
  v_44 = new RegExp("\\bamsiInitFailed\\b", "i");
  v_45 = new RegExp("\\b(?:EnableScriptBlockLogging|EnableModuleLogging|EnableTranscripting|LogPipelineExecutionDetails)\\b", "i");
  v_46 = new RegExp("\\b(?:OpenProcess|ReadProcessMemory)\\b", "i");
  v_47 = new RegExp("\\bOpenProcessToken\\b", "i");
  v_48 = new RegExp("\\b(?:DuplicateTokenEx|AdjustTokenPrivileges)\\b", "i");
  v_49 = new RegExp("\\bGetAsyncKeyState\\b", "i");
  v_50 = new RegExp("\\b(?:GetKeyboardState|GetForegroundWindow)\\b", "i");
  v_51 = new RegExp("\\b(?:CREATE_SUSPENDED|NtUnmapViewOfSection|ZwUnmapViewOfSection)\\b", "i");
  v_52 = new RegExp("\\bSetThreadContext\\b", "i");
  v_53 = new RegExp("\\bResumeThread\\b", "i");
  yukTiv = new RegExp("\\bAdd-Type\\b", "i");
  v_54 = new RegExp("\\b(?:DllImport|DefinePInvokeMethod)\\b", "i");
  v_55 = new RegExp("\\b(?:VirtualProtect(?:Ex)?|GetProcAddress|AmsiScanBuffer|EtwEventWrite)\\b", "i");
  v_56 = new RegExp("\\bGetProcAddress\\b", "i");
  v_57 = new RegExp("\\bGetDelegateForFunctionPointer\\b", "i");
  v_58 = new RegExp("\\b(?:AmsiScanBuffer|AmsiScanString|AmsiOpenSession|amsiContext|amsiSession|EtwEventWrite|PSEtwLogProvider)\\b", "i");
  v_59 = new RegExp("\\b(?:VirtualProtect(?:Ex)?|Marshal\\.Copy|GetField|SetValue)\\b", "i");
  v_60 = new RegExp("\\bschtasks(?:\\.exe)?\\s+\\/create\\b|\\bsc(?:\\.exe)?\\s+create\\b", "i");
  AmtjYa = new RegExp("\\b(?:Set-ItemProperty|New-ItemProperty)\\b", "i");
  v_61 = new RegExp("CurrentVersion\\\\Run(?:Once)?\\b", "i");
  v_62 = new RegExp("\\bCommandLineEventConsumer\\b", "i");
  QSEHGS = new RegExp("\\b__EventFilter\\b", "i");
  v_63 = new RegExp("\\b(?:mshta|regsvr32|rundll32)(?:\\.exe)?\\b", "i");
  v_64 = new RegExp("(?:https?:\\/\\/|javascript:|\\/i:https?:)", "i");
  v_65 = new RegExp("-(?:w|window|windowstyle)\\s+(?:hidden|1)\\b", "i");
  bLqaiAt = new RegExp("\\bVirtualProtect(?:Ex)?\\b", "i");
  v_66 = new RegExp("\\b(?:OpenProcess|ReadProcessMemory|SetThreadContext|ResumeThread|SuspendThread|MiniDumpWriteDump)\\b", "i");
  v_67 = new RegExp("\\b(?:OpenProcessToken|DuplicateTokenEx|AdjustTokenPrivileges|GetAsyncKeyState|GetKeyboardState)\\b", "i");
  v_68 = new RegExp("\\b(?:Add-Type|GetField|BindingFlags|NonPublic)\\b", "i");
  v_69 = new RegExp("\\b(?:AmsiUtils|AmsiScanBuffer|AmsiScanString|AmsiOpenSession|amsiContext|amsiSession|EtwEventWrite|PSEtwLogProvider)\\b", "i");
  v_70 = new RegExp("\\b(?:ScriptBlockLogging|EnableModuleLogging|EnableTranscripting|cachedGroupPolicySettings)\\b", "i");
  v_71 = new RegExp("\\b(?:Add|Remove|Set)-MpPreference\\b", "i");
  v_72 = new RegExp("\\b(?:Register-ScheduledTask|New-ScheduledTask|New-Service|CommandLineEventConsumer|CurrentVersion\\\\Run(?:Once)?)\\b", "i");
  v_73 = "rule SUS_POWERSHELL_COMMAND { strings: $a = /Engine:command line reported as (lowfi|threat):[^\\r\\n]{0,600}(powershell|pwsh)(\\.exe)?/ nocase ascii wide condition: $a }";
  v_74 = "Engine:command line reported as ";
  v_75 = time() + 120;
  v_76 = false;
  v_77 = {};
  v_78 = 0;
  v_79 = 0;
  v_80 = 0;
  v_81 = 0;
  v_82 = Object.create(null);
  v_83 = 0;
  v_84 = 0;
  v_85 = 400000;
  v_86 = [];
  v_87 = Object.create(null);
  v_88 = Object.create(null);
  v_89 = 0;
  function func_6(arg1, arg2, arg3) {
    return func_2(arg1).replace(new RegExp("\\\\", "g"), "/").replace(new RegExp("^\\/\\/?\\?\\/", ""), "");
  }
  function func_7(arg1_2, arg2_2, arg3_2, arg4) {
    arg4 = func_6(arg1_2).split("/");
    return arg4[arg4.length - 1] || "unknown";
  }
  function func_8(arg1_3, arg2_3, arg3_3, arg4_2) {
    if (v_89 >= 30) {
      return;
    }
    v_89 += 1;
    v_88[("000" + v_89).slice(-3) + " | " + arg1_3] = func_2(arg2_3);
  }
  function func_9(arg1_4) {
    var v_116, v_117, v_118;
    if (func()) {
      throw v_77;
    }
    v_116 = func_6(arg1_4);
    v_117 = v_116.toLowerCase();
    if (!v_14.test(v_116) || v_87[v_117]) {
      return;
    }
    v_87[v_117] = true;
    v_118 = 0;
    try {
      v_118 = Number(lastWrite(v_116)) || 0;
    } catch (err_2) {
      v_118 = 0;
    }
    v_86.push({
      path: v_116,
      modifiedAt: v_118
    });
  }
  function func_10(arg1_5, arg2_4, arg3_4, arg4_3) {
    arg4_3 = v_4.exec(arg1_5);
    if (!arg4_3) {
      return null;
    }
    return {
      mpLogAssessment: arg4_3[1].toUpperCase(),
      process: func_2(arg4_3[2]),
      command: func_2(arg4_3[3])
    };
  }
  function func_11(arg1_6, arg2_5, arg3_5, arg4_4, arg5, arg6) {
    arg3_5 = arg1_6[arg2_5];
    arg4_4 = func_10(arg3_5);
    arg5 = arg2_5;
    if (!arg4_4 && v_5.test(arg3_5)) {
      while (arg5 + 1 < arg1_6.length && arg5 - arg2_5 < 511) {
        if ((arg5 & 31) === 0 && func()) {
          break;
        }
        arg6 = arg1_6[arg5 + 1];
        if (v_6.test(arg6) || arg3_5.length + arg6.length + 1 > 65536) {
          break;
        }
        arg3_5 += "\n" + arg6;
        arg5 += 1;
      }
      arg4_4 = func_10(arg3_5);
    }
    return {
      parsedCommand: arg4_4,
      lineText: arg3_5,
      endIndex: arg5
    };
  }
  function func_12(arg1_7, arg2_6, arg3_6, arg4_5) {
    arg4_5 = func_7(arg1_7.process);
    if (v_8.test(arg4_5)) {
      return true;
    }
    return v_9.test(arg4_5) && v_10.test(arg1_7.command);
  }
  function func_13(arg1_8, arg2_7, arg3_7, arg4_6, arg5_2, arg6_2, arg7, arg8, arg9, arg10, arg11, arg12, arg13, eynlxsp_3, arg15, arg16, arg17, arg18, arg19, arg20, arg21) {
    arg5_2 = -1;
    arg6_2 = -1;
    if (arg2_7.commandOptionEnd >= 0) {
      arg7 = arg2_7.commandOptionEnd;
      while (arg7 < arg1_8.length && arg1_8.charCodeAt(arg7) <= 32) {
        arg7 += 1;
      }
      arg8 = arg1_8.length - 1;
      while (arg8 > arg7 && arg1_8.charCodeAt(arg8) <= 32) {
        arg8 -= 1;
      }
      arg9 = arg1_8.charAt(arg7);
      if ((arg9 === "'" || arg9 === "\"") && arg1_8.charAt(arg8) === arg9 && arg8 > arg7) {
        arg5_2 = arg7;
        arg6_2 = arg8;
      }
    }
    arg10 = "";
    arg11 = false;
    arg12 = "";
    arg13 = false;
    eynlxsp_3 = [];
    arg15 = arg1_8.length;
    for (arg16 = 0; arg16 < arg15; arg16 += 1) {
      arg17 = arg1_8.charAt(arg16);
      if (arg16 === arg5_2 || arg16 === arg6_2) {
        eynlxsp_3.push(" ");
        continue;
      }
      if (arg12) {
        if (arg17 === arg12 && arg1_8.charAt(arg16 + 1) === "@") {
          arg12 = "";
          arg13 = false;
          eynlxsp_3.push("  ");
          arg16 += 1;
        } else {
          eynlxsp_3.push(arg13 ? arg17 : " ");
        }
        continue;
      }
      if (!arg10 && arg17 === "@" && (arg1_8.charAt(arg16 + 1) === "'" || arg1_8.charAt(arg16 + 1) === "\"")) {
        arg12 = arg1_8.charAt(arg16 + 1);
        arg18 = eynlxsp_3.length;
        arg19 = arg18 > 80 ? arg18 - 80 : 0;
        arg13 = v_15.test(eynlxsp_3.slice(arg19).join(""));
        eynlxsp_3.push("  ");
        arg16 += 1;
        continue;
      }
      if (arg10) {
        if (arg10 === "'" && arg17 === "'" && arg1_8.charAt(arg16 + 1) === "'" || arg10 === "\"" && arg17 === String.fromCharCode(96) && arg16 + 1 < arg15) {
          eynlxsp_3.push(arg11 ? arg1_8.slice(arg16, arg16 + 2) : "  ");
          arg16 += 1;
          continue;
        }
        if (arg17 === arg10) {
          arg10 = "";
          arg11 = false;
          eynlxsp_3.push(" ");
        } else {
          eynlxsp_3.push(arg11 ? arg17 : " ");
        }
      } else {
        if (arg17 === "'" || arg17 === "\"") {
          arg20 = eynlxsp_3.length;
          arg21 = arg20 > 80 ? arg20 - 80 : 0;
          arg11 = v_15.test(eynlxsp_3.slice(arg21).join(""));
          arg10 = arg17;
          eynlxsp_3.push(" ");
        } else {
          eynlxsp_3.push(arg17);
        }
      }
    }
    return eynlxsp_3.join("");
  }
  function func_14(arg1_9, arg2_8, arg3_8, arg4_7, arg5_3, arg6_3, arg7_2, arg8_2, arg9_2, arg10_2, arg11_2, arg12_2, arg13_2, eynlxsp_4) {
    arg4_7 = [];
    arg5_3 = [];
    arg6_3 = [];
    arg7_2 = v_17.test(arg1_9) || v_18.test(arg1_9);
    arg8_2 = v_19.test(arg1_9);
    arg9_2 = v_20.test(arg1_9);
    arg10_2 = v_21.test(arg1_9);
    arg11_2 = v_22.test(arg1_9);
    arg12_2 = v_23.test(arg1_9);
    arg13_2 = v_24.test(arg1_9);
    eynlxsp_4 = v_25.test(arg1_9);
    if (v_26.test(arg1_9) && (v_27.test(arg1_9) || v_28.test(arg1_9))) {
      arg4_7.push("Defender-Schutzänderung");
    }
    if (v_29.test(arg1_9)) {
      arg4_7.push("Defender-Ausschluss");
    }
    if (v_30.test(arg1_9) && v_31.test(arg1_9)) {
      arg4_7.push("Defender-Dienständerung");
    }
    if (v_32.test(arg1_9) && v_33.test(arg1_9) && (v_34.test(arg1_9) && v_35.test(arg1_9) || v_36.test(arg1_9) && v_37.test(arg1_9))) {
      arg4_7.push("Defender-Registryänderung");
    }
    if (v_38.test(arg1_9) || v_39.test(arg1_9) && v_40.test(arg1_9)) {
      arg4_7.push("Ereignisprotokoll-Eingriff");
    }
    if (v_41.test(arg1_9) || v_42.test(arg1_9) && v_43.test(arg1_9)) {
      arg4_7.push("PowerShell-Verlaufslöschung");
    }
    if (v_44.test(arg1_9)) {
      arg4_7.push("AMSI-Statusänderung");
    }
    if (v_32.test(arg1_9) && v_45.test(arg1_9) && v_37.test(arg1_9)) {
      arg4_7.push("PowerShell-Logging deaktiviert");
    }
    if (arg7_2 && arg8_2) {
      arg5_3.push("Download und dynamische Ausführung");
    }
    if (arg9_2 && (arg8_2 || arg10_2 || arg11_2 && arg13_2)) {
      arg5_3.push("Dekodierter In-Memory-Payload");
    }
    if (arg11_2 && arg12_2 && arg13_2) {
      arg5_3.push("Speicherladung und Threadstart");
    }
    if (v_46.test(arg1_9) && arg12_2 && arg13_2) {
      arg5_3.push("Remote-Prozessmanipulation");
    }
    if (v_47.test(arg1_9) && v_48.test(arg1_9)) {
      arg5_3.push("Tokenmanipulation");
    }
    if (v_49.test(arg1_9) && v_50.test(arg1_9)) {
      arg5_3.push("Tastatureingabe-API-Kombination");
    }
    if (v_51.test(arg1_9) && v_52.test(arg1_9) && v_53.test(arg1_9)) {
      arg5_3.push("Process Hollowing");
    }
    if (yukTiv.test(arg1_9) && v_54.test(arg1_9) && (arg11_2 || arg12_2 || arg13_2 || v_55.test(arg1_9))) {
      arg5_3.push("Native Interop mit Eingriffs-API");
    }
    if (v_56.test(arg1_9) && v_57.test(arg1_9)) {
      arg5_3.push("Dynamische API-Auflösung");
    }
    if (v_58.test(arg1_9) && v_59.test(arg1_9)) {
      arg5_3.push("AMSI-/ETW-Patchkontext");
    }
    if (v_60.test(arg1_9) || AmtjYa.test(arg1_9) && v_61.test(arg1_9) || v_62.test(arg1_9) && QSEHGS.test(arg1_9)) {
      arg5_3.push("Persistenzänderung");
    }
    if (v_63.test(arg1_9) && v_64.test(arg1_9)) {
      arg5_3.push("LOLBin mit Remote-/Skriptziel");
    }
    if (v_65.test(arg1_9)) {
      arg6_3.push("Verdeckter Start");
    }
    if (arg7_2) {
      arg6_3.push("Download");
    }
    if (arg8_2) {
      arg6_3.push("Dynamische Ausführung");
    }
    if (arg9_2) {
      arg6_3.push("Payload-Dekodierung");
    }
    if (arg10_2) {
      arg6_3.push("Assembly-Laden");
    }
    if (arg11_2 || bLqaiAt.test(arg1_9)) {
      arg6_3.push("Speicherallokation/-schutz");
    }
    if (arg12_2 || arg13_2) {
      arg6_3.push("Prozess-/Speicher-API");
    }
    if (v_66.test(arg1_9)) {
      arg6_3.push("Prozesszugriff");
    }
    if (v_67.test(arg1_9)) {
      arg6_3.push("Token-/Tastatur-API");
    }
    if (eynlxsp_4 || v_68.test(arg1_9)) {
      arg6_3.push("Reflection/Interop");
    }
    if (v_69.test(arg1_9)) {
      arg6_3.push("AMSI-/ETW-Bezug");
    }
    if (v_70.test(arg1_9)) {
      arg6_3.push("Logging-Bezug");
    }
    if (v_71.test(arg1_9)) {
      arg6_3.push("Defender-Konfiguration");
    }
    if (v_72.test(arg1_9)) {
      arg6_3.push("Persistenz-Bezug");
    }
    if (arg4_7.length || arg5_3.length) {
      return {
        assessment: "SUS-MUSTER",
        reasons: arg4_7.concat(arg5_3)
      };
    }
    if (arg6_3.length >= 2) {
      return {
        assessment: "SUS-KOMBINATION",
        reasons: arg6_3
      };
    }
    return {
      assessment: arg6_3.length ? "HINWEIS_UNGEPRÜFT" : "",
      reasons: arg6_3
    };
  }
  v_90 = v_2.testMode ? v_2.testMpLogRoot : v_2.defenderSupportPath;
  try {
    walk(v_90, func_9);
  } catch (err_3) {
    if (err_3 !== v_77) {
      func_8("WALK", v_90);
    }
  }
  v_86.sort(function v_119(arg1_10, arg2_9) {
    return arg2_9.modifiedAt - arg1_10.modifiedAt;
  });
  v_91 = 0;
  v_92 = 0;
  for (v_93 = 0; v_93 < v_86.length; v_93 += 1) {
    var v_94, v_95, v_96;
    if (func()) {
      break;
    }
    v_94 = v_86[v_93].path;
    v_95 = 0;
    try {
      v_95 = Number(fileSize(v_94)) || 0;
    } catch (err_4) {
      func_8("SIZE", v_94);
      continue;
    }
    if (v_95 <= 0 || v_95 > 67108864) {
      func_8("SIZE LIMIT 64 MiB", v_94);
      continue;
    }
    v_96 = [];
    try {
      v_96 = yara(v_94, v_73) || [];
    } catch (err_5) {
      func_8("YARA", v_94);
      continue;
    }
    v_91 += 1;
    if (func()) {
      break;
    }
    if (!Array.isArray(v_96) || v_96.indexOf("SUS_POWERSHELL_COMMAND") < 0) {
      continue;
    }
    v_92 += 1;
    try {
      var v_97, EozDgy;
      v_97 = String(readFile(v_94, "utf-8") || "");
      if (func()) {
        break;
      }
      EozDgy = v_97.replace(v_16, "").split(new RegExp("\\r?\\n", ""));
      func_5(v_94, EozDgy);
    } catch (err_6) {
      func_8("READ", v_94);
    }
  }
  if (Object.keys(v_82).length) {
    try {
      metadata(v_2.metadataTag, "1");
    } catch (err_7) {
      func_8("METADATA", v_2.metadataTag);
    }
  }
  if (Object.keys(v_88).length) {
    log("SUS POWERSHELL ERRORS", v_88);
  }
  log("SUS POWERSHELL SCAN", {
    Mode: v_2.testMode ? "TEST" : "DEFENDER SUPPORT",
    MpLogsFound: v_86.length,
    MpLogsScanned: v_91,
    MpLogsWithCommandPrefilter: v_92,
    MaxScanSeconds: 120,
    TimedOut: v_76,
    PowerShellCommandsForReview: v_78,
    PotentiallyDangerousPowerShellCommands: v_79,
    ReviewOnlyPowerShellCommands: v_80,
    EncodedOnlyPowerShellCommands: v_81,
    PowerShellDebugOmittedByEchoLimit: v_84
  });
  log("SUS POWERSHELL DEBUG | COMMANDS", v_82);
}();