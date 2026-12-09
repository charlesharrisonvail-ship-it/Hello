# AiRE Estate: line-to-light hero slider (draft, not live)

Draft for learn.aireestate.com. The live site publishes from `claude/stan-store-access-k4hjdu`, and nothing is pushed there until Charles says go.

**What changes:** the hero video becomes a drag slider over the same AI mountain home.

- **Left (line):** a line drawing traced in code from that AI image.
- **Right (light):** the AI image.
- **Label:** it stays labeled "Made with AI · drag to compare".
- **No new AI generation and no credits spent.** No names. No Epique or EpiVail.

**Behavior:**

- **Motion:** one gentle reveal on load (skipped with reduced motion or Motion off).
- **Input:** drag, or arrow keys, Home and End.
- **Desktop:** the handle stops at 30% so it never covers the headline. The divider passes behind the text cards.

**Files:** `docs/index.html` (hero markup + script tag), `docs/modern.css` (appended block), new `docs/l2l.js`, and four `docs/media/aire-l2l-*.webp`.

To publish (with Charles's OK), from a checkout of the live branch:

    git am drafts/aire-line-to-light/0001-*.patch   # path relative to this repo's checkout
