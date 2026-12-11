# Geneva Basin ghost resort flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/geneva-basin-ghost.mp4`, Lofty thumbnail
`../output/geneva-basin-ghost-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area
Leader Epique Colorado". Seventh of the lost-ski-area series. Music: an original creepy score (`ghostmusic.py`: low C
drone, wind, fire crackle and roar that swell near the lodge, a funeral bell, and a theremin "phoenix" line that keeps
climbing and falling back), muxed with `-c:v copy`.

Geneva Basin sat on Guanella Pass from 1963 (as Indianhead) to 1984. An empty chair fell from the Duck Creek cable in
1984 and the state shut it; the 1985 owners' Phoenix triple never got chairs; in 1993 the Forest Service burned the
lodge. So this one is **the night the lodge burned**: dark sky with an ember-red horizon, flames, smoke and embers
rising from a ghost lodge at the base, ghost chairs on Duck Creek and Sundance, the bare rust towers and top bullwheel
of the Phoenix triple, and ash-grey snow. About 2.5 miles:
1. START at the old base: ride the ghost Duck Creek chair to the summit
2. Ski the long run down to the Sundance chair
3. Ride Sundance back up: the 1974 double that replaced a T-bar
4. Ski home to the FINISH, where the lodge burned in 1993

How the facts were kept real:
- coloradoskihistory.com (Lost Ski Areas: Geneva Basin) and the magazine page and brochure shown there; see
  `caption.md` for the list.
- Location: USDA NAIP and USGS 3DEP south of Guanella Pass. The trail cuts still show through the spruce. The top knob
  measures 11,763 ft (published 11,750); the base clearing by the road measures about 10,800 ft and the low end of the
  trails about 10,600 ft (published base 10,500). On-screen elevations say "about".
- Lift lines and runs come from the cuts and the legend says so: "Lift lines and runs approximate: the old cuts have
  grown in. Ghosts and fire illustrative". The Phoenix line is drawn parallel to Duck Creek and to its right, as the
  history describes. Run names are not placed on runs.
- The area's ghost story (a worker killed building the lift) is left out on purpose.

Build (scratch dir `gb`, origin UTM 13N 435539/4378078): `newreel.py geneva-basin gb 437632 4380130 3500 2900 0`
(prep `low=e<3150`), `startdata.sh`, then `ghost_gb.py` (pixels in a 1400×1300 NAIP crop, -105.7375..-105.7165,
39.5515..39.5710), `pipeline.sh` (tree-free box 2030,1960,2150,2090), `clear_gb.py` (trees off runs, lift lines and the
base), `path_gb.py`, `mkghost_gb.py` (template plus `ghosts_gb.js`, built from the Fun Valley look; fire, smoke and
moon are camera-facing planes because sprites did not draw in this renderer) and `mkthumb_gb.py`.
