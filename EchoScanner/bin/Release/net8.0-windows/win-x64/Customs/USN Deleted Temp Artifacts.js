// uuid: 96b806f6-08c0-44bf-bbff-e056e502ae32
// name: 1ML

let journalResult = journal(),
  flag = false,
  flag_2 = false,
  flag_3 = false,
  flag_4 = false,
  flag_5 = false,
  flag_6 = false,
  flag_7 = false,
  flag_8 = false,
  flag_9 = false,
  flag_10 = false,
  flag_11 = false;
for (let num = 0; num < journalResult.length; num++) {
  let v = journalResult[num];
  if (!flag && v.reason === "deleted" && v.timestamp > time() - 43200 && v.path.endsWith("file_transfer_trace.txt")) {
    result("USN Deleted Temp Artifacts #1", severe);
    flag = true;
  }
  if (!flag_2 && (v.reason === "deleted" || v.reason === "data_change" || v.reason === "close") && v.path.endsWith("edg9F6C.tmp")) {
    result("USN Deleted Temp Artifacts #2", severe);
    flag_2 = true;
  }
  if (!flag_3 && (v.reason === "deleted" || v.reason === "data_change" || v.reason === "close") && v.path.endsWith("023e3e2f-20ee-475d-9d45-5188c5de46cc.tmp.node")) {
    result("USN Deleted Temp Artifacts #3", severe);
    flag_3 = true;
  }
  if (!flag_4 && (v.reason === "deleted" || v.reason === "data_change" || v.reason === "close") && v.path.endsWith("S340p.node")) {
    result("USN Deleted Temp Artifacts #4", severe);
    flag_4 = true;
  }
  if (!flag_5 && (v.reason === "deleted" || v.reason === "data_change" || v.reason === "close") && v.path.endsWith("1kAlMiG2Kb7.tmp")) {
    result("USN Deleted Temp Artifacts #5", severe);
    flag_5 = true;
  }
  if (!flag_10 && (v.reason === "deleted" || v.reason === "data_change" || v.reason === "close") && v.path.endsWith("remote-state.json")) {
    result("USN Deleted Temp Artifacts #6", severe);
    flag_10 = true;
  }
  if (!flag_6 && (v.reason === "deleted" || v.reason === "data_change" || v.reason === "close") && v.path.endsWith("edg9c68.tmp")) {
    result("USN Deleted Temp Artifacts #7", severe);
    flag_6 = true;
  }
  if (!flag_7 && (v.reason === "deleted" || v.reason === "data_change" || v.reason === "close") && v.path.endsWith("scope_v4.json")) {
    result("USN Deleted Temp Artifacts #8", severe);
    flag_7 = true;
  }
  if (!flag_8 && (v.reason === "deleted" || v.reason === "data_change" || v.reason === "close") && v.path.endsWith("f624bscxb-hw1x-4b33-b374-7961740b8225.tmp")) {
    result("USN Deleted Temp Artifacts #9", severe);
    flag_8 = true;
  }
  if (!flag_9 && (v.reason === "deleted" || v.reason === "data_change" || v.reason === "close") && v.path.endsWith("63180029-de99-4f60.tmp")) {
    result("USN Deleted Temp Artifacts #10", severe);
    flag_9 = true;
  }
  if (!flag_11 && v.reason === "deleted" && v.timestamp > time() - 21600 && v.path.endsWith("Report.wer")) {
    result("USN Deleted Temp Artifacts #11", warning);
    flag_11 = true;
  }
}