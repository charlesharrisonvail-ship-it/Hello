# Video skills: one-time Windows setup. Free steps only; see README.md beside this file.
# Run in PowerShell from the repo folder:
#   powershell -ExecutionPolicy Bypass -File tools\video-skills\install-windows.ps1
# Safe to re-run. It never overwrites a folder that already exists.

function Have($cmd) { [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }
$failed = @()

Write-Host "`n== 1. Checks" -ForegroundColor Cyan
$need = @{
  git    = 'winget install Git.Git'
  node   = 'winget install OpenJS.NodeJS.LTS'
  ffmpeg = 'winget install Gyan.FFmpeg'
  claude = 'install Claude Code from https://code.claude.com'
}
$missing = @($need.Keys | Where-Object { -not (Have $_) })
foreach ($c in $missing) { Write-Host "  MISSING  $c  ->  $($need[$c])" -ForegroundColor Yellow }
if ($missing.Count) { Write-Host "Install those, reopen PowerShell, and run this again."; exit 1 }
Write-Host "  ok"

Write-Host "`n== 2. Plugins for every folder" -ForegroundColor Cyan
$plugins = [ordered]@{
  'hyperframes@hyperframes'   = 'heygen-com/hyperframes'
  'ffmpeg-skill@ffmpeg-skill' = 'kajisho5/ffmpeg-skill'
  'bang-motion@bang-motion'   = 'bangtutorial/bang-motion'
}
foreach ($p in $plugins.Keys) {
  claude plugin marketplace add $plugins[$p]
  claude plugin install $p --scope user
  if ($LASTEXITCODE -ne 0) { $failed += $p }
}
npx --yes hyperframes telemetry disable

Write-Host "`n== 3. Animated Shorts" -ForegroundColor Cyan
$shorts = Join-Path $env:USERPROFILE '.claude\skills\cartoon-3d-short'
if (Test-Path $shorts) { Write-Host "  already there, left alone" }
else {
  git clone --depth 1 https://github.com/mromidev/claude-animated-shorts.git $shorts
  if ($LASTEXITCODE -ne 0) { $failed += 'Animated Shorts' }
}

Write-Host "`n== 4. Herk Edit Kit" -ForegroundColor Cyan
$herk = Join-Path $env:USERPROFILE 'herk-edit-kit'
if (-not (Test-Path $herk)) { git clone --depth 1 https://github.com/nateherkai/herk-edit-kit.git $herk }
if (Test-Path $herk) {
  Push-Location $herk
  npm ci
  if ($LASTEXITCODE -eq 0) { npm run setup }
  if ($LASTEXITCODE -ne 0) { $failed += 'Herk Edit Kit' }
  Pop-Location
} else { $failed += 'Herk Edit Kit' }

if ($failed.Count) { Write-Host "`nDid not finish: $($failed -join ', '). Send Claude the messages above." -ForegroundColor Yellow; exit 1 }
Write-Host "`nDone. Restart Claude Code." -ForegroundColor Green
