# Camera keys for the Breckenridge -> Arrowhead dream reel (1350 frames, 45 s)
import json, math, numpy as np
D=(3000,-14000,52152,10576); NX,NY=2460,1230
W=(-27000,-36000,77000,42000); WX,WY=2081,1561
dd=np.fromfile('ski/ddem.f32','<f4').reshape(NY,NX); wd=np.fromfile('ski/wdem.f32','<f4').reshape(WY,WX)
def ground(e,n):
    if D[0]<e<D[2] and D[1]<n<D[3]: return float(dd[int(round((D[3]-n)/(D[3]-D[1])*(NY-1))),int(round((e-D[0])/(D[2]-D[0])*(NX-1)))])
    return float(wd[min(WY-1,max(0,int(round((W[3]-n)/(W[3]-W[1])*(WY-1))))),min(WX-1,max(0,int(round((e-W[0])/(W[2]-W[0])*(WX-1)))))])
R=json.load(open('ski/route_dream.json'))
STEPS=[[310,720],[750,1140],[1170,1640],[1670,1980]]
# reveal window per segment, proportional to length inside its step
rev=[None]*len(R)
for k,(a,b) in enumerate(STEPS):
    ids=[i for i,s in enumerate(R) if s['step']==k]
    Ls=[sum(math.dist(p[:2],q[:2]) for p,q in zip(R[i]['pts'],R[i]['pts'][1:])) for i in ids]
    t=a+10; span=(b-a-20)
    for i,L in zip(ids,Ls):
        d=span*L/sum(Ls); rev[i]=[round(t),round(t+d)]; t+=d
json.dump(rev,open('ski/reveal_dream.json','w'))
def steppts(k):
    P=[]
    for s in R:
        if s['step']==k: P+=s['pts']
    return P
def along(pts,u):
    L=[0]
    for a,b in zip(pts,pts[1:]): L.append(L[-1]+math.dist(a[:2],b[:2]))
    s=u*L[-1]; k=max(0,min(len(pts)-2,np.searchsorted(L,s)-1)); q=(s-L[k])/max(1e-6,L[k+1]-L[k])
    a,b=pts[k],pts[k+1]; return [a[i]+(b[i]-a[i])*q for i in range(3)]
K=[]
def head(f):
    f=min(max(f,rev[0][0]),rev[-1][1])
    for i,(a,b) in enumerate(rev):
        if a<=f<=b:
            u=(f-a)/max(1,b-a); u=u*u*(3-2*u); return along(R[i]['pts'],u)
        if i+1<len(rev) and b<f<rev[i+1][0]: return R[i]['pts'][-1]
    return R[-1]['pts'][-1]
def follow2(f0,f1,back,up,side,every=22):
    fs=list(range(f0,f1,every))
    for f in fs:
        t=head(f+6); a=head(f-30); b=head(f+40)
        dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy) or 1; dx/=L; dy/=L
        p=[t[0]-dx*back-dy*side,t[1]-dy*back+dx*side,0]; p[2]=max(t[2],ground(p[0],p[1]))+up
        key(f,p,[t[0],t[1],t[2]-60])
def key(f,p,t): K.append((round(f),[round(x) for x in p],[round(x) for x in t]))
def follow(k,f0,f1,back,up,side,n,lead=0.10,win=0.12):
    pts=steppts(k)
    for s in range(n):
        u=s/(n-1); t=along(pts,min(1,u*(1-lead)+lead*0.6)); a=along(pts,max(0,u-win)); b=along(pts,min(1,u+win))
        dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy) or 1; dx/=L; dy/=L
        p=[t[0]-dx*back-dy*side,t[1]-dy*back+dx*side,0]; p[2]=max(t[2],ground(p[0],p[1]))+up
        key(f0+(f1-f0)*u,p,[t[0],t[1],t[2]-60])
key(0,   (64500,-15500,15500),(25000,1000,2600))
key(190, (61500,-14500,14000),(25500,800,2600))
key(262, (55500,-12200,7800),(48300,-9500,3000))
follow2(312,722,2000,1300,-700,every=30)
follow2(752,1142,3000,2000,-900,every=40)
follow2(1172,1642,2500,1600,-800,every=34)
follow2(1672,1982,1800,1150,-800,every=30)
key(2030,(2500,10000,6800),(14000,1500,2400))
key(2120,(-9000,14500,12500),(24000,-1500,2600))
key(2250,(-13000,15500,14800),(26000,-2500,2600))
key(2400,(-14500,16000,15500),(26500,-2700,2600))
json.dump(K,open('ski/path_dream.json','w'))
F=[k[0] for k in K]; P=[k[1] for k in K]
def cr(f):
    i=0
    while i<len(F)-2 and f>F[i+1]: i+=1
    u=min(1,max(0,(f-F[i])/(F[i+1]-F[i])))
    p0,p1,p2,p3=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
    return [0.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3) for a,b,c,d in zip(p0,p1,p2,p3)]
w=sorted((cr(f)[2]-ground(*cr(f)[:2]),f) for f in range(0,2401,3))
print('keys',len(K),'lowest clearance:',[(round(a),b) for a,b in w[:5]])
sp=[math.dist(cr(f),cr(f+1)) for f in range(0,2399)]; print('max speed m/frame',round(max(sp)),'at',sp.index(max(sp)))
print(rev)
print(sorted(((round(s),f) for f,s in enumerate(sp)),reverse=True)[:8])
print('mean',round(np.mean(sp)))

for a,b in [[312,722],[752,1142],[1172,1642],[1672,1982],[1982,2120],[2120,2399]]: print(a,b,'mean',round(np.mean(sp[a:b])),'max',round(max(sp[a:b])))
print([round(sp[f]) for f in range(1930,2000,5)])
print([k for k in K if 1900<k[0]<2130])
