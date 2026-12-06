# Winter Park winter flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/winter-park-winter.mp4`, Lofty thumbnail `../output/winter-park-thumbnail.jpg`,
caption in `caption.md`.

Route (7.4 mi, all real lifts and runs from OpenSkiMap):
1. START at Winter Park Village: The Gondola up to Sunspot, 10,692 ft (USGS 3DEP at the top station)
2. Ski Outhouse and Mary Jane to the Mary Jane base
3. Super Gauge Express to the top of Mary Jane, 11,220 ft
4. Ski Whistlestop and Village Way home to the FINISH at Winter Park Village

Built from the corrected Steamboat pipeline (`../steamboat/`). Scene metres from UTM 13N (432660, 4413320): the origin
was chosen so the gondola base sits at the same scene point as Steamboat's Gondola Square (2093, 2052), so the DEM
grid (`zb()`), village tiles and the base-area building uplift all carry over unchanged. Elevation thresholds in
`prep_wp.py` were raised for the higher valley floor (built-up/valley below 2,900 m, treeline 3,480 m).
Village Way is split into pieces in OpenSkiMap, so `route_wp.py` chains them in order (`('Village Way',2)`, then `0`).

Steps: `extract.py` → `fetch_wp.py` → `roads.py` (unset `AWS_*`) → `pipeline.sh` (prep, buildings, village, trees)
→ `route_wp.py` → `runlbl.py` → `path_wp.py` → `SCENE=wp.html node render.js 0 700 1 fr` (three batches).
