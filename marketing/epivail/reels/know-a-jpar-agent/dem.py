import math,urllib.request,io,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
def deg(lat,lon,z):
    n=2**z; return (lon+180)/360*n,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
def grab(z,x0,x1,y0,y1):
    def g(t):
        x,y=t; d=urllib.request.urlopen(f"https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png",timeout=60).read()
        a=np.array(Image.open(io.BytesIO(d)).convert('RGB')).astype(float); return t,a[...,0]*256+a[...,1]+a[...,2]/256-32768
    out=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
    with ThreadPoolExecutor(12) as e:
        for (x,y),a in e.map(g,[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]): out[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=a
    return out
lat0,lon0=39.645,-106.36
from scipy.ndimage import map_coordinates
R=6378137*math.cos(math.radians(lat0)); 
def build(z,half,n,name):
    cx,cy=deg(lat0,lon0,z); mpp=2*math.pi*R/(256*2**z); r=half/mpp/256+.02
    x0,x1,y0,y1=int(cx-r),int(cx+r),int(cy-r),int(cy+r); d=grab(z,x0,x1,y0,y1)
    s=np.linspace(-half,half,n); X,Y=np.meshgrid(s,s) # Y down = south
    o=map_coordinates(d,[(cy-y0)*256+Y/mpp,(cx-x0)*256+X/mpp],order=1); np.save(name,o.astype('f4')); print(name,o.shape,o.min(),o.max())
build(13,10240,2048,'data/near.npy'); build(10,60000,1024,'data/far.npy')
