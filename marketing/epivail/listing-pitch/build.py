"""Listing pitch PDF. Usage: python3 build.py WORKDIR   (see README.md)"""
import json,sys,pathlib,subprocess
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageOps
W=pathlib.Path(sys.argv[1]).resolve();H=json.loads((W/'home.json').read_text());here=pathlib.Path(__file__).parent
F=lambda s,w='SemiBold':ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{w}.otf',s)
# billboard art, 2800x800
b=Image.new('RGB',(2800,800),(8,8,9))
h=ImageOps.fit(Image.open(W/'interior.png').convert('RGB'),(1500,800),centering=(.5,.35))
m=Image.new('L',(1500,1));[m.putpixel((x,0),255 if x<840 else int(255*(1-(x-840)/660)**1.4)) for x in range(1500)]
b.paste(h,(0,0),m.resize((1500,800)))
p=Image.open(W/'board2024.jpg').convert('L').crop((385,40,780,400))
p.paste(0,(0,0,22,300))  # remnant of the old logo
p=p.resize((834,760),Image.LANCZOS)
a=p.point(lambda v:min(255,max(0,(v-6)*9))).filter(ImageFilter.MedianFilter(7)).filter(ImageFilter.GaussianBlur(2))
halo=Image.new('L',b.size);halo.paste(a,(1010,40));halo=halo.filter(ImageFilter.GaussianBlur(30)).point(lambda v:int(v*.85))
b.paste((8,8,9),(0,0,2800,800),halo);b.paste(p.convert('RGB'),(1010,40),a)
l=Image.open(W/'epique-logo.png').convert('RGBA');bg=Image.new('RGBA',l.size,'white');bg.alpha_composite(l);la=ImageOps.invert(bg.convert('L'));bx=la.getbbox();la=la.crop(bx)
def logo(img,x,y,w):
    z=la.resize((w,round(la.height*w/la.width)),Image.LANCZOS);img.paste('white',(x,y,x+z.width,y+z.height),z);return z.height
d=ImageDraw.Draw(b);x0,x1=1880,2710
def fit(t,y,maxs,fill,w='Bold'):
    s=maxs
    while d.textlength(t,font=F(s,w))>x1-x0:s-=1
    d.text((x0,y),t,font=F(s,w),fill=fill);return s
lh=logo(b,x0,80,560);y=80+lh+44
d.rectangle((x0,y,x0+150,y+6),fill='#F1594A');y+=36
y+=fit(H['short'],y,84,'white')*1.18
y+=fit(H['facts'],y,48,'#C8CCD2','Medium')*1.7
y+=fit('CHARLES HARRISON',y,70,'white')*1.2
fit('(970) 904-0600',y,92,'white')
b.save(W/'billboard-2800x800.png');b.resize((1400,400),Image.LANCZOS).save(W/'billboard-1400x400.png')
for n in ('interior','exterior'):Image.open(W/f'{n}.png').convert('RGB').save(W/f'{n}.jpg',quality=88)
b.save(W/'billboard.jpg',quality=90)
wl=Image.new('RGBA',la.size,'white');wl.putalpha(la);wl.save(W/'logo-white.png')
t=(here/'pitch.html').read_text()
for k,v in H.items():t=t.replace('{{%s}}'%k,v)
(W/'pitch.html').write_text(t)
(W/'r.js').write_text("""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});await p.goto('file://%s/pitch.html');await p.evaluate(()=>document.fonts.ready);await p.pdf({path:'%s/pitch.pdf',width:'1600px',height:'900px',printBackground:true});const s=await p.$$('section');for(let i=0;i<s.length;i++)await s[i].screenshot({path:`%s/p${i+1}.png`});console.log(await p.$$eval('section',s=>s.map(e=>[e.scrollHeight,e.scrollWidth])));await b.close()})()"""%(W,W,W))
subprocess.run(['node',str(W/'r.js')],check=True)
