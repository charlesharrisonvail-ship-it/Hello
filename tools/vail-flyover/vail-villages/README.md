# Vail villages: winter 3D map reel (EpiVail)

60 s, 1080×1920, 30 fps. Output: `../output/vail-villages-winter.mp4`; Lofty thumbnail `../output/vail-villages-thumbnail.jpg`;
caption in `caption.md`. Name pill (Charles, 2026-12-07): "Charles Harrison - Epique Colorado - Area Leader" (Mountain taken out).

Ground texture (v2): real USDA NAIP 2023 aerial photos (Planetary Computer, `fetch_pc.py`), winterized by `photo_tex.py` (detail) and `photo_bg.py` (backdrop) — replaces the painted texture.

**The tour:**

1. Opening: all of Vail Mountain from the north.
2. ① Lionshead Village: the Eagle Bahn Gondola and Born Free Express.
3. ② Vail Village on Gore Creek: Gondola One.
4. ③ Golden Peak: Riva Bahn Express and the large residences around it.
5. ④ Pull back: up the front side, over the Back Bowls (Game Creek to Outer Mongolia), toward Blue Sky Basin, then the whole ski area.

**Sources:**

- **Lifts:** every *operating* Vail lift in OpenSkiMap, drawn gold. Proposed and abandoned entries are dropped, as are magic carpets.
- **Back Bowl and Blue Sky labels:** the positions checked for `../vail-only/`, moved into this scene's frame.
- **Large residences (teal):** Overture footprints of 450–1,800 m² (about 4,800–19,000 sq ft on the ground) that are residential or unclassified, near the villages and outside the commercial cores (`bighomes_vl.py`).
  - Public county and Overture data carry **no build year**, so the reel says "large", never "new".
  - Some condo buildings may be included. "Residences" is the honest word.
- **Terrain and photos:** USGS 3DEP terrain. The USGS NAIP ImageServer was down, so the USDA NAIP 2023 photos (30 cm, public domain) came from the open Planetary Computer copies via `fetch_pc.py`. CO NAIP is already UTM 13N.
- **Village conifer thresholds** in `mkvillage_vl.py` are retuned for that 2023 near-infrared band.

**Scene frame:** metres from UTM 13N (380731, 4382425). The detail box spans Cascade Village to Blue Sky Basin. The village photo patch is 3×2 tiles of 1,300 m from (−1500, 5500).

**Run order** (in a scratch work dir holding `../ski/co_lifts.geojson`, `co_runs.geojson` and `../music/EternalHope.mp3`):

    bash startdata.sh vl          # or python3 fetch_pc.py when the NAIP ImageServer is down
    bash pipeline.sh && python3 lifts_vl.py && python3 bighomes_vl.py && python3 path_vl.py
    cp vl.html ski/ && SCENE=ski/vl.html node render.js 0 1800 1 ski/fr && bash enc.sh

About 1 s a frame on SwiftShader.
