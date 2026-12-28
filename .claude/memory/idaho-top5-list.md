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
