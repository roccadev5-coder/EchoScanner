// uuid: ac5dbdaa-ddc2-4c37-9835-fbcb8fabe731
// name: le fleur

const fn = (arg1, arg2) => {
    return walk(arg1, async arg1_2 => {
      return arg2(arg1_2);
    });
  },
  text = "rule prefetch_valid {\n    strings:\n        $mam_signature = { 4D 41 4D }\n\n    condition:\n        $mam_signature at 0\n}\n\nrule contains_any_string {\n    strings:\n        $g1 = \"a\"\n        $g2 = /./\n    condition:\n        any of them\n}",
  fn_2 = async () => {
    const map = new Map(),
      list = [];
    await fn("C:/Windows/Prefetch", async arg1_3 => {
      const text_2 = arg1_3.substring(arg1_3.lastIndexOf("\\") + 1).toLowerCase();
      if (!text_2.endsWith(".pf")) {
        return;
      }
      const yaraResult = yara(arg1_3, text),
        text_3 = text_2.replace(new RegExp("-(\\w+)\\.pf$", ""), "").toLowerCase();
      if (text_3.startsWith("op-")) {
        return;
      }
      if (!yaraResult?.length) {
        if (fileSize(arg1_3) <= 0) {
          result("Generic Bypass Detected [H] [[" + text_3 + "]]", severe);
          return;
        }
        list.push(text_3);
      }
      const prefetchResult = await prefetch(arg1_3);
      if (Object.keys(prefetchResult).length === 0) {
        if (yaraResult.includes("contains_any_string")) {
          return;
        }
        result("Generic Bypass Detected [L] [[" + text_3 + "]]", severe);
        return;
      }
      const hash_2 = prefetchResult.hash,
        maxResult = Math.max(...prefetchResult.last_run_times);
      if (!hash_2) {
        return;
      }
      if (map.has(hash_2)) {
        result("eoccmr8syxty2romvjjn [[" + text_3 + "]]", severe);
        log("found " + text_3 + " same at " + map.get(hash_2));
      }
      const lastWriteResult = lastWrite(arg1_3);
      if (Math.abs(lastWriteResult - maxResult) > 600 && Math.abs(lastWriteResult - maxResult) < 86400) {
        const list_2 = ["systemsettingsadminflows.exe", "audiodg.exe", "dllhost.exe", "mpcmdrun.exe", "ngentask.exe", "nvcplui.exe", "ui32.exe", "searchhost.exe", "nvcontainer.exe", "searchapp.exe", "gameinputsvc.exe", "farmingsimulator2022game.exe", "securityhealthservice.exe", "lockapp.exe", "loginui.exe", "nvdisplay.container.exe", "runtimebroker.exe", "logonui.exe", "atieclxx.exe", "csrss.exe", "dwm.exe", "fontdrvhost.exe", "mousocoreworker.exe", "svchost.exe", "winlogon.exe"];
        if (list_2.some(item => {
          return text_3.includes(item);
        })) {
          return;
        }
        log("Last run: " + secondsToHms(time() - maxResult) + ", Last write: " + secondsToHms(time() - lastWriteResult));
      }
      map.set(hash_2, text_3);
    });
    if (list.length <= 15) {
      for (const item_2 of list) {
        result("z6ubab2wuu3thj654dxn [[" + item_2 + "]]", severe);
      }
    }
  };
return fn_2();