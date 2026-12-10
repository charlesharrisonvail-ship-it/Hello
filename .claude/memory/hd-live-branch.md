---
name: hd-live-branch
description: harrisondev.org publishes only from main; deploy.sh refuses any copy that differs from origin/main or has a non-yuv420p film
---
harrisondev.org is published by `harrison-development/deploy/deploy.sh`; there is no CI deploy.
Since 2026-12-10 (Charles: "make sure this doesn't happen again") the script REFUSES unless
`harrison-development/` matches `origin/main` exactly with no local edits, and every `assets/**/*.mp4` is yuv420p.
Order for any HD change: commit on the working branch -> pull request -> merge to main (only with Charles's say)
-> deploy (only with his "publish"). Never edit the lock out of deploy.sh to get a publish through.
Why: on 2026-12-10 another session deployed an older copy (l2l slider hero, PR #94 compact homepage) over the
approved page; and a yuv444p cover.mp4 showed only its poster in real browsers. PR #95 brought the live page into main.
