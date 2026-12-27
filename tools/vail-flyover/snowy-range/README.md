# Snowy Range winter flyover reel (EpiVail, Wyoming Top 5 #4)

70 s, 1080×1920, 30 fps. Output: `../output/snowy-range-winter.mp4`, Lofty thumbnail
`../output/snowy-range-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Built with the Taos quality fixes (`../taos/README.md`): trail-map run labels (dropped the road and terrain-park names
"Med Bow Ski Area Road", "Ski Area Spur Road", "Medicine Bow Terrain Park"), forest threshold 0.40 (checked against
NAIP: dense timber with cut runs; 9,332 corridor trees, 14,326 at the base, village NDVI cut 0.12), chase camera, map
card (Snowy Range, Jackson, Casper; Laramie left off, too close to the pin; the resort label sits above its dot because
the resort is near the state line) and one light sweep into the closing card. The ski area spreads east-west, so the
overviews look west along it from high in the east.

Route (3.3 mi, real lifts and runs, OpenSkiMap `Snowy Range`; both ski legs pass `../downhill_check.py`):
1. START at the base: the Virginian Lift up to 9,613 ft (USGS 3DEP at the top station)
2. Ski Upper Drifter, Great Escape and Lower Drifter down to Sundance (1 of 190 points off the run network)
3. Sundance Lift up to 9,367 ft
4. Ski Round Up and Pioneer home to the FINISH (3 of 75 off)

UTM 13N (origin 398991, 4575211); the roads transform in `route_sr.py` is 26913 (the Jackson-area scripts use 26912).
OpenSkiMap input is the Wyoming extract `wy_lifts`/`wy_runs`.
