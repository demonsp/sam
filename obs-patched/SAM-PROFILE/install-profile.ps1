$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1) OPTIONAL OBS profile SAM-STREAMER (only ADDS a profile; your current profile/settings are NOT changed)
$srcIni = Join-Path $root 'SAM-PROFILE\SAM-STREAMER\basic.ini'
$dstDir = Join-Path $env:APPDATA 'obs-studio\basic\profiles\SAM-STREAMER'
New-Item -ItemType Directory -Force -Path $dstDir | Out-Null
Copy-Item -Force $srcIni (Join-Path $dstDir 'basic.ini')
Write-Host 'OBS profile SAM-STREAMER installed.'

# 2) SAM CHAT dock (local readable chat) in OBS global.ini
$globalIni = Join-Path $env:APPDATA 'obs-studio\global.ini'
if (Test-Path $globalIni) {
    $bak = "$globalIni.sam-backup"
    if (-not (Test-Path $bak)) { Copy-Item $globalIni $bak }
    $chatPath = (Join-Path $root 'CHAT\chat-fallback.html') -replace '\\', '/'
    $dockUrl = 'file:///' + $chatPath
    $lines = [System.IO.File]::ReadAllLines($globalIni)
    $arr = @()
    $keyIdx = -1
    $secIdx = -1
    for ($i = 0; $i -lt $lines.Count; $i++) {
        if ($lines[$i].Trim() -eq '[BasicWindow]') { $secIdx = $i }
        if ($lines[$i] -match '^\s*ExtraBrowserDocks\s*=') { $keyIdx = $i }
    }
    if ($keyIdx -ge 0) {
        $json = $lines[$keyIdx] -replace '^\s*ExtraBrowserDocks\s*=\s*', ''
        try { $arr = @($json | ConvertFrom-Json) } catch { $arr = @() }
    }
    if (-not ($arr | Where-Object { $_.title -eq 'SAM CHAT' })) {
        $arr += [PSCustomObject]@{ title = 'SAM CHAT'; url = $dockUrl; uuid = [guid]::NewGuid().ToString() }
    }
    $newJson = ConvertTo-Json -InputObject @($arr) -Compress -Depth 3
    $newLine = 'ExtraBrowserDocks=' + $newJson
    if ($keyIdx -ge 0) {
        $lines[$keyIdx] = $newLine
    } elseif ($secIdx -ge 0) {
        $list = [System.Collections.ArrayList]@($lines)
        $list.Insert($secIdx + 1, $newLine)
        $lines = $list.ToArray()
    } else {
        $lines = @($lines) + '' + '[BasicWindow]' + $newLine
    }
    [System.IO.File]::WriteAllLines($globalIni, $lines, (New-Object System.Text.UTF8Encoding($false)))
    Write-Host 'SAM CHAT dock added (OBS: View > Docks > SAM CHAT).'
} else {
    Write-Host 'OBS global.ini not found yet - open OBS once, then run INSTALL-EVERYTHING.bat again to add the chat dock.'
}
Write-Host 'Done.'
Write-Host 'IMPORTANT: keep YOUR OWN OBS profile and stream settings.'
Write-Host 'In OBS: Scene Collection > Import > SAM-READY-STREAM.json'
Write-Host '(The SAM-STREAMER profile just added is optional - only for brand-new setups.)'
