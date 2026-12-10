# Conquistador ghost resort flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/conquistador-ghost.mp4`, Lofty thumbnail
`../output/conquistador-ghost-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area
Leader Epique Colorado". Third of the lost-ski-area series. Music: an original creepy score (`ghostmusic.py`, a
lower-key variant of the Berthoud score with howling wind and a new lullaby), muxed over the render with `-c:v copy`.

Conquistador ran above Westcliffe in the Sangre de Cristo Mountains from 1978 to 1988, and once more as Mountain
Cliffe in 1992–93, when a windstorm blew the snow off and it closed early. So this one is a **windstorm** ghost
resort: grey sky, snow driven sideways, ghosts leaning into the wind. About 2.5 miles:
1. START at the old base lodge (Hermit Basin today): ride the ghost summit chair to about 9,900 ft
2. Ski down the middle of the mountain, back to the base
3. Ride the ghost south chair up the wide strip
4. Ski the south strip home to the FINISH

How the facts were kept real:
- coloradoskihistory.com (Lost Ski Areas: Conquistador) and hermitbasin.com; see `caption.md` for the list.
- Location: the Hermit Basin address (1699 Camino Drive, Westcliffe). The run cuts still show in USDA NAIP photos;
  `ghost_cq.py` traces runs and lift lines from a 1750×1530 NAIP crop (-105.600..-105.580, 38.108..38.122).
  The base measures 8,901 ft on USGS 3DEP (published 8,900). The summit chair's top measures about 9,935 ft
  against the published 10,100 ft summit, so the reel says "about 9,900 feet".
- The 1985 trail map shows a long chair from the base to the summit and a second chair to the south; it was
  looked at for placement only and is not redistributed. Run names on it are unreadable, so none are shown, and
  the chairs are called "summit chair" and "south chair". The legend says on screen: "Lift lines and runs
  approximate, traced from aerial photos".

Build (scratch dir `cq`, origin UTM 13N 446715/4216932, so the old base lodge sits at scene (2093, 2052)):
`newreel.py conquistador cq 448808 4218984 3600 2800 2500`, `startdata.sh`, then `ghost_cq.py`, `pipeline.sh`,
`path_cq.py`, `mkghost_cq.py` (template plus `ghosts_cq.js`) and `mkthumb_cq.py`. Thumbnail: `thumbr2.js`, view
`[[2550,2150,3000],[1650,1800,2840],800,[]]`, `window.GS=2`.
