# HD architecture and landscape architecture toolkit

Free, open-source GitHub tools for Harrison Development (HD) design, site and
construction work, in the six groups Charles asked for on 2026-12-21. They add to
`tools/hd-architecture/` (Pascal, Revit MCP, Architectural Concept Design), which
stays as it is. Source is not vendored: the install script clones each repo onto
his PC at the commit tested here.

## The toolkit

| Group | Tool | GitHub (commit tested) | Licence | What it does for HD |
|---|---|---|---|---|
| **BIM** | IfcOpenShell + **Bonsai** | [IfcOpenShell/IfcOpenShell](https://github.com/IfcOpenShell/IfcOpenShell) (`729ba3a`) | LGPL/GPL | Free, full BIM inside Blender (Bonsai); `ifcopenshell` Python reads and writes IFC models |
| **BIM** | That Open Engine | [ThatOpen/engine_components](https://github.com/ThatOpen/engine_components) (`7888ed9`) | MIT | Shows an IFC model in a web page: a 3D BIM viewer that could go on harrisondev.org (`npm i @thatopen/components web-ifc`) |
| **3D Modeling** | MCP for Blender | [ahujasid/blender-mcp](https://github.com/ahujasid/blender-mcp) (`4cae3ff`) | GPL-3 | Claude builds and edits scenes in Blender: estate homes, terrain, renders |
| **3D Modeling** | FreeCAD MCP | [neka-nat/freecad-mcp](https://github.com/neka-nat/freecad-mcp) (`987dfb4`) | MIT | Claude drafts precise parametric models and 2D drawings in FreeCAD (free CAD with a BIM workbench) |
| **Construction** | Bonsai 4D/5D | (same IfcOpenShell repo) | LGPL/GPL | Construction sequencing, quantity takeoff, cost schedules and clash detection on the BIM model |
| **Construction** | Frappe Gantt | [frappe/gantt](https://github.com/frappe/gantt) (`218b07b`) | MIT | Build-schedule Gantt charts for pitch decks and project pages (`npm i frappe-gantt`) |
| **Site Analysis & Landscape** | QGIS MCP | [jjsantos01/qgis_mcp](https://github.com/jjsantos01/qgis_mcp) (`e37bf6f`) | none posted | Claude drives QGIS: parcels, slope, contours, zoning layers, map exports |
| **Site Analysis & Landscape** | Ladybug | [ladybug-tools/ladybug](https://github.com/ladybug-tools/ladybug) (`c33e997`) | AGPL-3 | Sun path, solar angles, climate (EPW) for siting homes, decks and planting |
| **Site Analysis & Landscape** | BlenderGIS | [domlysz/BlenderGIS](https://github.com/domlysz/BlenderGIS) (`2add45f`) | GPL-3 | Real terrain and aerial imagery into Blender (also used by `tools/vail-flyover/`) |
| **Urban Design** | OSMnx | [gboeing/osmnx](https://github.com/gboeing/osmnx) (`45979f6`) | MIT | Street networks, walkability and building footprints from OpenStreetMap |
| **Urban Design** | momepy | [pysal/momepy](https://github.com/pysal/momepy) (`3da2ec3`) | BSD-3 | Measures urban form: lot coverage, density, block and building shape |
| **Urban Design** | Streetmix | [streetmix/streetmix](https://github.com/streetmix/streetmix) (`ab46619`) | BSD-3 | Street cross-section design. Use free at streetmix.net; self-hosting needs a database, so it is not installed |
| **Office & Productivity** | draw.io Desktop | [jgraph/drawio-desktop](https://github.com/jgraph/drawio-desktop) (`144bbc6`) | GPL-3 (app); diagrams are yours | Offline site diagrams, bubble diagrams, org charts, flowcharts |
| **Office & Productivity** | Excalidraw MCP | [excalidraw/excalidraw-mcp](https://github.com/excalidraw/excalidraw-mcp) (`157aa23`) | MIT | Hand-sketch-style concept diagrams Claude can draw. Use the free hosted app; not installed |

Already set up elsewhere for office work: Word, Excel, PowerPoint and PDF output
(Claude's built-in document skills) and LibreOffice through `tools/cli-anything/`.

## Tested here, 2026-12-21

Ran `smoke_test.py` in a Linux sandbox: IfcOpenShell 0.9 wrote and reread a small
IFC model ("Estate Home", one great-room wall); Ladybug put Vail's noon sun at
27.0° on Dec 21 and 73.7° on Jun 21 (it should be about 27° and 74° at 39.6° N); OSMnx 2.2 and
momepy 1.0 ran on sample lots. That Open's `web-ifc` opened the same IFC file in
Node. `uvx mcp-for-blender` and `uvx freecad-mcp` both started. **Not tested here:**
the Windows desktop apps and their plug-ins, and live OpenStreetMap downloads (the
sandbox's network blocks the OSM server; his PC is not blocked).

## Left out, and why

- **cad2data** (DataDrivenConstruction): the converters have a non-commercial
  licence, and HD is a business.
- **OpenConstructionEstimate (DDC CWICR)**: no U.S. cost data, and its pipelines
  need paid OpenAI embeddings.
- **BIMserver**: a Java server to run and maintain; Bonsai and That Open cover the same need at no cost.
- **Paid apps** (Revit, Rhino, SketchUp, AutoCAD, Lumion, Land F/X): not free.

## Costs and limits

- Everything here is free. **MCP for Blender has "Premium" AI generators** (Meshy,
  Tripo, Hyper3D, World Labs, Nano Banana) and render-cloud buttons: those spend
  money. Don't use them without Charles's say. The free parts (modeling, Poly Haven
  assets) need no account. Telemetry is off (`DISABLE_TELEMETRY=true`).
- Poly Haven assets are CC0. Sketchfab and Poly Pizza models often need a credit
  line (CC-BY): check before putting them in anything public.
- **QGIS MCP has no licence posted**, so it is cloned for his own use and not
  copied into this repo.
- **Ladybug is AGPL**: fine for HD's own studies. Don't build it into a public web
  service without checking the licence first.

## One-time Windows setup

From the repo folder, in PowerShell (not inside Claude Code):

```powershell
powershell -ExecutionPolicy Bypass -File tools\hd-aec\install-hd-aec.ps1
```

It installs Blender, FreeCAD, QGIS, draw.io and uv with winget; clones the repos to
`%USERPROFILE%\hd-aec`; installs the Python libraries and runs the smoke test; puts
the FreeCAD and QGIS MCP plug-ins in place and adds MCP for Blender to Blender;
zips BlenderGIS; and registers the `blender`, `freecad` and `qgis` MCP servers in
Claude Code. Then:

1. **Blender:** Edit → Preferences → Add-ons → enable *MCP for Blender*; install
   `hd-aec\BlenderGIS.zip` from disk; Get Extensions → search **Bonsai** → Install.
2. **FreeCAD:** pick the *MCP Addon* workbench → **Start RPC Server**.
3. **QGIS:** Plugins → enable *QGIS MCP* → **Start Server**.
4. Restart Claude Code.

Start each app's server before asking Claude to use it.
