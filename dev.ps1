param(
  [ValidateSet('dev', 'build', 'preview', 'test', 'validate', 'install')]
  [string]$Task = 'dev'
)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$taskCandidates = @()
$taskSystemNode = Get-Command node.exe -ErrorAction SilentlyContinue
if ($taskSystemNode) { $taskCandidates += $taskSystemNode.Source }
if (Get-Command Get-AppxPackage -ErrorAction SilentlyContinue) {
  try { $taskPackages = Get-AppxPackage '*CodexPrimaryRuntime*' -ErrorAction Stop }
  catch { $taskPackages = @() }
  foreach ($taskPackage in $taskPackages) {
    $taskCandidates += Join-Path $taskPackage.InstallLocation 'dependencies\node\bin\node.exe'
  }
}
$taskNode = $null
foreach ($taskCandidate in $taskCandidates) {
  if (Test-Path -LiteralPath $taskCandidate) {
    $taskVersion = & $taskCandidate --version
    if ([version]($taskVersion.TrimStart('v')) -ge [version]'22.23.4') {
      $taskNode = $taskCandidate
      break
    }
  }
}
if (!$taskNode) { throw 'Install Node.js 22.23.4 or newer, reopen your terminal, then run npm install and npm run dev.' }
$env:PATH = (Split-Path -Parent $taskNode) + ';' + $env:PATH
$env:ASTRO_TELEMETRY_DISABLED = '1'
$taskNpm = Join-Path (Split-Path -Parent $taskNode) 'node_modules\npm\bin\npm-cli.js'
if (!(Test-Path -LiteralPath $taskNpm)) {
  $taskNpmCommand = Get-Command npm.cmd -ErrorAction Stop
  $taskNpm = Join-Path (Split-Path -Parent $taskNpmCommand.Source) 'node_modules\npm\bin\npm-cli.js'
}
if (!(Test-Path -LiteralPath $taskNpm)) { throw 'npm was not found. Install Node.js with npm included.' }
Write-Host "Using Node $(& $taskNode --version). Press Ctrl+C to stop the development server."
if ($Task -eq 'install') { & $taskNode $taskNpm ci }
else { & $taskNode $taskNpm run $Task }
exit $LASTEXITCODE
