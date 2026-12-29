#!/bin/bash
# re-render only the map-card frames (150-316) of finished Washington reels
S=/tmp/claude-0/s/406922691083/scratchpad
for t in "$@"; do cd $S/$t/ski
  SCENE=$t.html node render.js 150 206 1 fx > ../fx0.log 2>&1 &
  SCENE=$t.html node render.js 206 262 1 fx > ../fx1.log 2>&1 &
  SCENE=$t.html node render.js 262 317 1 fx > ../fx2.log 2>&1 &
  wait; echo "$t fx $(ls fx | wc -l)" >> $S/small/fx.log
done
