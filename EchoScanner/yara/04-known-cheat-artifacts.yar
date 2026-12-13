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
        $a21 = "LoaderC.exe" ascii wide nocase
        $a22 = "visior.exe" ascii wide nocase
        $a23 = "chrome_2.exe" ascii wide nocase
        $a24 = "Chrome_spoofado.exe" ascii wide nocase
        $a25 = "RESetup.exe" ascii wide nocase
        $a26 = "Silent_AIM_by" ascii wide nocase
        $a27 = "Movement_AIM_by" ascii wide nocase
        $a28 = "NoRecoilVIP_by" ascii wide nocase
        $a29 = "Combo_Muro_by" ascii wide nocase
        $a30 = "windows_lite.iso" ascii wide nocase
        $a31 = "MixCodes" ascii wide nocase
        $a32 = "NvexLoader.exe" ascii wide nocase
        $a33 = "StealhBypass.exe" ascii wide nocase
        $a34 = "LegionLoader.exe" ascii wide nocase
        $a35 = "TxixLoader.exe" ascii wide nocase
        $a36 = "HydraLoader.exe" ascii wide nocase
        $a37 = "RottenBypass.exe" ascii wide nocase
        $a38 = "FillessLoader.exe" ascii wide nocase
    condition:
        uint16(0) == 0x5a4d and 1 of ($a*)
}
