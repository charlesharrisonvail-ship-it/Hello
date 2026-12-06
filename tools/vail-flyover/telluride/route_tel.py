# Telluride route on real lifts and runs (OpenSkiMap). Scene metres from UTM 13N (250000, 4200000).
import heapq, json, math, numpy as np
from PIL import Image, ImageDraw
D=(-3500,-4500,8788,7788); N=1230; PX=10
dd=np.fromfile('ski/ddem.f32','<f4').reshape(N,N)
def ground(e,n): return float(dd[min(N-1,max(0,int(round((D[3]-n)/PX)))),min(N-1,max(0,int(round((e-D[0])/PX))))])
sk=json.load(open('ski_local.json'))
R=Image.new('L',(N,N),0); dr=ImageDraw.Draw(R)
px=lambda p:((p[0]-D[0])/PX,(D[3]-p[1])/PX)
for r in sk['runs']:
    c=r['c']
    if len(c)>1: dr.line([px(p) for p in c],fill=255,width=4)
    if r['t']=='Polygon': dr.polygon([px(p) for p in c],fill=255)
RUN=np.asarray(R)>0
def onrun(e,n): return RUN[min(N-1,max(0,int(round((D[3]-n)/PX)))),min(N-1,max(0,int(round((e-D[0])/PX))))]
def route(a,b,climb=80.0,off=14.0,m=700):
    x0,y0,x1,y1=min(a[0],b[0])-m,min(a[1],b[1])-m,max(a[0],b[0])+m,max(a[1],b[1])+m
    st=10; nx,ny=int((x1-x0)/st)+1,int((y1-y0)/st)+1
    Z=np.array([[ground(x0+i*st,y0+j*st) for i in range(nx)] for j in range(ny)])
    O=np.array([[0.0 if onrun(x0+i*st,y0+j*st) else 1.0 for i in range(nx)] for j in range(ny)])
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
L={l['n']:l['c'] for l in sk['lifts'] if l['n']}
lift=lambda n:line(L[n][0],L[n][-1])
TOWN=(2702.6,2453.0)
SEG=[dict(step=0,name='Gondola from Telluride',kind='lift',gondola=1,pts=lift('Gondola Line 1')),
     dict(step=0,name='Gondola down to Mountain Village',kind='lift',gondola=1,pts=line(L['Gondola Line 2'][-1],L['Gondola Line 2'][0])),
     dict(step=1,name='Village Express',kind='lift',pts=lift('Village Express')),
     dict(step=1,name='Ski to Polar Queen',kind='ski',pts=via(L['Village Express'][-1],L['Polar Queen Express'][0])),
     dict(step=1,name='Polar Queen Express',kind='lift',pts=lift('Polar Queen Express')),
     dict(step=2,name='Ski over to Gold Hill',kind='ski',pts=via(L['Polar Queen Express'][-1],L['Gold Hill Express'][0])),
     dict(step=2,name='Gold Hill Express',kind='lift',pts=lift('Gold Hill Express')),
     dict(step=2,name='Majestic',kind='ski',pts=via(L['Gold Hill Express'][-1],L['Revelation Lift'][0])),
     dict(step=2,name='Revelation Lift',kind='lift',pts=lift('Revelation Lift')),
     dict(step=3,name='See Forever and The Plunge home to town',kind='ski',pts=via(L['Revelation Lift'][-1],(1878.0,-869.4),(1936.1,60.7),(1721.8,325.8),(2056.1,1261.0),(2300.1,1829.7),(2423.8,2057.0),(2647.1,2417.7)))]
tot=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    off=sum(not onrun(p[0],p[1]) for p in s['pts'])
    print(s['step'],f"{s['name']:46s} {Ln/1000:.2f} km {s['pts'][0][2]}->{s['pts'][-1][2]} m ({round(s['pts'][-1][2]*3.2808)} ft) off-run {off}/{len(s['pts'])}")
print('total',round(tot/1000,2),'km',round(tot/1609.34,1),'mi')
json.dump(SEG,open('ski/route_tel.json','w'))
