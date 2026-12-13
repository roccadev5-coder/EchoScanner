// uuid: d818f3b8-8589-4b38-891f-932d928d3628
// name: PLUG

let obj = {};
const eKwtyf = arg1 => {
    if (!arg1) {
      return "";
    }
    try {
      return Buffer.from(arg1.toLowerCase()).toString("hex");
    } catch (xCyfnB_4) {
      return arg1.toLowerCase().split("").map(item => {
        return item.charCodeAt(0).toString(16).padStart(2, "0");
      }).join("");
    }
  },
  obj_2 = {
    signatures: [],
    add(arg1_2) {
      if (arg1_2) {
        this.signatures.push(arg1_2);
      }
    },
    check(arg1_3) {
      return this.signatures.some(item_2 => {
        return arg1_3.includes(item_2);
      });
    }
  };
obj_2.add("6d756d75706c617965725c6e785f6465766963655c");
obj_2.add("5c616d756e6473656e325c6465766963655c");
obj_2.add("5c646376325c");
obj_2.add("77696e646f77735c646961676e6f73746963735c73797374656d5c646576696365");
obj_2.add("5c6461726d6f736861726b206d6f7573655c");
obj_2.add("616a617a7a5c616a617a7a20647269766572");
obj_2.add("5c6e656d755c6465766963655c");
obj_2.add("3164636135336461393530623031612d65616139366438327d5c70726f67");
obj_2.add("743930206d6f75736520736f66747761726520312e325c");
obj_2.add("6173736574735c67696761627974655c6465766963655c");
const fn = async () => {
  await walk("C:/Windows/Prefetch", async arg1_4 => {
    const text = arg1_4.substring(arg1_4.lastIndexOf("\\") + 1).toLowerCase();
    if (!text.endsWith(".pf")) {
      return;
    }
    const xCyfnB_10 = text.replace(new RegExp("-[\\w]+\\.pf$", ""), ""),
      vSabhG_11 = await prefetch(arg1_4);
    if (!vSabhG_11?.files_accessed) {
      return;
    }
    const set = new Set(),
      set_2 = new Set(),
      set_3 = new Set(),
      set_4 = new Set(),
      set_5 = new Set();
    let flag = false;
    for (const item_3 of vSabhG_11.files_accessed) {
      if (!item_3) {
        flag = true;
        continue;
      }
      const text_2 = item_3.replace(new RegExp("\\u0000", "g"), "").trim();
      if (text_2.length === 0) {
        flag = true;
        continue;
      }
      const eKwtyfResult = eKwtyf(text_2),
        checkResult = obj_2.check(eKwtyfResult),
        text_3 = text_2.toUpperCase();
      if (!checkResult && (text_3.indexOf("\\DEVICE\\", 1) !== -1 || text_3.indexOf("\\VOLUME{", 1) !== -1)) {
        set_5.add(item_3);
      }
      if (item_3 !== text_2 || text_2.endsWith("\\")) {
        set_4.add(item_3);
      }
      if (!text_3.startsWith("\\VOLUME{") && !text_3.startsWith("\\DEVICE\\")) {
        set_3.add(item_3);
      }
      const text_4 = text_2.toLowerCase();
      set.has(text_4) ? set_2.add(item_3) : set.add(text_4);
    }
    if (flag || set_2.size > 0 || set_3.size > 0 || set_4.size > 0 || set_5.size > 0) {
      const v = set_5.size > 0 && !flag && set_2.size === 0 && set_3.size === 0 && set_4.size === 0,
        v_2 = v ? "Generic Bypass Method [FM]" : "Generic Bypass Method [Spice]";
      result(v_2, severe);
      const YlqArDi = {};
      if (set_5.size > 0) {
        YlqArDi.nested_lines = Array.from(set_5).map(eKwtyf);
      }
      if (set_3.size > 0) {
        YlqArDi.broken_lines = Array.from(set_3).map(eKwtyf);
      }
      if (set_4.size > 0) {
        YlqArDi.nullspace_lines = Array.from(set_4).map(eKwtyf);
      }
      if (set_2.size > 0) {
        YlqArDi.duplicated_lines = Array.from(set_2).map(eKwtyf);
      }
      obj[xCyfnB_10] = {
        file: xCyfnB_10,
        nested: set_5.size,
        brk: set_3.size,
        ns: set_4.size,
        dupl: set_2.size,
        has_empty: flag,
        evidence: YlqArDi
      };
      log(obj[xCyfnB_10]);
    }
  });
};
return fn();