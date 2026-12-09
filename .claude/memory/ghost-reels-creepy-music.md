---
name: ghost-reels-creepy-music
description: Music for lost or ghost ski area reels - creepy original score, not Eternal Hope
---

Ghost-resort (lost ski area) reels use ghostly, creepy music, not Eternal Hope (Charles, 2026-12-09).
Use the original score made by `tools/vail-flyover/berthoud-pass/ghostmusic.py` (drone, wind, theremin,
music box, swells; no licence or credit needed). Mux it over the video:
`ffmpeg -i video.mp4 -i score.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -t 70`, after
`loudnorm=I=-15:TP=-1.5`. Move the swell times to match each reel's step changes. Active resort reels keep Eternal Hope.
