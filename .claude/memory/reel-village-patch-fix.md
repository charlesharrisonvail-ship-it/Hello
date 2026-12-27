---
name: reel-village-patch-fix
description: Ski reels must not show a dark square village patch; run tools/vail-flyover/fixv.py on every v_*.png before rendering
---
Charles, 2026-12-27, on the Big Sky reel: "The rendering looks weird with just a square section rendered darker... We do
not like this change." The sharp NAIP village ground (`ski/v_*.png` from `mkvillage_*.py`) came out darker than the
snowy terrain around it, so it showed as a dark square in overviews and thumbnails.
Fix, from Montana #2 on: after the pipeline, run `python3 tools/vail-flyover/fixv.py ski/v_<key>.png` (it keeps the
original as `v_<key>_orig.png`, lightens dark forest floor toward snow and fades the edges over 22% of the width).
Check an overview frame before the full render.
Big Sky (Montana #1) shipped with the square; Charles said not to redo it. Do not re-render earlier reels for this.
