# Conquistador ghost resort: run cuts and lift lines traced from USDA NAIP (still visible above Hermit Basin), USGS 3DEP terrain.
exec(open('rhead.py').read())
import json, math
from pyproj import Transformer
T4=Transformer.from_crs(4326,26913,always_xy=True)
def P(x,y):   # pixel in the 1750x1530 NAIP crop (-105.600..-105.580, 38.108..38.122) -> scene metres
    e,n=T4.transform(-105.600+x/1750*0.02,38.122-y/1530*0.014); return (e-446715,n-4216932)
def smooth(pts,n=60):
    import numpy as np
    pts=[P(*p) for p in pts]; L=[0]
    for a,b in zip(pts,pts[1:]): L.append(L[-1]+math.dist(a,b))
    out=[]
    for k in range(n+1):
        s=L[-1]*k/n; i=max(0,min(len(pts)-2,int(np.searchsorted(L,s))-1)); q=(s-L[i])/max(1e-6,L[i+1]-L[i])
        out.append((pts[i][0]+(pts[i+1][0]-pts[i][0])*q,pts[i][1]+(pts[i+1][1]-pts[i][1])*q))
    # light chaikin smoothing
    for _ in range(2): out=[out[0]]+[((a[0]+b[0])/2,(a[1]+b[1])/2) for a,b in zip(out,out[1:])]+[out[-1]]
    return out
LODGE=P(1400,520)
SUM=[P(1285,590),P(268,988)]      # long chair from the base to the summit ridge (approximate)
SOU=[P(1312,566),P(842,1152)]     # second chair up the wide south strip (approximate)
RUNS=[('Upper loop','intermediate',[(268,988),(300,900),(380,770),(470,690),(650,600),(900,525),(1130,470),(1280,520),(1330,565)]),
      ('Middle run','intermediate',[(268,988),(330,950),(500,860),(700,800),(900,740),(1100,660),(1250,585)]),
      ('Low traverse','easy',[(300,1010),(480,1010),(650,920),(800,860),(950,800),(1100,700),(1270,595)]),
      ('South strip','advanced',[(842,1152),(930,1040),(1050,900),(1170,750),(1300,585)]),
      ('Center run','intermediate',[(560,640),(620,760),(700,880),(820,960),(940,1000),(1000,960)])]
runs=[]
for n,d,pts in RUNS:
    c=smooth(pts); runs.append(dict(n=n,d=d,c=c))
    z=[ground(*p) for p in c]; print(n,round(z[0]*3.28084),'->',round(z[-1]*3.28084),'ft',round(sum(math.dist(a,b) for a,b in zip(c,c[1:]))),'m')
for nm,(a,b) in (('summit',SUM),('south',SOU)):
    print(nm,round(ground(*a)*3.28084),'->',round(ground(*b)*3.28084),'ft',round(math.dist(a,b)),'m')
json.dump([dict(n=r['n'],side='main',d=r['d'],c=[[round(e,1),round(n,1)] for e,n in r['c']]) for r in runs],open('ski/ghostruns_cq.json','w'))
json.dump([dict(n='Summit chair',c=[list(map(round,SUM[0])),list(map(round,SUM[1]))]),dict(n='South chair',c=[list(map(round,SOU[0])),list(map(round,SOU[1]))])],open('ski/ghostlifts_cq.json','w'))
sk=json.load(open('ski_local_osm.json'))
for r in runs: sk['runs'].append({'t':'LineString','c':[[round(e,1),round(n,1)] for e,n in r['c']],'z':[None]*len(r['c']),'n':r['n'],'d':r['d'],'k':'downhill','a':['Conquistador'],'st':'abandoned'})
json.dump(sk,open('ski_local.json','w'))
SEG=[dict(step=0,name='Summit chair',kind='lift',pts=line(SUM[0],SUM[1])),
     dict(step=1,name='Middle run',kind='ski',pts=runs[1]['c']+[LODGE]),
     dict(step=2,name='South chair',kind='lift',pts=line(SOU[0],SOU[1])),
     dict(step=3,name='South strip',kind='ski',pts=runs[3]['c']+[LODGE])]
tot=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    print(s['step'],f"{s['name']:14s} {Ln/1000:.2f} km {round(s['pts'][0][2]*3.28084)}->{round(s['pts'][-1][2]*3.28084)} ft")
print('total',round(tot/1609.34,2),'mi','lodge',[round(v) for v in LODGE])
json.dump(SEG,open('ski/route_cq.json','w'))
