import numpy as np, sys
from PIL import Image
sys.argv=['x','none']
exec(open('prep_dream.py').read().split("tile=lambda")[0])
W=(-27000,-36000,77000,42000)
mos=Image.new('RGB',(8192,6144))
for r in range(3):
    for c in range(4): mos.paste(Image.open(f'dl/w_{r}_{c}.jpg').convert('RGB'),(c*2048,(2-r)*2048))
wd=np.fromfile('ski/wdem.f32','<f4').reshape(1561,2081)
e=np.asarray(Image.fromarray(wd).resize((8192,6144),Image.BILINEAR))
thr=float(open('thr.txt').read())
s=stylize(np.asarray(mos),e,W,104000/8192,thr,5)
f=frost(s,0.85,0.2,9)
Image.fromarray((np.clip(f,0,1)*255).astype('u1')).save('ski/w_tex.jpg',quality=90); print('wide done')
