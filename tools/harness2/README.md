# Harness²: setup notes (Windows, through WSL)

[google-research/harness2](https://github.com/google-research/harness2) (Apache-2.0,
v0.1.0 at commit `6868817`), the "Google Harness 2" from the reels. It's a research
framework that tries several setups around an AI agent (prompts, memory, tools,
skills), keeps what worked, and saves the lessons for the next task. Google says it
is not an officially supported product. Source is not vendored.

Tested 2026-12-28 in a cloud session: it installed, the demo finished 2 of 2 tasks,
and all 70 of its tests passed. The Windows steps below have not been run.

## Free vs paid

- **Free:** the code and `harness2-demo`, a small scripted demo. It uses no AI
  model, so it shows how the loop works but does no real work.
- **Paid:** real runs call AI models and are billed. The documented setup is a
  Google Cloud Vertex AI project. Charles pays for no AI tools, so stop at the demo
  unless he decides otherwise.

## What the reels leave out

- **It does not plug into Claude Code.** It isn't a skill, plugin or MCP server. It
  runs agents through OpenCode or Codex. The code has a `claude_cli` route for the
  editing step, but no documented setting or command option turns it on.
- **It only runs three built-in benchmarks:** JobBench, LAB (legal) and
  WorkBuddy-Bench. Using it on EpiVail or Harrison Development work would mean
  writing a custom adapter.

## Install

It needs Linux, so on Windows use WSL.

1. In PowerShell as administrator: `wsl --install`, then restart and open Ubuntu.
2. In Ubuntu:

   ```bash
   sudo apt-get update && sudo apt-get install -y git curl
   curl -LsSf https://astral.sh/uv/install.sh | sh
   source ~/.local/bin/env
   git clone https://github.com/google-research/harness2
   cd harness2
   git checkout 6868817518876de8fd170c6a8354daca273b6191
   uv venv --python 3.12 .venv
   source .venv/bin/activate
   uv pip install -e '.[render]'
   harness2-demo --output runs/demo --k 2
   ```

   It worked if the last line says `2 tasks completed; 0 failed`.

## Cautions

- Real runs give the agent open internet access, and the Codex route turns its
  sandbox off. Never run them beside client files or logged-in accounts.
- Model keys go in its own `.env`, never in this repo or in chat.
