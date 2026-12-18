# Claude Code status line (Windows setup)

Source: shanraisshan/claude-code-status-line, commit `227793a` (2026-05-22).
Free. **No licence is posted, so the script is not copied into this repo**;
you download it from the author's repo, pinned to that commit.

## What it shows

One line under the Claude Code prompt on your PC:

    Opus 5.5 (high) | ●●○○○○○○○○ 230k/1m (23%) | 5h 72% (06:30 AM) · Wk 18% (Dec 21, 03:50 PM)

- **Model and effort level**
- **Context used** in this conversation. The dots turn red past 60%: time to
  start a fresh session or let it compact
- **5-hour limit and weekly limit** on your Claude plan, with when each resets.
  They turn yellow at 70% and red at 90%. They appear after Claude's first reply
  in a session

## What it does and does not do

It reads only the session details Claude Code hands it and prints one line. It
makes no web calls, sends nothing anywhere and reads no passwords or keys.
Checked line by line on 2026-12-18 and tested with sample data.

## Install on Windows (about 5 minutes)

You need **Git for Windows** (Claude Code on Windows already uses it; it
includes Git Bash) and **jq**, a small free JSON reader.

1. **Install jq.** Open PowerShell and run:

       winget install jqlang.jq

   Close and reopen your terminals afterwards so they can find it.

2. **Download the script.** Open **Git Bash** and run:

       mkdir -p ~/.claude/scripts
       curl -fsSL -o ~/.claude/scripts/status-line.sh https://raw.githubusercontent.com/shanraisshan/claude-code-status-line/227793a76ab0150df6694988b38bf1cd41ade7db/status-line.sh

3. **Test it.** Still in Git Bash:

       echo '{}' | bash ~/.claude/scripts/status-line.sh

   You should see `unknown | ○○○○○○○○○○ loading...`. If it says
   `jq: command not found`, reopen Git Bash after step 1.

4. **Turn it on.** Open `C:\Users\<you>\.claude\settings.json` (your own
   settings, not this repo's) in Notepad. **Add** this inside the outer `{ }`;
   don't replace what is already there. Put a comma after the line before it:

       "statusLine": {
         "type": "command",
         "command": "bash ~/.claude/scripts/status-line.sh"
       }

   If the file does not exist, create it with just `{ ... }` around those lines.

5. **Restart Claude Code.** The line appears under the prompt.

## If something goes wrong

- **Blank status line:** run step 3 again; jq is usually the cause.
- **Odd symbols instead of dots:** use Windows Terminal rather than the old
  Command Prompt window.
- **To turn it off:** delete the `"statusLine"` block from your settings file.

This repo's `.claude/settings.json` sets no status line, so yours applies.
