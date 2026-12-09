# Berthoud Pass ghost resort flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/berthoud-pass-ghost.mp4`, Lofty thumbnail
`../output/berthoud-pass-ghost-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area
Leader Epique Colorado". First of the lost-ski-area series. Music: an original creepy score (`ghostmusic.py`: low drone, wind, theremin,
music-box lullaby, swells at each step change), not Eternal Hope; muxed over the render with ffmpeg `-c:v copy`.

Berthoud Pass ran lifts from 1937 (rope tow) to the 2000–01 season. The reel skis it as a ghost resort, about 3.4 miles:
1. START at the old lodge site: ride the ghost of the Mines Peak triple to about 12,000 ft
2. Ski Highway to Hell down Hell's Half Acre to U.S. 40
3. Hitch the ghost shuttle up U.S. 40, then ride the ghost Frontier quad
4. Ski the West Side home to the FINISH at the old lodge site

The ghost look:
- A grey-dusk sky, heavier fog, desaturated ground photo, a vignette, film grain and light snowfall.
- Every old run as an ash-grey "dead" ribbon. Trees were cleared off the ribbons in `ftrees_bp.json` and
  `vtrees_bp.json` (half-width plus 4 m).
- Translucent ghost lifts with pale chairs and bedsheet ghosts riding every other chair.
- A flickering, see-through ghost of the 1949 lodge and a tombstone ("R.I.P. Berthoud Pass Ski Area · 1937–2001").
- Bedsheet ghost skiers in retro gear: a red stocking cap, blue goggles, a green headband, long wooden skis and one
  snowboarder. Three follow the route leaving pale tracks; nine more lap the dead runs.
- Fun-fact chips, one per stretch, each from the sources below.

How the facts were kept real:
- History: coloradoskihistory.com (Lost Ski Areas: Berthoud Pass) and skier72.ca. Rope tow February 7, 1937; double
  chair 1947; lodge 1949, demolished June 2005; $15 lift ticket in 1987; 653 inches in 1983; first Colorado area to
  allow snowboarding. The 1989 Borvig lifts were sold after closing: Mines Peak triple to Mad River Mountain, Ohio;
  Frontier quad to Berkshire East, Massachusetts. "One of Colorado's first" because "first" is debated.
- There is no OpenStreetMap or OpenSkiMap data for the old area, so `ghost_bp.py` places lifts and runs from the
  old trail maps (Hell's Half Acre, East Side), NAIP aerial cuts and USGS 3DEP terrain. The Mines Peak top works
  out to 12,024 ft against the published 12,015 ft summit, and the Frontier top to 11,953 ft, so the reel says "about".
  The legend says on screen: "Lift lines and runs approximate, from old trail maps".
- The trail map was looked at for placement only and is not redistributed.

Build (scratch dir `bp`, origin UTM 13N 431336/4403608, so the pass sits at scene (2093, 2052)):
`newreel.py berthoud-pass bp 433429 4405660 3600 3500 3600`, `startdata.sh`, then `ghost_bp.py` (runs, lifts,
route, and the cuts added to `ski_local.json`), `pipeline.sh` (texture, buildings, village, trees),
`path_bp.py` (camera: a fixed offset from the route head that blends between steps), `mkghost.py` (builds
`bp.html` from the template plus `ghosts.js`) and `mkthumb.py` (thumbnail scene). Thumbnail: `thumbr2.js`, view
`[[1723,2180,3715],[1433,2510,3600],1600,[]]` (camera, target, ghost frame), `window.GS=2`.
