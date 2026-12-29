# Nine things to build instead of buy

From the "9 Things to Build with Claude instead of Buying Them" graphic by Adrees AI Agents
(2026-12-29). The graphic names no repos; these picks are ours. All are free.

| # | Instead of | Use | Added now? |
|---|---|---|---|
| 1 | CapCut Pro | `eyes`, `yt-edit`, the Remotion plugin; reels follow the EpiVail standard | Already here |
| 2 | Photoshop | `image-manipulation-image-magick`: github/awesome-copilot @ `ea86873` | **Yes** |
| 3 | Semrush | `yt-viral`, `ig-viral`, `/local:keyword-research` | Already here |
| 4 | Hootsuite | `yt-audit`, `ig-audit`, `linkedin-optimizer` | Partly: no one-page dashboard yet |
| 5 | Expensify | `cowork-expense-audit`: OneWave-AI/claude-skills @ `57e9c62` | **Yes** |
| 6 | QuickBooks | `invoice-template`: claude-office-skills/skills @ `9c4c7d5` | **Yes** |
| 7 | Zoom AI notes | `listen`: terminator1333/claude-listen @ `0ff848a` | **Yes** |
| 8 | HubSpot | Lofty, through `lofty-crm` and `epivail-desk` | Already here |
| 9 | Notion | `obsidian-markdown`, `obsidian-bases`, `obsidian-cli`: kepano/obsidian-skills @ `43d0e1f` | **Yes** |

All five sources are MIT, with the licence in each skill folder. Our changes are listed in each
skill's "When used for Charles" section.

## On Charles's Windows PC

    winget install ImageMagick.ImageMagick
    winget install astral-sh.uv
    winget install Obsidian.Obsidian
    pip install reportlab

## Private files

This repo is public. Bank files and invoices go in `finance-private/`, transcripts in `meetings/`.
Git ignores both. Keep the Obsidian vault outside the repo.

## Left out

- `recurring-charges` (nightly-labs/openbot): its licence bars commercial use.
- `obsidian-headless`: for Obsidian's paid Sync and Publish.
