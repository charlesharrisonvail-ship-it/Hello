# Vail: every operating lift (OpenSkiMap) as a gold lift, plus run labels and the tree corridor.
import json, math
sk=json.load(open('ski_local.json'))
R=[];seen=set()
for l in sk['lifts']:
    if l['st']!='operating' or 'Vail' not in l['a'] or l['k']=='magic_carpet' or not l['n']: continue
    a,b=l['c'][0],l['c'][-1]
    if math.dist(a,b)<150: continue
    key=(l['n'],round(a[0]),round(a[1]))
    if key in seen: continue
    seen.add(key)
    R.append(dict(step=0,name=l['n'],kind='lift',gondola=l['k']=='gondola',pts=[a,b]))
json.dump(R,open('ski/route_vl.json','w'))
json.dump([[0,1]]*len(R),open('ski/reveal_vl.json','w'))
print(len(R),'lifts:',', '.join(r['name'] for r in R))
# run labels: one per name, at the middle of its longest piece
best={}
for r in sk['runs']:
    if not r['n'] or r['t']!='LineString' or 'Vail' not in r['a']: continue
    L=sum(math.dist(p,q) for p,q in zip(r['c'],r['c'][1:]))
    if L<250: continue
    if r['n'] not in best or L>best[r['n']][0]: best[r['n']]=(L,r)
out=[]
for n,(L,r) in best.items():
    m=r['c'][len(r['c'])//2]; out.append([n,r['d'],m[0],m[1]])
json.dump(out,open('ski/runs_lbl.json','w')); print(len(out),'run labels')
# tree corridor: the villages and the flight line over the bowls and Blue Sky
C=[[-900,6300],[200,6500],[1400,6400],[1900,6100],[1500,5000],[1300,3800],[700,2500],[1950,1700],[3300,1800],[4100,1200],[5100,1800],[5900,1600],[6700,1400],[7300,1200],[6500,-1400],[5600,-1100],[4400,-1900]]
P=[]
for p,q in zip(C,C[1:]):
    n=max(1,int(math.dist(p,q)/100))
    P+=[[p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n] for k in range(n)]
json.dump([dict(pts=P)],open('ski/corridor_vl.json','w'))
