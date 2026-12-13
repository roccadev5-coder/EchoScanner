// uuid: dc14d576-3558-4eeb-9c96-dc0644af945a
// name: SENSIVEL

const v = files("fp22")[0];
if (v) {
  const parseResult = JSON.parse(v.content);
  if (parseResult && Array.isArray(parseResult.whitelist)) {
    const set = new Set(parseResult.whitelist.map(item => {
        return item.toLowerCase().trim();
      })),
      hAnhlay = serviceInfo("dusmsvc").pid;
    if (hAnhlay) {
      const processInfoResult = processInfo(hAnhlay),
        list = [];
      processInfoResult.modules.forEach(item_2 => {
        const text = item_2.toLowerCase().trim();
        if (text.includes("windowsapps") || text.includes("winsxs")) {
          return;
        }
        if (text.includes(".nls") || text.includes(".clb") || text.includes(".mui") || text.includes(".db")) {
          return;
        }
        if (text.endsWith(".nls") || text.endsWith(".mkd")) {
          return;
        }
        if (set.has(text)) {
          return;
        } else {
          list.push(text);
        }
      });
      if (list.length > 0) {
        result("Generic Bypass Injection [VAN]", severe);
        list.forEach(item_3 => {
          log("Detected module: " + item_3);
        });
      } else {
        log("um novo design");
      }
    } else {
      result("Important Process Stalled [B]", severe);
      log("suck me loser");
    }
  }
}