rule process_injection_api
{
    strings:
        $a01 = "VirtualAllocEx" ascii wide
        $a02 = "WriteProcessMemory" ascii wide
        $a03 = "CreateRemoteThread" ascii wide
        $a04 = "NtUnmapViewOfSection" ascii wide
        $a05 = "QueueUserAPC" ascii wide
        $a06 = "SetThreadContext" ascii wide
        $a07 = "NtCreateThreadEx" ascii wide
        $a08 = "RtlCreateUserThread" ascii wide
    condition:
        uint16(0) == 0x5a4d and not pe.is_signed and 3 of ($a*)
}
