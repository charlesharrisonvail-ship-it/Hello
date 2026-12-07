# Silverton Mountain winter flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/silverton-winter.mp4`, Lofty thumbnail `../output/silverton-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Silverton has one chairlift, so the reel takes two laps (3.9 mi, real lift and runs from OpenSkiMap):
1. START at Silverton's base: the chairlift up to 12,070 ft (USGS 3DEP at the top station)
2. Ski Tiger #3 and the ski trail to base
3. The chairlift again
4. Ski Dolores home to the FINISH

The chair has no name in OpenSkiMap, so the reel calls it "the chairlift" rather than guess. `route_sv.py` takes it
as the area's only non-carpet lift. Made with `../newreel.py` and `../scenetext.py`. Scene metres from UTM 13N
(263458, 4194271), so the chair base sits at the shared scene point (2093, 2052). The thumbnail draws the overview route
16 m wide instead of 30. Thumbnail view `[[900,4300,4900],[2650,1500,3500]]`.
