# Photoreal winter texture: the real NAIP photo of every tree crown kept, open ground snowed over with
# real terrain shading and the photo's own fine detail, rock bands kept on steep faces.
import sys, numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
sys.argv=['x']; exec(open('prep_vl.py').read().split("D=(-3000")[0])   # reuse gf, thr_of, ski
def photo(rgb,e,ext,px_m,thr,seed):
    x0,y0,x1,y1=ext; H,W=rgb.shape[:2]
    a=rgb.astype('f4')/255; r,g,b=a[...,0],a[...,1],a[...,2]; v=a.max(-1); sat0=(v-a.min(-1))/(v+1e-4)
    gy,gx=np.gradient(gf(e.astype(np.float32),max(0.0,10/px_m)),px_m); az,alt=np.radians(300),np.radians(34)
    slope=np.arctan(np.hypot(gx,gy)); aspect=np.arctan2(-gx,gy)
    hs=np.sin(alt)*np.cos(slope)+np.cos(alt)*np.sin(slope)*np.cos(az-aspect); hs=np.clip((hs-0.1)/0.9,0,1)
    vb=gf(v,max(0.6,1.5/px_m))
    forest=np.clip((thr-vb)/0.05+0.5,0,1)*np.clip((g-b)*6+0.9,0,1)
    forest[e>3520]=0
    forest=gf(forest,0.5)
    lum=a@np.array([0.3,0.55,0.15],np.float32)
    det=np.clip((lum-gf(lum,3/px_m+0.5))*2.2,-0.25,0.25)          # the photo's own fine detail
    snow_lit=np.array([0.985,0.99,1.0]); snow_sh=np.array([0.55,0.64,0.82])
    snow=snow_sh+(snow_lit-snow_sh)*(hs[...,None]**0.75)
    snow=np.clip(snow+det[...,None]*0.55,0,1)
    # trees: real crowns, cooled, with a dusting of snow on their lit tops
    tree=np.clip(a*np.array([0.78,0.92,0.95])*0.85,0,1)
    dust=np.clip((lum-gf(lum,1.2))*6,0,1)[...,None]*0.45
    tree=tree*(1-dust)+np.array([0.88,0.92,0.97])*dust
    tree=tree*(0.75+0.45*hs[...,None])
    # rock: steep and above treeline where the photo is dark grey
    rock=np.clip((np.degrees(slope)-38)/10,0,1)*np.clip((0.45-lum)/0.15,0,1)*np.clip((e-3200)/150,0,1)*(1-forest)
    rockc=np.clip(a*0.9+0.05,0,1)*(0.7+0.5*hs[...,None])
    built=((sat0<0.12)&(e<2650)).astype('f4')*np.clip((v-0.2)/0.1,0,1); built=gf(built,0.8)*0.7
    road=np.clip(a*0.55+0.42,0,1)
    col=snow*(1-forest[...,None])+tree*forest[...,None]
    col=col*(1-rock[...,None])+rockc*rock[...,None]
    col=col*(1-built[...,None])+road*built[...,None]
    return col
D=(-3000,-4000,9288,8288)
mos=Image.new('RGB',(6144,6144))
for r in range(3):
    for c in range(3): mos.paste(Image.open(f'dl/m_{r}_{c}.jpg').convert('RGB'),(c*2048,(2-r)*2048))
dem=np.fromfile('ski/ddem.f32','<f4').reshape(1230,1230)
e=np.array(Image.fromarray(dem).resize((6144,6144),Image.BILINEAR))
a=np.asarray(mos); thr=thr_of(a,e); print('thr',thr,flush=True)
s=photo(a,e,D,2.0,thr,1)
Image.fromarray((np.clip(s,0,1)*255).astype('u1')).save('ski/d_tex_photo.jpg',quality=93)
Image.fromarray((np.clip(s,0,1)*255).astype('u1')).crop((1500,1200,3548,3248)).save('/tmp/claude-0/s/143875653588/scratchpad/work/photo_crop.jpg',quality=85)
print('done')
