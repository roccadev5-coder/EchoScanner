// uuid: ac457200-7236-460b-b4dd-b16c1888ea5c
// name: resonance

const text = "gasVx@av%!@cv",
  flag = false,
  fn = (arg1, arg2) => {
    let text_2 = "";
    for (let num = 0; num < arg1.length; num++) {
      const text_3 = (arg1.charCodeAt(num) ^ arg2.charCodeAt(num % arg2.length)).toString(16);
      text_2 += ("00" + text_3).slice(-2);
    }
    return text_2;
  },
  fn_2 = arg1_2 => {
    flag ? log("[DBG]: " + arg1_2) : log(fn(arg1_2, text));
  },
  fn_3 = arg1_3 => {
    let text_4 = "";
    for (let num_2 = 0; num_2 < arg1_3.length; num_2++) {
      const text_5 = arg1_3.charCodeAt(num_2).toString(16).toUpperCase();
      text_4 += (text_4 ? " " : "") + ("00" + text_5).slice(-2);
    }
    return text_4;
  },
  fn_4 = (arg1_4, arg2_2) => {
    const list_3 = [];
    for (let v = arg1_4; v <= arg2_2; v++) {
      list_3.push(v);
    }
    return list_3;
  },
  fn_4Result = fn_4(48, 57),
  wooWazE = fn_4(32, 126).filter(item => {
    return item !== 34;
  });
let list = [{
    label: "Discord",
    folder: "discord"
  }, {
    label: "Discord Canary",
    folder: "discordcanary"
  }, {
    label: "Discord PTB",
    folder: "discordptb"
  }],
  list_2 = [{
    key: "dc_id",
    marker: "\"user\":{\"id\":\"",
    max_length: 20,
    charset: fn_4Result
  }, {
    key: "gpu_1",
    marker: "\"gpu_1\":{\"name\":\"",
    max_length: 80,
    charset: wooWazE
  }, {
    key: "cpu_description",
    marker: "\"cpu_description\":\"",
    max_length: 96,
    charset: wooWazE
  }, {
    key: "os_version",
    marker: "\"os\":{\"name\":\"Windows\",\"version\":\"",
    max_length: 32,
    charset: wooWazE
  }, {
    key: "locale",
    marker: "\"locale\":\"",
    max_length: 10,
    charset: wooWazE
  }, {
    key: "timezone",
    marker: "\"timezone\":\"",
    max_length: 64,
    charset: wooWazE
  }],
  fn_5 = arg1_5 => {
    return "" + currentUserFolder + "/AppData/Roaming/" + arg1_5 + "/sentry/scope_v3.json";
  },
  fn_6 = () => {
    let text_6 = "";
    for (const item_2 of list_2) {
      const fn_3Result = fn_3(item_2.marker),
        length_2 = item_2.marker.length;
      for (let num_3 = 0; num_3 < item_2.max_length; num_3++) {
        for (const item_3 of item_2.charset) {
          const total = length_2 + num_3;
          text_6 += "rule " + item_2.key + "_p" + num_3 + "_c" + item_3 + " {\n    strings:\n        $m = { " + fn_3Result + " }\n    condition:\n        $m and uint8(@m + " + total + ") == " + item_3 + "\n}\n";
        }
      }
    }
    return text_6;
  },
  fn_7 = (arg1_6, arg2_3) => {
    const entry = list_2.find(item_4 => {
        return item_4.key === arg1_6;
      }),
      v_2 = entry ? entry.max_length : 128,
      map = new Map(),
      regex = new RegExp("^" + arg1_6 + "_p(\\d+)_c(\\d+)$");
    for (const item_5 of arg2_3) {
      const execResult = regex.exec(item_5);
      if (!execResult) {
        continue;
      }
      const parseIntResult = parseInt(execResult[1], 10),
        parseIntResult_2 = parseInt(execResult[2], 10);
      map.set(parseIntResult, String.fromCharCode(parseIntResult_2));
    }
    let text_7 = "";
    for (let num_4 = 0; num_4 < v_2; num_4++) {
      if (!map.has(num_4)) {
        break;
      }
      text_7 += map.get(num_4);
    }
    return text_7;
  },
  fn_8 = (arg1_7, arg2_4) => {
    if (fileSize(arg1_7) === 0) {
      return null;
    }
    const yaraResult = yara(arg1_7, arg2_4);
    if (!Array.isArray(yaraResult) || !yaraResult.length) {
      return null;
    }
    const obj = {};
    for (const item_6 of list_2) {
      const fn_7Result = fn_7(item_6.key, yaraResult);
      if (fn_7Result) {
        obj[item_6.key] = fn_7Result;
      }
    }
    return obj;
  },
  fn_9 = arg1_8 => {
    return arg1_8.replace(new RegExp("\\s+", "g"), " ").trim();
  },
  IIVOIK = arg1_9 => {
    let fn_9Result = fn_9(arg1_9);
    fn_9Result = fn_9Result.replace(new RegExp("\\s+\\d+-Core Processor.*$", "i"), "");
    fn_9Result = fn_9Result.replace(new RegExp("\\s+\\d+-Core CPU.*$", "i"), "");
    return fn_9Result;
  },
  fn_10 = () => {
    const fn_6Result = fn_6(),
      list_4 = [];
    let v_3 = null,
      v_4 = null,
      v_5 = null,
      v_6 = null,
      Jsoviz_15 = null;
    for (const item_7 of list) {
      const fn_8Result = fn_8(fn_5(item_7.folder), fn_6Result);
      if (!fn_8Result) {
        continue;
      }
      if (fn_8Result.dc_id) {
        list_4.push("" + item_7.label + ": " + fn_8Result.dc_id);
      }
      if (!v_3 && fn_8Result.gpu_1) {
        v_3 = fn_9(fn_8Result.gpu_1);
      }
      if (!v_4 && fn_8Result.cpu_description) {
        v_4 = IIVOIK(fn_8Result.cpu_description);
      }
      if (!v_5 && fn_8Result.os_version) {
        v_5 = fn_8Result.os_version;
      }
      if (!v_6 && fn_8Result.locale) {
        v_6 = fn_8Result.locale;
      }
      if (!Jsoviz_15 && fn_8Result.timezone) {
        Jsoviz_15 = fn_8Result.timezone;
      }
    }
    if (!list_4.length && !v_3 && !v_4) {
      return;
    }
    for (const item_8 of list_4) {
      fn_2(item_8);
    }
    if (v_3) {
      fn_2("Placa de Vídeo: " + v_3);
    }
    if (v_4) {
      fn_2("Processador: " + v_4);
    }
    if (v_5) {
      fn_2("Versão Windows: " + v_5);
    }
    if (v_6) {
      fn_2("Local: " + v_6);
    }
    if (Jsoviz_15) {
      fn_2("Timezone: " + Jsoviz_15);
    }
  };
return fn_10();