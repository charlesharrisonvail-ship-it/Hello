# Steamboat: Gondola Square to Sunshine Peak and home — 70-second all-winter reel

Same house format as `snowmass/`: slow, low roll over the base (Gondola Square) at the start and the finish,
START & FINISH pin, head marker, "Mile X of 6.4" bar, realistic 3D snow-loaded spruce.

## The route (real lifts and runs, OpenSkiMap; 10.3 km / 6.4 mi)

1. **Wild Blue Gondola**, first stage, from Gondola Square to the mid-station (1.36 km)
2. **Wild Blue Gondola** on up to Sunshine Peak, 3,160 m = 10,367 ft (USGS 3DEP at the top station; 3.65 km)
3. Ski **Sideburn**, **Storm Peak South**, **Sunset** and **Rainbow Upper** over to **Thunderhead** (2.37 km, 7 of 107 points off-run)
4. Ski **Heavenly Daze**, **Jess' Cut Off** and **Stampede** home to Gondola Square (2.92 km, 15 of 139 off-run)

## Coordinates and build

Scene metres east/north of **UTM 13N (345000, 4478000)**. D = (-3000, -4000, 9288, 8288); backdrop (-16000, -18000, 24000, 22000);
village patch (850, 850, 3350, 3350). 70 s = 2,100 frames; music `atrim=58:128`, fade out at 66 s.

    python3 extract.py; python3 fetch_stb.py > fetch.log; (unset AWS_*; python3 roads.py)
    # convert dl/ddem.tif, dl/mdem.tif to ski/*.f32, then:
    python3 route_stb.py; python3 runlbl.py; ./pipeline.sh; python3 path_stb.py
    cd ski && SCENE=stb.html SKIP=1 node render.js 0 700 1 fr   # and 700-1400, 1400-2100 in parallel
