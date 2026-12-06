# Run labels for the Winter Park reel: only the runs skied, at the middle of the route's stretch on each run.
import json, math
sk=json.load(open('ski_local.json')); R=json.load(open('ski/route_wp.json'))
RG={}
for r in sk['runs']:
    if r['n'] and r['t']=='LineString': RG.setdefault(r['n'],[]).append((r['c'],r['d']))
out=[]
for name,step in [('Outhouse',1),('Mary Jane',1),('Whistlestop',3),('Village Way',3)]:
    pts=[p for s in R if s['step']==step for p in s['pts']]
    on=[p for p in pts if any(min(math.dist(p[:2],q) for q in cs)<20 for cs,_ in RG[name])]
    if name=='Whistlestop': on=[p for p in on if p[1]<400]
    if name=='Village Way': on=[p for p in on if p[1]>1100]
    m=on[len(on)//2]; out.append([name,RG[name][0][1],m[0],m[1]])
json.dump(out,open('ski/runs_lbl.json','w')); print(out)
