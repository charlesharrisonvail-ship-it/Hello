# Hidden Valley ghost resort: Trail Ridge Road, Rocky Mountain National Park, above Estes Park. Runs and lifts laid out
# from USDA NAIP, USGS 3DEP terrain and the 1990 trail map. All approximate.
exec(open('rhead.py').read())
import json, math
from pyproj import Transformer
T4=Transformer.from_crs(4326,26913,always_xy=True)
def P(x,y):   # pixel in the 2000x1320 NAIP crop (-105.69..-105.65, 40.3738..40.4002) -> scene metres
    e,n=T4.transform(-105.69+x/2000*0.04,40.4002-y/1320*0.0264); return (e-442217,n-4469599)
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
BASE=P(1690,330)
LOWT=[P(1660,350),P(790,520)]     # lower T-bar out of the base (approximate line)
UPT=[P(700,600),P(500,820)]       # upper T-bar above Trail Ridge Road (approximate line)
RUNS=[('Upper Main','advanced',[(500,820),(400,700),(450,600),(600,560),(720,560)]),
      ('Big Basin','intermediate',[(520,830),(560,740),(640,660),(720,590)]),
      ('Aspen','intermediate',[(760,560),(850,480),(1000,450),(1200,420),(1400,380),(1600,340),(1690,330)]),
      ('Spruce','intermediate',[(800,520),(950,500),(1100,480),(1300,430),(1500,370),(1660,345)])]
runs=[]
for n,d,pts in RUNS:
    c=smooth(pts); runs.append(dict(n=n,d=d,c=c))
    z=[ground(*p) for p in c]; print(n,round(z[0]*3.28084),'->',round(z[-1]*3.28084),'ft',round(sum(math.dist(a,b) for a,b in zip(c,c[1:]))),'m')
for nm,(a,b) in (('lowT',LOWT),('upT',UPT)):
    print(nm,round(ground(*a)*3.28084),'->',round(ground(*b)*3.28084),'ft',round(math.dist(a,b)),'m')
json.dump([dict(n=r['n'],side='main',d=r['d'],c=[[round(e,1),round(n,1)] for e,n in r['c']]) for r in runs],open('ski/ghostruns_hv.json','w'))
json.dump([dict(n='Lower T-Bar',c=[list(map(round,LOWT[0])),list(map(round,LOWT[1]))]),
           dict(n='Upper T-Bar',c=[list(map(round,UPT[0])),list(map(round,UPT[1]))])],open('ski/ghostlifts_hv.json','w'))
sk=json.load(open('ski_local_osm.json'))
for r in runs: sk['runs'].append({'t':'LineString','c':[[round(e,1),round(n,1)] for e,n in r['c']],'z':[None]*len(r['c']),'n':r['n'],'d':r['d'],'k':'downhill','a':['Hidden Valley'],'st':'abandoned'})
json.dump(sk,open('ski_local.json','w'))
BUS=route(BASE,UPT[0],climb=2.0,off=60.0,m=900,mask=onroad)
SEG=[dict(step=0,name='Ski shuttle',kind='bus',pts=BUS),
     dict(step=1,name='Upper T-Bar',kind='lift',pts=line(UPT[0],UPT[1])),
     dict(step=2,name='Upper Main',kind='ski',pts=runs[0]['c']),
     dict(step=3,name='Aspen',kind='ski',pts=runs[2]['c'])]
tot=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    print(s['step'],f"{s['name']:14s} {Ln/1000:.2f} km {round(s['pts'][0][2]*3.28084)}->{round(s['pts'][-1][2]*3.28084)} ft")
print('total',round(tot/1609.34,2),'mi','base',[round(v) for v in BASE],'lowT',[list(map(round,p)) for p in LOWT],'upT',[list(map(round,p)) for p in UPT])
json.dump(SEG,open('ski/route_hv.json','w'))
