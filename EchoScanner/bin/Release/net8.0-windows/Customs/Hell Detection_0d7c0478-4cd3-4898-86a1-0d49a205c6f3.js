// uuid: 0d7c0478-4cd3-4898-86a1-0d49a205c6f3
// name: Hell Detection

function func(arg1, arg2, arg3) {
  switch (arg1) {
    case "GxJFp5F":
      return arg2 * arg3;
  }
}
const fn = arg1_2 => {
    const floorResult = Math.floor(arg1_2 / (func("GxJFp5F", 3600, 24) * 30)),
      floorResult_2 = Math.floor(arg1_2 % (func("GxJFp5F", 3600, 24) * 30) / func("GxJFp5F", 3600, 24)),
      floorResult_3 = Math.floor(arg1_2 % func("GxJFp5F", 3600, 24) / 3600),
      floorResult_4 = Math.floor(arg1_2 % 3600 / 60),
      value = arg1_2 % 60;
    return [floorResult > 0 ? "" + floorResult + "mon" : "", floorResult_2 > 0 ? "" + floorResult_2 + "d" : "", floorResult_3 > 0 ? "" + floorResult_3 + "h" : "", floorResult_4 > 0 ? "" + floorResult_4 + "min" : "", value > 0 ? "" + value + "s" : ""].filter(Boolean).join(", ");
  },
  fn_2 = arg1_3 => {
    return arg1_3.split(new RegExp("[/\\\\]", "")).pop().toLowerCase();
  },
  fn_3 = (arg1_4, arg2_2) => {
    return walk(arg1_4, async arg1_5 => {
      return arg2_2(arg1_5);
    });
  },
  zWaWmy = ["d3dx9_43.dll", "d3dx11_43.dll", "d3dcompiler_43.dll"],
  set = new Set(["taskmgr.exe", "msinfo32.exe", "snippingtool.exe", "winrar.exe", "mmc.exe", "mstsc.exe", "netplwiz.exe", "sysprep.exe", "calc.exe", "dvdplay.exe", "firefox.exe", "obs64.exe", "notepad.exe", "rstrui.exe", "spotify.exe", "dxdiag.exe", "anydesk.exe", "ielowutil.exe", "devicecensus.exe", "wscadminui.exe", "wmplayer.exe", "whoami.exe", "wowreg32.exe", "iexplore.exe", "iexplorer.exe", "notepad++.exe", "quickassist.exe", "vlc.exe", "brave.exe", "sndvol.exe", "cleanmgr.exe", "eventvwr.exe", "dwm.exe", "mspaint.exe", "msedge.exe", "lightshot.exe", "rundll32.exe", "nvidia-smi.exe", "steamerrorreporter64.exe", "steamwebhelper.exe", "steamservice.exe", "steam.exe", "7zg.exe", "splwow32.exe", "steamxboxutil64.exe", "nvidia geforce experience.exe", "pwahelper.exe", "chrome_proxy.exe", "radeonsoftware.exe", "magnify.exe", "chrome.exe", "7zfm.exe"]),
  fn_4 = async () => {
    try {
      await fn_3("C:/Windows/Prefetch", async arg1_6 => {
        const text = arg1_6.substring(arg1_6.lastIndexOf("\\") + 1).toLowerCase();
        if (text.endsWith(".pf")) {
          const prefetchResult = await prefetch(arg1_6),
            list = prefetchResult.files_accessed.map(item => {
              return item.toLowerCase();
            });
          let set_2 = new Set(),
            list_2 = [];
          set.forEach(item_2 => {
            if (text.includes(item_2.toLowerCase())) {
              list_2.push(item_2);
            }
          });
          list.forEach(item_3 => {
            const fn_2Result = fn_2(item_3);
            if (zWaWmy.includes(fn_2Result)) {
              set_2.add(fn_2Result);
            }
          });
          if (list_2.length > 0 && set_2.size > 0) {
            let v = Array.isArray(prefetchResult.last_run_times) ? Math.max(...prefetchResult.last_run_times) : prefetchResult.last_run_times,
              timeResult = time(),
              fnResult = fn(timeResult - v);
            result("zmin6otunre2fe9hs5kt [[" + list_2.map(fn_2).join(", ") + "]]", severe);
          }
        }
      });
    } catch (err) {}
  };
return fn_4();