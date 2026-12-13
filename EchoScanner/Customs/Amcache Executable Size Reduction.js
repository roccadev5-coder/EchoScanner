// uuid: 7246ade1-b0db-4fd9-91df-c3f7a01dadd2
// name: BACKSTAGE

function func(arg1, arg2, arg3) {
  switch (arg1) {
    case "jDdnO4":
      return arg2 * arg3;
  }
}
const amcacheResult = amcache(),
  map = new Map(),
  set_2 = new Set(),
  obj = {
    isValidSize(arg1_2) {
      return arg1_2 > 0;
    },
    isSizeReduced(arg1_3, arg2_2) {
      return arg2_2 < arg1_3;
    },
    normalizePath(arg1_4) {
      return arg1_4 ? arg1_4.toLowerCase().replace(new RegExp("\\/", "g"), "\\") : "";
    },
    isDir(arg1_5) {
      return arg1_5.includes("/");
    }
  };
for (const item of amcacheResult) {
  if (!obj.isValidSize(item.size)) {
    continue;
  }
  const normalizePathResult = obj.normalizePath(item.path);
  map.set(normalizePathResult, item.size);
}
const journalResult = journal();
for (const buvosJ of journalResult) {
  if (buvosJ.reason !== "data_change") {
    continue;
  }
  if (!obj.isDir(buvosJ.path)) {
    continue;
  }
  if (!buvosJ.path.toLowerCase().endsWith(".exe")) {
    continue;
  }
  const normalizePathResult_2 = obj.normalizePath(buvosJ.path);
  if (set_2.has(normalizePathResult_2)) {
    continue;
  }
  set_2.add(normalizePathResult_2);
  const entry = map.get(normalizePathResult_2);
  if (!entry) {
    continue;
  }
  if (obj.isValidSize(buvosJ.path)) {
    continue;
  }
  const fileSizeResult = fileSize(buvosJ.path);
  if (!obj.isSizeReduced(entry, fileSizeResult)) {
    continue;
  }
  if (entry - fileSizeResult < func("jDdnO4", 5, 1024) * 1024) {
    continue;
  }
  if (entry - fileSizeResult > func("jDdnO4", 60, 1024) * 1024) {
    continue;
  }
  log("path    : " + buvosJ.path);
  log("pid1: " + (entry - fileSizeResult));
  result("Generic Bypass Found [237]", severe);
}