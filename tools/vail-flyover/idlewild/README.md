# Ski Idlewild ghost resort flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/idlewild-ghost.mp4`, Lofty thumbnail `../output/idlewild-ghost-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado". Ninth of the
lost-ski-area series. Music: an original creepy score (`ghostmusic.py`: low G drone, rustling paper, a far-off
typewriter, the chair's cable creaking, a metal clang for the tower-1 failure, and an out-of-tune lodge piano waltz),
muxed with `-c:v copy`.

Ski Idlewild was the learn-to-ski hill in Hideaway Park, now downtown Winter Park, from 1961 to 1986. In March 1986 the
sheave train on the first tower of its blue Pomagalski double chair fell; the area couldn't pay the inspection fee and
was abandoned, and its lodge sat boarded up for years with old papers strewn across the floors until it came down in
2008. So this one is **papers in the wind**: blue-hour fog with a low moon, the real buildings of Winter Park glowing
amber below, the blue double chair with plexi shields and ghost riders, the 1967 platter with discs, the fallen sheave
train lying by tower 1 with a spark, a boarded-up ghost lodge, and typed pages blowing out of it and up the slope.
About 1.6 miles:
1. START at the old base: ride the blue double chair to about 9,100 feet
2. Ski Gandy Dancer down the south side
3. Ride the 1967 platter lift to the north runs
4. Ski Arrow home to the FINISH

How the facts were kept real:
- coloradoskihistory.com (Lost Ski Areas: Idlewild) and Wikipedia (Ski Idlewild); see `caption.md` for the list.
- Location: USDA NAIP and USGS 3DEP east of US 40 by Hideaway Park. Base meadow 8,757 ft (published 8,700); top of the
  chair line 9,081 ft (published 9,100). On-screen elevations say "about".
- Lift lines and runs follow the trail map on the measured slope, and the legend says so: "Lift lines and runs
  approximate: woods and new homes cover them now. Ghosts and papers illustrative". Tower 1 is where the template
  places the first tower on that line, so the fallen sheave marks the story, not a surveyed spot.

Build (scratch dir `iw`, origin UTM 13N 431092/4417608): `newreel.py idlewild iw 433185 4419660 3500 2720 0` (prep
`low=e<2750`), `startdata.sh`, then `ghost_iw.py` (pixels in a 1600×1470 NAIP crop, -105.795..-105.765,
39.9122..39.9398), `pipeline.sh` (tree-free box 2040,1990,2170,2120), `clear_iw.py`, `path_iw.py`, `mkghost_iw.py`
(built from the Hidden Valley look plus `ghosts_iw.js`; town lights are points over the real buildings, the moon and
spark are camera-facing planes, chairs get shields, the platter gets discs, and the head marker is smaller for this
small hill) and `mkthumb_iw.py` (view P=(2430,2100,2735), T=(1700,2030,2630), frame 940).
