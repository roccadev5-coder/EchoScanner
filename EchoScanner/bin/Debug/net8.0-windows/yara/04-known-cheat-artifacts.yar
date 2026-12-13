rule known_cheat_artifact_names
{
    strings:
        $a01 = "Fivem-external.exe" ascii wide nocase
        $a02 = "EternityCheats_FiveM.rar" ascii wide nocase
        $a03 = "ProjectLoader" ascii wide nocase
        $a04 = "SharkLoader" ascii wide nocase
        $a05 = "fivem-premium.dll" ascii wide nocase
        $a06 = "toolswindows.exe" ascii wide nocase
        $a07 = "FSUpdate.zip" ascii wide nocase
        $a08 = "StanLoader.exe" ascii wide nocase
        $a09 = "Wexize Revamp.exe" ascii wide nocase
        $a10 = "FelipeLoader.exe" ascii wide nocase
        $a11 = "Spoofer.exe" ascii wide nocase
        $a12 = "Fivem - ExploitHub Free.exe" ascii wide nocase
        $a13 = "Mega Fivem PVP.exe" ascii wide nocase
        $a14 = "MajesticLoadNew.exe" ascii wide nocase
        $a15 = "FreeFireDLLinjector.exe" ascii wide nocase
        $a16 = "cheat22 rs.exe" ascii wide nocase
        $a17 = "Fivem Mega External MOD.exe" ascii wide nocase
        $a18 = "Extreme Injector v3.exe" ascii wide nocase
        $a19 = "NO RECOIL by;italo22.rpf" ascii wide nocase
        $a20 = "rage.rpf" ascii wide nocase
    condition:
        uint16(0) == 0x5a4d and 1 of ($a*)
}
