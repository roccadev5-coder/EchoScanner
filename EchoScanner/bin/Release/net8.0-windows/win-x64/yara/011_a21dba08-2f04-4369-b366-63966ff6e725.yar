rule MindsellingCleaner {
    strings:
        $stringEXE = "This program cannot be run in DOS mode"
        $string1 = "MindCleaner.Login.resources"

    condition:
        all of them
}