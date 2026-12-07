# Heli-skiing Telluride flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/helitrax-winter.mp4`, Lofty thumbnail `../output/helitrax-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

A heli-ski day in the style of Telluride Helitrax (based at The Peaks Resort, Mountain Village), about 18 miles in all:
1. START in Mountain Village: the helicopter lifts off and flies to Mount Emma
2. Drop near the top of Mount Emma (13,581 ft) and ski about 2,400 vertical feet behind the guide
3. Pickup at the bottom, then fly south over Telluride to Wasatch Mountain
4. Drop two (Wasatch Mountain, 13,551 ft): about 2,400 more vertical feet
5. Fly home to Mountain Village, the FINISH

New in this reel: a 3D helicopter (three-blade rotor, spinning), dotted flight paths, and a guided group (guide in
orange, two skiers, one snowboarder) carving visible tracks either side of the line. The legend says on screen that
the lines are illustrative and guides choose each day's runs.

How the facts were kept real:
- Peak names: USGS GNIS (The National Map gazetteer). Elevations: USGS 3DEP summits from the 10 m detail DEM.
- Ski lines: fall lines traced on smoothed 3DEP terrain (`desc.py`), stopped at 11,085 ft. Helitrax publishes no
  landing zones, so the lines are illustrative and labelled so.
- Wilderness: USFS EDW boundaries (`wilderness_usfs.geojson`: Lizard Head, Mount Sneffels, Uncompahgre, Weminuche).
  `route_hx.py` checks that no drop, line or flight path crosses them; heli landings are not allowed in wilderness.
- Helitrax facts from helitrax.com (founded 1982, family-owned, 200+ square miles, six runs and 10,000–14,000
  vertical feet a typical day). No Helitrax logo or branding is used.

Build: terrain, textures, trees and buildings are reused from the Telluride reel (`../telluride`, scene metres from
UTM 13N (250000, 4200000)). `route_hx.py` writes the route, `path_hx.py` the camera and reveal windows, and
`mkhtml.py` builds `hx.html` from the Silverton scene plus `heli_riders.js`. Thumbnail: `thumb.html` with
`thumbr2.js`, view `[[2300,3500,4500],[4700,6200,4200],740,470]` (camera, target, rider frame, heli frame).
