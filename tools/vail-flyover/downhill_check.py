"""Fail if any ski leg in a route climbs. Usage: python3 downhill_check.py ski/route_<tag>.json
The run chainer can follow a run in either direction, so a leg can silently ski uphill
(Taos, 2026-12: up Bambi from Lift 1). Run this after every route build, before rendering."""
import json, sys
bad = 0
for s in json.load(open(sys.argv[1])):
    if s.get('kind') != 'ski':
        continue
    z = [p[2] for p in s['pts']]
    run = worst = 0
    for a, b in zip(z, z[1:]):
        run = run + (b - a) if b > a else 0
        worst = max(worst, run)
    ok = worst <= 25
    bad += not ok
    print(('ok   ' if ok else 'CLIMB'), f"{s['name']}: worst sustained climb {round(worst)} m")
sys.exit(1 if bad else 0)
