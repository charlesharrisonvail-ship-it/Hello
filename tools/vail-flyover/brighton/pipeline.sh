#!/bin/bash
set -e
python3 prep_brt.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_brt.py > village.log 2>&1
python3 mktrees.py ski/route_brt.json ski/ftrees_brt.json 850,850,3350,3350 > trees.log 2>&1
echo PIPE_DONE >> trees.log
