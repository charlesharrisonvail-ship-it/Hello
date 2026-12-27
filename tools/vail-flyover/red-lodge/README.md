# Red Lodge Mountain winter flyover reel (EpiVail, Montana Top 5 #4)

70 s, 1080×1920, 30 fps. Output: `../output/red-lodge-winter.mp4`, Lofty thumbnail `../output/red-lodge-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Built with the Taos quality fixes (`../taos/README.md`): trail-map run labels (dropped "#4 Road" and "HFNT"),
forest threshold 0.40, village NDVI cut 0.12, chase camera, map card (Red Lodge, Missoula, Great Falls, Helena;
Billings sat on top of the Red Lodge label). Overviews look southwest from above the base area.

Route (3.1 mi, real lifts and runs, OpenSkiMap `Red Lodge Mountain`; both ski legs pass `../downhill_check.py`):
1. START at the base: the Triple Chair up to 8,510 ft (USGS 3DEP at the top station)
2. Ski Tipi Trail over to Grizzly Peak (1 of 19 points off the run network)
3. Grizzly Peak up to 9,370 ft
4. Ski Lazy M home to the FINISH (the last stretch runs down Lodge Trail and Little Forest; 6 of 149 off)

UTM 12N (origin 628579, 5003493). OpenSkiMap input is the Montana extract `mt_lifts`/`mt_runs`.
Village texture blended into the snow with `../fixv.py`. Thumbnail: cam (-900,4100,4500), target (1350,1350,2450), looking southeast.
