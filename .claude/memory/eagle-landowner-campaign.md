---
name: eagle-landowner-campaign
description: Pending HD/EpiVail email campaign to Eagle County landowners (5+ acres); owner list to come from REcolorado via Browser Harness in a local session, later
---
Asked 2026-12-18. Charles wants Eagle County landowners of 5+ acres emailed about Harrison Development services
(intro film + Cargo Ridge film, link harrisondev.org, remind we are Realtors too with Epique Realty). Free sources only.
Why stalled: the state parcel layer hides Eagle owner names; Eagle County GIS is blocked from the cloud; his
REcolorado (Realist tax search) needs his own logged-in browser.
His choice: option 2, later - he will start a local Claude Code session in the Claude desktop app on his PC so
Browser Harness (tools/browser-harness/) can run the REcolorado search (Eagle, 5+ acres) and export in his Chrome.
Then: drop government/exempt/duplicate owners, Jeff Karpel, LMS Construction; find emails from free sources only
(Lofty, public company/LLC sites); prepare sends for his approval - never send. Template draft still needs his
mailing address; any template draft subject starts "[TEMPLATE - DO NOT SEND]". Suggest small batches, not mass Gmail.
Update 2026-12-18: mailing address for the footer is PO Box 6275, Avon, CO 81620 (Harrison Development). The template
is saved at harrison-development/outreach/eagle-landowner-email.html (send with his Gmail signature). He verified
harrisondev.org in OpenAI the same day.
Update 2026-12-18 (cloud session): the run was attempted from the cloud and is blocked there - his PC's folders
aren't offered to cloud sessions. Ready for the local run: harrison-development/outreach/README.md (steps) and
clean_landowners.py (drops public/exempt/HOA owners, merges duplicates, removes Karpel and LMS Construction, prints
counts, writes eagle-landowners.csv and a no-email mail-list.csv into the git-ignored data/ folder).
