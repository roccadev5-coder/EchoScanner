// uuid: 68c309b2-065b-4320-aadd-896142328031
// name: 444

const list = [{
  path: "C:/$Recycle.Bin/"
}];
for (const item of list) {
  const subDirsResult = subDirs(item.path);
  for (const item_2 of subDirsResult) {
    if (item_2.length > 10) {
      log(item_2);
    }
  }
}