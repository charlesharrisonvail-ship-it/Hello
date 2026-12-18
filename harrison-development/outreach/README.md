# Eagle County landowner list (Harrison Development / EpiVail)

Plan: `.claude/memory/eagle-landowner-campaign.md`. Email: `eagle-landowner-email.html`.
**Run this in a local Claude Code session on Charles's Windows PC** (Claude desktop app),
where Chrome is signed in to REcolorado. A cloud session can't reach his Chrome.
Never ask for his MLS or Lofty password. Owner data lives only in `data/`, which git ignores.

## Steps

1. **Browser Harness.** `browser-harness -c "print(page_info())"`. If missing, follow
   `tools/browser-harness/README.md` (uv install, `setx BH_TELEMETRY false`,
   `browser-harness recordings disable`, tick "Allow remote debugging" at
   `chrome://inspect/#remote-debugging`). All free.
2. **Export.** In his Chrome: REcolorado, then Tax/Public Records (Realist). County: Eagle, CO.
   Lot size: 5 acres or more. Export CSV with owner name(s), owner mailing address,
   site address, acres, parcel number, land use. Save as `data/realist-export.csv`
   (`mkdir data` first). If the export caps rows, split by acreage band (5-10, 10-35, 35+)
   and combine.
3. **Clean.** `python clean_landowners.py data/realist-export.csv`
   Drops government, exempt, utility and HOA owners, merges duplicates (one row per
   owner, every parcel listed), keeps 5+ acres, and removes Jeff Karpel and LMS
   Construction entirely. Prints the counts.
4. **Emails, free only.** For each owner: `mcp__Lofty_MCP__search_leads` (read only).
   For an LLC or company, its public website. Put hits in `data/emails.csv`
   (`owner,email,email_source`) and rerun step 3 with `--emails data/emails.csv`.
   No Apollo, Firecrawl agent, ZoomInfo or other paid credits without Charles's OK and
   a cost estimate first.
5. **Report** to Charles: parcels in the export, after cleaning, owners, owners with an email.
6. **Send nothing.** Any Gmail draft's subject starts `[TEMPLATE - DO NOT SEND]`.
   Recommend small batches through Lofty or by hand, not mass Gmail. Owners with no
   email are in `data/mail-list.csv`, ready for a postcard or letter to the mailing address.

The script's exclusion list is pattern-based: skim the dropped and kept owners once
before anything goes out (a family trust can look like a public one, and the reverse).
