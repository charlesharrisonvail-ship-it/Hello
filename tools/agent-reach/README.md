# Agent Reach

Panniantong/Agent-Reach (MIT, v1.6.1, commit `8d9ecc1`). One command-line tool,
`agent-reach`, that lets Claude Code search and read places its own web tools
can't reach well: YouTube (search, transcripts), Reddit, GitHub, X/Twitter,
LinkedIn jobs, Facebook, Instagram, plus plain web pages. **Free; no API fees.**
Source is not vendored here.

It is **read-only**: it searches and reads, and never posts, comments, likes
or messages. It never logs in for you and never asks for a password.

## Install on Windows (free)

In PowerShell:

```powershell
# 1. uv (small installer, no admin password)
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
# open a new PowerShell window, then:
uv tool install https://github.com/Panniantong/Agent-Reach/releases/latest/download/agent-reach.zip
agent-reach setup
```

`agent-reach` not found? Run `uv tool update-shell` and open a new window.
`setup` turns on the default channels and installs the `agent-reach` skill
for Claude Code. Everything it keeps lives in `~/.agent-reach/`.

**Never** `pip install agent-reach`: the PyPI package of that name is someone
else's project. Only the GitHub URL above.

## Use

Just ask Claude ("search YouTube for Vail luxury home tours", "read this
Reddit thread"). Under the hood:

```
agent-reach channels                 # what each channel can do
agent-reach youtube search "Vail Colorado real estate"
agent-reach read <any URL>           # picks the channel from the link
agent-reach add reddit | remove v2ex # turn channels on or off
agent-reach update                   # upgrade program, tools and skill
```

## Works without logging in

YouTube (search, transcripts), GitHub, Reddit, web pages, public LinkedIn
jobs, and search-snippet level X/Facebook/Instagram. Bilibili, V2EX,
Xiaohongshu, Xueqiu, BOSS and Xiaoyuzhou are Chinese platforms; ignore or
`remove` them.

## Logins and cautions

- For X, Facebook and Instagram (marked *experimental*) and LinkedIn in-site
  search it copies **that one site's login** from your Chrome into its own
  private browser. Your Chrome is untouched and the password store is not read.
- Platforms may limit accounts that are read automatically. **Use a secondary
  account**, not your EpiVail or AiRE Estate business accounts.
- Speech-to-text for videos without captions needs a Groq or OpenAI key. Skip
  it: plain YouTube transcripts need no key. If ever wanted, Groq has a free
  tier; enter the key yourself with `agent-reach configure groq-key`, never in chat.
- The sponsor links in its README (Bright Data, RapidProxy, BrowserAct) are
  paid services. Not used.

## Tested 2026-12-11 (cloud session, Linux)

Installed from the clone with `uv tool install`, then `agent-reach setup`:
5/5 default channels ready. Web read and YouTube search returned results.
The GitHub channel failed there only because that cloud session's `gh` is
limited to the Hello repo; on the PC it uses your own `gh` login.
