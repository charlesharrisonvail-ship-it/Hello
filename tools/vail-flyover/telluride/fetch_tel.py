# Telluride: USGS 3DEP terrain and USDA NAIP aerial photos (scene metres from UTM 13N 250000, 4200000)
import urllib.request, urllib.parse, os, time
from concurrent.futures import ThreadPoolExecutor
X0,Y0=250000,4200000
NA='https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer/exportImage'
DE='https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer/exportImage'
def get(a):
    url,q,out=a
    if os.path.exists(out) and os.path.getsize(out)>5000: return
    for k in range(10):
        try:
            d=urllib.request.urlopen(url+'?'+urllib.parse.urlencode(q),timeout=240).read()
            if len(d)>5000: open(out,'wb').write(d); print('ok',out,len(d),flush=True); return
            print('short',out,d[:200],flush=True)
        except Exception as e: print('retry',out,e,flush=True)
        time.sleep(5+k*4)
    print('FAIL',out,flush=True)
def bb(e0,n0,e1,n1): return f'{X0+e0},{Y0+n0},{X0+e1},{Y0+n1}'
D=(-3500,-4500,8788,7788); M=(-18000,-20000,22000,20000)
J=[]
J.append((DE,dict(bbox=bb(*D),bboxSR=26913,imageSR=26913,size='1230,1230',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',f='image'),'dl/ddem.tif'))
J.append((DE,dict(bbox=bb(*M),bboxSR=26913,imageSR=26913,size='2001,2001',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',f='image'),'dl/mdem.tif'))
for r in range(3):
  for c in range(3):
    e0=D[0]+c*4096; n0=D[1]+r*4096
    J.append((NA,dict(bbox=bb(e0,n0,e0+4096,n0+4096),bboxSR=26913,imageSR=26913,size='2048,2048',format='jpg',compressionQuality=92,f='image'),f'dl/m_{r}_{c}.jpg'))
for r in range(2):
  for c in range(2):
    e0=M[0]+c*20000; n0=M[1]+r*20000
    J.append((NA,dict(bbox=bb(e0,n0,e0+20000,n0+20000),bboxSR=26913,imageSR=26913,size='2048,2048',format='jpg',compressionQuality=92,f='image'),f'dl/w_{r}_{c}.jpg'))
for pre,(GX,GY,nr,nc) in {'t':(1800,1500,2,2),'m':(-1700,1600,2,2)}.items():
  for r in range(nr):
    for c in range(nc):
      e0=GX+c*1300; n0=GY+r*1300
      J.append((NA,dict(bbox=bb(e0,n0,e0+1300,n0+1300),bboxSR=26913,imageSR=26913,size='2048,2048',format='jpg',compressionQuality=92,f='image'),f'dl/{pre}v_{r}_{c}.jpg'))
      J.append((NA,dict(bbox=bb(e0,n0,e0+1300,n0+1300),bboxSR=26913,imageSR=26913,size='1024,1024',format='jpg',bandIds=3,compressionQuality=92,f='image'),f'dl/{pre}n_{r}_{c}.jpg'))
with ThreadPoolExecutor(4) as ex: list(ex.map(get,J))
print('DONE',flush=True)
