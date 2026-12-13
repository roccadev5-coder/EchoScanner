// uuid: 9f2c1a74-6d0e-4b81-b3e7-5a1c8d0f4e62
// name: Advanced Threat Hunting

// Modulo PowerShell embutido: DLL hijack/proxy, driver/UEFI/DMA, event logs,
// anti-debug/anti-dump, HWID spoofer, persistencia e varredura de unidades.
var atScript = "$ErrorActionPreference='SilentlyContinue'\nfunction Emit($sev,$kind,$detail){ $d=[string]$detail -replace '[\\r\\n\\t]+',' '; if($d.Length -gt 260){$d=$d.Substring(0,260)}; \"$sev|$kind|$d\" }\nfunction Has($text,$rx){ [regex]::IsMatch([string]$text,$rx,'IgnoreCase,Compiled') }\nfunction Reg($path){ try{ (Get-ItemProperty -Path $path -ErrorAction SilentlyContinue) }catch{} }\nfunction IsSys($path){ [string]$path -match '(?i)^[a-z]:\\\\(windows|program files|program files \\(x86\\)|programdata\\\\microsoft)\\\\' }\n$PID_SELF=$PID\n\n$cheatNameRx='(?i)(^|[^a-z0-9])(cheat|bypass|spoof|inject|crack|slotted|exclusive|menu|hack|purge|scar|kraken|zerium|noiseware|wyx|pulsegg|squid|tavarez|taliba|internal|external|loader|dxwebsetup|kdmapper|mimikatz)'\n$cheatDirRx='(?i)(cheat|bypass|spoof|inject|crack|mix|pulse|squid|tavarez|taliba|src|source|wxy|purge|scar|kraken|zerium|noiseware|clientes|vendas|licenc)'\n$liveRx='(?i)(frombase64string|downloadstring|invoke-webrequest|iex|invoke-expression|certutil.*-decode|mshta|regsvr32|bitsadmin|rundll32.*(javascript|vbscript|scriptlet))'\n\n# ---------- processos ----------\n$procs=@(Get-CimInstance Win32_Process -ErrorAction SilentlyContinue)\nforeach($p in $procs){\n  $nm=[string]$p.Name; $path=[string]$p.ExecutablePath; $cl=[string]$p.CommandLine\n  if(-not $nm){continue}\n  if(IsSys $path){continue}\n  if((Has $nm $cheatNameRx) -or (Has $path $cheatNameRx)){ Emit 2 'Processo de cheat em execucao' \"$nm PID=$($p.ProcessId) PATH=$path\" }\n  elseif((Has $cl $liveRx) -and -not (Has $path '(?i)(powershell.exe|cmd.exe)')){ Emit 2 'Comando vivo suspeito' \"$nm PID=$($p.ProcessId) CMD=$cl\" }\n  if((Has $cl '(?i)(--type=(renderer|utility|gpu-process)|--bypasscsp|--user-data-dir)') -and (Has $path '(?i)(discord|chrome|msedge|brave|claude)')){ continue }\n}\n\n# ---------- DLL proxy/hijack e renomeacao (somente fora de Windows/Program Files) ----------\n$dllNames=@('version.dll','winmm.dll','dsound.dll','dinput8.dll','dxgi.dll','d3d11.dll','d3d9.dll','dbghelp.dll','msimg32.dll','wininet.dll','winhttp.dll')\nforeach($p in $procs){\n  $path=[string]$p.ExecutablePath\n  if(-not $path -or (IsSys $path) -or -not (Test-Path $path)){continue}\n  $dir=Split-Path $path -Parent\n  foreach($dll in $dllNames){\n    $cand=Join-Path $dir $dll\n    if(Test-Path $cand){\n      $item=Get-Item $cand -ErrorAction SilentlyContinue\n      if($item -and $item.Length -gt 0){ Emit 2 'DLL proxy/hijack local' \"$dll ao lado de $([IO.Path]::GetFileName($path)) -> $dir\" }\n    }\n  }\n  foreach($f in (Get-ChildItem $dir -File -Filter '*.dll' -ErrorAction SilentlyContinue | Select-Object -First 100)){\n    if(Has $f.Name $cheatNameRx){ Emit 2 'DLL de cheat por nome' $f.FullName }\n    $b=$f.BaseName\n    if((Test-Path (Join-Path $dir \"$b.bak\")) -or (Test-Path (Join-Path $dir \"$b.old\")) -or (Test-Path (Join-Path $dir \"$b.orig\"))){ Emit 2 'DLL renomeada/substituida' $f.FullName }\n  }\n}\n\n# ---------- drivers e UEFI/DMA ----------\nforeach($d in (Get-CimInstance Win32_SystemDriver -ErrorAction SilentlyContinue)){\n  $nm=[string]$d.Name; $path=[string]$d.PathName\n  if(IsSys $path){continue}\n  if((Has $nm '(?i)(mapper|kdmapper|dma|rdma|uefi|grub|hyperv|vmm|virtdisk|gdrv|iqvw)') -or (Has $path $cheatNameRx)){ Emit 2 'Driver mapper/DMA/UEFI' \"$nm PATH=$path\" }\n}\n$bcd=& bcdedit.exe /enum '{current}' 2>$null\nif((($bcd -join ' ') -match '(?i)testsigning\\s+Yes')){ Emit 2 'Test signing habilitado' 'bcdedit testsigning Yes' }\nforeach($k in @('HKLM:\\SYSTEM\\CurrentControlSet\\Control\\SecureBoot\\State','HKLM:\\SYSTEM\\CurrentControlSet\\Control\\DeviceGuard','HKLM:\\SYSTEM\\CurrentControlSet\\Control\\CI\\Config')){\n  $v=Reg $k\n  if($v){ foreach($n in 'UEFISecureBootEnabled','SecureBoot','EnableVirtualizationBasedSecurity','RequireUEFICertificateVerification','VbsEnabled'){ if($null -ne $v.$n -and [int]$v.$n -eq 0){ Emit 1 'Kernel/UEFI desabilitado' \"$k\\$n = 0\" } } }\n}\nforeach($k in @('HKLM:\\SOFTWARE\\VMware, Inc.\\VMware Tools','HKLM:\\SYSTEM\\CurrentControlSet\\Services\\vmtools','HKLM:\\SYSTEM\\CurrentControlSet\\Services\\VBoxGuest')){ if(Test-Path $k){ Emit 1 'Hypervisor guest tools' $k } }\n\n# ---------- event logs ----------\nforeach($spec in @(@('Microsoft-Windows-Sysmon/Operational',7),@('Application',1000),@('System',7045),@('Security',4697))){\n  $log=$spec[0]; $id=[int]$spec[1]\n  $ev=@(Get-WinEvent -LogName $log -MaxEvents 200 -ErrorAction SilentlyContinue | Where-Object { $_.Id -eq $id })\n  foreach($e in $ev){\n    $m=[string]$e.Message\n    if(-not (Has $m '(?i)(cheat|bypass|inject|spoof|menu|hack|purge|scar|kraken|zerium|noiseware|wyx|pulse|squid|tavarez|taliba|\\\\temp\\\\|\\\\programdata\\\\)')){continue}\n    if($id -eq 7){ Emit 2 'Sysmon ID 7 DLL hijack' $m }\n    elseif($id -eq 1000){ Emit 2 'Crash log suspeito ID 1000' $m }\n    else{ Emit 2 'Servico suspeito criado' $m }\n  }\n}\nforeach($e in (Get-WinEvent -LogName 'System' -MaxEvents 200 -ErrorAction SilentlyContinue | Where-Object { $_.Id -in @(1102,104,105) })){ Emit 1 'Event log limpo/desabilitado' \"ID=$($e.Id)\" }\n\n# ---------- anti-debug/anti-dump em binarios nao confiaveis (limite 10) ----------\n$cands=@($procs | Where-Object { $_.ExecutablePath -and -not (IsSys $_.ExecutablePath) } | Select-Object -First 10)\nforeach($p in $cands){\n  $path=[string]$p.ExecutablePath\n  if(-not (Test-Path $path)){continue}\n  try{ $len=(Get-Item $path).Length }catch{ continue }\n  if($len -gt 16MB -or $len -le 0){continue}\n  $bytes=[IO.File]::ReadAllBytes($path)\n  $txt=[Text.Encoding]::GetEncoding(28591).GetString($bytes)+\"`n\"+[Text.Encoding]::Unicode.GetString($bytes)\n  $hits=@()\n  foreach($pat in @('IsDebuggerPresent','CheckRemoteDebuggerPresent','NtQueryInformationProcess','MiniDumpWriteDump','dbghelp.dll','VmProtect','Themida','.vmp0','.themida','ScyllaHide','cheatengine')){ if($txt.Contains($pat)){ $hits+=$pat } }\n  if($hits.Count -ge 3){ Emit 2 'Anti-debug/anti-dump/anti-crack' \"$([string]$p.Name) | $($hits -join ', ')\" }\n}\n\n# ---------- HWID spoofer ----------\n$k='HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Network\\{4D36E972-E325-11CE-BFC1-08002BE10318}'\nforeach($i in (Get-ChildItem $k -ErrorAction SilentlyContinue | Select-Object -First 200)){\n  $v=Reg $i.PSPath\n  if($v -and $v.NetworkAddress){ Emit 2 'HWID spoofer MAC override' \"$($i.PSChildName) NetworkAddress=$($v.NetworkAddress)\" }\n}\nforeach($root in @('HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Class\\{4d36e967-e325-11ce-bfc1-08002be10318}','HKLM:\\HARDWARE\\DESCRIPTION\\System\\BIOS')){\n  foreach($i in (Get-ChildItem $root -ErrorAction SilentlyContinue | Select-Object -First 100)){\n    $v=Reg $i.PSPath\n    if($v){ foreach($n in 'SerialNumber','BaseBoardSerialNumber','SystemSerialNumber','UUID'){ if($v.$n -match '(?i)(000000|ffff|null|none|not applicable|to be filled|default)'){ Emit 2 'HWID spoofer serial/UUID' \"$($i.PSChildName)\\$n=$($v.$n)\" } } }\n  }\n}\n\n# ---------- persistencia / hijacks ----------\nforeach($spec in @(\n @('HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon','Shell,Userinit'),\n @('HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Session Manager\\BootExecute','BootExecute'),\n @('HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run','*'),\n @('HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run','*'),\n @('HKCU:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\RunOnce','*'),\n @('HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\RunOnceEx','*'))){\n  $k=$spec[0]; $v=Reg $k\n  if(-not $v){continue}\n  $names=if($spec[1] -eq '*'){ $v.PSObject.Properties.Name }else{ $spec[1].Split(',') }\n  foreach($n in $names){ $val=[string]$v.$n; if(-not $val){continue}\n    if((Has $val $cheatNameRx) -or (Has $val '(?i)(\\\\temp\\\\|\\\\programdata\\\\|appdata\\\\local\\\\temp|\\\\users\\\\public\\\\|rundll32|regsvr32|mshta)')){ Emit 2 'Persistencia suspeita' \"$k\\$n = $val\" }\n  }\n}\nforeach($n in @('fivem.exe','gta5.exe','gtaiv.exe','notepad.exe','cmd.exe','regedit.exe','taskmgr.exe')){\n  $v=Reg (\"HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\\"+$n)\n  if($v -and $v.Debugger){ Emit 2 'IFEO bypass' \"$n -> $($v.Debugger)\" }\n}\nforeach($k in @('HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon\\Notify','HKLM:\\SYSTEM\\CurrentControlSet\\Control\\NetworkProvider\\Order','HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Print\\Providers','HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Authentication\\Credential Providers')){\n  foreach($s in (Get-ChildItem $k -ErrorAction SilentlyContinue | Select-Object -First 50)){\n    $v=Reg $s.PSPath\n    if($v -and $v.DLL -and -not (Has $v.DLL '(?i)\\\\windows\\\\system32\\\\')){ Emit 2 'DLL hijack de persistencia' \"$($s.PSChildName) -> $($v.DLL)\" }\n  }\n}\nforeach($n in @('COR_PROFILER','COR_PROFILER_PATH','DOTNET_STARTUP_HOOKS','PYTHONSTARTUP','NODE_OPTIONS','PERL5OPT')){\n  $v=[Environment]::GetEnvironmentVariable($n,'Machine'); if(-not $v){$v=[Environment]::GetEnvironmentVariable($n,'User')}\n  if($v){ Emit 2 'Hook de startup' \"$n = $v\" }\n}\n$uac=Reg 'HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\System'\nif($uac -and [int]$uac.EnableLUA -eq 0){ Emit 1 'UAC desabilitado' 'EnableLUA=0' }\n$ae=Reg 'HKLM:\\SOFTWARE\\Policies\\Microsoft\\Windows\\Installer'\nif($ae -and [int]$ae.AlwaysInstallElevated -eq 1){ Emit 2 'AlwaysInstallElevated' 'HKLM Installer=1' }\n$hosts=Join-Path $env:WINDIR 'System32\\drivers\\etc\\hosts'\nif(Test-Path $hosts){ $t=Get-Content $hosts -Raw -ErrorAction SilentlyContinue; if(Has $t '(?i)(fivem|gta|rockstar|cheat|bypass|license|auth)'){ Emit 1 'Hosts bloqueando servicos' 'hosts contem entradas suspeitas' } }\nforeach($t in (Get-ScheduledTask -ErrorAction SilentlyContinue | Select-Object -First 200)){\n  foreach($a in $t.Actions){ if($a -and (Has ([string]$a.Execute+' '+[string]$a.Arguments) $liveRx)){ Emit 2 'Tarefa agendada suspeita' \"$($t.TaskName) -> $($a.Execute)\" } }\n}\n$ph=Join-Path $env:APPDATA 'Microsoft\\Windows\\PowerShell\\PSReadLine\\ConsoleHost_history.txt'\nif(Test-Path $ph){ $t=Get-Content $ph -Raw -ErrorAction SilentlyContinue; if(Has $t '(?i)(mimikatz|frombase64string|downloadstring|iex|cheat|bypass|inject|spoof)'){ Emit 2 'Historico PowerShell suspeito' $ph } }\nforeach($d in @((Join-Path $env:APPDATA 'Microsoft\\Windows\\Start Menu\\Programs\\Startup'),(Join-Path $env:ProgramData 'Microsoft\\Windows\\Start Menu\\Programs\\Startup'))){\n  foreach($f in (Get-ChildItem $d -Force -ErrorAction SilentlyContinue)){ if((Has $f.Name $cheatNameRx) -or (Has $f.FullName '(?i)(cheat|bypass|inject|temp)')){ Emit 2 'Script na Startup' $f.FullName } }\n}\n\n# ---------- PPID spoof / processo fantasma ----------\nforeach($p in $procs){\n  $nm=[string]$p.Name; $path=[string]$p.ExecutablePath\n  $ppid=[int]$p.ParentProcessId\n  if(-not $nm){continue}\n  if($path -and -not (Test-Path $path) -and -not (IsSys $path)){ Emit 2 'Processo fantasma (imagem removida)' \"$nm PID=$($p.ProcessId) PATH=$path\" }\n  $parent=$procs | Where-Object { $_.ProcessId -eq $ppid } | Select-Object -First 1\n  if($parent -and (Has [string]$parent.Name '(?i)(winword|excel|powerpnt|outlook|chrome|firefox|msedge)') -and (Has $nm '(?i)(powershell|cmd|wscript|cscript|mshta|rundll32|regsvr32)')){ Emit 2 'PPID spoof / filho de host suspeito' \"$nm <- $($parent.Name)\" }\n  if((Has $nm '(?i)(svchost|dllhost|rundll32)') -and $parent -and -not (Has [string]$parent.Name '(?i)(services|svchost|wininit|winlogon|explorer)')){ Emit 2 'SVCHOST/DLLHOST com pai inesperado' \"$nm <- $($parent.Name)\" }\n  if((Has [string]$p.CommandLine '(?i)(--remote-debugging-port|--loader=|dropped|--inject|--manual-map)') -and (Has $nm '(?i)(fivem|gta|chrome|msedge)')){ Emit 2 'Debug remoto / dropped module' \"$nm CMD=$([string]$p.CommandLine)\" }\n}\n\n# ---------- persistencia adicional / hijacks ----------\nforeach($spec in @(\n @('HKCU:\\Control Panel\\Desktop','SCRNSAVE.EXE'),\n @('HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\User Shell Folders','Startup'),\n @('HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon','Load'),\n @('HKCU:\\Software\\Microsoft\\Windows NT\\CurrentVersion\\Winlogon','Run'),\n @('HKLM:\\SYSTEM\\CurrentControlSet\\Control\\BootVerificationProgram','ImagePath'),\n @('HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Session Manager','PendingFileRenameOperations'),\n @('HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\TypedPaths','*'),\n @('HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\RunMRU','*'),\n @('HKCU:\\Software\\Microsoft\\Windows NT\\CurrentVersion\\AppCompatFlags\\Compatibility Assistant\\Store','*'))){\n  $k=$spec[0]; $v=Reg $k\n  if(-not $v){continue}\n  $names=if($spec[1] -eq '*'){ $v.PSObject.Properties.Name }else{ @($spec[1]) }\n  foreach($n in $names){ $val=[string]$v.$n; if(-not $val){continue}\n    if($n -eq 'Startup' -and (Has $val '(?i)Start Menu\\\\Programs\\\\Startup')){continue}\n    if($n -eq 'PendingFileRenameOperations' -and -not (Has $val $cheatNameRx)){continue}\n    if((Has $val $cheatNameRx) -or (Has $val '(?i)(\\\\temp\\\\|\\\\programdata\\\\|\\\\users\\\\public\\\\)')){ Emit 2 'Persistencia/hijack adicional' \"$k\\$n = $val\" }\n  }\n}\n# unquoted service path\nforeach($s in (Get-CimInstance Win32_Service -ErrorAction SilentlyContinue)){\n  $ip=[string]$s.PathName\n  if($ip -match '^\\s*\"' -or -not $ip){continue}\n  if($ip -match '^\\s*([a-z]:\\\\(?:[^\"\\\\]+\\\\\\)*[^\"\\\\ ]+\\.exe)(\\s+|$)' -and $ip -match '\\s' -and -not (IsSys $Matches[1])){ Emit 1 'Unquoted service path' \"$($s.Name) -> $ip\" }\n}\n# time provider / network provider / print processor / cred provider / native messaging\nforeach($kv in @(\n @('HKLM:\\SYSTEM\\CurrentControlSet\\Services\\W32Time\\TimeProviders','DllName'),\n @('HKLM:\\SYSTEM\\CurrentControlSet\\Control\\NetworkProvider\\Order','ProviderPath'),\n @('HKLM:\\SYSTEM\\CurrentControlSet\\Control\\Print\\Environments\\Windows x64\\Print Processors','Driver'),\n @('HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Authentication\\Credential Providers','DLL'),\n @('HKCU:\\Software\\Google\\Chrome\\NativeMessagingHosts','Path'),\n @('HKCU:\\Software\\Microsoft\\Edge\\NativeMessagingHosts','Path'),\n @('HKLM:\\SOFTWARE\\Google\\Chrome\\NativeMessagingHosts','Path'))){\n  $k=$kv[0]; $prop=$kv[1]\n  foreach($s in (Get-ChildItem $k -ErrorAction SilentlyContinue | Select-Object -First 50)){\n    $v=Reg $s.PSPath\n    if($v){\n      $val=[string]$v.$prop\n      if(-not $val){ $val=[string]$v.'(default)' }\n      if($val -and -not (IsSys $val) -and (Has $val '(?i)(cheat|bypass|inject|spoof|temp\\\\|programdata\\\\|users\\\\public\\\\)')){ Emit 2 'DLL/provider em drop folder' \"$($s.PSChildName) -> $val\" }\n    }\n  }\n}\n# crash dump e mitigacoes para jogos\nforeach($n in @('fivem.exe','gta5.exe','gtaiv.exe')){\n  $v=Reg (\"HKLM:\\SOFTWARE\\Microsoft\\Windows\\Windows Error Reporting\\LocalDumps\\\"+$n)\n  if($v){ Emit 1 'Crash dump configurado para jogo' \"$n -> $($v.DumpFolder)\" }\n  $m=Reg (\"HKLM:\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Image File Execution Options\\\"+$n)\n  if($m -and $m.MitigationOptions){ Emit 1 'Mitigacao alterada em jogo' \"$n -> $($m.MitigationOptions)\" }\n}\n# Defender operational log / terminal startup\n$v=Reg 'HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\WINEVT\\Channels\\Microsoft-Windows-Windows Defender/Operational'\nif($v -and [int]$v.Enabled -eq 0){ Emit 1 'Defender operational log desabilitado' 'Enabled=0' }\n$ts=Join-Path $env:LOCALAPPDATA 'Packages\\Microsoft.WindowsTerminal_8wekyb3d8bbwe\\LocalState\\settings.json'\nif(Test-Path $ts){ $t=Get-Content $ts -Raw -ErrorAction SilentlyContinue; if(Has $t '(?i)(-enc|frombase64string|downloadstring|iex|powershell)'){ Emit 2 'Windows Terminal com startup codificado' $ts } }\n# PATH hijack em Temp\n$pathEnv=[Environment]::GetEnvironmentVariable('Path','Machine')+';'+[Environment]::GetEnvironmentVariable('Path','User')\nif(Has $pathEnv '(?i)(\\\\temp\\\\|\\\\users\\\\public\\\\)'){\n  foreach($d in ($pathEnv -split ';')){\n    if($d -match '(?i)(\\\\temp\\\\|\\\\users\\\\public\\\\)' -and (Test-Path $d)){\n      foreach($f in (Get-ChildItem $d -File -Filter '*.dll' -ErrorAction SilentlyContinue | Select-Object -First 30)){ if($f.Name -match '(?i)(version|winmm|dsound|dinput8|dxgi|dbghelp)'){ Emit 2 'PATH hijack DLL em Temp' $f.FullName } }\n    }\n  }\n}\n# prefetch de ferramentas de limpeza/forense\nforeach($pf in (Get-ChildItem (Join-Path $env:WINDIR 'Prefetch') -File -Filter '*.pf' -ErrorAction SilentlyContinue | Select-Object -First 200)){\n  if($pf.Name -match '(?i)^(FSUTIL|WEVTUTIL|CIPHER|SDELETE|ERASER|CCLEANER)'){ Emit 1 'Prefetch de ferramenta de limpeza' $pf.Name }\n}\n\n# ---------- varredura de unidades fixas (raiz + 2 niveis, foco em cheating) ----------\n$roots=@()\nforeach($dr in [IO.DriveInfo]::GetDrives()){ if($dr.DriveType -eq [IO.DriveType]::Fixed){ $roots+=$dr.RootDirectory.FullName } }\n$dirs=New-Object 'System.Collections.Generic.List[string]'\nforeach($r in $roots){ try{ foreach($d in [IO.Directory]::EnumerateDirectories($r)){ $dirs.Add($d) } }catch{} }\n$suspects=New-Object 'System.Collections.Generic.List[string]'\nforeach($d in @($dirs)){\n  $p=$d.LastIndexOf('\\'); $nm=$d.Substring($p+1)\n  if($nm -and (Has $nm $cheatDirRx)){ $suspects.Add($d); continue }\n  try{ foreach($s in [IO.Directory]::EnumerateDirectories($d)){ $dirs.Add($s); $n2=[IO.Path]::GetFileName($s); if($n2 -and (Has $n2 $cheatDirRx)){ $suspects.Add($s) } } }catch{}\n}\nEmit 1 'Pastas suspeitas' \"$($suspects.Count) suspeitas de $($dirs.Count) verificadas\"\n$benignExe='(?i)^(d3dcompiler|d3dx|msvcp|msvcr|vcredist|dotnet|node|python|git|7z|anydesk|opera|claude setup|robloxplayersetup|vc_redist|setup|unins|crashreport)'\n$seen=New-Object 'System.Collections.Generic.HashSet[string]'\n$found=New-Object 'System.Collections.Generic.List[object]'\nforeach($d in $suspects){\n  $scan=New-Object 'System.Collections.Generic.List[string]'\n  $scan.Add($d)\n  for($dep=0;$dep -lt 5 -and $scan.Count -lt 200;$dep++){\n    foreach($sub in @($scan)){ if($scan.Count -ge 200){break}; try{ foreach($s2 in [IO.Directory]::EnumerateDirectories($sub)){ $scan.Add($s2) } }catch{} }\n  }\n  foreach($sd2 in $scan){\n    if($sd2 -match '(?i)(\\\\node_modules\\\\|\\\\packages\\\\|\\\\\\.git\\\\|\\\\obj\\\\|\\\\\\.tlog\\\\|\\\\bin\\\\Debug\\\\|\\\\bin\\\\Release\\\\)'){continue}\n    foreach($f in (Get-ChildItem $sd2 -File -ErrorAction SilentlyContinue | Select-Object -First 100)){\n      $ext=$f.Extension\n      if($ext -notin @('.exe','.dll','.sys','.zip','.rar','.7z','.cs','.cpp','.h','.py','.js','.lua','.bat','.cmd','.ps1')){continue}\n      $nmExact=[IO.Path]::GetFileName($f.Name)\n      $named=Has $nmExact $cheatNameRx\n      if($ext -ieq '.exe'){\n        if(-not $named -and (Has $nmExact $benignExe)){continue}\n      } elseif(-not $named){ continue }\n      if(-not $seen.Add($f.FullName)){continue}\n      $prio=if($named -or $ext -in @('.exe','.dll','.sys','.zip','.rar','.7z')){0}else{1}\n      $found.Add([pscustomobject]@{ P=$prio; T=\"$nmExact | $($f.Length) bytes | $($f.FullName)\" })\n      if($found.Count -ge 400){break}\n    }\n  }\n}\n$rep=0\nforeach($x in ($found | Sort-Object P, T)){\n  if($rep -ge 60){break}\n  Emit 2 'Arquivo de cheat/sources' $x.T\n  $rep++\n}\n";

// Cobertura adicional de persistencia e postura. Sinais de configuracao geram
// aviso para revisao; nao sao tratados isoladamente como prova de cheat.
atScript += String.raw`
# ---------- configuracoes adicionais de persistencia e protecao ----------
$safeDll=Reg 'HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager'
if($safeDll -and $null -ne $safeDll.SafeDllSearchMode -and [int]$safeDll.SafeDllSearchMode -eq 0){ Emit 1 'SafeDllSearchMode desabilitado' 'SafeDllSearchMode=0' }

$appInit=Reg 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Windows'
if($appInit -and [int]$appInit.LoadAppInit_DLLs -eq 1 -and $appInit.AppInit_DLLs){
  foreach($dll in ([string]$appInit.AppInit_DLLs -split '[,;\s]+' | Where-Object { $_ })){
    if(-not (IsSys $dll)){ Emit 2 'AppInit_DLL carregada fora de Windows' $dll }
  }
}

foreach($root in @('HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\SilentProcessExit','HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows NT\CurrentVersion\SilentProcessExit')){
  foreach($key in (Get-ChildItem $root -ErrorAction SilentlyContinue | Select-Object -First 100)){
    $v=Reg $key.PSPath
    $monitor=[string]$v.MonitorProcess
    if($monitor -and -not (IsSys $monitor)){ Emit 2 'SilentProcessExit monitor fora de Windows' "$($key.PSChildName) -> $monitor" }
  }
}

$lsa=Reg 'HKLM:\SYSTEM\CurrentControlSet\Control\Lsa'
if($lsa -and $null -ne $lsa.RunAsPPL -and [int]$lsa.RunAsPPL -eq 0){ Emit 1 'LSA protection explicitamente desabilitada' 'RunAsPPL=0' }
if($lsa -and $null -ne $lsa.LsaCfgFlags -and [int]$lsa.LsaCfgFlags -eq 0){ Emit 1 'Credential Guard explicitamente desabilitado' 'LsaCfgFlags=0' }

try{
  $mp=Get-MpPreference -ErrorAction Stop
  if($mp.DisableRealtimeMonitoring){ Emit 1 'Windows Defender protecao em tempo real desabilitada' 'DisableRealtimeMonitoring=True' }
  foreach($ex in @($mp.ExclusionPath | Select-Object -First 20)){
    if($ex -match '(?i)(\\temp\\|\\users\\public\\|\\appdata\\|^[a-z]:\\$)'){ Emit 1 'Exclusao ampla ou gravavel no Defender' $ex }
  }
}catch{}

try{
  foreach($profile in (Get-NetFirewallProfile -ErrorAction Stop | Where-Object { -not $_.Enabled })){
    Emit 1 'Perfil de Firewall do Windows desabilitado' ([string]$profile.Name)
  }
}catch{}

$smartscreen=Reg 'HKLM:\SOFTWARE\Policies\Microsoft\Windows\System'
if($smartscreen -and $smartscreen.EnableSmartScreen -eq 'Off'){ Emit 1 'SmartScreen desabilitado por politica' 'EnableSmartScreen=Off' }

$cmdAutorun=Reg 'HKCU:\Software\Microsoft\Command Processor'
if($cmdAutorun -and $cmdAutorun.AutoRun -and (Has $cmdAutorun.AutoRun '(?i)(\\temp\\|\\users\\public\\|powershell|mshta|rundll32|regsvr32|downloadstring|frombase64string|cheat|bypass|inject)')){
  Emit 1 'CMD AutoRun com comando suspeito' ([string]$cmdAutorun.AutoRun)
}
$profilePaths=@(
  (Join-Path $env:USERPROFILE 'Documents\WindowsPowerShell\profile.ps1'),
  (Join-Path $env:USERPROFILE 'Documents\WindowsPowerShell\Microsoft.PowerShell_profile.ps1'),
  (Join-Path $env:USERPROFILE 'Documents\PowerShell\profile.ps1'),
  (Join-Path $env:USERPROFILE 'Documents\PowerShell\Microsoft.PowerShell_profile.ps1'),
  (Join-Path $env:WINDIR 'System32\WindowsPowerShell\v1.0\profile.ps1')
)
foreach($profilePath in $profilePaths){
  if(-not (Test-Path $profilePath)){ continue }
  $body=Get-Content $profilePath -Raw -ErrorAction SilentlyContinue
  if(-not $body){ continue }
  $hits=@()
  foreach($pattern in @('(?i)FromBase64String','(?i)DownloadString|Invoke-WebRequest','(?i)Start-Process[^\r\n]{0,100}(-WindowStyle\s+Hidden|\.WindowStyle\s*=\s*Hidden)','(?i)Add-MpPreference[^\r\n]{0,180}Exclusion','(?i)(cheat|bypass|inject|spoof)')){
    if($body -match $pattern){ $hits+=$Matches[0] }
  }
  if($hits.Count -ge 2){ Emit 1 'PowerShell profile com padroes de bypass/startup' "$profilePath | $($hits -join ', ')" }
}

# Servicos de evidencias parados/desabilitados: apenas status, sem ban.
foreach($name in @('SysMain','bam','DusmSvc','PcaSvc','DPS','DiagTrack','VSS','VGK','Dnscache','WSearch')){
  $svc=Get-CimInstance Win32_Service -Filter ("Name='"+$name+"'") -ErrorAction SilentlyContinue | Select-Object -First 1
  if($svc -and ($svc.StartMode -eq 'Disabled' -or ($svc.StartMode -eq 'Auto' -and $svc.State -ne 'Running'))){
    Emit 1 'Servico de evidencias parado ou desabilitado' "$name State=$($svc.State) StartMode=$($svc.StartMode)"
  }
}

# Winlogon, BootExecute and KnownDLLs: flag direct, nonstandard registrations.
$winlogon=Reg 'HKLM:\SOFTWARE\Microsoft\Windows NT\CurrentVersion\Winlogon'
if($winlogon){
  $shell=([string]$winlogon.Shell).Trim()
  if($shell -and $shell -notmatch '(?i)^explorer\.exe$'){ Emit 1 'Winlogon Shell alterado' $shell }
  $userinit=([string]$winlogon.Userinit).Trim()
  if($userinit -and $userinit -notmatch '(?i)^%windir%\\system32\\userinit\.exe,?$' -and $userinit -notmatch '(?i)^C:\\Windows\\system32\\userinit\.exe,?$'){ Emit 1 'Winlogon Userinit alterado' $userinit }
}
$boot=Reg 'HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager'
foreach($entry in @($boot.BootExecute)){
  if($entry -and $entry -notmatch '(?i)^autocheck autochk \*$'){ Emit 1 'BootExecute com comando extra' $entry }
}
$known=Reg 'HKLM:\SYSTEM\CurrentControlSet\Control\Session Manager\KnownDLLs'
if($known){
  foreach($prop in $known.PSObject.Properties){
    if($prop.Name -match '^PS' -or $prop.Name -in @('DllDirectory','DllLockDownDirectory')){ continue }
    $value=[string]$prop.Value
    if($value -match '[\\/]' -and -not (IsSys $value)){ Emit 1 'KnownDLL com destino fora de Windows' "$($prop.Name) -> $value" }
  }
}

# lsass.exe image identity check; path/signature anomalies are review warnings.
foreach($p in $procs | Where-Object { $_.Name -ieq 'lsass.exe' }){
  $expected=Join-Path $env:WINDIR 'System32\lsass.exe'
  if($p.ExecutablePath -and ([IO.Path]::GetFullPath([string]$p.ExecutablePath) -ine [IO.Path]::GetFullPath($expected))){
    Emit 2 'LSASS em caminho inesperado' ([string]$p.ExecutablePath)
  }
}

# Known external DMA/fuser product strings; generic PCI/HDMI devices are not flagged.
foreach($dev in (Get-CimInstance Win32_PnPEntity -ErrorAction SilentlyContinue | Select-Object -First 2500)){
  $deviceName=[string]$dev.Name
  if($deviceName -match '(?i)(PCILeech|LeechCore|Squirrel\s*DMA|HDMI\s*Fuser|PCI\s*Fuser|Interception\s*DMA)'){
    Emit 1 'Dispositivo DMA/fuser conhecido para revisao' "$deviceName ($($dev.PNPDeviceID))"
  }
}

# COM hijack: per-user override of a machine CLSID to an unsigned drop-path DLL/EXE.
function Resolve-ServerPath($value){
  $v=[Environment]::ExpandEnvironmentVariables(([string]$value).Trim())
  if($v -match '^\s*"([^"]+\.(?:dll|exe))"'){ return $Matches[1] }
  if($v -match '^\s*([^\s]+\.(?:dll|exe))'){ return $Matches[1] }
  return ''
}
function IsDropPath($path){ return ([string]$path -match '(?i)(\\temp\\|\\downloads\\|\\users\\public\\|\\appdata\\local\\temp\\)') }
$userClsid='HKCU:\Software\Classes\CLSID'
foreach($clsid in (Get-ChildItem $userClsid -ErrorAction SilentlyContinue | Select-Object -First 800)){
  $machineKey='HKLM:\Software\Classes\CLSID\'+$clsid.PSChildName
  if(-not (Test-Path $machineKey)){ continue }
  foreach($serverKind in @('InprocServer32','LocalServer32')){
    $serverKey=Join-Path $clsid.PSPath $serverKind
    if(-not (Test-Path $serverKey)){ continue }
    $raw=''
    try{ $raw=[string](Get-Item -LiteralPath $serverKey).GetValue('') }catch{}
    $server=Resolve-ServerPath $raw
    if(-not $server -or -not (IsDropPath $server)){ continue }
    $sig='Missing'
    if(Test-Path $server){ try{ $sig=[string](Get-AuthenticodeSignature -LiteralPath $server).Status }catch{} }
    if($sig -ne 'Valid'){
      Emit 1 'COM override em pasta de drop sem assinatura valida' "$($clsid.PSChildName) $serverKind -> $server ($sig)"
    }
  }
}

# SIP and Trust Provider registrations: flag only DLLs in writable drop folders
# that are missing or not Authenticode-valid.
$sipBase='HKLM:\SOFTWARE\Microsoft\Cryptography\OID\EncodingType 0'
foreach($functionName in @('CryptSIPDllGetSignedDataMsg','CryptSIPDllPutSignedDataMsg','CryptSIPDllCreateIndirectData','CryptSIPDllVerifyIndirectData','CryptSIPDllRemoveSignedDataMsg','CryptSIPDllIsMyFileType2')){
  $functionKey=Join-Path $sipBase $functionName
  foreach($oid in (Get-ChildItem $functionKey -ErrorAction SilentlyContinue | Select-Object -First 100)){
    $v=Reg $oid.PSPath
    $dll=Resolve-ServerPath $v.Dll
    if(-not $dll -or -not (IsDropPath $dll)){ continue }
    $sig='Missing'
    if(Test-Path $dll){ try{ $sig=[string](Get-AuthenticodeSignature -LiteralPath $dll).Status }catch{} }
    if($sig -ne 'Valid'){ Emit 1 'SIP provider DLL em pasta de drop' "$functionName $($oid.PSChildName) -> $dll ($sig)" }
  }
}
foreach($trustRoot in @('HKLM:\SOFTWARE\Microsoft\Cryptography\Providers\Trust','HKLM:\SOFTWARE\WOW6432Node\Microsoft\Cryptography\Providers\Trust')){
  foreach($provider in (Get-ChildItem $trustRoot -ErrorAction SilentlyContinue | Select-Object -First 100)){
    $v=Reg $provider.PSPath
    $dll=Resolve-ServerPath $v.Dll
    if(-not $dll -or -not (IsDropPath $dll)){ continue }
    $sig='Missing'
    if(Test-Path $dll){ try{ $sig=[string](Get-AuthenticodeSignature -LiteralPath $dll).Status }catch{} }
    if($sig -ne 'Valid'){ Emit 1 'Trust Provider DLL em pasta de drop' "$($provider.PSChildName) -> $dll ($sig)" }
  }
}

# Compare firmware identity values exposed through WMI and the hardware registry.
$biosReg=Reg 'HKLM:\HARDWARE\DESCRIPTION\System\BIOS'
function NormId($value){ return ([string]$value -replace '[^A-Za-z0-9]','').ToUpperInvariant() }
try{
  $bios=Get-CimInstance Win32_BIOS -ErrorAction Stop | Select-Object -First 1
  $board=Get-CimInstance Win32_BaseBoard -ErrorAction SilentlyContinue | Select-Object -First 1
  foreach($pair in @(@('SystemSerialNumber',[string]$bios.SerialNumber),@('BaseBoardSerialNumber',[string]$board.SerialNumber))){
    $regValue=NormId $biosReg.($pair[0]); $wmiValue=NormId $pair[1]
    if($regValue -and $wmiValue -and $regValue -notmatch '^(0+|F+|NULL|NONE|DEFAULT|NOTAPPLICABLE|TOBEFILLED)$' -and $wmiValue -notmatch '^(0+|F+|NULL|NONE|DEFAULT|NOTAPPLICABLE|TOBEFILLED)$' -and $regValue -ne $wmiValue){
      Emit 1 'HWID serial mismatch entre WMI e BIOS registry' "$($pair[0]) WMI=$wmiValue BIOS-registry=$regValue"
    }
  }
  $product=Get-CimInstance Win32_ComputerSystemProduct -ErrorAction SilentlyContinue | Select-Object -First 1
  $regUuid=NormId $biosReg.SystemUUID; $wmiUuid=NormId $product.UUID
  if($regUuid -and $wmiUuid -and $regUuid -notmatch '^(0+|F+|NULL|NONE|DEFAULT)$' -and $wmiUuid -notmatch '^(0+|F+|NULL|NONE|DEFAULT)$' -and $regUuid -ne $wmiUuid){
    Emit 1 'HWID UUID mismatch entre WMI e BIOS registry' "WMI=$wmiUuid BIOS-registry=$regUuid"
  }
}catch{}
`;

var atGroups = {};
try {
  var atLines = performPS(atScript);
  for (var ai = 0; ai < atLines.length; ai++) {
    var ap = String(atLines[ai]).split('|');
    if (ap.length < 3) continue;
    var asev = parseInt(ap[0], 10); if (isNaN(asev)) asev = 1;
    var akind = ap[1];
    var adet = ap.slice(2).join('|');
    if (!atGroups[akind]) atGroups[akind] = { sev: asev, items: [] };
    if (atGroups[akind].items.length < 30) atGroups[akind].items.push(adet);
  }
} catch (e) {
}

function atEmit(kind, group) {
  var items = group.items;
  if (!items.length) return;
  var buf = [];
  var len = 0;
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    if (buf.length && len + it.length + 3 > 400) {
      result(kind + ' (' + items.length + ') - ' + buf.join(' | '), group.sev);
      buf = []; len = 0;
    }
    buf.push(it); len += it.length + 3;
  }
  if (buf.length) result(kind + ' (' + items.length + ') - ' + buf.join(' | '), group.sev);
}
for (var ak in atGroups) atEmit(ak, atGroups[ak]);

// Camada nativa: threads nao ancoradas, regioes RWX private, DLLs nao confiaveis.
var atRx = /cheat|bypass|spoof|inject|hack|crack|menu|purge|scar|kraken|zerium|noiseware|wyx|pulse|squid|tavarez|taliba|loader|fivem|gta|mapper|mimikatz|dxwebsetup/i;
function atSome(list, fn, limit) {
  var n = Math.min(list.length, limit || 20);
  for (var i = 0; i < n; i++) if (fn(list[i])) return true;
  return false;
}

try {
  var atProcs = processes();
  var atChecked = 0;
  for (var pi = 0; pi < atProcs.length && atChecked < 20; pi++) {
    var p = atProcs[pi];
    var ppath = p.path || '';
    var pname = p.name || '';
    if (!atRx.test(pname) && !atRx.test(ppath)) continue;
    if (systemPath(ppath)) continue;
    atChecked++;
    var pid = p.pid;

    try {
      var ths = threads(pid);
      var unb = [];
      for (var ti = 0; ti < ths.length && unb.length < 6; ti++) {
        if (ths[ti].in_module === false) unb.push('tid=' + ths[ti].thread_id + ' @' + ths[ti].start_address + (ths[ti].module ? ' ' + ths[ti].module : ''));
      }
      if (unb.length) result('Unbacked threads / call stack suspeito - ' + pname + ' | ' + unb.join(', '), severe);
    } catch (e) {}

    try {
      var regs = memoryRegions(pid);
      var rwx = [];
      for (var ri = 0; ri < regs.length && rwx.length < 6; ri++) {
        var rg = regs[ri];
        if (rg.executable && rg.writable && rg.private && /private/i.test(rg.type || '')) rwx.push('base=' + rg.base + ' size=' + rg.size + ' prot=' + rg.protect);
      }
      if (rwx.length) result('Manual map / PE injetado em MEM_PRIVATE - ' + pname + ' | ' + rwx.join(', '), severe);
    } catch (e) {}

    try {
      var mods = modules(pid);
      var rogue = [];
      var asi = [];
      for (var mi = 0; mi < mods.length; mi++) {
        var md = mods[mi];
        if (!md.path || systemPath(md.path)) continue;
        if (!md.trusted && !md.signed && rogue.length < 6) rogue.push(md.name + ' -> ' + md.path);
        if (/^(version|dinput8|dsound|dxgi|d3d11|d3d9|dbghelp|winmm).dll$/i.test(md.name) && (highRisk(md.path) || /temp|appdata|programdata|users\public/i.test(md.path)) && asi.length < 6) {
          asi.push(md.name + ' -> ' + md.path);
        }
      }
      if (rogue.length) result('DLL nao assinada em processo suspeito - ' + pname + ' | ' + rogue.join(', '), severe);
      if (asi.length) result('ASI loader / DLL dropada em jogo - ' + pname + ' | ' + asi.join(', '), severe);
    } catch (e) {}

    if (atChecked <= 3) {
      try {
        var sy = strings([pid], ['NtProtectVirtualMemory', 'ZwProtectVirtualMemory', 'NtCreateThreadEx', 'NtMapViewOfSection', 'syscall'], false);
        if (sy.length) result('Syscall stub / NtProtectVirtualMemory em processo suspeito - ' + pname + ' | ' + sy.slice(0, 5).join(', '), severe);
      } catch (e) {}
    }
  }
} catch (e) {}

try {
  var atDrivers = drivers();
  var badDrv = [];
  for (var di = 0; di < atDrivers.length && badDrv.length < 8; di++) {
    var d = atDrivers[di];
    if (d.trusted && d.signed) continue;
    if (!d.path || systemPath(d.path)) continue;
    badDrv.push(d.name + ' -> ' + d.path + ' (' + (d.signer || 'Unsigned') + ')');
  }
  if (badDrv.length) result('Driver mapper/integridade suspeita (' + badDrv.length + ') - ' + badDrv.join(' | '), severe);
} catch (e) {}

try {
  var atSvcs = services();
  var badSvc = [];
  for (var si = 0; si < atSvcs.length && badSvc.length < 8; si++) {
    var s = atSvcs[si];
    if (s.trusted) continue;
    var sp = (s.image_path || '') + ' ' + (s.service_dll || '');
    if (atRx.test(sp)) badSvc.push(s.name + ' -> ' + sp);
  }
  if (badSvc.length) result('Servico de cheat/bypass (' + badSvc.length + ') - ' + badSvc.join(' | '), severe);
} catch (e) {}

try {
  var hist = [];
  var ac = amcache();
  for (var ci = 0; ci < Math.min(ac.length, 4000) && hist.length < 8; ci++) {
    if (!ac[ci].trusted && atRx.test(ac[ci].path || '')) hist.push('exec: ' + ac[ci].path);
  }
  var jn = journal();
  for (var ji = 0; ji < Math.min(jn.length, 4000) && hist.length < 8; ji++) {
    if (!jn[ji].trusted && atRx.test(jn[ji].path || '')) hist.push('usn: ' + jn[ji].path + ' (' + (jn[ji].reason || '') + ')');
  }
  if (hist.length) result('Historico forense de cheat (' + hist.length + ') - ' + hist.join(' | '), severe);
} catch (e) {}
