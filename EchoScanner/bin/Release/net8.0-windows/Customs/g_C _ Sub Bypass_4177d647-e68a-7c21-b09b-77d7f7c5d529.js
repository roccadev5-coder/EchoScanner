// uuid: 4177d647-e68a-7c21-b09b-77d7f7c5d529
// name: g_C | Sub Bypass

function func(arg1, arg2, arg3, arg4, arg5) {
  function func_2(...args) {
    var [item, item_2, item_3] = args;
    if (!set_8.has(item)) {
      return;
    }
    const total = item + "|" + item_2.path.toLowerCase();
    if (set_9.has(total)) {
      return;
    }
    set_9.add(total);
    map_2.get(item).push({
      ...item_2,
      reason: item_3
    });
  }
  const flag = false,
    num = 12,
    text_2 = "C | Sub Bypass",
    v = typeof game === "undefined" ? "" : String(game || ""),
    v_2 = typeof isGTAV === "function" ? isGTAV() : new RegExp("gta", "i").test(v),
    found = new RegExp("minecraft", "i").test(v),
    list = [{
      name: "Dream",
      tag: "DR",
      text: "Dream Client",
      active: found
    }, {
      name: "Squid",
      tag: "SQ",
      text: "Squid Bypass",
      active: v_2
    }, {
      name: "WYX",
      tag: "WY",
      text: "WYX",
      active: v_2
    }, {
      name: "MixCode",
      tag: "MX",
      text: "MixCode Bypass",
      active: v_2
    }],
    set_2 = new Set(["dreamy220826exe", "dreamystage1unpackedexe"]),
    set_3 = new Set(["gayyyyydll"]),
    set_4 = new Set(["wyxbin", "cheatwyxbin", "22hprodc", "arialiblackttf", "arialiredttf", "arialiwhitettf", "gayttf"]),
    set_5 = new Set(["wyxbin", "cheatwyxbin", "22hprodc"]),
    text_3 = "11exe",
    set_6 = new Set(["cheatbin", "intelbyowdbin", "replacedllobsbin", "usndisablerbin", "drivercleanercsrssbin", "driversys", "driver2sys", "payload1bin", "realtekhdaudiouniversaiserviceexe", "cleanerbat", "satzxmenuexe"]),
    set_7 = new Set(["intelbyowdbin", "replacedllobsbin", "usndisablerbin", "drivercleanercsrssbin"]),
    regex = new RegExp("(^|[^a-z0-9])wyx([^a-z0-9]|$)", ""),
    fn = arg1_2 => {
      return arg1_2 === null || arg1_2 === undefined ? "" : String(arg1_2);
    },
    fn_2 = arg1_3 => {
      return fn(arg1_3).toLowerCase().replace(new RegExp("[^a-z0-9]", "g"), "");
    },
    fn_3 = arg1_4 => {
      return fn(arg1_4).replaceAll("/", "\\").replace(new RegExp("^\\\\(\\?\\?|\\\\\\?)\\\\", ""), "");
    },
    OoaLliu = arg1_5 => {
      return arg1_5.slice(arg1_5.lastIndexOf("\\") + 1);
    },
    fn_4 = arg1_6 => {
      return arg1_6.lastIndexOf("\\") > 0 ? arg1_6.slice(0, arg1_6.lastIndexOf("\\")).toLowerCase() : "";
    },
    set_8 = new Set(list.filter(item_4 => {
      return item_4.active;
    }).map(item_5 => {
      return item_5.name;
    }));
  if (set_8.size === 0) {
    return;
  }
  const map_2 = new Map(list.map(item_6 => {
      return [item_6.name, []];
    })),
    set_9 = new Set(),
    set_10 = new Set(),
    list_2 = [],
    map_3 = new Map();
  let list_3 = [];
  try {
    const amcacheResult = amcache();
    if (amcacheResult && typeof amcacheResult.length === "number") {
      list_3 = amcacheResult;
    }
  } catch (err) {
    log(JSON.stringify({
      detection: text_2,
      source: "amcache",
      unavailable: fn(err)
    }));
  }
  for (const item_7 of list_3) {
    if (!item_7) {
      continue;
    }
    const fn_3Result = fn_3(item_7.path || item_7.file_name);
    if (!fn_3Result) {
      continue;
    }
    const v_3 = fn(item_7.file_name) || OoaLliu(fn_3Result),
      fnResult = fn(item_7.original_file_name),
      fnResult_2 = fn(item_7.product_name),
      list_4 = [fn_2(v_3), fn_2(fnResult)].filter(item_8 => {
        return item_8;
      }),
      text_4 = (v_3 + " " + fnResult + " " + fnResult_2).toLowerCase(),
      fn_4Result = fn_4(fn_3Result),
      obj = {
        path: fn_3Result,
        file: v_3,
        original_file_name: fnResult || undefined,
        product_name: fnResult_2 || undefined
      },
      found_2 = regex.test(text_4);
    if (list_4.some(item_9 => {
      return set_2.has(item_9);
    })) {
      func_2("Dream", obj, "supplied_name");
    }
    if (list_4.some(item_10 => {
      return set_3.has(item_10);
    })) {
      func_2("Squid", obj, "supplied_name");
    }
    if (list_4.some(item_11 => {
      return set_4.has(item_11);
    })) {
      func_2("WYX", obj, "supplied_name");
    } else {
      if (found_2) {
        func_2("WYX", obj, "wyx_in_name_or_product");
      }
    }
    if (fn_4Result && (found_2 || list_4.some(item_12 => {
      return set_5.has(item_12);
    }))) {
      set_10.add(fn_4Result);
    }
    if (list_4.includes(text_3)) {
      list_2.push({
        dir: fn_4Result,
        entry: obj
      });
    }
    if (text_4.includes("mixcode")) {
      func_2("MixCode", obj, "mixcodes_in_name_or_product");
    }
    for (const item_13 of list_4) {
      if (!fn_4Result || !set_6.has(item_13)) {
        continue;
      }
      if (!map_3.has(fn_4Result)) {
        if (map_3.size >= 256) {
          continue;
        }
        map_3.set(fn_4Result, {
          names: new Set(),
          marker: false,
          first: obj
        });
      }
      const entry_2 = map_3.get(fn_4Result);
      entry_2.names.add(item_13);
      entry_2.marker = entry_2.marker || set_7.has(item_13);
    }
  }
  for (const {
    dir: item_14,
    entry: item_15
  } of list_2) {
    if (set_10.has(item_14)) {
      func_2("WYX", item_15, "same_directory_as_wyx_file");
    }
  }
  for (const item_16 of map_3.values()) {
    if (item_16.names.size >= 2 && item_16.marker) {
      func_2("MixCode", item_16.first, "same_directory_companion_cluster:" + item_16.names.size);
    }
  }
  for (const item_17 of list) {
    const entry_3 = map_2.get(item_17.name);
    if (!item_17.active || entry_3.length === 0) {
      continue;
    }
    log(JSON.stringify({
      detection: text_2,
      family: item_17.name,
      tag: item_17.tag,
      source: "amcache",
      match_count: entry_3.length,
      matches: entry_3.slice(0, num),
      limits: "File-name match in Amcache only. A name can be reused or renamed, and the entry does not show what the file did."
    }));
    if (flag) {
      result(item_17.text + " [" + item_17.tag + "] [[" + entry_3[0].file + "]]", typeof warning === "undefined" ? "warning" : warning);
    } else {
      log("C | Sub Bypass result paused | tag=" + item_17.tag + " file=" + entry_3[0].file);
    }
  }
}
return func();