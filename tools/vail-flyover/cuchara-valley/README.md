# Cuchara Valley ghost resort flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/cuchara-valley-ghost.mp4`, Lofty thumbnail
`../output/cuchara-valley-ghost-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area
Leader Epique Colorado". Fourth of the lost-ski-area series. Music: an original score (`ghostmusic.py`, a variant of
the Berthoud score) that is creepy until the route reaches Lift 4, then turns warm and major; muxed with `-c:v copy`.

Cuchara Valley ran near the Spanish Peaks in Huerfano County, on and off from 1981 to 2000, under owner after owner.
In 2025 volunteers got Lift 4 licensed again. So this one is the **ghost resort that came back to life**: the upper
mountain stays grey and dead, with ghosts lapping the old runs, and when the route drops to Lift 4 the colour floods
back in (sky, fog, light), real skiers in bright jackets take over and the chairs carry living riders. About 2.3 miles:
1. START: ride the ghost of Chair 3, the old main lift, to about 10,700 ft
2. Ski the dead upper runs, closed since 2000
3. Down to Lift 4… wait. It's ALIVE?!
4. Ride Lift 4, rebuilt by volunteers, to the FINISH

How the facts were kept real:
- coloradoskihistory.com (Lost Ski Areas: Cuchara) and The Colorado Sun (Dec 25, 2025), checked against
  cucharamountainpark.org; see `caption.md` for the list.
- Location: GNIS and USDA NAIP. The run cuts still show from the air; `ghost_cv.py` traces runs and lift lines from a
  1750×1320 NAIP crop (-105.140..-105.115, 37.337..37.352). On USGS 3DEP the base measures 9,247 ft (published 9,248)
  and the top of the long straight cut 10,752 ft (summit published 10,810), so the reel says "about 10,700 feet".
- Chair 3 is named as the main lift by coloradoskihistory.com. The long straight cut from the base to the ridge is
  taken to be it. Lift 4 climbs about 270 vertical feet (Colorado Sun); the line drawn from the base lodge up to
  about 9,510 ft fits that, but it is marked "line approximate" on screen. Run names are not known for these cuts, so
  none are shown. The legend says: "Lift lines and runs approximate, traced from aerial photos".

Build (scratch dir `cv`, origin UTM 13N 486950/4131499, so the base lodge sits at scene (2093, 2052)):
`newreel.py cuchara-valley cv 489043 4133551 3600 3000 2700`, `startdata.sh`, then `ghost_cv.py`, `pipeline.sh`
(tree-free box 1990,1960,2250,2200), tree clearing along the runs and lift lines, `path_cv.py`, `mkghost_cv.py`
(template plus `ghosts_cv.js`) and `mkthumb_cv.py`. Thumbnail: `thumbr2.js`, view
`[[2700,2300,3300],[1500,1500,3000],1000,[]]`, `window.GS=2`.
