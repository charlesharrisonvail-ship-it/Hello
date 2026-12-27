# Cinetic: free setup

Setup notes for [Cinetic](https://github.com/Leonxlnx/cinetic) by Leonxlnx
(MIT, v3.0.0): a Claude Code plugin that directs, animates, scores and checks
motion-graphics films in code: launch ads, feature demos, explainers, kinetic
type. Written against commit `3f7836b` (2026-12-19).

Two skills come with it:

- **`cinetic-studio`**: use this for new films. Python tools for effects,
  lettering, sound and checking the finished export.
- **`cinetic`**: a Remotion kit with ready-made type, transition, camera, UI
  and background moves.

## What is installed

The plugin is enabled in `.claude/settings.json` (`cinetic@cinetic`), so new
sessions in this repo load it. The source is not vendored here.

To have it in every project on the Windows PC, run these one at a time inside
Claude Code, then restart it:

```text
/plugin marketplace add Leonxlnx/cinetic
/plugin install cinetic@cinetic
```

## Rendering tools (Windows)

1. FFmpeg: `winget install Gyan.FFmpeg`, then reopen PowerShell.
2. Python 3.10 or newer, from <https://python.org> (tick "Add to PATH").
3. Studio's Python packages:

   ```powershell
   python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless
   ```

4. Node.js 22 or newer, only for the Remotion kit (`node --version`).

A fresh cloud session needs step 3 again, plus
`apt-get install -y libegl1 libgl1 libfontconfig1`.

## Cost

**Charles does not pay for this.** No account or API key is needed. Leave the
optional Pexels, Unsplash and Pixabay keys unset, and skip the subscription
libraries it mentions (Artlist, Musicbed, Epidemic Sound, Uppbeat, Coverr+).
Remotion is free for individuals and companies of up to three people; check
<https://remotion.dev/license> if the business grows.

Its music list is suggestions with links, not files. Many tracks are CC BY and
need the artist's credit in the caption; check each licence before posting.

## Using it

> Use cinetic-studio to make a 20-second 9:16 film showing [one idea].

It defaults to 1920x1080, so say **9:16** for reels.

## Brand notes

- Cinetic prefers sans serif and quiet, plain type. **The brand wins:** EpiVail
  reels keep the EpiVail standard (Bebas Neue, Cormorant Garamond italic, DM
  Sans, navy and gold, EPIVAIL mark, end card signed "Charles Harrison, Epique
  Area/Growth Leader"), and never plain text laid over footage.
- AiRE Estate and Harrison Development use their own brand rules.
- The kit includes other companies' logos. Those belong to their owners; never
  imply an endorsement.

## Verified

In a cloud session on 2026-12-26: plugin installed and enabled; the Studio
effects reel rendered; Studio's own test suite passed; the Remotion kit
scaffolded, type-checked and rendered a short clip. It has no hooks. Not yet
tested on Charles's Windows PC.
