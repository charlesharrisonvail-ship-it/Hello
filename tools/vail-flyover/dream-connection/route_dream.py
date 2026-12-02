# Breckenridge -> Arrowhead "dream connection": real lifts/runs (OpenSkiMap) + clearly marked dream lifts.
# Scene metres from UTM 13N (360123, 4380285).
import heapq, json, math, numpy as np
from PIL import Image, ImageDraw
D=(3000,-14000,52152,10576); NX,NY=2460,1230
dd=np.fromfile('ski/ddem.f32','<f4').reshape(NY,NX)
gx=lambda e:(e-D[0])/(D[2]-D[0])*(NX-1); gy=lambda n:(D[3]-n)/(D[3]-D[1])*(NY-1)
def ground(e,n): return float(dd[int(round(gy(n))),int(round(gx(e)))])
C=json.load(open('corr_local.json'))
R=Image.new('L',(NX,NY),0); dr=ImageDraw.Draw(R)
px=lambda p:(gx(p[0]),gy(p[1]))
for r in C['runs']:
    c=r['c']
    if len(c)>1: dr.line([px(p) for p in c],fill=255,width=3)
    if r['t']=='Polygon': dr.polygon([px(p) for p in c],fill=255)
RUN=np.asarray(R)>0
def onrun(e,n): return RUN[int(round(gy(n))),int(round(gx(e)))]
def route(a,b,m=900,climb=60.0,off=12.0):
    x0,y0,x1,y1=min(a[0],b[0])-m,min(a[1],b[1])-m,max(a[0],b[0])+m,max(a[1],b[1])+m; st=20
    nx,ny=int((x1-x0)/st)+1,int((y1-y0)/st)+1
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
    pts[0]=a;pts[-1]=b
    for _ in range(6): pts=[pts[0]]+[((pts[k-1][0]+2*pts[k][0]+pts[k+1][0])/4,(pts[k-1][1]+2*pts[k][1]+pts[k+1][1])/4) for k in range(1,len(pts)-1)]+[pts[-1]]
    return pts
def line(a,b,n=60): return [(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n) for k in range(n+1)]
L=lambda name,a,b,**k:dict(name=name,kind='lift',pts=line(a,b),**k)
S=lambda name,a,b,step,**k:dict(name=name,kind='ski',step=step,pts=route(a,b,**k))
CONN=json.load(open('../vail/ski/route.json'))
IMP=((45820,-10864),(45147,-10468)); RES=(40883,-10027); CV=(40499,-7431); VP=(35268,-3917); PETE=(27539,903); EN=(20893,6027)
MIN=(16950,3200); MTOP=(12600,2500); LARK=(11342,2914); BCV=(9786,4718)
SP=((9489,4508),(7676,3635)); BG=((7552,6734),(7184,4926)); AH=(5771,7859)
SEG=[
 L('BreckConnect Gondola',(49781,-9115),(48119,-9578),gondola=1,step=0),
 L('Colorado SuperChair',(48028,-9614),(46526,-10685),step=0),
 S('Ski to the chair',(46526,-10685),(46621,-11244),m=500,step=0),
 L('Chairlift to Imperial',(46621,-11244),(45708,-10899),step=0),
 S('Ski to Imperial',(45708,-10899),IMP[0],m=300,step=0),
 L('Imperial SuperChair',*IMP,step=0),
 L('Dream gondola over the Tenmile Range',IMP[1],RES,gondola=1,dream=1,step=0),
 S('Ski Copper to Center Village',RES,CV,step=1),
 L('Dream gondola to Vail Pass',CV,VP,gondola=1,dream=1,step=1),
 L('Dream gondola to Blue Sky Basin',VP,PETE,gondola=1,dream=1,step=1),
 S('Ski Blue Sky Basin to Tea Cup',PETE,(24813,2221),m=900,step=2),
 L('Tea Cup Express',(24813,2221),(25156,4171),step=2),
 S("Ski the ridge to Eagle's Nest",(25156,4171),EN,m=900,step=2),
 dict(name='Minturn Mile',kind='ski',pts=[p[:2] for p in CONN[0]['pts']],step=2),
 L('Dream gondola, Minturn to Meadow Mountain',MIN,MTOP,gondola=1,dream=1,step=2),
 L('Dream gondola to Beaver Creek',MTOP,LARK,gondola=1,dream=1,step=2),
 dict(name='Down to Beaver Creek Village',kind='ski',pts=[p[:2] for p in CONN[3]['pts']],step=2),
 S('Over to Strawberry Park',BCV,SP[0],m=400,step=3),
 L('Strawberry Park Express',*SP,step=3),
 S('Ski to Bachelor Gulch',SP[1],BG[0],step=3),
 L('Bachelor Gulch Express',*BG,step=3),
 S('Ski to Arrowhead',BG[1],AH,step=3),
]
tot=0;dream=0
for s in SEG:
    s['pts']=[[round(e),round(n),round(ground(e,n))] for e,n in s['pts']]
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    if s.get('dream'):dream+=Ln
    off=sum(not onrun(p[0],p[1]) for p in s['pts']) if s['kind']=='ski' else '-'
    print(f"{s['step']} {s['name']:44s} {Ln/1000:5.2f} km {s['pts'][0][2]}->{s['pts'][-1][2]} m  off-run {off}/{len(s['pts'])}")
print('total',round(tot/1000,1),'km',round(tot/1609,1),'mi; dream',round(dream/1609,1),'mi')
json.dump(SEG,open('ski/route_dream.json','w'))
