---
name: eva-video-cost
description: Cost facts for Eva's course videos (Nov 2026) - Higgsfield Intone talking video is 140 credits per clip of 30 seconds or less, so a full Eva course there is out of reach; her voice costs ~1 credit per line
---

Checked 2026-11-02:
- Higgsfield **Intone** (talking head from one image + a voice clip): 4-30 s per clip, **140 credits
  per clip** at 720p. Eva's course is ~28 min of narration = ~60+ clips = ~11,700 credits.
  Higgsfield balance that day: 187 (Basic plan). Not workable.
- Eva's voice: Higgsfield `seed_audio` cloned from 20 s of her screening video
  (`docs/media/l2k-is-this-for-you.mp4`, uploaded as media d7edd535-77e3-437a-b89a-f752c3c0e36a):
  about 0.9 credit per line. Write "Air Estate" so it is said "air".
- Eva's suit look (Charles: business suit with a skirt, some flair): nano_banana_pro with the
  `eva-vail` element (426cbaed-...). gpt_image_2 flagged the first try (body wording) - keep it plain.
- HeyGen lip-sync of his avatar measured ~19 credits per minute; HeyGen had 454 left after
  Build Your AI Assistant (reset Dec 1).

2026-11-20: Free lesson intro (docs/install-claude-code.html, top) is Eva's voice over an animated
walkthrough: seed_audio with her current voice ref ba8e3c5a-131f-4831-8bda-4fc6a113441c, 3.1 credits
for 34 s. Higgsfield balance before: 45.83 (Basic). A lip-synced Eva is possible later with wan2_7
(~7.5 credits per 5 s, per the eva-vail skill) - cheaper than Intone.

2026-12-12: Charles asked for HeyGen for Eva ("I have HeyGen credits"), overriding the
eva-vail skill's Higgsfield-only rule for that ad. HeyGen has an "Eva Vail" voice
(285f5bfdccad4687a3e08debde8f1a38) but no Eva avatar; a talking photo from a Higgsfield
still (create_video_from_image, Avatar 6 Turbo, 1080p) cost 11 premium credits for 32 s.
Higgsfield's job-status tools (jobs_wait/job_display) failed with a schema error that day;
the file was found at d8j0ntlcm91z4.cloudfront.net/<user>/hf_<YYYYMMDD_HHMMSS>_<job>.png.
Charles's verdict on the first HeyGen Eva ad (2026-12-12): "she looks too a.i." and a waste of
credits. For AiRE ads, keep Eva faded (about 30%) and brief, and lead with real course graphics
(docs/media bodega-photo/path/flight, ranch, lesson pictures) and the live website.
