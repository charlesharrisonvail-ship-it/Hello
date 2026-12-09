#!/bin/bash
set -e
python3 prep_bp.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_bp.py > village.log 2>&1
python3 mktrees.py ski/route_bp.json ski/ftrees_bp.json 1900,1900,2300,2200 > trees.log 2>&1
echo PIPE_DONE >> trees.log
