# Camera keys for the Vail villages reel (1800 frames, 60 s at 30 fps)
import json, math, numpy as np
D=(-3000,-4000,9288,8288); N=1230
M=(-16000,-18000,24000,22000); MN=2001
dd=np.fromfile('ski/ddem.f32','<f4').reshape(N,N); md=np.fromfile('ski/mdem.f32','<f4').reshape(MN,MN)
def ground(e,n):
    if D[0]<e<D[2] and D[1]<n<D[3]: return float(dd[int(round((D[3]-n)/10)),int(round((e-D[0])/10))])
    return float(md[min(MN-1,max(0,int(round((M[3]-n)/20)))),min(MN-1,max(0,int(round((e-M[0])/20))))])
K=[]
def key(f,p,t): K.append((f,[round(x,1) for x in p],[round(x,1) for x in t]))
def orbit(f0,f1,c,r,h,a0,a1,n):
    th=ground(*c)+15
    for s in range(n):
        u=s/(n-1); a=math.radians(a0+(a1-a0)*u)
        key(round(f0+(f1-f0)*u),(c[0]+r*math.sin(a),c[1]+r*math.cos(a),h),(c[0],c[1],th))
LH=(120,6560); VV=(1400,6280); GP=(1820,6040)
key(0,   (2600,14500,6200),(2600,2600,3000))    # all of Vail Mountain from the north
key(110, (1200,11500,4700),(1000,5200,2700))
key(200, (300,8900,3500),(150,6300,2500))       # come down over Lionshead
orbit(260,560,LH,780,3050,-35,25,6)             # 1 Lionshead Village
key(620, (1050,7300,3000),(1300,6300,2480))     # east along Gore Creek
orbit(670,950,VV,640,3080,-30,30,5)             # 2 Vail Village
orbit(1010,1230,GP,680,3120,0,55,5)             # 3 Golden Peak, swinging to look up Beaver Dam and the front side
key(1300,(2600,6700,3500),(2200,3800,3200))     # rise up the front side
key(1380,(2400,5000,4300),(3200,1800,3250))
key(1470,(2600,3700,4600),(4700,1500,3200))     # over the top: the Back Bowls
key(1560,(3500,3900,5000),(5800,700,3100))      # east over the bowls toward Blue Sky
key(1650,(3600,7600,6300),(4300,800,3000))      # pull back: the whole ski area
key(1740,(3400,10800,7400),(3800,1300,2900))
key(1800,(3300,11800,7800),(3700,1400,2900))
json.dump(K,open('ski/path_vl.json','w'))
F=[k[0] for k in K]; P=[k[1] for k in K]
def cr(f):
    i=0
    while i<len(F)-2 and f>F[i+1]: i+=1
    u=min(1,max(0,(f-F[i])/(F[i+1]-F[i])))
    p0,p1,p2,p3=P[max(0,i-1)],P[i],P[i+1],P[min(len(P)-1,i+2)]
    return [0.5*((2*b)+(-a+c)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3) for a,b,c,d in zip(p0,p1,p2,p3)]
w=sorted((cr(f)[2]-ground(*cr(f)[:2]),f) for f in range(0,1801,3))
print('keys',len(K),'lowest clearance:',[(round(a),b) for a,b in w[:5]])
sp=[math.dist(cr(f),cr(f+1)) for f in range(0,1799)]
for a,b in [[0,110],[110,260],[260,560],[560,670],[670,950],[950,1010],[1010,1230],[1230,1650],[1650,1799]]: print(a,b,'mean',round(np.mean(sp[a:b])),'max',round(max(sp[a:b])))
print('ground at villages',[round(ground(*c)) for c in (LH,VV,GP)])
