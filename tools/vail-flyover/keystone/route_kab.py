# Keystone and Arapahoe Basin routes on real lifts and runs (OpenSkiMap). Scene metres from UTM 13N (360123, 4380285).
import heapq, json, math, sys, numpy as np
from PIL import Image, ImageDraw
D=(54000,-5000,69000,11000)
dd=np.fromfile('ski/ddem.f32','<f4').reshape(1601,1501)
def ground(e,n): return float(dd[int(round((D[3]-n)/10)),int(round((e-D[0])/10))])
runs=json.load(open('ski_local.json'))['runs']
R=Image.new('L',(1501,1601),0); dr=ImageDraw.Draw(R)
px=lambda p:((p[0]-D[0])/10,(D[3]-p[1])/10)
for r in runs:
    for c in ([r['c']] if r['t']=='LineString' else [r['c'][0]]):
        if len(c)>1: dr.line([px(p) for p in c],fill=255,width=5)
        if r['t']=='Polygon': dr.polygon([px(p) for p in c],fill=255)
RUN=np.asarray(R)>0
def route(a,b,box,climb=80.0,off=12.0):
    x0,y0,x1,y1=box; st=10; nx,ny=int((x1-x0)/st)+1,int((y1-y0)/st)+1
    Z=np.array([[ground(x0+i*st,y0+j*st) for i in range(nx)] for j in range(ny)])
    O=np.array([[0.0 if RUN[int(round((D[3]-(y0+j*st))/10)),int(round((x0+i*st-D[0])/10))] else 1.0 for i in range(nx)] for j in range(ny)])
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
def line(a,b,n=60): return [(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n) for k in range(n+1)]
def box(a,b,m=900): return (min(a[0],b[0])-m,min(a[1],b[1])-m,max(a[0],b[0])+m,max(a[1],b[1])+m)
OUT={}
NP=(59802,-964); OB=((59134,-2258),(60815,-2597))
OUT['ks']=[dict(name='River Run Gondola',kind='lift',gondola=1,pts=line((59061,4149),(59067,1245))),
     dict(name='Outpost Gondola',kind='lift',gondola=1,pts=line((59110,1170),NP)),
     dict(name='Ski down to the Outback',kind='ski',pts=route(NP,OB[0],box(NP,OB[0]))),
     dict(name='Outback Express',kind='lift',pts=line(*OB))]
BM=((65030,8056),(65162,7210)); LW=((65456,7168),(64834,6161)); ZU=((64137,5078),(64919,5998)); BASE=(65061,8096)
OUT['ab']=[dict(name='Black Mountain Express',kind='lift',pts=line(*BM)),
     dict(name='Lenawee Express',kind='lift',pts=line(*LW)),
     dict(name='Ski into Montezuma Bowl',kind='ski',pts=route(LW[1],ZU[0],box(LW[1],ZU[0]))),
     dict(name='Zuma Lift',kind='lift',pts=line(*ZU)),
     dict(name='Ski home to the base',kind='ski',pts=route(ZU[1],BASE,box(ZU[1],BASE)))]
for k,seg in OUT.items():
    tot=0
    for s in seg:
        s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
        L=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=L
        off=sum(not RUN[int(round((D[3]-p[1])/10)),int(round((p[0]-D[0])/10))] for p in s['pts'])
        print(k,f"{s['name']:26s} {L/1000:.2f} km {s['pts'][0][2]}->{s['pts'][-1][2]} m ({round(s['pts'][-1][2]*3.2808)} ft) off-run {off}/{len(s['pts'])}")
    print(k,'total',round(tot/1000,1),'km',round(tot/1609,1),'mi')
    json.dump(seg,open(f'ski/route_{k}.json','w'))
