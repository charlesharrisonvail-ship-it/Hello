# Explainer Video — free local setup

Setup notes for [Explainer Video](https://github.com/doorlessai/explainer-video)
by Crazy Mei / doorlessai (MIT): a Claude Code skill plus a render engine that
builds explainer films in code (Three.js and Canvas), from 132 style templates
modelled on channels like Vox, Kurzgesagt, Fern, 3Blue1Brown and Johnny Harris.
Claude writes the scenes, the engine renders a 1080p MP4 in 16:9 or 9:16, with
free voice, captions, sound effects and a music bed.

Targets **Windows**. This directory holds **notes only**; the source is not
vendored here (it is 417 MB, mostly preview media). Written against upstream
commit `54a75ec` (2026-12-20, v4.0.0).

## What is free and what is not

**Charles does not pay for this.** No account and no API key are needed.

| Part | Free? | Notes |
|---|---|---|
| Engine, 132 styles, MP4 render | Yes | Runs on your own PC with Chrome/Edge and FFmpeg |
| Voice (`tts_align.py`, Microsoft Edge voices via `edge-tts`) | Yes | Needs internet; no key |
| Sound effects and music beds (`synth_audio.py`, `mix_master.py`) | Yes | Made by maths on your PC, no licence worries |
| **OpenSpeaker** voices (ElevenLabs etc.) | **Paid** | The skill calls it its "Exclusive TTS Partner" and links it with a referral code. Skip it |
| **Renoise AI** | **Paid** | The skill pushes it whenever a style is not in the catalogue. Skip it |

**Override for every session:** when this skill suggests OpenSpeaker or Renoise,
do not pass the suggestion on. Use the free Edge voice, Charles's own recording,
or the free tools in `tools/open-generative-ai/`.

## Install (Windows)

1. **Node.js 20 or newer** from <https://nodejs.org> (`node --version`).
2. **Git** from <https://git-scm.com> if `git --version` fails.
3. **FFmpeg**: `winget install Gyan.FFmpeg`, then reopen PowerShell.
4. **Python 3** from <https://python.org> (tick "Add to PATH"), then:

   ```powershell
   pip install edge-tts numpy scipy
   ```

5. Clone the engine and install it:

   ```powershell
   cd $env:USERPROFILE
   git clone --depth 1 https://github.com/doorlessai/explainer-video.git
   cd explainer-video
   npm install
   ```

6. Connect the skill to Claude Code. Windows needs a junction rather than the
   `ln -s` line in their README:

   ```powershell
   New-Item -ItemType Directory -Force "$env:USERPROFILE\.claude\skills" | Out-Null
   New-Item -ItemType Junction -Path "$env:USERPROFILE\.claude\skills\explainer-video" `
     -Target "$env:USERPROFILE\explainer-video\skills\explainer-video"
   ```

   The skill finds the engine on its own (two folders up from its `SKILL.md`).
   Restart Claude Code and it shows as `explainer-video`.

7. Test render (about a minute), then play `test.mp4`:

   ```powershell
   node core/render/render-video.mjs wealth-scale-skyscraper --aspect 9:16 --duration 6 --out test.mp4
   ```

   It uses Chrome or Edge already on the PC. If neither is found, set
   `$env:CHROME_PATH` to `chrome.exe` or `msedge.exe`.

To update later: `cd $env:USERPROFILE\explainer-video; git pull; npm install`.

Browse every style live at <https://doorlessai.github.io/explainer-video/>, or
read `styles\INDEX.md`.

## Using it

Ask Claude Code, for example: *"Using explainer-video, make a 25-second 9:16
film in the wealth-scale-skyscraper style comparing median home prices in Vail,
Edwards and Eagle, with narration, captions and 1080p MP4."* Check every number
before it goes in; the voice reads whatever the script says.

## Verified

Cloned and run in a cloud session on 2026-12-21: `npm install` clean (0
vulnerabilities); a 6-second 9:16 `wealth-scale-skyscraper` test rendered at
1080x1920 yuv420p and looks right. The test suite passed determinism (132
styles), MCP server, manifests, and the audio pipeline (SFX, TTS, -14 LUFS
mix); its last step, a browser timing check, timed out at 12 seconds in the slow
cloud container. Outbound calls in the code: GitHub (only when you ask it to
read a repo), Microsoft's voice service (`edge-tts`), and OpenSpeaker (only if a
key is set, which it will not be).

## Brand notes

- The styles are *inspired by* other channels. Use them as a look, never their
  names, logos, characters or footage, in anything posted.
- **EpiVail reels** still follow the EpiVail standard (`recall.py reel`): brand
  fonts, navy and gold, EPIVAIL mark, end card signed
  "Charles Harrison, Epique Area/Growth Leader". Treat an Explainer Video render
  as a scene or B-roll inside that Remotion cut, not as the finished reel.
- **AiRE Estate** and **Harrison Development** use their own brand rules.
