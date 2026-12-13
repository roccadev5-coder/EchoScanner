rule Skript {
    meta:
        name = "Skript"
        severity = "severe"
    strings:
        $stringEXE = "This program cannot be run in DOS mode"
        $string1 = "VWATAVAWH"
        $string2 = "D3D11CreateDeviceAndSwapChain"
        $string3 = "sk_launcher.pdb"
    condition:
        all of them
}