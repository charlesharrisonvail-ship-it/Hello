# Fun Valley ghost resort: Deer Mountain's west face above Murphy Gulch. Runs and lift lines laid out from USDA NAIP
# (faint cuts, oak brush has grown over them), USGS 3DEP terrain and the 1970 trail map. All approximate.
exec(open('rhead.py').read())
import json, math
from pyproj import Transformer
T4=Transformer.from_crs(4326,26913,always_xy=True)
def P(x,y):   # pixel in the 1720x1680 NAIP crop (-105.218..-105.178, 39.5305..39.5695; square pixels) -> scene metres
    e,n=T4.transform(-105.218+x/1720*0.04,39.569535-y/1680*0.039070); return (e-480944,n-4375205)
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
LODGE=P(880,1140)
SKY=[P(892,1128),P(1068,1146)]     # Sky Ride, the single chair from Arapahoe Basin (approximate line)
PLAT=[P(902,1165),P(1038,1240)]    # Platter Party, the Poma (1,060 ft, 230 ft vertical; approximate line)
RUNS=[('North run','intermediate',[(1072,1140),(1045,1105),(1000,1080),(950,1075),(905,1100),(888,1132)]),
      ('Center run','intermediate',[(1065,1155),(1020,1152),(970,1144),(915,1137)]),
      ('South run','intermediate',[(1072,1158),(1050,1195),(1000,1215),(950,1205),(908,1175)]),
      ('Platter run','easy',[(1038,1240),(990,1236),(945,1212),(910,1180),(888,1150)]),
      ('North traverse','intermediate',[(1060,1125),(1030,1060),(985,1012),(935,1018),(900,1065)])]
runs=[]
for n,d,pts in RUNS:
    c=smooth(pts); runs.append(dict(n=n,d=d,c=c))
    z=[ground(*p) for p in c]; print(n,round(z[0]*3.28084),'->',round(z[-1]*3.28084),'ft',round(sum(math.dist(a,b) for a,b in zip(c,c[1:]))),'m')
for nm,(a,b) in (('sky',SKY),('platter',PLAT)):
    print(nm,round(ground(*a)*3.28084),'->',round(ground(*b)*3.28084),'ft',round(math.dist(a,b)),'m')
json.dump([dict(n=r['n'],side='main',d=r['d'],c=[[round(e,1),round(n,1)] for e,n in r['c']]) for r in runs],open('ski/ghostruns_fv.json','w'))
json.dump([dict(n='Sky Ride',c=[list(map(round,SKY[0])),list(map(round,SKY[1]))]),dict(n='Platter Party',c=[list(map(round,PLAT[0])),list(map(round,PLAT[1]))])],open('ski/ghostlifts_fv.json','w'))
sk=json.load(open('ski_local_osm.json'))
for r in runs: sk['runs'].append({'t':'LineString','c':[[round(e,1),round(n,1)] for e,n in r['c']],'z':[None]*len(r['c']),'n':r['n'],'d':r['d'],'k':'downhill','a':['Fun Valley'],'st':'abandoned'})
json.dump(sk,open('ski_local.json','w'))
SEG=[dict(step=0,name='Sky Ride',kind='lift',pts=line(SKY[0],SKY[1])),
     dict(step=1,name='North run',kind='ski',pts=runs[0]['c']),
     dict(step=2,name='Platter Party',kind='lift',platter=True,pts=line(PLAT[0],PLAT[1])),
     dict(step=3,name='Platter run',kind='ski',pts=runs[3]['c']+[LODGE])]
tot=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    print(s['step'],f"{s['name']:14s} {Ln/1000:.2f} km {round(s['pts'][0][2]*3.28084)}->{round(s['pts'][-1][2]*3.28084)} ft")
print('total',round(tot/1609.34,2),'mi','lodge',[round(v) for v in LODGE],'sky',[list(map(round,p)) for p in SKY],'plat',[list(map(round,p)) for p in PLAT])
json.dump(SEG,open('ski/route_fv.json','w'))
