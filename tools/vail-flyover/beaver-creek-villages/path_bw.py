# Camera keys for the Beaver Creek village-to-village reel (1350 frames, 45 s at 30 fps)
import json, math, sys, numpy as np
S=sys.argv[1]
D=(3500,-1500,15500,10000)
dd=np.fromfile(S+'/ski/bdem_d.f32','<f4').reshape(1151,1201)
def ground(e,n):
    i=min(1200,max(0,int(round((e-D[0])/10)))); j=min(1150,max(0,int(round((D[3]-n)/10)))); return float(dd[j,i])
R=json.load(open(S+'/ski/route.json'))
def along(pts,u):
    L=[0]
    for a,b in zip(pts,pts[1:]): L.append(L[-1]+math.dist(a[:2],b[:2]))
    s=u*L[-1]; k=max(0,min(len(pts)-2,np.searchsorted(L,s)-1)); q=(s-L[k])/max(1e-6,L[k+1]-L[k])
    a,b=pts[k],pts[k+1]; return [a[i]+(b[i]-a[i])*q for i in range(3)]
K=[]
def key(f,p,t): K.append((round(f),[round(x) for x in p],[round(x) for x in t]))
def follow(seg,f0,f1,back,up,side,n,lead=0.10):
    pts=R[seg]['pts']
    for s in range(n):
        u=s/(n-1); t=along(pts,min(1,u*(1-lead)+lead*0.6)); a=along(pts,max(0,u-0.12)); b=along(pts,min(1,u+0.12))
        dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy) or 1; dx/=L; dy/=L
        p=[t[0]-dx*back-dy*side,t[1]-dy*back+dx*side,0]; p[2]=max(t[2],ground(p[0],p[1]))+up
        key(f0+(f1-f0)*u,p,[t[0],t[1],t[2]-40])
key(0,   (7300,14200,5200),(8000,4600,2600))       # high north: all three villages and the mountain
key(120, (8600,10300,4200),(9300,4700,2550))
key(175, (10200,6600,3150),(9450,4500,2550))       # drop to Beaver Creek Village
follow(0,215,420,950,680,-420,5)                   # 1 Strawberry Park Express
follow(1,450,720,950,680,380,6)                     # 2 ski to Bachelor Gulch
follow(2,760,930,950,680,-420,4)                    # 3 Bachelor Gulch Express
follow(3,960,1180,950,680,380,5)                    # 4 ski into Arrowhead
key(1250,(5200,12200,3900),(7200,5400,2500))
key(1350,(6800,15200,5600),(8000,4600,2600))       # pull back, whole route
json.dump(K,open(S+'/ski/path_bw.json','w'))
F=[k[0] for k in K]; P=[k[1] for k in K]
def cr(f):
    i=0
    while i<len(F)-2 and f>F[i+1]: i+=1
    u=min(1,max(0,(f-F[i])/(F[i+1]-F[i])))
    p0,p1,p2,p3=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
    return [0.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3) for a,b,c,d in zip(p0,p1,p2,p3)]
w=sorted((cr(f)[2]-ground(*cr(f)[:2]),f) for f in range(0,1351,5) if D[0]<cr(f)[0]<D[2] and D[1]<cr(f)[1]<D[3])
print('keys',len(K),'lowest clearance:',[(round(a),b) for a,b in w[:5]])
