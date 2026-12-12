#!/bin/bash
set -e
python3 prep_iw.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_iw.py > village.log 2>&1
python3 mktrees.py ski/route_iw.json ski/ftrees_iw.json 2040,1990,2170,2120 > trees.log 2>&1
echo PIPE_DONE >> trees.log
