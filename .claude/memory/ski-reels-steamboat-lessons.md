---
name: ski-reels-steamboat-lessons
description: Why the first Steamboat reel (2026-12-05) fell short of the others and what to check before rendering the next one
---
Charles called the first Steamboat reel "horrible compared to others": no 3D buildings, lifts and graphics bleed together.

What went wrong, so it is checked on every new resort before the full render:
- Buildings read as flat: Overture had no heights for the base-area hotels, so big footprints defaulted to 13 m, and the
  camera was too high (~400 m) and looking down, so the 3D boxes vanished into the painted roofs. Check that the base
  hotels stand up in a test frame; give large footprints real heights (floors from the resort's own lodging facts or 4-8
  floors for big condo/hotel blocks) and fly the village roll lower and more oblique, like Snowmass.
- Clutter: up to 9 run labels per frame plus blue/green/black symbols, and the ski route ran right beside the gold
  gondola line, so red, gold and labels piled up. Cap run labels to ~4 near the route, hide labels for runs not skied,
  and pick routes and camera sides that keep the red line clear of the lift line.
- Compare a test contact sheet side by side with the last good reel (Snowmass) before rendering all frames.
- The real cause of the flat buildings: `zb()` in the copied scene still used Snowmass's DEM origin offsets
  (+4500/5788), so the village ground mesh sat at the wrong height and buried the buildings. When copying a scene from
  an earlier resort, grep it for every hard-coded origin/offset (`zb`, DEM index maths, label and pin coordinates) and
  fix each one to the new resort's grid before any test render.
