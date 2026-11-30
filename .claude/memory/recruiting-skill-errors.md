---
name: recruiting-skill-errors
description: Lines in the epique-agent-recruitment skill that must NOT go into recruiting messages (banned phrase, retired signature, wrong stock ticker)
---

The synced `epique-agent-recruitment` skill (not in this repo, cannot be edited
here) still says three things that must never reach a recruit (found 2026-11-30):

- "Epique Mountain Collective": banned by `CLAUDE.md`.
- Sign-off "Charles Harrison | EpiVail": retired. Use `Charles Harrison, Epique Area/Growth Leader`.
- "Stock options (NASDAQ: REAX)": REAX is The Real Brokerage's ticker, as far as
  we know, not Epique's. Leave it out unless Charles confirms otherwise.

Income claims (100% commission after cap, free healthcare) are unverified: keep
them out of first messages; Charles confirms current numbers before they are used.
Charles was told on 2026-11-30; he can fix the skill in claude.ai settings.
