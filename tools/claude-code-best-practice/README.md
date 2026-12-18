# Claude Code Best Practice (reference library)

Source: shanraisshan/claude-code-best-practice, commit `cee187a` (2026-12-16),
MIT, licence in `LICENSE`. Free. From Adrees AI Automation's reel.

**Reading only. Nothing here is active.** It is Markdown copied for reference;
Claude Code does not load anything in this folder.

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
  cross-model workflow. Its `/rpi:*` commands and 8 agents sit under
  `rpi/.claude/` here and are **not** installed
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

To turn on the RPI workflow later, copy
`development-workflows/rpi/.claude/commands/rpi/` into `.claude/commands/rpi/`
and its agents into `.claude/agents/`.
