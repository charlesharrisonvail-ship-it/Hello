---
name: hd-photoreal-film
description: How the HD hero film reached the quality Charles approved (2026-12-09) - photoreal stills as Kling 1080p keyframes; the 25 MB file limit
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
