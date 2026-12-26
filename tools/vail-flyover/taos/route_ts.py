# Taos Ski Valley route on real lifts and runs (OpenSkiMap). Scene metres from UTM 13N (457705, 4047926).
import heapq, json, math, numpy as np
from PIL import Image, ImageDraw
D=(-3000,-4000,9288,8288); N=1230; PX=10
dd=np.fromfile('ski/ddem.f32','<f4').reshape(N,N)
def ground(e,n): return float(dd[min(N-1,max(0,int(round((D[3]-n)/PX)))),min(N-1,max(0,int(round((e-D[0])/PX))))])
sk=json.load(open('ski_local_osm.json'))
R=Image.new('L',(N,N),0); dr=ImageDraw.Draw(R)
px=lambda p:((p[0]-D[0])/PX,(D[3]-p[1])/PX)
for r in sk['runs']:
    c=r['c']
    if len(c)>1: dr.line([px(p) for p in c],fill=255,width=4)
    if r['t']=='Polygon': dr.polygon([px(p) for p in c],fill=255)
RUN=np.asarray(R)>0
import csv
from pyproj import Transformer
TR=Transformer.from_crs(4326,26913,always_xy=True)
RD=Image.new('L',(N,N),0); dq=ImageDraw.Draw(RD)
for row in csv.DictReader(open('roads.csv')):
    if row['class'] not in ('primary','secondary','tertiary','trunk','residential','unclassified'): continue
    ll=[tuple(map(float,q.split())) for q in row['wkt'][row['wkt'].index('(')+1:-1].split(',')]
    xy=[TR.transform(a,b) for a,b in ll]; dq.line([px((x-457705,y-4047926)) for x,y in xy],fill=255,width=2)
ROAD=np.asarray(RD)>0
def onroad(e,n): return ROAD[min(N-1,max(0,int(round((D[3]-n)/PX)))),min(N-1,max(0,int(round((e-D[0])/PX))))]
def onrun(e,n): return RUN[min(N-1,max(0,int(round((D[3]-n)/PX)))),min(N-1,max(0,int(round((e-D[0])/PX))))]
def route(a,b,climb=80.0,off=14.0,m=700,mask=None):
    om=mask or onrun
    x0,y0,x1,y1=min(a[0],b[0])-m,min(a[1],b[1])-m,max(a[0],b[0])+m,max(a[1],b[1])+m
    st=10; nx,ny=int((x1-x0)/st)+1,int((y1-y0)/st)+1
    Z=np.array([[ground(x0+i*st,y0+j*st) for i in range(nx)] for j in range(ny)])
    O=np.array([[0.0 if om(x0+i*st,y0+j*st) else 1.0 for i in range(nx)] for j in range(ny)])
    s=(round((a[1]-y0)/st),round((a[0]-x0)/st)); t=(round((b[1]-y0)/st),round((b[0]-x0)/st))
    Dd={s:0};P={};q=[(0,s)]; nb=[(1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)]
    while q:
        d,u=heapq.heappop(q)
        if u==t: break
        if d>Dd[u]: continue
        for dj,di in nb:
            v=(u[0]+dj,u[1]+di)
            if not(0<=v[0]<ny and 0<=v[1]<nx): continue
            c=math.hypot(dj,di)*st*(1+off*O[v])+climb*max(0,Z[v]-Z[u])
            if d+c<Dd.get(v,1e18): Dd[v]=d+c;P[v]=u;heapq.heappush(q,(d+c,v))
    p=[t]
    while p[-1]!=s: p.append(P[p[-1]])
    pts=[(x0+i*st,y0+j*st) for j,i in reversed(p)]
    for _ in range(6): pts=[pts[0]]+[((pts[k-1][0]+2*pts[k][0]+pts[k+1][0])/4,(pts[k-1][1]+2*pts[k][1]+pts[k+1][1])/4) for k in range(1,len(pts)-1)]+[pts[-1]]
    return pts[::2]+[pts[-1]]
def via(*w):
    out=[]
    for a,b in zip(w,w[1:]): out+=route(a,b)[(1 if out else 0):]
    return out
def line(a,b,n=60): return [(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n) for k in range(n+1)]
L={l['n']:l['c'] for l in sk['lifts'] if l['n'] and l['st'] in (None,'operating') and any(a and a=='Taos Ski Valley' for a in l['a'])}
lift=lambda n:line(L[n][0],L[n][-1])
RGL={}
for r in sk['runs']:
    if r['n'] and r['t']=='LineString' and any(a and a=='Taos Ski Valley' for a in r['a']): RGL.setdefault(r['n'],[]).append(r['c'])
RG={n:max(v,key=len) for n,v in RGL.items()}
def dense(c,st=12):
    out=[c[0]]
    for a,b in zip(c,c[1:]):
        n=max(1,int(math.dist(a,b)/st))
        out+=[(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n) for k in range(1,n+1)]
    return out
def chain(*parts):
    """parts: run names (followed along their own line) or (e,n) points; gaps are filled by the least-cost router"""
    out=[]
    for p in parts:
        if isinstance(p,str) or (isinstance(p,tuple) and isinstance(p[0],str)):
            c=dense(RG[p] if isinstance(p,str) else RGL[p[0]][p[1]]); k=0
            if out: k=min(range(len(c)),key=lambda i:math.dist(c[i],out[-1]))
            c=c[k:]
            if out and math.dist(out[-1],c[0])>25: out+=route(out[-1],c[0])[1:]
            out+=c
        else:
            if out and math.dist(out[-1],p)>25: out+=route(out[-1],p)[1:]
            elif not out: out=[p]
    return out
# ROUTE
L1=L['Lift 1']; L4=L['Lift 4']; LK=L['Kachina Peak Lift']
HOME=(2093,2052)
L2=L['Lift 2']
SEG=[dict(step=0,name='Lift 1',kind='lift',pts=lift('Lift 1')),
     dict(step=0,name='Over to Lift 2',kind='ski',pts=chain(tuple(L1[-1]),tuple(L2[0]))),
     dict(step=0,name='Lift 2',kind='lift',pts=lift('Lift 2')),
     dict(step=1,name='Honeysuckle and Winkelried to Lift 4',kind='ski',pts=chain(tuple(L2[-1]),'Honeysuckle','Winkelried',tuple(L4[0]))),
     dict(step=2,name='Lift 4',kind='lift',pts=lift('Lift 4')),
     dict(step=2,name='Easy Trip to Kachina',kind='ski',pts=chain(tuple(L4[-1]),'Easy Trip',tuple(LK[0]))),
     dict(step=2,name='Kachina Peak Lift',kind='lift',pts=lift('Kachina Peak Lift')),
     dict(step=3,name='Main Street, Shalako and Rubezahl home',kind='ski',pts=chain(tuple(LK[-1]),'Main Street','Shalako','Rubezahl',HOME))]
tot=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    off=sum(not (onroad if s['kind']=='bus' else onrun)(p[0],p[1]) for p in s['pts'])
    print(s['step'],f"{s['name']:46s} {Ln/1000:.2f} km {s['pts'][0][2]}->{s['pts'][-1][2]} m ({round(s['pts'][-1][2]*3.2808)} ft) off-run {off}/{len(s['pts'])}")
print('total',round(tot/1000,2),'km',round(tot/1609.34,1),'mi')
json.dump(SEG,open('ski/route_ts.json','w'))
for s_ in SEG:
    if s_['kind']!='ski': continue
    cnt={}
    for p in s_['pts']:
        best=None
        for n,v in RGL.items():
            for c in v:
                d=min(math.dist(p[:2],q) for q in c[::2])
                if d<25 and (best is None or d<best[1]): best=(n,d)
        if best: cnt[best[0]]=cnt.get(best[0],0)+1
    print(s_['step'],sorted(cnt.items(),key=lambda x:-x[1])[:8])
