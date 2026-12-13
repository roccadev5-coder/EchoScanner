rule credential_dumping_tooling
{
    strings:
        $a01 = "mimikatz" ascii wide nocase
        $a02 = "sekurlsa" ascii wide nocase
        $a03 = "comsvcs.dll" ascii wide nocase
        $a04 = "procdump" ascii wide nocase
        $a05 = "lsass.exe" ascii wide nocase
        $a06 = "MiniDumpWriteDump" ascii wide
    condition:
        uint16(0) == 0x5a4d and not pe.is_signed and
        ( $a01 or $a02 or $a03 or ($a04 and $a05) or ($a06 and $a05) )
}
