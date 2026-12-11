# USGS 3DEP terrain + USDA NAIP photos (public domain) for the Vail luxury flyover. Scene metres from UTM 13N (380731, 4382425).
import urllib.request, urllib.parse, os, time
from concurrent.futures import ThreadPoolExecutor
X0,Y0=380731,4382425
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
bb=lambda e0,n0,e1,n1:f'{X0+e0},{Y0+n0},{X0+e1},{Y0+n1}'
D=(-3000,-4000,9288,8288); M=(-16000,-18000,24000,22000)
J=[(DE,dict(bbox=bb(*D),bboxSR=26913,imageSR=26913,size='1230,1230',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',f='image'),'dl/ddem.tif'),
   (DE,dict(bbox=bb(*M),bboxSR=26913,imageSR=26913,size='2001,2001',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',f='image'),'dl/mdem.tif')]
for r in range(3):
  for c in range(3):
    e0=D[0]+c*4096; n0=D[1]+r*4096
    J.append((NA,dict(bbox=bb(e0,n0,e0+4096,n0+4096),bboxSR=26913,imageSR=26913,size='2048,2048',format='jpg',compressionQuality=92,f='image'),f'dl/m_{r}_{c}.jpg'))
for r in range(2):
  for c in range(2):
    e0=M[0]+c*20000; n0=M[1]+r*20000
    J.append((NA,dict(bbox=bb(e0,n0,e0+20000,n0+20000),bboxSR=26913,imageSR=26913,size='2048,2048',format='jpg',compressionQuality=92,f='image'),f'dl/w_{r}_{c}.jpg'))
# sharp neighbourhood tiles: 1024 m at 2560 px (0.4 m)
for tag,(GX,GY,nr,nc) in {'hw':(-100,5750,2,3),'hb':(5080,6370,2,2)}.items():
  for r in range(nr):
    for c in range(nc):
      e0=GX+c*1024; n0=GY+r*1024
      J.append((NA,dict(bbox=bb(e0,n0,e0+1024,n0+1024),bboxSR=26913,imageSR=26913,size='2560,2560',format='jpg',compressionQuality=94,f='image'),f'dl/{tag}_{r}_{c}.jpg'))
with ThreadPoolExecutor(4) as ex: list(ex.map(get,J))
print('DONE',flush=True)
