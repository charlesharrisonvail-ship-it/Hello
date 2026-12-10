#!/bin/bash
set -e
python3 prep_fv.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_fv.py > village.log 2>&1
python3 mktrees.py ski/route_fv.json ski/ftrees_fv.json 1990,1790,2170,1920 > trees.log 2>&1
echo PIPE_DONE >> trees.log
