# Washington Top 5 reel series (started 2026-12-29)

Order (OpenSkiMap US-WA operating alpine areas, by run length and reputation; nordic-only areas left out):
1. Crystal Mountain  2. Stevens Pass  3. Mt. Baker  4. The Summit at Snoqualmie  5. Mission Ridge. Close #6: 49° North.

All five are UTM zone 10: `EPSG=26910 python3 newreel.py ...`. Extract: `tools/vail-flyover/wax.py` (run in the
scratchpad ski dir) makes wa_lifts/wa_runs.geojson. Scene port: `tools/vail-flyover/portwa.py spec.json` (WA outline,
map card WASHINGTON). Same rules as Idaho: downhill_check before render, fixv on v_v.png, tightbox in pipeline.sh,
video + thumbnail + caption sent together.

LESSON (2026-12-29): scratch tags must be unused. Stevens Pass first got tag `sp`, which Sandia Peak had used; the
fetch skips existing files, so it silently got Sandia's terrain (elevations 2,650 m at a 1,240 m base). newreel.py
now refuses a work dir whose dl/ already holds files. Tags used for WA: cr (Crystal), sx (Stevens). Check
`ls $S/<tag>` before picking one.
LESSON 2: an apostrophe in a START pin name (Kehr's) broke the scene script and it hung at load with no error.
portwa.py now escapes it as &#39;. If a scene never gets ready, extract its module script and run `node --check`.

Progress 2026-12-29: Crystal and Stevens delivered. Baker, Snoqualmie (tag `sqm`) and Mission Ridge (tag `mi`)
rendering in that order via `$S/small/waq2-4.sh`. Thumbnails: `tools/vail-flyover/wathumbs.py <tag>` — use side
'S' and no label for E-W routes, or the label lands on the title.

COMPLETE 2026-12-29: all five delivered (93 videos, 9 states). Map card fix: Spokane's label was clipped at the
card's right edge and resort names crowded Seattle. `portwa.py` now centres the resort name under its dot and
reads east-edge labels leftward; a 5th PL element "L" forces a left label. The card frames (150-316) of the first
three reels were re-rendered (`fxcards.sh`) and spliced in (`splice.sh`) and the corrected files re-sent.
