import sys,glob
from PIL import Image
d,out=sys.argv[1],sys.argv[2]; W=int(sys.argv[3]) if len(sys.argv)>3 else 270; H=W*16//9
fs=sorted(glob.glob(d+'/*.jpg')); s=Image.new('RGB',(W*len(fs),H))
for i,f in enumerate(fs): s.paste(Image.open(f).resize((W,H)),(i*W,0))
s.save(out,quality=85)
