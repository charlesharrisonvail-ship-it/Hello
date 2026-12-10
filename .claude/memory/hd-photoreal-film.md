---
name: hd-photoreal-film
description: HD hero film method (photoreal stills as Kling 1080p keyframes, 25 MB limit), plan-to-post floor plans, and the Build Studio label, watermark and photoreal gallery rules (2026-12-09)
---

Charles, 2026-12-09, on the photoreal hero film: "this is the quality I expected!!!"
Published live as `cover.mp4?v=20261209pr`. Use this method for any future HD film.

1. Make photoreal stills first with Higgsfield `gpt_image_2_6` (high, 2k, 2 credits each):
   one per key moment (lot, framing, finished, landscaped), same design and camera angle.
2. Film the moves between them with `kling4_0` image-to-video at **1080p** (3.75 credits/s):
   `start_image`, `end_image`, middle frames in `image_references`. Never 720p, never Flash.
3. No slow-motion interpolation; generate the full length instead.
4. Two-pass x264 `-preset veryslow -tune film`, ~4.1 Mbps for 45 s. The site's
   Cloudflare KV caps each file near 25 MiB, so keep `cover.mp4` under ~24 MB.

Cost of the approved film: 190.75 credits (estimate ~185), no retries.
CG-sourced footage, 720p and heavy compression are what made the earlier films look unreal.

**Plan to post (2026-12-09).** Each house in the hero film opens on its conceptual floor plan
drawing itself in (3 s, crossfade into the staked lot); film is 48.8 s. Plans are drawn by
`harrison-development/docs/plans/gen.py` (SVG; Modern ~2,470 sq ft, Chalet ~2,520 sq ft) and shown
in the "From plan to post" section under the studio. The hero panel's rail is Plan / Lot / Frame / Finish.

**HD Build Studio rules (Charles, 2026-12-09).** The label on visitor work is the name only,
"© Harrison Development" (no phone, email or URL). The watermark is ONE diagonal "Harrison Development",
lower left to upper right, never tiled. Every gallery card uses the photoreal stills from the film
(`assets/studio/ph/`), never the cartoon 3D houses, and no A-frames anywhere.

**Page order (Charles, 2026-12-09).** The photoreal film (`#build-demo`)
is the top of harrisondev.org, h1 "From site to sell-out in Colorado's mountain communities." with "Your project, in every season." under it (Charles); the line-to-light slider hero is gone (markup kept in git history). The Vail ⇄
Beaver Creek film follows it. The studio iframe loads only when the visitor scrolls to "From plan to post"
or taps Open the HD Build Studio.

**Encode web video as yuv420p, High profile, +faststart** (2026-12-10). The first cover.mp4 came out yuv444p
(High 4:4:4, inherited from the master), which plays in the test browser but not in Chrome/Edge on Windows,
Safari or iPhone: visitors saw only the poster. Always add `-vf format=yuv420p -profile:v high` and check with ffprobe.
