# Breckenridge -> Arrowhead corridor: USGS 3DEP terrain + USDA NAIP photos (scene metres from UTM 13N 360123, 4380285)
import urllib.request, urllib.parse, os, time
from concurrent.futures import ThreadPoolExecutor
X0,Y0=360123,4380285
NA='https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer/exportImage'
DE='https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer/exportImage'
def get(a):
    url,q,out=a
    if os.path.exists(out) and os.path.getsize(out)>5000: return
    for k in range(12):
        try:
            d=urllib.request.urlopen(url+'?'+urllib.parse.urlencode(q),timeout=300).read()
            if len(d)>5000: open(out,'wb').write(d); print('ok',out,len(d),flush=True); return
            print('short',out,d[:200],flush=True)
        except Exception as e: print('retry',out,e,flush=True)
        time.sleep(5+k*4)
    print('FAIL',out,flush=True)
def bb(e0,n0,e1,n1): return f'{X0+e0},{Y0+n0},{X0+e1},{Y0+n1}'
D=(3000,-14000,52152,10576); W=(-27000,-36000,77000,42000)
J=[]
# detail DEM 20 m in 3 vertical strips (server size limits)
for s in range(3):
    e0=D[0]+s*16384
    J.append((DE,dict(bbox=bb(e0,D[1],e0+16384,D[3]),bboxSR=26913,imageSR=26913,size='820,1230',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',f='image'),f'dl/ddem_{s}.tif'))
J.append((DE,dict(bbox=bb(*W),bboxSR=26913,imageSR=26913,size='2081,1561',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',f='image'),'dl/wdem.tif'))
for r in range(6):
  for c in range(12):
    e0=D[0]+c*4096; n0=D[1]+r*4096
    J.append((NA,dict(bbox=bb(e0,n0,e0+4096,n0+4096),bboxSR=26913,imageSR=26913,size='2048,2048',format='jpg',compressionQuality=92,f='image'),f'dl/m_{r}_{c}.jpg'))
for r in range(3):
  for c in range(4):
    e0=W[0]+c*26000; n0=W[1]+r*26000
    J.append((NA,dict(bbox=bb(e0,n0,e0+26000,n0+26000),bboxSR=26913,imageSR=26913,size='2048,2048',format='jpg',compressionQuality=92,f='image'),f'dl/w_{r}_{c}.jpg'))
with ThreadPoolExecutor(4) as ex: list(ex.map(get,J))
print('DONE',flush=True)
