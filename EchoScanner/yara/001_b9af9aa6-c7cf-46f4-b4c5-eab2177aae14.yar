rule cleanerdlldropper
{
    strings:
        $a1 = "sc stop sysmain"
        $a2 = "curl -k -o \"C:\\Windows\\SysWOW64\\"
        $a3 = "shutdown /r /t 0"
        $a4 = "cls"
        $a5 = "https://serapi.mom/"
    condition:
        3 of ($a*) or all of ($a1, $a2, $a3) or $a5
}