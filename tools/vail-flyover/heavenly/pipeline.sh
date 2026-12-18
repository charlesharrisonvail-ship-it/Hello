#!/bin/bash
set -e
python3 prep_hv.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
VEG=0.06 NIRMAX=0.60 python3 mkvillage_hv.py > village.log 2>&1
python3 mktrees.py ski/route_hv.json ski/ftrees_hv.json 850,850,3350,3350 > trees.log 2>&1
echo PIPE_DONE >> trees.log
