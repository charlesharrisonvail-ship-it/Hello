#!/bin/bash
set -e
python3 prep_cq.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_cq.py > village.log 2>&1
python3 mktrees.py ski/route_cq.json ski/ftrees_cq.json 1980,1900,2300,2200 > trees.log 2>&1
echo PIPE_DONE >> trees.log
