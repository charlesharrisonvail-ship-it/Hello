# Aspen Highlands + Aspen Mountain winter flyover reel (EpiVail)

70 s, 1080×1920, 30 fps. Output: `../output/aspen-highlands-winter.mp4`, Lofty thumbnail
`../output/aspen-highlands-thumbnail.jpg`, caption in `caption.md`. First reel with the new on-screen line
"Charles Harrison - Mountain Area Leader Epique Colorado" (pill at 29 px so it fits 1080 wide; closing card 30 px).

Route (14.3 mi incl. the shuttle; lifts and runs from OpenSkiMap, shuttle on OpenStreetMap roads):
1. START at Aspen Highlands: Exhibition chairlift
2. Loge Peak chairlift up to 11,578 ft (USGS 3DEP at the top station)
3. Ski Broadway, Meadows and Red Onion to the base
4. Shuttle to downtown Aspen (blue line; routed on primary to residential roads)
5. Silver Queen Gondola up Aspen Mountain to 11,204 ft (USGS 3DEP at the top station)
6. Ski Dipsy Doodle and Spar Gulch to the FINISH at the gondola in downtown Aspen, then a slow roll over town

Scene metres from UTM 13N (340874, 4336985), so the Silver Queen base sits at the shared scene point (2093, 2052) and
the village grid carries over. Thresholds in `prep_ah.py`: built-up below 2,600 m, treeline 3,560 m. Route segments
have a third kind, `bus`, drawn blue in `ah.html` and `thumb.html`.

Camera: Loge Peak's top sits near the west/south edge of the detail grid, so the Highlands ski camera stays east of the
route (side −480, back 800) to keep low-res backdrop out of the foreground. Lift-top turnarounds get 30–45 frame gaps.

The NAIP server was timing out that day; `fetch_split.py` (quarters) and `fetch_split4.py` (sixteenths) fetch a tile in
pieces. Retrying later worked; all tiles are real full-resolution NAIP.
