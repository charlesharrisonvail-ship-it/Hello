#!/bin/bash
set -e
python3 prep_sb.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_sb.py > village.log 2>&1
python3 mktrees.py ski/route_sb.json ski/ftrees_sb.json 2250,2180,2420,2320 > trees.log 2>&1
echo PIPE_DONE >> trees.log
