# Snowbasin winter flyover reel (EpiVail, Utah Top 10 #3)

70 s, 1080×1920, 30 fps. Output: `../output/snowbasin-winter.mp4`, Lofty thumbnail `../output/snowbasin-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Route (7.7 mi, real lifts and runs from OpenSkiMap, names matched to Snowbasin's own `skiAreas`, operating lifts only):
1. START at the base of the Needles Gondola: Needles Express Gondola up to 8,707 ft (USGS 3DEP at the top station)
2. Ski Needles' Way, Strawberry Traverse, Main Street and Lower Main Street to the Strawberry base
3. Strawberry Express Gondola up to 9,209 ft
4. Ski Porcupine Traverse, Needles Run and City Hall home to the FINISH

Built from the Snowbird scripts (UTM 12N, origin 426007, 4560898; `newreel.py` with `EPSG=26912`). Both lifts are
gondolas (`gondola=True`, legend "Gondola"). The camera views the mountain from the northeast, the way the base
faces; the Strawberry climb uses `follow2`, the two descents `followF`. The base lodge is labelled only as the
gondola base: no building name is in the open data. ~48,000 corridor spruce + ~20,000 village trees.
