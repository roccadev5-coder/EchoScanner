import "pe"

rule EngineControl {
    strings:
        $exeString = "!This program cannot be run in DOS mode."
        $string1 = ".RvP("
    condition:
        any of them and pe.imphash() == "bd28167c2266512d34002d70334dab19"
}