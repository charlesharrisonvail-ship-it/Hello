#!/bin/bash
set -e
python3 prep_gb.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_gb.py > village.log 2>&1
python3 mktrees.py ski/route_gb.json ski/ftrees_gb.json 2030,1960,2150,2090 > trees.log 2>&1
echo PIPE_DONE >> trees.log
