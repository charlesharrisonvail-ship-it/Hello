# Telluride: Main Street to 12,506 feet and home — 60-second all-winter reel with 3D forest

Same house format as `keystone/` (3D snow-loaded spruce, winterized NAIP town, trail-map run labels), plus the
clarity features from `dream-connection/`: full-route overview at open and close, a START & FINISH pin, a moving
head marker and a "Mile X of 9.1" progress bar. It runs 60 s (1,800 frames) because the route is 9.1 miles.

## The route (real lifts and runs, OpenSkiMap; 14.7 km / 9.1 mi)

1. **Free gondola** from Telluride over San Sophia station down to Mountain Village (Gondola Lines 1 and 2)
2. **Village Express**, ski Boomerang to **Polar Queen Express**
3. Ski over to **Gold Hill Express**, Majestic to **Revelation Lift** (top 3,812 m = 12,506 ft, USGS 3DEP)
4. Ski **See Forever** and **The Plunge**, then Lower Plunge, Bailout and Mine Shaft home to town

## Coordinates

This reel uses its own origin: scene metres east/north of **UTM 13N (250000, 4200000)**, not the Vail origin.
Detail extent D = (-3500, -4500, 8788, 7788), 10 m DEM and 2 m NAIP; backdrop (-18000, -20000, 22000, 20000).

## Pipeline

`extract.py` → `fetch_tel.py` → `roads.py` (unset `AWS_*`) → `mkbld.py` → `route_tel.py` → `path_tel.py` →
`pipeline.sh` (prep_tel, mkvillage_tel, mktrees) → render `tel.html` with `render.js` (three batches of 600,
about 2 s a frame) → encode with music `atrim=58:118`. Thumbnail: `thumb.html` + `thumbr.js`.
The scene needs `node_modules` (three.js) beside it; link it with a path relative to the scene folder.
