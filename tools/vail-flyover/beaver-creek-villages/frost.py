# Turns dark summer timber in a winter texture into snow-loaded forest.
# usage: frost.py in.jpg out.jpg [strength] [px_per_tree]
import sys, numpy as np
from PIL import Image
from PIL import ImageFilter
def gf(x,r):
    if r<=0: return x
    R=max(1,int(3*r+0.5)); k=np.exp(-np.arange(-R,R+1)**2/(2*r*r)).astype(np.float32); k/=k.sum()
    for ax in (0,1):
        p=np.pad(x,[(R,R) if a==ax else (0,0) for a in (0,1)],mode='edge'); y=np.zeros_like(x)
        for t,w in enumerate(k): y+=w*(p[t:t+x.shape[0]] if ax==0 else p[:,t:t+x.shape[1]])
        x=y
    return x
src,dst=sys.argv[1],sys.argv[2]; S=float(sys.argv[3]) if len(sys.argv)>3 else 0.62; P=float(sys.argv[4]) if len(sys.argv)>4 else 1.0
im=Image.open(src); alpha=im.getchannel('A') if im.mode=='RGBA' else None
a=np.asarray(im.convert('RGB'),dtype=np.float32)/255
L=a@np.array([0.3,0.55,0.15],np.float32)
m=np.clip((0.74-gf(L,1.0*P))/0.12,0,1)           # timber mask
m=gf(m,0.6*P)
sh=np.clip(gf(L,25*P)-0.75,-0.05,0.05)
rng=np.random.default_rng(7)
n=gf(rng.standard_normal(L.shape).astype(np.float32),0.75*P); n/=n.std()+1e-6
dens=np.clip(0.55-L,0,0.5)*2                       # darker timber -> denser trees
tr=np.clip((n-(0.95-0.9*dens))*1.8,0,1)           # individual snowy crowns showing dark needles
snow=np.array([0.74,0.81,0.82],np.float32)*(1.0+0.6*sh)[...,None]
fro=snow*(1-0.6*tr[...,None])+np.array([0.20,0.28,0.27],np.float32)*0.6*tr[...,None]
out=a*(1-S*m[...,None])+fro*(S*m[...,None])
o=Image.fromarray((np.clip(out,0,1)*255).astype(np.uint8))
if alpha is not None: o.putalpha(alpha)
o.save(dst,quality=93) if dst.endswith('.jpg') else o.save(dst)
