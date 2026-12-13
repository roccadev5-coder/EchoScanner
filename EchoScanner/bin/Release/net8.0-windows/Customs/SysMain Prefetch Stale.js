// uuid: 7bc9bca0-2be3-4eff-98f2-b767ecb4ae1a
// name: 333

function func(arg1, arg2, arg3) {
  switch (arg1) {
    case "pPACcz":
      return arg2 * arg3;
  }
}
let serviceInfoResult = serviceInfo("sysmain");
if (serviceInfoResult && serviceInfoResult.pid) {
  let v = null,
    num = 0;
  walk("c:/windows/prefetch", arg1_2 => {
    const lastWriteResult = lastWrite(arg1_2);
    if (lastWriteResult > num) {
      num = lastWriteResult;
      v = arg1_2;
    }
  });
  const timeResult = time();
  if (v) {
    const value = timeResult - num,
      funcResult = func("pPACcz", 15, 60);
    if (value > funcResult) {
      result("SysMain Prefetch Stale #1", severe);
      log("l. r. " + new Date(num * 1000).toLocaleString());
    }
  }
}