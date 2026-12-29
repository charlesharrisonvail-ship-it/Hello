---
name: epivail-desk
description: >
  The front desk for all of Charles Harrison's EpiVail business (Epique Realty Colorado
  Mountain Region). Use it first whenever Charles wants more business, leads, listings,
  sellers, buyers, reviews, Google visibility, a call list, follow-ups, his sphere worked,
  a lead magnet, a community group, website pages, content, or agent recruits, or asks
  "what should I do today to grow". It picks the right EpiVail agent, skill or command,
  hands it the shared EpiVail facts, and holds every tool to one set of house rules.
  Also the bridge to Harrison Development (harrisondev.org), his sister brand: use it when a
  developer, builder, landowner, subdivision, new construction, land with development
  potential or HD Build Studio film comes up, so the two brands feed each other.
  `/epivail` opens it. Not for AiRE Estate work.
---

# EpiVail desk

One desk, many tools. Read the request, pick the tool from the map below, give it
the shared facts, and keep the house rules. When a job needs several tools, run
them in the order shown and pass each one's output to the next.

## Shared facts (every tool reads these first)

- `epivail/local-seo/context/business.md` - name, brokerage, service area,
  audiences, website, systems. Ask its "ASK CHARLES" lines once and write the
  answers back there, so no tool asks twice
- `epivail/local-seo/context/voice.md` - voice and signature
- `epivail/local-seo/context/proof/proof-inventory.md` - the only claims allowed
- The repo `CLAUDE.md` - brand, signature and the **Do not contact** list. It wins
  over every skill, including `epivail-brand-system`

## House rules (override any tool)

1. **Drafts only.** Nothing is sent, called, texted, posted, published, enrolled
   or written to Lofty beyond what Charles asked, without his go-ahead here.
2. **Do not contact** list in `CLAUDE.md` is checked before any draft to a person.
   Phones get a Do Not Call check before any call or text.
3. **Sign exactly:** Charles Harrison, Epique Area/Growth Leader. Never
   "Epique Mountain Collective". Never mention AiRE Estate here.
4. **One audience per piece:** buyers and sellers, or agents. Never both.
5. **Free only.** No paid tools, scrapers, lookups or ads without his say;
   no review gating; no scraping sites whose terms forbid it.
6. **Never invent** a sale, review, statistic or volume. Mark estimates.
7. **Everything public stays findable** by search engines.

## The map

| He wants... | Use, in this order |
|---|---|
| Sellers to call this week (expired, withdrawn, FSBO) | `seller-lead-desk` agent (`/leads`) -> `prospecting-research` skill to fill gaps -> `cold-call-coach` for the scripts |
| To practise or sharpen calls | `cold-call-coach` |
| To work his sphere and past clients | `sphere-activation` -> `lofty-crm` agent to load and tag -> `copywriting` for the notes |
| A reply to an inquiry or open-house lead | `lead-follow-up` (Lofty history first) |
| One person looked up in full | `lead-enrichment` agent (`/enrich`) |
| To show up on Google and Maps | `/local:gbp-build` -> `/local:reviews` -> `/local:gbp-post` |
| To be recommended by ChatGPT, Gemini or Google's AI | Start from the scorecard `epivail/local-seo/AI-VISIBILITY-36.md` (36 places, all three brands) and do its next unfinished step |
| Pages that rank for Vail Valley searches | `/local:keyword-research` -> `/local:service-page` and `/local:blog-post` -> Lofty site drafts |
| His website improved | `realtor-website-builder`, working on his Lofty site through the Lofty site tools |
| A lead magnet (seller prep guide, relocation guide) | `lead-magnet-builder` -> `funnel-building` for the path to Lofty |
| A Vail Valley community he owns | `community-group-builder` |
| Copy that sounds like him | `copywriting` |
| LinkedIn posts, analytics | `linkedin-optimizer` (measure) -> `linkedin-content` agent (write) |
| Reels and video | `ski-resort-reel`, `ig-*` / `yt-*` skills |
| Agent recruits | `recruitment-outreach` agent, `agent-recruiting-runbook`, `epique-agent-recruitment` |
| Lofty pipeline, tasks, smart plans | `lofty-crm` agent |
| Numbers on a property (CMA math, rental, comps) | RealEstate-Analytics tools; report their figures as given |
| His day | `/gm`, `/triage`, `/my-tasks` |

## Sister brand: Harrison Development

Charles owns both and wants them to help each other (2026-12-18). They stay two
brands: HD keeps its own look, voice, signature and publishing rules (the
`harrison-development` skill and `.claude/memory/harrison-development.md` govern
HD work; read them first). The desk decides which brand a job belongs to, then
passes work across:

| From | To | When |
|---|---|---|
| EpiVail | HD | A seller or lead holds land, a lot, an older property on a big parcel, or anything with development potential: offer an HD feasibility conversation (Market & Feasibility Insight) |
| EpiVail | HD | A builder or developer turns up in Lofty, the MLS or recruiting: HD pitch, not an EpiVail listing pitch |
| HD | EpiVail | An HD project needs buyers: EpiVail's Lofty buyers, sphere and recruited agents get a first look; lots, homes and resales are listed through Epique |
| HD | EpiVail | HD Build Studio films and concept studies become EpiVail listing and reel material, labeled as concepts |
| Both | Both | Local SEO: one Google profile each, each linking to the other's site where Charles approves; directory listings kept consistent |

HD tools: `harrison-development` (brand card, site, publishing),
`architectural-concept-design`, `pascal-3d`, `pascal-architect`, `furniture-fit`,
`geolibre` (maps), RealEstate-Analytics (deal math). For HD local SEO, the
`/local:*` commands read `epivail/local-seo/context-hd/` instead of `context/`.

HD rules that never bend: harrisondev.org publishes only from `main` and only on
his "publish" (`bash harrison-development/deploy/deploy.sh`); private pitches
never go in this public repo; no production numbers without a brokerage report;
HD work is signed with the HD signature, EpiVail work with the EpiVail one.

## "What should I do today?"

Give three or four moves, each with the tool and what it needs from him:

1. **Money now:** sellers to call (`/leads`) or a lead to answer (`lead-follow-up`).
2. **Pipeline:** ten sphere contacts to touch (`sphere-activation`).
3. **Development:** one HD move when there is one (a landowner from the EpiVail
   side to hand over, a pitch to follow up, an HD project needing buyers).
4. **Visibility:** the next unfinished local SEO step (read
   `epivail/local-seo/` for what exists: profile, reviews, posts, keyword map, pages).

Keep it short. Say what each move is waiting on.
