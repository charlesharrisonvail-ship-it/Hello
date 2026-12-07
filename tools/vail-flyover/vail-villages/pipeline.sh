#!/bin/bash
set -e
python3 prep_vl.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_vl.py > village.log 2>&1
python3 mktrees.py ski/corridor_vl.json ski/ftrees_vl.json -1450,5550,2350,8050 > trees.log 2>&1
echo PIPE_DONE >> trees.log
