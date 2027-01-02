# Snow-loaded 3D spruce/fir along the Aspen flight corridor, from the winter forest texture (USDA NAIP).
# usage: mktrees.py route.json out.json [skip boxes e0,n0,e1,n1 ...]
import json, sys, numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
D=(-3000,-4000,9288,8288)
T=np.asarray(Image.open('ski/d_tex0.jpg').convert('L'),dtype=np.float32)/255
H,W=T.shape
R=json.load(open(sys.argv[1])); out=sys.argv[2]
skip=[tuple(map(float,b.split(','))) for b in sys.argv[3:]]
pts=np.array([p[:2] for s in R for p in s['pts']],dtype=np.float32)
e0,n0=pts.min(0)-900; e1,n1=pts.max(0)+900
rng=np.random.default_rng(11); st=6.0
E,N=np.meshgrid(np.arange(e0,e1,st),np.arange(n0,n1,st))
E=(E+rng.uniform(-st*0.45,st*0.45,E.shape)).ravel(); N=(N+rng.uniform(-st*0.45,st*0.45,N.shape)).ravel()
ok=(E>D[0]+5)&(E<D[2]-5)&(N>D[1]+5)&(N<D[3]-5); E,N=E[ok],N[ok]
keep=np.zeros(len(E),bool)
for p in pts[::3]: keep|=(E-p[0])**2+(N-p[1])**2<900**2
E,N=E[keep],N[keep]
for b in skip:
    m=(E>b[0])&(E<b[2])&(N>b[1])&(N<b[3]); E,N=E[~m],N[~m]
i=np.clip(((E-D[0])/2).astype(int),0,W-1); j=np.clip(((D[3]-N)/2).astype(int),0,H-1)
p=np.clip((0.50-T[j,i])/0.20,0,1)
sel=rng.random(len(E))<p*0.92; E,N=E[sel],N[sel]
TL=float(__import__('os').environ.get('TL','1e9'))
dd=np.fromfile('ski/ddem.f32','<f4').reshape(1230,1230)
ze=dd[np.clip(((D[3]-N)/10).astype(int),0,1229),np.clip(((E-D[0])/10).astype(int),0,1229)]
E,N=E[ze<TL],N[ze<TL]
h=rng.uniform(9,21,len(E))*(0.8+0.4*rng.random(len(E)))
json.dump([[round(float(a),1),round(float(b),1),round(float(c),1)] for a,b,c in zip(E,N,h)],open(out,'w'),separators=(',',':'))
print(out,len(E))
