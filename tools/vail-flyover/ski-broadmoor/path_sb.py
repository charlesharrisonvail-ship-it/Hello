# Camera keys and reveal windows for the Ski Broadmoor ghost reel (2100 frames, 70 s at 30 fps)
import json, math, numpy as np
D=(-3000,-4000,9288,8288); N=1230
M=(-16000,-18000,24000,22000); MN=2001
dd=np.fromfile('ski/ddem.f32','<f4').reshape(N,N); md=np.fromfile('ski/mdem.f32','<f4').reshape(MN,MN)
def ground(e,n):
    if D[0]<e<D[2] and D[1]<n<D[3]: return float(dd[int(round((D[3]-n)/10)),int(round((e-D[0])/10))])
    return float(md[min(MN-1,max(0,int(round((M[3]-n)/20)))),min(MN-1,max(0,int(round((e-M[0])/20))))])
R=json.load(open('ski/route_sb.json'))
STEPS=[[340,560],[590,800],[830,1040],[1070,1290],[1320,1830]]
rev=[None]*len(R)
for k,(a,b) in enumerate(STEPS):
    ids=[i for i,s in enumerate(R) if s['step']==k]
    Ls=[sum(math.dist(p[:2],q[:2]) for p,q in zip(R[i]['pts'],R[i]['pts'][1:])) for i in ids]
    t=a+10; span=(b-a-20)
    for i,L in zip(ids,Ls):
        d=span*L/sum(Ls); rev[i]=[round(t),round(t+d)]; t+=d
json.dump(rev,open('ski/reveal_sb.json','w'))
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
key(0,   (8200,7600,5200),(1900,1950,2050))
key(100, (6600,6200,4300),(1900,1950,2050))
key(170, (5000,4800,3500),(1950,1950,2040))
key(250, (3700,3600,2900),(2050,2000,2030))
key(320, (2950,2750,2450),(2250,2150,2010))
def fixed(f0,f1,ox,oy,up,every=30):
    for f in range(f0,f1,every):
        t=head(f+6); p=[t[0]+ox,t[1]+oy,0]; p[2]=max(t[2],ground(p[0],p[1]))+up
        key(f,p,[t[0],t[1],t[2]-40])
OFF=[(342,(420,260,240)),(560,(420,260,240)),(595,(360,-260,230)),(800,(360,-260,230)),(835,(420,260,240)),(1040,(420,260,240)),(1075,(360,-300,230)),(1290,(360,-300,230)),(1330,(520,-380,340)),(1842,(520,-380,340))]
def offs(f):
    for (a,x),(b,y) in zip(OFF,OFF[1:]):
        if a<=f<=b:
            u=(f-a)/(b-a); u=u*u*(3-2*u); return [x[i]+(y[i]-x[i])*u for i in range(3)]
    return list(OFF[-1][1])
for f in range(342,1842,20):
    t=head(f+6); ox,oy,up=offs(f); p=[t[0]+ox,t[1]+oy,0]; p[2]=max(t[2],ground(p[0],p[1]))+up
    key(f,p,[t[0],t[1],t[2]-30])
key(1880,(2800,5000,2400),(1820,4850,1930))
key(1940,(3800,5400,2900),(1800,4300,1950))
key(2020,(6400,6400,4100),(1900,3200,2000))
key(2100,(8200,7600,5200),(1900,2700,2050))
json.dump(K,open('ski/path_sb.json','w'))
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
for a,b in [[100,170],[170,250],[250,330],[330,360],[1830,1870],[1870,1940],[1940,2020],[540,620],[780,860],[1020,1100],[1270,1350]]: print(a,b,'mean',round(np.mean(sp[a:b]),1),'max',round(max(sp[a:b]),1))
