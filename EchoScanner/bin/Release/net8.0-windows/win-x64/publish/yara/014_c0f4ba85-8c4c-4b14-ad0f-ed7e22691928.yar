rule Susano {
    strings:
        $stringEXE = "This program cannot be run in DOS mode"
        $string1 = "Loader.exe"
        $string2 = "SHGetDiskFreeSpaceA"
        $string3 = "curl_easy_cleanup"
        $string4 = "GetCursor"
        $string5 = "@.data"

    condition:
        all of them
}