// uuid: 83eac1bf-4e61-3fee-636c-617c9b70b91e
// name: g_M | Capture

function func(arg1, arg2, arg3) {
  switch (arg1) {
    case "qN58TuF":
      return arg2 * arg3;
  }
}
return function v() {
  var v_2, v_3, v_4, v_5, v_6, v_7, v_8, v_9, v_10, v_11, v_12, v_13, v_14, v_15, v_16, v_17, v_18, v_19, v_20, v_21, v_22, v_23, v_24, v_25, v_26, v_27, v_xqtdu;
  v_2 = "research-1";
  v_3 = ["C:/ProgramData/NVIDIA Corporation/ShadowPlay/CaptureCore.log", "C:/ProgramData/NVIDIA Corporation/ShadowPlay/CaptureCore.old"];
  v_4 = "tag.nvidia_pc_research";
  v_5 = 40;
  v_6 = 60000;
  v_7 = 10000;
  v_8 = 25;
  v_9 = 600000;
  v_10 = 5000;
  v_11 = 5000;
  v_12 = 14;
  v_13 = 260;
  v_14 = 60;
  v_15 = 30;
  v_16 = 33554432;
  v_17 = 440000;
  v_18 = new RegExp("^(CNTNR|OVERLAY|HELPR|OSCUI)$", "i");
  v_19 = new RegExp("^\\[([^\\]]+)\\]\\[([A-Z])\\]\\[([^:\\]]+):\\s*(\\d+):\\s*(\\d+)\\]\\s?(.*)$", "");
  function func_2(arg1_2, arg2_2, arg3_2, arg4) {
    arg4 = new RegExp("^(\\d{1,2}):(\\d{2}):(\\d{2}):(\\d{2})[:.](\\d{3})$", "").exec(arg1_2);
    return arg4 ? (((+arg4[1] * 24 + +arg4[2]) * 60 + +arg4[3]) * 60 + +arg4[4]) * 1000 + +arg4[5] : null;
  }
  function func_3(arg1_3, arg2_3, arg3_3, arg4_2) {
    arg1_3 = String(arg1_3 == null ? "" : arg1_3).replace(new RegExp("[\\x00\\r\\n]", "g"), " ");
    return arg1_3.length > arg2_3 ? arg1_3.slice(0, arg2_3) + "…" : arg1_3;
  }
  function func_4(arg1_4, arg2_4, arg3_4, arg4_3) {
    arg4_3 = String(arg1_4 || "").replace(new RegExp("\\/", "g"), "\\");
    return arg4_3.slice(arg4_3.lastIndexOf("\\") + 1);
  }
  function lfitze(arg1_5, arg2_5) {
    return arg1_5 === null || arg2_5 === null ? null : arg1_5 - arg2_5;
  }
  function func_5(arg1_6, arg2_6, arg3_5, arg4_4, arg5, arg6, arg7) {
    arg6 = null;
    for (arg7 = 0; arg7 < arg1_6.length; arg7++) {
      if (arg1_6[arg7].line < arg3_5) {
        arg6 = arg1_6[arg7];
      }
    }
    return arg6;
  }
  v_20 = [];
  v_21 = [];
  v_22 = [];
  for (v_23 = 0; v_23 < v_3.length; v_23++) {
    var v_28, v_29, v_30, v_31, v_32, v_33, v_34, v_35, v_36, v_37, v_38, v_39, v_40, v_41, v_42, v_43, v_44, v_45;
    v_28 = v_3[v_23];
    v_29 = v_28.replace(new RegExp("^.*\\/", ""), "");
    v_30 = undefined;
    try {
      var v_46;
      v_46 = Number(fileSize(v_28)) || 0;
      if (v_46 <= 0) {
        v_21.push({
          file: v_29,
          present: false
        });
        continue;
      }
      if (v_46 > v_16) {
        v_20.push(v_29 + ": larger than " + v_16);
        continue;
      }
      v_30 = String(readFile(v_28, "utf-8") || "");
    } catch (err) {
      v_20.push(v_29 + ": " + err);
      continue;
    }
    v_31 = v_30.split("\n");
    v_32 = {
      file: v_29,
      bytes: v_46,
      lines: v_31.length,
      firstTime: null,
      lastTime: null,
      driver: {},
      counts: {
        protectedDetails: 0,
        protectedRefresh: 0,
        emptyApp: 0,
        shortNames: 0,
        dvrStart: 0,
        dvrStop: 0,
        irDisable: 0,
        manualCapture: 0,
        epc: 0,
        sessions: 0
      }
    };
    v_33 = Object.create(null);
    v_34 = [];
    v_35 = Object.create(null);
    v_36 = {
      dvr: [],
      startDvr: [],
      stopDvr: [],
      irDisable: [],
      manual: [],
      capProc: [],
      fullscreen: [],
      gameStart: [],
      appExit: [],
      epc: [],
      allowed: []
    };
    v_37 = [];
    v_38 = [];
    v_39 = Object.create(null);
    v_40 = null;
    v_41 = 0;
    for (v_42 = 0; v_42 < v_31.length; v_42++) {
      var v_47, v_48, v_49, v_50, v_51, v_52, v_53, v_54, v_55, v_56, v_57, v_58, v_59, v_60;
      v_47 = v_31[v_42];
      if (v_47.charCodeAt(0) !== 91) {
        var v_61;
        v_61 = new RegExp("Driver version ([0-9.]+)", "").exec(v_47);
        if (v_61) {
          v_32.driver[v_61[1]] = true;
        }
        continue;
      }
      v_48 = v_19.exec(v_47.replace(new RegExp("\\r$", ""), ""));
      if (!v_48) {
        continue;
      }
      v_49 = func_2(v_48[1]);
      v_50 = v_48[3];
      v_51 = v_48[4];
      v_52 = v_48[5];
      v_53 = v_48[6];
      v_54 = v_42 + 1;
      if (v_49 !== null) {
        var parseIntResult = parseInt(v_48[1], 10);
        if (v_40 !== null && parseIntResult < v_40 - 15) {
          v_41 += func("qN58TuF", 31, 86400000);
        }
        v_40 = parseIntResult;
        v_49 += v_41;
      }
      if (v_49 !== null) {
        if (v_32.firstTime === null) {
          v_32.firstTime = v_48[1];
        }
        v_32.lastTime = v_48[1];
      }
      v_55 = new RegExp("Driver version ([0-9.]+)", "").exec(v_53);
      if (v_55) {
        v_32.driver[v_55[1]] = true;
      }
      if (!v_18.test(v_50)) {
        var v_62, v_63, v_64, v_65, v_66, v_67, v_68;
        v_62 = v_33[v_51];
        if (v_62 && v_62.name !== v_50) {
          v_62 = null;
        }
        v_63 = new RegExp("isGame:\\s*(\\d)", "").exec(v_53);
        if (v_63) {
          v_35[v_51 + "|" + v_50] = {
            isGame: +v_63[1],
            line: v_54
          };
          if (v_62 && v_62.exitLine === null) {
            v_62.games.push(+v_63[1]);
          }
        }
        if (v_53.indexOf("CreateSession_V2: Proxyshim") === 0) {
          var v_69, v_70;
          if (!v_62 || v_62.exitLine !== null) {
            v_62 = v_33[v_51] = {
              name: v_50,
              pid: +v_51,
              firstLine: v_54,
              firstT: v_49,
              creates: [],
              destroys: [],
              games: [],
              profiles: [],
              slots: [],
              uiRedirect: 0,
              uiFullscreen: 0,
              snapshots: 0,
              frame: null,
              borderless: null,
              flip: null,
              surface: [],
              exitLine: null,
              exitT: null,
              lastT: v_49
            };
            v_34.push(v_62);
          }
          v_69 = v_35[v_51 + "|" + v_50];
          if (v_69 && v_62.games.indexOf(v_69.isGame) < 0) {
            v_62.games.push(v_69.isGame);
          }
          v_70 = new RegExp("d3dVersion = (0x[0-9A-Fa-f]+)", "").exec(v_53);
          v_62.creates.push({
            t: v_49,
            line: v_54,
            tid: +v_52,
            d3d: v_70 ? v_70[1] : null
          });
          v_32.counts.sessions++;
        }
        if (!v_62) {
          continue;
        }
        v_62.lastT = v_49;
        if (v_53.indexOf("Profilename =") >= 0) {
          var v_71;
          v_71 = v_53.split("Profilename =")[1].trim();
          if (v_62.profiles.indexOf(v_71) < 0 && v_62.profiles.length < 3) {
            v_62.profiles.push(func_3(v_71, 80));
          }
        }
        if (v_53.indexOf("ShimDestroySession") >= 0) {
          v_62.destroys.push({
            t: v_49,
            line: v_54
          });
        }
        if (new RegExp("ManageSlotLifecycle: Slot \\d+ entered", "").test(v_53)) {
          v_62.slots.push({
            t: v_49,
            line: v_54
          });
        }
        v_64 = new RegExp("ProcessUIRedirection:.*fullscreen=(\\d)", "").exec(v_53);
        if (v_64) {
          v_62.uiRedirect++;
          if (v_64[1] === "1") {
            v_62.uiFullscreen++;
          }
        }
        if (v_53.indexOf("CProxyOverlayClient::Snapshot") >= 0) {
          v_62.snapshots++;
        }
        v_65 = new RegExp("FrameWidth x Height = \\[(\\d+)\\] x \\[(\\d+)\\]", "").exec(v_53);
        if (v_65) {
          v_62.frame = v_65[1] + "x" + v_65[2];
        }
        v_66 = new RegExp("bIsBorderlessMode = (\\d)", "").exec(v_53);
        if (v_66) {
          v_62.borderless = +v_66[1];
        }
        v_67 = new RegExp("bFlip = (\\d)", "").exec(v_53);
        if (v_67) {
          v_62.flip = +v_67[1];
        }
        v_68 = new RegExp("Surface format set to \\[(\\d+)\\]|uiSurfaceFormat = (\\d+)", "").exec(v_53);
        if (v_68) {
          var v_72;
          v_72 = +(v_68[1] || v_68[2]);
          if (v_62.surface.indexOf(v_72) < 0 && v_62.surface.length < 4) {
            v_62.surface.push(v_72);
          }
        }
        continue;
      }
      v_56 = null;
      if (v_53.indexOf("Protected Content is running by PID:") >= 0) {
        var execResult = new RegExp("Protected Content is running by PID:\\s*(\\d+)(?:\\s+App:(.*))?$", "").exec(v_53);
        if (execResult) {
          v_56 = {
            kind: "details",
            pid: +execResult[1],
            app: func_3((execResult[2] || "").trim(), 400)
          };
        }
      } else {
        if (v_53.indexOf("PC is running by PID:") >= 0) {
          var v_73;
          v_73 = new RegExp("PC is running by PID:\\s*(\\d+)\\s+App:(.*?)\\s+captureproc:\\s*(\\d+)", "").exec(v_53);
          if (v_73) {
            v_56 = {
              kind: "refresh",
              pid: +v_73[1],
              app: func_3(v_73[2].trim(), 400),
              captureproc: +v_73[3]
            };
          }
        }
      }
      if (v_56) {
        v_56.t = v_49;
        v_56.raw = v_48[1];
        v_56.line = v_54;
        v_56.emitter = {
          pid: +v_51,
          tid: +v_52
        };
        v_56.text = v_47;
        if (!v_56.app) {
          v_32.counts.emptyApp++;
        }
        v_32.counts[v_56.kind === "details" ? "protectedDetails" : "protectedRefresh"]++;
        v_38.push(v_56);
        continue;
      }
      v_57 = new RegExp("Protected app short name:\\s*(.*)$", "").exec(v_53);
      if (v_57) {
        var v_74;
        v_32.counts.shortNames++;
        v_74 = v_48[1] + "|" + v_51 + "|" + v_52;
        (v_39[v_74] = v_39[v_74] || []).push({
          name: func_3(v_57[1].trim(), 120),
          line: v_54,
          text: v_47
        });
        continue;
      }
      if (new RegExp("NVFBC_ERROR_PROTECTED_CONTENT|uiErrorType\\[121\\]|dwErrorType\\[121\\]|HandleErrorCB: error\\(0x0*79\\)|IsDVRDisableRequired|StopDVRCapture|DisableIR|DVR Active", "").test(v_53)) {
        v_37.push({
          t: v_49,
          line: v_54,
          pid: +v_51,
          tid: +v_52,
          kind: new RegExp("NVFBC_ERROR_PROTECTED_CONTENT", "").test(v_53) ? "grabProtected" : new RegExp("uiErrorType\\[121\\]", "").test(v_53) ? "handleError121" : new RegExp("dwErrorType\\[121\\]", "").test(v_53) ? "onError121" : new RegExp("HandleErrorCB", "").test(v_53) ? "errorCB79" : new RegExp("IsDVRDisableRequired YES", "").test(v_53) ? "dvrDisableRequired" : new RegExp("IsDVRDisableRequired", "").test(v_53) ? "dvrDisableCheck" : new RegExp("StopDVRCapture", "").test(v_53) ? "stopDvr" : new RegExp("DisableIR", "").test(v_53) ? "irAutoDisable" : new RegExp("DVR Active = true", "").test(v_53) ? "dvrOn" : "dvrOff",
          text: v_47
        });
      }
      if (new RegExp("DVR Active = (true|false)", "").test(v_53)) {
        v_36.dvr.push({
          t: v_49,
          line: v_54,
          on: new RegExp("true", "").test(v_53)
        });
      }
      if (v_53.indexOf("StartDVRCapture") >= 0 || v_53.indexOf("EvaluateAutoDVRStart: Starting") >= 0) {
        v_36.startDvr.push({
          t: v_49,
          line: v_54
        });
        v_32.counts.dvrStart++;
      }
      if (v_53.indexOf("StopDVRCapture") >= 0) {
        v_36.stopDvr.push({
          t: v_49,
          line: v_54
        });
        v_32.counts.dvrStop++;
      }
      if (v_53.indexOf("DisableIR") >= 0) {
        v_36.irDisable.push({
          t: v_49,
          line: v_54
        });
        v_32.counts.irDisable++;
      }
      if (v_53.indexOf("StartManualCapture") >= 0) {
        v_36.manual.push({
          t: v_49,
          line: v_54
        });
        v_32.counts.manualCapture++;
      }
      v_58 = new RegExp("SetCaptureProcess: Capture process changed from (\\d+) to (\\d+)", "").exec(v_53);
      if (v_58) {
        v_36.capProc.push({
          t: v_49,
          line: v_54,
          from: +v_58[1],
          to: +v_58[2]
        });
      }
      v_59 = new RegExp("GetFullscreenState: OUT\\([^)]*\\) wxh\\[(\\d+) x (\\d+)\\] process\\[([^\\]]*)\\] dwm\\[(\\d)\\] borderless\\[(\\d)\\] fullscreen\\[(\\d)\\]", "").exec(v_53);
      if (v_59) {
        var v_75, sKdkipf;
        v_75 = v_36.fullscreen[v_36.fullscreen.length - 1];
        sKdkipf = {
          t: v_49,
          line: v_54,
          process: func_3(v_59[3], 80),
          size: v_59[1] + "x" + v_59[2],
          borderless: +v_59[5],
          fullscreen: +v_59[6]
        };
        if (!v_75 || v_75.process !== sKdkipf.process || v_75.borderless !== sKdkipf.borderless || v_75.fullscreen !== sKdkipf.fullscreen) {
          v_36.fullscreen.push(sKdkipf);
        }
      }
      if (v_53.indexOf("SendGameStartNotification") >= 0) {
        v_36.gameStart.push({
          t: v_49,
          line: v_54
        });
      }
      v_60 = new RegExp("OnAppExit: Slot\\[\\d+\\] PID\\[(\\d+)\\]", "").exec(v_53);
      if (v_60) {
        var ReEzwZa;
        v_36.appExit.push({
          t: v_49,
          line: v_54,
          pid: +v_60[1]
        });
        ReEzwZa = v_33[v_60[1]];
        if (ReEzwZa && ReEzwZa.exitLine === null) {
          ReEzwZa.exitLine = v_54;
          ReEzwZa.exitT = v_49;
        }
      }
      if (new RegExp("EPC found|WidevineCDM|IsCaptureAllowed", "").test(v_53)) {
        v_36.epc.push({
          t: v_49,
          line: v_54,
          text: func_3(v_53, 160)
        });
        v_32.counts.epc++;
      }
    }
    v_43 = Object.create(null);
    for (v_44 = 0; v_44 < v_34.length; v_44++) {
      var v_76, v_77;
      v_76 = v_34[v_44];
      v_77 = v_43[v_76.name] = v_43[v_76.name] || {
        name: v_76.name,
        pids: 0,
        sessions: 0,
        game: false,
        slot: false
      };
      v_77.pids++;
      v_77.sessions += v_76.creates.length;
      if (v_76.games.indexOf(1) >= 0) {
        v_77.game = true;
      }
      if (v_76.slots.length) {
        v_77.slot = true;
      }
    }
    v_32.processes = Object.keys(v_43).map(function (item) {
      return v_43[item];
    }).sort(function (arg1_7, arg2_7) {
      return arg2_7.sessions - arg1_7.sessions;
    }).slice(0, v_14);
    v_32.driver = Object.keys(v_32.driver);
    v_21.push(v_32);
    for (v_45 = 0; v_45 < v_38.length; v_45++) {
      var v_78, xsvyctK, v_79, v_80, v_81, v_82, v_83, v_84, v_85, v_86, v_87, v_88, v_89, v_90, v_91, v_92, v_93, v_94;
      v_78 = v_38[v_45];
      xsvyctK = v_78.t;
      v_79 = {
        file: v_29,
        line: v_78.line,
        time: v_78.raw,
        kind: v_78.kind,
        pid: v_78.pid,
        app: v_78.app || "(empty App field)",
        appFile: func_4(v_78.app),
        emitter: v_78.emitter
      };
      if (v_78.captureproc !== undefined) {
        v_79.captureproc = v_78.captureproc;
      }
      v_80 = v_78.raw + "|" + v_78.emitter.pid + "|" + v_78.emitter.tid;
      v_81 = v_38.filter(function (item_2) {
        return item_2.raw === v_78.raw && item_2.emitter.tid === v_78.emitter.tid;
      }).length;
      v_79.shortNames = (v_39[v_80] || []).map(function (item_3) {
        return item_3.name;
      });
      v_79.shortNameUnique = v_81 === 1 && v_79.shortNames.length === 1;
      v_82 = {
        grabProtected: 0,
        firstGrabMs: null,
        lastGrabMs: null
      };
      v_83 = [v_78.text];
      (v_39[v_80] || []).forEach(function (item_4) {
        v_83.push(item_4.text);
      });
      for (v_84 = 0; v_84 < v_37.length; v_84++) {
        var v_95 = v_37[v_84],
          v_96;
        v_96 = lfitze(v_95.t, xsvyctK);
        if (v_95.pid !== v_78.emitter.pid || v_96 === null || Math.abs(v_96) > v_10) {
          continue;
        }
        if (v_95.kind === "grabProtected") {
          v_82.grabProtected++;
          if (v_82.firstGrabMs === null) {
            v_82.firstGrabMs = v_96;
          }
          v_82.lastGrabMs = v_96;
        } else {
          if (v_82[v_95.kind] === undefined) {
            v_82[v_95.kind] = v_96;
            if (v_83.length < v_12) {
              v_83.push(v_95.text);
            }
          }
        }
      }
      v_79.chain = v_82;
      v_85 = function (arg1_8) {
        return arg1_8 ? lfitze(arg1_8.t, xsvyctK) : null;
      };
      v_86 = func_5(v_36.fullscreen, xsvyctK, v_78.line);
      v_87 = func_5(v_36.capProc, xsvyctK, v_78.line);
      v_88 = func_5(v_36.dvr, xsvyctK, v_78.line);
      v_79.capture = {
        lastDvrStateBefore: v_88 ? v_88.on ? "on" : "off" : null,
        lastDvrStateMs: v_85(v_88),
        lastDvrStartMs: v_85(func_5(v_36.startDvr, xsvyctK, v_78.line)),
        lastManualCaptureMs: v_85(func_5(v_36.manual, xsvyctK, v_78.line)),
        lastIrDisableMs: v_85(func_5(v_36.irDisable, xsvyctK, v_78.line)),
        lastGameStartMs: v_85(func_5(v_36.gameStart, xsvyctK, v_78.line)),
        foreground: v_86 ? {
          process: v_86.process,
          size: v_86.size,
          borderless: v_86.borderless,
          fullscreen: v_86.fullscreen,
          ms: v_85(v_86)
        } : null,
        captureProcess: v_87 ? {
          from: v_87.from,
          to: v_87.to,
          ms: v_85(v_87)
        } : null,
        epc: v_36.epc.filter(function (item_5) {
          var v_106;
          v_106 = lfitze(item_5.t, xsvyctK);
          return v_106 !== null && v_106 <= 0 && v_106 > -3600000;
        }).slice(-3).map(function (item_6) {
          return {
            ms: v_85(item_6),
            text: item_6.text
          };
        })
      };
      v_89 = null;
      for (v_90 = 0; v_90 < v_34.length; v_90++) {
        var v_97;
        v_97 = v_34[v_90];
        if (v_97.pid === v_78.pid && v_97.firstLine < v_78.line && (v_97.exitLine === null || v_97.exitLine > v_97.firstLine)) {
          v_89 = v_97;
        }
      }
      v_91 = function (arg1_9, arg2_8) {
        var v_107;
        v_107 = {
          name: arg1_9.name,
          pid: arg1_9.pid,
          firstSessionMs: lfitze(arg1_9.firstT, xsvyctK),
          lastActivityMs: lfitze(arg1_9.lastT, xsvyctK),
          sessions: arg1_9.creates.length,
          threads: Object.keys(arg1_9.creates.reduce(function (acc, item_7) {
            acc[item_7.tid] = 1;
            return acc;
          }, {})).length,
          isGame: arg1_9.games,
          profile: arg1_9.profiles,
          slotEntered: arg1_9.slots.length,
          aliveAtEvent: function () {
            var v_108, v_109;
            v_108 = arg1_9.creates.filter(function (item_8) {
              return item_8.line < v_78.line;
            });
            v_109 = arg1_9.destroys.filter(function (item_9) {
              return item_9.line < v_78.line;
            });
            if (!v_108.length) {
              return false;
            }
            return !v_109.length || v_109[v_109.length - 1].line < v_108[v_108.length - 1].line;
          }(),
          exitMs: arg1_9.exitT !== null ? lfitze(arg1_9.exitT, xsvyctK) : null
        };
        if (arg2_8) {
          v_107.creates = arg1_9.creates.slice(0, 12).map(function (item_10) {
            return {
              ms: lfitze(item_10.t, xsvyctK),
              tid: item_10.tid,
              d3d: item_10.d3d
            };
          });
          v_107.destroysMs = arg1_9.destroys.slice(0, 12).map(function (item_11) {
            return lfitze(item_11.t, xsvyctK);
          });
          v_107.slotsMs = arg1_9.slots.slice(0, 6).map(function (item_12) {
            return lfitze(item_12.t, xsvyctK);
          });
          v_107.uiRedirect = arg1_9.uiRedirect;
          v_107.uiFullscreen = arg1_9.uiFullscreen;
          v_107.snapshots = arg1_9.snapshots;
          v_107.frame = arg1_9.frame;
          v_107.borderless = arg1_9.borderless;
          v_107.flip = arg1_9.flip;
          v_107.surface = arg1_9.surface;
          v_107.nameMatchesApp = !v_78.app || func_4(v_78.app).toLowerCase().replace(new RegExp("\\.exe$", ""), "") === arg1_9.name.toLowerCase();
        }
        return v_107;
      };
      v_79.target = v_89 ? v_91(v_89, true) : null;
      if (v_89) {
        v_89.creates.forEach(function (item_13) {
          var lfitzeResult = lfitze(item_13.t, xsvyctK);
          if (lfitzeResult !== null && Math.abs(lfitzeResult) <= 2000 && v_83.length < v_12) {
            v_83.push(v_31[item_13.line - 1]);
          }
        });
      }
      v_92 = v_89 ? v_89.name.toLowerCase() : func_4(v_78.app).toLowerCase().replace(new RegExp("\\.exe$", ""), "");
      v_79.siblings = v_34.filter(function (item_14) {
        return item_14 !== v_89 && item_14.name.toLowerCase() === v_92 && item_14.firstLine < v_78.line + 2000;
      }).slice(-8).map(function (item_15) {
        return v_91(item_15, false);
      });
      v_93 = [];
      for (v_94 = 0; v_94 < v_34.length; v_94++) {
        var v_98, v_99, v_100, v_101, v_102;
        v_98 = v_34[v_94];
        if (v_98 === v_89 || v_98.name.toLowerCase() === v_92) {
          continue;
        }
        v_99 = v_98.creates.some(function (item_16) {
          var lfitzeResult_2 = lfitze(item_16.t, xsvyctK);
          return lfitzeResult_2 !== null && lfitzeResult_2 >= -v_6 && lfitzeResult_2 <= v_7;
        }) || v_98.slots.some(function (item_17) {
          var lfitzeResult_3 = lfitze(item_17.t, xsvyctK);
          return lfitzeResult_3 !== null && lfitzeResult_3 >= -v_6 && lfitzeResult_3 <= v_7;
        });
        v_100 = v_91(v_98, false);
        v_101 = v_100.aliveAtEvent && v_100.lastActivityMs !== null && v_100.lastActivityMs >= -v_9;
        if (!v_99 && !v_101) {
          continue;
        }
        v_102 = null;
        v_98.creates.forEach(function (item_18) {
          var lfitzeResult_4 = lfitze(item_18.t, xsvyctK);
          if (lfitzeResult_4 !== null && (v_102 === null || Math.abs(lfitzeResult_4) < Math.abs(v_102))) {
            v_102 = lfitzeResult_4;
          }
        });
        v_100.nearestSessionMs = v_102;
        v_100.inWindow = v_99;
        v_93.push(v_100);
      }
      v_93.sort(function (arg1_10, arg2_9) {
        return Math.abs(arg1_10.nearestSessionMs === null ? 1000000000000000 : arg1_10.nearestSessionMs) - Math.abs(arg2_9.nearestSessionMs === null ? 1000000000000000 : arg2_9.nearestSessionMs);
      });
      v_79.nearbyCount = v_93.length;
      v_79.nearby = v_93.slice(0, v_8);
      v_79.others = v_38.filter(function (item_19) {
        var lfitzeResult_5 = lfitze(item_19.t, xsvyctK);
        return item_19 !== v_78 && lfitzeResult_5 !== null && Math.abs(lfitzeResult_5) <= v_11;
      }).slice(0, 10).map(function (item_20) {
        return {
          ms: lfitze(item_20.t, xsvyctK),
          pid: item_20.pid,
          app: item_20.app || "(empty)",
          kind: item_20.kind
        };
      });
      v_79.raw = v_83.slice(0, v_12).map(function (item_21) {
        return func_3(item_21, v_13);
      });
      v_79._order = (v_23 === 0 ? 1000000000000 : 0) + v_78.line;
      v_22.push(v_79);
    }
  }
  v_22.sort(function (arg1_11, arg2_10) {
    return arg2_10._order - arg1_11._order;
  });
  v_24 = Math.max(0, v_22.length - v_5);
  v_25 = v_22.slice(0, v_5);
  v_25.forEach(function (item_22) {
    delete item_22._order;
  });
  v_26 = {};
  if (typeof processInfo === "function") {
    var v_103;
    v_103 = {};
    v_25.forEach(function (item_23) {
      v_103[item_23.pid] = true;
    });
    Object.keys(v_103).slice(0, 25).forEach(function (item_24) {
      try {
        var v_110, v_111, v_112;
        v_110 = processInfo(Number(item_24));
        if (!v_110 || !v_110.name) {
          return;
        }
        v_111 = [];
        (v_110.modules || []).forEach(function (item_25) {
          var stringResult = String(item_25 && (item_25.path || item_25.name) || item_25);
          if (!new RegExp("^[a-z]:\\\\windows\\\\", "i").test(stringResult) && v_111.length < v_15) {
            v_111.push(func_3(stringResult, 200));
          }
        });
        v_112 = null;
        try {
          var v_113;
          v_113 = processInfo(Number(v_110.parent_id));
          v_112 = v_113 && v_113.name || null;
        } catch (err_2) {}
        v_26[item_24] = {
          name: v_110.name,
          exe: func_3(v_110.exe, 300),
          cmd: func_3(v_110.command_line, 300),
          start: v_110.start_time,
          parent: v_110.parent_id,
          parentName: v_112,
          title: func_3(v_110.window_title, 120),
          visible: v_110.is_visible,
          foreground: v_110.is_foreground,
          user: v_110.username,
          modules: (v_110.modules || []).length,
          nonWindowsModules: v_111
        };
      } catch (err_3) {
        v_20.push("processInfo " + item_24 + ": " + err_3);
      }
    });
  } else {
    v_26 = "processInfo not available";
  }
  v_27 = {
    version: v_2,
    files: v_21,
    eventsTotal: v_22.length,
    eventsDropped: v_24,
    events: v_25,
    live: v_26,
    errors: v_20
  };
  function func_6(arg1_12) {
    return JSON.stringify(arg1_12).length;
  }
  v_xqtdu = 0;
  while (func_6(v_27) > v_17 && v_xqtdu++ < 200) {
    var v_104 = null,
      v_105;
    for (v_105 = v_25.length - 1; v_105 >= 0; v_105--) {
      if (v_25[v_105].raw && v_25[v_105].raw.length) {
        v_104 = v_25[v_105];
        break;
      }
    }
    if (v_104) {
      v_104.raw = [];
      continue;
    }
    for (v_105 = v_25.length - 1; v_105 >= 0; v_105--) {
      if (v_25[v_105].nearby && v_25[v_105].nearby.length > 5) {
        v_104 = v_25[v_105];
        break;
      }
    }
    if (v_104) {
      v_104.nearby = v_104.nearby.slice(0, 5);
      continue;
    }
    if (v_25.length > 1) {
      v_25.pop();
      v_27.eventsDropped++;
      continue;
    }
    break;
  }
  try {
    if (v_22.length && typeof metadata === "function") {
      metadata(v_4, "1");
    }
  } catch (err_4) {
    v_20.push("metadata: " + err_4);
  }
  try {
    if (typeof log === "function") {
      log("NVIDIA PROTECTED RESEARCH", v_27);
    }
  } catch (err_5) {}
  return v_27;
}();