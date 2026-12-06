# Fetch a NAIP tile as 4 quarter requests (the server times out on big ones) and stitch.
import urllib.request, urllib.parse, os, sys, time, io
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
X0,Y0=327471,4305353
NA='https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer/exportImage'
D=(-3000,-4000,9288,8288); M=(-16000,-18000,24000,22000)
def spec(name):
    k,r,c=name.split('_'); r=int(r); c=int(c)
    if k=='m': return D[0]+c*4096,D[1]+r*4096,4096,2048,{}
    if k=='w': return M[0]+c*20000,M[1]+r*20000,20000,2048,{}
    if k=='vv': return 800+c*1300,800+r*1300,1300,2048,{}
    if k=='vn': return 800+c*1300,800+r*1300,1300,1024,{'bandIds':3}
def q(e0,n0,sz,px,extra):
    p=dict(bbox=f'{X0+e0},{Y0+n0},{X0+e0+sz},{Y0+n0+sz}',bboxSR=26913,imageSR=26913,size=f'{px},{px}',format='jpg',compressionQuality=92,f='image',**extra)
    for k in range(12):
        try:
            d=urllib.request.urlopen(NA+'?'+urllib.parse.urlencode(p),timeout=180).read()
            if len(d)>3000: return Image.open(io.BytesIO(d)).convert('RGB')
        except Exception as ex: print('retry',e0,n0,ex,flush=True)
        time.sleep(4+3*k)
    raise SystemExit('FAIL')
def one(name):
    out=f'dl/{name}.jpg'
    if os.path.exists(out): return
    e0,n0,sz,px,ex=spec(name); h=sz/4; hp=px//4
    im=Image.new('RGB',(px,px))
    for dr in range(4):
        for dc in range(4):
            t=q(e0+dc*h,n0+dr*h,h,hp,ex); im.paste(t,(dc*hp,(3-dr)*hp))
    im.save(out,quality=92); print('ok',out,flush=True)
with ThreadPoolExecutor(3) as x: list(x.map(one,sys.argv[1:]))
print('SPLIT_DONE',flush=True)
