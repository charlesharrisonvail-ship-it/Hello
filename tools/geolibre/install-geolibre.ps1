# install-geolibre.ps1 - clone and install GeoLibre (opengeos/GeoLibre, MIT) from git.
# Free. Run in PowerShell:  powershell -ExecutionPolicy Bypass -File .\install-geolibre.ps1
# Safe to run again: it pulls the latest instead of cloning twice.

$ErrorActionPreference = "Stop"
$Dest = Join-Path $env:USERPROFILE "GeoLibre"

function Need($cmd, $hint) {
    if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) {
        Write-Host "Missing: $cmd. $hint" -ForegroundColor Red
        exit 1
    }
}
Need git    "Install from https://git-scm.com/download/win"
Need node   "Install Node.js 22 LTS or newer from https://nodejs.org"
Need python "Install Python 3.10+ from https://www.python.org (tick 'Add to PATH')"

$nodeMajor = [int]((node -v).TrimStart('v').Split('.')[0])
if ($nodeMajor -lt 22) { Write-Host "Node $nodeMajor found; GeoLibre needs 22+." -ForegroundColor Red; exit 1 }

# 1. Clone, or update an existing clone
if (Test-Path (Join-Path $Dest ".git")) {
    Write-Host "Updating $Dest"
    git -C $Dest pull --ff-only
} else {
    Write-Host "Cloning into $Dest"
    git clone --depth 1 https://github.com/opengeos/GeoLibre.git $Dest
}

# 2. JavaScript dependencies (about 1,800 packages, a minute or two)
Push-Location $Dest
npm install --no-audit --no-fund
Pop-Location

# 3. Python package + MCP server, so Claude Code can build maps
python -m pip install --upgrade "geolibre[mcp]"

# 4. Claude skill (personal, all projects) and MCP server
$skills = Join-Path $env:USERPROFILE ".claude\skills"
New-Item -ItemType Directory -Force -Path $skills | Out-Null
Copy-Item -Recurse -Force (Join-Path $Dest "skills\geolibre") $skills

$maps = Join-Path $env:USERPROFILE "maps"
New-Item -ItemType Directory -Force -Path $maps | Out-Null
if (Get-Command claude -ErrorAction SilentlyContinue) {
    claude mcp add geolibre --scope user -- geolibre-mcp --root $maps 2>$null
    if ($LASTEXITCODE -ne 0) { Write-Host "geolibre MCP already registered (or add it by hand; see README)." }
} else {
    Write-Host "Claude Code not on PATH; skipped the MCP step. See README."
}

Write-Host ""
Write-Host "Done. To run GeoLibre:" -ForegroundColor Green
Write-Host "  cd $Dest"
Write-Host "  npm run dev"
Write-Host "Then open http://127.0.0.1:5173/ in your browser."
