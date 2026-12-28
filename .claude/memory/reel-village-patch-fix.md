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

Second edge (Schweitzer, 2026-12-28): the village tree set (`vtrees_*`) and the corridor forest's skip box
(`mktrees.py ... 850,850,3350,3350`) meet along a hard straight line. Where the village box covers forested slopes,
the village trees are far sparser than the corridor forest, so the slope shows a straight edge between dense and
thin forest. Fix: set the skip box to the base village's buildings (bbox of buildings within ~900 m of the base, plus
~150 m), rerun `mktrees.py` with it, and keep only the `vtrees` inside that box. Check a test frame where the route
crosses the old box edge.

Automated since Bogus Basin (2026-12-28): `tools/vail-flyover/tightbox.py <tag>` replaces the plain mktrees step in
each reel's `pipeline.sh` (`sed -i 's#^python3 mktrees.py .*#python3 tightbox.py <tag> > trees.log 2>\&1#' pipeline.sh`).
It fits the skip box to buildings within 900 m of the base plus 150 m and trims vtrees to that box.
