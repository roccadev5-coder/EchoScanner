// uuid: 2a6a4918-4a90-4dc3-b72a-d40727719d3d
// name: 3am

const journalResult = journal(),
  subDirsResult = subDirs("C:/ProgramData/Microsoft/Windows Defender/Scans/History/Service/DetectionHistory"),
  set = new Set();
if (subDirsResult?.length > 0) {
  result("Detected [[" + subDirsResult.length + "]] in Windows Security", warning);
  log(subDirsResult);
}
log(journalResult.length);
for (const item of journalResult) {
  if (!item.path.includes("/Scans/History/Service/DetectionHistory") || item.reason !== "deleted") {
    continue;
  }
  log("[DBG] " + item.path + " deleted at " + secondsToHms(time() - item.timestamp));
  result("Detected a Cleaner Bypass Instance [[Memed]] - [[" + secondsToHms(time() - item.timestamp) + "]]", severe);
}
for (const item_2 of journalResult) {
  if (!item_2.path.includes("/Microsoft/Windows/INetCache/IE") || !item_2.path.endsWith(".dll") || !item_2.path.endsWith(".exe")) {
    continue;
  }
  const total = "" + item_2.path + "|" + item_2.reason;
  if (set.has(total)) {
    continue;
  }
  set.add(total);
  result("Found a Possible Destruct using Winhttp [K]", warning);
  log("" + item_2.path + " " + item_2.reason + " at " + secondsToHms(time() - item_2.timestamp));
}