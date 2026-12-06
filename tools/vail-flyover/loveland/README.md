# Loveland winter flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/loveland-winter.mp4`, Lofty thumbnail `../output/loveland-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Route (4.7 mi, real lifts and runs from OpenSkiMap):
1. START at Loveland Basin: Chet's Dream up to 11,870 ft (USGS 3DEP at the top station)
2. Ski Cat Walk and Mambo over to Lift 9
3. Lift 9 up to 12,684 ft on the Continental Divide (USGS 3DEP at the top station)
4. Ski Rookie Road, Creek Trail, Tango Road and Home Run home to the FINISH, then a slow roll over the base

Made with `../newreel.py` (clones the Purgatory scripts with a new origin) and `../scenetext.py` (`text.json`).
Scene metres from UTM 13N (420927, 4390566), so the Chet's Dream base sits at the shared scene point (2093, 2052).
Thresholds in `prep_lv.py`: built-up below 3,360 m, treeline 3,600 m.
