# Camera keys and reveal windows for the Berthoud Pass ghost reel (2100 frames, 70 s at 30 fps)
import json, math, numpy as np
D=(-3000,-4000,9288,8288); N=1230
M=(-16000,-18000,24000,22000); MN=2001
dd=np.fromfile('ski/ddem.f32','<f4').reshape(N,N); md=np.fromfile('ski/mdem.f32','<f4').reshape(MN,MN)
def ground(e,n):
    if D[0]<e<D[2] and D[1]<n<D[3]: return float(dd[int(round((D[3]-n)/10)),int(round((e-D[0])/10))])
    return float(md[min(MN-1,max(0,int(round((M[3]-n)/20)))),min(MN-1,max(0,int(round((e-M[0])/20))))])
R=json.load(open('ski/route_bp.json'))
STEPS=[[340,600],[630,880],[910,1450],[1480,1830]]
rev=[None]*len(R)
for k,(a,b) in enumerate(STEPS):
    ids=[i for i,s in enumerate(R) if s['step']==k]
    Ls=[sum(math.dist(p[:2],q[:2]) for p,q in zip(R[i]['pts'],R[i]['pts'][1:])) for i in ids]
    t=a+10; span=(b-a-20)
    for i,L in zip(ids,Ls):
        d=span*L/sum(Ls); rev[i]=[round(t),round(t+d)]; t+=d
json.dump(rev,open('ski/reveal_bp.json','w'))
def along(pts,u):
    L=[0]
    for a,b in zip(pts,pts[1:]): L.append(L[-1]+math.dist(a[:2],b[:2]))
    s=u*L[-1]; k=max(0,min(len(pts)-2,np.searchsorted(L,s)-1)); q=(s-L[k])/max(1e-6,L[k+1]-L[k])
    a,b=pts[k],pts[k+1]; return [a[i]+(b[i]-a[i])*q for i in range(3)]
def head(f):
    f=min(max(f,rev[0][0]),rev[-1][1])
    for i,(a,b) in enumerate(rev):
        if a<=f<=b:
            u=(f-a)/max(1,b-a); u=u*u*(3-2*u); return along(R[i]['pts'],u)
        if i+1<len(rev) and b<f<rev[i+1][0]: return R[i]['pts'][-1]
    return R[-1]['pts'][-1]
K=[]
def key(f,p,t): K.append((round(f),[round(x) for x in p],[round(x) for x in t]))
def follow2(f0,f1,back,up,side,every=30):
    for f in range(f0,f1,every):
        t=head(f+6); a=head(f-30); b=head(f+40)
        dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy) or 1; dx/=L; dy/=L
        p=[t[0]-dx*back-dy*side,t[1]-dy*back+dx*side,0]; p[2]=max(t[2],ground(p[0],p[1]))+up
        key(f,p,[t[0],t[1],t[2]-40])
key(0,   (7600,-3600,7300),(2250,2150,3480))
key(100, (6300,-2500,6100),(2250,2150,3480))
key(170, (4700,-1300,5100),(2260,2100,3460))
key(250, (3500,-300,4400),(2265,2070,3440))
key(320, (2560,1300,3800),(2265,2060,3420))
def fixed(f0,f1,ox,oy,up,every=30):
    for f in range(f0,f1,every):
        t=head(f+6); p=[t[0]+ox,t[1]+oy,0]; p[2]=max(t[2],ground(p[0],p[1]))+up
        key(f,p,[t[0],t[1],t[2]-40])
OFF=[(342,(180,-520,260)),(600,(180,-520,260)),(640,(420,420,300)),(880,(420,420,300)),(925,(150,-600,330)),(1450,(150,-600,330)),(1490,(380,-480,300)),(1842,(380,-480,300))]
def offs(f):
    for (a,x),(b,y) in zip(OFF,OFF[1:]):
        if a<=f<=b:
            u=(f-a)/(b-a); u=u*u*(3-2*u); return [x[i]+(y[i]-x[i])*u for i in range(3)]
    return list(OFF[-1][1])
for f in range(342,1842,20):
    t=head(f+6); ox,oy,up=offs(f); p=[t[0]+ox,t[1]+oy,0]; p[2]=max(t[2],ground(p[0],p[1]))+up
    key(f,p,[t[0],t[1],t[2]-30])
key(1880,(2700,1300,3950),(2100,2100,3440))
key(1940,(3500,-300,4500),(2150,2120,3460))
key(2020,(6300,-2500,6100),(2250,2150,3480))
key(2100,(7600,-3600,7300),(2250,2150,3480))
json.dump(K,open('ski/path_bp.json','w'))
F=[k[0] for k in K]; P=[k[1] for k in K]
def cr(f):
    i=0
    while i<len(F)-2 and f>F[i+1]: i+=1
    u=min(1,max(0,(f-F[i])/(F[i+1]-F[i])))
    p0,p1,p2,p3=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
    return [0.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3) for a,b,c,d in zip(p0,p1,p2,p3)]
w=sorted((cr(f)[2]-ground(*cr(f)[:2]),f) for f in range(0,2101,3))
print('keys',len(K),'lowest clearance:',[(round(a),b) for a,b in w[:5]])
sp=[math.dist(cr(f),cr(f+1)) for f in range(0,2099)]
for a,b in [[0,100],[100,340]]+STEPS+[[1830,2099]]: print(a,b,'mean',round(np.mean(sp[a:b])),'max',round(max(sp[a:b])))
print(rev)
for a,b in [[100,170],[170,250],[250,330],[330,360],[1830,1870],[1870,1940],[1940,2020]]: print(a,b,'mean',round(np.mean(sp[a:b]),1),'max',round(max(sp[a:b]),1))
