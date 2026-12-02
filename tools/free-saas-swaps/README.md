# Free SaaS swaps — the nine repos from Anthony Britton's reel

Setup notes for the nine open-source tools in Anthony Britton's reel ("Paying
$3,000 or more a year for software…", 2026-12). Each one stands in for a paid
app. This directory holds **notes only**; the source is not vendored. Checked
against each repo's README on 2026-12-02.

Charles does not pay for AI tools or subscriptions (`recall.py paid`), so each
entry says plainly what is free and what is not. Five of the nine are $0
desktop apps for his Windows laptop, and one of those (Open Higgsfield) is
already installed. Three are servers that cost nothing to download but need a
computer that stays on and can be reached from the internet before a client
could use them. One needs a paid data key.

## At a glance

| # | Tool | Replaces | Repo | Licence | Runs on | Truly $0 for Charles? | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | **Open Higgsfield** | Higgsfield | [Anil-matcha/Open-Higgsfield-AI](https://github.com/Anil-matcha/Open-Higgsfield-AI) (now Open-Generative-AI) | MIT | Windows app | Yes, in ⚡ Local mode | **Already installed** (v2.0.0). **Use it first.** See `tools/open-generative-ai/` |
| 2 | **VoiceStudio** | ElevenLabs | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | AGPL-3.0 | Windows app | Yes (Pro and Cloud are optional) | **Install** |
| 3 | **OpenSEO** | Semrush / Ahrefs | [every-app/open-seo](https://github.com/every-app/open-seo) | open source | Docker or Cloudflare | **No.** Needs a paid DataForSEO API key, pay per request | **Skip** unless he chooses to pay |
| 4 | **AppFlowy** | Notion | [AppFlowy-IO/AppFlowy](https://github.com/AppFlowy-IO/AppFlowy) | AGPL-3.0 | Windows app | Yes for local use | **Install** |
| 5 | **OpenWhispr** | Wispr Flow | [OpenWhispr/openwhispr](https://github.com/OpenWhispr/openwhispr) | MIT | Windows app | Yes, with local models | **Install** |
| 6 | **OpenProject** | Asana | [opf/openproject](https://github.com/opf/openproject) | GPL-3.0 | Server (Docker) | Community edition is free | Optional; heavy for a laptop |
| 7 | **Cal.diy** | Calendly | [calcom/cal.diy](https://github.com/calcom/cal.diy) | MIT | Server (Node + Postgres) | Free code, but needs hosting to take bookings | **Hold**: the README says personal, non-production use only |
| 8 | **Chatwoot** | Intercom | [chatwoot/chatwoot](https://github.com/chatwoot/chatwoot) | MIT | Server (Docker) | Free code, but needs hosting for a website chat | Hold until there is a server |
| 9 | **Cap** | Loom | [CapSoftware/Cap](https://github.com/CapSoftware/Cap) | AGPL-3.0 (parts MIT) | Windows app | Yes for local recording and export | **Install** |

## Install now: the four desktop apps (Windows)

Each is a normal Windows installer from the project's own GitHub Releases page.
Windows SmartScreen may warn about an unsigned installer: click **More info →
Run anyway** only for a file you downloaded from the link below. Never type a
card number into any of them.

### VoiceStudio — voice cloning, dubbing, dictation (ElevenLabs swap)

1. Download the newest **Windows x64** installer from
   [Releases](https://github.com/debpalash/VoiceStudio/releases/latest) and run
   it. (The README also offers a one-line PowerShell install,
   `irm … | iex`; use the installer instead so you can see what you run.)
2. Open **Model Manager** and download the default local model. It runs on
   the CPU; AMD GPU support (ROCm) covers only RX 6000 desktop cards, so his
   Ryzen AI laptop will use the CPU or Vulkan. Expect it to be slow.
3. **Skip** "Pro" (a paid closed-source build) and "VoiceStudio Cloud".
4. **Licence catch:** the default OmniVoice model weights are **non-commercial
   (CC-BY-NC)**. Fine for practice and drafts; before using a voice in a paid
   listing video, ad or course, pick a model in Model Manager whose licence
   allows commercial use.
5. Clone only voices you have permission for, starting with his own.

### AppFlowy — notes, docs, boards (Notion swap)

1. Download the Windows installer from
   [Releases](https://github.com/AppFlowy-IO/AppFlowy/releases) and run it.
2. Choose local use at sign-in to keep everything on the laptop with no
   account. Sync across devices and AppFlowy's hosted AI are cloud features;
   skip any paid plan.

### OpenWhispr — talk instead of type (Wispr Flow swap)

1. Download the Windows **`.exe`** from
   [Releases](https://github.com/OpenWhispr/openwhispr/releases/latest) and run it.
2. In settings pick a **local** speech model (Whisper or Parakeet). Everything
   on the device is free, with no account and no word limit.
3. Skip the cloud sign-in: the free cloud tier is capped at 2,000 words a week,
   and above that is a paid plan.
4. Set a hotkey, press it, speak, and the words appear at the cursor: Lofty
   notes, emails, LinkedIn drafts.

### Cap — screen recordings (Loom swap)

1. Download Cap for Windows from [cap.so/download](https://cap.so/download)
   (the link the README gives).
2. Record in **Studio Mode** and **export the file**, or keep it local. That
   is free.
3. Instant share links go through **Cap Cloud**, which is paid above its free
   limits. To share for free, export the MP4 and send it the usual way.

## Servers: free to download, not free to run usefully

**OpenProject, Cal.diy and Chatwoot** are web servers. They run in Docker on a
laptop, but a booking page or website chat only works for clients if the server
is always on and reachable from the internet. That means a paid host (VPS) or
leaving the laptop running with a tunnel. **Ask Charles before setting up any
of the three**; none is needed today.

- **OpenProject** (Asana swap): the self-hosted Community edition is free.
  Docker install: [openproject.org/docs/installation-and-operations/installation/docker](https://www.openproject.org/docs/installation-and-operations/installation/docker/).
  Lofty tasks already cover his follow-ups, so this adds a second to-do list.
- **Cal.diy** (Calendly swap): the community, MIT edition of Cal.com, built
  from source (Node 18+, PostgreSQL, 16 GB of memory for the build). Its own
  README says "use at your own risk… personal, non-production use". Not
  for booking real clients yet.
- **Chatwoot** (Intercom swap): Docker install. Useful only once a website
  points visitors at it.

## Skip: OpenSEO

OpenSEO's code is free, but its SEO data comes from **DataForSEO, a paid API
billed per request**. Its hosted version is $10 a month plus a 28% mark-up on
those requests. Because Charles pays for no AI or data subscriptions, this one
is **skipped** unless he decides otherwise. For free SEO checks, the repo
already has the `searchfit-seo` skills.

## Open Higgsfield comes first

Open Higgsfield (Open Generative AI) is the free route for every image and
video. The standing rule is in `.claude/memory/open-higgsfield-first.md`.
