---
name: idaho-top5-list
description: Idaho Top 5 reel series order and progress (started 2026-12-28)
---
Charles asked for an Idaho Top 5 on 2026-12-28 (after Montana). Order, picked from Idaho's operating alpine areas in
OpenSkiMap (`places` iso3166_2 US-ID; nordic-only areas left out) by run length and reputation:
1. Sun Valley (Bald Mountain)
2. Schweitzer Mountain Resort
3. Bogus Basin
4. Tamarack Resort
5. Brundage Mountain
Silver Mountain was a close #6. All five are UTM zone 11 (EPSG 26911); check the roads transform in each ported
`route_*.py`. Extract: `scratchpad/ski/idx.py` makes `id_lifts`/`id_runs`.
Same format and fixes as Montana: every route passes `downhill_check.py`, every village texture goes through `fixv.py`.

Progress (2026-12-28): all five routes pass downhill_check. Sun Valley 7.3 mi, Schweitzer 5.3 mi, Bogus Basin 4.2 mi
(Morning Star, Smuggler, Superior, Lodge Cat Track + Sunshine), Tamarack 8.1 mi (Tamarack Express + Summit Express,
Wildwood Way + Tamarack, Wildwood Express, Lower Showtime), Brundage 4.0 mi (Centennial, Lakeview Ridge + Dropline,
Lakeview Lift, 45th Parallel). Renders chained sv → sw → bg → tm → br via scratchpad idq1–4.sh. Captions written for all.
Brundage's pale summit patch in the overview is real open meadow (checked against NAIP).

COMPLETE 2026-12-28: all five delivered (video + thumbnail + caption together). REELS.md: 88 videos, 8 states.
Open offer to Charles: Tamarack and Brundage wide overview shots show a soft darker oval (close 3D trees fading in under
the camera, same as Discovery). Not a hard square. Lighten only if he asks; tm and br frames kept in scratchpad for a quick
re-render of frames 0–330 and 1830–2100.
