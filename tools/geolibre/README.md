# GeoLibre — free Windows setup

Setup notes for [GeoLibre](https://github.com/opengeos/GeoLibre) (opengeos,
MIT licence, by Qiusheng Wu). GeoLibre is a free, open-source map and GIS app.
It opens map data (parcels, GeoJSON, GeoTIFF, LiDAR, 3D Tiles), styles it, and
saves a whole map as one `.geolibre.json` file or a standalone HTML page anyone
can open. It has 1,000+ analysis tools (terrain, slope, viewsheds, hydrology)
that run on your own machine, with no server and no account.

Targets **Windows**. This directory holds **notes and an install script only**;
GeoLibre's source is not vendored. The Claude skill is copied into
`.claude/skills/geolibre/` (with its MIT licence). Written against GeoLibre
`3.13.0`, upstream commit `d648bdd` (2026-12-06).

**Tested 2026-12-06** in a Linux cloud session: cloned, `npm install` (1,834
packages, 60 s), `npm run dev` served the app at `http://127.0.0.1:5173/`, and
it loaded with zero page errors. `pip install "geolibre[mcp]"` installed
`geolibre 3.13.0` and the `geolibre-mcp` command. Not yet run on Charles's PC.

## What it is useful for here

- Maps of listings, recruits' markets, or the 23 ski towns from a spreadsheet of
  addresses or coordinates
- Harrison Development site work: parcel outlines, slope, aspect and viewsheds
  from free USGS terrain (pairs with `tools/vail-flyover/`)
- A shareable map page to drop into a post or a pitch

## What is free and what is not

**Charles does not pay for this.** Nothing below needs a card.

| Part | Free? | Notes |
|---|---|---|
| GeoLibre app, source, Python package, skill | Yes | MIT |
| Default basemaps (OpenFreeMap) and the 1,000+ tools | Yes | No key |
| Web version at web.geolibre.app | Yes | Nothing to install |
| Mapbox, ArcGIS, Google 3D Tiles / Street View, Protomaps, traffic, Amazon Location | Skip | Each needs your own key from that company; GeoLibre hides them until a key is set |
| Built-in AI Assistant | Skip | Use Claude Code with the skill and MCP below instead |
| Sponsor links (GitHub Sponsors, Buy Me a Coffee) | Skip | Optional donations |

If anything asks for a card, stop and skip that step.

## No install at all

Open <https://web.geolibre.app/>. Same app, runs in the browser, data stays on
your machine. A desktop installer is also on the Microsoft Store (free).

## Install from git (Windows)

You need **Git**, **Node.js 22+** and **Python 3.10+**. Then, in PowerShell,
from this folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\install-geolibre.ps1
```

The script:

1. Clones `https://github.com/opengeos/GeoLibre.git` to `%USERPROFILE%\GeoLibre`
   (or pulls the latest if it is already there)
2. Runs `npm install` (its post-install step only applies one bundled patch to
   `@cogeotiff/core`)
3. Runs `pip install "geolibre[mcp]"`
4. Copies the `geolibre` skill to `%USERPROFILE%\.claude\skills\` and registers
   the MCP server with Claude Code, saving maps to `%USERPROFILE%\maps`

By hand, the same thing is:

```powershell
git clone --depth 1 https://github.com/opengeos/GeoLibre.git $HOME\GeoLibre
cd $HOME\GeoLibre
npm install
python -m pip install "geolibre[mcp]"
claude mcp add geolibre --scope user -- geolibre-mcp --root $HOME\maps
```

## Run it

```powershell
cd $HOME\GeoLibre
npm run dev
```

Open <http://127.0.0.1:5173/>. Stop it with Ctrl+C.

## Use it from Claude Code

With the skill and MCP installed, ask in plain words: "make me a map of these
listings", "show slope and aspect for this parcel", "build a web map I can
share". Claude writes a `.geolibre.json` project and an HTML page into
`%USERPROFILE%\maps`. In this repo the skill is already in
`.claude/skills/geolibre/`, so it loads here even without the MCP; it falls back
to the Python package or writes the project JSON directly.

## Known notes

- `npm install` warns that `osmix` wants Node 24. Harmless on Node 22; the app
  runs. Upgrade Node only if an OpenStreetMap import fails.
- The native desktop build (`npm run tauri`) also needs Rust. Not needed: the
  Microsoft Store app or `npm run dev` covers it.
- Update later by running the script again.
