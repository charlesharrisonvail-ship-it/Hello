# Trail-map run labels for the Mt. Hood Meadows Ski Resort reel: every named run whose middle is within 900 m of the route.
import json, math
sk=json.load(open('ski_local.json')); R=json.load(open('ski/route_orm.json'))
pts=[p[:2] for s in R for p in s['pts']][::4]
best={}
for r in sk['runs']:
    if not r['n'] or r['t']!='LineString' or not any(a=='Mt. Hood Meadows Ski Resort' for a in r['a']): continue
    c=r['c']; L=sum(math.dist(a,b) for a,b in zip(c,c[1:]))
    if L<150 or ('Gully' in r['n'] and L<250): continue
    m=c[len(c)//2]
    if min(math.dist(m,p) for p in pts)>500: continue
    if r['n'] not in best or L>best[r['n']][0]: best[r['n']]=(L,r['d'],m)
out=[[n,d,round(m[0]),round(m[1])] for n,(L,d,m) in sorted(best.items(),key=lambda x:-x[1][0])]
json.dump(out,open('ski/runs_lbl.json','w')); print(len(out),[o[0] for o in out])
