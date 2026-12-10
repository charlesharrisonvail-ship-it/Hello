#!/bin/bash
set -e
python3 prep_cv.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_cv.py > village.log 2>&1
python3 mktrees.py ski/route_cv.json ski/ftrees_cv.json 1990,1960,2250,2200 > trees.log 2>&1
echo PIPE_DONE >> trees.log
