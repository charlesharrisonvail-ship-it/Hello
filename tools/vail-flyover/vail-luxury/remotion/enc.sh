#!/bin/bash
# Remotion overlay + plate -> raw.mp4, then the house encode: two-pass x264 3500k, unsharp, loudnorm -15
set -e
cd "$(dirname "$0")"
npx remotion render src/index.ts VailLuxury out/raw.mp4 --browser-executable=/opt/pw-browsers/chromium --crf=12 --concurrency=3 2>&1 | grep -v "memory\|docker\|lower amount" | tail -3
O="-c:v libx264 -b:v 3500k -preset slow -pix_fmt yuv420p -vf unsharp=5:5:0.6 -movflags +faststart"
ffmpeg -y -loglevel error -i out/raw.mp4 $O -pass 1 -passlogfile out/p -an -f mp4 /dev/null
ffmpeg -y -loglevel error -i out/raw.mp4 $O -pass 2 -passlogfile out/p -af "loudnorm=I=-15:TP=-1.5" -c:a aac -b:a 160k out/vail-luxury-homes.mp4
npx remotion still src/index.ts LoftyThumb out/vail-luxury-homes-thumbnail.jpg --browser-executable=/opt/pw-browsers/chromium >/dev/null 2>&1
npx remotion still src/index.ts VailLuxury out/vail-luxury-homes-cover-9x16.jpg --frame=75 --browser-executable=/opt/pw-browsers/chromium >/dev/null 2>&1
ffmpeg -y -loglevel error -i out/vail-luxury-homes.mp4 -vf "fps=1/3,scale=270:480,tile=8x3" -frames:v 1 out/sheet.jpg
echo ENCODED
