rule Unicore {
    strings:
        $stringEXE = "This program cannot be run in DOS mode"
        $string1 = "kernel32.dll"
        $string2 = "CFGMGR32.dll"
        $string3 = "IPHLPAPI.DLL"
        $string4 = "d3d9.dll"
        $string5 = "ADVAPI32.dll"
        $string6 = "SHELL32.dll"
        $string7 = "ole32.dll"
        $string8 = "WS2_32.dll"
        $string9 = "HID.DLL"
        $string10 = "SETUPAPI.dll"
        $string11 = "ntdll.dll"
        $string12 = "SHLWAPI.dll"
        $string13 = "NETAPI32.dll"
        $string14 = "StrStrIW"
        $string15 = "VLPGzu"

    condition:
        all of them
}