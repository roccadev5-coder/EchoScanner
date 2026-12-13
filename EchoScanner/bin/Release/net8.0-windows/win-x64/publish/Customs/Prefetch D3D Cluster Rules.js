// uuid: 8187de60-4f8b-49d0-b932-2eaa2647f24c
// name: Running Experiments

function func(arg1, arg2, arg3) {
  switch (arg1) {
    case "SOelojr":
      return arg2 * arg3;
  }
}
const fn = arg1_2 => {
    const floorResult = Math.floor(arg1_2 / (func("SOelojr", 3600, 24) * 30)),
      floorResult_2 = Math.floor(arg1_2 % (func("SOelojr", 3600, 24) * 30) / func("SOelojr", 3600, 24)),
      floorResult_3 = Math.floor(arg1_2 % func("SOelojr", 3600, 24) / 3600),
      floorResult_4 = Math.floor(arg1_2 % 3600 / 60),
      value = arg1_2 % 60;
    return [floorResult > 0 ? "" + floorResult + "mon" : "", floorResult_2 > 0 ? "" + floorResult_2 + "d" : "", floorResult_3 > 0 ? "" + floorResult_3 + "h" : "", floorResult_4 > 0 ? "" + floorResult_4 + "min" : "", value > 0 ? "" + value + "s" : ""].filter(Boolean).join(", ");
  },
  list = [{
    name: "Generic",
    files: ["advapi32.dll", "combase.dll", "d3d9.dll", "d3dx10_43.dll", "dwmapi.dll", "gdi32.dll", "gdi32full.dll", "imm32.dll", "kernel.appcore.dll", "kernel32.dll", "kernelbase.dll", "msvcp140.dll", "msvcp_win.dll", "msvcrt.dll", "ntdll.dll", "ole32.dll", "oleaut32.dll", "rpcrt4.dll", "sechost.dll", "ucrtbase.dll", "user32.dll", "vcruntime140.dll", "vcruntime140_1.dll", "win32u.dll", "windows.storage.dll", "wldp.dll"],
    message: "Generic Cheat in ",
    minLength: 26
  }, {
    name: "Generic2",
    files: ["d3d10warp.dll", "d3d9.dll", "msvcp140.dll", "dxcore.dll", "xinput1_4.dll", "vcruntime140.dll"],
    message: "Generic Loader in",
    minLength: 6
  }],
  fn_2 = arg1_3 => {
    return arg1_3.split(new RegExp("[/\\\\]", "")).pop().toLowerCase();
  },
  fn_3 = (arg1_4, arg2_2) => {
    return walk(arg1_4, async arg1_5 => {
      return arg2_2(arg1_5);
    });
  },
  text = "import \"pe\"\n\nimport \"math\"\n\nrule VM {\n    strings: \n      $u1 = {68 2E 72 73 72 63}\n      $u2 = {68 2E 72 65 6C 6F 63}\n      $u3 = {40 2E 77 69 6E 6C 69 63 65}\n      $u4 = {42 2E 69 64 61 74 61}\n      $u5 = {2E 62 6F 6F 74}\n      $u6 = {78 69 6E 70 75 74 31 5F 34 2E 64 6C 6C}\n      $u7 = {40 2E 64 65 74 6F 75 72}\n     \n      $x1 = {61 6E 74 69 63 68 65 61 74 40 65 6D 61 63 6C 61 62 2E 63 6F 6D}\n      $x2 = {40 2E 62 65 30}\n      $x3 = {42 61 74 74 6C 45 79 65}\n      $x4 = {52 00 69 00 6F 00 74 00 20 00 47 00 61 00 6D 00 65 00 73}\n      $x5 = {5C 44 72 73 5C 6E 76 64 72 73 64 62 25 64 2E 62 69 6E}\n      $x6 = {63 6C 6F 75 64 2E 62 6C 75 65 73 74 61 63 6B 73 2E 63 6F 6D}\n      $x7 = {74 69 6B 74 6F 6B 76 2E 63 6F 6D}\n      $x8 = {53 00 4B 00 6C 00 61 00 75 00 6E 00 63 00 68 00 65 00 72}\n      $x9 = {41 00 4E 00 54 00 49 00 43 00 48 00 45 00 41 00 54 00 45 00 58 00 50 00 45 00 52 00 54 00 2E 00 43 00 4F 00 4D 00}\n      $x10 = {54 00 6F 00 70 00 61 00 7A 00 20 00 4F 00 46 00 44}\n      $x11 = {41 43 45 53 61 66 65}\n      $x12 = {4D 54 41 3A 53 41}\n      $x13 = {4B 52 41 46 54 4F 4E 2C 20 49 6E 63}\n      $x14 = {4B 65 79 62 6F 61 72 64 20 53 70 6C 69 74 74 65 72}\n      $x15 = {57 65 6C 6C 62 69 61 2E 63 6F 6D}\n      $x16 = {55 42 49 53 4F 46 54 20 45 4E 54 45 52 54 41 49 4E 4D 45 4E 54 20 49 4E 43 2E 30}\n      $x17 = {48 49 54 50 41 57 20 43 4F}\n      $x18 = {53 6C 69 6D 44 58 2E 44 65 73 69 67 6E}\n      $x19 = {67 65 74 5F 78 62 6F 78 43 6F 6E 74 72 6F 6C 6C 65 72 44 50 61 64}\n      $x20 = {5C 52 65 6C 65 61 73 65 78 36 34 5C 54 53 34}\n      $x21 = {54 65 6E 6F 72 73 68 61 72 65 20 28 48 6F 6E 67 6B 6F 6E 67 29}\n      $x22 = {43 00 4F 00 47 00 4E 00 4F 00 53 00 50 00 48 00 45 00 52 00 45 00 20 00 50 00 54 00 45}\n      $x23 = {4C 41 42 20 52 49 56 41 53}\n      $x24 = {70 6B 67 2E 32 34 65 30 62 32 62 32 64 35 31 65 34 37 62 39 64 62 61 33 34 63 33 30}\n      $x25 = {65 63 68 6F 2E 61 63 2F 6C 65 67 61 6C 2F 70 72 69 76 61 63 79}\n      $x26 = {4F 6E 6C 69 6E 65 46 69 78}\n      $x27 = {53 77 69 66 74 20 4D 65 64 69 61 20 45 6E 74 65 72 74 61 69 6E 6D 65 6E 74}\n      $x28 = {6F 62 6A 2D 78 36 34 5C 76 65 67 61 73 31 37 30 2E 70 64 62}\n      $x29 = {4D 00 61 00 72 00 76 00 65 00 6C 00 5C 00 42 00 69 00 6E 00 61 00 72 00 69 00 65 00 73 00 5C 00 57 00 69 00 6E 00 36 00 34 00 5C 00 4D 00 61 00 72 00 76 00 65 00 6C}\n      $x30 = {43 00 46 00 5F 00 55 00 53 00 20 00 41 00 55 00 54 00 4F 00 20 00 50 00 41 00 54 00 43 00 48 00 45 00 52}\n      $x31 = {46 41 52 4C 49 47 48 54 20 50 54 45}\n      $x32 = {4E 65 74 45 61 73 65 28 48 61 6E 67 7A 68 6F 75 29}\n      $x33 = {44 69 73 63 6F 72 64 20 49 6E 63}\n      $x34 = {5C 00 52 00 6F 00 63 00 6B 00 73 00 74 00 61 00 72 00 20 00 47 00 61 00 6D 00 65 00 73 00 5C 00 4C 00 61 00 75 00 6E 00 63 00 68 00 65 00 72 00 5C}\n      $x35 = {19 50 52 4F 58 49 4D 41 20 42 45 54 41 20 50 54 45 2E 20 4C 49 4D 49 54 45 44}\n      $x36 = {52 69 6F 74 20 47 61 6D 65 73 2C 20 49 6E 63}\n      $x37 = {55 6E 69 74 79 45 6E 67 69 6E 65 3A 3A 43 6F 72 6F 75 74 69 6E 65 50 72 6F 78 79}\n      $x38 = {41 64 6F 62 65 20 46 69 72 65 77 6F 72 6B 73 20 43 53 36}\n      $x39 = {45 00 61 00 73 00 79 00 41 00 6E 00 74 00 69 00 43 00 68 00 65 00 61 00 74 00 20 00 4F 00 79 00 20 00 32 00 30 00 31 00 38}\n      $x40 = {55 62 69 73 6F 66 74 20 45 6E 74 65 72 74 61 69 6E 6D 65 6E 74 20 53 77 65 64 65 6E}\n      $x41 = {2E 65 63 6D 61 2D 69 6E 74 65 72 6E 61 74 69 6F 6E 61 6C 2E 6F 72 67}\n      $x42 = {41 63 74 69 76 69 73 69 6F 6E 20 50 75 62 6C 69 73 68 69 6E 67 20 49 6E 63}\n      $x43 = {52 6F 63 6B 73 74 61 72 20 47 61 6D 65 73 2C 20 49 6E 63}\n      $x44 = {5A 68 75 68 61 69 20 4B 69 6E 67 73 6F 66 74 20 4F 66 66 69 63 65 20 53 6F 66 74 77 61 72 65 20 43 6F}\n      $x45 = {52 41 47 45 20 4D 75 6C 74 69 70 6C 61 79 65 72}\n      $x46 = {70 6C 75 74 6F 6E 69 75 6D 53 65 72 76 65 72 73}\n      $x47 = {68 79 74 61 6C 65 2D 6C 61 75 6E 63 68 65 72}\n      $x48 = {53 70 69 63 65 74 69 66 79 56 65 72}\n      $x49 = {40 20 20 20 20 20 20 20 20 34 3A 00 00 00 20 59 00 00 14 00 00 00 5A}\n      $x50 = {59 6F 75 20 63 61 6E 20 73 74 69 6C 6C 20 70 6C 61 79 20 52 69 6F 74 20 67 61 6D 65 73 2C 20 62 75 74 20 79 6F 75 72 20 50 43}\n      $x51 = {4C 65 7A 61 68 20 4C 69 6D 69 74 65 64 30 59 30}\n       \n    condition:\n        uint16(0) == 0x5a4d and any of ($u*) and not any of ($x*)\n        and math.entropy(0,filesize) > 6.77\n        \n}\n\n    rule genious {\n   strings:\n      $s1 = {66 74 6E 6E 68 79 7A 6D 64 74 68 6C 6E 75 64 6F 6A 6E 69 6B 2E 70 64 62}\n      \n   condition:\n      uint16(0) == 0x5a4d  and $s1\n}\n\nrule tzdacoro {\n   strings:\n      $x1 = {6C 6F 63 61 6C 68 6F 73 74}\n      $x2 = {72 65 71 75 69 72 65 41 64 6D 69 6E 69 73 74 72 61 74 6F 72}\n      $x3 = {56 43 52 55 4E 54 49 4D 45 31 34 30 2E 64 6C 6C}\n      $x4 = {49 6E 76 61 6C 69 64 20 72 65 6C 6F 63 44 69 72}\n   condition:\n      uint16(0) == 0x5a4d and\n      all of them\n}\n\nrule cafeina {\n   strings:\n      $s1 = {69 6D 67 75 69 5F 69 6D 70 6C 5F 64 78 31 31}\n      $s2 = {69 6D 67 75 69 5F 69 6D 70 6C 5F 77 69 6E 33 32}\n      $s3 = {69 6D 67 75 69 5F 69 6D 70 6C 5F 64 78 39}\n      \n      $x1 = {52 65 6C 57 69 74 68 44 65 62 49 6E 66 6F 5C 73 63 6F 70 65}\n      $x2 = {53 77 69 66 74 20 4D 65 64 69 61 20 45 6E 74 65 72 74 61 69 6E 6D 65 6E 74}\n      $x3 = {43 00 66 00 78 00 2E 00 72 00 65 00 20 00 53 00 65 00 72 00 76 00 65 00 72 00 20 00 28 00 46 00 58}\n      $x4 = {59 6F 75 20 63 61 6E 20 73 74 69 6C 6C 20 70 6C 61 79 20 52 69 6F 74 20 67 61 6D 65 73 2C 20 62 75 74 20 79 6F 75 72 20 50 43}\n      \n   condition:\n      uint16(0) == 0x5a4d and not any of ($x*) and\n      1 of ($s*) \n}\n\nrule interlude {\n   strings:\n      $s1 = {40 2E 74 68 65 6D 69 64 61}\n      $s2 = {40 2E 77 69 6E 6C 69 63 65}\n      $s3 = {40 2E 74 61 67 67 61 6E 74}\n      \n      $x1 = {65 63 68 6F 2E 61 63 2F 6C 65 67 61 6C 2F 70 72 69 76 61 63 79}\n      \n   condition:\n      uint16(0) == 0x5a4d and not any of ($x*) and\n      1 of ($s*)\n}\n\nrule hfsazx {\n    strings:\n        $x1 = {4B 65 79 41 75 74 68 41 70 70}\n   condition:\n      uint16(0) == 0x5a4d and not pe.is_signed and\n      1 of ($x*)\n}\n\n\nrule luzazul {\n   strings:\n      $x1 = {73 6B 5F 6C 61 75 6E 63 68 65 72 2E 70 64 62}\n   condition:\n      uint16(0) == 0x5a4d and not pe.is_signed and\n      1 of ($x*)\n}\n\nrule luzamarela {\n   strings:\n      $x1 = {73 6B 72 69 70 74 2E 64 6C 6C}\n      $x2 = {2E 74 68 65 6D 69 64 61}\n   condition:\n      uint16(0) == 0x5a4d and\n      all of them\n}\n\nrule finesse {\n   strings:\n      $x1 = {40 2E 6D 65 6D}\n      $x2 = {62 63 72 79 70 74 2E 64 6C 6C}\n   condition:\n      uint16(0) == 0x5a4d and not pe.is_signed and\n      all of them\n}\n\nrule piquezin {\n    strings:\n    $iu1 = \"Normaliz.dll\" nocase\n    $iu2 = \"d3dx9_43.dll\" nocase\n    $iu3 = \"d3dx10_43.dll\" nocase\n    $iu4 = \"D3DXCreateTextureFromFileInMemoryEx\" nocase\n    $iu5 = \"VCRUNTIME140_1.dll\" nocase\n    $iu6 = \"WININET.dll\" nocase\n    $iu7 = \"grcWindow\" nocase ascii wide\n    $iu8 = \"pistol_mk2\" nocase ascii wide\n    $iu9 = \"d3d11.dll\" nocase ascii wide\n    $iu10 = \"D3D11CreateDeviceAndSwapChain\" nocase\n    $iu11 = \"d3dx11_43.dll\" nocase\n    $iu12 = \"D3DX11CreateShaderResourceViewFromMemory\" nocase\n    $iu13 = \"D3DCOMPILER_43.dll\" nocase\n    $iu14 = \"B.idata\" nocase\n    $iu15 = \"D3DXVec3Transform\" nocase\n    $iu16 = \"requireAdministrator\" nocase\n    \n    $x1 = {53 6C 69 6D 44 58 2E 44 65 73 69 67 6E}\n    $x2 = {5A 00 65 00 70 00 65 00 74 00 74 00 6F 00 20 00 43 00 6F}\n    \n    condition:\n      uint16(0) == 0x5a4d and 7 of ($iu*) and not any of ($x*)\n}\n\nrule empirees {\n    strings:\n    $u1 = {44 69 72 65 63 74 33 44 43 72 65 61 74 65 39}\n    $u2 = {53 74 72 69 6e 67 46 72 6f 6d 47 55 49 44 32}\n    $u3 = {64 33 64 39 2e 64 6c 6c}\n    $u4 = {50 52 4F 43 5F}\n    $u5 = {48 69 64 44 5F 47 65 74 4D 61 6E 75 66 61 63 74 75 72 65 72 53 74 72 69 6E 67}\n    $u6 = {43 46 47 4D 47 52 33 32 2E 64 6C 6C}\n   condition:\n      uint16(0) == 0x5a4d and\n    6 of ($u*)\n}\n\nrule biririru {\n   strings:\n      $s1 = {5F 73 74 61 74 36 34 69 33 32}\n      $s2 = {5F 5F 70 5F 5F 63 6F 6D 6D 6F 64 65}\n      $s3 = {5F 5F 43 78 78 46 72 61 6D 65 48 61 6E 64 6C 65 72 34}\n      $s4 = {5F 63 6F 6E 66 69 67 74 68 72 65 61 64 6C 6F 63 61 6C 65}\n      $s5 = {56 43 52 55 4E 54 49 4D 45 31 34 30 2E 64 6C 6C}\n      $s6 = {56 43 52 55 4E 54 49 4D 45 31 34 30 5F 31 2E 64 6C 6C}\n      $s7 = {73 74 61 74 36 34 69 33 32}\n      $s8 = {47 65 74 4D 6F 64 75 6C 65 48 61 6E 64 6C 65 41}\n      $s9 = {56 35 69}\n      $s10 = {68 2E 72 65 6C 6F 63}\n      $s11 = {2E 62 6F 6F 74}\n      $s12 = {40 2E 77 69 6E 6C 69 63 65}\n      $s13 = {42 2E 69 64 61 74 61}\n      $s14 = {57 72 69 74 65 50 72 6f 63 65 73 73 4d 65 6d 6f 72 79}\n      \n   condition:\n      uint16(0) == 0x5a4d and\n      10 of ($s*) and not pe.is_signed\n}\n\nrule biritinha {\n    strings:\n      $yiu1 = {48 65 61 70 41 6c 6c 6f 63}\n      $yiu2 = {75 69 41 63 63 65 73 73}\n      $yiu3 = {53 65 74 54 68 72 65 61 64 43 6f 6e 74 65 78 74}\n      $yiu4 = {47 65 74 50 72 6f 63 41 64 64 72 65 73 73}\n      $yiu5 = {55 6e 6c 6f 61 64 55 73 65 72 50 72 6f 66 69 6c 65}\n      $yiu6 = {4c 6f 61 64 4c 69 62 72 61 72 79 41}\n      $yiu7 = {68 2e 72 65 6c 6f 63}\n      \n      $no1 = {55 73 65 72 73 5C 73 68 69 6D 61 6F 6C 69 6E}\n      condition:\n      all of them and not any of ($no*)\n}\n\nrule abarth {\n   strings:\n      $s1 = {40 2E 70 65 64 72 69 6E 30}\n      \n   condition:\n      uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}\n\nrule fazom {\n    strings:\n        $b = {43 4F 44 45 5C 47 61 6D 65 5C 50 72 6F 6A 65 63 74 4C 6F 61 64 65 72 5C}\n    condition:\n        $b\n}\n\nrule digitaum {\n    strings:\n        $b = {42 00 6C 00 75 00 65 00 6C 00 61 00 6B 00 65 00 20 00 62 00 79 00 20 00 43 00 6F 00 6E 00 72 00 61 00 64 00 6F 00}\n    condition:\n        $b\n}\n\nrule trgff {\n   strings:\n      $s1 = {66 69 76 65 6D 2D 70 72 65 6D 69 75 6D 2E 64 6C 6C}\n      $s2 = {43 6C 72 4C 6F 61 64 65 72 2E 64 6C 6C}\n      \n   condition:\n      uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}\n\nrule zotac {\n   strings:\n      $s1 = {40 2E 64 65 74 6F 75 72 63}\n      $s2 = {63 00 68 00 72 00 6F 00 6D 00 65 00 2E 00 65 00 78 00 65 00}\n      $s3 = {6F 62 73 36 34 2E 70 64 62}\n      $s4 = {4D 00 53 00 43 00 4F 00 52 00 45 00 45 00 2E 00 44 00 4C 00 4C 00}\n      \n   condition:\n      uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}\n\nrule lookin {\n   strings:\n      $s1 = {2E 70 64 61 74 61}\n      $s2 = {68 2E 72 65 6C 6F 63}\n      $s3 = {6D 00 73 00 63 00 6F 00 72 00 65 00 65 00 2E 00 64 00 6C 00 6C 00}\n      $s4 = {61 73 49 6e 76 6f 6b 65 72}\n      $s5 = {43 72 65 61 74 65 50 72 6f 63 65 73 73}\n      \n      $d1 = {41 00 4E 00 54 00 49 00 43 00 48 00 45 00 41 00 54 00 45 00 58 00 50 00 45 00 52 00 54 00 2E 00 43 00 4F 00 4D 00}\n      $d2 = {43 00 4F 00 47 00 4E 00 4F 00 53 00 50 00 48 00 45 00 52 00 45 00 20 00 50 00 54 00 45}\n      $d3 = {46 41 52 4C 49 47 48 54 20 50 54 45}\n      $d4 = {55 73 65 72 73 5C 73 68 69 6D 61 6F 6C 69 6E}\n   condition:\n      5 of ($s*) and not any of ($d*)\n}\n\nrule nyuyu {\n   strings:\n      $s1 = {2E 68 64 72 30}\n      $s2 = {2E 68 64 72 31}\n      $s3 = {2E 68 64 72 32}\n      \n   condition:\n      uint16(0) == 0x5a4d and\n      2 of ($s*) \n}\n\nrule manorocheda {\n  strings:\n        $ok1 = {4C 6F 61 64 4C 69 62 72 61 72 79 41}\n        $ok2 = {57 72 69 74 65 50 72 6F 63 65 73 73 4D 65 6D 6F 72 79}\n        $ok3 = {47 65 74 4D 6F 64 75 6C 65 48 61 6E 64 6C 65 41}\n        $ok4 = {56 43 52 55 4E 54 49 4D 45 31 34 30 2E 64 6C 6C}\n        $ok5 = {61 73 49 6E 76 6F 6B 65 72}\n        $ok6 = {68 2E 72 73 72 63}\n        \n        $no1 = {46 41 52 4C 49 47 48 54 20 50 54 45}\n    condition:\n        all of them and not any of ($no*)\n}\n\nrule flatline {\n    strings:\n        $br1 = {68 2E 72 65 6C 6F 63}\n        $br2 = {79 00 64 00 77 00 72 00 69 00 74 00 65 00 2E 00 64 00 6C 00 6C 00}\n        $br3 = {77 52 69 63 68 36 61}\n        $br4 = {79 00 44 00 57 00 72 00 69 00 74 00 65 00 43 00 6F 00 72 00 65 00 2E 00 64 00 6C 00 6C 00}\n    condition:\n        all of them\n}\n\nrule rabeck {\n   strings:\n      $s1 = {68 2E 72 65 6C 6F 63}\n      $s2 = {60 2E 64 29 43}\n      $s3 = {4E 6F 72 6D 61 6C 69 7A 2E 64 6C 6C}\n      $s4 = {64 33 64 78 31 31 5F 34 33 2E 64 6C 6C}\n      $s5 = {40 44 33 44 43 4F 4D 50 49 4C 45 52 5F 34 33 2E 64 6C 6C}\n      \n   condition:\n      uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}\n\nrule kihyi {\n    strings:\n        $s1 = {2E 62 6F 6F 74}\n        $s2 = {40 4D 58 52 43 59}\n        $s3 = {42 2E 69 64 61 74 61}\n        $s4 = {52 69 63 68 37 42 5A}\n        $s5 = {64 33 64 78 31 31 5F 34 33 2E 64 6C 6C}\n        $s6 = {44 33 44 43 4F 4D 50 49 4C 45 52 5F 34 33 2E 64 6C 6C}\n        $s7 = {64 33 64 31 31 2E 64 6C 6C}\n    condition:\n        uint16(0) == 0x5a4d and not pe.is_signed and\n        all of them\n}\n\nrule tekit {\n   strings:\n      $s1 = {6D 61 6C 61 69 61}\n      \n   condition:\n      uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}\n\nrule euseieusei {\n  strings:\n        $ok1 = {68 2E 72 65 6C 6F 63}\n        $ok2 = {40 2E 64 69 64 61 74}\n        $ok3 = {64 62 67 68 65 6C 70 2E 64 6C 6C}\n        $ok4 = {47 65 74 43 75 72 72 65 6E 74 50 72 6F 63 65 73 73 49 64}\n        $ok5 = {4C 6F 61 64 4C 69 62 72 61 72 79 57}\n        $ok6 = {48 65 61 70 41 6C 6C 6F 63}\n        $ok7 = {43 72 65 61 74 65 46 69 6C 65 4D 61 70 70 69 6E 67 41}\n        \n        $no1 = {46 41 52 4C 49 47 48 54 20 50 54 45}\n    condition:\n        all of them and not any of ($no*)\n}\n\nrule nuuub {\n   strings:\n      $s1 = {63 68 61 6E 67 65 6D 65 2D 65 78 74 65 72 6E 61 6C 2E 70 64 62}\n      $s2 = {44 57 43 48 45 41 54 53 2E 70 64 62}\n      \n   condition:\n      uint16(0) == 0x5a4d and\n      1 of ($s*) \n}\n\nrule pobrinho2 {\n    strings:\n        $c1 = {68 2E 72 65 6C 6F 63}\n        $c2 = {56 43 52 55 4E 54 49 4D 45 31 34 30 2E 64 6C 6C}\n        $c3 = {40 2E 64 61 74 61}\n        $c4 = {6D 00 73 00 63 00 6F 00 72 00 65 00 65 00 2E 00 64 00 6C 00 6C 00}\n        $c5 = {57 72 69 74 65 50 72 6F 63 65 73 73 4D 65 6D 6F 72 79}\n        \n        $d1 = {54 00 6F 00 70 00 61 00 7A 00 20 00 4F 00 46 00 44}\n    condition:\n        uint16(0) == 0x5a4d and\n        5 of ($c*) and not any of ($d*)\n}\n\nrule myeyez {\n   strings:\n      $s1 = {58 65 72 69 6E 20 43 6F 6D 70 61 6E 79}\n      $s2 = {45 6D 62 65 64 64 65 64 2E 47 75 6E 61 2E 55 49 32 2E 64 6C 6C}\n      $s3 = {70 00 72 00 6F 00 63 00 65 00 73 00 73 00 68 00 61 00 63 00 6B 00 65 00 72}\n      $s4 = {57 72 69 74 65 50 72 6F 63 65 73 73 4D 65 6D 6F 72 79}\n      $s5 = {72 65 71 75 69 72 65 41 64 6d 69 6e 69 73 74 72 61 74 6f 72}\n      $s6 = {63 00 6D 00 64 00 2E 00 65 00 78 00 65}\n      $s7 = {6E 6F 74 65 70 61 64 2E 65 78 65}\n      $s8 = {68 2E 72 65 6C 6F 63}\n      $s9 = {4D 00 53 00 43 00 4F 00 52 00 45 00 45 00 2E 00 44 00 4C 00 4C 00}\n   condition:\n      uint16(0) == 0x5a4d and not pe.is_signed and\n      4 of ($s*) \n}\n\nrule nnsei {\n   strings:\n      $xp1 = {5F 69 6E 76 61 6C 69 64 5F 70 61 72 61 6D 65 74 65 72 5F 6E 6F 69 6E 66 6F 5F 6E 6F 72 65 74 75 72 6E}\n      $xp2 = {2E 2E 2E 2E 32}\n      $xp3 = {42 43 72 79 70 74 47 65 6E 52 61 6E 64 6F 6D}\n      $xp4 = {31 56 45 52 53 49 4F 4E 2E 64 6C 6C}\n      $xp5 = {52 74 6C 56 69 72 74 75 61 6C 55 6E 77 69 6E 64}\n      $xp6 = {40 2E 2E 2E 2E 30}\n   condition:\n      uint16(0) == 0x5a4d and\n      all of them\n}\n\nrule freaks {\n    strings:\n        $s1 = {44 4C 4C 20 49 6E 6A 65 63 74 6F 72}\n        $s2 = {44 6C 6C 20 49 6E 6A 65 63 74 6F 72}\n        $s3 = {49 6E 6A 65 63 74 6F 72 2D 6D 61 73 74 65 72}\n        $s4 = {45 78 74 72 65 6D 65 49 6E 6A 65 63 74 6F 72}\n    condition:\n        uint16(0) == 0x5a4d and\n        1 of ($s*)\n}\n\nrule depur {\n    strings:\n        $s1 = {47 54 41 50 72 6F 63 65 73 73 2E 65 78 65}\n        $s2 = {61 69 6D 62 6F 74}\n        $s3 = {73 6E 61 70 6C 69 6E 65  }\n        $s4 = {73 69 6C 65 6E 74 5F 61 69 6D}\n        $s5 = {6D 78 72 63 79}\n    condition:\n        uint16(0) == 0x5a4d and\n        all of them\n}\n\nrule lugardistante {\n    strings:\n        $s1 = {40 2E 72 65 6C 6F 63 32}\n        $s2 = {40 2E 61 72 63 68}\n        $s3 = {40 2E 78 64 61 74 61}\n        $s4 = {64 33 64 78 39 5F 34 33 2E 64 6C 6C}\n        $s5 = {58 49 4E 50 55 54 31 5F 33 2E 64 6C 6C}\n    condition:\n        uint16(0) == 0x5a4d and not pe.is_signed and\n        all of them\n}\n\nrule kingkong {\n   strings:\n      $lp1 = {68 2e 72 65 6c 6f 63}\n      $lp2 = {2e 6d 65 67 61}\n      $lp3 = {75 69 41 63 63 65 73 73}\n      $lp4 = {56 43 52 55 4e 54 49 4d 45 31 34 30 2e 64 6c 6c}\n      $lp5 = {4d 53 56 43 50 31 34 30 2e 64 6c 6c}\n      $lp6 = {45 78 69 74 50 72 6f 63 65 73 73}\n      $lp7 = {47 65 74 53 79 73 74 65 6d 54 69 6d 65 41 73 46 69 6c 65 54 69 6d 65}\n   condition:\n      uint16(0) == 0x5a4d and\n      all of them\n}\n\nrule hihihi {\n    strings:\n        $s1 = {47 54 41 50 72 6F 63 65 73 73 2E 65 78 65}\n        $s2 = {61 69 6D 62 6F 74}\n        $s3 = {73 6E 61 70 6C 69 6E 65}\n        $s4 = {73 69 6C 65 6E 74 5F 61 69 6D}\n    condition:\n        uint16(0) == 0x5a4d and not pe.is_signed and\n        2 of ($s*)\n}\n\nrule losers {\n    strings:\n        $ = {4d 72 2e 20 50 43 20 43 68 65 63 6b 65 72}\n    condition:\n        any of them\n}\n\nrule bitchass {\n    strings:\n        $ = {62 79 70 61 73 73 2E 70 64 62}\n    condition:\n        uint16(0) == 0x5a4d and all of them and not pe.is_signed\n}",
  obj = {
    EXEMPLO: ["ignore1", "ignore2", "ignore3"],
    ["applicationframehost.exe"]: ["d2d1.dll", "d3d10warp.dll", "d3d11.dll"],
    ["amdrssrcext.exe"]: ["d3d9.dll", "d3d11.dll"],
    ["amdidentifywindow.exe"]: ["d3d11.dll", "d3d9.dll"],
    ["amdprivacyview.exe"]: ["d3d12.dll"],
    ["discord.exe"]: ["d3d12.dll"],
    ["discordhookhelper.exe"]: ["d3d10.dll", "d3d9.dll"],
    ["brave.exe"]: ["d3d11.dll", "d3d12.dll", "d3d10warp.dll"],
    ["7zr.exe"]: ["d3dcompiler_43.dll"],
    ["amdrsserv.exe"]: ["d3d12.dll", "d3d9.dll", "d2d1.dll", "d3d11.dll"],
    ["die.exe"]: ["d3d9.dll"],
    ["medalencoder.exe"]: ["d3d9.dll"],
    ["medal.exe"]: ["d3d12.dll", "d3d10warp.dll"],
    ["capcut.exe"]: ["d3d9.dll", "d3d12.dll"],
    ["consent.exe"]: ["d2d1.dll"],
    ["anydesk.exe"]: ["d3d11.dll"],
    ["among us.exe"]: ["d3d9.dll", "d3d11.dll", "d3d12.dll"],
    ["7zfm.exe"]: ["d3d11.dll"],
    ["dxsetup.exe"]: ["d3dx10_43.dll"],
    redm_chromebrowser: ["vcruntime140.dll", "d3d9.dll"],
    ["redm_gtaprocess.exe"]: ["vcruntime140.dll", "d2d1.dll", "d3d11.dll", "msvcp140.dll"],
    redm_authbrowser: ["vcruntime140.dll", "d2d1.dll", "d3d9.dll", "d3d10.dll", "d3d11.dll", "d3d12.dll", "d3d10warp.dll"],
    ["fivem.exe"]: ["d3d9.dll", "d3d10.dll"],
    ["infinst.exe"]: ["d3dcompiler_43.dll"],
    ["chrome.exe"]: ["d3d12.dll"],
    ["epicgameslauncher.exe"]: ["d3dcompiler_43.dll"],
    ["pieces_for_x.exe"]: ["d3d9.dll"],
    ["appinstaller.exe"]: ["d2d1.dll", "d3d12.dll"],
    ["devenv.exe"]: ["d3d9.dll"]
  },
  list_2 = ["d3d12.dll", "d3d11.dll", "d2d1.dll", "d3d10.dll", "d3d9.dll", "d3dx10_43.dll", "d3dcompiler_43.dll", "d3d10warp.dll"],
  fn_4 = async () => {
    const obj_2 = {},
      set = new Set(),
      set_2 = new Set(),
      obj_3 = {},
      list_3 = ["searchapp.exe", "mpv.exe", "pcsx2-qt.exe", "clay_4-win64-shipping.exe", "projectbakery-win64-shipping.exe", "deadbydaylight-egs-shipping.exe", "ffmpeg.exe", "signalrgb.exe", "lockdownprotocol-win64-shipping.exe", "fpsaimtrainer-win64-shipping.exe", "chivalry2-win64-shipping.exe", "redm_chromebrowser", "sparkingzero-win64-shipping.exe", "photoshop.exe", "webviewhost.exe", "redm_roslauncher", "redm_redm_authbrowser", "redm_authbrowser", "redm_gtaprocess.exe", "redm_rosservice", "redm_dumpserver", "tlou-i.exe", "redm_b1491_gtaprocess.exe", "redlauncher.exe", "nsunsc.exe", "deadbydaylight-win64-shipping", "rpcs3.exe", "crashreportclient.exe", "terraria.exe", "smackball-win64-shipping.exe", "stranger-win64-shipping.exe", "prosocceronline-win64-shipping"];
    try {
      await fn_3("C:/Windows/Prefetch", async arg1_6 => {
        const text_2 = arg1_6.substring(arg1_6.lastIndexOf("\\") + 1).toLowerCase();
        if (text_2.endsWith(".pf")) {
          if (list_3.some(item => {
            return text_2.includes(item);
          })) {
            return;
          }
          const KUIJET_6 = await prefetch(arg1_6);
          if (KUIJET_6 && KUIJET_6.path && KUIJET_6.path.toLowerCase().includes("redm_")) {
            return;
          }
          obj_2[text_2] = KUIJET_6;
          const list_4 = KUIJET_6.files_accessed.map(item_2 => {
            return item_2.toLowerCase();
          });
          let set_3 = new Set();
          for (let item_3 of list_4) {
            const fn_2Result = fn_2(item_3);
            if (set.has(fn_2Result)) {
              continue;
            }
            set.add(fn_2Result);
            if (list_2.includes(fn_2Result)) {
              set_3.add(fn_2Result);
            }
          }
          const set_4 = new Set((obj[KUIJET_6.path.toLowerCase()] || []).map(item_4 => {
              return item_4.toLowerCase();
            })),
            found = [...set_3].every(item_5 => {
              return set_4.has(item_5);
            });
          if (!found) {
            set_3.forEach(item_6 => {
              if (!set_4.has(item_6)) {
                let text_3 = text_2.replace(new RegExp("-.+\\.pf$", ""), "");
                log("\"" + text_3 + "\": [\"" + item_6 + "\"]");
                result("Detected Possible ER [[" + text_3.path.toLowerCase() + "]]", warning);
              }
            });
          }
          let last_run_times_2 = KUIJET_6.last_run_times;
          const v = (() => {
            const text_4 = KUIJET_6.path.toLowerCase(),
              entry = Object.values(KUIJET_6.files_accessed).map(item_7 => {
                return typeof item_7 === "string" ? item_7.toLowerCase() : item_7;
              }).find(item_8 => {
                return item_8.includes(text_4);
              }),
              list_5 = ["searchapp.exe"];
            if (list_5.some(item_9 => {
              return text_2.includes(item_9);
            })) {
              return;
            }
            return entry.replace(new RegExp("^.*?\\\\.*?\\\\", ""), "");
          })();
          if (v) {
            let drivesResult = drives(),
              flag = false;
            const value_2 = func("SOelojr", 60, 1024) * 1024;
            for (let item_10 of drivesResult) {
              let total = item_10 + v;
              if (set_2.has(total)) {
                continue;
              }
              let fileSizeResult = fileSize(total);
              if (fileSizeResult > value_2) {
                continue;
              }
              if (fileSize(total) > 0) {
                flag = true;
                set_2.add(total);
                let yaraResult = yara(total, text);
                if (KUIJET_6.path.toLowerCase().includes("fivem_")) {
                  continue;
                }
                if (yaraResult.length > 0) {
                  if (total.includes("echo-")) {
                    return;
                  }
                  result("Generic Cheat Found [[" + KUIJET_6.path.toLowerCase() + "]] [R3]", severe);
                  log("detected at " + KUIJET_6.path.toLowerCase() + " @ -> " + yaraResult);
                  log(total);
                }
                break;
              }
            }
            if (!flag) {
              if (set_2.has(KUIJET_6.path.toLowerCase())) {
                return;
              }
              set_2.add(KUIJET_6.path.toLowerCase());
              obj_3[KUIJET_6.path.toLowerCase()] = "deleted";
            }
          }
          const v_2 = Array.isArray(last_run_times_2) ? Math.max(...last_run_times_2) : last_run_times_2;
          list.forEach(item_11 => {
            const list_6 = item_11.files.map(item_12 => {
                return item_12.toLowerCase();
              }),
              message_2 = item_11.message,
              name_2 = item_11.name,
              v_3 = item_11.minLength || 0,
              set_5 = new Set();
            list_4.forEach(item_13 => {
              const fn_2Result_2 = fn_2(item_13);
              if (list_6.includes(fn_2Result_2)) {
                set_5.add(fn_2Result_2);
              }
            });
            if (set_5.size >= v_3) {
              const text_5 = KUIJET_6.path.toLowerCase(),
                list_7 = ["medalencoder.exe"];
              if (text_5.startsWith("fivem_") || text_5.includes(list_7)) {
                return;
              }
              let timeResult = time(),
                fnResult = fn(timeResult - v_2);
              const obj_4 = {
                detectedIn: text_2,
                rule: name_2,
                foundFiles: Array.from(set_5),
                timeExecuted: fnResult
              };
              result("" + message_2 + " [[" + text_5 + "]] at " + fnResult, severe);
              log("found in " + text_5 + " at " + fnResult);
              log(obj_4);
            }
          });
        }
      });
    } catch (err) {
      log("found error " + err);
    }
    log("---- OTHERS ------");
    log(obj_2);
    log("---- DELETED FILES ------");
    log(obj_3);
    return {
      content: obj_2,
      deletedFiles: obj_3
    };
  };
return fn_4();