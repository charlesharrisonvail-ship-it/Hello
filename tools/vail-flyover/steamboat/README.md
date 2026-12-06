# Steamboat: Gondola Square to Sunshine Peak and home — 70-second all-winter reel

Same house format as `snowmass/`: slow, low roll over the base (Gondola Square) at the start and the finish,
START & FINISH pin, head marker, "Mile X of 8.3" bar, realistic 3D snow-loaded spruce.

## The route (real lifts and runs, OpenSkiMap; 13.3 km / 8.3 mi)

1. **Wild Blue Gondola**, first stage, from Gondola Square to the mid-station (1.36 km)
2. **Wild Blue Gondola** on up to Sunshine Peak, 3,160 m = 10,367 ft (USGS 3DEP at the top station; 3.65 km)
3. Ski **Sideburn** and **Rainbow Upper** (1.86 km), following each run's own line
4. Ski **Why Not** (Upper and Lower) and **Right-o-Way** home to Gondola Square (6.43 km, 6 of 456 points off-run)

Second cut (Charles rejected the first): ski legs follow the runs' own geometry instead of the least-cost router, only
skied runs are labeled (max 4 on screen), the gondola goes grey with no cabins while skiing so the red line stays clear,
base-area lodges get 4-8 storey heights (Overture's were far too low), and the village roll flies ~250 m up and oblique.
The root cause of the flat buildings was `zb()` in the scene still carrying Snowmass's DEM offsets, which put the village
ground mesh over the buildings; it now uses this grid (`(e+3000)/10`, `(8288-n)/10`).

## Coordinates and build

Scene metres east/north of **UTM 13N (345000, 4478000)**. D = (-3000, -4000, 9288, 8288); backdrop (-16000, -18000, 24000, 22000);
village patch (850, 850, 3350, 3350). 70 s = 2,100 frames; music `atrim=58:128`, fade out at 66 s.

    python3 extract.py; python3 fetch_stb.py > fetch.log; (unset AWS_*; python3 roads.py)
    # convert dl/ddem.tif, dl/mdem.tif to ski/*.f32, then:
    python3 route_stb.py; python3 runlbl.py; ./pipeline.sh; python3 path_stb.py
    cd ski && SCENE=stb.html SKIP=1 node render.js 0 700 1 fr   # and 700-1400, 1400-2100 in parallel
