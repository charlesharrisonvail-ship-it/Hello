# Cinematic Portfolio: setup notes

[janmux/cinematic-portfolio-skill](https://github.com/janmux/cinematic-portfolio-skill)
(Jan Mráz, v1.0.0, repo commit `b3527ed`, 2026-12-07) is a Claude skill that interviews
you and builds a cinematic, Apple-style, scroll-driven personal portfolio site, the
same kind as janmux.com. Free; no paid service or API key.

**No licence.** The repo carries no LICENSE file, so its files are the author's, all
rights reserved. That is why the source is **not vendored here**: the project settings
register the author's own plugin marketplace instead (`cinematic-portfolio@cinematic-portfolio`
in `.claude/settings.json`), the install route his README gives. Don't copy its
template into this repo or a public site as-is; build from it, and replace all of his
content, as the skill itself requires.

## What it makes

- Interviews in rounds, starting from your social accounts and CV.
- Hero: black-and-white portrait with a hover reveal (colour version, a HUD in your
  glasses, your logo hidden behind you).
- Pinned story chapters, each with a scroll-driven visual: design-tool scene,
  founders, spinning 3D logo with galaxy, growth curve, globe with flags, AI prompt.
- Video case studies, services, numbers, socials and a call to action.
- Output: one `index.html` plus an `assets/` folder for any static host. Optional
  single-file HTML and Retina screenshots.

## Install

Project sessions pick it up from `.claude/settings.json`. On another machine:

```
/plugin marketplace add janmux/cinematic-portfolio-skill
/plugin install cinematic-portfolio@cinematic-portfolio
```

Then ask: *"Build my portfolio website."*

## On Charles's Windows laptop

The photo cutout and video encoder are macOS Swift scripts. On Windows use the free
fallbacks the skill names:

```powershell
pip install "rembg[cpu]"          # portrait cutout, runs locally
winget install Gyan.FFmpeg        # video encoding
```

Screenshots need Chrome and Node 22+ (already needed for Null Motion).

## Brand rules still apply

Whichever brand the site is for, its rules in `CLAUDE.md` govern the copy:

- **EpiVail:** sign-off `Charles Harrison, Epique Area/Growth Leader`; never
  "Epique Mountain Collective".
- **AiRE Estate:** never front Charles's name; it is not a fit for a personal
  portfolio.
- **Harrison Development:** use the `harrison-development` skill's logos, colours
  and type.

The skill asks for your CV and fetches public profiles. It won't publish an email
address unless you say so, and it must not invent numbers: only confirmed figures go
on the page.
