---
name: hd-live-branch
description: harrisondev.org is deployed from branch ccr-f6f6ad2a-rxcjre; never deploy HD from main or hd-compact-sections (older copy)
---
harrisondev.org is published by `harrison-development/deploy/deploy.sh` from whatever checkout runs it; there is no CI deploy.
The current approved page (film on top, "From site to sell-out" headline, floor plans) lives on branch
`ccr-f6f6ad2a-rxcjre`. `main` (PR #94, hd-compact-sections) holds an OLDER page with the l2l slider hero.
On 2026-12-10 a deploy from that older copy overwrote the live site; it was restored from ccr-f6f6ad2a-rxcjre.
Before deploying HD: check `index.html` has `sell&#8209;out` and no `id="l2l"`. Do not merge origin/main into the
HD branch without resolving harrison-development/ in favour of the HD branch.
