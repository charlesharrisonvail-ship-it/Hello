# HD architecture and 3D tools: setup notes

Four tools Charles asked for on 2026-12-05, added for Harrison Development (HD)
pitch and concept work. The `harrison-development` skill says when to use each
and which HD rules apply.

| # | Tool | Source | Licence | What's in this repo |
|---|---|---|---|---|
| 1 | Pascal Editor | [pascalorg/editor](https://github.com/pascalorg/editor) (commit `470a485`) | MIT | Skills `pascal-3d`, `furniture-fit`, `pascal-architect` (renamed from `architect`) in `.claude/skills/`; hosted MCP `pascal-hosted` in `.mcp.json` |
| 2 | Model MCP for Revit | [mcp-servers-for-revit/mcp-servers-for-revit](https://github.com/mcp-servers-for-revit/mcp-servers-for-revit) (commit `86cf705`, release v1.0.0) | MIT | Install script only; source not vendored |
| 3 | Revit add-in | Same repo: the C# add-in and command set ship in the release ZIPs | MIT | Install script copies the ZIP for each Revit year it finds |
| 4 | Architectural Concept Design | [Mhrnqaruni/ai-agent-skill-architectural-concept-design](https://github.com/Mhrnqaruni/ai-agent-skill-architectural-concept-design) (commit `93c3d79`, v1.0.1) | MIT | Full skill in `.claude/skills/architectural-concept-design/` (instructions + Python engine) |

## One-time Windows setup

From the repo folder, in PowerShell (not inside Claude Code):

```powershell
powershell -ExecutionPolicy Bypass -File tools\hd-architecture\install-hd-architecture.ps1
```

It installs the concept-design engine's Python packages, finds any Revit 2020–2026
on the PC and drops in the matching Revit add-in, and registers the Revit MCP
server in Claude Code. Then restart Claude Code.

## Costs and limits (read before using)

- **Revit is Autodesk's paid desktop software.** It is not on GitHub and is not
  installed by anything here. The Revit MCP does nothing until Revit is on the PC.
  Per Charles's rule, ask before any spend.
- **Pascal:** the editor and the hosted MCP are free with a Pascal account (sign in
  with `/mcp` → `pascal-hosted` → Authenticate). **Architect turns, renders, media
  generation and site-data pulls spend Pascal credits.** Don't start one without
  Charles's say. Hosted projects live in his Pascal account, not on his PC.
- **Pascal local CLI** (`npx @pascal-app/cli editor`) is officially tested on macOS
  only; Windows is untested, so the hosted server is the default here.
- **Architectural Concept Design** is free and fully local (Python 3.10+). Tested in
  this repo on 2026-12-05: the bundled family-house example checked clean and built
  a 7-sheet DXF/PDF set, a 3D model and an area schedule.

## Quick commands

```bash
# Concept design (from .claude/skills/architectural-concept-design)
python scripts/concept.py init <project>
python scripts/concept.py check <project>/design.json
python scripts/concept.py build <project>/design.json --renders
python scripts/concept.py schedule <project>/design.json
```

Revit, after setup: open Revit, click **Always Load**, then on the
**mcp-servers-for-revit** ribbon tab click **Settings**, enable the commands and **Save**.
`send_code_to_revit` runs AI-written C# inside Revit; keep it off unless needed.
