# Claude Code Best Practice (reference library)

Source: shanraisshan/claude-code-best-practice, commit `cee187a` (2026-12-16),
MIT, licence in `LICENSE`. Free. From Adrees AI Automation's reel.

Markdown copied for reference; Claude Code does not load this folder. Only the
RPI workflow was copied into the live config (see below).

## What is here

- `best-practice/` - how subagents, commands, skills, memory, MCP, settings and
  start-up flags work, with tips
- `tips/` - Boris Cherny's and Thariq's published Claude Code tips, by date
- `implementation/` - worked examples: skills, subagents, commands, agent teams,
  scheduled tasks, goals
- `reports/` - write-ups (agent vs command vs skill, global vs project settings,
  usage limits, agent memory and more)
- `videos/` - notes from talks (Boris on Lenny's podcast, Y Combinator, Karpathy)
- `development-workflows/` - the RPI (research, plan, implement) workflow and a
  cross-model workflow. Its `/rpi:*` commands and 8 agents are
  installed in `.claude/commands/rpi/` and `.claude/agents/` (2026-12-18)
- `tutorial/` - day-0 install steps for Windows, Mac and Linux
- `agent-teams/` - agent-teams notes

## What was left out, and why

- **Its `.claude/settings.json`** - allows every Bash command and file edit
  without asking, and swaps in the author's spinner text and status line.
  `CLAUDE.md` also says never overwrite ours
- **Its hooks** - play a sound on every event; no use in a cloud session
- **Its `.mcp.json`** (Playwright, Context7, DeepWiki) - we already have
  Playwright and Firecrawl; add one later only if needed
- **Demo agents and skills** (weather fetcher, time, presentation builder) -
  teaching examples, not tools
- **Images, videos, slide decks, changelog** - about 60MB; the text carries the advice

## Boris Cherny's own repos (checked 2026-12-18)

Boris created Claude Code; this repo quotes him but was written by Shayan Rais.
His 160 public repos (github.com/bcherny) are older TypeScript libraries
(json-schema-to-typescript, undux, flow-to-typescript) and small tests. None
is a Claude Code tool, so none was cloned. His Claude Code work is published by
Anthropic (anthropics/claude-code), and his tips are already in `tips/` here.
