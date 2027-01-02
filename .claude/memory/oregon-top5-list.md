---
name: oregon-top5-list
description: Oregon Top 5 ski reel series (COMPLETE 2027-01-02) — order, tags, zone, routes
---
Charles asked "Do the Oregon Top 5" on 2027-01-02. Picked from OpenSkiMap US-OR by size: 1. Mt. Bachelor (`orb`,
mt-bachelor), 2. Mt. Hood Meadows (`orm`), 3. Timberline (`ort`), 4. Mt. Hood Skibowl (`ors`), 5. Mount Ashland
(`ora`). Close #6: Willamette Pass. All UTM zone 10: `EPSG=26910`. Extract `tools/vail-flyover/orx.py` (run in `$S/ski`).
Routes ported from the Arizona ones must switch Transformer 26912 -> 26910. Scene port: `portor.py` (OREGON card).
Fetch two chains at most (orb->ort->ora, orm->ors); NAIP 504s when more run at once.
- prep_<tag>.py needs most of the memory: run pipeline.sh for one reel at a time, never two at once or beside 3 render batches.
- mktrees.py (timberline copy) takes TL=<m>: no 3D trees above that DEM elevation (dark lift lines above treeline grew trees).
- enc.sh writes <tag>.mp4 in the workspace; copy it to output/<slug>-winter.mp4 (added to orm/ort/ors/ora enc.sh).
- COMPLETE 2027-01-02: all five delivered (video + thumbnail + caption together), REELS.md now 101 videos, 11 states.
- portor.py map labels: pl 5th element "L" left, "R" right, "U" above the dot (Ashland, on the California line).
