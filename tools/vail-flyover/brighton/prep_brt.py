"""Aspen winter trail-map textures: 2 m detail (12.3 km square) and 10 m backdrop (40 km), frosted timber."""
import json, sys, numpy as np
from PIL import Image, ImageDraw
Image.MAX_IMAGE_PIXELS=None
ski=json.load(open('ski_local.json'))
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
    if px_m<=3:  # Utah NAIP is a winter photo: timber = clusters of dark specks against the local snow
        vs=gf(v,1.0); sp=np.clip((gf(v,12)-vs-0.04)/0.06,0,1); forest=np.clip((gf(sp,4)-0.06)/0.18,0,1)
        forest[e>3300]=0
    else:
        forest=np.clip((thr-vb)/0.035+0.5,0,1)*np.clip((g-b)*8+0.8,0,1)
        forest[e>3300]=0; forest[(e<2800)&(sat0<0.12)]=0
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
    built=((sat0<0.10)&(v>0.30)&(v<0.75)&(e<2800)).astype('f4'); built=gf(built,1)*0.55
    col=snow*(1-forest[...,None])+tree*forest[...,None]
    col=col*(1-built[...,None])+np.array([0.74,0.76,0.80])*hs[...,None]**0.5*built[...,None]
    img=Image.fromarray((np.clip(col,0,1)*255).astype('u1')); d=ImageDraw.Draw(img)
    for f in ski['lifts']:
        if len(f['c'])>1 and f['st'] in (None,'operating'): d.line([P(p) for p in f['c']],fill=(38,40,48),width=max(2,int(4/px_m)))
    return np.asarray(img).astype('f4')/255

def thr_of(a,e):
    v=(a.astype('f4')/255).max(-1); vb=gf(v,1.5); low=e<max(2000.0,float(np.percentile(e,10)))
    return float(np.percentile(vb[low],38))
D=(-3000,-4000,9288,8288)
mos=Image.new('RGB',(6144,6144))
for r in range(3):
    for c in range(3): mos.paste(Image.open(f'dl/m_{r}_{c}.jpg').convert('RGB'),(c*2048,(2-r)*2048))
dem=np.fromfile('ski/ddem.f32','<f4').reshape(1230,1230)
e=np.array(Image.fromarray(dem).resize((6144,6144),Image.BILINEAR))
a=np.asarray(mos); thr=thr_of(a,e); print('thr',thr,flush=True)
s=stylize(a,e,D,2.0,thr,1); Image.fromarray((np.clip(s,0,1)*255).astype('u1')).save('ski/d_tex0.jpg',quality=90); s=frost(s,0.9,1.0,8)
Image.fromarray((np.clip(s,0,1)*255).astype('u1')).save('ski/d_tex.jpg',quality=92); print('d_tex',flush=True)
M=(-16000,-18000,24000,22000)
mos=Image.new('RGB',(4096,4096))
for r in range(2):
    for c in range(2): mos.paste(Image.open(f'dl/w_{r}_{c}.jpg').convert('RGB'),(c*2048,(1-r)*2048))
dem=np.fromfile('ski/mdem.f32','<f4').reshape(2001,2001)
e=np.array(Image.fromarray(dem).resize((4096,4096),Image.BILINEAR)); a=np.asarray(mos)
s=stylize(a,e,M,40000/4096,thr_of(a,e),2); s=frost(s,0.9,0.25,9)
Image.fromarray((np.clip(s,0,1)*255).astype('u1')).save('ski/m_tex.jpg',quality=92); print('m_tex',flush=True)
