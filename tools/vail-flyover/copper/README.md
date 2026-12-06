# Copper Mountain: Top to bowl to village — 45-second all-winter reel

This reel uses the same format as the Beaver Creek village-to-village reel (`../beaver-creek-villages/`). It has numbered steps, a red ski line, gold chairlifts with moving chairs, and labeled runs and villages. The forests are snow-loaded.

## The route

The route uses real lifts and runs (OpenSkiMap), about 8 km (5 miles):

1. **Super Bee**, out of East Village to the top (2.6 km, up to 3,656 m / about 12,000 ft on USGS terrain)
2. **Drop into Copper Bowl** (1.4 km)
3. **Resolution**, back to the top (1.3 km)
4. **Ski the front side down to Center Village** (2.7 km)

## Data

Everything is free and public. Scene coordinates are in metres from UTM 13N (360123, 4380285).

| What | Source | Script |
|---|---|---|
| Terrain | USGS 3DEP: 10 m detail (E 33000..47000, N -15500..-1500) and 20 m backdrop | `fetch_cu.py` |
| Mountain look | USDA NAIP painted to winter, with forests frosted by `../beaver-creek-villages/frost.py` | `prep_cu.py` |
| Villages | NAIP at about 0.6 m plus its near-infrared band | `mkvillage.py` |
| Buildings and roads | Overture Maps | `roads.py`, `mkbld.py` |
| Creeks | OpenStreetMap | — |
| Runs and lifts | OpenSkiMap, Copper Mountain runs only | — |

## Files

- `route_cu.py`: traces the route.
- `path_cu.py`: holds the camera keys.
- `cu.html`: the scene.

## Branding

There are no credit lines. "Charles Harrison - Epique Realty Vail" stays on screen throughout.
