# Crested Butte winter flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/crested-butte-winter.mp4`, Lofty thumbnail
`../output/crested-butte-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Route (5.4 mi, real lifts and runs from OpenSkiMap):
1. START at the base: Silver Queen Express up to 11,443 ft (USGS 3DEP at the top station)
2. Ski Silver Queen Road down to Paradise Express
3. Paradise Express up to 11,125 ft
4. Ski Upper Ruby Chief, Upper Park and Lower Twister home to the FINISH, then a slow roll over the base

The two descents are least-cost paths over the run network (`route(..., off=30)`), and `route_cb.py` prints which named
runs each one follows; the labels name the runs it follows most. Chaining named runs here tangled near the summit.
Scene metres from UTM 13N (327471, 4305353), so the Silver Queen base sits at the shared scene point (2093, 2052).
Thresholds in `prep_cb.py`: built-up below 3,010 m, low snow below 3,400 m, treeline 3,560 m.

`extract.py` reads `co_lifts.geojson` / `co_runs.geojson`, Colorado-only cuts of the OpenSkiMap files; the 850 MB
world file ran the container out of memory while another reel rendered. `getall.sh` retries missing NAIP tiles.
