function checkVirusProtectionDisabled() {
    var defender = processIDs("MsMpEng.exe").length;
    var nis = processIDs("NisSrv.exe").length;

    if (defender === 0 && nis === 0) {
        result("Windows Defender antivirus processes are not running", warning);
    } else {
        result("Windows Defender is running", good);
    }
}

checkVirusProtectionDisabled();
