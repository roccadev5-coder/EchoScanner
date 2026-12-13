// uuid: ac457200-7236-460b-b4dd-b16c1888ea5c
// name: resonance

// Contas Discord (desktop + web), contas Google, servidores visitados e
// sites de cheat/bypass. Servidores de cheat descobertos ficam salvos em
// %LOCALAPPDATA%\EchoScanner\known-discord-guilds.txt para continuarem
// sendo detectados mesmo depois de sair do servidor ou limpar o cache.

const discordAccounts = [];
const googleAccounts = [];
const names = {};
const visited = [];
const webGuilds = [];
const webSites = [];
const persisted = {};

function addDiscord(label, id, name, email) {
  if (!id && !name) return;
  let text = (name || id) + (id && name ? " (" + id + ")" : "");
  if (email) text += " [" + email + "]";
  const line = label + ": " + text;
  if (discordAccounts.indexOf(line) < 0) discordAccounts.push(line);
}

function addGoogle(label, email, name, gaia) {
  if (!email) return;
  const line = label + ": " + email + (name ? " (" + name + ")" : "") + (gaia ? " [id " + gaia + "]" : "");
  if (googleAccounts.indexOf(line) < 0) googleAccounts.push(line);
}

try {
  const lines = performPS("$ErrorActionPreference = 'SilentlyContinue'\n$apps = @('discord','discordcanary','discordptb')\n$share = [IO.FileShare]::ReadWrite -bor [IO.FileShare]::Delete\n$names = @{}\n$selected = @{}\n$web = @{}\n$accounts = @{}\n$sites = @{}\n$learnedFile = Join-Path $env:LOCALAPPDATA 'EchoScanner\\known-cheat-hosts.txt'\n$guildFile = Join-Path $env:LOCALAPPDATA 'EchoScanner\\known-discord-guilds.txt'\n$learned = @{}\n$persisted = @{}\nif (Test-Path $learnedFile) {\n  foreach ($line in (Get-Content $learnedFile -ErrorAction SilentlyContinue)) {\n    $h = ([string]$line).Trim().ToLowerInvariant()\n    if ($h -and $h -notlike '#*') { $learned[$h] = $true }\n  }\n}\nif (Test-Path $guildFile) {\n  foreach ($line in (Get-Content $guildFile -ErrorAction SilentlyContinue)) {\n    $parts = ([string]$line).Split('|', 2)\n    if ($parts.Count -eq 2 -and $parts[0] -match '^\\d{18,22}$' -and ($parts[1] -or $parts[0].Length -ge 19)) { $persisted[$parts[0]] = $parts[1] }\n  }\n}\n\nfunction Read-Bytes($p) {\n  try {\n    $fs = [IO.File]::Open($p, [IO.FileMode]::Open, [IO.FileAccess]::Read, $share)\n    $ms = New-Object IO.MemoryStream\n    $fs.CopyTo($ms)\n    $bytes = $ms.ToArray()\n    $ms.Dispose(); $fs.Dispose()\n    return ,$bytes\n  } catch { return ,([byte[]]@()) }\n}\n\nfunction Add-Account($label, $id, $name, $email) {\n  if (-not $name -and -not $id) { return }\n  $key = if ($id) { \"$label|$id\" } else { \"$label|$($name.ToLowerInvariant())\" }\n  if (-not $accounts.ContainsKey($key)) {\n    $accounts[$key] = @{ label=$label; id=$id; name=$name; email=$email }\n  } elseif ($email -and -not $accounts[$key].email) {\n    $accounts[$key].email = $email\n  }\n}\n\n# MultiAccountStore:YELLOW leveldb corrompidos (bytes de controle entre os campos).\nfunction Add-MultiAccounts($bytes, $label, $emailByUser) {\n  $t = [Text.Encoding]::GetEncoding(28591).GetString($bytes)\n  foreach ($m in [regex]::Matches($t, 'MultiAccountStore')) {\n    $a = [Math]::Max(0, $m.Index - 20)\n    $len = [Math]::Min(2200, $t.Length - $a)\n    $w = ($t.Substring($a, $len) -replace '[^\\x20-\\x7e]', '')\n    $um = [regex]::Match($w, '\"users\"\\s*:\\s*\\[([\\s\\S]{0,1800})')\n    if (-not $um.Success) { continue }\n    $u = $um.Groups[1].Value\n    $close = $u.IndexOf(']')\n    if ($close -ge 0) { $u = $u.Substring(0, [Math]::Min($u.Length, $close + 6)) }\n\n    foreach ($n in [regex]::Matches($u, '\"username\"\\s*:\\s*\"([^\"\\\\]{2,60})\"')) {\n      $name = $n.Groups[1].Value\n      $objStart = $u.LastIndexOf('{\"', $n.Index)\n      if ($objStart -lt 0) { $objStart = [Math]::Max(0, $n.Index - 250) }\n      $pre = $u.Substring($objStart, [Math]::Max(0, $n.Index - $objStart))\n      $im = [regex]::Match($pre, '\"id\"\\s*:\\s*\"(\\d{17,20})\"')\n      $id = if ($im.Success) { $im.Groups[1].Value } else { '' }\n      $email = ''\n      if ($id -and $emailByUser.ContainsKey($id)) { $email = $emailByUser[$id] }\n      Add-Account $label $id $name $email\n    }\n\n    # Segundo usuario com campos corrompidos: \"usuario\",\" ],\"canUse...\n    foreach ($n in [regex]::Matches($u, '\"(\\$?[A-Za-z0-9_]{2,32})\"\\s*,\\s*\"\\s*\\]')) {\n      $name = $n.Groups[1].Value.TrimStart('$')\n      if ($name -match '^\\d+$' -or $name -match '^[a-f0-9]{32}$') { continue }\n      Add-Account $label '' $name ''\n    }\n  }\n}\n\nfunction Add-GuildNames($bytes) {\n  if ($bytes.Length -lt 8) { return }\n  $latin = [Text.Encoding]::GetEncoding(28591).GetString($bytes)\n  foreach ($pat in @(\"$([char]0x1f)$([char]0x8b)$([char]0x08)\", \"$([char]0x78)$([char]0x9c)\", \"$([char]0x78)$([char]0xda)\")) {\n    foreach ($m in [regex]::Matches($latin, [regex]::Escape($pat))) {\n      $i = $m.Index\n      $skip = 0\n      if ($pat.Length -eq 2) { $skip = 2 }\n      if ($i + $skip -ge $bytes.Length) { continue }\n      try {\n        $ms = New-Object IO.MemoryStream($bytes, ($i + $skip), ($bytes.Length - $i - $skip))\n        if ($pat.Length -eq 2) { $ds = New-Object IO.Compression.DeflateStream($ms, [IO.Compression.CompressionMode]::Decompress) }\n        else { $ds = New-Object IO.Compression.GZipStream($ms, [IO.Compression.CompressionMode]::Decompress) }\n        $sr = New-Object IO.StreamReader($ds, [Text.Encoding]::UTF8)\n        $s = $sr.ReadToEnd()\n        $sr.Dispose(); $ds.Dispose(); $ms.Dispose()\n        if ($s.Length -gt 2000000) { continue }\n        foreach ($g in [regex]::Matches($s, '\"guild\"\\s*:\\s*\\{[^{}]{0,600}?\"id\"\\s*:\\s*\"(\\d{15,22})\"[^{}]{0,600}?\"name\"\\s*:\\s*\"([^\"\\\\]{2,80})\"')) {\n          if (-not $names.ContainsKey($g.Groups[1].Value)) { $names[$g.Groups[1].Value] = $g.Groups[2].Value }\n        }\n        foreach ($g in [regex]::Matches($s, '\"guild_id\"\\s*:\\s*\"(\\d{15,22})\"[^{}]{0,600}?\"name\"\\s*:\\s*\"([^\"\\\\]{2,80})\"')) {\n          if (-not $names.ContainsKey($g.Groups[1].Value)) { $names[$g.Groups[1].Value] = $g.Groups[2].Value }\n        }\n        foreach ($g in [regex]::Matches($s, '\\{\"id\"\\s*:\\s*\"(\\d{15,22})\"\\s*,\\s*\"name\"\\s*:\\s*\"([^\"\\\\]{2,80})\"\\s*,\\s*\"icon\"\\s*:')) {\n          if (-not $names.ContainsKey($g.Groups[1].Value)) { $names[$g.Groups[1].Value] = $g.Groups[2].Value }\n        }\n      } catch {}\n    }\n  }\n}\n\n# ---------- DESKTOP ----------\nforeach ($app in $apps) {\n  $appLabel = if ($app -eq 'discord') { 'Discord' } elseif ($app -eq 'discordcanary') { 'Discord Canary' } else { 'Discord PTB' }\n  $root = Join-Path $env:APPDATA $app\n\n  # scope_v3.json traz a conta atual com e-mail.\n  $emails = @{}\n  $scope = Join-Path $root 'sentry\\scope_v3.json'\n  if (Test-Path $scope) {\n    try {\n      $j = Get-Content $scope -Raw | ConvertFrom-Json\n      $u = $j.scope.user\n      if ($u -and $u.id) {\n        Add-Account $appLabel $u.id $u.username $u.email\n        if ($u.email) { $emails[$u.id] = $u.email }\n      }\n    } catch {}\n  }\n\n  $dir = Join-Path $root 'Cache\\Cache_Data'\n  if (Test-Path $dir) {\n    foreach ($f in (Get-ChildItem $dir -File -Filter 'data_*' -ErrorAction SilentlyContinue)) { Add-GuildNames (Read-Bytes $f.FullName) }\n  }\n\n  $ld = Join-Path $root 'Local Storage\\leveldb'\n  if (Test-Path $ld) {\n    foreach ($f in (Get-ChildItem $ld -File -ErrorAction SilentlyContinue)) {\n      if ($f.Extension -notin @('.log','.ldb')) { continue }\n      $bytes = Read-Bytes $f.FullName\n      if ($bytes.Length -lt 8) { continue }\n      Add-MultiAccounts $bytes $appLabel $emails\n      $t = [Text.Encoding]::GetEncoding(28591).GetString($bytes)\n      # .ldb corrompido: so aceita ids completos de 19 digitos; .log: 17+.\n      $minId = if ($f.Extension -eq '.log') { 17 } else { 19 }\n      $idRx = '\\d{' + $minId + ',20}'\n      # Lens tolerante a bytes corrompidos dentro do objeto GuildStore.\n      foreach ($m in [regex]::Matches($t, '\"selectedGuildTimestampMillis\"[\\s\\S]{0,20}?([\\s\\S]{0,5000}?)\\}')) {\n        foreach ($id in [regex]::Matches($m.Groups[1].Value, $idRx)) { $selected[$id.Value] = $true }\n      }\n      foreach ($m in [regex]::Matches($t, 'GuildStore[\\s\\S]{0,200}?TimestampMillis[\\s\\S]{0,5000}?\\}')) {\n        foreach ($id in [regex]::Matches($m.Value, $idRx)) { $selected[$id.Value] = $true }\n      }\n      foreach ($m in [regex]::Matches($t, '\"selectedGuildId\"[\\s\\S]{0,12}?(' + $idRx + ')')) { $selected[$m.Groups[1].Value] = $true }\n      foreach ($m in [regex]::Matches($t, '\"lastSelectedGuildId\"[\\s\\S]{0,12}?(' + $idRx + ')')) { $selected[$m.Groups[1].Value] = $true }\n    }\n  }\n}\n\n# ---------- NAVEGADORES ----------\n$browsers = @(\n  @('Chrome', \"$env:LOCALAPPDATA\\Google\\Chrome\\User Data\"),\n  @('Edge',   \"$env:LOCALAPPDATA\\Microsoft\\Edge\\User Data\"),\n  @('Brave',  \"$env:LOCALAPPDATA\\BraveSoftware\\Brave-Browser\\User Data\")\n)\n$safeHosts = @('google.com','google.com.br','googleusercontent.com','gstatic.com','youtube.com','youtu.be','spotify.com','amazonaws.com','discord.com','discordapp.com','microsoft.com','windows.com','github.com','firebaseapp.com','deepseek.com','bing.com','apple.com','mozilla.com','instagram.com','facebook.com','twitter.com','x.com','twitch.tv','netflix.com','paypal.com','live.com','msn.com','whatsapp.com','telegram.org','zoom.us','adobe.com','steam.com','steamcommunity.com','cfx.re','fivem.net','jogargta.com','magnific.com','mixamo.com','sketchfab.com','cloudflare.com','akamai.net','pinterest.com','epidemicsound.com','iobit.com','brave.com','localhost','aka.ms','gifmake.com','klipy.com','adobelogin.com')\n$cheatRx = '(?i)(cheat|bypass|spoof|inject|crack|slotted|exclusive|customers|custumers|leak|hack|purge|winter|scar|kraken|zerium|noiseware|hex\\.lat|wyx|cold|oathiq|smooth|private|menu|vip|trainer|software|engine|mix|centralcart|lojacentral|clientes|vendas|licen|keys|painel|checkout|dxwebsetup|deepsolutions|xerlock|tavarez|taliba|squid|pulse|mixcodes|loader)'\n\nforeach ($b in $browsers) {\n  $label = $b[0]; $base = $b[1]\n  if (-not (Test-Path $base)) { continue }\n  foreach ($prof in (Get-ChildItem $base -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -match '^(Default|Profile \\d+|Guest Profile)$' })) {\n    # Contas Google logadas (Preferences do perfil).\n    foreach ($prefName in @('Preferences','Secure Preferences')) {\n      $pp = Join-Path $prof.FullName $prefName\n      if (-not (Test-Path $pp)) { continue }\n      $pt = Get-Content $pp -Raw -ErrorAction SilentlyContinue\n      if (-not $pt) { continue }\n      foreach ($m in [regex]::Matches($pt, '\"email\"\\s*:\\s*\"([A-Za-z0-9._%+\\-]+@[A-Za-z0-9.\\-]+\\.[A-Za-z]{2,})\"[\\s\\S]{0,300}?\"gaia\"\\s*:\\s*\"(\\d+)\"')) {\n        $mail = $m.Groups[1].Value\n        $nm = [regex]::Match($m.Value, '\"full_name\"\\s*:\\s*\"([^\"]{1,80})\"')\n        $full = if ($nm.Success) { $nm.Groups[1].Value } else { '' }\n        $accounts[\"GOOGLE|$label|$mail\"] = @{ label=$label; id=$m.Groups[2].Value; name=$full; email=$mail; google=$true }\n      }\n    }\n\n    $cacheDir = Join-Path $prof.FullName 'Cache\\Cache_Data'\n    if (Test-Path $cacheDir) {\n      foreach ($f in (Get-ChildItem $cacheDir -File -Filter 'data_*' -ErrorAction SilentlyContinue)) { Add-GuildNames (Read-Bytes $f.FullName) }\n    }\n\n    $hp = Join-Path $prof.FullName 'History'\n    $historyTexts = @()\n    foreach ($hfile in @($hp, ($hp + '-wal'), ($hp + '-journal'))) {\n      if (-not (Test-Path $hfile)) { continue }\n      $bytes = Read-Bytes $hfile\n      if ($bytes.Length -ge 8) { $historyTexts += [Text.Encoding]::GetEncoding(28591).GetString($bytes) }\n    }\n    foreach ($t in $historyTexts) {\n      foreach ($m in [regex]::Matches($t, '(?:canary|ptb\\.)?discord(?:app)?\\.com/channels/(\\d{15,22})')) {\n        $web[\"$label|$($m.Groups[1].Value)\"] = $true\n      }\n      foreach ($m in [regex]::Matches($t, 'https?://[\\x20-\\x7e]{6,400}')) {\n        $u = $m.Value\n        $j = $u.IndexOf('http', 4)\n        if ($j -gt 0) { $u = $u.Substring(0, $j) }\n        $u = $u.TrimEnd('\"',\"'\",'<','>','\\','|')\n        $hm = [regex]::Match($u, '^https?://([^/\\s\\?]+)', 'IgnoreCase')\n        if (-not $hm.Success) { continue }\n        $hostName = $hm.Groups[1].Value\n        $plain = ($hostName -replace '^www\\.', '').ToLowerInvariant()\n        $skip = $false\n        foreach ($s in $safeHosts) { if ($plain -eq $s -or $plain.EndsWith('.' + $s)) { $skip = $true; break } }\n        if ($skip) { continue }\n        $isKnown = $learned.ContainsKey($plain)\n        $isHostSuggestive = ($plain -match '(?i)(cheat|bypass|hack|crack|spoof|inject|mix|kraken|zerium|noiseware|purge|scar|pulse|squid|tavarez|taliba|loader|menu|key|licen|venda|cliente|painel|workers\\.dev)')\n        if (($u -match $cheatRx) -or $isKnown -or $isHostSuggestive) {\n          $sites[\"$label|$plain|cheat\"] = $true\n          if (-not $isKnown) { $learned[$plain] = $true }\n        }\n      }\n    }\n\n    $ld = Join-Path $prof.FullName 'Local Storage\\leveldb'\n    if (Test-Path $ld) {\n      foreach ($f in (Get-ChildItem $ld -File -ErrorAction SilentlyContinue)) {\n        if ($f.Extension -notin @('.log','.ldb')) { continue }\n        $bytes = Read-Bytes $f.FullName\n        if ($bytes.Length -lt 8) { continue }\n        Add-MultiAccounts $bytes ($label + ' Web') @{}\n      }\n    }\n  }\n}\n\n# ---------- PERSISTENCIA ----------\n# Persiste todos os servidores descobertos, nao apenas os suspeitos.\nforeach ($id in $selected.Keys) {\n  $nm = if ($names.ContainsKey($id)) { $names[$id] } else { '' }\n  $persisted[$id] = $nm\n}\nforeach ($id in $names.Keys) { $persisted[$id] = $names[$id] }\nif ($persisted.Count -gt 0) {\n  try {\n    $ldir = Split-Path $guildFile\n    if (-not (Test-Path $ldir)) { New-Item -ItemType Directory -Path $ldir -Force | Out-Null }\n    @($persisted.Keys | Sort-Object | ForEach-Object { \"$_|$($persisted[$_])\" }) | Set-Content $guildFile -Encoding utf8\n  } catch {}\n}\nif ($learned.Count -gt 0) {\n  try {\n    $ldir = Split-Path $learnedFile\n    if (-not (Test-Path $ldir)) { New-Item -ItemType Directory -Path $ldir -Force | Out-Null }\n    @($learned.Keys | Sort-Object) | Set-Content $learnedFile -Encoding utf8\n  } catch {}\n}\n\nforeach ($k in $accounts.Keys) {\n  $a = $accounts[$k]\n  if ($a.google) { \"O|$($a.label)|$($a.email)|$($a.name)|$($a.id)\" }\n  else { \"A|$($a.label)|$($a.id)|$($a.name)|$($a.email)\" }\n}\nforeach ($k in $names.Keys) { \"G|$k|$($names[$k])\" }\nforeach ($k in $selected.Keys) { \"S|$k\" }\nforeach ($k in $web.Keys) { \"W|$k\" }\nforeach ($k in $persisted.Keys) { \"P|$k|$($persisted[$k])\" }\nforeach ($k in $sites.Keys) { \"U|$k\" }\n") || [];
  for (let raw of lines) {
    const line = String(raw).replace(/\r$/, "");
    if (line.indexOf("A|") === 0) {
      const p = line.split("|");
      if (p.length >= 4) addDiscord(p[1], p[2], p[3], p[4] || "");
    } else if (line.indexOf("O|") === 0) {
      const p = line.split("|");
      if (p.length >= 4) addGoogle(p[1], p[2], p[3], p[4] || "");
    } else if (line.indexOf("G|") === 0) {
      const p = line.split("|");
      if (p.length >= 3) names[p[1]] = p.slice(2).join("|");
    } else if (line.indexOf("S|") === 0) {
      const id = line.substring(2).trim();
      if (id && visited.indexOf(id) < 0) visited.push(id);
    } else if (line.indexOf("W|") === 0) {
      const p = line.split("|");
      if (p.length >= 3 && webGuilds.indexOf(p[2]) < 0 && visited.indexOf(p[2]) < 0) webGuilds.push(p[2]);
    } else if (line.indexOf("P|") === 0) {
      const p = line.split("|");
      if (p.length >= 3) persisted[p[1]] = p.slice(2).join("|");
    } else if (line.indexOf("U|") === 0) {
      const p = line.split("|");
      if (p.length >= 3) {
        const entry = p[1] + ": " + p[2];
        if (webSites.indexOf(entry) < 0) webSites.push(entry);
      }
    }
  }
} catch (e) {
  // Fallback: contas do sentry/scope_v3.json quando o PowerShell falha.
  const apps = [
    { label: "Discord", folder: "discord" },
    { label: "Discord Canary", folder: "discordcanary" },
    { label: "Discord PTB", folder: "discordptb" }
  ];
  for (const app of apps) {
    const path = currentUserFolder + "\\AppData\\Roaming\\" + app.folder + "\\sentry\\scope_v3.json";
    if (fileSize(path) <= 0) continue;
    try {
      const data = JSON.parse(readFile(path));
      const user = data && data.scope && data.scope.user;
      if (user && user.id) addDiscord(app.label, user.id, user.username, user.email);
    } catch (e2) {}
  }
}

const cheatRx = /cheat|bypass|hack|spoof|inject|crack|slotted|exclusive|customers|custumers|1:1|project|software|engines|purge|winter|asia|zerium|kraken|noiseware|scar|smooth|dry|oathiq|vegas|remote|mix|menu|leak|vip|secret|squid|pulse|scanner|ticket|clin|buy|off/i;

function report(label, list, severity) {
  if (!list.length) return;
  const sorted = list.slice().sort(function(a, b) { return a.localeCompare(b, "pt-BR"); });
  const pages = [];
  let page = [];
  for (const item of sorted) {
    const candidate = page.concat([item]).join(" | ");
    if (page.length && candidate.length > 400) { pages.push(page); page = [item]; }
    else { page.push(item); }
  }
  if (page.length) pages.push(page);
  for (let i = 0; i < pages.length; i++) {
    const suffix = pages.length > 1 ? " (" + (i + 1) + "/" + pages.length + ")" : "";
    result(label + " (" + list.length + ")" + suffix + " - " + pages[i].join(" | "), severity);
  }
}

report("Contas Discord detectadas", discordAccounts, warning);
report("Contas Google detectadas", googleAccounts, warning);

const visitedNames = [];
for (const id of visited) {
  const n = names[id] || persisted[id];
  if (n && visitedNames.indexOf(n) < 0) visitedNames.push(n);
}
report("Servidores Discord acessados", visitedNames, visitedNames.some(n => cheatRx.test(n)) ? severe : warning);

const webNames = [];
for (const id of webGuilds) {
  const n = names[id] || persisted[id] || id;
  if (webNames.indexOf(n) < 0) webNames.push(n);
}
report("Servidores Discord Web acessados", webNames, webNames.some(n => cheatRx.test(n)) ? severe : warning);

const historical = [];
for (const id in persisted) {
  if (visited.indexOf(id) >= 0 || webGuilds.indexOf(id) >= 0) continue;
  const n = persisted[id] || names[id];
  if (n && historical.indexOf(n) < 0) historical.push(n);
}
report("Servidores Discord ja visitados (historico)", historical, historical.some(n => cheatRx.test(n)) ? severe : warning);

report("Sites de cheat/bypass visitados no navegador", webSites, severe);

return;
