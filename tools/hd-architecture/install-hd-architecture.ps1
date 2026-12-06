# Harrison Development architecture tools: one-time Windows setup.
# Run in PowerShell (not inside Claude Code):
#   powershell -ExecutionPolicy Bypass -File tools\hd-architecture\install-hd-architecture.ps1
# Free steps only. Nothing here buys anything; Revit itself is Autodesk's paid
# desktop software and is NOT installed by this script.

$ErrorActionPreference = 'Stop'
$repo = Resolve-Path (Join-Path $PSScriptRoot '..\..')

function Have($cmd) { [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }

Write-Host "`n== 1. Checks" -ForegroundColor Cyan
foreach ($c in 'node','npx','claude') {
  if (Have $c) { Write-Host "  ok  $c" } else { Write-Host "  MISSING  $c" -ForegroundColor Yellow }
}
$py = if (Have 'py') { 'py' } elseif (Have 'python') { 'python' } else { $null }
if ($py) { Write-Host "  ok  $py" } else { Write-Host "  MISSING  python (needed for Architectural Concept Design: winget install Python.Python.3.12)" -ForegroundColor Yellow }

Write-Host "`n== 2. Architectural Concept Design (skill engine)" -ForegroundColor Cyan
$req = Join-Path $repo '.claude\skills\architectural-concept-design\scripts\requirements.txt'
if ($py) { & $py -m pip install --user -r $req; Write-Host "  installed ezdxf, PyMuPDF, Pillow" }
else { Write-Host "  skipped: install Python, then re-run" }

Write-Host "`n== 3. Pascal Editor (hosted MCP, free account; browser sign-in)" -ForegroundColor Cyan
Write-Host "  Project .mcp.json already registers 'pascal-hosted' for this repo."
Write-Host "  In Claude Code run /mcp, pick pascal-hosted, Authenticate, sign in at editor.pascal.app."
Write-Host "  Local editor (optional, officially tested on macOS only): npx @pascal-app/cli editor"

Write-Host "`n== 4. Revit MCP (mcp-servers-for-revit v1.0.0, MIT)" -ForegroundColor Cyan
$addinsRoot = Join-Path $env:APPDATA 'Autodesk\Revit\Addins'
$versions = @()
foreach ($y in 2020..2026) {
  if (Test-Path "C:\Program Files\Autodesk\Revit $y") { $versions += $y }
}
if ($versions.Count -eq 0) {
  Write-Host "  Revit not found on this PC. It's Autodesk's paid software, so nothing was installed." -ForegroundColor Yellow
  Write-Host "  After Revit 2020-2026 is installed, re-run this script to add the add-in."
} else {
  foreach ($y in $versions) {
    $zip = "mcp-servers-for-revit-v1.0.0-Revit$y.zip"
    $url = "https://github.com/mcp-servers-for-revit/mcp-servers-for-revit/releases/download/v1.0.0/$zip"
    $tmp = Join-Path $env:TEMP $zip
    $dest = Join-Path $addinsRoot "$y"
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
    Write-Host "  Revit $y : downloading add-in..."
    Invoke-WebRequest -Uri $url -OutFile $tmp
    Expand-Archive -Path $tmp -DestinationPath $dest -Force
    Write-Host "  Revit $y : add-in copied to $dest"
  }
  if (Have 'claude') {
    claude mcp add --scope user mcp-server-for-revit -- cmd /c npx -y mcp-server-for-revit
    Write-Host "  registered MCP server 'mcp-server-for-revit' in Claude Code (user scope)"
  }
  Write-Host "  Next: open Revit, click 'Always Load', then mcp-servers-for-revit tab > Settings > enable commands > Save."
}

Write-Host "`nDone. Restart Claude Code so the new skills and servers load." -ForegroundColor Green
