# CLAUDE.md

This repository holds Charles Harrison's working setup for two separate
businesses. Keep them apart:

- **EpiVail / Epique Realty** (Colorado Mountain Region) — the Claude Code
  configuration in `.claude/`: agents, skills, and settings. The brand, signature,
  and voice rules under "EpiVail conventions" below are EpiVail's.
- **AiRE Estate** — the course site in `docs/`, published at
  `learn.aireestate.com`. It is its own brand. The EpiVail rules below do not
  apply to it; its brand notes are in `.claude/ROLE.md`.

There is no build, test, or lint step: the configuration is Markdown and Python,
and the site is plain HTML.

## Layout

- `.claude/agents/` — subagents (EpiVail)
  - `lead-enrichment.md` — enrich a name, company, LinkedIn URL, or email into a full contact card
  - `recruitment-outreach.md` — agent recruitment emails, DMs, SMS, call scripts, and sequences
  - `linkedin-content.md` — LinkedIn posts, content calendars, and carousel/Reel concepts
  - `lofty-crm.md` — Lofty contacts, tiers, tags, recruit pipeline stages, and follow-up tasks
  - `seller-lead-desk.md` — seller call list from a REcolorado export of expired, cancelled and withdrawn listings (Charles has no FlexMLS), owners matched in Lofty; `/leads` runs it
- `.claude/skills/epivail-desk/` and `/epivail` — the EpiVail front desk: routes any request for business (leads, sphere, reviews, Google, pages, content, recruits) to the right agent, skill or command, and bridges to Harrison Development (hand-offs both ways), with shared facts in `epivail/local-seo/context/` (HD: `context-hd/`) and one set of house rules (drafts only, Do not contact, signature, free only, no review gating)
- `.claude/skills/` also holds the Realtor Starter Pack (tderoussel/agent-skills, commit `1d5d427`, MIT, licence in each folder): `copywriting`, `funnel-building`, `sphere-activation`, `prospecting-research`, `cold-call-coach`, `lead-magnet-builder`, `lead-follow-up`, `community-group-builder`, `realtor-website-builder`. Each ends with a "When used for EpiVail" section pointing to `epivail-desk`
- `epivail/local-seo/` and `.claude/commands/local/` — the local SEO kit (youtube-jono/local-seo-agent, commit `ac182a0`, MIT): `/local:gbp-build`, `/local:reviews`, `/local:gbp-post`, `/local:keyword-research`, `/local:service-page`, `/local:blog-post`. Wired to EpiVail: pages go into his Lofty site as drafts; review gating, GoHighLevel/Skool referral links and paid tools are overridden; `/build-website`, `/publish` and `/blotato` not installed. See its README
- `.claude/skills/linkedin-optimizer/` — LinkedIn analytics and profile optimization
- `.claude/skills/ski-resort-reel/` — EpiVail's viral all-winter 3D ski resort flyover reels (format, rules, pipeline, realistic 3D trees, Lofty thumbnail, caption)
- `.claude/skills/harrison-development/` — brand card for Harrison Development: official logos, colors, type, voice, site and publishing steps, and Charles's standing rules
- `.claude/skills/` also holds five general skills from ComposioHQ/awesome-claude-skills (commit `be2a406`, Apache-2.0): `lead-research-assistant`, `content-research-writer`, `competitive-ads-extractor`, `meeting-insights-analyzer`, `domain-name-brainstormer`. They are third-party and brand-neutral; EpiVail and AiRE Estate rules in this file still govern anything they produce.
- `.claude/skills/` also holds all 20 skills from emilkowalski/skills (commit `64eb3de`, MIT, license copied into each folder) — design engineering, animation and UI craft: `apple-design`, `animate`, `animate-expo`, `animation-performance`, `animation-vocabulary`, `ask-emil`, `ask-sonner`, `break-ui`, `choreograph`, `emil-design-eng`, `find-animation-opportunities`, `gestures`, `improve-animations`, `learn-taste`, `mobile-native`, `pick-ui-library`, `prototype`, `remove-animations`, `review-animations`, `write-swift`. They are third-party and brand-neutral; the brand rules in this file still govern anything they produce
- `.claude/skills/` also holds 11 `yt-*` skills (Jakeschincariol/youtube-agent-skill, commit `a2feb21`, MIT) and 13 `ig-*` skills (Jakeschincariol/instagram-agent-skill, commit `d03c56b`, MIT) for YouTube and Instagram content, plus `eyes` (moritzkremb/claude-eyes, commit `a540961`, MIT; lets Claude watch and measure videos locally; never use its paid ElevenLabs transcriber) — from Ben Kimball's "Top 5 Claude Repos for Content Creators" reel. Notes and voice templates are in `tools/creator-agents/`. They draft only; the brand rules and Do not contact list in this file still govern anything they produce
- `.claude/chief-of-staff/` and `.claude/commands/` — Chief of Staff (mimurchison/claude-chief-of-staff, MIT): `/gm` morning briefing, `/triage` inbox, `/my-tasks`, `/enrich`; its `operating-system.md` gives way to this file on brand, signatures and Do not contact
- `.claude/skills/` also holds `blank-page` and `screens-to-video` (StewdioAI/stewdio-skills, commit `d266ef5`, MIT, license copied into each folder) — motion-graphics prompt writing and app launch films. `blank-page` is free (public are.na search); `screens-to-video` needs a Revyl account and Stewdio (free plan: 30 edits a week, "Made with Stewdio" mark on exports)
- `.claude/skills/` also holds architecture and 3D skills for Harrison Development (added 2026-12-05, all MIT, licence in each folder): `architectural-concept-design` (Mhrnqaruni/ai-agent-skill-architectural-concept-design, commit `93c3d79`; brief to checked floor plans, DXF/PDF set, 3D model and area schedule with a local Python engine) and `pascal-3d`, `furniture-fit`, `pascal-architect` (pascalorg/editor, commit `470a485`; `architect` renamed `pascal-architect`; Architect turns spend Pascal credits). The `harrison-development` skill says when to use each
- `.claude/skills/geolibre/` — GeoLibre (opengeos/GeoLibre, commit `9deb559`, MIT, licence in the folder): interactive web maps from GeoJSON, GeoTIFF, 3D Tiles and more, exported as one HTML page; free. Python package `pip install "geolibre[mcp]"`; the optional MCP is `claude mcp add geolibre -- geolibre-mcp --root ~/maps`. Brand-neutral; the brand rules in this file still govern anything it produces
- `.claude/skills/` also holds seven everyday-app skills (added 2026-12-29, all MIT, licence in each folder; map in `tools/build-not-buy/`): `image-manipulation-image-magick` (github/awesome-copilot, commit `ea86873`; bulk resize and watermark), `cowork-expense-audit` (OneWave-AI/claude-skills, commit `57e9c62`; bank CSV, forgotten subscriptions), `invoice-template` (claude-office-skills/skills, commit `9c4c7d5`; PDF invoices, late-payer drafts), `listen` (terminator1333/claude-listen, commit `0ff848a`; recording to notes, local) and `obsidian-markdown`, `obsidian-bases`, `obsidian-cli` (kepano/obsidian-skills, commit `43d0e1f`; notes and tasks). **This repo is public**: money files go in `finance-private/` and transcripts in `meetings/`, both ignored by git
- `.mcp.json` — project MCP servers: `pascal-hosted` (Pascal Editor's hosted MCP, free account, sign in with `/mcp`)
- `.claude/settings.json` — project settings; enables the Superpowers, Ponytail (DietrichGebert/ponytail, MIT; "lazy senior dev" minimal-code mode, needs `node`), and ECC (affaan-m/ECC v2.2.3, MIT; `ecc@ecc` — 71 agents, 311 skills, and its own lifecycle hooks), and CLI-Anything (HKUDS/CLI-Anything, Apache-2.0; `cli-anything@cli-anything` — `/cli-anything` builds an agent-ready CLI for any software), Mobbin (mobbin/skills, MIT; `mobbin@mobbin` — Mobbin MCP plus `redesign-screen`, `search`, `best-practices`, `plain-writing` skills; **the MCP needs a paid Mobbin Pro/Team/Enterprise plan**, so it stays signed out unless Charles chooses to pay), Stewdio (StewdioAI/plugin, MIT; `stewdio@stewdio` — Stewdio's motion-graphics MCP, sign in with `/mcp`), and Cinetic (Leonxlnx/cinetic, MIT; `cinetic@cinetic` — see `tools/cinetic/`) plugins and registers the Continuity session-orientation hooks
- `.claude/continuity/` — the Continuity kit that loads `ROLE.md`, `PROJECT.md`, `DECISIONS.md`, and `STATE.md` at every session start
- `.claude/memory/` — one fact per file, searched with `python3 .claude/continuity/recall.py <terms>`
- `docs/` — the AiRE Estate site (public; carries pricing, refund terms, privacy, and terms of service)
- `harrison-development/` — Harrison Development (HD), a third brand: development marketing and licensed sales, site live at harrisondev.org. **Publish only from `main`**: `harrison-development/deploy/deploy.sh` refuses a copy that differs from `origin/main` or has a non-yuv420p film, so merge to main first, and only on Charles's "publish" (`recall.py hd-live-branch`). Its own rules are in `.claude/memory/harrison-development.md`; the EpiVail brand rules do not apply to it, but it works with EpiVail through `epivail-desk` (Charles, 2026-12-18: he owns both and they help each other; each keeps its own look and signature)
- `dsm-code-skyline/` — Dx City, a 3D city of mental health ICD-10-CM codes. Two editions from one template: the private *DSM Skyline* (DSM-5-TR wording, never sold or posted; the APA grants no use of the DSM trademark) and the public *Diagnosis Skyline* in `dx-city/` (ICD-10-CM only, public domain, installable app). It lives under Harrison Development: the public edition is to be a page at harrisondev.org/dx-city/ (Charles, 2026-12-18), published only with the HD site. Not EpiVail or AiRE Estate; `BUSINESS.md` lists Charles's open decisions
- `tools/jarvis/` — Windows setup script and notes for installing Jarvis (third-party local voice assistant); source is not vendored
- `tools/open-generative-ai/` — free Windows setup notes for Open Generative AI (Anil Matcha's AI image/video studio with Cinema Studio); local models only, no paid MuAPI key; source is not vendored
- `tools/harvey/` — free Windows setup notes and a leads-only config for Harvey (ethanplusai/harvey, MIT; AI lead-finding agent that runs on the Claude plan); finds agents and brokerages in 23 Colorado ski towns via Serper's free tier, email and LinkedIn off; source is not vendored
- `tools/null-motion/` — free Windows setup notes for Null Motion (blixvip/NullMotion, MIT; finished motion-graphics ad over its HyperFrames drafts, MP4 export); local, zero dependencies, needs Node 22+; source is not vendored
- `tools/freefield/` — Windows setup notes for Freefield (neuregex/freefield, MIT; open-source Higgsfield on ComfyUI, 120 apps incl. Cinema Studio); free models only, run on Charles's own AMD Ryzen AI laptop (AMD support untested; Modal is paid and not used); source is not vendored
- `tools/cli-anything/` — setup notes for CLI-Anything's CLI-Hub (`pip install cli-anything-hub`; ready-made CLIs for GIMP, Blender, ComfyUI, LibreOffice and more) and its Claude Code plugin; skip hub CLIs that wrap paid services; source is not vendored
- `tools/claude-web-kit/` — free setup notes for anime.js, Bklit UI and Kokonut UI (all MIT; from Ben Kimball's "5 websites for Claude" reel); Manus is paid and closed, so skipped; source is not vendored
- `tools/browser-harness/` — free Windows setup notes for Browser Harness (browser-use/browser-harness, MIT; lets Claude Code drive Charles's own logged-in Chrome); telemetry and recordings off; paid Browser Use Cloud skipped; source is not vendored
- `tools/lucide/` — setup notes for Lucide (lucide-icons/lucide, ISC, free; 2,098 line icons for websites — inline SVG for the plain-HTML sites, `lucide-react` for React); no brand logos; its MCP server is waitlist-only; source is not vendored
- `tools/hd-architecture/` — Windows install script and notes for the HD architecture tools: Pascal Editor, the Revit MCP server and Revit add-in (mcp-servers-for-revit, MIT, v1.0.0; **Revit itself is Autodesk's paid software and is not installed**), and the concept-design engine's Python packages; Revit source is not vendored
- `tools/img2threejs/` — free Windows setup notes for img2threejs (img2threejs/img2threejs, Apache-2.0; Claude Code skill that rebuilds an object from one photo as a procedural Three.js model); installed on Charles's PC, source is not vendored
- `tools/vail-flyover/` — free Windows notes for a Google-Earth-style 3D flyover reel of the Vail Valley (Blender + BlenderGIS + QGIS, public-domain USGS terrain and USDA NAIP imagery) plus the EpiVail reel copy; Google Earth Studio is not used because Google bars its footage from business promotion
- `tools/claude-code-best-practice/` — reading library from shanraisshan/claude-code-best-practice (commit `cee187a`, MIT, licence in the folder): Claude Code guides, Boris Cherny's tips, reports and the RPI workflow, Markdown only; its settings (allow-all permissions), sound hooks, MCP servers and demo agents were left out. Its RPI workflow is live: `/rpi:research`, `/rpi:plan`, `/rpi:implement` in `.claude/commands/rpi/` (work goes in `rpi/<feature-slug>/`, starting from a `REQUEST.md`) and 8 general software agents in `.claude/agents/` (`code-reviewer`, `constitutional-validator`, `documentation-analyst-writer`, `product-manager`, `requirement-parser`, `senior-software-engineer`, `technical-cto-advisor`, `ux-designer`). They are for building software, not EpiVail work; the brand rules here still govern
- `tools/explainer-video/` — free Windows setup notes for Explainer Video (doorlessai/explainer-video, commit `54a75ec`, MIT): Claude Code skill plus local engine that renders explainer films in code from 132 styles inspired by Vox, Kurzgesagt, Fern and others; free Edge voice and synthesized sound; its paid OpenSpeaker and Renoise AI suggestions are overridden; source is not vendored
- `tools/cinetic/` — free setup notes for Cinetic (Leonxlnx/cinetic, commit `3f7836b`, MIT, v3.0.0), enabled as the `cinetic@cinetic` plugin in settings: `cinetic-studio` directs, animates, scores and checks new motion-graphics films in code, and `cinetic` is its Remotion kit; brand fonts and the EpiVail reel standard override its plain sans-serif taste; source is not vendored
- `tools/video-skills/` — the "Top 10 Claude skills for video" list (Juanbertorello.ia reel, added 2026-12-31): what is installed, what was left out and why, and `install-windows.ps1` for Charles's PC. Enabled as plugins in settings: HyperFrames (heygen-com/hyperframes, Apache-2.0; `hyperframes@hyperframes`), FFmpeg Skill (kajisho5/ffmpeg-skill, MIT; `ffmpeg-skill@ffmpeg-skill`) and Bang Motion (bangtutorial/bang-motion, MIT; `bang-motion@bang-motion`, written in Indonesian). `.claude/skills/cartoon-3d-short/` is Animated Shorts (mromidev/claude-animated-shorts, commit `e3b817b`, MIT) without its third-party reference frames. Herk Edit Kit (nateherkai/herk-edit-kit, MIT) is a workspace that lives on the PC, not vendored. **Anything2Explainer and Video Talkcraft are not installed**: their licence bars commercial use without the author's permission. Free routes only: no HeyGen credits, ElevenLabs or Kie.ai
- `tools/claude-code-status-line/` — free Windows setup notes for Shayan Rais's Claude Code status line (shanraisshan/claude-code-status-line, commit `227793a`; no licence posted, so the script is downloaded, not vendored): shows context used and the 5-hour and weekly plan limits; needs Git Bash and `jq`; set in Charles's own `~/.claude/settings.json`, not this repo's
- `is-this-for-you-script.md` — script for the Lead to Keys screening video

## Conventions

- Agents and skills use YAML frontmatter (`name`, `description`) followed by Markdown instructions.
- Work on a feature branch and merge through a pull request.
- Never overwrite `.claude/settings.json`; it holds the Superpowers, Ponytail, and ECC plugins and the Continuity hooks, so merge into it.

## EpiVail conventions

- Brand name is written **EpiVail**; the region is **Epique Realty Colorado Mountain Region**.
- **Never use "Epique Mountain Collective"** anywhere — not in messages, signatures, or materials — even if a brand skill suggests it.
- Sign off client and lead messages, and byline posts, with exactly:
  **Charles Harrison, Epique Area/Growth Leader** — never append a regional
  descriptor. This is the only EpiVail signature; it matches
  `recruitment-outreach.md` and `linkedin-content.md`.
- Voice is courteous and warm, with Southern manners.

## AiRE Estate conventions

- Sign AiRE Estate emails exactly: **AiRE Estate Academy**. It is not the EpiVail
  signature.
- The rest of its brand notes are in `.claude/ROLE.md`.

## Do not contact

Never email, text, call, or enroll these people in any sequence, even if Lofty
flags them as past due or needing attention:

- Jeff Karpel (karpel@karpel.com) — inactive, asked not to be contacted

Before sending any message to a lead, check this list and confirm the lead is
still active. When in doubt, draft and show Charles instead of sending.
