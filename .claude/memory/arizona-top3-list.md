---
name: arizona-top3-list
description: Arizona Top 3 ski reel series, COMPLETE 2027-01-01 — order, tags, UTM zone, route plans
---
Charles asked "Do the Arizona Top 3" on 2027-01-01. Arizona has four ski areas in OpenSkiMap; Elk Ridge (Williams)
was left out (one lift, shown as abandoned in OpenSkiMap, opens only in good snow years).

Order: 1. Arizona Snowbowl (tag `azs`, slug arizona-snowbowl), 2. Sunrise Park Resort (`azr`, sunrise-park),
3. Mount Lemmon Ski Valley (`azl`, mount-lemmon). All UTM zone 12: `EPSG=26912 python3 newreel.py ...`.
Extract `tools/vail-flyover/azx.py` (run in `$S/ski`) gives `az_lifts/az_runs.geojson`; lister `$S/ski/lsaz.py`.

Route plans: Snowbowl — Arizona Gondola to 3,510 m, Upper/Lower Ridge, Meadows, Southern Belle to Grand Canyon
Express, GCE up, Lower Ridge/Phoenix/Agassiz home. Sunrise — Sunrise High Speed Quad, Spirit Trail/Apache Pass to
Fort Apache, Fort Apache + Geronimo to Apache Peak, Red Valley/Apache Drum home. Mount Lemmon — Clarence Chairlift,
Claim Jumper/George's Gorge, Clarence again, Lemmon Drop/The Sluice home.
- Route scripts ported from Washington carry `Transformer.from_crs(4326,26910`; change it to 26912 for Arizona.
- enc.sh waits for `! pgrep -f "node render.js"`. Any of my own shells whose command text contains "node render.js"
  (e.g. a re-render chained with `bash enc.sh` in one command) blocks every encode. Run the re-render and the encode
  as separate commands. Resort map label can sit left of its dot: 5th pl element "L" in spec (portaz.py).
- All three delivered 2027-01-01 (video, thumbnail, caption together). Thumbnails: `tools/vail-flyover/azthumbs.py` with a per-resort zoom (5th INFO value).
