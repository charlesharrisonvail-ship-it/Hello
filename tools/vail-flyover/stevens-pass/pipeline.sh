#!/bin/bash
set -e
python3 prep_sx.py > prep.log 2>&1
python3 mkbld.py > bld.log 2>&1
python3 mkvillage_sx.py > village.log 2>&1
python3 tightbox.py sx > trees.log 2>&1
echo PIPE_DONE >> trees.log
