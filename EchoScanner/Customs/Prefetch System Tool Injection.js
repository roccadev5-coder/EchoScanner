// uuid: 4474c1bd-c365-421c-9696-83fdba809a3e
// name: Hate Bein Sober

function func(arg1, arg2, arg3) {
  switch (arg1) {
    case "mEvsgP":
      return arg2 * arg3;
  }
}
const text = "dKLCkLal;",
  flag = false,
  fn = (arg1_2, arg2_2) => {
    let text_2 = "";
    for (let num = 0; num < arg1_2.length; num++) {
      let text_3 = (arg1_2.charCodeAt(num) ^ arg2_2.charCodeAt(num % arg2_2.length)).toString(16);
      text_2 += ("00" + text_3).slice(-2);
    }
    return text_2;
  },
  fn_2 = arg1_3 => {
    flag ? log(arg1_3) : log(fn(arg1_3, text));
  },
  fn_3 = arg1_4 => {
    const floorResult = Math.floor(arg1_4 / (func("mEvsgP", 3600, 24) * 30)),
      floorResult_2 = Math.floor(arg1_4 % (func("mEvsgP", 3600, 24) * 30) / func("mEvsgP", 3600, 24)),
      floorResult_3 = Math.floor(arg1_4 % func("mEvsgP", 3600, 24) / 3600),
      floorResult_4 = Math.floor(arg1_4 % 3600 / 60),
      value = arg1_4 % 60;
    return [floorResult > 0 ? "" + floorResult + "mon" : "", floorResult_2 > 0 ? "" + floorResult_2 + "d" : "", floorResult_3 > 0 ? "" + floorResult_3 + "h" : "", floorResult_4 > 0 ? "" + floorResult_4 + "min" : "", value > 0 ? "" + value + "s" : ""].filter(Boolean).join(", ");
  },
  fn_4 = arg1_5 => {
    return arg1_5.split(new RegExp("[/\\\\]", "")).pop().toLowerCase();
  },
  fn_5 = (arg1_6, arg2_3) => {
    return walk(arg1_6, async arg1_7 => {
      return arg2_3(arg1_7);
    });
  },
  IediEy = ["d3dx11_43.dll", "d3dcompiler_43.dll", "d3dcompiler_47.dll"],
  set = new Set(["vulkaninfo.exe", "cleanmgr.exe", "certreq.exe", "certutil.exe", "dpiscaling.exe", "fontview.exe", "fondue.exe", "fsquirt.exe", "iscsicli.exe", "migregdb.exe", "perfmon.exe", "regedit.exe", "regedt32.exe", "shellexperiencehost.exe", "voiceaccess.exe", "utilman.exe", "verifiergui.exe", "netsh.exe", "mstsc.exe", "netplwiz.exe", "msiexec.exe", "snippingtool.exe", "notepad++.exe", "wscript.exe", "recdisc.exe", "searchhost.exe", "systempropertiesadvanced.exe", "systempropertiescomputername.exe", "systempropertiesdataexecutionprevention.exe", "systempropertieshardware.exe", "systempropertiesperformance.exe", "useraccountcontrolsettings.exe", "mschedexe.exe", "winmgmt.exe", "getmac.exe", "tpminit.exe", "deviceproperties.exe", "sihost.exe", "systeminfo.exe", "hvax64.exe", "mobsync.exe", "userinit.exe", "sfc.exe", "wksprt.exe", "mpsigstub.exe", "changepk.exe", "relog.exe", "camerasettingsuihost.exe", "colorcpl.exe", "logman.exe", "licensingui.exe", "msra.exe", "systemsettings.exe", "slui.exe", "spaceman.exe", "ndadmin.exe", "audiodg.exe", "applicationframehost.exe", "cmd.exe", "compattelrunner.exe", "comppkgsrv.exe", "defrag.exe", "winver.exe", "ctfmon.exe", "spoolsv.exe", "securityhealthsystray.exe", "securityhealthservice.exe", "securityhealthhost.exe", "runtimebroker.exe", "svchost.exe", "smartscreen.exe", "wsl.exe", "wlrmdr.exe", "whoami.exe", "wmiprvse.exe", "taskhostw.exe", "hvix64.exe", "taskmgr.exe", "mmc.exe", "logonui.exe", "eventvwr.exe", "dxdiag.exe", "launchtm.exe", "iscsicpl.exe", "dllhost.exe", "dxcpl.exe", "wusa.exe", "xwizard.exe", "xcopy.exe", "icalcs.exe"]),
  fn_6 = async () => {
    try {
      await fn_5("C:/Windows/Prefetch", async arg1_8 => {
        const text_4 = arg1_8.substring(arg1_8.lastIndexOf("\\") + 1).toLowerCase();
        if (text_4.endsWith(".pf")) {
          const prefetchResult = await prefetch(arg1_8),
            list = prefetchResult.files_accessed.map(item => {
              return item.toLowerCase();
            });
          let set_2 = new Set(),
            list_2 = [];
          set.forEach(item_2 => {
            if (text_4.includes(item_2.toLowerCase())) {
              list_2.push(item_2);
            }
          });
          list.forEach(item_3 => {
            const fn_4Result = fn_4(item_3);
            if (IediEy.includes(fn_4Result)) {
              set_2.add(fn_4Result);
            }
          });
          if (list_2.length > 0 && set_2.size > 0) {
            let v = Array.isArray(prefetchResult.last_run_times) ? Math.max(...prefetchResult.last_run_times) : prefetchResult.last_run_times,
              timeResult = time(),
              fn_3Result = fn_3(timeResult - v);
            result("Prefetch System Tool Injection #1", severe);
            fn_2("Injection using " + list_2.join(", "));
          }
        }
      });
    } catch (err) {}
  };
return fn_6();