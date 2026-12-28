#!/bin/bash
set -e
python3 prep_sw.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_sw.py > village.log 2>&1
python3 mktrees.py ski/route_sw.json ski/ftrees_sw.json 1350,1100,2800,2200 > trees.log 2>&1
echo PIPE_DONE >> trees.log
