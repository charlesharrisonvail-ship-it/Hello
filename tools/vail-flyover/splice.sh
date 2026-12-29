#!/bin/bash
# splice re-rendered map-card frames 150-316 into a finished reel. usage: splice.sh <tag> <in.mp4> <out.mp4>
S=/tmp/claude-0/s/406922691083/scratchpad; t=$1
n=$(ls $S/$t/ski/fx | wc -l); [ "$n" -eq 167 ] || { echo "$t: fx has $n frames"; exit 1; }
ffmpeg -y -v error -i "$2" -framerate 30 -start_number 150 -i $S/$t/ski/fx/f%05d.jpg -filter_complex \
 "[1:v]setpts=PTS-STARTPTS+150/30/TB[o];[0:v][o]overlay=eof_action=pass:enable='between(n,150,316)',unsharp=5:5:0.6:enable='between(n,150,316)'[v]" \
 -map "[v]" -map 0:a -c:v libx264 -b:v 3600k -maxrate 5000k -bufsize 10000k -preset slow -pix_fmt yuv420p -movflags +faststart -c:a copy "$3"
echo "$t spliced"
