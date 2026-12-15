# Alta winter flyover reel (EpiVail, Utah Top 10 #1)

70 s, 1080×1920, 30 fps. Output: `../output/alta-winter.mp4`, Lofty thumbnail `../output/alta-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Route (5.4 mi, real lifts and runs from OpenSkiMap, names matched to Alta's own `skiAreas` so Snowbird's are ignored):
1. START at the base of Collins: Collins up to 10,367 ft (USGS 3DEP at the top station)
2. Ski Devil's Way, Razor Back and Rollercoaster down to Albion Basin
3. Sugarloaf up to 10,548 ft
4. Ski East Baldy Traverse, High Main Street, Main Street, Strawberry, Meadow and Corkscrew home to the FINISH

First Utah reel. Scene metres from **UTM 12N** (444407, 4491048): `EPSG=26912 python3 newreel.py alta al 446500 4493100
3250 2750 2000 <work>`. OpenSkiMap filtered to the Wasatch into `ut_lifts.geojson` / `ut_runs.geojson`.
The mountain lies south of the canyon road, so the opening looks south from high over Little Cottonwood and the close
pulls back to the south over the ridge.

Utah's NAIP photo is a **winter** image (snow on the ground), so the summer green-timber test found almost no forest.
`prep_al.py` (detail texture) instead finds timber as clusters of dark specks against the local snow, and
`mkvillage_al.py` finds conifers as dark spots on snow; the village patch is only blended in around buildings, roads
and trees so it does not show as a bright square. Result: ~11,000 corridor spruce + ~320 village trees.
Thresholds: treeline 3,250 m, built-up below 2,750 m, low snow below 2,300 m.
