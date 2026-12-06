#!/bin/bash
set -e
until grep -q DONE fetch.log; do sleep 20; done
grep FAIL fetch.log && exit 1
python3 prep_asp.py > prep.log 2>&1
python3 mkvillage_asp.py > village.log 2>&1
python3 mktrees.py ski/route_asp.json ski/ftrees_asp.json 750,950,3250,3450 > trees.log 2>&1
echo PIPE_DONE >> trees.log
