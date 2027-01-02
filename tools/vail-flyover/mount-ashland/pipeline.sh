#!/bin/bash
set -e
python3 prep_ora.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_ora.py > village.log 2>&1
python3 tightbox.py ora > trees.log 2>&1
echo PIPE_DONE >> trees.log
