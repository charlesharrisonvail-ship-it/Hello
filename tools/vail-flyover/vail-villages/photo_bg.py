import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
exec(open("photo_tex.py").read().split("\nD=(-3000,-4000,9288,8288)\nmos")[0])
M=(-16000,-18000,24000,22000)
mos=Image.new('RGB',(4096,4096))
for r in range(2):
    for c in range(2): mos.paste(Image.open(f'dl/w_{r}_{c}.jpg').convert('RGB'),(c*2048,(1-r)*2048))
dem=np.fromfile('ski/mdem.f32','<f4').reshape(2001,2001)
e=np.array(Image.fromarray(dem).resize((4096,4096),Image.BILINEAR)); a=np.asarray(mos)
s=photo(a,e,M,40000/4096,thr_of(a,e),2)
Image.fromarray((np.clip(s,0,1)*255).astype('u1')).save('ski/m_tex_photo.jpg',quality=92); print('ok')
