rule AmphCheat {
    strings:
        $stringEXE = "This program cannot be run in DOS mode"
        $string1 = "WININET.dll"
        $string2 = "IMM32.dll"
        $string3 = "d3dx11_43.dll"
        $string4 = "D3DCOMPILER_47.dll"
        $string5 = "KERNEL32.dll"
        $string6 = "USER32.dll"
        $string7 = "SHELL32.dll"
        $string8 = "d3d11.dll"
        $string9 = "OLEAUT32.dll"
        $string10 = "ADVAPI32.dll"
        $string11 = "urlmon.dll"
        $string12 = "CRYPT32.dll"
        $string13 = "ntdll.dll"
        $string14 = "WLDAP32.dll"
        $string15 = "WS2_32.dll"
        $string16 = "bcrypt.dll"

    condition:
        all of them
}