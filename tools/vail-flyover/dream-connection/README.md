# Breckenridge to Arrowhead: the dream connection (concept flyover)

A 45-second all-winter flyover of an imagined one-day ski trip from Breckenridge to Arrowhead, about 40 miles (64.9 km). Of that, 15.8 miles are **dream gondolas**, drawn in cyan and labeled "Dream gondola". Everything else is real.

Scene coordinates are metres east and north of UTM 13N (360123, 4380285).

## The four steps

1. **Breckenridge.** BreckConnect Gondola, Colorado SuperChair, a chair and Imperial SuperChair, up to 12,848 ft (USGS 3DEP at the lift top). Then a dream gondola over the Tenmile Range to the top of Copper's Resolution lift.
2. **Copper.** Ski to Center Village, then a dream gondola over Vail Pass to Blue Sky Basin (the top of Pete's Express).
3. **Vail to Beaver Creek.** Ski Blue Sky to Tea Cup Express and ride it up. Ski the ridge to Eagle's Nest, then take the Minturn Mile (a real backcountry route). The dream gondolas from `../connect/` carry you to Beaver Creek, then ski down to the village.
4. **Beaver Creek to Arrowhead,** on lifts and runs that exist today: Strawberry Park Express, Bachelor Gulch Express, then ski to Arrowhead.

## Pipeline

All scripts run from the scratch folder.

1. `extract.py`: pulls corridor lifts and runs out of OpenSkiMap.
2. `fetch_dream.py`: downloads USGS 3DEP terrain (20 m corridor and 50 m backdrop), 72 NAIP tiles at 2 m, and NAIP backdrop tiles.
3. `roads.py`: Overture buildings. `mkbld.py` turns them into scene buildings.
4. `prep_dream.py`: winter textures, tiled with margins and one shared forest threshold so the tiles don't show seams. It smooths the hillshade and frosts the timber. `wide.py` makes the backdrop.
5. `route_dream.py`: traces the route.
6. `mktrees.py`: places 264k snow-loaded 3D spruce within 800 m of the route.
7. `path_dream.py`: builds the camera path. The camera aims at the head of the line as it draws in.
8. `dream.html`: the Three.js scene, built from `../keystone/ks.html`.

The lift-tower solver gives up after 60 tries per span so the long dream spans don't hang.
