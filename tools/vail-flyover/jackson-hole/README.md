# Jackson Hole winter flyover reel (EpiVail, Wyoming Top 5 #1)

70 s, 1080×1920, 30 fps. Output: `../output/jackson-hole-winter.mp4`, Lofty thumbnail
`../output/jackson-hole-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Built with the Taos quality fixes (`../taos/README.md`): trail-map run labels (dropped "Solitude Traverse, Teton
Traverse", a doubled OSM name), forest threshold 0.40 (0.34 left the lower mountain thin against the NAIP aerial;
56,132 corridor trees, 3,814 in Teton Village, village NDVI cut 0.12), chase camera, map card (Jackson Hole, Casper,
Laramie) and one light sweep into the closing card. Overviews look west from high above Teton Village.

Route (8.6 mi, real lifts and runs, OpenSkiMap `Jackson Hole Mountain Resort`; both ski legs pass `../downhill_check.py`):
1. START in Teton Village: the Aerial Tram up to 10,399 ft (USGS 3DEP at the top station)
2. Ski Rendezvous Bowl and the Rendezvous Trail down to the Sublette Quad (4 of 191 points off the run network)
3. Sublette Quad up to 9,893 ft
4. Ski Laramie and the South Pass Traverse home to the FINISH (8 of 442 off)

UTM 12N (origin 511801, 4824026). OpenSkiMap input is the Wyoming extract `wy_lifts`/`wy_runs`.
Gotcha: the route script ported from Sandia carried a hard-coded UTM 13 transform for roads; fixed to 26912.
