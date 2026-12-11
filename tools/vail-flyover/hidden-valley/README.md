# Hidden Valley ghost resort flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/hidden-valley-ghost.mp4`, Lofty thumbnail
`../output/hidden-valley-ghost-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area
Leader Epique Colorado". Eighth of the lost-ski-area series. Music: an original creepy score (`ghostmusic.py`: low E
drone, Divide wind that peaks up top, a glassy northern-lights shimmer, the ghost shuttle's engine, two ghostly elk
bugles and a detuned music box at the end), muxed with `-c:v copy`.

Hidden Valley (Ski Estes Park) sat inside Rocky Mountain National Park along Trail Ridge Road from 1955 to 1991.
Skiers rode a shuttle bus up the road to the upper T-bar, and they remember a big elk herd crossing the ridge up top.
So this one is **northern lights and the elk herd**: a starry night with green aurora curtains over the park, a ghost
1960s shuttle bus with glowing windows climbing Trail Ridge Road, ghost T-bars with ghost riders, a ghost elk herd
walking the ridge, wind-blown snow, and the old day lodge flickering at the base. About 3.9 miles:
1. START at the old base: take the ghost ski shuttle up Trail Ridge Road
2. Ride the upper T-bar to about 11,400 feet
3. Ski Upper Main down the open bowl to the road
4. Ski Aspen home through the trees to the FINISH

How the facts were kept real:
- coloradoskihistory.com (Lost Ski Areas: Ski Estes Park) and the trail maps, photos and memories shown there; see
  `caption.md` for the list. The 1971-77 chair is told in a fact chip, not drawn.
- Location: USGS GNIS Hidden Valley (Larimer County), USDA NAIP and USGS 3DEP. Base parking measures 9,404 ft
  (published 9,400); top of the upper T-bar line 11,432 ft (published 11,400). On-screen elevations say "about".
- Lift lines and runs are laid out from the old cuts and the 1990 trail map, and the legend says so: "Lift lines and
  runs approximate: the old cuts have grown in. Ghosts, elk and northern lights illustrative". The shuttle follows
  Trail Ridge Road from the road data; the short link from the base to the road is approximate.

Build (scratch dir `hv`, origin UTM 13N 442217/4469599): `newreel.py hidden-valley hv 444310 4471651 3450 2700 0`
(prep `low=e<2900`), `startdata.sh`, then `ghost_hv.py` (pixels in a 2000×1320 NAIP crop, -105.69..-105.65,
40.3738..40.4002), `pipeline.sh` (tree-free box 2030,1990,2160,2110), `clear_hv.py` (trees off runs, lift lines and the
base), `path_hv.py`, `mkghost_hv.py` (built from the Geneva Basin look plus `ghosts_hv.js`; aurora is a ring of
folded ribbon meshes around the camera, stars are points, the headlight glow is a camera-facing plane because sprites
did not draw in this renderer; T-bars get hangers and riders instead of chairs) and `mkthumb_hv.py`
(view P=(350,520,3560), T=(-200,1300,3650), frame 1050).
