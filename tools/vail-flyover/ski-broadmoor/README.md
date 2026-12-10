# Ski Broadmoor ghost resort flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/ski-broadmoor-ghost.mp4`, Lofty thumbnail
`../output/ski-broadmoor-ghost-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area
Leader Epique Colorado". Second of the lost-ski-area series (Berthoud Pass was first). Music: an original creepy score
(`ghostmusic.py`, a variant of the Berthoud score in a new key, with a new music-box lullaby, owl hoots and swells at
each step change), muxed over the render with ffmpeg `-c:v copy`.

Ski Broadmoor ran on two chutes on Cheyenne Mountain above The Broadmoor, Colorado Springs, from 1959 to 1991, and was
known for night skiing. So this one is a **night** ghost resort, about 4.0 miles:
1. START at the old base: ride the ghost Riblet double to 7,084 ft
2. Ski Main down the big chute under the lights
3. Back up the ghost double
4. Ski North home under the lights
5. Float down to The Broadmoor for a late supper and the FINISH

The night ghost look:
- Navy night sky, a moon, dark blue-tinted ground photo and dark fog, vignette, film grain and light snowfall.
- Light poles down both chutes with glowing lamps and pools of light on the snow.
- Warm window glow on every building in Colorado Springs (from the OSM building footprints) and The Broadmoor lit up.
- Icy blue-grey "dead" ribbons for Main, North and Ski School; trees cleared off them (half-width plus 4 m).
- The ghost lift, ghost riders on every other chair, a flickering ghost hut at the old base, a tombstone
  ("R.I.P. Ski Broadmoor · 1959–1991"), and bedsheet ghost skiers (three follow the route, six lap the runs).
- Fun-fact chips, each from the sources below.

How the facts were kept real:
- coloradoskihistory.com (Lost Ski Areas: Ski Broadmoor) and Denver7's Ski Broadmoor story: 1959–1991; opening
  delayed a month in 1959 for lack of snow; summit 7,084 ft, base 6,569 ft, longest run 3/4 mile; a Riblet double
  and a tow; night skiing 7–10 pm; built by The Broadmoor hotel; the $200,000 "Phenomenal Snowman" snowmaker,
  heralded as the first of its kind west of the Mississippi; 1960s day pass $3.75; Vail took over operations in
  1988 and never made a profit; closed 1991. "If you can ski here, you can ski anywhere" is from skiers' memories.
- Location: skimap.org (38.76496, −104.84740). The two chutes are still cut into the forest in USDA NAIP photos;
  their top measures 7,066 ft on USGS 3DEP against the published 7,084 ft summit. The published 6,569 ft base lies
  about 900 m down the fall line, where there are houses today, so the base, lift line and the lower runs are
  approximate. The legend says on screen: "Lift line and runs approximate, traced from aerial photos".

Build (scratch dir `sb`, origin UTM 13N 511174/4288610, so the visible strip end sits at scene (2093, 2052)):
`newreel.py ski-broadmoor sb 513267 4290662 3600 2300 0`, `startdata.sh`, then `ghost_sb.py` (runs, lift, route,
and the cuts added to `ski_local.json`), `pipeline.sh` (texture, buildings, village, trees; `prep_sb.py` sets the
snow threshold from ground below 1,950 m), `path_sb.py` (camera), `mkghost_sb.py` (builds `sb.html` from the
template plus `ghosts_sb.js`) and `mkthumb_sb.py`. Thumbnail: `thumbr2.js`, view
`[[2500,1900,2250],[1950,1990,2060],700,[]]`, `window.GS=2`.
