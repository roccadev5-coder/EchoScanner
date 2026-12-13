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
let serviceInfoResult = serviceInfo("wsearch");
if (serviceInfoResult.pid) {
  const jyIflg = processInfo(serviceInfoResult.pid),
    value_4 = timeResult - jyIflg.start_time;
  if (value - value_4 > 900) {
    log("Critical Process Restarted", severe);
  }
}
if (serviceInfoResult.start_type === "DISABLED" || serviceInfoResult.state === "STOPPED") {
  log("Important Process Stalled [A]", severe);
}
let serviceInfoResult_2 = serviceInfo("wersvc"),
  serviceInfoResult_3 = serviceInfo("sysmain"),
  serviceInfoResult_4 = serviceInfo("dps"),
  serviceInfoResult_5 = serviceInfo("pcasvc");
if (serviceInfoResult_2.pid) {
  processInfo(serviceInfoResult_2.pid);
}
const v_2 = serviceInfoResult_3.state === "STOPPED" || serviceInfoResult_3.start_type === "DISABLED" || serviceInfoResult_4.state === "STOPPED" || serviceInfoResult_4.start_type === "DISABLED";
serviceInfoResult_5.state === "STOPPED" || serviceInfoResult_5.start_type === "DISABLED";
if (serviceInfoResult_2.start_type === "DISABLED" && !v_2) {
  log("Servico de eventos do Windows desabilitado", severe);
}
let serviceInfoResult_6 = serviceInfo("tpm");
if (serviceInfoResult_6.state !== "RUNNING") {
  log("Servico TPM nao esta em execucao", severe);
}