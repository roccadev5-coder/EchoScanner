rule LeetCheat {
    strings:
        $stringEXE = "This program cannot be run in DOS mode"
        $string1 = "kernel32.dll"
        $string2 = "d3d11.dll"
        $string3 = "D3DCOMPILER_43.dll"
        $string4 = "WS2_32.dll"
        $string5 = "USER32.dll"
        $string6 = "ADVAPI32.dll"
        $string7 = "SHELL32.dll"
        $string8 = "ntdll.dll"
        $string9 = "IMM32.dll"

    condition:
        all of them
}