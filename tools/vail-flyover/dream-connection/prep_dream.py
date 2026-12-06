"""Winter trail-map textures for the Breckenridge -> Arrowhead corridor, tiled 4096 m (2 m/px) with seam-free margins."""
import json, sys, os, numpy as np
from PIL import Image, ImageDraw, ImageFilter
Image.MAX_IMAGE_PIXELS=None
D=(3000,-14000,52152,10576); NX,NY=2460,1230; RW,CW=6,12; M=192
dd=np.fromfile('ski/ddem.f32','<f4').reshape(NY,NX)
ski=json.load(open('corr_local.json'))
def gf(x,r):
    if r<=0: return x
    R=max(1,int(3*r+0.5)); k=np.exp(-np.arange(-R,R+1)**2/(2*r*r)).astype(np.float32); k/=k.sum()
    for ax in (0,1):
        p=np.pad(x,[(R,R) if a==ax else (0,0) for a in (0,1)],mode='edge'); y=np.zeros_like(x)
        for t,w in enumerate(k): y+=w*(p[t:t+x.shape[0]] if ax==0 else p[:,t:t+x.shape[1]])
        x=y
    return x
def frost(a,S,P,seed):
    L=a@np.array([0.3,0.55,0.15],np.float32)
    m=np.clip((0.74-gf(L,1.0*P))/0.12,0,1); m=gf(m,0.6*P)
    sh=np.clip(gf(L,25*P)-0.75,-0.05,0.05)
    rng=np.random.default_rng(seed)
    n=gf(rng.standard_normal(L.shape).astype(np.float32),0.75*P); n/=n.std()+1e-6
    dens=np.clip(0.55-L,0,0.5)*2; tr=np.clip((n-(0.95-0.9*dens))*1.8,0,1)
    snow=np.array([0.74,0.81,0.82],np.float32)*(1.0+0.6*sh)[...,None]
    fro=snow*(1-0.6*tr[...,None])+np.array([0.20,0.28,0.27],np.float32)*0.6*tr[...,None]
    return a*(1-S*m[...,None])+fro*(S*m[...,None])
def stylize(rgb,e,ext,px_m,thr,seed):
    x0,y0,x1,y1=ext; H,W=rgb.shape[:2]
    a=rgb.astype('f4')/255; r,g,b=a[...,0],a[...,1],a[...,2]; v=a.max(-1); sat0=(v-a.min(-1))/(v+1e-4)
    gy,gx=np.gradient(gf(e.astype(np.float32),max(0.0,14/px_m)),px_m); az,alt=np.radians(300),np.radians(38)
    slope=np.arctan(np.hypot(gx,gy)); aspect=np.arctan2(-gx,gy)
    hs=np.sin(alt)*np.cos(slope)+np.cos(alt)*np.sin(slope)*np.cos(az-aspect); hs=np.clip((hs-0.15)/0.85,0,1)
    vb=gf(v,max(1,3/px_m))
    forest=np.clip((thr-vb)/0.035+0.5,0,1)*np.clip((g-b)*8+0.8,0,1)
    forest[e>3500]=0; forest[(e<2950)&(sat0<0.12)]=0
    fm=Image.fromarray((forest*255).astype('u1')); d=ImageDraw.Draw(fm)
    P=lambda p:((p[0]-x0)/(x1-x0)*W,(y1-p[1])/(y1-y0)*H)
    for f in ski['runs']:
        if f['t']=='Polygon': d.polygon([P(p) for p in f['c']],fill=0)
        elif len(f['c'])>1: d.line([P(p) for p in f['c']],fill=0,width=max(2,int(28/px_m)))
    forest=gf(np.asarray(fm).astype('f4')/255,max(0.6,1.2/px_m))
    rng=np.random.default_rng(seed); n=rng.random((H,W)).astype('f4')
    tree=np.stack([0.06+0.04*n,0.13+0.05*n,0.10+0.04*n],-1)*(0.7+0.6*hs[...,None])
    fr=(n>0.86).astype('f4')[...,None]*0.35; tree=tree*(1-fr)+np.array([0.85,0.9,0.95])*fr
    snow_lit=np.array([0.98,0.985,1.0]); snow_sh=np.array([0.58,0.67,0.84]); snow=snow_sh+(snow_lit-snow_sh)*(hs[...,None]**0.8)
    built=((sat0<0.10)&(v>0.30)&(v<0.75)&(e<3000)).astype('f4'); built=gf(built,1)*0.55
    col=snow*(1-forest[...,None])+tree*forest[...,None]
    col=col*(1-built[...,None])+np.array([0.74,0.76,0.80])*hs[...,None]**0.5*built[...,None]
    img=Image.fromarray((np.clip(col,0,1)*255).astype('u1')); d=ImageDraw.Draw(img)
    for f in ski['lifts']:
        if len(f['c'])>1 and f['st'] in (None,'operating'): d.line([P(p) for p in f['c']],fill=(38,40,48),width=max(2,int(4/px_m)))
    return np.asarray(img).astype('f4')/255
def demcrop(ext,W,H):
    x0,y0,x1,y1=ext
    xs=(np.linspace(x0,x1,W)-D[0])/(D[2]-D[0])*(NX-1); ys=(D[3]-np.linspace(y1,y0,H))/(D[3]-D[1])*(NY-1)
    xs=np.clip(xs,0,NX-1.001); ys=np.clip(ys,0,NY-1.001); i=xs.astype(int); j=ys.astype(int); u=(xs-i)[None]; w=(ys-j)[:,None]
    g=lambda jj,ii:dd[jj[:,None],ii[None]]
    return (g(j,i)*(1-u)*(1-w)+g(j,i+1)*u*(1-w)+g(j+1,i)*(1-u)*w+g(j+1,i+1)*u*w).astype('f4')
tile=lambda r,c:np.asarray(Image.open(f'dl/m_{r}_{c}.jpg').convert('RGB')) if 0<=r<RW and 0<=c<CW else None
mode=sys.argv[1]
if mode=='thr':
    vals=[]
    for r in range(RW):
        for c in range(CW):
            a=np.asarray(Image.open(f'dl/m_{r}_{c}.jpg').convert('RGB').resize((256,256)),dtype='f4')/255
            e=demcrop((D[0]+c*4096,D[1]+r*4096,D[0]+c*4096+4096,D[1]+r*4096+4096),256,256)
            vals.append(a.max(-1)[e<3500])
    print(float(np.percentile(np.concatenate(vals),38)))
else:
    thr=float(sys.argv[2]); jobs=[tuple(map(int,s.split('_'))) for s in sys.argv[3:]]
    for r,c in jobs:
        out=f'ski/t_{r}_{c}.jpg'
        if os.path.exists(out): continue
        big=np.zeros((2048+2*M,2048+2*M,3),'u1')
        for dr in (-1,0,1):
            for dc in (-1,0,1):
                t=tile(r+dr,c+dc)
                if t is None: t=tile(r,c)
                # place: row index grows south (image down), so neighbour r+1 (north) goes up
                y0=M-dr*2048; x0=M+dc*2048
                ys,xs=max(0,y0),max(0,x0); ye,xe=min(big.shape[0],y0+2048),min(big.shape[1],x0+2048)
                big[ys:ye,xs:xe]=t[ys-y0:ye-y0,xs-x0:xe-x0]
        px=2.0; e0=D[0]+c*4096-M*px; n0=D[1]+r*4096-M*px; ext=(e0,n0,e0+(2048+2*M)*px,n0+(2048+2*M)*px)
        e=demcrop(ext,big.shape[1],big.shape[0])
        s=stylize(big,e,ext,px,thr,r*100+c)
        Image.fromarray((np.clip(s[M:-M,M:-M],0,1)*255).astype('u1')).save(f'ski/t0_{r}_{c}.jpg',quality=90)
        f=frost(s,0.9,1.0,r*100+c+7)
        Image.fromarray((np.clip(f[M:-M,M:-M],0,1)*255).astype('u1')).save(out,quality=90); print('wrote',out,flush=True)
