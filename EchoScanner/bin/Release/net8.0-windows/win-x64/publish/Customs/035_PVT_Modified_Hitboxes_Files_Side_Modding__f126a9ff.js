// PVT | Modified Hitboxes Files (Side Modding)
// UUID: f126a9ff-74a4-4744-9849-21ca3ef6cfd6
// Deobfuscated from 035_PVT_Modified_Hitboxes_Files_Side_Modding__f126a9ff.json; detection messages, rules and paths preserved.
(function (runtime) {
  var cache;
  var value;
  cache = Object.create(null);
  value = void 0;
  function dispatchOperation(input, input2, input3, value2 = {
    fkqWye: 2
  }, input4, input5, input6, record) {
    input6 = void 0;
    record = {
      fkqWye: function (input7, input8) {
        var [value3, value4] = value;
        let fileSize2 = runtime.fileSize(value3 + "\\x64a.rpf");
        if (fileSize2 != 0) {
          if (entries.includes(fileSize2)) {
            runtime.log("==========================");
            runtime.log("Hitbox Legit [XT] (" + fileSize2 + "), GTA-V Installed on " + value4 + ")");
            runtime.log("==========================");
          } else {
            runtime.log("==========================");
            runtime.log("Hitbox Modified [XT] (" + fileSize2 + "), GTA-V Installed on " + value4 + ")");
            runtime.log("==========================");
            runtime.result("[[TYPE A]] Hitbox Modified", runtime.severe);
          }
        }
      }
    };
    if (input2 === "8QYRnW66EH") {
      value = [];
    }
    if (input2 === "Zq6b5fvgnm") {
      function runCheck() {
        var runCheck2 = function (...value5) {
          value = value5;
          return record[input].apply(this);
        };
        var input9;
        input9 = value2[input];
        if (input9) {
          setFunctionLength(runCheck2, input9);
        }
        return runCheck2;
      }
      input6 = cache[input] || (cache[input] = runCheck());
    } else {
      input6 = record[input]();
    }
    if (input3 === "HX8hZ1l2Er") {
      return {
        "6KJTmY9jB3": input6
      };
    } else {
      return input6;
    }
  }
  function setFunctionLength(input10, value6 = 1) {
    Object.defineProperty(input10, "length", {
      value: value6,
      configurable: false
    });
    return input10;
  }
  const rockstarGamesGrandTheftAutoVLegacyDirectory = "C:\\Program Files\\Rockstar Games\\Grand Theft Auto V Legacy";
  const epicGamesGTAVDirectory = "C:\\Program Files\\Epic Games\\GTAV";
  const commonGrandTheftAutoVLegacyDirectory = "C:\\Program Files (x86)\\Steam\\SteamApps\\common\\Grand Theft Auto V Legacy";
  const entries = [48707584];
  value = [rockstarGamesGrandTheftAutoVLegacyDirectory, "Rockstar Games"];
  dispatchOperation("fkqWye");
  value = [epicGamesGTAVDirectory, "Epic Games"];
  dispatchOperation("fkqWye");
  return value = [commonGrandTheftAutoVLegacyDirectory, "Steam"], dispatchOperation("fkqWye");
})({
  get global() {
    return global;
  },
  get fileSize() {
    return fileSize;
  },
  get log() {
    return log;
  },
  get result() {
    return result;
  },
  get severe() {
    return severe;
  },
  get exports() {
    return exports;
  },
  get typeOfExports() {
    return typeof exports;
  }
});
