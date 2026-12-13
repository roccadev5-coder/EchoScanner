rule FlySide {
    strings:
        $stringEXE = "This program cannot be run in DOS mode"
        $string1 = "api-ms-win-crt-utility-l1-1-0.dll"
        $string2 = "D3DCOMPILER_43.dll"
        $string3 = "WLDAP32.dll"
        $string4 = "GDI32.dll"
        $string5 = "ole32.dll"
        $string6 = "VCRUNTIME140.dll"
        $string7 = "d3dx11_43.dll"
        $string8 = "WINHTTP.dll"
        $string9 = "D3D11CreateDeviceAndSwapChain"
        $string10 = "D3DX11CreateShaderResourceViewFromMemory"

    condition:
        all of them
}