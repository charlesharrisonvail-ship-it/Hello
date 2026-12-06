# Snow-loaded 3D spruce along the dream route, from the winter forest mask (stylized NAIP tiles t0_r_c.jpg, 2 m/px).
import json, numpy as np
from PIL import Image
D=(3000,-14000,52152,10576)
R=json.load(open('ski/route_dream.json'))
pts=np.array([p[:2] for s in R for p in s['pts']],dtype=np.float32)
# densify
dp=[]
for s in R:
    P=s['pts']
    for a,b in zip(P,P[1:]):
        n=max(1,int(np.hypot(b[0]-a[0],b[1]-a[1])/150))
        for k in range(n): dp.append((a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n))
dp=np.array(dp,np.float32)
rng=np.random.default_rng(11); st=7.0; RAD=800
out=[]
cache={}
def tex(r,c):
    if (r,c) not in cache: cache[(r,c)]=np.asarray(Image.open(f'ski/t0_{r}_{c}.jpg').convert('L'),dtype=np.float32)/255
    return cache[(r,c)]
for r in range(6):
    for c in range(12):
        e0=D[0]+c*4096; n0=D[1]+r*4096
        near=dp[(dp[:,0]>e0-RAD)&(dp[:,0]<e0+4096+RAD)&(dp[:,1]>n0-RAD)&(dp[:,1]<n0+4096+RAD)]
        if not len(near): continue
        E,N=np.meshgrid(np.arange(e0+st/2,e0+4096,st),np.arange(n0+st/2,n0+4096,st))
        E=(E+rng.uniform(-st*0.45,st*0.45,E.shape)).ravel(); N=(N+rng.uniform(-st*0.45,st*0.45,N.shape)).ravel()
        keep=np.zeros(len(E),bool)
        for p in near: keep|=(E-p[0])**2+(N-p[1])**2<RAD**2
        E,N=E[keep],N[keep]
        if not len(E): continue
        T=tex(r,c); i=np.clip(((E-e0)/2).astype(int),0,2047); j=np.clip(((n0+4096-N)/2).astype(int),0,2047)
        p=np.clip((0.42-T[j,i])/0.18,0,1); sel=rng.random(len(E))<p*0.9
        E,N=E[sel],N[sel]; h=rng.uniform(9,21,len(E))*(0.8+0.4*rng.random(len(E)))
        out+= [[round(float(a),1),round(float(b),1),round(float(c_),1)] for a,b,c_ in zip(E,N,h)]
        cache.clear()
json.dump(out,open('ski/trees_dream.json','w'),separators=(',',':')); print(len(out))
