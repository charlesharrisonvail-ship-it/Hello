# Cloud seeding: "You're welcome" (EpiVail follow-up reel)

Vertical 1080×1920, 28.3 s, 2026-12-28. Joke follow-up to Charles's cloud seeding reel of
Nov 2026. No credits spent.

- **First reel:** made 2026-11-18 with Higgsfield parts (narration 17:06-20:56 UTC, pictures
  17:04-17:05), not HeyGen. The finished video was not found in HeyGen, Higgsfield, HyperFrames,
  Drive or this repo. "Exhibit A" shows four of its own pictures (jobs c7866cb2, 95b3f6aa,
  0d8c5ba9, 223e22eb) and plays its own closing question, "Should Vail fund it again?" (job 24f0c50a).
- **Facts:** snowbrains.com/vail-cloud-seeding-returns-2026-27/ (Dec 18, 2026). Vail Resorts
  renewed funding for 2026-27, first time since 2020; the amount is undisclosed (the "$ SHHH"
  check). 8-12% is KUNC's rough range for a storm's snowfall while generators run; a Colorado
  State scientist calls the gains small and hard to measure, hence "roughly".
- **Olaf's voice:** "He has, how you say, a problem. Prost!" is lifted from the Professor Olaf reel
  (branch `ccr-10748c24-s02cfz`, 31.7 s), HeyGen "Olaf v2 - German" at the settings he approved on 2026-12-04.
  Charles rejected version 1, which used a Higgsfield voice ("That's not Olaf's voice either").
  He rejected this one too (2026-12-28, "That is not his voice"). NOT APPROVED: do not make another
  version until he names the voice.
  Picture: Higgsfield job a63fda11 from 1.0 s, frame-matched to that audio.
- **Snow shot:** Higgsfield ski clip (job 0fb17df0), picture only; its voice is not used.
- **Vail shot:** `tools/vail-flyover/output/vail-drone-reel.mp4` from 8 s.
- **Music:** "Cat Walk" by Arulo, Mixkit free license, from 30.26 s, 129.2 BPM; cuts are on the
  beat. Sound effects are synthesized by `sfx.py`.
- **Build:** `Reel.tsx` (Remotion 4; fonts from @fontsource). In the cloud container render with
  `--browser-executable=/opt/pw-browsers/chromium --chrome-mode=chrome-for-testing`.
