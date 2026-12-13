// uuid: 2ef3a00d-94ac-417f-9926-ba241c100442
// name: Excuses Detection

const text = "rule troia {\n    strings:\n        $c1 = \"d3dx11_43.dll\" nocase wide\n        $c2 = \"d3dx9_43.dll\" nocase wide\n    condition:\n        any of them\n}\n\nrule ginn {\n    strings:\n        $c1 = {64 00 33 00 64 00 31 00 31 00 2E 00 64 00 6C 00 6C}\n        $c2 = {78 00 69 00 6E 00 70 00 75 00 74 00 31 00 5F 00 34 00 2E 00 64 00 6C 00 6C}\n        $c3 = {70 00 79 00 4D 00 65 00 6F 00 77 00 2E 00 70 00 79 00 64}\n        $c4 = {64 00 78 00 63 00 6F 00 72 00 65 00 2E 00 64 00 6C 00 6C}\n    condition:\n        all of them\n}\n\nrule xaapgs {\n    strings:\n        $c1 = \"xinput1_4.dll\" nocase wide\n        $c2 = \"Normaliz.dll\" nocase wide\n        $c3 = \"VCRUNTIME140_1.dll\" nocase wide\n        $c4 = \"MSVCP140.dll\" nocase wide\n    condition:\n        all of them\n}",
  list = ["fc25.exe", "facelit", "rdr2.exe", "lego dc super-vi", "batmanoriginsonl", "batmanorigins.ex", "nsunsc.exe", "eldenring.exe", "blacksquadgame.e", "fifa14.exe", "rocketleague.exe", "bloodstrike.exe", "blitz-csgo-exter", "ue4-shootergame", "nvcontainer.exe", "gta", "pointblank.exe", "witcher3.exe", "dayz", "palworld-win64-s", "pathofexilesteam", "rerev2.exe", "tlou-i-l.exe", "darksoulsiii.exe", "deceit.exe", "deltaforceclient", "farcry4.exe", "gta5.exe", "acs.exe", "tlou-i.exe", "dyinglightgame.e"],
  fn = ReQewqa_11 => {
    return ReQewqa_11.split(new RegExp("[/\\\\]", "")).pop();
  },
  fn_2 = ReQewqa_14 => {
    let parts = ReQewqa_14.replace(new RegExp("[/\\\\][^/\\\\]*$", ""), "").split(new RegExp("[/\\\\]", "")),
      entry = parts.pop();
    if (entry.startsWith("NonCritical_") || entry.startsWith("Critical_")) {
      return null;
    }
    let parts_2 = entry.match(new RegExp("^[^_]+_([^_]+)_", ""));
    return parts_2 ? parts_2[1].toLowerCase() : null;
  },
  fn_3 = (ReQewqa_17, arg2) => {
    walk(ReQewqa_17, async ReQewqa_18 => {
      await arg2(ReQewqa_18);
    });
  },
  set = new Set();
return fn_3("C:\\ProgramData\\Microsoft\\Windows\\WER\\ReportArchive", async ReQewqa_47 => {
  let text_2 = ReQewqa_47.toLowerCase();
  if (list.some(ReQewqa_50 => {
    return text_2.includes(ReQewqa_50);
  })) {
    return;
  }
  let yaraResult = yara(ReQewqa_47, text),
    fnResult = fn(ReQewqa_47),
    fn_2Result = fn_2(ReQewqa_47);
  if (fn_2Result === null || fn_2Result === "") {
    return;
  }
  let total = "ar7pxvjta9mi9wbfs8ec [[" + fn_2Result + "]] c8t4s76u8kw9wkacj2bi";
  if (yaraResult.length > 0 && !set.has(total)) {
    set.add(total);
    result(total, severe);
  }
});