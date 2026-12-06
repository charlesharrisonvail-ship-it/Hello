#!/bin/bash
cd "$(dirname "$0")"
until grep -q ENCODED ../wc/enc.log 2>/dev/null; do sleep 30; done
cd ski; for a in 0 700 1400; do (SCENE=sc.html SKIP=1 setsid nohup node render.js $a $((a+700)) 1 fr > ../r_$a.log 2>&1 < /dev/null &); done
cd ..; ./enc.sh > enc.log 2>&1
