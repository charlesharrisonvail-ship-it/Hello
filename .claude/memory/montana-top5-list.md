---
name: montana-top5-list
description: Montana Top 5 reel series order and progress (started 2026-12-27)
---
Charles asked for a Montana Top 5 on 2026-12-27 (after Wyoming). Order, picked from Montana's operating areas in
OpenSkiMap by size and reputation; the Yellowstone Club is left out because it is private:
1. Big Sky Resort (done 2026-12-27; Swift Current, Lone Peak Tram, Big Couloir, 5.6 mi)
2. Whitefish Mountain Resort (done 2026-12-27; Chair 1, Gray Wolf, Chair 7, Toni Matt, 5.8 mi)
3. Bridger Bowl (done 2026-12-27; Virginia City, Bridger, Pierre's Knob, Missouri Breaks, 5.0 mi)
4. Red Lodge Mountain (done 2026-12-27; Triple Chair, Tipi Trail, Grizzly Peak, Lazy M, 3.1 mi)
5. Discovery Ski Area (done 2026-12-28; Rumsey, Center Stage, Granite, Berkeley, 4.4 mi)
Same format and quality fixes as New Mexico and Wyoming; every route must pass `tools/vail-flyover/downhill_check.py`.
UTM zones: Whitefish is zone 11 (EPSG 26911); Big Sky, Bridger, Red Lodge and Discovery are zone 12 (26912).
Check the roads transform in each ported `route_*.py`.

From #2 on, every village texture goes through `tools/vail-flyover/fixv.py` (see `reel-village-patch-fix`); Big Sky stays as delivered.

Montana Top 5 COMPLETE 2026-12-28: all five delivered.
