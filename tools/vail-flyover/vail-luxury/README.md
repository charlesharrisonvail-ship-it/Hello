# Vail's Most Expensive Homes, from the Sky (EpiVail reel)

Vertical 1080×1920, 30 fps, 70 s. Made overnight 2026-12-10/11 at Charles's request ("start the Vail
flyover… as real as possible… I can pull REColorado info in morning"). Video and thumbnails:
`tools/vail-flyover/output/vail-luxury-homes*`.

## What it shows

Hook (0–6 s): "VAIL'S MOST EXPENSIVE / HOMES / from the sky" over a high winter shot of the valley.
Then six neighborhoods, about 6.5 s each, numbered in route order (not a price countdown): each has a
gold pin on the street, a banner with its name and elevation, and a "Top recorded sale" card.
Finale (60–70 s): a pull-back over the valley, a six-row price ladder, then "Vail, Colorado. / Which
street would you pick? / EpiVail / COMMENT BELOW & FOLLOW". Name pill "Charles Harrison - Epique
Colorado - Area Leader" throughout; EPIVAIL corner mark; no credit lines. Music "Eternal Hope"
(Kevin MacLeod) from 58 s; sound effects on each event; three screen shakes.

| # | Neighborhood | Area label | Elevation on screen |
|---|---|---|---|
| 1 | Forest Road | Vail Village | about 8,200 ft |
| 2 | Beaver Dam Road | Vail Village | about 8,150 ft |
| 3 | Rockledge Road | Vail Village | about 8,350 ft |
| 4 | Mill Creek Circle | Vail Village | about 8,200 ft |
| 5 | Spraddle Creek | North of Vail Village | about 8,550 ft |
| 6 | Booth Creek | East Vail | about 8,350 ft |

Elevations are USGS 3DEP LiDAR ground height at the pin, rounded to 50 ft. Street positions come
from Overture road names.

## The morning step: put in the prices

1. Edit `remotion/src/prices.ts`: for each neighborhood set `price` (dollars) and `year` it closed.
   Use **closed sales only**. Showing another brokerage's active listing needs its permission.
   A `null` shows "PRICE PENDING".
2. Re-render only the overlay; the 3D plate is done: `remotion/enc.sh` (needs the frames in
   `public/fr` and `src/cams.json`, which `camonly.js` writes).

If the prices happen to rise along the route, the numbers can be relabelled as a countdown.
Otherwise keep route order; the camera path is fixed geographically.

## How the 3D was made (all free public data)

- **Buildings and terrain:** USGS 3DEP LiDAR (Colorado Central Western 2016, public EPT on AWS).
  `fetch_lidar*.py` builds 1 m ground and surface models, and `lidar_prep.py` finds buildings and
  tree tops. Roofs are plane-fitted (`patch_build.py`).
- **Ground:** USDA NAIP aerial photos at 0.4 m, winterized (`winter_tex.py`, `patch_build.py`).
  Shadows are baked at a 235°/31° sun, roads are plowed, Gore Creek is part-iced.
- **Trees:** 3D spruce and aspen at every LiDAR tree top; aspen versus conifer comes from the
  autumn NAIP colour. 275k corridor trees come from `corridor_trees.py`.
- **Rendering:** `scene.html` (three.js) with `render.js` in headless Chromium. `orch.sh`
  rebalances the batches. `camonly.js` exports each frame's camera so the Remotion pins track
  the streets.

Limits: the LiDAR is from 2016, so homes built since may be missing or look like bare lots. The
house colours are procedural (timber, stone, charcoal), not each home's real facade.
