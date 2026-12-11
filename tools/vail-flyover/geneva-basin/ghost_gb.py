# Geneva Basin ghost resort: Guanella Pass, south of the summit, Pike National Forest. Runs and lift lines laid out from
# USDA NAIP (old cuts still show through the spruce), USGS 3DEP terrain and the 1980s trail map. All approximate.
exec(open('rhead.py').read())
import json, math
from pyproj import Transformer
T4=Transformer.from_crs(4326,26913,always_xy=True)
def P(x,y):   # pixel in the 1400x1300 NAIP crop (-105.7375..-105.7165, 39.5515..39.5710) -> scene metres
    e,n=T4.transform(-105.7375+x/1400*0.021,39.571-y/1300*0.0195); return (e-435539,n-4378078)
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
LODGE=P(760,160)
DUCK=[P(735,205),P(190,480)]      # Duck Creek double chair, out of the base area (approximate line)
PHX=[P(752,172),P(212,428)]       # Phoenix triple, 1985: towers and bullwheels only, never got chairs (approximate line)
SUND=[P(640,1060),P(250,560)]     # Sundance chair, 1974 Heron-Poma double (approximate line)
RUNS=[('Summit run','intermediate',[(195,482),(300,420),(420,380),(560,330),(660,285),(745,200)]),
      ('Long run','advanced',[(200,488),(330,585),(420,600),(480,630),(600,700),(700,760),(690,850),(660,950),(642,1052)]),
      ('Middle run','intermediate',[(330,470),(470,445),(570,490),(640,570),(620,650),(660,700),(700,760)]),
      ('Upper bowl','advanced',[(180,470),(240,520),(330,585)]),
      ('Sundance side','intermediate',[(255,560),(350,690),(480,820),(600,960),(640,1050)])]
runs=[]
for n,d,pts in RUNS:
    c=smooth(pts); runs.append(dict(n=n,d=d,c=c))
    z=[ground(*p) for p in c]; print(n,round(z[0]*3.28084),'->',round(z[-1]*3.28084),'ft',round(sum(math.dist(a,b) for a,b in zip(c,c[1:]))),'m')
for nm,(a,b) in (('duck',DUCK),('phoenix',PHX),('sundance',SUND)):
    print(nm,round(ground(*a)*3.28084),'->',round(ground(*b)*3.28084),'ft',round(math.dist(a,b)),'m')
json.dump([dict(n=r['n'],side='main',d=r['d'],c=[[round(e,1),round(n,1)] for e,n in r['c']]) for r in runs],open('ski/ghostruns_gb.json','w'))
json.dump([dict(n='Duck Creek',c=[list(map(round,DUCK[0])),list(map(round,DUCK[1]))]),
           dict(n='Sundance',c=[list(map(round,SUND[0])),list(map(round,SUND[1]))]),
           dict(n='Phoenix',bare=True,c=[list(map(round,PHX[0])),list(map(round,PHX[1]))])],open('ski/ghostlifts_gb.json','w'))
sk=json.load(open('ski_local_osm.json'))
for r in runs: sk['runs'].append({'t':'LineString','c':[[round(e,1),round(n,1)] for e,n in r['c']],'z':[None]*len(r['c']),'n':r['n'],'d':r['d'],'k':'downhill','a':['Geneva Basin'],'st':'abandoned'})
json.dump(sk,open('ski_local.json','w'))
SEG=[dict(step=0,name='Duck Creek',kind='lift',pts=line(DUCK[0],DUCK[1])),
     dict(step=1,name='Long run',kind='ski',pts=runs[1]['c']),
     dict(step=2,name='Sundance',kind='lift',pts=line(SUND[0],SUND[1])),
     dict(step=3,name='Summit run',kind='ski',pts=smooth([(250,560),(330,470),(420,385),(560,330),(660,285),(745,200)])+[LODGE])]
tot=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    print(s['step'],f"{s['name']:14s} {Ln/1000:.2f} km {round(s['pts'][0][2]*3.28084)}->{round(s['pts'][-1][2]*3.28084)} ft")
print('total',round(tot/1609.34,2),'mi','lodge',[round(v) for v in LODGE],'duck',[list(map(round,p)) for p in DUCK],'phx',[list(map(round,p)) for p in PHX],'sund',[list(map(round,p)) for p in SUND])
json.dump(SEG,open('ski/route_gb.json','w'))
