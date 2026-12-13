// uuid: 5797a8c6-4d16-eca3-a344-68a7fad0a489
// name: g_M | Prefetch Logs

return function v() {
  var v_2, v_3, v_4;
  v_2 = {
    ["d3dcompiler_43.dll"]: true,
    ["d3dcompiler_47.dll"]: true,
    ["d3dx9_43.dll"]: true,
    ["d3dx10_43.dll"]: true,
    ["d3dx11_43.dll"]: true
  };
  v_3 = currentUserFolder.replace(new RegExp("\\/", "g"), "\\").split("\\")[0] + "\\";
  v_4 = [];
  walk(v_3 + "Windows\\Prefetch", function (arg1) {
    var v_5, v_6, v_7, v_8;
    if (!new RegExp("\\.pf$", "i").test(arg1)) {
      return;
    }
    v_5 = undefined;
    try {
      v_5 = prefetch(arg1);
    } catch (err) {
      return;
    }
    if (!v_5 || !Array.isArray(v_5.files_accessed)) {
      return;
    }
    v_6 = false;
    v_7 = v_5.files_accessed;
    for (v_8 = 0; v_8 < v_7.length; v_8++) {
      var v_9;
      v_9 = String(v_7[v_8] || "").split(new RegExp("[\\\\/]", "")).pop().toLowerCase();
      if (v_2[v_9]) {
        v_6 = true;
        break;
      }
    }
    if (!v_6) {
      return;
    }
    v_4.push(v_5);
  });
  log("PrefetchDxCollector", {
    total: v_4.length,
    entries: v_4
  });
}();