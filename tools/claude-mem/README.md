# claude-mem — free local setup

Setup notes for [claude-mem](https://github.com/thedotmack/claude-mem) by Alex
Newman (thedotmack), Apache-2.0. It is a Claude Code plugin that records what
each session does, compresses it into short "observations", and hands the next
session in the same project a small index of them, so work picks up where it
stopped. It adds a `mem-search` skill and an MCP server (`mcp-search`) for
searching that history.

Targets **Windows** (Charles's own PC). This directory holds **notes only**: the
source is not vendored here. Written against upstream commit `89ac1b0`
(2026-12-20), plugin and npm package **v17.17.0**.

## Why it is not switched on in this repo's `.claude/settings.json`

Unlike Superpowers or ECC, claude-mem's hooks call a `claude-mem` program that
its installer puts on the computer's PATH, and it keeps its memory in
`~/.claude-mem` on that computer. Cloud sessions start from a fresh container,
so there it would have no launcher (every tool call's hook would fail) and would
forget everything when the container goes. It belongs on Charles's PC, installed
once for his user, where it works in every project.

## What is free and what is not

**Charles does not pay for this.**

| Part | Free? | Notes |
|---|---|---|
| Plugin, worker, local memory in `~/.claude-mem` | Yes | Runs on his own machine |
| Observer (compresses sessions) with `--provider claude` | Yes, no API key | Uses his Claude plan, so it **shares his plan's usage limits**; pick Haiku when asked for the model to spend the least |
| Cloud Sync / CMEM Pro (cmem.ai) | **Paid, $12/month after a 30-day trial** | Skip it. Do not start the trial |
| TeamBrain shared workspace | Hosted at cmem.ai | Skip it |
| `cmem-pro` plugin in the same marketplace | Hosted product | Do not install it; install only `claude-mem` |
| Anonymous usage analytics | On by default | Turn off (step 4) |

## Install (Windows)

1. Install **Node.js 22.12 or newer** (LTS) from <https://nodejs.org>. In
   PowerShell, `node --version` should print `v22.12…` or higher. (Bun is
   installed for it automatically if missing.)
2. In PowerShell, install with the Claude-plan provider and no account sign-in:

   ```powershell
   $env:CLAUDE_MEM_ONLINE_OPTIN = "false"
   npx claude-mem@17.17.0 install --provider claude
   ```

   If it asks which agents to set up, choose **Claude Code** only. If it asks
   for an email, press **Enter** to skip. If it offers Cloud Sync or a trial,
   decline. For the model, choose **Haiku**.
3. **Close and reopen** PowerShell and Claude Code, so the new Path
   (`%LOCALAPPDATA%\claude-mem\bin`) is picked up.
4. Turn off analytics:

   ```powershell
   npx claude-mem telemetry disable
   ```

5. Check it: `npx claude-mem doctor` should report Bun, the hook launcher and the
   worker as fine. The local viewer is at <http://localhost:37777>.

Memory appears from the **second** session in a project. `/learn-codebase`
front-loads a whole repo (about five minutes; optional, and it spends plan usage).

Alternative inside Claude Code: `/plugin marketplace add thedotmack/claude-mem`,
then `/plugin install claude-mem` — but still run step 2 so the `claude-mem`
launcher is on the Path; the hooks need it.

## Keeping secrets out

Anything wrapped in `<private> … </private>` in a prompt is stripped before it
is stored. Screenshots from tools are kept locally under
`~/.claude-mem/media-v1/` by default; switch off "Keep images" in its Settings
if that is unwanted. Never paste the Lofty password or an API key into a session
in any case.

## Overlap with what is already here

- This repo's own memory (`.claude/memory/`, `recall.py`) and Claude Code's
  hosted memory stay as they are; claude-mem is a third, local record. Where they
  disagree, `CLAUDE.md` and `DECISIONS.md` still win.
- The **cowork-mem** plugin already in his setup offers skills with the same
  names (`mem-search`, `make-plan`, `do`, `smart-explore`, `knowledge-agent`,
  `timeline-report`). With both on, call claude-mem's as `claude-mem:<skill>`.

## Update and remove

- Update: `npx claude-mem update`
- Diagnose: `npx claude-mem doctor`
- Remove: `/plugin uninstall claude-mem` in Claude Code, then delete
  `%LOCALAPPDATA%\claude-mem` and, to drop the stored memory too,
  `%USERPROFILE%\.claude-mem`.

## Verified

Cloned in a cloud session on 2026-12-21: licence Apache-2.0, marketplace
`thedotmack` lists `claude-mem` 17.17.0 (plugin in `plugin/`) and the separate
hosted `cmem-pro`; npm `claude-mem` 17.17.0, Apache-2.0. Not run on Windows from
here; fix these notes with whatever Charles hits.

## Brand note

claude-mem is brand-neutral. Anything it helps produce for EpiVail, AiRE Estate
or Harrison Development still follows `CLAUDE.md`.
