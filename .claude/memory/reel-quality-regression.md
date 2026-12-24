# Reel graphics slipped after the Colorado series (found 2026-12-24)

Charles: "the graphics look worse than when we started." Frame-for-frame comparison (Keystone, Steamboat,
Telluride vs Mammoth, Mt. Rose, Sky Tavern) and the scene data show three causes, all ours:

1. **Run labels dropped.** Every reel from the California series on shipped `runs_lbl.json = []`.
   The ski-resort-reel skill requires trail-map labels (● ■ ◆ ◆◆). Put them back.
2. **Thin 3D forest.** Nevada reels had 1,600-6,400 corridor trees (Sky Tavern 2,990) vs 20k-145k on
   fuller reels. `VEG=0.06 NIRMAX=0.60` in pipeline.sh and the small corridor cut the forest mask; the
   result reads as washed-out white. Use the default forest threshold and the full 900 m corridor.
3. **Camera too high and flat** in the steps, so runs lose their cut-through-timber look. Fly lower and
   more oblique along the route, as Keystone and Telluride do.

New skills checked the same day:
- `epivail-reel-effects` (Remotion): use `MapCard` for a real-coordinate location intro and one `LightFlash`
  into the closing card. Its own title/sign-off lines differ from the reel rules; the reel rules win
  (on-screen pill, caption signature, no credits).
- `remotion-maps` Cesium technique: good camera math (Chaikin-smoothed path, look-ahead aim, bank into
  turns) worth porting to path_*.py. Its MapTiler/Google tiles need a key, show summer imagery and require an
  on-screen credit, so they are not used.
- `olaf-talking-reel`, `it-reelsmaker`, `video-shotcraft`: not for flyovers.
