# Cuchara Valley ghost resort: run cuts and lift lines traced from USDA NAIP (still visible above Cuchara), USGS 3DEP terrain.
exec(open('rhead.py').read())
import json, math
from pyproj import Transformer
T4=Transformer.from_crs(4326,26913,always_xy=True)
def P(x,y):   # pixel in the 1750x1320 NAIP crop (-105.140..-105.115, 37.337..37.352) -> scene metres
    e,n=T4.transform(-105.140+x/1750*0.025,37.352-y/1320*0.015); return (e-486950,n-4131499)
def smooth(pts,n=60):
    import numpy as np
    pts=[P(*p) for p in pts]; L=[0]
    for a,b in zip(pts,pts[1:]): L.append(L[-1]+math.dist(a,b))
    out=[]
    for k in range(n+1):
        s=L[-1]*k/n; i=max(0,min(len(pts)-2,int(np.searchsorted(L,s))-1)); q=(s-L[i])/max(1e-6,L[i+1]-L[i])
        out.append((pts[i][0]+(pts[i+1][0]-pts[i][0])*q,pts[i][1]+(pts[i+1][1]-pts[i][1])*q))
    for _ in range(2): out=[out[0]]+[((a[0]+b[0])/2,(a[1]+b[1])/2) for a,b in zip(out,out[1:])]+[out[-1]]
    return out
LODGE=P(1140,300)
C3=[P(870,390),P(135,905)]      # Chair 3, the main lift, base to the summit ridge (approximate)
UP=[P(500,400),P(260,760)]      # a second old chair line west of it (approximate)
C4=[P(1132,318),P(1030,860)]    # Lift 4, the 1982 Riblet double the volunteers rebuilt (approximate line)
RUNS=[('Upper traverse','intermediate',[(135,905),(210,920),(350,925),(500,910),(650,890),(800,860),(950,850),(1030,860)]),
      ('Lower bowl','easy',[(440,970),(600,960),(750,945),(880,920),(1000,890),(1030,865)]),
      ('Long cruiser','intermediate',[(200,860),(360,840),(500,830),(650,800),(780,765),(900,720),(1020,700),(1130,680)]),
      ('Mid run','intermediate',[(560,790),(700,775),(850,745),(950,710),(1020,700)]),
      ('Center chute','advanced',[(640,620),(680,720),(720,790)]),
      ('Upper chair run','intermediate',[(470,530),(600,530),(700,520),(830,480),(880,420)])]
LIVE=('Lift 4 run','easy',[(1030,860),(1050,760),(1075,640),(1095,520),(1110,420),(1140,330)])
runs=[]
for n,d,pts in RUNS:
    c=smooth(pts); runs.append(dict(n=n,d=d,c=c))
    z=[ground(*p) for p in c]; print(n,round(z[0]*3.28084),'->',round(z[-1]*3.28084),'ft',round(sum(math.dist(a,b) for a,b in zip(c,c[1:]))),'m')
live=smooth(LIVE[2])
for nm,(a,b) in (('chair3',C3),('upper',UP),('lift4',C4)):
    print(nm,round(ground(*a)*3.28084),'->',round(ground(*b)*3.28084),'ft',round(math.dist(a,b)),'m')
json.dump([dict(n=r['n'],side='main',d=r['d'],c=[[round(e,1),round(n,1)] for e,n in r['c']]) for r in runs],open('ski/ghostruns_cv.json','w'))
json.dump([dict(n='Chair 3',c=[list(map(round,C3[0])),list(map(round,C3[1]))]),dict(n='Upper chair',c=[list(map(round,UP[0])),list(map(round,UP[1]))])],open('ski/ghostlifts_cv.json','w'))
sk=json.load(open('ski_local_osm.json'))
for r in runs: sk['runs'].append({'t':'LineString','c':[[round(e,1),round(n,1)] for e,n in r['c']],'z':[None]*len(r['c']),'n':r['n'],'d':r['d'],'k':'downhill','a':['Cuchara'],'st':'abandoned'})
sk['runs'].append({'t':'LineString','c':[[round(e,1),round(n,1)] for e,n in live],'z':[None]*len(live),'n':LIVE[0],'d':'easy','k':'downhill','a':['Cuchara Mountain Park']})
json.dump(sk,open('ski_local.json','w'))
json.dump([[round(e,1),round(n,1)] for e,n in live],open('ski/liverun_cv.json','w'))
SEG=[dict(step=0,name='Chair 3',kind='lift',pts=line(C3[0],C3[1])),
     dict(step=1,name='Upper traverse',kind='ski',pts=runs[0]['c']),
     dict(step=2,name='Lift 4 run',kind='ski',alive=True,pts=live),
     dict(step=3,name='Lift 4',kind='lift',alive=True,pts=line(C4[0],C4[1]))]
tot=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    print(s['step'],f"{s['name']:14s} {Ln/1000:.2f} km {round(s['pts'][0][2]*3.28084)}->{round(s['pts'][-1][2]*3.28084)} ft")
print('total',round(tot/1609.34,2),'mi','lodge',[round(v) for v in LODGE],'c3',[list(map(round,p)) for p in C3],'c4',[list(map(round,p)) for p in C4])
json.dump(SEG,open('ski/route_cv.json','w'))
