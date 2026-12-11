#!/bin/bash
set -e
python3 prep_hv.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_hv.py > village.log 2>&1
python3 mktrees.py ski/route_hv.json ski/ftrees_hv.json 2030,1990,2160,2110 > trees.log 2>&1
echo PIPE_DONE >> trees.log
