# Run labels for the Aspen Mountain and Aspen Highlands reel: only the runs skied, at the middle of the route's stretch on each run.
import json, math
sk=json.load(open('ski_local.json')); R=json.load(open('ski/route_ah.json'))
RG={}
for r in sk['runs']:
    if r['n'] and r['t']=='LineString': RG.setdefault(r['n'],[]).append((r['c'],r['d']))
out=[]
for name,step in [('Broadway',2),('Meadows',2),('Red Onion',2),('Dipsy Doodle',5),('Spar Gulch',5)]:
    pts=[p for s in R if s['step']==step for p in s['pts']]
    on=[p for p in pts if any(min(math.dist(p[:2],q) for q in cs)<20 for cs,_ in RG[name])]
    m=on[len(on)//2]; out.append([name,RG[name][0][1],m[0],m[1]]); print(name,len(on),m[:2])
json.dump(out,open('ski/runs_lbl.json','w'))
