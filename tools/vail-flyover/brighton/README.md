# Brighton winter flyover reel (EpiVail, Utah Top 10 #7)

70 s, 1080×1920, 30 fps. Output: `../output/brighton-winter.mp4`, Lofty thumbnail `../output/brighton-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Route (4.7 mi, real lifts and runs from OpenSkiMap, Brighton's own `skiAreas`):
1. START at the base: Great Western Express up to 10,449 ft (USGS 3DEP at the top station)
2. Ski Elk Park and Golden Needle over to the Snake Creek base
3. Snake Creek Express up to 10,138 ft
4. Ski Sunshine and Scout home to the FINISH at the base

Built from the Powder Mountain scripts (UTM 12N, origin 448662, 4492397; base at scene 2093, 2052). Changes:
`prep_brt.py` takes the low-snow cut as `max(2000, 10th percentile)` because the whole DEM sits above 1,800 m and the
old fixed cut left an empty array; `mkvillage_brt.py` blurs only buildings and roads into the village patch, which
removed a dark square seen in wide shots. Camera follows from the northwest (`followF` offset -700, 800); the close
comes in from the north-northwest with the closing title "Brighton, Utah." over "Two express lifts · 4.7 miles".
