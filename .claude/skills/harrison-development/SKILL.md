---
name: harrison-development
description: >
  Brand card for Harrison Development (HD), Charles Harrison's development
  marketing and licensed sales brand at harrisondev.org. Use this skill whenever
  Charles mentions Harrison Development, HD, harrisondev.org, the HD logo, a
  developer or landowner pitch, a project concept page, or asks for anything
  made in the HD look: site changes, pitch presentations, social graphics,
  banners, email signatures, video reels, or proposals. It holds the official
  logos, colors, type, voice, site and publishing steps, and the rules Charles
  has set. HD keeps its own brand rules, separate from EpiVail and AiRE Estate, but
  works hand in hand with EpiVail through the `epivail-desk` skill (Charles owns both).
---

# Harrison Development brand card

Harrison Development (HD) is Charles Harrison's third brand: **development
marketing plus licensed real estate sales** for developers, builders and
landowners. It is not construction, fundraising or project ownership.

Every dated decision behind this card is in
`.claude/memory/harrison-development.md`. Read it before a change that touches
positioning, photos of Charles, or anything public. Where this card and that file
disagree, the newer dated line in the memory file wins.

## Identity

- **Name:** Harrison Development. Monogram: HD.
- **Descriptor:** Development Advisory & Project Sales (Charles's wording, 2026-11-12). At his request the descriptor line on every logo file was re-lettered to match (`harrison-development/tools/relabel-logos.py`, Montserrat); the monogram, mountains, name and web address are his originals, untouched.
- **Site:** https://harrisondev.org (the only address to print or link).
- **Charles's credentials (exact, Charles 2026-11-21):** `Charles Harrison, MRP, RSPS` / `Area Leader - Epique Colorado` / `Owner, CEO Harrison Development`. He is the broker: never "licensed agent", and never write "brokerage services provided through Epique Realty" anywhere (site, email, materials). No LLC claim.
- **Positioning line:** Knows the market. Teaches the AI. Carries the sale.
- **Service area:** Colorado statewide, with a focus on the mountain markets.
- **Attribution:** none. Charles removed the Epique brokerage line on 2026-11-21.
- **Contact:** 970-904-0600, charlesharrison@epique.me (shown as an address
  only).
- **Signature for HD email:** Charles Harrison, MRP, RSPS / Area Leader - Epique Colorado / Owner, CEO Harrison Development / 970-904-0600 | charlesharrison@epique.me / harrisondev.org (plain text, never a redirect link). Never the EpiVail or AiRE Estate signature.

## Working with EpiVail (Charles, 2026-12-18)

Charles owns both and wants them to help each other. The `epivail-desk` skill
(`/epivail`) is the bridge and holds the hand-off map. In short: HD wins the
development, and EpiVail lists and sells the homes, lots and resales and brings
buyers and agents. EpiVail landowners and builders come to HD for feasibility and
launch. Each brand keeps its own look, voice and signature, and every rule on
this card still holds for HD work. HD local SEO facts are in
`epivail/local-seo/context-hd/`; the `/local:*` commands use them for HD.

## Official logos

Charles supplied these on 2026-11-12 as the official set. Use them as they are:
never redraw, recolor, restyle, stretch or regenerate the logo. If a size or
layout is missing, ask Charles for it rather than making one.

Files live in `harrison-development/assets/brand/official/`:

| File | Layout | Use it for |
|---|---|---|
| `hd-logo-stacked.webp` (1254 x 1254) | Monogram above the name | Square placements, covers, profile images |
| `hd-logo-horizontal.png` (1200 x 400) | Monogram left, name right | Site footer, document headers, wide placements |
| `hd-logo-horizontal-small.png` (600 x 200) | Same, small | Email signatures, small web uses |
| `hd-social-card.png` (1640 x 856) | Horizontal with harrisondev.org | Link previews and social share images |
| `hd-banner.png` (1512 x 256) | Wide strip with harrisondev.org | Page banners |
| `hd-logo-stacked.png` (1254 x 1254) | Same as the stacked logo, PNG | Where WebP is not accepted |
| `hd-share-card-1200x630.png` | Horizontal with harrisondev.org | The site's link-preview image (`assets/brand/og-image.png` is a copy) |
| `hd-banner-1584x396.png` | Wide banner with harrisondev.org | LinkedIn profile banner |
| `hd-banner-1500x500.png` | Wide banner with harrisondev.org | X and other 3:1 headers |
| `hd-square-1080.png` | Stacked logo with harrisondev.org | Square social posts |
| `hd-post-frame-1080x1350.png` | Logo on top, descriptor and web address at the bottom, empty middle | Portrait post frame: place the photo or message in the middle |
| `hd-poster-1000x1500.png` | Tall stacked logo with harrisondev.org | Posters, Pinterest-size pins |
| `hd-story-1080x1920.png` | Tall stacked logo with harrisondev.org | Stories and reel end cards |
| `hd-title-card-2560x1440.png`, `hd-title-card-1280x720.png` | Horizontal logo centered, 16:9 | Video title and end cards, YouTube banner, slides |
| `hd-monogram-800.png`, `hd-monogram-400.png` | HD monogram alone | Profile pictures, avatars, small marks |

Older working files in `harrison-development/assets/brand/` (transparent logo and
mark, favicon) are derived from the same approved logo and stay in use on the
site.

Logo rules:

- The logos are silver on black. Place them on black or near-black only. On the
  site's charcoal, use `mix-blend-mode: screen` so the black box disappears.
- Keep clear space around the logo at least the height of the "H".
- The logo still needs trademark clearance and a vector version. Do not claim it
  is registered.

## Look

- **All dark.** Charcoal `#14181C`, raised `#1A2026`, deep `#0E1114`, cool-white
  text `#EEF1F3`, soft text `#A9B1B7`.
- **Accent:** neon yellow `#DFFF1A` at full strength, with dark text on it.
- **Never** cream, off-white, brown or copper. Charles rejected all of them.
- **Type:** Space Grotesk for display, set light (hero 300, headings 400), with
  tight tracking. Inter for body. No serifs and no heavy weights; he called both
  "elementary".
- **Motion:** he wants full motion: video, scroll effects, hover effects. Every
  effect must stop for reduced motion and for the site's Pause motion button.
- **Everything on the homepage.** No tabs and no extra pages.

## Voice

Confident, specific, commercially useful. Courteous and warm. Describe services,
never outcomes: no promised demand, sales pace, price or return. No invented
results, clients, testimonials or production numbers.

## Charles's standing rules

- **Outbound links:** on 2026-11-16 Charles lifted the no-Epique-links rule for three footer link cards (his design: image, tag, title, line, arrow; middle card titled "International Agent Attraction") he wants as backlinks: his Epique Realty site (National), its agent-attraction page (International) and AiRE Estate. Keep those three, as normal followed links. Do not add other Epique or EpiVail links without his say; a site test allows only these.
- **Never say he is "the only one"** who does this.
- **Landscape architecture background** appears in About only. Never "architect",
  and no school, degree or year.
- **He teaches AI** (instructor), and he calls himself an AI real estate industry
  leader in About.
- **Photos and video of Charles:** use only what he supplies or picks. Never
  generate his likeness. In his event footage he is the man in the navy blazer,
  white shirt and sunglasses on his head; his wife is usually beside him.
- **Event footage is off the site.** He had the luxury-tour videos removed on 2026-11-12; do not add them back unless he asks.
- **In footage,** leave out close-ups of other guests, store signs, the Epique
  Estates sign and house numbers.
- **Do not raise** broker review or anyone "above" him. He is the only boss.
- **Spending:** he pays for no more domains or AI tools. Ask before any spend.
- **Sending and publishing:** drafts are yours; sending is his. No outreach goes
  out without his say, and the do-not-contact list in `CLAUDE.md` applies.

## The site

- Source: `harrison-development/` (static HTML, CSS and JS; settings in
  `js/config.js`).
- Test: `python3 -m http.server 8765 --directory harrison-development`, then
  `node harrison-development/tests/check.mjs`. All checks must pass.
- Publish: `bash harrison-development/deploy/deploy.sh` (Cloudflare Workers + KV), **only from a checkout that
  matches `origin/main`**. First `git fetch origin main && git merge origin/main`; get the change into main through a
  pull request; then deploy. Never deploy from a branch based on an older main: on 2026-12-10 and again on
  2026-12-11 an old branch's deploy put the retired slider page back over Charles's approved page. If your
  `deploy.sh` has no "REFUSED" safety lock, your copy is out of date: merge main before anything else.
  Then load https://harrisondev.org in a browser and confirm the change.
- The Markets map is Google's 3D map. Its key only works on harrisondev.org, so
  it cannot be tested locally; the page falls back to a self-hosted 3D map.
- The site is hidden from search engines until Charles says to list it.
- Work on a branch and merge through a pull request when he asks.

## Architecture, 3D and concept design tools

Added at Charles's request on 2026-12-05. Setup, costs and source commits are in
`tools/hd-architecture/README.md`. Use them for developer and landowner pitches,
project concept pages and site visuals.

| Need | Use |
|---|---|
| Turn a brief or room list into floor plans, elevations, a section (DXF/PDF), a furnished 3D model in one HTML file and an area schedule | `architectural-concept-design` skill (free, local Python engine) |
| An editable 3D building or room model with a shareable editor link, or a renovation "what if" | `pascal-3d` skill with the `pascal-hosted` MCP (free account) |
| Will this sofa, bed or table fit the room | `furniture-fit` skill |
| Pascal's AI designer generating a whole building from a brief | `pascal-architect` skill. **Spends Pascal credits: ask Charles first** |
| Read or edit a real Revit project (levels, rooms, walls, takeoffs) | Revit MCP (`mcp-server-for-revit`). Needs Autodesk Revit, which is paid; ask before any spend |
| Free BIM: an IFC model, Bonsai in Blender, 4D/5D schedules, takeoffs, clash checks, a web BIM viewer | IfcOpenShell/Bonsai, That Open Engine (`tools/hd-aec/`) |
| Claude modeling in Blender or FreeCAD (estate homes, terrain, parametric drawings) | `blender` and `freecad` MCPs (`tools/hd-aec/`). Never press MCP for Blender's Premium AI buttons: they spend money |
| Site analysis: parcels, slope, contours, sun path, solar angles, real terrain | `qgis` MCP, Ladybug, BlenderGIS (`tools/hd-aec/`) |
| Urban design: street networks, walkability, lot coverage, density, street sections | OSMnx, momepy, Streetmix (`tools/hd-aec/`) |
| Build schedules and site or bubble diagrams | Frappe Gantt, draw.io Desktop, Excalidraw (`tools/hd-aec/`) |

HD rules for anything these tools make:

- **Concept aids only.** Label drawings, models and schedules as concept studies.
  They are not surveys, engineering, construction documents or permit sets, and
  never say otherwise.
- **Never call Charles an architect**, and don't call the output "architectural
  services". He does development advisory and project sales; landscape architecture
  stays in About only. "Concept plan" and "massing study" are fine.
- Named-project work (a real parcel, developer or client) follows **Private pitch
  work** below: build outside this public repo, never commit it, and never put it in
  a hosted Pascal project shared publicly without his say.
- On the site, embed a Pascal scene or the concept model only with his approval,
  in the HD dark look, with motion that stops for reduced motion and Pause motion.
- Never invent site facts (boundaries, north, setbacks, zoning limits). Ask, or
  mark them as placeholders.

## Private pitch work

Pitch packages and prototypes for named projects (for example Edwards River Park
and West Riverview Townhomes) are private. **This repository is public: never
commit them.** Build them as single self-contained HTML files outside the repo
and hand them to Charles. Each must carry the "independent concept, not
endorsed" notice, and no buyer forms, prices, dates or invented buildings.
