// FiveM Check
// UUID: becb1bbc-e9e2-4718-b6e2-c344effccdd1
// Deobfuscated from 031_FiveM_Check_becb1bbc.json; detection messages, rules and paths preserved.
(function (runtime) {
  var entries;
  var count;
  var enabled;
  var patterns;
  var count2;
  var patterns2;
  var entries2;
  var record;
  var count3;
  function addValues(input, input2, input3) {
    switch (input) {
      case "FnffGUW":
        return input2 + input3;
    }
  }
  runtime.log("made by Tanji | FiveM Activity Detection");
  runtime.log("------ Made by Tanji ------");
  entries = [];
  count = 0;
  enabled = false;
  function decodeCharacterCodes(name3, path3, reason3, input4, input5, decodeCharacterCodes2) {
    if (!decodeCharacterCodes2) {
      decodeCharacterCodes2 = function () {
        var value = function () {
          var count5 = 0;
          var text;
          var instance;
          text = "";
          function runCheck2(input6) {
            return runCheck8(runCheck6(decodeCharacterCodes3(input6)));
          }
          function runCheck3(input7, input8) {
            return runCheck8(runCheck7(decodeCharacterCodes3(input7), decodeCharacterCodes3(input8)));
          }
          function runCheck4(input9, input10) {
            return runCheck9(runCheck7(decodeCharacterCodes3(input9), decodeCharacterCodes3(input10)));
          }
          function runCheck5(input11, input12, input13) {
            return runCheck10(runCheck7(decodeCharacterCodes3(input11), decodeCharacterCodes3(input12)), input13);
          }
          function runCheck6(input14) {
            return decodeCharacterCodes4(runCheck12(runCheck11(input14), input14.length * 8));
          }
          function runCheck7(input15, input16) {
            var value2 = runCheck11(input15);
            var count6;
            var value3;
            if (value2.length > 16) value2 = runCheck12(value2, input15.length * 8);
            var value4 = Array(16);
            var value5 = Array(16);
            for (count6 = 0; count6 < 16; count6++) {
              value4[count6] = value2[count6] ^ 909522486;
              value5[count6] = value2[count6] ^ 1549556828;
            }
            value3 = runCheck12(value4.concat(runCheck11(input16)), 512 + input16.length * 8);
            return decodeCharacterCodes4(runCheck12(value5.concat(value3), addValues("FnffGUW", 512, 256)));
          }
          function runCheck8(text2) {
            var value6;
            var text3;
            var value7;
            var count7;
            try {} catch (error) {
              count5 = 0;
            }
            value6 = count5 ? "0123456789ABCDEF" : "0123456789abcdef";
            text3 = "";
            value7 = void 0;
            for (count7 = 0; count7 < text2.length; count7++) {
              value7 = text2.charCodeAt(count7);
              text3 += value6.charAt(value7 >>> 4 & 15) + value6.charAt(value7 & 15);
            }
            return text3;
          }
          function runCheck9(text4) {
            var aBCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz012;
            var text5;
            var length2;
            var count8;
            try {} catch (error2) {
              text = "";
            }
            aBCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz012 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            text5 = "";
            length2 = text4.length;
            for (count8 = 0; count8 < length2; count8 += 3) {
              var value8 = text4.charCodeAt(count8) << 16 | (count8 + 1 < length2 ? text4.charCodeAt(count8 + 1) << 8 : 0) | (count8 + 2 < length2 ? text4.charCodeAt(count8 + 2) : 0);
              var count9;
              for (count9 = 0; count9 < 4; count9++) count8 * 8 + count9 * 6 > text4.length * 8 ? text5 += text : text5 += aBCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz012.charAt(value8 >>> 6 * (3 - count9) & 63);
            }
            return text5;
          }
          function runCheck10(text6, input17) {
            var length3 = input17.length;
            var value9;
            var value10;
            var text7;
            var value11;
            value9 = Array();
            var count10;
            var value12;
            var count11;
            var value13;
            value10 = Array(Math.ceil(text6.length / 2));
            for (count10 = 0; count10 < value10.length; count10++) value10[count10] = text6.charCodeAt(count10 * 2) << 8 | text6.charCodeAt(count10 * 2 + 1);
            while (value10.length > 0) {
              value13 = Array();
              count11 = 0;
              for (count10 = 0; count10 < value10.length; count10++) {
                count11 = (count11 << 16) + value10[count10];
                value12 = Math.floor(count11 / length3);
                count11 -= value12 * length3;
                if (value13.length > 0 || value12 > 0) value13[value13.length] = value12;
              }
              value9[value9.length] = count11;
              value10 = value13;
            }
            text7 = "";
            for (count10 = value9.length - 1; count10 >= 0; count10--) text7 += input17.charAt(value9[count10]);
            value11 = Math.ceil(text6.length * 8 / (Math.log(input17.length) / Math.log(2)));
            for (count10 = text7.length; count10 < value11; count10++) text7 = input17[0] + text7;
            return text7;
          }
          function decodeCharacterCodes3(text8) {
            var text9 = "";
            var value14;
            value14 = -1;
            var value15;
            var value16;
            while (++value14 < text8.length) {
              value15 = text8.charCodeAt(value14);
              value16 = value14 + 1 < text8.length ? text8.charCodeAt(value14 + 1) : 0;
              if (55296 <= value15 && value15 <= 56319 && 56320 <= value16 && value16 <= 57343) {
                value15 = 65536 + ((value15 & 1023) << 10) + (value16 & 1023);
                value14++;
              }
              if (value15 <= 127) text9 += String.fromCharCode(value15);else if (value15 <= 2047) text9 += String.fromCharCode(192 | value15 >>> 6 & 31, 128 | value15 & 63);else if (value15 <= 65535) text9 += String.fromCharCode(224 | value15 >>> 12 & 15, 128 | value15 >>> 6 & 63, 128 | value15 & 63);else if (value15 <= 2097151) text9 += String.fromCharCode(240 | value15 >>> 18 & 7, 128 | value15 >>> 12 & 63, 128 | value15 >>> 6 & 63, 128 | value15 & 63);
            }
            return text9;
          }
          function runCheck11(text10) {
            var value17 = Array(text10.length >> 2);
            var count12;
            var count12;
            for (count12 = 0; count12 < value17.length; count12++) value17[count12] = 0;
            for (count12 = 0; count12 < text10.length * 8; count12 += 8) value17[count12 >> 5] |= (text10.charCodeAt(count12 / 8) & 255) << 24 - count12 % 32;
            return value17;
          }
          function decodeCharacterCodes4(input18) {
            var text11 = "";
            var count13;
            for (count13 = 0; count13 < input18.length * 32; count13 += 8) text11 += String.fromCharCode(input18[count13 >> 5] >>> 24 - count13 % 32 & 255);
            return text11;
          }
          function compareValues(input19, input20) {
            return input19 >>> input20 | input19 << 32 - input20;
          }
          function compareValues2(input21, input22) {
            return input21 >>> input22;
          }
          function compareValues3(input23, input24, input25) {
            return input23 & input24 ^ ~input23 & input25;
          }
          function compareValues4(input26, input27, input28) {
            return input26 & input27 ^ input26 & input28 ^ input27 & input28;
          }
          function compareValues5(input29) {
            return compareValues(input29, 2) ^ compareValues(input29, 13) ^ compareValues(input29, 22);
          }
          function compareValues6(input30) {
            return compareValues(input30, 6) ^ compareValues(input30, 11) ^ compareValues(input30, 25);
          }
          function compareValues7(input31) {
            return compareValues(input31, 7) ^ compareValues(input31, 18) ^ compareValues2(input31, 3);
          }
          function compareValues8(input32) {
            return compareValues(input32, 17) ^ compareValues(input32, 19) ^ compareValues2(input32, 10);
          }
          instance = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998);
          function runCheck12(input33, input34) {
            var instance2 = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
            var instance3;
            instance3 = new Array(64);
            var item;
            var item2;
            var item3;
            var item4;
            var item5;
            var item6;
            var item7;
            var item8;
            var count14;
            var count15;
            var value18;
            var value19;
            input33[input34 >> 5] |= 128 << 24 - input34 % 32;
            input33[(input34 + 64 >> 9 << 4) + 15] = input34;
            for (count14 = 0; count14 < input33.length; count14 += 16) {
              item = instance2[0];
              item2 = instance2[1];
              item3 = instance2[2];
              item4 = instance2[3];
              item5 = instance2[4];
              item6 = instance2[5];
              item7 = instance2[6];
              item8 = instance2[7];
              for (count15 = 0; count15 < 64; count15++) {
                count15 < 16 ? instance3[count15] = input33[count15 + count14] : instance3[count15] = compareValues9(compareValues9(compareValues9(compareValues8(instance3[count15 - 2]), instance3[count15 - 7]), compareValues7(instance3[count15 - 15])), instance3[count15 - 16]);
                value18 = compareValues9(compareValues9(compareValues9(compareValues9(item8, compareValues6(item5)), compareValues3(item5, item6, item7)), instance[count15]), instance3[count15]);
                value19 = compareValues9(compareValues5(item), compareValues4(item, item2, item3));
                item8 = item7;
                item7 = item6;
                item6 = item5;
                item5 = compareValues9(item4, value18);
                item4 = item3;
                item3 = item2;
                item2 = item;
                item = compareValues9(value18, value19);
              }
              instance2[0] = compareValues9(item, instance2[0]);
              instance2[1] = compareValues9(item2, instance2[1]);
              instance2[2] = compareValues9(item3, instance2[2]);
              instance2[3] = compareValues9(item4, instance2[3]);
              instance2[4] = compareValues9(item5, instance2[4]);
              instance2[5] = compareValues9(item6, instance2[5]);
              instance2[6] = compareValues9(item7, instance2[6]);
              instance2[7] = compareValues9(item8, instance2[7]);
            }
            return instance2;
          }
          function compareValues9(input35, input36) {
            var value20 = (input35 & 65535) + (input36 & 65535);
            var value21;
            value21 = (input35 >> 16) + (input36 >> 16) + (value20 >> 16);
            return value21 << 16 | value20 & 65535;
          }
          return {
            hex: runCheck2,
            b64: runCheck4,
            any: runCheck5,
            hex_hmac: runCheck3,
            b64_hmac: runCheck4,
            any_hmac: runCheck5
          };
        }();
        console.log(value);
      };
    }
    entries.push({
      name: name3,
      path: path3,
      reason: reason3
    });
    if (count < 2) {
      runtime.result(name3 + " | " + reason3, runtime.severe);
      count++;
    }
  }
  function runCheck(name4, path4, reason4, input37, input38) {
    entries.push({
      name: name4,
      path: path4,
      reason: reason4
    });
  }
  try {
    runtime.walk("C:\\Windows\\Prefetch", function (filePath) {
      var lowercaseText;
      var text12;
      lowercaseText = filePath.toLowerCase();
      text12 = lowercaseText.split("\\").pop();
      if (!text12.endsWith(".pf")) {
        return;
      }
      if (text12.indexOf("fivem") !== -1 || text12.indexOf("citizenfx") !== -1 || text12.indexOf("grandtheftauto") !== -1 || text12.indexOf("gta5") !== -1) {
        enabled = true;
        try {
          var fileSize2;
          fileSize2 = runtime.fileSize(filePath);
          runCheck("FiveM Prefetch", filePath, "FiveM was executed (" + text12.replace(".pf", "") + ")");
        } catch (error3) {
          runCheck("FiveM Prefetch", filePath, "FiveM was executed");
        }
      }
    });
  } catch (error4) {}
  try {
    runtime.walk("C:\\Users", function (filePath2) {
      var lowercaseText2;
      var value22;
      lowercaseText2 = filePath2.toLowerCase();
      value22 = lowercaseText2.split("\\").pop();
      if (lowercaseText2.indexOf("\\appdata\\local\\fivem\\") !== -1 || lowercaseText2.indexOf("\\appdata\\local\\citizenfx\\") !== -1) {
        enabled = true;
        if (value22.endsWith(".dmp") || value22.endsWith(".mdmp")) {
          runCheck("FiveM Crash", filePath2, "FiveM crash dump found");
        }
        if (value22 === "console.log" || value22 === "debug.log" || value22 === "fivem.log") {
          try {
            var fileSize3 = runtime.fileSize(filePath2);
            if (fileSize3 > 0) {
              runCheck("FiveM Log", filePath2, "FiveM log file found (" + fileSize3 + " bytes)");
            }
          } catch (error5) {}
        }
        if (value22 === "citizenfx.log" || value22.indexOf("citizenfx.log.") !== -1) {
          try {
            var fileSize3 = runtime.fileSize(filePath2);
            if (fileSize3 > 0) {
              runCheck("FiveM CitFX Log", filePath2, "CitizenFX log found (" + fileSize3 + " bytes)");
            }
          } catch (error6) {}
        }
        if (lowercaseText2.indexOf("\\fivem\\fivem.app\\cache\\") !== -1 && value22 === "priv") {
          runCheck("FiveM Cache", filePath2, "FiveM server cache found (connected to server)");
        }
        if (lowercaseText2.indexOf("\\fivem.app\\server-cache\\") !== -1) {
          enabled = true;
          runCheck("FiveM Server", filePath2, "Server cache: " + value22);
        }
      }
    });
  } catch (error7) {}
  patterns = ["C:\\FiveM", "D:\\FiveM", "E:\\FiveM", "C:\\Games\\FiveM", "D:\\Games\\FiveM"];
  for (count2 = 0; count2 < patterns.length; count2++) try {
    runtime.walk(patterns[count2], function (filePath3) {
      var lowercaseText3;
      var value23;
      var fileNames;
      var count16;
      lowercaseText3 = filePath3.toLowerCase();
      value23 = lowercaseText3.split("\\").pop();
      if (value23 === "fivem.exe" || value23 === "fivem_b2372.exe" || value23.indexOf("fivem_b") !== -1) {
        enabled = true;
        try {
          var fileSize4;
          fileSize4 = runtime.fileSize(filePath3);
          runCheck("FiveM Install", filePath3, "FiveM installed (" + fileSize4 + " bytes)");
        } catch (error8) {
          runCheck("FiveM Install", filePath3, "FiveM installed");
        }
      }
      fileNames = ["d3d9.dll", "dinput8.dll", "winmm.dll", "version.dll", "dxgi.dll", "d3d11.dll", "cryptbase.dll", "dwmapi.dll"];
      for (count16 = 0; count16 < fileNames.length; count16++) if (value23 === fileNames[count16]) {
        decodeCharacterCodes("Cheat DLL", filePath3, "Suspicious DLL in FiveM dir: " + value23);
      }
    });
  } catch (error9) {}
  try {
    runtime.walk("C:\\Users", function (text13) {
      var lowercaseText4 = text13.toLowerCase();
      var text14;
      text14 = lowercaseText4.split("\\").pop();
      if (lowercaseText4.indexOf("\\recent\\") !== -1 && text14.endsWith(".lnk")) {
        if (text14.indexOf("fivem") !== -1 || text14.indexOf("citizenfx") !== -1 || text14.indexOf("gta") !== -1) {
          enabled = true;
          runCheck("FiveM Shortcut", text13, "Recent FiveM shortcut: " + text14.replace(".lnk", ""));
        }
      }
    });
  } catch (error10) {}
  patterns2 = ["eulen", "hammerhead", "dragonfly", "paysign", "brutan", "redengine", "executor", "txadmin", "bypass", "spoofer", "inject", "dumper", "bigbase"];
  try {
    runtime.walk("C:\\Users", function (text15) {
      var lowercaseText5;
      var value24;
      var count17;
      lowercaseText5 = text15.toLowerCase();
      value24 = lowercaseText5.split("\\").pop();
      if (lowercaseText5.indexOf("\\desktop\\") === -1 && lowercaseText5.indexOf("\\downloads\\") === -1) {
        return;
      }
      for (count17 = 0; count17 < patterns2.length; count17++) {
        if (value24.indexOf(patterns2[count17]) !== -1) {
          decodeCharacterCodes("FiveM Cheat", text15, "FiveM cheat file: " + value24);
          break;
        }
      }
    });
  } catch (error11) {}
  runtime.log("DETECTION                  | REASON                        | LOCATION");
  runtime.log("-----------------------------------------------------------------------");
  entries2 = [];
  record = {};
  for (count3 = 0; count3 < entries.length; count3++) if (!record[entries[count3].path]) {
    record[entries[count3].path] = true;
    entries2.push(entries[count3]);
  }
  if (entries2.length > 0) {
    var entries3;
    var count4;
    entries3 = [];
    for (count4 = 0; count4 < entries2.length; count4++) {
      var fileEntry;
      var name2;
      var reason2;
      var path2;
      fileEntry = entries2[count4];
      name2 = fileEntry.name;
      while (name2.length < 24) name2 += " ";
      reason2 = fileEntry.reason;
      while (reason2.length < 27) reason2 += " ";
      path2 = fileEntry.path;
      if (path2.length > 40) {
        path2 = "..." + path2.substring(path2.length - 37);
      }
      entries3.push(name2 + " | " + reason2 + " | " + path2);
    }
    runtime.log(entries3);
    runtime.log("-----------------------------------------------------------------------");
    if (enabled) {
      runtime.log("Result: FiveM was found on this system (" + entries2.length + " traces)");
    } else {
      runtime.log("Result: DETECTED (" + entries2.length + " files)");
    }
  } else {
    runtime.log("CLEAN                      | FiveM not found               | N/A");
    runtime.log("-----------------------------------------------------------------------");
    if (enabled) {
      runtime.log("FiveM was detected but no threats found.");
    } else {
      runtime.log("FiveM was never used on this system.");
    }
  }
})({
  get global() {
    return global;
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
  get walk() {
    return walk;
  },
  get buildCharMap() {
    return buildCharMap;
  },
  get fileSize() {
    return fileSize;
  },
  get List() {
    return List;
  },
  get typeOfExports() {
    return typeof exports;
  }
});
