param([string]$Name = 'fcj-report-hau-trung-thanh-hugo-content-only')
$ErrorActionPreference = 'Stop'
if ($Name -notmatch '^[a-z0-9-]+$') { throw 'Use a lowercase name with letters, digits, and hyphens.' }
$taskRoot = [System.IO.Path]::GetFullPath((Split-Path -Parent $PSScriptRoot))
$taskExportRoot = Join-Path $taskRoot '.local\handoff'
$taskBundle = [System.IO.Path]::GetFullPath((Join-Path $taskExportRoot $Name))
$taskZip = $taskBundle + '.zip'
if (-not $taskBundle.StartsWith($taskRoot + '\', [System.StringComparison]::OrdinalIgnoreCase)) { throw 'Output escapes report workspace.' }
if ((Test-Path -LiteralPath $taskBundle) -or (Test-Path -LiteralPath $taskZip)) { throw 'Export exists; use another Name to preserve it.' }
New-Item -ItemType Directory -Path $taskBundle -Force | Out-Null
foreach ($taskEntry in @('README.md','FCAJ_COMPLIANCE_REPORT.md','config.toml','.gitignore','.gitmodules','.github','archetypes','content','docs','layouts','scripts','static','themes')) {
    Copy-Item -LiteralPath (Join-Path $taskRoot $taskEntry) -Destination $taskBundle -Recurse
}
Compress-Archive -LiteralPath $taskBundle -DestinationPath $taskZip
Get-FileHash -LiteralPath $taskZip -Algorithm SHA256 | Select-Object Path,Hash
