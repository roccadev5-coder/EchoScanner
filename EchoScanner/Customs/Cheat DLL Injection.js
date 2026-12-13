// uuid: 5c64ebf7-e726-4552-ab4d-763beba03f9e
// name: no bad grades

function func(...args) {
  var [item, item_2] = args;
  const v = item?.command_line || "",
    parts = v.match(new RegExp("-s\\s+(\\S+)", "i"));
  if (parts) {
    return [parts[1]];
  }
  const list_7 = [];
  for (const key in obj_2) {
    if (item_2.has(key)) {
      list_7.push(obj_2[key]);
    }
  }
  if (list_7.length) {
    return list_7;
  }
  const parts_2 = v.match(new RegExp("-k\\s+(\\S+)", "i"));
  if (parts_2) {
    return ["grupo:" + parts_2[1]];
  }
  return ["desconhecido"];
}
const text = "gasVxkGpxCcv",
  flag = false,
  fn = (arg1, arg2) => {
    let text_2 = "";
    for (let num_2 = 0; num_2 < arg1.length; num_2++) {
      let text_3 = (arg1.charCodeAt(num_2) ^ arg2.charCodeAt(num_2 % arg2.length)).toString(16);
      text_2 += ("00" + text_3).slice(-2);
    }
    return text_2;
  },
  fn_2 = arg1_2 => {
    flag ? log(arg1_2) : log(fn(arg1_2, text));
  },
  auvgbmK = [0, 4],
  list = ["code.exe"],
  num = 20,
  list_2 = ["d3dx11_43.dll", "normaliz.dll"],
  list_3 = ["d3dx11_43.dll", "normaliz.dll"],
  obj = {
    ["steam.exe"]: ["xinput1_4.dll"],
    ["cortana.exe"]: ["normaliz.dll"],
    ["ccleaner.exe"]: ["normaliz.dll"],
    ["ccleaner_service.exe"]: ["normaliz.dll"],
    ["hostappserviceupdater.exe"]: ["normaliz.dll"],
    ["microsoft.photos.exe"]: ["normaliz.dll"],
    ["officeclicktorun.exe"]: ["normaliz.dll"],
    ["igcc.exe"]: ["normaliz.dll"],
    ["nortonui.exe"]: ["normaliz.dll"],
    ["nlltoolssvc.exe"]: ["normaliz.dll"],
    ["museauthservice.exe"]: ["normaliz.dll"],
    ["sdxhelper.exe"]: ["normaliz.dll"],
    ["avastui.exe"]: ["normaliz.dll"],
    ["wpcmon.exe"]: ["normaliz.dll"],
    ["aswtoolssvc.exe"]: ["normaliz.dll"],
    ["calculatorapp.exe"]: ["normaliz.dll"],
    ["mstsc.exe"]: ["normaliz.dll"],
    ["skypeapp.exe"]: ["normaliz.dll"],
    ["systemsettings.exe"]: ["normaliz.dll"],
    ["winstore.app.exe"]: ["normaliz.dll"],
    ["onedrive.exe"]: ["normaliz.dll"]
  },
  set = new Set(["applicationframehost.exe", "ctfmon.exe", "discord.exe", "discordcanary.exe", "fontdrvhost.exe", "dwm.exe", "lsass.exe", "systemsettingsbroker.exe", "nvdisplay.container.exe", "runtimebroker.exe", "smss.exe", "steam.exe", "gameoverlayui64.exe", "steamservice.exe", "steamwebhelper.exe", "sihost.exe", "taskhostw.exe"]),
  Zacswt = new Set(["discord.exe", "discordcanary.exe", "msedge.exe"]),
  set_2 = new Set(["d3dx11_43.dll", "vcruntime140.dll", "vcruntime140_1.dll"]),
  set_3 = new Set(["d3dx11_43.dll", "xinput1_4.dll"]),
  vKyFoa = "svchost.exe",
  obj_2 = {
    ["bfe.dll"]: "BFE",
    ["mpssvc.dll"]: "mpssvc",
    ["ikeext.dll"]: "IKEEXT",
    ["policyagent.dll"]: "PolicyAgent",
    ["wscsvc.dll"]: "wscsvc",
    ["seclogon.dll"]: "seclogon",
    ["appinfo.dll"]: "Appinfo",
    ["cryptsvc.dll"]: "CryptSvc",
    ["vaultsvc.dll"]: "VaultSvc",
    ["sens.dll"]: "SENS",
    ["sysmain.dll"]: "SysMain",
    ["schedsvc.dll"]: "Schedule",
    ["dps.dll"]: "DPS",
    ["wdi.dll"]: "WdiServiceHost",
    ["pla.dll"]: "pla",
    ["pcasvc.dll"]: "PcaSvc",
    ["dusmsvc.dll"]: "DusmSvc",
    ["storsvc.dll"]: "StorSvc",
    ["profsvc.dll"]: "ProfSvc",
    ["gpsvc.dll"]: "gpsvc",
    ["wmisvc.dll"]: "Winmgmt",
    ["wevtsvc.dll"]: "EventLog",
    ["es.dll"]: "EventSystem",
    ["umpo.dll"]: "Power",
    ["themeservice.dll"]: "Themes",
    ["audiosrv.dll"]: "Audiosrv",
    ["audioendpointbuilder.dll"]: "AudioEndpointBuilder",
    ["shsvcs.dll"]: "ShellHWDetection",
    ["w32time.dll"]: "W32Time",
    ["lfsvc.dll"]: "lfsvc",
    ["bthserv.dll"]: "BthServ",
    ["sensorservice.dll"]: "SensorService",
    ["das.dll"]: "DeviceAssociationService",
    ["dnsrslvr.dll"]: "Dnscache",
    ["dhcpcore6.dll"]: "Dhcp",
    ["iphlpsvc.dll"]: "iphlpsvc",
    ["nsisvc.dll"]: "NSI",
    ["netprofm.dll"]: "netprofm",
    ["nlasvc.dll"]: "NlaSvc",
    ["ncbservice.dll"]: "NcbService",
    ["wcmsvc.dll"]: "Wcmsvc",
    ["wlansvc.dll"]: "WlanSvc",
    ["wlidsvc.dll"]: "wlidsvc",
    ["srvsvc.dll"]: "LanmanServer",
    ["wkssvc.dll"]: "LanmanWorkstation",
    ["ssdpsrv.dll"]: "SSDPSRV",
    ["upnphost.dll"]: "upnphost",
    ["fdphost.dll"]: "fdPHost",
    ["fdrespub.dll"]: "FDResPub",
    ["sstpsvc.dll"]: "SstpSvc",
    ["rasmans.dll"]: "RasMan",
    ["termsrv.dll"]: "TermService",
    ["wuaueng.dll"]: "wuauserv",
    ["usosvc.dll"]: "UsoSvc",
    ["dosvc.dll"]: "DoSvc",
    ["qmgr.dll"]: "BITS",
    ["clipsvc.dll"]: "ClipSVC",
    ["licensemanagersvc.dll"]: "LicenseManager",
    ["camsvc.dll"]: "CamSvc",
    ["tokenbroker.dll"]: "TokenBroker",
    ["timebrokerserver.dll"]: "TimeBrokerSvc",
    ["systemeventsbroker.dll"]: "SystemEventsBroker",
    ["wpnservice.dll"]: "WpnService"
  },
  list_4 = ["medalencoder", "vgtray"],
  list_5 = ["imgui_impl_dx11", "imgui_impl_win32"],
  list_6 = ["NoWay-External", "d3d11hook.cpp", "Weapon Name Color", "Snaplines Color", "imgui_widgets.cpp", "imgui_tables.cpp", "imgui_draw.cpp", "bypassinternal", "bypassexternal", "Skeleton Color", "imstb_truetype.h", "imgui_internal.h", "FiveM_b\\d{4}_GTAProcess\\.exe", "BypassExclusive", "imgui_impl_dx11", "imgui_impl_win32", "imgui_impl_dx9", "Failed to detect FiveM process", "Wexize Revamp.pdb", "Check if Invisible", "Fov Color", "FiveM-External", "Distance Color", "Friends Color", "Target NPC", "GravarCOMPLETO.pdb", "Monitorar.pdb", "drayyy.pdb", "162.248.102.133", "http://181.215.45.234", "files\\stormbypass", "40 53 48 83 ec ? 0f 29 74 24 ? 48 8b d9 0f 28 f1 e8 ? ? ? ? 48 8b 03", "48 8b c4 48 89 58 ? 48 89 68 ? 48 89 70 ? 57 41 56 41 57 48 83 ec ? 80 3d ? ? ? ? ? 0f 29 78", "e9 ? ? ? ? 48 89 74 24 ? 57 48 83 ec ? 41 8a f8", "POST /app/report HTTP/1.1", "httpdebuggerui.exe", "x64dbg.exe", "wireshark packet sniffer"];
function func_2(arg1_3, arg2_2) {
  const processIDsResult = processIDs("*"),
    v_2 = processIDs("berimbaucaralhoooooooooo*")[0];
  return processIDsResult.filter(item_3 => {
    return !auvgbmK.includes(item_3) && item_3 !== v_2;
  });
}
function func_3(arg1_4) {
  try {
    return processInfo(arg1_4);
  } catch {
    return null;
  }
}
function func_4(arg1_5, arg2_3, arg3) {
  if (!arg1_5?.name) {
    return false;
  }
  const text_4 = arg1_5.name.toLowerCase();
  return !list.some(item_4 => {
    return text_4.includes(item_4.toLowerCase());
  });
}
function func_5(arg1_6, arg2_4, arg3_2) {
  if (typeof arg1_6 === "string") {
    return arg1_6;
  }
  return arg1_6?.name || arg1_6?.path || arg1_6?.file_name || arg1_6?.module || arg1_6?.dll || "";
}
function func_6(arg1_7) {
  const set_4 = new Set();
  if (!arg1_7?.modules?.length) {
    return set_4;
  }
  for (const item_5 of arg1_7.modules) {
    const text_5 = String(func_5(item_5)).replace(new RegExp("\\\\", "g"), "/").split("/").pop().toLowerCase();
    if (text_5) {
      set_4.add(text_5);
    }
  }
  return set_4;
}
function func_7(arg1_8) {
  const gjetrq_13 = obj[arg1_8];
  if (!gjetrq_13) {
    return [];
  }
  return Array.isArray(gjetrq_13) ? gjetrq_13 : [gjetrq_13];
}
function func_8(arg1_9, arg2_5, arg3_3) {
  if (!set.has(arg1_9)) {
    return;
  }
  if (Zacswt.has(arg1_9)) {
    return;
  }
  for (const item_6 of arg3_3) {
    if (set_2.has(item_6)) {
      result("Cheat DLL Injection #1", severe);
      fn_2("[M4] dll: " + item_6 + " | proc: " + arg1_9 + " | pid: " + arg2_5);
    }
  }
}
function func_9(arg1_10, arg2_6, arg3_4, arg4, arg5) {
  if (!Zacswt.has(arg1_10)) {
    return;
  }
  for (const item_7 of set_3) {
    if (!arg3_4.has(item_7)) {
      return;
    }
  }
  result("quzy9n3tjyrtcbr2ougt]", severe);
  fn_2("[M5] proc: " + arg1_10 + " | pid: " + arg2_6 + " | dlls: " + [...set_3].join(", "));
}
function func_10(arg1_11, arg2_7, arg3_5, arg4_2) {
  if (arg1_11 !== vKyFoa) {
    return;
  }
  const v_3 = arg4_2 || "desconhecido";
  for (const item_8 of arg3_5) {
    if (set_2.has(item_8)) {
      result("Cheat DLL Injection #2", severe);
      fn_2("[svchost] service: " + v_3 + " | dll: " + item_8 + " | pid: " + arg2_7);
    }
  }
}
function func_11(arg1_12, gjetrq_17, arg3_6) {
  fn_2("[proc: " + arg1_12 + "] [pid: " + gjetrq_17 + "]");
  for (const item_9 of arg3_6) {
    fn_2("[hit: " + item_9 + "]");
  }
}
async function func_12(arg1_13, arg2_8, arg3_7, arg4_3, arg5_2, arg6, arg7) {
  const name_2 = arg1_13.name,
    text_6 = name_2.toLowerCase();
  if (list_3.some(item_10 => {
    return arg4_3.has(item_10);
  })) {
    let list_8 = [];
    try {
      list_8 = (await strings([arg2_8], list_6, true)) || [];
    } catch {
      list_8 = [];
    }
    if (list_4.some(item_11 => {
      return text_6.includes(item_11);
    })) {
      const found = list_5.every(item_12 => {
          return list_8.includes(item_12);
        }),
        list_9 = list_8.filter(item_13 => {
          return !list_5.includes(item_13);
        });
      if (found && list_9.length) {
        result("Cheat Injection in Self-Host", severe);
        func_11(name_2, arg2_8, list_9);
        return;
      }
    } else {
      if (list_8.length) {
        result("Cheat DLL Injection #3", severe);
        func_11(name_2, arg2_8, list_8);
        return;
      }
    }
  }
  result("Cheat DLL Injection #4", severe);
  fn_2("[proc: " + name_2 + "] [pid: " + arg2_8 + "] [dlls: " + arg3_7.join(", ") + "]" + (arg5_2 ? " [svc: " + arg5_2 + "]" : ""));
}
async function func_13(arg1_14, arg2_9, arg3_8) {
  const func_3Result = func_3(arg1_14);
  if (!func_4(func_3Result)) {
    return;
  }
  const text_7 = func_3Result.name.toLowerCase(),
    func_6Result = func_6(func_3Result),
    v_4 = text_7 === vKyFoa ? func(func_3Result, func_6Result).join(", ") : null;
  func_8(text_7, arg1_14, func_6Result);
  func_9(text_7, arg1_14, func_6Result);
  func_10(text_7, arg1_14, func_6Result, v_4);
  const func_7Result = func_7(text_7),
    list_10 = list_2.filter(item_14 => {
      return func_6Result.has(item_14) && !func_7Result.includes(item_14);
    });
  if (list_10.length) {
    await func_12(func_3Result, arg1_14, list_10, func_6Result, v_4);
  }
}
async function func_14(arg1_15) {
  const gjetrq_18 = [...new Set(arg1_15)],
    list_11 = [];
  for (let num_3 = 0; num_3 < num; num_3++) {
    list_11.push((async () => {
      for (let v_5 = num_3; v_5 < gjetrq_18.length; v_5 += num) {
        try {
          await func_13(gjetrq_18[v_5]);
        } catch {}
      }
    })());
  }
  await Promise.all(list_11);
}
async function func_15() {
  const func_2Result = func_2();
  await func_14(func_2Result);
}
return func_15();