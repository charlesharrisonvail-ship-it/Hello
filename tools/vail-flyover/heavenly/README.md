# Heavenly winter flyover reel (EpiVail, California Top 10 #3)

70 s, 1080×1920, 30 fps. Output: `../output/heavenly-winter.mp4`, Lofty thumbnail `../output/heavenly-thumbnail.jpg`,
caption in `caption.md`. Name pill: "Charles Harrison - Mountain Area Leader Epique Colorado".

Route (6.3 mi, all in California, real lifts and runs from OpenSkiMap, Heavenly's own `skiAreas`):
1. START at the California Lodge base: Aerial Tramway up to 8,221 ft (USGS 3DEP at the top station)
2. Ski Patsy's to Powderbowl Express, up to 8,823 ft
3. Advanced California Trail over to Sky Express, up to 9,946 ft
4. Ski Ridge Run and Round-a-Bout home to the FINISH (5.6 km, 5 m of rise, 12 of 302 points off the run network)

Every route point is at least 0.013° of longitude (~1.1 km) west of the oblique California–Nevada line
(39°N 120°W to 35°N 114.633°W), so the title is "Heavenly, California" (78 px title for the long name).
UTM 11N (`EPSG=26911`, origin 243096, 4311616). South Lake Tahoe's dry pines read weak in NDVI, so the village
conifer detector runs with `VEG=0.06 NIRMAX=0.60` (see `pipeline.sh`); the defaults left the village bare white.
Overviews look from the northwest down the route's long axis; steps follow from the northwest (`followF -700,800`).
The thumbnail looks from the northeast with Lake Tahoe on the right.
