cd "$(dirname "$0")"
until grep -q DONE fetch.log; do sleep 20; done
grep FAIL fetch.log && exit 1
python3 prep_dream.py thr > thr.txt; T=$(cat thr.txt); echo thr $T
J=(); for r in 0 1 2 3 4 5; do for c in 0 1 2 3 4 5 6 7 8 9 10 11; do J+=("${r}_${c}"); done; done
for k in 0 1 2 3; do python3 prep_dream.py run $T $(for ((i=k;i<72;i+=4)); do echo -n "${J[$i]} "; done) > prep$k.log 2>&1 & done
python3 wide.py > wide.log 2>&1 &
wait
ls ski/t_*.jpg | wc -l
python3 mktrees.py
echo PIPELINE DONE
