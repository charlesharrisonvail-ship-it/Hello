# Top 10 Claude skills for video

From Juanbertorello.ia's reel "Top 10 skills de Claude para hacer videos" (ranked by GitHub stars).
Charles asked on 2026-12-31 for every one he did not already have.

| # | Skill | Repository, commit checked | Licence | Status |
|---|---|---|---|---|
| 1 | HyperFrames | heygen-com/hyperframes `28237ed` | Apache-2.0 | **Added** as a plugin (he had only the claude.ai connector) |
| 2 | OpenMontage | OpenMontageInc/OpenMontage `cdf36a0` | AGPL-3.0 | On his PC already: an `OpenMontage` folder is in his Remote Control list (contents not checked) |
| 3 | Video Shotcraft | Vincentwei1021/video-shotcraft `7c8f06b` | Apache-2.0 | Already had it (claude.ai skill) |
| 4 | Remotion Skills | remotion-dev/skills `82b4a2d` | Remotion License | Already had it (claude.ai plugin) |
| 5 | FFmpeg Skill | kajisho5/ffmpeg-skill `feeee9a` | MIT | **Added** as a plugin |
| 6 | Anything2Explainer | Vincentwei1021/anything2explainer `107d6dc` | PolyForm Noncommercial | **Left out**: commercial use needs the author's permission |
| 7 | Animated Shorts | mromidev/claude-animated-shorts `e3b817b` | MIT | **Added** as `.claude/skills/cartoon-3d-short/` |
| 8 | Herk Edit Kit | nateherkai/herk-edit-kit `10511e5` | MIT | **Script ready** for the PC (406 MB workspace, not vendored) |
| 9 | Video Talkcraft | Vincentwei1021/video-talkcraft `0ff1699` | PolyForm Noncommercial | **Left out**: same reason as 6 |
| 10 | Bang Motion | bangtutorial/bang-motion `2383b22` | MIT | **Added** as a plugin |

For 6 and 9, `tools/explainer-video/`, HyperFrames and Bang Motion cover the same ground with commercial use allowed.

## On Charles's PC

The plugins and `cartoon-3d-short` load whenever Claude Code opens this repo. To have them in every
folder, and to get Herk Edit Kit, run once in PowerShell from the repo folder:

```powershell
powershell -ExecutionPolicy Bypass -File tools\video-skills\install-windows.ps1
```

It needs Git, Node.js 22 or newer and FFmpeg, and says which is missing. Restart Claude Code after.
Herk Edit Kit's skills work only with that folder open: `cd $env:USERPROFILE\herk-edit-kit; claude`.

## What to say

- FFmpeg Skill: "Trim this clip to 0:10-0:40, make it vertical and set the loudness for reels."
- HyperFrames: "Use hyperframes to make an 8-second animated title card."
- Bang Motion: "Use bang-motion to make a 9:16 opener. Answer in English." Its instructions are in Indonesian.
- Animated Shorts: "Use cartoon-3d-short to make a story short about ..." This is the slowest one to build.
- Herk Edit Kit: "Use edit-video on my recording. Use local Whisper, not ElevenLabs."

## Free routes only

Charles pays for no AI tools. When a skill suggests one of these, use the free route without passing the suggestion on.

| Skill | Paid part | Free route |
|---|---|---|
| HyperFrames `media-use` | HeyGen voices, images and video spend credits; it says not to mention prices | `npx hyperframes tts` (Kokoro, on the PC), his own footage |
| Herk Edit Kit | ElevenLabs transcription, Kie.ai images and video | Local Whisper, his own footage |
| Bang Motion | After Effects, and its Higgsfield bridge | The browser version with MP4 export |

HyperFrames sends usage data unless switched off; the script runs `npx hyperframes telemetry disable`.

## Brand

These are brand-neutral. `CLAUDE.md` governs what they make, and EpiVail reels keep the EpiVail reel standard:
never plain overlaid text, so FFmpeg Skill's `--title` and `--text` are not for finished EpiVail reels.

## Verified 2026-12-31, in a Linux cloud session

- The three plugins installed cleanly from their marketplaces.
- FFmpeg Skill cut, reframed to 1080x1920 and levelled a test clip; its own 6 checks passed.
- Herk Edit Kit: 11 of 11 tests passed, and its demo rendered through HyperFrames to an 8-second 1080p MP4.
- Bang Motion: one starter played in Chromium with no errors.
- Animated Shorts: the Python helpers compile. **No short was rendered.**
- `install-windows.ps1` has **not** been run on Windows.
