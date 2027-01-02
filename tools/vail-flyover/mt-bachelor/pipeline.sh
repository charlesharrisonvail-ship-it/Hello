#!/bin/bash
set -e
python3 prep_orb.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_orb.py > village.log 2>&1
python3 tightbox.py orb > trees.log 2>&1
echo PIPE_DONE >> trees.log
