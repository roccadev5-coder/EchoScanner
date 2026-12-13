// uuid: 013255c3-27d9-454d-9b31-b2fa59f02d9b
// name: Detecting Generic Cheats

function func(...args) {
  var [item] = args;
  let floorResult = Math.floor(item / 3600),
    pwuHyb_4 = Math.floor(item % 3600 / 60),
    value = item % 60;
  return [floorResult > 0 ? "" + floorResult + "h" : "", pwuHyb_4 > 0 ? "" + pwuHyb_4 + "min" : "", value > 0 ? "" + value + "s" : ""].filter(Boolean).join(", ");
}
const text = "import \"pe\"\n\nimport \"math\"\n\nrule VM {\n    strings: \n      $u2 = {68 2E 72 73 72 63}\n      $u3 = {68 2E 72 65 6C 6F 63}\n      $u4 = {40 2E 77 69 6E 6C 69 63 65}\n      $u5 = {42 2E 69 64 61 74 61}\n      $u6 = {2E 62 6F 6F 74}\n      $u7 = {78 69 6E 70 75 74 31 5F 34 2E 64 6C 6C}\n      $u8 = {40 2E 64 65 74 6F 75 72}\n     \n      $x1 = {61 6E 74 69 63 68 65 61 74 40 65 6D 61 63 6C 61 62 2E 63 6F 6D}\n      $x2 = {40 2E 62 65 30}\n      $x3 = {42 61 74 74 6C 45 79 65}\n      $x4 = {52 00 69 00 6F 00 74 00 20 00 47 00 61 00 6D 00 65 00 73}\n      $x5 = {5C 44 72 73 5C 6E 76 64 72 73 64 62 25 64 2E 62 69 6E}\n      $x6 = {63 6C 6F 75 64 2E 62 6C 75 65 73 74 61 63 6B 73 2E 63 6F 6D}\n      $x7 = {74 69 6B 74 6F 6B 76 2E 63 6F 6D}\n      $x8 = {53 00 4B 00 6C 00 61 00 75 00 6E 00 63 00 68 00 65 00 72}\n      $x9 = {41 00 4E 00 54 00 49 00 43 00 48 00 45 00 41 00 54 00 45 00 58 00 50 00 45 00 52 00 54 00 2E 00 43 00 4F 00 4D 00}\n      $x10 = {54 00 6F 00 70 00 61 00 7A 00 20 00 4F 00 46 00 44}\n      $x11 = {41 43 45 53 61 66 65}\n      $x12 = {4D 54 41 3A 53 41}\n      $x13 = {4B 52 41 46 54 4F 4E 2C 20 49 6E 63}\n      $x14 = {4B 65 79 62 6F 61 72 64 20 53 70 6C 69 74 74 65 72}\n      $x15 = {57 65 6C 6C 62 69 61 2E 63 6F 6D}\n      $x16 = {55 42 49 53 4F 46 54 20 45 4E 54 45 52 54 41 49 4E 4D 45 4E 54 20 49 4E 43 2E 30}\n      $x17 = {48 49 54 50 41 57 20 43 4F}\n      $x18 = {53 6C 69 6D 44 58 2E 44 65 73 69 67 6E}\n      $x19 = {67 65 74 5F 78 62 6F 78 43 6F 6E 74 72 6F 6C 6C 65 72 44 50 61 64}\n      $x20 = {5C 52 65 6C 65 61 73 65 78 36 34 5C 54 53 34}\n      $x21 = {54 65 6E 6F 72 73 68 61 72 65 20 28 48 6F 6E 67 6B 6F 6E 67 29}\n      $x22 = {43 00 4F 00 47 00 4E 00 4F 00 53 00 50 00 48 00 45 00 52 00 45 00 20 00 50 00 54 00 45}\n      $x23 = {4C 41 42 20 52 49 56 41 53}\n      \n    condition:\n        uint16(0) == 0x5a4d and any of ($u*) and not any of ($x*) and filesize > 1MB and filesize < 65MB\n        and math.entropy(0,filesize) > 7\n        \n}\n\n    rule genious {\n   strings:\n      $s1 = {66 74 6E 6E 68 79 7A 6D 64 74 68 6C 6E 75 64 6F 6A 6E 69 6B 2E 70 64 62}\n      \n   condition:\n      uint16(0) == 0x5a4d  and $s1\n}\n\nrule cafeina {\n   strings:\n      $s1 = {69 6D 67 75 69 5F 69 6D 70 6C 5F 64 78 31 31}\n      $s2 = {69 6D 67 75 69 5F 69 6D 70 6C 5F 77 69 6E 33 32}\n      $s3 = {69 6D 67 75 69 5F 69 6D 70 6C 5F 64 78 39}\n      \n   condition:\n      uint16(0) == 0x5a4d and\n      1 of ($s*) \n}\n\nrule interlude {\n   strings:\n      $s1 = {40 2E 74 68 65 6D 69 64 61}\n      $s2 = {40 2E 77 69 6E 6C 69 63 65}\n      $s3 = {40 2E 74 61 67 67 61 6E 74}\n      \n   condition:\n      uint16(0) == 0x5a4d and\n      1 of ($s*)\n}\n\nrule hfsazx {\n    strings:\n        $x1 = {4B 65 79 41 75 74 68 41 70 70}\n   condition:\n      uint16(0) == 0x5a4d and not pe.is_signed and\n      1 of ($x*)\n}\n\n\nrule luzazul {\n   strings:\n      $x1 = {73 6B 5F 6C 61 75 6E 63 68 65 72 2E 70 64 62}\n   condition:\n      uint16(0) == 0x5a4d and not pe.is_signed and\n      1 of ($x*)\n}\n\nrule luzamarela {\n   strings:\n      $x1 = {73 6B 72 69 70 74 2E 64 6C 6C}\n      $x2 = {2E 74 68 65 6D 69 64 61}\n   condition:\n      uint16(0) == 0x5a4d and\n      all of them\n}\n\nrule finesse {\n   strings:\n      $x1 = {40 2E 6D 65 6D}\n      $x2 = {62 63 72 79 70 74 2E 64 6C 6C}\n   condition:\n      uint16(0) == 0x5a4d and not pe.is_signed and\n      all of them\n}\n\nrule piquezin {\n    strings:\n    $iu1 = \"Normaliz.dll\" nocase\n    $iu2 = \"d3dx9_43.dll\" nocase\n    $iu3 = \"d3dx10_43.dll\" nocase\n    $iu4 = \"D3DXCreateTextureFromFileInMemoryEx\" nocase\n    $iu5 = \"VCRUNTIME140_1.dll\" nocase\n    $iu6 = \"WININET.dll\" nocase\n    $iu7 = \"grcWindow\" nocase ascii wide\n    $iu8 = \"pistol_mk2\" nocase ascii wide\n    $iu9 = \"d3d11.dll\" nocase ascii wide\n    $iu10 = \"D3D11CreateDeviceAndSwapChain\" nocase\n    $iu11 = \"d3dx11_43.dll\" nocase\n    $iu12 = \"D3DX11CreateShaderResourceViewFromMemory\" nocase\n    $iu13 = \"D3DCOMPILER_43.dll\" nocase\n    $iu14 = \"B.idata\" nocase\n    $iu15 = \"D3DXVec3Transform\" nocase\n    $iu16 = \"requireAdministrator\" nocase\n    \n    $x1 = {53 6C 69 6D 44 58 2E 44 65 73 69 67 6E}\n    \n    condition:\n      uint16(0) == 0x5a4d and 7 of ($iu*) and not any of ($x*)\n}\n\nrule empirees {\n    strings:\n    $u1 = {44 69 72 65 63 74 33 44 43 72 65 61 74 65 39}\n    $u2 = {53 74 72 69 6e 67 46 72 6f 6d 47 55 49 44 32}\n    $u3 = {64 33 64 39 2e 64 6c 6c}\n    $u4 = {50 52 4F 43 5F}\n    $u5 = {48 69 64 44 5F 47 65 74 4D 61 6E 75 66 61 63 74 75 72 65 72 53 74 72 69 6E 67}\n    $u6 = {43 46 47 4D 47 52 33 32 2E 64 6C 6C}\n   condition:\n      uint16(0) == 0x5a4d and\n    6 of ($u*)\n}\n\nrule biririru {\n   strings:\n      $s1 = {5F 73 74 61 74 36 34 69 33 32}\n      $s2 = {5F 5F 70 5F 5F 63 6F 6D 6D 6F 64 65}\n      $s3 = {5F 5F 43 78 78 46 72 61 6D 65 48 61 6E 64 6C 65 72 34}\n      $s4 = {5F 63 6F 6E 66 69 67 74 68 72 65 61 64 6C 6F 63 61 6C 65}\n      $s5 = {56 43 52 55 4E 54 49 4D 45 31 34 30 2E 64 6C 6C}\n      $s6 = {56 43 52 55 4E 54 49 4D 45 31 34 30 5F 31 2E 64 6C 6C}\n      $s7 = {73 74 61 74 36 34 69 33 32}\n      $s8 = {47 65 74 4D 6F 64 75 6C 65 48 61 6E 64 6C 65 41}\n      $s9 = {56 35 69}\n      $s10 = {68 2E 72 65 6C 6F 63}\n      $s11 = {2E 62 6F 6F 74}\n      $s12 = {40 2E 77 69 6E 6C 69 63 65}\n      $s13 = {42 2E 69 64 61 74 61}\n      $s14 = {57 72 69 74 65 50 72 6f 63 65 73 73 4d 65 6d 6f 72 79}\n      \n   condition:\n      uint16(0) == 0x5a4d and\n      10 of ($s*) and not pe.is_signed\n}\n\nrule biritinha {\n    strings:\n      $yiu1 = {48 65 61 70 41 6c 6c 6f 63}\n      $yiu2 = {75 69 41 63 63 65 73 73}\n      $yiu3 = {53 65 74 54 68 72 65 61 64 43 6f 6e 74 65 78 74}\n      $yiu4 = {47 65 74 50 72 6f 63 41 64 64 72 65 73 73}\n      $yiu5 = {55 6e 6c 6f 61 64 55 73 65 72 50 72 6f 66 69 6c 65}\n      $yiu6 = {4c 6f 61 64 4c 69 62 72 61 72 79 41}\n      $yiu7 = {68 2e 72 65 6c 6f 63}\n      condition:\n      all of them\n}\n\nrule abarth {\n   strings:\n      $s1 = {40 2E 70 65 64 72 69 6E 30}\n      \n   condition:\n      uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}\n\nrule fazom {\n    strings:\n        $b = {43 4F 44 45 5C 47 61 6D 65 5C 50 72 6F 6A 65 63 74 4C 6F 61 64 65 72 5C}\n    condition:\n        $b\n}\n\nrule digitaum {\n    strings:\n        $b = {42 00 6C 00 75 00 65 00 6C 00 61 00 6B 00 65 00 20 00 62 00 79 00 20 00 43 00 6F 00 6E 00 72 00 61 00 64 00 6F 00}\n    condition:\n        $b\n}\n\nrule trgff {\n   strings:\n      $s1 = {66 69 76 65 6D 2D 70 72 65 6D 69 75 6D 2E 64 6C 6C}\n      $s2 = {43 6C 72 4C 6F 61 64 65 72 2E 64 6C 6C}\n      \n   condition:\n      uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}\n\nrule zotac {\n   strings:\n      $s1 = {40 2E 64 65 74 6F 75 72 63}\n      $s2 = {63 00 68 00 72 00 6F 00 6D 00 65 00 2E 00 65 00 78 00 65 00}\n      $s3 = {6F 62 73 36 34 2E 70 64 62}\n      $s4 = {4D 00 53 00 43 00 4F 00 52 00 45 00 45 00 2E 00 44 00 4C 00 4C 00}\n      \n   condition:\n      uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}\n\nrule lookin {\n   strings:\n      $s1 = {2E 70 64 61 74 61}\n      $s2 = {68 2E 72 65 6C 6F 63}\n      $s3 = {6D 00 73 00 63 00 6F 00 72 00 65 00 65 00 2E 00 64 00 6C 00 6C 00}\n      $s4 = {61 73 49 6e 76 6f 6b 65 72}\n      $s5 = {43 72 65 61 74 65 50 72 6f 63 65 73 73}\n      \n      $d1 = {41 00 4E 00 54 00 49 00 43 00 48 00 45 00 41 00 54 00 45 00 58 00 50 00 45 00 52 00 54 00 2E 00 43 00 4F 00 4D 00}\n      $d2 = {43 00 4F 00 47 00 4E 00 4F 00 53 00 50 00 48 00 45 00 52 00 45 00 20 00 50 00 54 00 45}\n   condition:\n      5 of ($s*) and not any of ($d*)\n}\n\nrule nyuyu {\n   strings:\n      $s1 = {2E 68 64 72 30}\n      $s2 = {2E 68 64 72 31}\n      $s3 = {2E 68 64 72 32}\n      \n   condition:\n      uint16(0) == 0x5a4d and\n      2 of ($s*) \n}\n\nrule manorocheda {\n  strings:\n        $ok1 = {4C 6F 61 64 4C 69 62 72 61 72 79 41}\n        $ok2 = {57 72 69 74 65 50 72 6F 63 65 73 73 4D 65 6D 6F 72 79}\n        $ok3 = {47 65 74 4D 6F 64 75 6C 65 48 61 6E 64 6C 65 41}\n        $ok4 = {56 43 52 55 4E 54 49 4D 45 31 34 30 2E 64 6C 6C}\n        $ok5 = {61 73 49 6E 76 6F 6B 65 72}\n        $ok6 = {68 2E 72 73 72 63}\n    condition:\n        all of them\n}\n\nrule flatline {\n    strings:\n        $br1 = {68 2E 72 65 6C 6F 63}\n        $br2 = {79 00 64 00 77 00 72 00 69 00 74 00 65 00 2E 00 64 00 6C 00 6C 00}\n        $br3 = {77 52 69 63 68 36 61}\n        $br4 = {79 00 44 00 57 00 72 00 69 00 74 00 65 00 43 00 6F 00 72 00 65 00 2E 00 64 00 6C 00 6C 00}\n    condition:\n        all of them\n}\n\nrule rabeck {\n   strings:\n      $s1 = {68 2E 72 65 6C 6F 63}\n      $s2 = {60 2E 64 29 43}\n      $s3 = {4E 6F 72 6D 61 6C 69 7A 2E 64 6C 6C}\n      $s4 = {64 33 64 78 31 31 5F 34 33 2E 64 6C 6C}\n      $s5 = {40 44 33 44 43 4F 4D 50 49 4C 45 52 5F 34 33 2E 64 6C 6C}\n      \n   condition:\n      uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}\n\nrule kihyi {\n    strings:\n        $s1 = {2E 62 6F 6F 74}\n        $s2 = {40 4D 58 52 43 59}\n        $s3 = {42 2E 69 64 61 74 61}\n        $s4 = {52 69 63 68 37 42 5A}\n        $s5 = {64 33 64 78 31 31 5F 34 33 2E 64 6C 6C}\n        $s6 = {44 33 44 43 4F 4D 50 49 4C 45 52 5F 34 33 2E 64 6C 6C}\n        $s7 = {64 33 64 31 31 2E 64 6C 6C}\n    condition:\n        uint16(0) == 0x5a4d and not pe.is_signed and\n        all of them\n}\n\nrule tekit {\n   strings:\n      $s1 = {6D 61 6C 61 69 61}\n      \n   condition:\n      uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}\n\nrule euseieusei {\n  strings:\n        $ok1 = {68 2E 72 65 6C 6F 63}\n        $ok2 = {40 2E 64 69 64 61 74}\n        $ok3 = {64 62 67 68 65 6C 70 2E 64 6C 6C}\n        $ok4 = {47 65 74 43 75 72 72 65 6E 74 50 72 6F 63 65 73 73 49 64}\n        $ok5 = {4C 6F 61 64 4C 69 62 72 61 72 79 57}\n        $ok6 = {48 65 61 70 41 6C 6C 6F 63}\n        $ok7 = {43 72 65 61 74 65 46 69 6C 65 4D 61 70 70 69 6E 67 41}\n    condition:\n        all of them\n}\n\nrule nuuub {\n   strings:\n      $s1 = {63 68 61 6E 67 65 6D 65 2D 65 78 74 65 72 6E 61 6C 2E 70 64 62}\n      $s2 = {44 57 43 48 45 41 54 53 2E 70 64 62}\n      \n   condition:\n      uint16(0) == 0x5a4d and\n      1 of ($s*) \n}\n\nrule pobrinho2 {\n    strings:\n        $c1 = {68 2E 72 65 6C 6F 63}\n        $c2 = {56 43 52 55 4E 54 49 4D 45 31 34 30 2E 64 6C 6C}\n        $c3 = {40 2E 64 61 74 61}\n        $c4 = {6D 00 73 00 63 00 6F 00 72 00 65 00 65 00 2E 00 64 00 6C 00 6C 00}\n        $c5 = {57 72 69 74 65 50 72 6F 63 65 73 73 4D 65 6D 6F 72 79}\n        \n        $d1 = {54 00 6F 00 70 00 61 00 7A 00 20 00 4F 00 46 00 44}\n    condition:\n        uint16(0) == 0x5a4d and\n        5 of ($c*) and not any of ($d*)\n}\n\nrule myeyez {\n   strings:\n      $s1 = {58 65 72 69 6E 20 43 6F 6D 70 61 6E 79}\n      $s2 = {45 6D 62 65 64 64 65 64 2E 47 75 6E 61 2E 55 49 32 2E 64 6C 6C}\n      $s3 = {70 00 72 00 6F 00 63 00 65 00 73 00 73 00 68 00 61 00 63 00 6B 00 65 00 72}\n      $s4 = {57 72 69 74 65 50 72 6F 63 65 73 73 4D 65 6D 6F 72 79}\n      $s5 = {72 65 71 75 69 72 65 41 64 6d 69 6e 69 73 74 72 61 74 6f 72}\n      $s6 = {63 00 6D 00 64 00 2E 00 65 00 78 00 65}\n      $s7 = {6E 6F 74 65 70 61 64 2E 65 78 65}\n      $s8 = {68 2E 72 65 6C 6F 63}\n      $s9 = {4D 00 53 00 43 00 4F 00 52 00 45 00 45 00 2E 00 44 00 4C 00 4C 00}\n   condition:\n      uint16(0) == 0x5a4d and not pe.is_signed and\n      4 of ($s*) \n}\n\nrule nnsei {\n   strings:\n      $xp1 = {5F 69 6E 76 61 6C 69 64 5F 70 61 72 61 6D 65 74 65 72 5F 6E 6F 69 6E 66 6F 5F 6E 6F 72 65 74 75 72 6E}\n      $xp2 = {2E 2E 2E 2E 32}\n      $xp3 = {42 43 72 79 70 74 47 65 6E 52 61 6E 64 6F 6D}\n      $xp4 = {31 56 45 52 53 49 4F 4E 2E 64 6C 6C}\n      $xp5 = {52 74 6C 56 69 72 74 75 61 6C 55 6E 77 69 6E 64}\n      $xp6 = {40 2E 2E 2E 2E 30}\n   condition:\n      uint16(0) == 0x5a4d and\n      all of them\n}\n\nrule freaks {\n    strings:\n        $s1 = {44 4C 4C 20 49 6E 6A 65 63 74 6F 72}\n        $s2 = {44 6C 6C 20 49 6E 6A 65 63 74 6F 72}\n        $s3 = {49 6E 6A 65 63 74 6F 72 2D 6D 61 73 74 65 72}\n        $s4 = {45 78 74 72 65 6D 65 49 6E 6A 65 63 74 6F 72}\n    condition:\n        uint16(0) == 0x5a4d and\n        1 of ($s*)\n}\n\nrule depur {\n    strings:\n        $s1 = {47 54 41 50 72 6F 63 65 73 73 2E 65 78 65}\n        $s2 = {61 69 6D 62 6F 74}\n        $s3 = {73 6E 61 70 6C 69 6E 65  }\n        $s4 = {73 69 6C 65 6E 74 5F 61 69 6D}\n        $s5 = {6D 78 72 63 79}\n    condition:\n        uint16(0) == 0x5a4d and\n        all of them\n}\n\nrule lugardistante {\n    strings:\n        $s1 = {40 2E 72 65 6C 6F 63 32}\n        $s2 = {40 2E 61 72 63 68}\n        $s3 = {40 2E 78 64 61 74 61}\n        $s4 = {64 33 64 78 39 5F 34 33 2E 64 6C 6C}\n        $s5 = {58 49 4E 50 55 54 31 5F 33 2E 64 6C 6C}\n    condition:\n        uint16(0) == 0x5a4d and not pe.is_signed and\n        all of them\n}\n\nrule kingkong {\n   strings:\n      $lp1 = {68 2e 72 65 6c 6f 63}\n      $lp2 = {2e 6d 65 67 61}\n      $lp3 = {75 69 41 63 63 65 73 73}\n      $lp4 = {56 43 52 55 4e 54 49 4d 45 31 34 30 2e 64 6c 6c}\n      $lp5 = {4d 53 56 43 50 31 34 30 2e 64 6c 6c}\n      $lp6 = {45 78 69 74 50 72 6f 63 65 73 73}\n      $lp7 = {47 65 74 53 79 73 74 65 6d 54 69 6d 65 41 73 46 69 6c 65 54 69 6d 65}\n   condition:\n      uint16(0) == 0x5a4d and\n      all of them\n}\n\nrule hihihi {\n    strings:\n        $s1 = {47 54 41 50 72 6F 63 65 73 73 2E 65 78 65}\n        $s2 = {61 69 6D 62 6F 74}\n        $s3 = {73 6E 61 70 6C 69 6E 65}\n        $s4 = {73 69 6C 65 6E 74 5F 61 69 6D}\n    condition:\n        uint16(0) == 0x5a4d and not pe.is_signed and\n        2 of ($s*)\n}\n\nrule losers {\n    strings:\n        $ = {4d 72 2e 20 50 43 20 43 68 65 63 6b 65 72}\n    condition:\n        any of them\n}\n\nrule bitchass {\n    strings:\n        $ = {62 79 70 61 73 73 2E 70 64 62}\n    condition:\n        uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}";
let obj = {
    ["😈𝐒𝐏𝐀𝐂𝐄 𝐑𝐏"]: "Space RP",
    ["[GERMAN] Narco City"]: "Narco City",
    ["[BRASIL]👑LIVE ROLEPLAY👑"]: "Live Roleplay",
    ["011 RP"]: "011 Roleplay",
    ["021 ROLEPLAY"]: "021 Roleplay",
    ["🇧🇷[BRASIL]💵"]: "America Reborn",
    ["💚 META CITY"]: "Meta City",
    ALEXANDRIA: "Alexandria Roleplay",
    ["ALTO ASTRAL"]: "Alto Astral",
    ["BAIXADA RJ"]: "Baixada RJ",
    ["🔥 BAIXADA PAULISTA"]: "Baixada Paulista",
    ["BAHAMAS OFC"]: "Bahamas Roleplay",
    ["BAHAMAS ROLEPLAY"]: "Bahamas Roleplay",
    ["BERLIM ROLEPLAY"]: "Berlim Roleplay",
    ["BRASIL ROLEPLAY"]: "Brasil Roleplay",
    ["CENTRAL RP"]: "Central RP",
    ["CAPITAL ROLEPLAY"]: "Capital RJ",
    ["CIDADE ALTA"]: "Cidade Alta RJ",
    ["CIDADE BELA RJ"]: "Bela RJ",
    ["CIDADE EUPHORIA"]: "Cidade Euphoria",
    ["CIDADE NOBRE"]: "Cidade Nobre",
    ["CIDADE SANTA"]: "Cidade Santa",
    ["COLD ROLEPLAY"]: "Cold Roleplay",
    ["DZ7 ROLEPLAY"]: "DZ7 Roleplay",
    ["[BRASIL]👑COMPLEXORJ👑"]: "Complexo RJ",
    ["COMANDO RJ"]: "Comando RJ",
    ["COMPLEXO RJ"]: "Complexo RJ",
    Complexo: "Complexo",
    ["DEATH FREEROAM PVP"]: "Death Freeroam PvP",
    Factual: "Factual",
    ["Fire Evolution"]: "Fire Evolution",
    FFLOWW: "Flow RP",
    ["FLUXO ROLEPLAY"]: "Fluxo Roleplay",
    ["FOGUETE PVP"]: "Foguete PvP",
    GOAT: "GOAT",
    ["HAZE EVOLUTION"]: "Haze Evolution",
    ["Hype RP"]: "Hype",
    KUSH: "Kush Network",
    ["Lado Leste"]: "Lado Leste",
    ["LIGA DAS TROPAS"]: "Liga Das Tropas",
    ["LAPA RP"]: "Lapa Roleplay",
    ["LAPA ROLEPLAY"]: "Lapa Roleplay",
    ["LESTE ROLEPLAY"]: "Leste Roleplay",
    ["Lado L"]: "Lado Leste",
    ["LOTUS ROLEPLAY"]: "Lotus Roleplay",
    ["Fronteira L"]: "Fronteira Leste",
    ["Liberty City"]: "Liberty City",
    ["LISBOA ROLEPLAY"]: "Lisboa Roleplay",
    ["MARESIA RP"]: "Maresia Roleplay",
    ["MARVEL ROLEPLAY"]: "Marvel Roleplay",
    ["METROPOLE RJ"]: "Metropole RJ",
    ["METROPOLERJ OFICIAL"]: "Metropole RJ",
    ["NEO CITY"]: "Neo City",
    ["NEXUS ROLEPLAY"]: "Nexus Roleplay",
    ["Nobre RolePlay"]: "Cidade Nobre",
    ["NOVA ERA RJ"]: "Nova Era RJ",
    ["One "]: "One Roleplay",
    ORION: "Orion Roleplay",
    ["PARAISOPOLIS OFICIAL"]: "Paraisopolis SP",
    ["QUEBRADA RJ"]: "Quebrada RJ",
    ["REPUBLICA RJ"]: "Republica RJ",
    ["REVOADA RJ"]: "Revoada RJ",
    ["REVOADA RIO DE JANEIRO WIPOU"]: "Revoada RJ",
    RevoadaRJ: "Revoada RJ",
    ["[BRASIL]👑COMPLEXOOOOO👑"]: "Complexo RJ",
    ["RIO DE JANEIRO REVOADA WIPOU"]: "Revoada RJ",
    ["Rolas Academy V3"]: "Rolas Academy V3",
    ["⌠SATURNORP⌡"]: "Saturno RP",
    ["Thug Life RJ"]: "Thug Life RJ",
    ["TOKYO ROLEPLAY"]: "Tokyo RP",
    ["OCEANIA ROLEPLAY"]: "Oceania Roleplay",
    UNIVERSERP: "Universe RP",
    ["UNIVERSE VI"]: "Universe Roleplay",
    ["UNIVERSO ROLEPLAY"]: "Universo Roleplay",
    ["VICE CITY"]: "Vice City RP",
    ["VAPO-GROUP"]: "Vapo PvP",
    VIDIGAL: "Vidigal RJ",
    ["VILA ALTA"]: "Vila Alta",
    ["VISAO ROLEPLAY"]: "Visao Roleplay",
    WINSPVP: "Wins PvP",
    ["ZK CHALLENGE"]: "ZK Challenge",
    ["ZTK PVP"]: "ZTK PvP",
    ["ZK PVP"]: "ZK PvP"
  },
  processIDsResult = processIDs("*_GTAProcess.exe");
if (processIDsResult.length > 0) {
  const timeResult = time(),
    processInfoResult = processInfo(processIDsResult);
  let window_title_2 = processInfoResult.window_title;
  if (window_title_2) {
    window_title_2 = window_title_2.replace("FiveM® by Cfx.re - ", "");
  } else {
    window_title_2 = "Vazio";
    log(window_title_2);
  }
  let entry = Object.keys(obj).find(item_2 => {
      return window_title_2.includes(item_2);
    }),
    v = entry ? obj[entry] : window_title_2;
  const fn = arg1 => {
    return arg1.split(new RegExp("[/\\\\]", "")).pop().toLowerCase();
  };
  log(v);
  if (v === "FiveM® by Cfx.re") {
    v = "Nothing";
  }
  const funcResult = func(timeResult - processInfoResult.start_time);
  result("bbojsd7gbkyq6xfkiw3r [[" + funcResult + "]] pncmdzocyq5p77nspm6t [[" + v + "]]", good);
  let list = [];
  processInfoResult.modules.forEach(item_3 => {
    let text_2 = "";
    if (item_3.includes("\0")) {
      text_2 = item_3.toLowerCase().replace(new RegExp("\\x00", "g"), "");
      item_3.toLowerCase().replace(new RegExp("\\x00", "g"), "");
    } else {
      text_2 = item_3.toLowerCase();
      item_3.toLowerCase();
    }
    let list_2 = ["d3dcompiler_46e.dll", "steamclient64.dll", "tier0_s64.dll", "vstdlib_s64.dll", "gameoverlayrenderer64.dll", "bink2w64.dll", "gfsdk_txaa_alpharesolve.win64.dll", "medal-hook64.dll"],
      mbhikuj_1 = text_2.split("\\").pop();
    if (text_2.endsWith("_gtaprocess.exe") || text_2.endsWith(".nvph") || text_2.endsWith(".toc") || text_2.includes("\\local\\amd\\dxcache\\") || text_2.includes("windows\\registration\\") || text_2.includes("windowsapps") || text_2.includes("\\windows\\caches\\") || text_2.includes("\\driverstore\\filerepository\\") || text_2.includes("\\appdata\\local\\fontcache\\") || text_2.includes("winsxs")) {
      return;
    }
    if (list_2.includes(mbhikuj_1)) {
      return;
    }
    if (text_2.includes("fivem.app")) {
      text_2 = text_2.split("\\").pop();
    }
    if (text_2.includes("normaliz.dll")) {
      result("Generic Cheating has been Detected [[Loser]]", severe);
    }
    if (text_2.includes("d3dx9_43.dll")) {
      result("Generic Cheating has been Detected [[2 Loser]]", severe);
    }
  });
  if (list.length > 0) {
    list.forEach(item_4 => {
      let yaraResult = yara(item_4, text);
      if (yaraResult.length > 0) {
        let fnResult = fn(item_4);
        result("Detected a Cheat Injected Instance [[" + fnResult + "]]", severe);
        log("found in " + fnResult + " @ -> " + yaraResult);
        log(item_4);
      } else {
        let text_3 = item_4.replace(new RegExp("\\\\", "g"), "\\\\");
        log(text_3);
      }
    });
  }
} else {
  result("ft2tf8fp8kkj9jhsjhjy", warning);
  log("FiveM not Opened");
}
let serviceInfoResult = serviceInfo("dps");
if (serviceInfoResult && serviceInfoResult.pid) {
  let stringsResult = strings([serviceInfoResult.pid], ["FiveM"], true);
  if (stringsResult.length === 0) {
    result("g7zjfpccakx3zss2cqrw", severe);
  }
}