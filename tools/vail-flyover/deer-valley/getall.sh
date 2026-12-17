#!/bin/bash
cd /tmp/claude-0/-home-user-Hello/863116ab-2ce1-5c1d-9df8-a85b81bffc0d/scratchpad/dvr
ALL="m_0_0 m_0_1 m_0_2 m_1_0 m_1_1 m_1_2 m_2_0 m_2_1 m_2_2 w_0_0 w_0_1 w_1_0 w_1_1 vv_0_0 vv_0_1 vv_1_0 vv_1_1 vn_0_0 vn_0_1 vn_1_0 vn_1_1"
for k in $(seq 1 60); do
  MISS=""; for t in $ALL; do [ -f dl/$t.jpg ] || MISS="$MISS $t"; done
  [ -z "$MISS" ] && { echo ALL_TILES; exit 0; }
  echo "pass $k missing:$MISS"
  timeout 1500 python3 fetch_split.py $MISS
  sleep 60
done
