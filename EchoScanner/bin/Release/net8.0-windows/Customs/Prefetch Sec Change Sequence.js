// uuid: 227a7959-565e-4250-9872-3b4aa089c12c
// name: COLETE

function bafjcd(arg1, arg2, arg3) {
  switch (arg1) {
    case "h_dUE0":
      return arg2 * arg3;
  }
}
let fn = (arg1_2, arg2_2) => {
  if (!arg1_2 || !Array.isArray(arg1_2)) {
    return [];
  }
  const timeResult = time(),
    value = timeResult - arg2_2.lookback_seconds;
  return arg1_2.filter(item => {
    if (!item || item.timestamp === undefined || !item.path) {
      return false;
    }
    if (item.timestamp < value) {
      return false;
    }
    const text = item.path.toLowerCase();
    return text.includes("prefetch") && text.endsWith(arg2_2.target_ext) && !text.includes(arg2_2.exclude_ext);
  });
};
const obj = {
  massaemmano: {
    lookback_seconds: bafjcd("h_dUE0", 18, 60) * 60,
    observation_window: bafjcd("h_dUE0", 60, 60),
    target_ext: ".pf",
    exclude_ext: ".ini",
    trigger_reason: "sec_change",
    suppress_duration: 5
  }
};
for (const key in obj) {
  const v = obj[key],
    journalResult = journal(),
    fnResult = fn(journalResult, v);
  let list = [];
  for (let num = 0; num < fnResult.length; num++) {
    const v_2 = fnResult[num];
    if (v_2.reason !== v.trigger_reason) {
      continue;
    }
    const timestamp_2 = v_2.timestamp;
    let num_2 = -1,
      flag = false;
    for (let total = num + 1; total < fnResult.length; total++) {
      const v_3 = fnResult[total];
      if (!v_3 || v_3.timestamp === undefined) {
        continue;
      }
      if (v_3.timestamp > timestamp_2 + v.observation_window) {
        break;
      }
      if (v_3.reason !== v.trigger_reason) {
        flag = true;
        break;
      }
      if (v_3.reason === v.trigger_reason && v_3.timestamp !== timestamp_2) {
        num_2 = total;
        break;
      }
    }
    if (num_2 !== -1 && !flag) {
      const v_4 = fnResult[num_2];
      list.push({
        first: v_2,
        second: v_4,
        duration: v_4.timestamp - timestamp_2
      });
      num = num_2;
    }
  }
  if (list.length >= 2) {
    const v_5 = list[list.length - 1],
      v_6 = list[0],
      timeResult_2 = time(),
      value_2 = timeResult_2 - v_5.second.timestamp,
      text_2 = v_6.first.path.toUpperCase(),
      text_3 = v_6.second.path.toUpperCase(),
      text_4 = v_5.first.path.toUpperCase(),
      text_5 = v_5.second.path.toUpperCase(),
      v_7 = text_2.includes("RUNTIMEBROKER") || text_3.includes("RUNTIMEBROKER") || text_4.includes("RUNTIMEBROKER") || text_5.includes("RUNTIMEBROKER"),
      v_8 = v_7 ? "[Overdue FD]" : "[Overdue]";
    log({
      rule: key,
      msg: "boa noite bruno",
      total_sequences: list.length,
      happened_ago: secondsToHms(value_2),
      first_seq_start: v_6.first.path,
      first_seq_end: v_6.second.path,
      last_seq_start: v_5.first.path,
      last_seq_end: v_5.second.path
    });
    result("Generic Method Bypass " + v_8, severe);
  }
}