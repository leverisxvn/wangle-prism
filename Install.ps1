$ErrorActionPreference = 'Stop'
$installer = Join-Path $PSScriptRoot 'obsidian-prism-installer.exe'
$status = (& $installer --status | Out-String | ConvertFrom-Json)
if (!$status.nativePluginInstalled) {
    & $installer --silent
    if ($LASTEXITCODE) { throw "Prism installation failed ($LASTEXITCODE)" }
    $status = (& $installer --status | Out-String | ConvertFrom-Json)
}
$runtime = Join-Path $status.pluginDir 'ui-runtime.js'
$source = [IO.File]::ReadAllText($runtime)
$start = '/* WANGLE-PRISM BEGIN */'
$end = '/* WANGLE-PRISM END */'
$anchor = 'function (initialConfig) {'
$theme = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'antigravity.js')).Trim()
$theme = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'wangle-splash.js')) + [Environment]::NewLine + $theme
$stylesheet = [IO.File]::ReadAllText((Join-Path $status.pluginDir 'style.css'))
$theme = $theme.Replace('/* PRISM_STYLESHEET */ null', (ConvertTo-Json -InputObject $stylesheet -Compress))
$block = $start + [Environment]::NewLine + $theme + ';' + [Environment]::NewLine + $end
$pos = $source.IndexOf($start)
if ($pos -ge 0) {
    $last = $source.IndexOf($end, $pos)
    if ($last -lt 0) { throw 'Incomplete Wangle block' }
    $updated = $source.Remove($pos, $last + $end.Length - $pos).Insert($pos, $block)
} else {
    $pos = $source.IndexOf($anchor)
    if ($pos -lt 0 -or $pos -ne $source.LastIndexOf($anchor)) { throw 'Unsupported Prism runtime' }
    $updated = $source.Insert($pos + $anchor.Length, [Environment]::NewLine + $block)
}
if ($updated -cne $source) {
    $temp = "$runtime.$([guid]::NewGuid()).tmp"
    [IO.File]::WriteAllText($temp, $updated, (New-Object Text.UTF8Encoding($false)))
    [IO.File]::Replace($temp, $runtime, "$runtime.wangle-backup")
}
if ($updated -cne $source -and $status.nativeDaemonAlive) {
    $pidFile = Join-Path $status.pluginDir '.daemon.pid'
    $watcher = Get-Process -Name 'obsidian-prism-watcher' -ErrorAction SilentlyContinue
    if ((Test-Path $pidFile) -and $watcher) {
        $daemonId = [int](Get-Content $pidFile -Raw | ConvertFrom-Json).pid
        $daemon = Get-CimInstance Win32_Process -Filter "ProcessId=$daemonId"
        if ($daemon.ExecutablePath -eq $status.antigravityExe -and $daemon.CommandLine -match 'sidecar_sdk/register_loader.js main\.mjs"?$') {
            Stop-Process -Id $daemonId
        }
    }
}
Write-Host 'Wangle Prism installed for Antigravity.'
if ($status.antigravityRunning -and (Get-Command node -ErrorAction SilentlyContinue)) {
    Push-Location $status.pluginDir
    try {
        & node inject.js
        if ($LASTEXITCODE) { throw 'Live refresh failed. Restart Antigravity to load the installed theme.' }
    } finally { Pop-Location }
}
