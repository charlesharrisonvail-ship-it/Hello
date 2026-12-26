# Sandia Peak winter flyover reel (EpiVail, New Mexico Top 5 #5)

70 s, 1080×1920, 30 fps. Output: `../output/sandia-peak-winter.mp4`, Lofty thumbnail
`../output/sandia-peak-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Built with the Taos quality fixes (`../taos/README.md`): trail-map run labels (dropped "Upper Salom", an OSM typo,
and the non-trail names "Ski Area Base", "Sandia Ridge Road", "Lift 2 Cutoff"), forest threshold 0.34 (checked
against NAIP: full cover; 57,370 corridor trees, 27,563 at the base), chase camera, map card (Sandia Peak, Santa Fe,
Taos; Albuquerque left off because it sits on top of the pin at that scale) and one light sweep into the closing card.
The chairs run side by side east-west, so the overviews look steeply down from above the base.

Route (4.5 mi, real lifts and runs, OpenSkiMap `Sandia Peak Ski Area`; both ski legs pass `../downhill_check.py`):
1. START at the base: Chairlift #3 up to 10,272 ft (USGS 3DEP at the top station)
2. Ski Cibola Upper and Middle down to Chairlift #2 (0 of 101 points off the run network)
3. Chairlift #2 up to 10,280 ft
4. Ski Double Eagle and Lower Slalom home to the FINISH (0 of 202 off)

UTM 13N (origin 369198, 3894842). OpenSkiMap input is the New Mexico extract `nm_lifts`/`nm_runs`.
