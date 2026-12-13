rule cheat_brand_strings
{
    strings:
        $a01 = "skript.gg" ascii wide nocase
        $a02 = "keyauth.win" ascii wide nocase
        $a03 = "eternitycheats.net" ascii wide nocase
        $a04 = "hydragg.xyz" ascii wide nocase
        $a05 = "monesy.dev" ascii wide nocase
        $a06 = "gosth.gg" ascii wide nocase
        $a07 = "tzproject.com" ascii wide nocase
        $a08 = "projectdow.com" ascii wide nocase
        $a09 = "xerecao.com.br" ascii wide nocase
        $a10 = "stoppedbypass.com" ascii wide nocase
        $a11 = "redengine.eu" ascii wide nocase
        $a12 = "fivem bypass" ascii wide nocase
        $a13 = "fivem cheat" ascii wide nocase
        $a14 = "fivem external" ascii wide nocase
        $a15 = "cheat loader" ascii wide nocase
        $a16 = "cheatloader" ascii wide nocase
        $a17 = "manual map" ascii wide nocase
        $a18 = "manualmap" ascii wide nocase
        $a19 = "silent aim" ascii wide nocase
        $a20 = "triggerbot" ascii wide nocase
        $a21 = "wallhack" ascii wide nocase
        $a22 = "aimbot" ascii wide nocase
        $a23 = "norecoil" ascii wide nocase
        $a24 = "hwid spoofer" ascii wide nocase
    condition:
        uint16(0) == 0x5a4d and 2 of ($a*)
}
