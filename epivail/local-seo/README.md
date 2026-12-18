# EpiVail local SEO kit

From youtube-jono/local-seo-agent, commit `ac182a0`, MIT (licence in `LICENSE`).
Free. Installed 2026-12-18 and wired to EpiVail: run it through `/epivail` or the
`/local:*` commands.

## What runs

| Command | What it does for EpiVail |
|---|---|
| `/local:gbp-build` | Builds the Google Business Profile field by field, plus the list of directories to be listed on |
| `/local:reviews` | Review request sequence, QR code and reply drafts. Every client gets the Google link (no review gating) |
| `/local:gbp-post` | A month of profile posts, queued in `gbp-posts-queue.md` |
| `/local:keyword-research` | The keyword map for Vail Valley real estate searches |
| `/local:service-page` | One page per service and town, drafted into his Lofty site on his go-ahead |
| `/local:blog-post` | One local blog post, drafted as a Lofty blog post on his go-ahead |

## What is here

- `context/` - EpiVail's facts, voice and proof, read by every command. The
  "ASK CHARLES" lines get filled once
- `references/` - the specs the commands follow (unchanged from the source)
- `code/` - the checks. `check_voice.py` runs on the Markdown pages; the checks
  that need a running Next.js site do not apply here
- `pages/` - pages and posts written before they go into Lofty
- `.env.example` - free keys (Pexels, optional Apify, a free Make.com webhook
  for profile posts). Copy to `.env`, which is never committed

## Changed or left out, and why

- **EpiVail wiring** added at the top of each command: paths, Lofty as the
  website and CRM, drafts only, free tools only
- **Review gating removed** from `/local:reviews`: the source sends 1-3 star
  clients to a private form and only 4-5 star clients to Google. Google's policy
  forbids that and the FTC's 2024 consumer-review rule bans suppressing negative
  reviews
- **Paid pushes skipped:** GoHighLevel and its "$1 community perk" referral link,
  Skool links, Semrush, Blotato, paid voice-AI answering
- **Not installed:** `/build-website` and `/publish` (Next.js and Vercel; his
  site is on Lofty), `/blotato` (paid), the `design/` and `website/` folders
