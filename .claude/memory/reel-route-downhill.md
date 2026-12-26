---
name: reel-route-downhill
description: Every ski leg in a resort reel must run downhill; check with downhill_check.py before rendering
---
Taos (New Mexico #1) went out with a route that skied UP Bambi from the top of Lift 1; two viewers
commented that it was wrong (2026-12-26). Cause: the run chainer in `route_*.py` can follow a run in
either direction. Fix: Lift 1, Lift 2 to the top, Honeysuckle and Winkelried down the backside to Lift 4.

Rule: after every route build, run `python3 tools/vail-flyover/downhill_check.py ski/route_<tag>.json`.
Any CLIMB line must be fixed before rendering. All other reels (CA, NV, NM) were scanned and are clean.
