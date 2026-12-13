// uuid: 823180a8-07c2-4251-aeed-3cb806694fb5
// name: FIELD TRIP

function func(arg1, arg2, arg3) {
  switch (arg1) {
    case "xEilKPJ":
      return arg2 * arg3;
  }
}
const journalResult = journal();
let timeResult = time();
const start_time_2 = processInfo(serviceInfo("RpCss").pid).start_time,
  value = timeResult - start_time_2;
let v = null;
for (let num = 0; num < journalResult.length; num++) {
  const text = journalResult[num].path.toLowerCase();
  if (text.startsWith("c:/")) {
    if (v === null || journalResult[num].timestamp < v) {
      v = journalResult[num].timestamp;
    }
  }
}
const value_2 = timeResult - v,
  value_3 = func("xEilKPJ", 3, 60) * 60;
if (value_2 <= value_3 && v !== null && v > start_time_2) {
  secondsToHms(value_2);
  log("Atividade recente no USN journal apos inicializacao", warning);
}
if (journalResult.length < 90000) {
  log("USN journal com poucos registros (possivel limpeza)", severe);
}
const monitoredServices = [
  ["wsearch", "Windows Search"],
  ["sysmain", "SysMain/Prefetch"],
  ["dps", "Diagnostic Policy Service"],
  ["pcasvc", "Program Compatibility Assistant"],
  ["eventlog", "Windows Event Log"]
];
for (let i = 0; i < monitoredServices.length; i++) {
  const info = serviceInfo(monitoredServices[i][0]);
  if (!info) continue;
  if (info.start_type === "DISABLED" || (info.start_type === "AUTO" && info.state === "STOPPED")) {
    const level = monitoredServices[i][0] === "eventlog" ? severe : warning;
    log("Forensic service stopped/disabled: " + monitoredServices[i][1] + " (" + info.state + ", " + info.start_type + ")", level);
  }
}
