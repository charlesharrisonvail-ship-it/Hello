# Taos Ski Valley winter flyover reel (EpiVail, New Mexico Top 5 #1)

70 s, 1080×1920, 30 fps. Output: `../output/taos-winter.mp4`, Lofty thumbnail `../output/taos-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

First reel with the quality fixes of 2026-12-24 (`.claude/memory/reel-quality-regression.md`):
- Trail-map run labels are back (`runlbl.py`: every named run within 900 m of the route; at most 4 on screen).
- Full forest: `prep_ts.py` uses a fixed forest threshold of 0.34 (the old low-valley percentile gave 0.27 and
  painted half of Taos's forest as open snow); `mktrees.py` samples to 0.50. 87,230 corridor trees.
- Chase camera (`path_ts.py` `chase`): 950 m behind, 580 m up, 420 m to the side, heading from a ±50-frame
  look-ahead and capped at 0.04 rad/frame, so it orbits through turnarounds (≤ 60 m/frame, ≥ 390 m clearance).
- EpiVail Reel Effects style map card (real New Mexico border; Taos, Santa Fe, Albuquerque at real coordinates)
  at frames 150-315, and one warm light sweep into the closing card at frame 1952.

Route (7.5 mi, real lifts and runs, OpenSkiMap `Taos Ski Valley`; corrected 2026-12-26):
1. START at the base: Lift 1, a short run over, then Lift 2 up to 11,822 ft (USGS 3DEP at the top station)
2. Ski Honeysuckle and Winkelried down the backside to Lift 4 (0 of 195 points off the run network)
3. Lift 4 (11,417 ft), Easy Trip across, then the Kachina Peak Lift up to 12,443 ft
4. Ski Main Street, Shalako and Rubezahl home to the FINISH (2 of 315 off)

The first version skied up Bambi from the top of Lift 1 (the run chainer followed Bambi backwards); viewers
caught it. Every ski leg now passes `../downhill_check.py` (worst climb 2 m). Earlier route kept as `route_ts.v1.py`.

UTM 13N (origin 457705, 4047926). OpenSkiMap input is the New Mexico extract `nm_lifts`/`nm_runs`. Pin: "Taos Ski
Valley, New Mexico".
