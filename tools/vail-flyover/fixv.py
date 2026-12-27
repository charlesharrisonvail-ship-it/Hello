# Brighten the dark forest in a village ground texture and feather its edges so it blends into the snowy terrain
import sys, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
p=sys.argv[1]; src=p.replace('.png','_orig.png')
import os
if not os.path.exists(src): os.rename(p,src)
a=np.asarray(Image.open(src)).astype('f4')/255; rgb=a[...,:3]; al=a[...,3]
lum=rgb@np.array([0.3,0.59,0.11])
dark=np.clip((0.62-lum)/0.35,0,1)                       # forest floor and conifers
snow=np.array([0.86,0.89,0.92])
o=rgb*(1-0.62*dark[...,None])+snow*(0.62*dark[...,None])
H,W=al.shape; yy,xx=np.mgrid[0:H,0:W]; edge=np.minimum.reduce([xx,W-1-xx,yy,H-1-yy]).astype('f4')
e=np.clip(edge/(W*0.22),0,1); e=e*e*(3-2*e)
Image.fromarray((np.dstack([np.clip(o,0,1),np.minimum(al,e)])*255).astype('u1')).save(p)
print(p,'mean lum',round(float(lum.mean()),3),'->',round(float((o@np.array([0.3,0.59,0.11])).mean()),3))
