// Searches only locally retained command-audit records for cheat/evidence-tampering
// patterns, and correlates AnyDesk start/stop timestamps when Sysmon has them.
var auditScript = String.raw`
$ErrorActionPreference='SilentlyContinue'
function Emit($kind,$detail){
  $d=[string]$detail -replace '[\r\n\t]+',' '
  if($d.Length -gt 220){$d=$d.Substring(0,220)}
  "1|$kind|$d"
}

# CMD has no persistent history by default. Search only audit logs Windows retained.
$cmdRx='(?i)(sc(?:\.exe)?\s+(?:stop|config)\s+(?:SysMain|bam|DusmSvc|PcaSvc|DPS|DiagTrack|VSS|VGK)|wevtutil(?:\.exe)?\s+(?:cl|clear-log)|Clear-EventLog|fsutil(?:\.exe)?\s+usn\s+deletejournal|vssadmin(?:\.exe)?\s+delete|Remove-Item[^\r\n]{0,160}(?:ConsoleHost_history|\.evtx)|(?:Add|Set)-MpPreference[^\r\n]{0,220}(?:Exclusion|DisableRealtime)|(?:curl|certutil|bitsadmin|Invoke-WebRequest)[^\r\n]{0,220}https?://|reg(?:\.exe)?\s+(?:add|delete)[^\r\n]{0,220}\\Services\\)'
$logs=@(@('Microsoft-Windows-Sysmon/Operational',1),@('Security',4688))
foreach($spec in $logs){
  $log=[string]$spec[0]; $id=[int]$spec[1]
  try{
    foreach($e in (Get-WinEvent -FilterHashtable @{LogName=$log;Id=$id} -MaxEvents 400 -ErrorAction Stop)){
      $m=[string]$e.Message
      if($m -match $cmdRx){ Emit 'Historico de comando suspeito' "$log ID=$id $($e.TimeCreated.ToString('yyyy-MM-dd HH:mm:ss')) $m" }
    }
  }catch{}
}

# Registry and Task Scheduler event history, when those audit channels existed.
$registryRx='(?i)(\\(CurrentVersion\\Run(Once(Ex)?)?|CLSID\\|AppInit_DLLs|SilentProcessExit|KnownDlls|Image File Execution Options|Winlogon|Services\\[^\\]+\\Parameters\\ServiceDll|Cryptography\\OID|Providers\\Trust|AppCompatFlags\\Layers))'
try{
  foreach($e in (Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-Sysmon/Operational';Id=12,13,14} -MaxEvents 700 -ErrorAction Stop)){
    $m=[string]$e.Message
    if($m -notmatch $registryRx){ continue }
    if($e.Id -eq 12 -and $m -notmatch '(?i)delete'){ continue }
    Emit 'Historico de alteracao em chave de persistencia' ("Sysmon ID="+$e.Id+" "+$e.TimeCreated.ToString('yyyy-MM-dd HH:mm:ss')+" "+$m)
  }
}catch{}
try{
  foreach($e in (Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-TaskScheduler/Operational';Id=106,140,141} -MaxEvents 500 -ErrorAction Stop)){
    $m=[string]$e.Message
    if($m -match '(?i)(\\temp\\|\\users\\public\\|appdata\\|powershell.{0,80}(-enc|frombase64string|downloadstring)|cmd\.exe.{0,120}(sc\s+stop|wevtutil|fsutil\s+usn)|rundll32|regsvr32|mshta|cheat|bypass|inject|spoof)'){
      Emit 'Historico de tarefa agendada suspeita' ("ID="+$e.Id+" "+$e.TimeCreated.ToString('yyyy-MM-dd HH:mm:ss')+" "+$m)
    }
  }
}catch{}
try{
  foreach($spec in @(@('Security',4616),@('System',1))){
    foreach($e in (Get-WinEvent -FilterHashtable @{LogName=$spec[0];Id=$spec[1]} -MaxEvents 150 -ErrorAction Stop)){
      $m=[string]$e.Message
      if($spec[0] -eq 'System' -and $e.ProviderName -notmatch '(?i)Kernel-General'){ continue }
      Emit 'Historico de alteracao do relogio do sistema' ("$($spec[0]) ID=$($e.Id) "+$e.TimeCreated.ToString('yyyy-MM-dd HH:mm:ss')+" "+$m)
    }
  }
}catch{}

# Sysmon Event 1/5 shares ProcessGuid, allowing start/end matching for AnyDesk.
try{
  $records=@(Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-Sysmon/Operational';Id=1,5} -MaxEvents 1600 -ErrorAction Stop | Sort-Object TimeCreated)
  $starts=@{}
  $reported=0
  foreach($e in $records){
    $data=@{}
    try{ foreach($item in ([xml]$e.ToXml()).Event.EventData.Data){ $data[[string]$item.Name]=[string]$item.'#text' } }catch{ continue }
    if([string]$data.Image -notmatch '(?i)(^|\\)AnyDesk\.exe$'){ continue }
    $guid=[string]$data.ProcessGuid
    if($e.Id -eq 1){
      $starts[$guid]=$e.TimeCreated
    } elseif($e.Id -eq 5 -and $guid -and $starts.ContainsKey($guid)){
      $begin=$starts[$guid]
      $duration=[math]::Max(0,[int]($e.TimeCreated-$begin).TotalSeconds)
      Emit 'AnyDesk horario de abertura e fechamento' ("abriu="+$begin.ToString('yyyy-MM-dd HH:mm:ss')+" fechou="+$e.TimeCreated.ToString('yyyy-MM-dd HH:mm:ss')+" duracao_seg="+$duration)
      $starts.Remove($guid)
      $reported++
      if($reported -ge 10){ break }
    }
  }
  foreach($guid in $starts.Keys){
    if($reported -ge 10){ break }
    $begin=$starts[$guid]
    if($begin -gt (Get-Date).AddDays(-30)){
      Emit 'AnyDesk inicio registrado sem evento de fechamento' ("abriu="+$begin.ToString('yyyy-MM-dd HH:mm:ss')+" ProcessGuid="+$guid)
      $reported++
    }
  }
}catch{}
`;

try {
  var auditLines = performPS(auditScript);
  var auditCount = 0;
  for (var i = 0; i < auditLines.length && auditCount < 40; i++) {
    var fields = String(auditLines[i]).split('|');
    if (fields.length < 3) continue;
    var severity = parseInt(fields[0], 10);
    if (isNaN(severity)) severity = warning;
    result(fields[1] + ' - ' + fields.slice(2).join('|'), severity);
    auditCount++;
  }
} catch (e) {}
