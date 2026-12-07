import json,math,numpy as np
from scipy.ndimage import gaussian_filter
from shapely.geometry import shape,Point
D=(-3500,-4500,8788,7788);N=1230
dd=np.fromfile('../tel/ski/ddem.f32','<f4').reshape(N,N)
sm=gaussian_filter(dd,3)
W=[shape(f['geometry']) for f in json.load(open('wild.geojson'))['features']]
def g(a,e,n):
    fx=(e-D[0])/10;fy=(D[3]-n)/10;i=int(fx);j=int(fy);u=fx-i;v=fy-j
    return a[j,i]*(1-u)*(1-v)+a[j,i+1]*u*(1-v)+a[j+1,i]*(1-u)*v+a[j+1,i+1]*u*v
def grad(e,n): return ((g(sm,e+10,n)-g(sm,e-10,n))/20,(g(sm,e,n+10)-g(sm,e,n-10))/20)
def trace(e,n,stop=3380,st=8):
    p=[(e,n)];de,dn=0,0
    for k in range(3000):
        ge,gn=grad(e,n);L=math.hypot(ge,gn)
        if L<1e-4: break
        de,dn=0.75*de-0.25*ge/L,0.75*dn-0.25*gn/L;M=math.hypot(de,dn);de/=M;dn/=M
        e+=de*st;n+=dn*st;p.append((e,n))
        if g(dd,e,n)<stop or not(D[0]+50<e<D[2]-50 and D[1]+50<n<D[3]-50): break
        if k>30 and math.dist(p[-30],p[-1])<60: break
    return p
def stats(p):
    z=[g(dd,e,n) for e,n in p];L=sum(math.dist(a,b) for a,b in zip(p,p[1:]))
    sl=[math.degrees(math.atan2(z[k]-z[k+5],math.dist(p[k],p[k+5]))) for k in range(0,len(p)-5,5)]
    wild=any(w.contains(Point(e+250000,n+4200000)) for e,n in p[::5] for w in W)
    return dict(top=round(z[0]*3.28084),bot=round(z[-1]*3.28084),vert=round((z[0]-z[-1])*3.28084),len=round(L),maxsl=round(max(sl or[0])),mean=round(np.mean(sl or[0])),wild=wild,end=[round(p[-1][0]),round(p[-1][1])])
if __name__=='__main__':
    import sys
    for name,(e,n) in [('Mendoza',(5912,5116)),('Emma',(4902,6703)),('Greenback',(4478,6048)),('Three Needles',(7619,-2809)),('Wasatch',(4138,-2703)),('La Junta',(4929,-1978)),('Bridal',(6725,-4147)),('Ajax',(7808,1475)),('Ballard',(4701,-307)),('Silver',(975,-4045)),('Ingram',(7514,-59))]:
        # local summit: max within 80 m
        best=max(((g(dd,e+dx,n+dy),e+dx,n+dy) for dx in range(-80,81,10) for dy in range(-80,81,10)))
        print(name,'summit %.0f ft'%(best[0]*3.28084),round(best[1]),round(best[2]))
        for ang in range(0,360,45):
            s=(best[1]+60*math.cos(math.radians(ang)),best[2]+60*math.sin(math.radians(ang)))
            if g(dd,*s)>best[0]-5: continue
            p=trace(*s);print('   ',ang,stats(p))
