rule RPF
{
    strings:
        $a = "process hollowing" wide ascii 
    condition:
        $a
}