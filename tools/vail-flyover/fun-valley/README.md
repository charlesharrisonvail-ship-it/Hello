# Fun Valley ghost resort flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/fun-valley-ghost.mp4`, Lofty thumbnail
`../output/fun-valley-ghost-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area
Leader Epique Colorado". Fifth of the lost-ski-area series. Music: an original creepy score (`ghostmusic.py`, a
variant of the Berthoud score with a wonky minor calliope waltz that drifts out of tune and winds down), muxed with
`-c:v copy`.

Fun Valley was a little foothills ski hill on Deer Mountain, off Deer Creek Canyon Road near Homewood Park, from 1965
to 1970. Its runs were named after fairground rides (Carousel, Twister, Tumble Bug, Scooter) and floodlights kept it
open until 10 p.m. So this one is a **haunted fun park at dusk**: purple-orange sky, floodlights that buzz, flutter
and cut out along every run, porch lights in the canyon homes, and a ghost carousel turning at the base. About 1.0 mile:
1. START at the old base: ride the ghost Sky Ride, a single chair from Arapahoe Basin
2. Ski the north side down under the floodlights
3. Grab a ghost platter: Platter Party, 1,060 feet up
4. Ski home to the FINISH. The carousel never stops.

How the facts were kept real:
- coloradoskihistory.com (Lost Ski Areas: Fun Valley), the 1970 brochure and trail map shown there, and the Rocky
  Mountain News (June 10, 1995); see `caption.md` for the list.
- Location: GNIS (Deer Mountain summit, Murphy Gulch, Homewood Park) and USGS 3DEP. The newspaper's 7,293-ft top
  measures 7,292 ft; its west face drops 592 ft to Murphy Gulch Road, matching the published "about 600 feet". The
  platter line was placed where 1,060 ft of length gains about 230 ft (it measures 214 ft).
- Oak brush has overgrown the runs, so the cuts barely show in NAIP. Runs and lift lines are laid out on the west face
  and the legend says so: "Lift lines and runs approximate: the old cuts have grown over. Ghosts and carousel
  illustrative". Run names are listed in a fact chip, not placed on runs.
- Note: the NAIP/3DEP export widens a non-square bbox to square pixels; `ghost_fv.py` uses the returned extent
  (-105.218..-105.178, 39.5305..39.5695).

Build (scratch dir `fv`, origin UTM 13N 480944/4375205): `newreel.py fun-valley fv 483037 4377257 3600 2300 0`
(prep `low=e<1960`), `startdata.sh`, then `ghost_fv.py`, `pipeline.sh` (tree-free box 1990,1790,2170,1920), tree
clearing along the runs, lift lines, carousel and lodge, `path_fv.py`, `mkghost_fv.py` (template plus `ghosts_fv.js`,
built from the Ski Broadmoor night look) and `mkthumb_fv.py`.
