#!/bin/bash
# when batch 2 ends, start a 4th batch on the back of batch 1's range and stop batch 1 when it gets there
cd "$(dirname "$0")"
R1=$(pgrep -f "node render.js 0 1050")
while pgrep -f "node render.js 1050 2100" >/dev/null; do sleep 20; done
N=$(ls fr | awk -F'[f.]' '$2<1050' | wc -l)
SPLIT=$(( (N + 1050) / 2 + 10 ))
echo "split at $SPLIT" > orch.log
NODE_PATH=$(npm root -g) node render.js $SPLIT 1050 1 fr > r4.log 2>&1 &
while [ ! -f fr/f$(printf %05d $SPLIT).jpg ] || ! grep -q "frame" r4.log; do sleep 10; done
# batch 4 writes SPLIT first; wait until batch 1 reaches SPLIT-1 then stop it
while [ ! -f fr/f$(printf %05d $((SPLIT-1))).jpg ]; do sleep 5; done
sleep 3; kill $R1; echo "stopped r1" >> orch.log
