# Red River winter flyover reel (EpiVail, New Mexico Top 5 #4)

70 s, 1080×1920, 30 fps. Output: `../output/red-river-winter.mp4`, Lofty thumbnail
`../output/red-river-thumbnail.jpg`, caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Built with the Taos quality fixes (`../taos/README.md`): trail-map run labels, chase camera with capped turn
rate, map card (Red River, Santa Fe, Albuquerque at real coordinates) and one light sweep into the closing card.

Red River needed two local adjustments, both checked against the NAIP aerial:
- Forest threshold 0.42, not 0.34: the sunny west-facing slopes photograph brighter, and 0.34 painted only
  about half the timber. 0.42 fills it and keeps the runs white (43,688 corridor trees).
- Village conifers at NDVI 0.08, not 0.25 (`mkvillage_rr.py`): the near-infrared is weak in this dry
  imagery (median NDVI 0.13), so the timber above town came out with 170 trees; now 18,979.
The chairs run side by side north-south, so the overviews look steeply down from above town to keep them apart.

Route (4.4 mi, real lifts and runs, OpenSkiMap `Red River Ski Area`):
1. START in town: Platinum Chair up to 10,159 ft (USGS 3DEP at the top station)
2. Ski Main Street and Down Town to the Copper Chair (5 of 127 points off the run network)
3. Copper Chair up to 10,145 ft
4. Ski Broadway and Prospector's Lane home to the FINISH (2 of 152 off)

UTM 13N (origin 461304, 4060590). OpenSkiMap input is the New Mexico extract `nm_lifts`/`nm_runs`.
