#!/bin/bash
# Render a reel's 2100 frames in 3 parallel batches, then encode. usage: conveyor.sh <tag>
# Needs: three@0.170.0 in $S/node3 (npm install three@0.170.0), the music at $S/music/EternalHope.mp3, playwright (pre-installed).
S=${S:?set S to the scratch dir}; T=$1; cd $S/$T/ski || exit 1
cp ../$T.html .; cp ../render.js .; ln -sfn $S/node3/node_modules node_modules
for i in 1 2 3 4 5; do
  n=$(ls fr 2>/dev/null | wc -l); [ "$n" -ge 2100 ] && break
  SKIP=1 SCENE=$T.html node render.js 0 700 1 fr > ../r_0.log 2>&1 &
  SKIP=1 SCENE=$T.html node render.js 700 1400 1 fr > ../r_700.log 2>&1 &
  SKIP=1 SCENE=$T.html node render.js 1400 2100 1 fr > ../r_1400.log 2>&1 &
  wait
done
cd .. && bash enc.sh > enc.log 2>&1
echo "$T done $(date)" >> $S/small/conveyor.log
