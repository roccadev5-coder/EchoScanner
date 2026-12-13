rule Eulen {
    strings:
        $stringEXE = "This program cannot be run in DOS mode"
        $string1 = "D3D11CreateDeviceAndSwapChain"
        $string2 = "d3d11.dll"
        $string3 = "GetComputerNameA"
        $string4 = "api-ms-win-crt-locale-l1-1-0.dll"
        $string5 = "api-ms-win-crt-time-l1-1-0.dll"
        $string6 = "SHGetKnownFolderPath"
        $string7 = "UuidToStringW"

    condition:
        all of them
}