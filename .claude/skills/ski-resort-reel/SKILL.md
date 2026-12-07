---
name: ski-resort-reel
description: How to make Charles's viral-format, all-winter 3D flyover reels of Colorado ski resorts (and their Lofty thumbnails and captions) for EpiVail. Use whenever Charles asks for a reel, flyover, video, "do the same for" a ski area or mountain town (Vail, Beaver Creek, Copper, Breckenridge, Keystone, A-Basin, Aspen, Steamboat, Telluride, Winter Park, etc.), a "thumbnail for Lofty", or a "social" caption for one of these reels. Always includes the realistic 3D snow-loaded spruce forest.
---

# Ski resort reel: the house format

Charles's reels in this format went viral (50k+ views each). Copy what worked; do not reinvent it.
Working examples, newest first: `tools/vail-flyover/purgatory/`, `crested-butte/` (descents as least-cost paths over the run network when chained run names tangle), `buttermilk/`, `aspen-highlands/` (70 s, two separate mountains joined by a blue `bus` shuttle segment routed on OSM roads; first with the new name pill), `breckenridge-peak9/` (70 s, Peak 9 loop; straight-up routes: open from high behind town so the loop runs up the vertical frame; `fetch_split.py` when NAIP times out), `winter-park/` (70 s, two mountains: The Gondola, Super Gauge, home to the Village; origin chosen so the base sits at the same scene point as Steamboat so its grid code carries over), `steamboat/` (70 s, Wild Blue Gondola top to Gondola Square, slow base roll), `snowmass/` (70 s, slow low roll over the village base at start and finish — Charles asked for it), `telluride/` (60 s, 9.1 mi, own UTM origin 250000/4200000,
START & FINISH pin + mile bar), `keystone/` (first with 3D trees),
`arapahoe-basin/`, `breckenridge/`, `copper/`, `beaver-creek-villages/`, `connect/` (the original viral reel).
Finished videos and thumbnails: `tools/vail-flyover/output/`.

## Standing rules (Charles's, not optional)

- **All winter.** No half-summer look: snow everywhere, forests snow-loaded, never dark summer-green blocks.
- **Realistic 3D trees, always** (Charles, 2026-12-01) — the snow-loaded spruce below. Not needed retroactively on the older reels.
- **Photoreal ground** (Charles, 2026-12-07: the painted look "looks exactly the same"): drape real NAIP aerial photo, winterized, not a painted trail-map texture — `vail-villages/photo_tex.py` (`photo()`: keep real crowns cooled + snow dusting, snow open ground with hillshade + photo detail, rock on steep faces above ~3200 m) and `photo_bg.py` for the backdrop.
- **Real buildings** from aerial photos (USDA NAIP), winterized: real roofs with snow, plowed streets.
- **Ski runs labeled** trail-map style (● green, ■ blue, ◆ black, ◆◆ double) from OpenSkiMap names.
- **No credit lines anywhere** — not on screen, not in captions (memory `epivail-reels-no-credits`).
- **On-screen name:** "Charles Harrison - Mountain Area Leader Epique Colorado" pill throughout and on the closing card (Charles, 2026-12-05; replaces "Charles Harrison - Epique Realty Vail" on every new reel and thumbnail). **Current wording (Charles, 2026-12-07): "Charles Harrison - Epique Colorado - Area Leader"** — "Mountain" taken out; use this on new reels and thumbnails. This is the on-screen line only; captions are still signed `Charles Harrison, Epique Area/Growth Leader`.
- **Music:** "Eternal Hope" (Kevin MacLeod), `atrim=58:103` for a 45 s reel, fades in/out, loudnorm -15 LUFS.
- **Facts must be real.** Lift and run names from OpenSkiMap; elevations from USGS 3DEP at the lift station; place
  labels only where verified (OSM, lift geometry). Drop a label rather than guess (e.g. East Wall was dropped).
- Free/public data only; no paid AI video (it invents buildings). Higgsfield only with a cost estimate and his OK.
- Send the finished file in chat; posting is his call. Commit outputs to the working branch.

## The format (what made it viral)

1080×1920, 30 fps, **45 s (1,350 frames)**:
1. 0–4 s: high establishing shot of the whole mountain, big title + one-line subtitle, village labels.
2. Four numbered steps (`<b>①</b>` … `④`) in a banner at the top, ~7 s each, following a real route:
   gold lifts (chairs, or cabins for gondolas, moving) and a red ski line drawn in as the camera travels.
   Legend: red = Ski route, gold = Chairlift.
3. 40–45 s: pull back over the whole route; closing card "Town, Colorado." + one-line summary + his name.
A good story is village-to-village or base-to-summit-and-home on real lifts and runs, ~4–7 miles.

## Pipeline (copy `keystone/` and change coordinates)

Scene coordinates: metres east/north of UTM 13N (360123, 4380285).
1. OpenSkiMap (`runs.geojson`, `lifts.geojson` from openskimap.org): extract the resort's lifts and runs (filter by `skiAreas` name) → `ski_local.json`.
2. `fetch_*.py`: USGS 3DEP 10 m detail DEM (~11–16 km box) + 20 m backdrop (~40 km), NAIP 2 m mountain tiles,
   NAIP 8–10 m backdrop tiles, NAIP 0.63 m village tiles + near-infrared (`bandIds=3`). The NAIP server 502/504s — retry. If it is down outright, `vail-villages/fetch_pc.py` cuts the same tiles from the open NAIP 2023 copies on Planetary Computer (retune the village conifer thresholds; see `vail-villages/README.md`).
3. Overture via duckdb (`roads.py`; unset `AWS_*`, empty anonymous S3 secret): buildings + roads; rivers from
   Overture `theme=base/type=water` (Overpass is often down).
4. `prep_*.py` → winter `stylize()`; then `beaver-creek-villages/frost.py` to snow-load the painted timber.
5. `mkvillage_*.py`: winter village ground from NAIP + NIR, then frost it (`frost.py … 0.9 3.2`).
   Village tree density: `s=int(4.5*sx)`, probability `cs*0.85`.
6. `mkbld.py` buildings; `route_*.py` least-cost ski legs kept on runs (report off-run counts; use the run's own
   geometry when it is a named run like Four O'Clock); `path_*.py` camera keys (clearance ≥ ~400 m).
7. `mktrees.py`: corridor forest trees (6 m grid, within 900 m of the route, from the forest mask).
8. Scene HTML from `keystone/ks.html`; test 5–7 single frames, look at them, fix, then render.

## Realistic 3D trees (required)

`keystone/spruce.js`, already inside `ks.html`:
- Spruce/fir spire: trunk + five open cone tiers `TI=[[0.10,0.34,0.30],[0.28,0.29,0.27],[0.45,0.23,0.24],[0.61,0.17,0.21],[0.76,0.11,0.24]]`,
  7 sides, 3 height segments; vertex colour per tier: lower third needles `(0.07,0.15,0.10)`, middle 55% snow, top 94% snow.
- Per tree: width `h*(0.5–0.68)`, random yaw, ±0.04 rad lean, tint 0.85–1.05.
- Instanced in **600 m tiles**, each with its own material; opacity fades from 1 at ~2 km to 0 at 3.2 km from the
  camera (`TREECH` in `renderFrame`) so wide shots blend into the painted forest and frames stay fast.
- Expect ~15–22 s/frame on SwiftShader. `render.js` screenshot `timeout: 240000`. Three parallel batches of 450
  with `SKIP=1`; background jobs stop at 2 h — just relaunch the same command and it resumes.

## Long multi-resort reels ("dream connection")

`tools/vail-flyover/dream-connection/` (Breckenridge → Arrowhead, ~40 mi) is the template for corridors too big
for one texture: 72 NAIP tiles of 4096 m at 2 m/px (stylized with margins + one shared forest threshold, hillshade
from a smoothed DEM), a 50 m backdrop, camera keys aimed at the **head of the line as it draws in** (`follow2`).
Imagined links are **cyan "Dream gondola"** in the legend and step banners; never present them as real.
Gotchas: cap the lift-tower solver (long spans hang), load big tree lists with `concat` not `push(...)` Grep every scene copied from an earlier resort for hard-coded DEM origin offsets (`zb()` and the like); Steamboat kept Snowmass offsets and buried its buildings.
(stack overflow), and run the wide backdrop texture alone (memory).
Routes of ~8–10 mi get 60 s (1,800 frames, music `atrim=58:118`) with the same START/FINISH pin and mile bar (`telluride/`).
Link `node_modules` relative to the scene folder (a wrong link hangs the scene at load with only 404s in the log).
**Clarity rule (Charles, 2026-12-02): long reels must be followable.** ~75–80 s (2,400 frames, music
`atrim=58:138`), camera ≤ ~60 m/frame in the steps, opening + closing full-route overview with a green
**START** and checkered red **FINISH** pin, a moving head marker, and a bottom progress bar "Mile X of N".

## Encode, review, deliver

- Two-pass x264 3500k, `unsharp=5:5:0.6`, music as above → `tools/vail-flyover/output/<resort>-winter.mp4`.
- Review a contact sheet (`fps=1/2,tile=8x3`) before sending; fix overlapping labels, labels under the step
  banner, and patch-edge seams.
- **Lofty thumbnail**: 1280×720 from the scene (`thumb.html` + `thumb.js`): whole route drawn thick, only the
  route's places labeled (no overlaps), title + italic subtitle top-left, name pill bottom-left, red badge
  bottom-right (e.g. "▶ Ski-in to Main Street · 4.6 miles").
- **Caption** in `<resort>/caption.md`: a short version **under 400 characters** (count it), Southern-warm,
  signed exactly `Charles Harrison, Epique Area/Growth Leader`, 4–5 hashtags incl. #EpiVail. Never
  "Epique Mountain Collective".
