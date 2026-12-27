# Whitefish winter flyover reel (EpiVail, Montana Top 5 #2)

70 s, 1080×1920, 30 fps. Output: `../output/whitefish-winter.mp4`, Lofty thumbnail `../output/whitefish-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Built with the Taos quality fixes (`../taos/README.md`): trail-map run labels (dropped road, pond, lift and unnamed
entries plus two misspellings: Snow Making Ponds, Swift Creek Express, Unnamed Cat Track, No Name, NBC, Fault 2,
Fault 3, Caribou Cut-Across, Inside Road, Outside Road, Alpinglow Alley, Chipmonk), forest threshold 0.40,
village NDVI cut 0.12 (57,721 village trees), chase camera, map card (Whitefish, Missoula, Great Falls, Billings).
Overviews look almost straight down from the south, since the north-side leg hides behind the summit from a low angle.

Route (5.8 mi, real lifts and runs, OpenSkiMap `Whitefish Mountain Resort`; both ski legs pass `../downhill_check.py`):
1. START at the base: Chair 1 Big Mountain Express up to 6,762 ft (USGS 3DEP at the top station)
2. Ski Gray Wolf down the north side to Chair 7 (5 of 208 points off the run network)
3. Chair 7 Big Creek Express back up to 6,768 ft
4. Ski Toni Matt home to the FINISH (10 of 184 off)

UTM 11N (origin 693441, 5371423; roads transform 26911). OpenSkiMap input is the Montana extract `mt_lifts`/`mt_runs`.
Village texture blended into the snow with `../fixv.py`. Thumbnail: cam (6900,3200,4700), target (2750,3700,1850), looking west over Whitefish Lake.
