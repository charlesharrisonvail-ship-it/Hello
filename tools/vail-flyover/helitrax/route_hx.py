# Helitrax-style heli-ski day out of Mountain Village, Telluride. Scene metres from UTM 13N (250000, 4200000).
# Ski lines are illustrative fall lines traced on USGS 3DEP terrain; drops kept outside designated wilderness.
import json,math,numpy as np
from desc import g,dd,sm,trace,stats,W
from shapely.geometry import Point,LineString
import json as _j
B=_j.load(open('ski/tel_buildings.json'))
def clear(e,n,r=45): return all(min(math.dist((e,n),p) for p in b['r'][0])>r for b in B)
def summit(e,n,R=80):
    return max(((g(dd,e+dx,n+dy),e+dx,n+dy) for dx in range(-R,R+1,10) for dy in range(-R,R+1,10)))
# take-off / landing pad at Mountain Village: flattest clear spot near the Peaks
best=None
for e in range(-1200,-500,20):
    for n in range(1900,2500,20):
        s=max(abs(g(dd,e+10,n)-g(dd,e-10,n)),abs(g(dd,e,n+10)-g(dd,e,n-10)))
        if clear(e,n) and s>0.08 and (best is None or s<best[0]): best=(s,e,n)
PAD=(best[1],best[2]); print('pad',PAD,round(best[0],2))
EM=summit(4902,6703); WA=summit(4158,-2703)
print('Emma %.0f ft'%(EM[0]*3.28084),EM[1:],' Wasatch %.0f ft'%(WA[0]*3.28084),WA[1:])
def drop(top,ang):
    s=(top[1]+60*math.cos(math.radians(ang)),top[2]+60*math.sin(math.radians(ang)))
    p=trace(*s)
    # smooth the line a little
    for _ in range(4): p=[p[0]]+[((p[k-1][0]+2*p[k][0]+p[k+1][0])/4,(p[k-1][1]+2*p[k][1]+p[k+1][1])/4) for k in range(1,len(p)-1)]+[p[-1]]
    return p[::2]+[p[-1]]
S1=drop(EM,0); S2=drop(WA,45)
def flight(a,b,cruise=230,n=140):
    za=g(dd,*a) if -3400<a[0]<8700 and -4400<a[1]<7700 else 3000; zb=g(dd,*b)
    L=math.dist(a,b); pts=[]
    # gentle arc to the side so the path reads as a flight, not a ruler line
    dx,dy=(b[0]-a[0])/L,(b[1]-a[1])/L; px,py=-dy,dx
    for k in range(n+1):
        u=k/n; bow=math.sin(math.pi*u)*L*0.06
        e=a[0]+(b[0]-a[0])*u+px*bow; nn=a[1]+(b[1]-a[1])*u+py*bow
        pts.append([e,nn])
    # terrain envelope: highest ground within 250 m along track ahead/behind
    gr=[max(g(dd,e+ox,nn+oy) for ox in (-120,0,120) for oy in (-120,0,120)) for e,nn in pts]
    env=[max(gr[max(0,k-8):k+9]) for k in range(len(gr))]
    h=[]
    for k,(e,nn) in enumerate(pts):
        u=k/n; ramp=min(1,u/0.2,(1-u)/0.2); ramp=ramp*ramp*(3-2*ramp)
        h.append(za+(zb-za)*u+ramp*cruise)
    gl=[g(dd,e,nn) if -3400<e<8700 and -4400<nn<7700 else 0 for e,nn in pts]
    for it in range(40):
        for k in range(len(h)):
            u=k/n; m=min(1,u/0.05,(1-u)/0.05); h[k]=max(h[k],env[k]*0+gl[k]+8+150*m)
        h=[h[0]]+[(h[k-1]+2*h[k]+h[k+1])/4 for k in range(1,len(h)-1)]+[h[-1]]
    h[0]=za+2; h[-1]=zb+2
    return [[round(e),round(nn),round(z)] for (e,nn),z in zip(pts,h)]
SEG=[dict(step=0,name='Lift off from Mountain Village',kind='heli',pts=flight(PAD,S1[0])),
     dict(step=1,name='Mount Emma line',kind='ski',pts=S1),
     dict(step=2,name='Fly to Wasatch Mountain',kind='heli',pts=flight(S1[-1],S2[0])),
     dict(step=3,name='Wasatch Mountain line',kind='ski',pts=S2),
     dict(step=4,name='Fly home to Mountain Village',kind='heli',pts=flight(S2[-1],PAD))]
tot=0
for s in SEG:
    if s['kind']=='ski':
        s['pts']=[[round(e),round(n),round(g(dd,e,n))] for e,n in s['pts']]
        st=stats([p[:2] for p in s['pts']]); print(' ',st)
    Ln=sum(math.dist(a[:2],b[:2]) for a,b in zip(s['pts'],s['pts'][1:]));tot+=Ln
    wild=any(w.intersects(LineString([(p[0]+250000,p[1]+4200000) for p in s['pts']])) for w in W)
    clr=min(p[2]-g(dd,p[0],p[1]) for p in s['pts'][3:-3]) if s['kind']=='heli' else 0
    print(s['step'],f"{s['name']:32s} {Ln/1000:.2f} km {s['pts'][0][2]}->{s['pts'][-1][2]} m ({round(s['pts'][0][2]*3.28084)}->{round(s['pts'][-1][2]*3.28084)} ft) wilderness={wild} minclear={clr:.0f}")
print('total',round(tot/1000,2),'km',round(tot/1609.34,1),'mi')
json.dump(SEG,open('ski/route_hx.json','w'))
