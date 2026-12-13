// CheckUefiSecureBootMismatch_OpenSavePidlMRU
// UUID: 2868585f-bae7-4f0a-8233-77f6fcd5e81e
// Deobfuscated from 011_CheckUefiSecureBootMismatch_OpenSavePidlMRU_2868585f.json; detection messages, rules and paths preserved.
(function (runtime) {
  function setFunctionLength(input, value = 1) {
    Object.defineProperty(input, "length", {
      value: value,
      configurable: false
    });
    return input;
  }
  return function () {
    "use strict";

    var cache;
    var value2;
    var checkUefiSecureBootMismatchOpenSavePidlMRUText;
    var enabled;
    var entries;
    var entries2;
    var entries3;
    var enabled2;
    var count;
    var textContent;
    var entries4;
    var value3;
    var value4;
    var value5;
    var value6;
    var value7;
    var value8;
    var count2;
    var count3;
    cache = Object.create(null);
    value2 = void 0;
    function dispatchOperation(input2, input3, input4, value9 = {
      runCheck: 1,
      runCheck2: 1
    }, input5, input6, vWB3Gpiiur, record) {
      vWB3Gpiiur = void 0;
      record = {
        runCheck: function (input7, input8) {
          var [value10] = value2;
          enabled = true;
          entries.push(value10);
          writeLog("[UEFI][DETECTION] " + value10);
        },
        runCheck2: function (input9, input10, input11) {
          var [value11] = value2;
          input11 = toLowercaseText(value11);
          if (["true", "1", "yes", "on"].indexOf(input11) !== -1) {
            return true;
          }
          if (["false", "0", "no", "off"].indexOf(input11) !== -1) {
            return false;
          }
          return null;
        }
      };
      if (input3 === "WeMno368DI") {
        value2 = [];
      }
      if (input3 === "yPMgIFj1yh") {
        function runCheck5() {
          var runCheck6 = function (...value12) {
            value2 = value12;
            return record[input2].apply(this);
          };
          var input22;
          input22 = value9[input2];
          if (input22) {
            setFunctionLength(runCheck6, input22);
          }
          return runCheck6;
        }
        vWB3Gpiiur = cache[input2] || (cache[input2] = runCheck5());
      } else {
        vWB3Gpiiur = record[input2]();
      }
      if (input4 === "Fdp4yFpJ7k") {
        return {
          VWB3Gpiiur: vWB3Gpiiur
        };
      } else {
        return vWB3Gpiiur;
      }
    }
    if (runtime.typeOfPlatform !== "undefined" && runtime.platform !== "windows") {
      return;
    }
    checkUefiSecureBootMismatchOpenSavePidlMRUText = "CheckUefiSecureBootMismatch_OpenSavePidlMRU";
    enabled = false;
    entries = [];
    entries2 = [];
    entries3 = [];
    enabled2 = false;
    count = 350;
    function writeLog(input12) {
      try {
        if (runtime.typeOfLog === "function") {
          runtime.log(String(input12));
        }
      } catch (error) {}
    }
    function replaceText(input13, input14, input15) {
      if (input13 === null || typeof input13 === "undefined") {
        return "";
      }
      return String(input13).replace(new RegExp("^\\s+|\\s+$", "g"), "");
    }
    function toLowercaseText(input16) {
      return replaceText(input16).toLowerCase();
    }
    function runCheck(input17, input18, input19, input20, input21) {
      input21 = input17 + "=" + String(input18);
      entries3.push(input21);
      writeLog("[UEFI][DATA] " + input21);
    }
    function runCheck2(input23, input24, input25) {
      entries2.push(input23);
      writeLog("[UEFI][WARN] " + input23);
    }
    function runCheck3(input26, input27, input28) {
      input27 = replaceText(input26);
      if (!input27) {
        return null;
      }
      input28 = parseInt(input27, 10);
      return isNaN(input28) ? null : input28;
    }
    function serializeData(input29, input30, input31, cache2, entries5, dispatchOperation2, entries6) {
      if (!dispatchOperation2) {
        dispatchOperation2 = function (input32, input33, input34, value13 = {
          kGijUV: 1
        }, input35, input36, qlNtz4uw76, record2) {
          qlNtz4uw76 = void 0;
          record2 = {
            kGijUV: function (input37, input38, input39, parts, input40, input41, patterns, input42) {
              var [text] = entries5;
              if (text === null || typeof text === "undefined") {
                return;
              }
              if (Array.isArray(text)) {
                for (input39 = 0; input39 < text.length; input39++) {
                  entries5 = [text[input39]];
                  new dispatchOperation2("kGijUV", "fLom9hZH6m", "d4dNFwrjOs").QlNtz4uw76;
                }
                return;
              }
              if (typeof text === "string") {
                parts = text.split(new RegExp("\\r?\\n", ""));
                for (input40 = 0; input40 < parts.length; input40++) {
                  input41 = replaceText(parts[input40]);
                  if (input41) {
                    qlNtz4uw76.push(input41);
                  }
                }
                return;
              }
              if (typeof text === "object") {
                patterns = ["stdout", "output", "result", "data", "text"];
                for (input42 = 0; input42 < patterns.length; input42++) if (typeof text[patterns[input42]] !== "undefined") {
                  entries5 = [text[patterns[input42]]];
                  dispatchOperation2("kGijUV");
                  return;
                }
                try {
                  qlNtz4uw76.push(JSON.stringify(text));
                } catch (error2) {
                  qlNtz4uw76.push(String(text));
                }
              }
            }
          };
          if (input33 === "XR4eY9pM3Q") {
            entries5 = [];
          }
          if (input33 === "ztuuvZD78R") {
            function runCheck7() {
              var runCheck8 = function (...value14) {
                entries5 = value14;
                return record2[input32].apply(this);
              };
              var input322;
              input322 = value13[input32];
              if (input322) {
                setFunctionLength(runCheck8, input322);
              }
              return runCheck8;
            }
            qlNtz4uw76 = cache2[input32] || (cache2[input32] = runCheck7());
          } else {
            qlNtz4uw76 = record2[input32]();
          }
          return input34 === "d4dNFwrjOs" ? {
            QlNtz4uw76: qlNtz4uw76
          } : qlNtz4uw76;
        };
      }
      cache2 = Object.create(null);
      entries5 = void 0;
      entries6 = [];
      entries5 = [input29];
      dispatchOperation2("kGijUV");
      return entries6;
    }
    function extractSubstring(input43, input44, input45, record3, input46, text2, parts2, input47, input48) {
      record3 = {};
      for (input46 = 0; input46 < input43.length; input46++) {
        text2 = replaceText(input43[input46]);
        if (text2.indexOf("ECHO_KV|") !== 0) {
          continue;
        }
        parts2 = text2.split("|");
        if (parts2.length < 3) {
          continue;
        }
        input47 = replaceText(parts2[1]);
        input48 = replaceText(parts2.slice(2).join("|"));
        if (input47) {
          record3[input47] = input48;
        }
      }
      return record3;
    }
    function runCheck4(input49, input50, input51, input52, input53, input54, input55) {
      if (!Array.isArray(input50)) {
        return;
      }
      input54 = input51 || 250;
      for (input55 = 0; input55 < input50.length && input55 < input54; input55++) writeLog(input49 + " " + input50[input55]);
      if (input50.length > input54) {
        writeLog(input49 + " ... truncated " + (input50.length - input54) + " additional lines");
      }
    }
    textContent = `
$ErrorActionPreference = "Continue"

function Out-KV {
    param(
        [string]$Key,
        [object]$Value
    )

    if ($null -eq $Value) {
        Write-Output ("ECHO_KV|" + $Key + "|")
        return
    }

    $s = [string]$Value
    $s = $s.Replace([string][char]13, " ")
    $s = $s.Replace([string][char]10, " ")
    $s = $s.Replace("|", "_")

    if ($s.Length -gt 1200) {
        $s = $s.Substring(0, 1200)
    }

    Write-Output ("ECHO_KV|" + $Key + "|" + $s)
}

Out-KV "CollectorStartedUtc" ([DateTime]::UtcNow.ToString("o"))
Out-KV "ComputerName" $env:COMPUTERNAME
Out-KV "Is64BitOS" ([Environment]::Is64BitOperatingSystem)

# --------------------------------------------------
# OPERATING SYSTEM
# --------------------------------------------------

try {
    $os = Get-CimInstance Win32_OperatingSystem -ErrorAction Stop

    Out-KV "OSCaption" $os.Caption
    Out-KV "OSVersion" $os.Version
    Out-KV "OSBuildNumber" $os.BuildNumber
    Out-KV "LastBootUpTime" $os.LastBootUpTime
}
catch {
    Out-KV "OSInfoError" $_.Exception.Message
}

try {
    $cs = Get-CimInstance Win32_ComputerSystem -ErrorAction Stop

    Out-KV "Manufacturer" $cs.Manufacturer
    Out-KV "Model" $cs.Model
    Out-KV "SystemType" $cs.SystemType
    Out-KV "HypervisorPresent" $cs.HypervisorPresent
}
catch {
    Out-KV "ComputerSystemError" $_.Exception.Message
}

# --------------------------------------------------
# FIRMWARE MODE
# --------------------------------------------------

try {
    $fw = Get-ItemProperty -Path "HKLM:\\SYSTEM\\CurrentControlSet\\Control" -Name "PEFirmwareType" -ErrorAction Stop

    Out-KV "PEFirmwareType" $fw.PEFirmwareType
}
catch {
    Out-KV "PEFirmwareTypeError" $_.Exception.Message
}

# --------------------------------------------------
# SECURE BOOT REGISTRY
# --------------------------------------------------

$regPath = "HKLM:\\SYSTEM\\CurrentControlSet\\Control\\SecureBoot\\State"

try {
    $sb = Get-ItemProperty -Path $regPath -ErrorAction Stop

    Out-KV "RegPathExists" "true"
    Out-KV "RegUEFISecureBootEnabled" $sb.UEFISecureBootEnabled
    Out-KV "RegSetupMode" $sb.SetupMode
    Out-KV "RegAuditMode" $sb.AuditMode
}
catch {
    Out-KV "RegPathExists" "false"
    Out-KV "RegSecureBootStateError" $_.Exception.Message
}

# --------------------------------------------------
# FIRMWARE SECURE BOOT QUERY
# --------------------------------------------------

try {
    $confirm = Confirm-SecureBootUEFI -ErrorAction Stop

    Out-KV "ConfirmSecureBootUEFI_Result" $confirm
    Out-KV "ConfirmSecureBootUEFI_Error" ""
}
catch {
    Out-KV "ConfirmSecureBootUEFI_Result" "ERROR"
    Out-KV "ConfirmSecureBootUEFI_Error" $_.Exception.Message
}

# --------------------------------------------------
# UEFI VARIABLES
# --------------------------------------------------

$uefiVars = @(
    "SecureBoot",
    "SetupMode",
    "AuditMode",
    "DeployedMode",
    "PK",
    "KEK",
    "db",
    "dbx"
)

foreach ($name in $uefiVars) {
    try {
        $v = Get-SecureBootUEFI -Name $name -ErrorAction Stop

        Out-KV ("UEFIVar_" + $name + "_Exists") "true"

        if ($null -ne $v.Bytes) {
            Out-KV ("UEFIVar_" + $name + "_ByteLength") $v.Bytes.Length

            $take = [Math]::Min(16, $v.Bytes.Length)
            $first = ""

            if ($take -gt 0) {
                $first = (
                    ($v.Bytes | Select-Object -First $take) |
                    ForEach-Object { $_.ToString("X2") }
                ) -join ""
            }

            Out-KV ("UEFIVar_" + $name + "_First16Hex") $first
        }

        if ($null -ne $v.Attributes) {
            Out-KV ("UEFIVar_" + $name + "_Attributes") $v.Attributes
        }
    }
    catch {
        Out-KV ("UEFIVar_" + $name + "_Exists") "false"
        Out-KV ("UEFIVar_" + $name + "_Error") $_.Exception.Message
    }
}

# --------------------------------------------------
# OPENSAVEPIDLMRU
# --------------------------------------------------

$openSavePath = "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\ComDlg32\\OpenSavePidlMRU"

try {
    $openSaveKey = Get-Item -LiteralPath $openSavePath -ErrorAction Stop

    Out-KV "OpenSavePidlMRU_KeyExists" "true"

    $subKeys = @($openSaveKey.GetSubKeyNames())

    Out-KV "OpenSavePidlMRU_SubKeyCount" $subKeys.Count

    $entryCount = 0

    foreach ($subKeyName in $subKeys) {
        try {
            $subPath = Join-Path $openSavePath $subKeyName
            $subKey = Get-Item -LiteralPath $subPath -ErrorAction Stop

            $valueNames = @($subKey.GetValueNames())

            foreach ($valueName in $valueNames) {
                try {
                    $valueData = $subKey.GetValue(
                        $valueName,
                        $null,
                        [Microsoft.Win32.RegistryValueOptions]::DoNotExpandEnvironmentNames
                    )

                    $valueType = $subKey.GetValueKind($valueName).ToString()

                    $entryCount++

                    $prefix = "OpenSave_" + $subKeyName + "_" + $valueName

                    Out-KV ($prefix + "_Type") $valueType

                    if ($null -eq $valueData) {
                        Out-KV ($prefix + "_Data") ""
                    }
                    elseif ($valueData -is [byte[]]) {
                        Out-KV ($prefix + "_ByteLength") $valueData.Length

                        $take = [Math]::Min(64, $valueData.Length)
                        $hex = ""

                        if ($take -gt 0) {
                            $hex = (
                                $valueData[0..($take - 1)] |
                                ForEach-Object { $_.ToString("X2") }
                            ) -join ""
                        }

                        Out-KV ($prefix + "_HexPreview") $hex
                    }
                    elseif ($valueData -is [array]) {
                        Out-KV ($prefix + "_Data") ($valueData -join ",")
                    }
                    else {
                        Out-KV ($prefix + "_Data") ([string]$valueData)
                    }
                }
                catch {
                    Out-KV ("OpenSaveEntryError_" + $subKeyName + "_" + $valueName) $_.Exception.Message
                }
            }
        }
        catch {
            Out-KV ("OpenSaveSubKeyError_" + $subKeyName) $_.Exception.Message
        }
    }

    Out-KV "OpenSavePidlMRU_EntryCount" $entryCount
}
catch {
    Out-KV "OpenSavePidlMRU_KeyExists" "false"
    Out-KV "OpenSavePidlMRU_Error" $_.Exception.Message
}

# --------------------------------------------------
# WINDOWS EVENT LOGS
# --------------------------------------------------

$logsToCollect = @(
    "Microsoft-Windows-Kernel-Boot/Operational",
    "Microsoft-Windows-Kernel-Boot/Admin",
    "Microsoft-Windows-CodeIntegrity/Operational",
    "Microsoft-Windows-TPM-WMI/Operational"
)

foreach ($logName in $logsToCollect) {
    try {
        $evs = Get-WinEvent -LogName $logName -MaxEvents 25 -ErrorAction Stop

        foreach ($ev in $evs) {
            $msg = ""

            try {
                $msg = [string]$ev.Message
            }
            catch {
                $msg = ""
            }

            $msg = $msg.Replace([string][char]13, " ")
            $msg = $msg.Replace([string][char]10, " ")
            $msg = $msg.Replace("|", "_")

            if ($msg.Length -gt 250) {
                $msg = $msg.Substring(0, 250)
            }

            $eventValue = ""

            if ($null -ne $ev.TimeCreated) {
                $eventValue = $ev.TimeCreated.ToString("o") + " "
            }

            $eventValue += $msg

            Out-KV ("Event_" + $logName + "_" + $ev.Id + "_" + $ev.RecordId) $eventValue
        }
    }
    catch {
        Out-KV ("EventLog_" + $logName + "_Error") $_.Exception.Message
    }
}

Out-KV "CollectorFinishedUtc" ([DateTime]::UtcNow.ToString("o"))
`;
    entries4 = [];
    try {
      if (runtime.typeOfPerformPS !== "function") {
        runCheck2("performPS() is not available.");
      } else {
        var performPSResult = runtime.performPS(textContent);
        entries4 = serializeData(performPSResult);
      }
    } catch (error3) {
      runCheck2("PowerShell collector failed: " + String(error3));
    }
    if (enabled2) {
      runCheck4("[UEFI][RAW-PS]", entries4, count);
    }
    value3 = extractSubstring(entries4);
    if (entries4.length === 0) {
      runCheck2("PowerShell returned no readable output.");
    }
    runCheck("Check", checkUefiSecureBootMismatchOpenSavePidlMRUText);
    runCheck("ComputerName", value3.ComputerName || "unknown");
    runCheck("OSVersion", value3.OSVersion || "unknown");
    runCheck("PEFirmwareType", value3.PEFirmwareType || "unknown");
    runCheck("RegPathExists", value3.RegPathExists || "unknown");
    value4 = runCheck3(value3.PEFirmwareType);
    if (value4 === 1) {
      runCheck("BootMode", "Legacy BIOS");
    } else {
      if (value4 === 2) {
        runCheck("BootMode", "UEFI");
      } else {
        runCheck2("Firmware boot mode could not be determined.");
      }
    }
    value5 = (value2 = [value3.RegUEFISecureBootEnabled], dispatchOperation("runCheck2"));
    value6 = (value2 = [value3.ConfirmSecureBootUEFI_Result], dispatchOperation("runCheck2"));
    value5 !== null ? runCheck("RegistrySecureBoot", value5) : runCheck2("Registry Secure Boot state is unavailable.");
    value6 !== null ? runCheck("FirmwareSecureBoot", value6) : runCheck2("Confirm-SecureBootUEFI did not return a usable boolean.");
    if (value5 !== null && value6 !== null) {
      if (value5 !== value6) {
        runCheck2("Secure Boot registry state differs from firmware state. Manual verification required.");
        runCheck("SecureBootStateMismatch", true);
      } else {
        runCheck("SecureBootStateMismatch", false);
      }
    }
    value7 = toLowercaseText(value3.UEFIVar_SecureBoot_Exists) === "true";
    runCheck("UEFISecureBootVariableExists", value7);
    if (value3.UEFIVar_SecureBoot_ByteLength) {
      runCheck("UEFISecureBootVariableByteLength", value3.UEFIVar_SecureBoot_ByteLength);
    }
    if (value3.UEFIVar_SecureBoot_First16Hex) {
      runCheck("UEFISecureBootVariableFirst16Hex", value3.UEFIVar_SecureBoot_First16Hex);
    }
    value8 = toLowercaseText(value3.OpenSavePidlMRU_KeyExists) === "true";
    runCheck("OpenSavePidlMRU_KeyExists", value8);
    runCheck("OpenSavePidlMRU_SubKeyCount", value3.OpenSavePidlMRU_SubKeyCount || "unknown");
    runCheck("OpenSavePidlMRU_EntryCount", value3.OpenSavePidlMRU_EntryCount || "unknown");
    if (!value8) {
      runCheck2("OpenSavePidlMRU key could not be read or does not exist.");
    }
    writeLog("[UEFI][SUMMARY] Check: " + checkUefiSecureBootMismatchOpenSavePidlMRUText);
    writeLog("[UEFI][SUMMARY] Evidence: " + entries3.length);
    writeLog("[UEFI][SUMMARY] Warnings: " + entries2.length);
    writeLog("[UEFI][SUMMARY] Reasons: " + entries.length);
    writeLog("[UEFI][SUMMARY] Suspicious: " + enabled);
    for (count2 = 0; count2 < entries.length; count2++) writeLog("[UEFI][SUMMARY][REASON] " + entries[count2]);
    for (count3 = 0; count3 < entries2.length; count3++) {
      writeLog("[UEFI][SUMMARY][WARNING] " + entries2[count3]);
    }
    if (enabled) {
      writeLog("[UEFI][SUMMARY] Investigation required.");
    } else {
      writeLog("[UEFI][SUMMARY] No confirmed detection from this check.");
    }
  }();
})({
  get global() {
    return global;
  },
  get platform() {
    return platform;
  },
  get log() {
    return log;
  },
  get performPS() {
    return performPS;
  },
  get typeOfPlatform() {
    return typeof platform;
  },
  get typeOfLog() {
    return typeof log;
  },
  get typeOfPerformPS() {
    return typeof performPS;
  }
});
