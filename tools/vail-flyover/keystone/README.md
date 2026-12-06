# Keystone: Three peaks, one mountain — 45-second all-winter reel with 3D forest

This reel uses the same format as the Beaver Creek, Copper and Breckenridge reels. It is the first to have **realistic 3D trees**.

## The 3D trees

- **Model:** each tree is a snow-loaded spruce built in Three.js (`spruce.js`). It has five tiers of branches, with snow on the upper face of each tier and dark needles at the rims. Each tree has its own height, width, lean and tint.
- **Placement:** about 74,000 trees stand in the real timber along the flight path, placed from the USDA NAIP forest mask (`mktrees.py`). About 118,000 more stand in the village area, placed from NAIP's near-infrared band (`mkvillage_k.py`).
- **Drawing:** trees are grouped into 600 m tiles. Each tile fades in within about 3 km of the camera, so wide shots blend into the painted forest.

## The route

The route uses real lifts and runs (OpenSkiMap), about 8.5 km (5.3 miles):

1. **River Run Gondola**, to the top of Dercum Mountain (2.9 km)
2. **Outpost Gondola**, over to North Peak (2.2 km)
3. **Ski down to the Outback** (1.6 km)
4. **Outback Express**, into The Outback (1.7 km, to 3,638 m)

## Files

- Terrain and photos are shared with A-Basin (`fetch_kab.py`, `prep_kab.py`, detail area E 54000..69000, N -5000..11000).
- `route_kab.py` traces both routes. `path_kab.py ks` writes the camera path.

## Branding

There are no credit lines. "Charles Harrison - Epique Realty Vail" stays on screen throughout.
