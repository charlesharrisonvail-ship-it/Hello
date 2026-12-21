# Gear — setup notes

Setup notes for [Gear](https://github.com/rsi-gear/gear) (rsi-gear/gear, MIT).
Gear is a research framework that tunes an AI agent's instructions, tools and
workflows against a set of test tasks. You give it tasks with a clear pass/fail
check. It runs an agent on them, has a second "Meta" agent study the failures,
proposes changes, re-runs, and keeps whichever version scores best.

This directory holds **notes only**; the source is not vendored. Written against
Gear `0.2.5`, upstream commit `8759626` (2026-12-15).

**Status:** cloned, built and installed in a cloud session on 2026-12-21. The
`gear` CLI and the Python SDK (`gear 0.2.5`) both load. The offline checks pass:
`gear setup`, `gear init demo-bench`, `gear benchmark check`, and
`gear algorithm test gepa`. Nothing was run against a real model. Not installed
on Charles's PC.

## Read this first: what is free and what is not

**Charles does not pay for AI tools.** Gear is the first tool in `tools/` that
cannot do its real job for free.

| Part | Free? | Notes |
|---|---|---|
| Gear itself, and Hitch (its task runner) | Yes | MIT licence |
| Offline checks, demo project, algorithm tests | Yes | These make no model calls |
| **The Target agent**, which runs the tasks | **No** | Needs a model API key (OpenAI, DeepSeek or similar), billed per use. Claude Code's plan does not cover it. |
| **The Meta agent**, which proposes the fixes | **No** | Runs through Codex, so it needs an OpenAI/Codex key or login |
| Infistar, the sponsor on its page | Skip | Paid API reseller with a referral link |

Gear's own write-up puts a cheap model at about **$0.06 a task** and a top model
at about **$1.19 a task**. One optimization round runs every test task at least
once, often several times. So a 50-task run costs real money each round.

If any step asks for a key or a card, stop there.

## Does it fit the business?

**Not well, today.** Gear is for builders who already have a benchmark of
dozens of scored tasks, such as "did the agent file the right CRM update?". None
of the EpiVail, AiRE Estate or Harrison Development agents in this repo has
one. Building one is a project in itself. The agents here draft for Charles to
review. A human read is a better check for them than an automated score.

It could be worth another look if one of Charles's agents ever runs unattended
at volume. Lead triage in Lofty is an example.

## Install

**Gear runs on Linux and macOS only.** On Windows it needs **WSL2** (Ubuntu)
plus **Docker Desktop**, with the WSL integration turned on. Everything below
runs inside the Ubuntu terminal, not PowerShell.

You need Node 22.19+ (or 24+), Python 3.10+, Git, and Docker. On Linux, the
sandbox also needs `bubblewrap`, `socat` and `ripgrep`:

```bash
sudo apt-get install -y bubblewrap socat ripgrep python3-venv
```

Build from source. These are the same steps that worked in the cloud session:

```bash
git clone https://github.com/rsi-gear/gear.git
cd gear
npm ci
npm pack
npm install --global ./rsi-gear-0.2.5.tgz
python3 -m venv .venv
. .venv/bin/activate
python -m pip install ./python
gear setup --python python3
gear doctor
```

(The prebuilt route is `npm install --global rsi-gear@latest agent-hitch@latest`.)

Try the free demo, which makes no model calls:

```bash
gear init demo-bench --target dsh
cd demo-bench
gear benchmark check
gear algorithm test gepa
```

`gear doctor` will still list three failures: the sandbox (`isolation`), and
the missing Target and Meta profiles. The profiles need the paid keys above, so
stop at this point unless Charles decides to pay.

## The Refine Skill

Gear ships a Claude Code skill, `skills/refine/`, that drives the `gear` CLI
in plain English ("check the benchmark, run one round, explain the report").
It is **not** copied into this repo's `.claude/skills/`. It does nothing without
Gear installed and the paid profiles set up. To add it later, copy the whole
`skills/refine/` folder from the clone.

## Links

- Quick start: `docs/guide/en/quickstart.md` in the clone
- User guide: https://rsigear.xyz/docs/gear
- Hitch (task runner): https://github.com/rsi-gear/agent-hitch
