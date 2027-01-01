#!/bin/bash
set -e
python3 prep_azl.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_azl.py > village.log 2>&1
python3 tightbox.py azl > trees.log 2>&1
echo PIPE_DONE >> trees.log
