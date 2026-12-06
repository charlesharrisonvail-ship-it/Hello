# Beaver Creek: Ski Village to Village — 45-second all-winter reel

This reel follows the format of the viral Vail-to-Beaver Creek reel (`../connect/`): numbered steps, a red ski line drawn in as the camera travels, gold chairlifts with moving chairs, and labeled runs and villages. It is entirely in winter. The forests are snow-loaded rather than dark summer green.

## The route

The route uses real lifts and runs (OpenSkiMap), about 10.7 km (6.6 miles):

1. **Strawberry Park Express**, out of Beaver Creek Village (2.0 km)
2. **Ski down to Bachelor Gulch Village**, on marked runs (3.4 km)
3. **Bachelor Gulch Express**, back up the mountain (1.8 km)
4. **Ski into Arrowhead Village**, on marked runs (3.4 km)

## Files

| File | What it does |
|---|---|
| `frost.py` | Turns dark timber in the winter textures into snow-loaded forest. It runs on the Beaver Creek textures from `../beaver-creek/`. |
| `route_bw.py` | Traces the ski legs as least-cost paths on USGS terrain, kept on OpenSkiMap runs. Lift legs are straight. |
| `path_bw.py` | Holds the camera keys (1,350 frames) and checks ground clearance. |
| `bw.html` | The scene. |

## Render

From a scratch folder holding the Beaver Creek data with frosted textures, run:

`SCENE=ski/bw.html node render.js 0 1350 1 frames`

There are no credit lines. "Charles Harrison - Epique Realty Vail" stays on screen throughout.
