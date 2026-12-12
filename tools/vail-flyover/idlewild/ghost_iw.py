# Ski Idlewild ghost resort: downtown Winter Park (old Hideaway Park), east of US 40. Runs and lifts laid out
# from USDA NAIP, USGS 3DEP and the old trail map. All approximate.
exec(open('rhead.py').read())
import json, math
from pyproj import Transformer
T4=Transformer.from_crs(4326,26913,always_xy=True)
def P(x,y):   # pixel in the 1600x1470 NAIP crop (-105.795..-105.765, 39.9122..39.9398) -> scene metres
    e,n=T4.transform(-105.795+x/1600*0.03,39.93978125-y/1470*0.0275625); return (e-431092,n-4417608)
def smooth(pts,n=40):
    import numpy as np
    pts=[P(*p) for p in pts]; L=[0]
    for a,b in zip(pts,pts[1:]): L.append(L[-1]+math.dist(a,b))
    out=[]
    for k in range(n+1):
        s=L[-1]*k/n; i=max(0,min(len(pts)-2,int(np.searchsorted(L,s))-1)); q=(s-L[i])/max(1e-6,L[i+1]-L[i])
        out.append((pts[i][0]+(pts[i+1][0]-pts[i][0])*q,pts[i][1]+(pts[i+1][1]-pts[i][1])*q))
    for _ in range(2): out=[out[0]]+[((a[0]+b[0])/2,(a[1]+b[1])/2) for a,b in zip(out,out[1:])]+[out[-1]]
    return out
BASE=P(700,820)
CHAIR=[P(720,815),P(1160,790)]    # 1961 Pomagalski double chair (approximate line)
PLAT=[P(735,795),P(980,720)]      # 1967 Poma platter to the north runs (approximate line)
RUNS=[('Idlewild','easy',[(1150,775),(1000,782),(850,800),(720,812)]),
      ('Arrow','easy',[(1160,762),(1050,700),(900,690),(780,740),(712,800)]),
      ('Gandy Dancer','intermediate',[(1160,812),(1050,880),(900,892),(760,850),(712,826)]),
      ('Yankee Doodle','intermediate',[(1100,800),(1020,850),(960,870)])]
runs=[]
for n,d,pts in RUNS:
    c=smooth(pts); runs.append(dict(n=n,d=d,c=c))
    z=[ground(*p) for p in c]; print(n,round(z[0]*3.28084),'->',round(z[-1]*3.28084),'ft',round(sum(math.dist(a,b) for a,b in zip(c,c[1:]))),'m')
for nm,(a,b) in (('chair',CHAIR),('platter',PLAT)):
    print(nm,round(ground(*a)*3.28084),'->',round(ground(*b)*3.28084),'ft',round(math.dist(a,b)),'m')
json.dump([dict(n=r['n'],side='main',d=r['d'],c=[[round(e,1),round(n,1)] for e,n in r['c']]) for r in runs],open('ski/ghostruns_iw.json','w'))
json.dump([dict(n='Double chair',c=[list(map(round,CHAIR[0])),list(map(round,CHAIR[1]))]),
           dict(n='Platter',c=[list(map(round,PLAT[0])),list(map(round,PLAT[1]))])],open('ski/ghostlifts_iw.json','w'))
sk=json.load(open('ski_local_osm.json'))
for r in runs: sk['runs'].append({'t':'LineString','c':[[round(e,1),round(n,1)] for e,n in r['c']],'z':[None]*len(r['c']),'n':r['n'],'d':r['d'],'k':'downhill','a':['Idlewild'],'st':'abandoned'})
json.dump(sk,open('ski_local.json','w'))
SEG=[dict(step=0,name='Idlewild double chair',kind='lift',pts=line(CHAIR[0],CHAIR[1])),
     dict(step=1,name='Gandy Dancer',kind='ski',pts=runs[2]['c']),
     dict(step=2,name='Platter',kind='lift',pts=line(PLAT[0],PLAT[1])),
     dict(step=3,name='Arrow',kind='ski',pts=smooth([(980,718),(900,690),(780,740),(712,800)])+[BASE])]
tot=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    print(s['step'],f"{s['name']:14s} {Ln/1000:.2f} km {round(s['pts'][0][2]*3.28084)}->{round(s['pts'][-1][2]*3.28084)} ft")
print('total',round(tot/1609.34,2),'mi','base',[round(v) for v in BASE],'chair',[list(map(round,p)) for p in CHAIR],'plat',[list(map(round,p)) for p in PLAT])
json.dump(SEG,open('ski/route_iw.json','w'))
