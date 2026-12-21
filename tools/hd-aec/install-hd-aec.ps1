# Harrison Development: architecture and landscape architecture toolkit.
# One-time Windows setup. Run in PowerShell (not inside Claude Code):
#   powershell -ExecutionPolicy Bypass -File tools\hd-aec\install-hd-aec.ps1
# Free and open-source only. Nothing here buys anything or signs up for anything.
# Safe to re-run: each step skips what is already there.

$ErrorActionPreference = 'Continue'   # native tools (git, winget) write progress to stderr
$repo = Resolve-Path (Join-Path $PSScriptRoot '..\..')
$home_aec = Join-Path $env:USERPROFILE 'hd-aec'          # where the GitHub repos are cloned
New-Item -ItemType Directory -Force -Path $home_aec | Out-Null

function Have($cmd) { [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }
function Step($t) { Write-Host "`n== $t" -ForegroundColor Cyan }
function Winget($id, $name) {
  $listed = winget list --id $id --accept-source-agreements | Select-String $id
  if ($listed) { Write-Host "  ok  $name already installed" }
  else { Write-Host "  installing $name ..."; winget install --id $id -e --accept-source-agreements --accept-package-agreements }
}
function Clone($slug, $commit) {
  $dest = Join-Path $home_aec ($slug -replace '/','_')
  if (-not (Test-Path $dest)) { git clone -q --depth 50 "https://github.com/$slug.git" $dest }
  git -C $dest checkout -q $commit
  Write-Host "  ok  $slug @ $commit -> $dest"
  return $dest
}

Step '1. Checks'
foreach ($c in 'git','winget','claude') {
  if (Have $c) { Write-Host "  ok  $c" } else { Write-Host "  MISSING  $c" -ForegroundColor Yellow }
}
if (-not (Have 'git') -or -not (Have 'winget')) { throw 'git and winget are needed. Install Git with: winget install --id Git.Git' }
$py = if (Have 'py') { 'py' } elseif (Have 'python') { 'python' } else { $null }
if (-not $py) { Winget 'Python.Python.3.12' 'Python 3.12'; $py = 'py' }

Step '2. Free desktop apps (3D Modeling, BIM, Site Analysis, Office)'
Winget 'BlenderFoundation.Blender' 'Blender'
Winget 'FreeCAD.FreeCAD'           'FreeCAD'
Winget 'OSGeo.QGIS'                'QGIS'
Winget 'JGraph.Draw'               'draw.io Desktop'
Winget 'astral-sh.uv'              'uv (runs the MCP servers)'
$env:Path = [Environment]::GetEnvironmentVariable('Path','User') + ';' + [Environment]::GetEnvironmentVariable('Path','Machine')

Step '3. Clone the GitHub repos (pinned commits tested 2026-12-21)'
$blenderMcp = Clone 'ahujasid/blender-mcp'       '4cae3ff'
$freecadMcp = Clone 'neka-nat/freecad-mcp'       '987dfb4'
$qgisMcp    = Clone 'jjsantos01/qgis_mcp'        'e37bf6f'
$blenderGis = Clone 'domlysz/BlenderGIS'         '2add45f'

Step '4. Python libraries: IfcOpenShell (BIM), Ladybug (sun/climate), OSMnx + momepy (urban design)'
& $py -m pip install --user --upgrade ifcopenshell ladybug-core osmnx momepy
& $py -I (Join-Path $PSScriptRoot 'smoke_test.py')

Step '5. FreeCAD MCP add-on'
$fcMod = if (Test-Path (Join-Path $env:APPDATA 'FreeCAD\v1-1')) { Join-Path $env:APPDATA 'FreeCAD\v1-1\Mod' } else { Join-Path $env:APPDATA 'FreeCAD\Mod' }
New-Item -ItemType Directory -Force -Path $fcMod | Out-Null
Copy-Item -Recurse -Force (Join-Path $freecadMcp 'addon\FreeCADMCP') $fcMod
Write-Host "  copied FreeCADMCP to $fcMod  (open FreeCAD > MCP Addon workbench > Start RPC Server)"

Step '6. QGIS MCP plugin'
$qPlug = Join-Path $env:APPDATA 'QGIS\QGIS3\profiles\default\python\plugins'
New-Item -ItemType Directory -Force -Path $qPlug | Out-Null
Copy-Item -Recurse -Force (Join-Path $qgisMcp 'qgis_mcp_plugin') $qPlug
Write-Host "  copied qgis_mcp_plugin to $qPlug  (QGIS > Plugins > enable QGIS MCP > Start Server)"

Step '7. Blender add-ons: MCP for Blender + BlenderGIS'
uvx mcp-for-blender install-addon
$bgZip = Join-Path $home_aec 'BlenderGIS.zip'
Compress-Archive -Force -Path $blenderGis -DestinationPath $bgZip
Write-Host "  BlenderGIS zip ready: $bgZip  (Blender > Edit > Preferences > Add-ons > Install from Disk)"
Write-Host "  Bonsai (free BIM in Blender): Blender > Edit > Preferences > Get Extensions > search 'Bonsai' > Install"

Step '8. Register MCP servers in Claude Code (user scope, telemetry off)'
if (Have 'claude') {
  claude mcp add --scope user -e DISABLE_TELEMETRY=true blender -- uvx mcp-for-blender
  claude mcp add --scope user freecad -- uvx freecad-mcp
  claude mcp add --scope user qgis -- uv --directory (Join-Path $qgisMcp 'src\qgis_mcp') run qgis_mcp_server.py
  Write-Host '  registered: blender, freecad, qgis'
} else { Write-Host '  Claude Code not found; skipped. Re-run after installing it.' -ForegroundColor Yellow }

Write-Host "`nDone. Restart Claude Code. Open Blender / FreeCAD / QGIS and start each one's MCP server before asking Claude to use it." -ForegroundColor Green
Write-Host 'Never press the Premium / AI-generation buttons in MCP for Blender: they spend money.' -ForegroundColor Yellow
