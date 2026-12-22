import numpy as np, json
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, zoom, minimum_filter, map_coordinates
rng=np.random.default_rng(7); EX=1.5; E0=2460
def noise(n,scales,seed):
    r=np.random.default_rng(seed); o=np.zeros((n,n),'f4')
    for s,a in scales:
        k=max(2,int(n/s)); g=r.random((k+3,k+3)).astype('f4'); z=zoom(g,(n/k+1e-6),order=3)[:n,:n]; o+=a*(z-.5)
    return o
near=np.load('data/near.npy').astype('f4'); N=2048; CELL=20480/2047
s=np.linspace(-10240,10240,N); X,Z=np.meshgrid(s,s)
# runway: flatten a strip
A=np.array([-2380,310.]);B=np.array([-3560,745.]);L=np.linalg.norm(B-A);d=(B-A)/L
u=(X-A[0])*d[0]+(Z-A[1])*d[1]; v=-(X-A[0])*d[1]+(Z-A[1])*d[0]
def samp(x,z): return map_coordinates(near,[[ (z+10240)/CELL],[(x+10240)/CELL]],order=1)[0]
zr=float(np.median([samp(*(A+d*q)) for q in np.linspace(0,L,40)])); 
dist=np.hypot(np.clip(np.abs(u-L/2)-L/2-60,0,None),np.clip(np.abs(v)-90,0,None)); w=np.clip(1-dist/260,0,1); w=w*w*(3-2*w)
near=near*(1-w)+zr*w
H=(near-E0)*EX
sunaz=np.radians(222); sunel=np.radians(17)
S=np.array([np.sin(sunaz)*np.cos(sunel),np.sin(sunel),-np.cos(sunaz)*np.cos(sunel)])  # x east,y up,z south
def shade(H,cell,elev,n,seed,tree=True):
    gz,gx=np.gradient(H,cell); nl=np.sqrt(gx**2+gz**2+1); nx,ny,nz=-gx/nl,1/nl,-gz/nl
    ndl=np.clip(nx*S[0]+ny*S[1]+nz*S[2],0,1)
    # cast shadow
    sh=np.zeros_like(H); hx,hz=S[0]/np.cos(sunel),S[2]/np.cos(sunel); tan=np.tan(sunel)
    q=2 if n>=2048 else 1; h=H[::q,::q]; m=np.full_like(h,-1e9); step=1.5
    for k in range(1,170):
        t=k*step*(1+k*.01); dx=int(round(hx*t)); dz=int(round(hz*t)); g=np.roll(h,(-dz,-dx),(0,1))-t*cell*q*tan; m=np.maximum(m,g)
    sh=np.clip((m-h)/45,0,1); sh=zoom(sh,q,order=1)[:n,:n] if q>1 else sh
    lit=ndl*(1-gf(sh,1.2))
    slope=np.degrees(np.arctan(np.sqrt((gx/EX)**2+(gz/EX)**2)))
    ao=np.clip((H-gf(H,40*10/cell if cell<50 else 6))/260,-1,1)
    return nx,ny,nz,lit,slope,ao
def colour(H,elev,cell,n,seed):
    nx,ny,nz,lit,slope,ao=shade(H,cell,elev,n,seed)
    n1=noise(n,[(120,1.),(50,.7),(20,.5),(8,.35)],seed)
    north=-nz
    f=np.clip((3480+n1*170-elev)/90,0,1)*np.clip((slope-9)/7,0,1)*np.clip((n1*1.6+.78+north*.9*-1*-1),0,1)
    f=np.clip(f,0,1)*np.clip((56-slope)/10,0,1)
    rock=np.clip((slope-37+n1*10)/10,0,1)*np.clip((elev-3050)/250,0,1)
    snow=np.array([.93,.93,.97]); frst=np.array([.115,.16,.2]); rk=np.array([.36,.32,.33])
    alb=snow*(1-rock[...,None])+rk*rock[...,None]
    fine=noise(n,[(6,.6),(3,.7),(2,.6)],seed+1)
    ft=np.clip(f*1.25+fine*.55*(f>.05),0,1)[...,None]; alb=alb*(1-ft)+frst*(1+fine[...,None]*.9)*ft
    warm=np.array([1.5,.86,.50]); sky=np.array([.27,.34,.60])*(.72+.3*ny[...,None])*(1+.28*ao[...,None]); bounce=np.array([.13,.07,.09])
    col=alb*(warm*(lit[...,None]**.85)*1.25+sky+bounce)
    return col,f,slope
col,f,slope=colour(H,near,CELL,N,3)
rel=near-minimum_filter(gf(near,3),61)
floor=gf(((rel<38)&(slope<9)&(near<2680)).astype('f4'),2)
# village glow on valley floor, kept off the runway
vn=noise(N,[(60,1.),(25,.8)],11); vill=np.clip(floor*1.2-.15,0,1)*np.clip(vn*1.6+.5,0,1)*np.clip((dist-60)/160,0,1)*(np.abs(Z)<4500)
col+=gf(vill,5)[...,None]*np.array([.42,.24,.09])
def save(c,p,size=None):
    c=np.clip(c,0,None); c=1-np.exp(-c*1.25); c=np.clip(c,0,1)**(1/1.5)
    im=Image.fromarray((c*255).astype('u1')); 
    if size: im=im.resize((size,size),3)
    im.save(p,quality=93)
save(col,'tex/near.jpg',4096)
far=np.load('data/far.npy').astype('f4'); c2=120000/1023; HF=(far-E0)*EX
cf,_,_=colour(HF,far,c2,1024,5); save(cf,'tex/far.jpg',2048)
H[::2,::2].astype('f4').tofile('tex/near.f32'); HF[::2,::2].astype('f4').tofile('tex/far.f32')
print('grid',H[::2,::2].shape,HF[::2,::2].shape,'runwayY',(zr-E0)*EX)
# scatter trees & houses near the flight line
P=np.array([[6200,1750],[5000,800],[3700,-50],[2700,-130],[1850,80],[900,420],[0,500],[-1200,400],[-2380,310],[-3560,745],[-4600,1500]],float)
seg=np.concatenate([np.linspace(P[i],P[i+1],30) for i in range(len(P)-1)])
from scipy.spatial import cKDTree; T=cKDTree(seg)
def bil(a,x,z): return map_coordinates(a,[(z+10240)/CELL,(x+10240)/CELL],order=1)
M=900000; x=rng.uniform(-5600,7000,M); z=rng.uniform(-1800,3200,M); dd,_=T.query(np.c_[x,z]); fv=bil(f,x,z)
keep=(rng.random(M)<fv*np.clip(1.15-dd/1300,0,1)*.9)&(dd<1300); x,z,dd=x[keep],z[keep],dd[keep]
# a few trees on the floor too
k=min(42000,len(x)); i=rng.permutation(len(x))[:k]; x,z=x[i],z[i]
np.c_[x,bil(H,x,z),z,rng.uniform(.75,1.35,k)].astype('f4').tofile('tex/trees.f32')
M=60000; x=rng.uniform(-5600,7000,M); z=rng.uniform(-900,2800,M); keep=rng.random(M)<bil(vill,x,z)*.16; x,z=x[keep],z[keep]
np.c_[x,bil(H,x,z),z,rng.random(len(x))].astype('f4').tofile('tex/houses.f32'); print('trees',k,'houses',len(x))
# sky equirect: u=0 -> az -180..180 ; three equirect dir
W,Hh=4096,2048; uu=(np.arange(W)+.5)/W; vv=(np.arange(Hh)+.5)/Hh
az=(uu-.5)*2*np.pi; el=(.5-vv)*np.pi; AZ,EL=np.meshgrid(az,el)
dx,dy,dz=np.cos(AZ)*np.cos(EL),np.sin(EL),np.sin(AZ)*np.cos(EL)   # three: u=atan2(z,x)/2pi+.5
G=np.array([-1,.045,.10]);G/=np.linalg.norm(G); g=dx*G[0]+dy*G[1]+dz*G[2]; ang=np.arccos(np.clip(g,-1,1))
e=np.clip(EL/(np.pi/2),0,1)
stops=[(0,(.98,.66,.42)),(.06,(.93,.55,.42)),(.14,(.66,.42,.47)),(.27,(.33,.29,.47)),(.5,(.12,.16,.33)),(1,(.035,.07,.16))]
xs=[a for a,_ in stops]; sky=np.stack([np.interp(e,xs,[b[i] for _,b in stops]) for i in range(3)],-1)
away=np.clip((ang-1.2)/1.6,0,1)[...,None]; sky=sky*(1-away*.45)+np.array([.25,.22,.36])*away*.45*np.exp(-e*5)[...,None]
sky+=np.exp(-ang*3.2)[...,None]*np.array([.55,.30,.08])+np.exp(-(ang/.09)**2)[...,None]*np.array([1.2,.9,.5])
def cl(seed,sx,sy):
    r=np.random.default_rng(seed);o=np.zeros((Hh,W),'f4')
    for k,a in ((1,1),(2,.55),(4,.3),(8,.17),(16,.09)):
        g=r.random((int(sy*k)+3,int(sx*k)+3)); g[:,-3:]=g[:,:3]; o+=a*map_coordinates(g,np.meshgrid(vv*sy*k,uu*sx*k,indexing='ij'),order=3)
    return o/2.11
c=np.clip((cl(4,9,34)-.52)*5,0,1)*np.clip(e*14-.4,0,1)*np.clip(1.5-e*2.6,0,1); lit=np.exp(-ang*1.1)[...,None]
cc=np.array([1.25,.62,.36])*lit*1.3+np.array([.42,.27,.40])*(1-lit); sky=sky*(1-c[...,None]*.75)+cc*c[...,None]*.75
st=(np.random.default_rng(2).random((Hh,W))>.99975)*np.clip(e*3-.8,0,1)*(1-c); sky+=gf(st,.7)[...,None]*3
below=np.clip(-EL*8,0,1)[...,None]; sky=sky*(1-below)+np.array([.22,.2,.32])*below
Image.fromarray((np.clip(sky,0,1)**(1/1.12)*255).astype('u1')).save('tex/sky.jpg',quality=95)
