#!/bin/bash
set -e
until grep -q DONE fetch.log; do sleep 20; done
grep FAIL fetch.log && exit 1
python3 prep_stb.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_stb.py > village.log 2>&1
python3 mktrees.py ski/route_stb.json ski/ftrees_stb.json 850,850,3350,3350 > trees.log 2>&1
echo PIPE_DONE >> trees.log
