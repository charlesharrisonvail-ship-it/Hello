# Copper Mountain: East Village -> Super Bee -> Copper Bowl -> Resolution -> Center Village, on real lifts and runs.
# Coordinates: metres east/north of UTM 13N (360123, 4380285). Lifts from OpenSkiMap.
import heapq, json, math, sys, numpy as np
from PIL import Image, ImageDraw
S=sys.argv[1]
D=(33000,-15500,47000,-1500)
dd=np.fromfile(S+'/ski/ddem.f32','<f4').reshape(1401,1401)
def ground(e,n): return float(dd[int(round((D[3]-n)/10)),int(round((e-D[0])/10))])
runs=json.load(open(S+'/ski_local.json'))['runs']
# raster of skiable terrain at 10 m
R=Image.new('L',(1401,1401),0); dr=ImageDraw.Draw(R)
px=lambda p:((p[0]-D[0])/10,(D[3]-p[1])/10)
for r in runs:
    cs=[r['c']] if r['t']=='LineString' else (r['c'] if r['t']=='MultiLineString' else [ring for ring in r['c']][:1] if r['t']=='Polygon' else [])
    for c in cs:
        if len(c)>1: dr.line([px(p) for p in c],fill=255,width=5)
RUN=np.asarray(R)>0
def route(a,b,box,climb=80.0,off=12.0):
    x0,y0,x1,y1=box; st=10
    nx,ny=int((x1-x0)/st)+1,int((y1-y0)/st)+1
    Z=np.array([[ground(x0+i*st,y0+j*st) for i in range(nx)] for j in range(ny)])
    O=np.array([[0.0 if RUN[int(round((D[3]-(y0+j*st))/10)),int(round((x0+i*st-D[0])/10))] else 1.0 for i in range(nx)] for j in range(ny)])
    s=(round((a[1]-y0)/st),round((a[0]-x0)/st)); t=(round((b[1]-y0)/st),round((b[0]-x0)/st))
    Dd={s:0};P={};q=[(0,s)]
    for dj,di in []: pass
    nb=[(1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1)]
    while q:
        d,u=heapq.heappop(q)
        if u==t: break
        if d>Dd[u]: continue
        for dj,di in nb:
            v=(u[0]+dj,u[1]+di)
            if not(0<=v[0]<ny and 0<=v[1]<nx): continue
            L=math.hypot(dj,di)*st; dz=Z[v]-Z[u]
            c=L*(1+off*O[v])+climb*max(0,dz)
            if d+c<Dd.get(v,1e18): Dd[v]=d+c;P[v]=u;heapq.heappush(q,(d+c,v))
    p=[t]
    while p[-1]!=s: p.append(P[p[-1]])
    pts=[(x0+i*st,y0+j*st) for j,i in reversed(p)]
    for _ in range(6): pts=[pts[0]]+[((pts[k-1][0]+2*pts[k][0]+pts[k+1][0])/4,(pts[k-1][1]+2*pts[k][1]+pts[k+1][1])/4) for k in range(1,len(pts)-1)]+[pts[-1]]
    return pts[::2]+[pts[-1]]
def line(a,b,n=60): return [(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n) for k in range(n+1)]
SB=((41325,-7518),(40806,-10047)); RES=((42131,-10311),(40884,-10027)); CV=(40499,-7432)
seg=[dict(name='Super Bee',kind='lift',pts=line(*SB)),
     dict(name='Ski into Copper Bowl',kind='ski',pts=route(SB[1],RES[0],(40300,-11300,42800,-9300))),
     dict(name='Resolution',kind='lift',pts=line(*RES)),
     dict(name='Ski to Center Village',kind='ski',pts=route(RES[1],CV,(39300,-10500,42000,-7100)))]
tot=0
for s in seg:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    L=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:])); tot+=L; s['km']=round(L/1000,2)
    off=sum(not RUN[int(round((D[3]-p[1])/10)),int(round((p[0]-D[0])/10))] for p in s['pts'])
    print(f"{s['name']:26s} {L/1000:4.1f} km {s['pts'][0][2]}->{s['pts'][-1][2]} m  off-run pts {off}/{len(s['pts'])}")
print('total km',round(tot/1000,1),'mi',round(tot/1609,1))
json.dump(seg,open(S+'/ski/route.json','w'))
