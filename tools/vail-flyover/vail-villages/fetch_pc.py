# USDA NAIP 2023 (public domain) from the open Planetary Computer copies, cut into the same tiles fetch_vl.py makes.
# Used when the USGS NAIP ImageServer is down. CO NAIP is already UTM 13N, so windows are read directly.
import os, sys, json, urllib.request, urllib.parse, numpy as np
os.environ.update(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif',CURL_CA_BUNDLE='/root/.ccr/ca-bundle.crt',GDAL_HTTP_MULTIRANGE='YES',GDAL_HTTP_MERGE_CONSECUTIVE_RANGES='YES')
import rasterio
from rasterio.windows import from_bounds
from rasterio.enums import Resampling
from PIL import Image
from pyproj import Transformer
from concurrent.futures import ThreadPoolExecutor
X0,Y0=380731,4382425
D=(-3000,-4000,9288,8288); M=(-16000,-18000,24000,22000)
T=Transformer.from_crs(26913,4326,always_xy=True)
def items(e0,n0,e1,n1):
    a=T.transform(X0+e0,Y0+n0); b=T.transform(X0+e1,Y0+n1)
    q=json.dumps({'collections':['naip'],'bbox':[a[0],a[1],b[0],b[1]],'datetime':'2023-01-01/2023-12-31','limit':200})
    r=urllib.request.Request('https://planetarycomputer.microsoft.com/api/stac/v1/search',data=q.encode(),headers={'Content-Type':'application/json'})
    d=json.load(urllib.request.urlopen(r,timeout=120))
    return [f['assets']['image']['href'] for f in d['features']]
ALL=items(*M); print('items',len(ALL),flush=True)
OPEN={}
def bounds_of(u):
    if u not in OPEN:
        with rasterio.open(u) as s: OPEN[u]=s.bounds
    return OPEN[u]
with ThreadPoolExecutor(8) as ex: list(ex.map(bounds_of,ALL))
def cut(e0,n0,size_m,px,nir,out):
    if os.path.exists(out): return
    E0,N0,E1,N1=X0+e0,Y0+n0,X0+e0+size_m,Y0+n0+size_m
    acc=np.zeros((4,px,px),'f4'); w=np.zeros((px,px),'f4')
    for u in ALL:
        b=OPEN[u]
        if b.right<E0 or b.left>E1 or b.top<N0 or b.bottom>N1: continue
        ie0,in0,ie1,in1=max(E0,b.left),max(N0,b.bottom),min(E1,b.right),min(N1,b.top)
        res=size_m/px; c0=int(round((ie0-E0)/res)); r0=int(round((N1-in1)/res)); c1=int(round((ie1-E0)/res)); r1=int(round((N1-in0)/res))
        if c1-c0<1 or r1-r0<1: continue
        a=None
        for k in range(4):
            try:
                with rasterio.open(u) as s:
                    a=s.read(window=from_bounds(ie0,in0,ie1,in1,s.transform),out_shape=(4,r1-r0,c1-c0),resampling=Resampling.bilinear).astype('f4')
                break
            except Exception as ex: print('retry',out,ex,flush=True)
        if a is None: continue
        m=(a[:3].sum(0)>0).astype('f4'); acc[:,r0:r1,c0:c1]+=a*m; w[r0:r1,c0:c1]+=m
        continue
        m=(a[:3].sum(0)>0).astype('f4'); acc+=a*m; w+=m
    a=acc/np.maximum(w,1)
    img=Image.fromarray(a[3].clip(0,255).astype('u1')) if nir else Image.fromarray(np.moveaxis(a[:3],0,-1).clip(0,255).astype('u1'))
    img.save(out,quality=92); print('ok',out,round(float((w>0).mean()),3),flush=True)
J=[]
for r in range(3):
    for c in range(3): J.append((D[0]+c*4096,D[1]+r*4096,4096,2048,False,f'dl/m_{r}_{c}.jpg'))
for r in range(2):
    for c in range(2): J.append((M[0]+c*20000,M[1]+r*20000,20000,2048,False,f'dl/w_{r}_{c}.jpg'))
for r in range(2):
    for c in range(3):
        J.append((-1500+c*1300,5500+r*1300,1300,2048,False,f'dl/vv_{r}_{c}.jpg'))
        J.append((-1500+c*1300,5500+r*1300,1300,1024,True,f'dl/vn_{r}_{c}.jpg'))
with ThreadPoolExecutor(4) as ex: list(ex.map(lambda j:cut(*j),J))
print('DONE',flush=True)
