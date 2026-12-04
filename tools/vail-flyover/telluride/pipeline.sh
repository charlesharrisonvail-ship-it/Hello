#!/bin/bash
# runs after downloads finish
set -e
until grep -q DONE fetch.log; do sleep 20; done
grep FAIL fetch.log && exit 1
python3 prep_tel.py > prep.log 2>&1
python3 mkvillage_tel.py > village.log 2>&1
python3 mktrees.py ski/route_tel.json ski/ftrees_tel.json 1850,1550,4350,3050 -1650,1650,850,3350 > trees.log 2>&1
echo PIPE_DONE >> trees.log
