#!/bin/bash
set -e
cd "$(dirname "$0")"
until [ $(ls ski/fr | wc -l) -ge 2100 ] && ! pgrep -f "node render.js" >/dev/null; do sleep 30; done
O="-c:v libx264 -b:v 3500k -preset slow -pix_fmt yuv420p -vf unsharp=5:5:0.6 -movflags +faststart"
ffmpeg -y -loglevel error -framerate 30 -i ski/fr/f%05d.jpg $O -pass 1 -passlogfile ptw -an -f mp4 /dev/null
ffmpeg -y -loglevel error -framerate 30 -i ski/fr/f%05d.jpg -i ../music/EternalHope.mp3 $O -pass 2 -passlogfile ptw \
  -af "atrim=58:128,asetpts=PTS-STARTPTS,afade=t=in:d=1,afade=t=out:st=66:d=4,loudnorm=I=-15:TP=-1.5" -c:a aac -b:a 160k -t 70 brt.mp4
python3 -c "
from PIL import Image
fs=[f'ski/fr/f{i:05d}.jpg' for i in range(60,2100,170)]
s=Image.new('RGB',(270*6,480*2))
for k,f in enumerate(fs[:12]): s.paste(Image.open(f).resize((270,480)),((k%6)*270,(k//6)*480))
s.save('sheet.jpg')"
echo ENCODED
