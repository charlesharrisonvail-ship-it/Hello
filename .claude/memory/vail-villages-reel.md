---
name: vail-villages-reel
description: Vail villages 3D map reel (2026-12-07) - name pill wording, large-home data limit, NAIP fallback
tags: [epivail, reel, vail, lionshead, golden-peak, back-bowls, blue-sky, naip, name-pill]
---
Made 2026-12-07 at Charles's request: Lionshead, Vail Village, Golden Peak, then a pull back over the
Back Bowls and Blue Sky Basin. Files in `tools/vail-flyover/vail-villages/`, video and Lofty thumbnail in
`tools/vail-flyover/output/vail-villages-*`.

- Name pill, final (Charles, 2026-12-07): "Charles Harrison - Epique Colorado - Area Leader" ("Mountain" taken out).
- He said the first cut "looks exactly the same" as older reels; v2 drapes winterized real NAIP 2023 photo (photo_tex.py, photo_bg.py).
- GeoLibre is an interactive web-map viewer, not a video renderer; it does not by itself make reels look better.
  Ask which stands before the next reel.
- He asked for "new large houses". Public data (Eagle County GIS, Overture) has no build year, so the
  reel shows "large residences" (450-1,800 m2 footprints) and never says "new". Ask him for addresses
  of recent builds if he wants new ones called out.
- The USGS NAIP ImageServer was down; `fetch_pc.py` pulls the same USDA NAIP (2023, 30 cm) from
  Planetary Computer's open copies.
