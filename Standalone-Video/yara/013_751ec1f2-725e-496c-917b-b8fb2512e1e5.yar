rule RedEngine {
    strings:
        $stringEXE = "This program cannot be run in DOS mode"
        $string1 = "XINPUT1_3.dll"
        $string2 = "D3DXCreateTextureFromFileInMemory"
        $string3 = "d3dx9_43.dll"
        $string4 = "IMM32.dll"
        $string5 = "d3d9.dll"
        $string6 = "dxgi.dll"

    condition:
        all of them
}