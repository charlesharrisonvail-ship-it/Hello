---
name: aire-access-codes
description: AiRE Estate course access codes - how unlocking works today, what is locked, and the planned monthly-code change Charles approved but deferred until after sales start
---

**Today (2026-10-06):** each course has one shared access code. Stripe's
after-payment redirect lands buyers on the course page with `?k=CODE`. The
lesson text, the lesson video links, and Lead to Keys Module 1's video
(`docs/media/l2k-m1.bin`) are encrypted with that code. Never write the codes
into any file, commit, or chat; they live in Charles's Stripe settings.

**Still exposed:** the old lesson video links were public in page source and in
this public repo's history before 2026-10-06. Closing that needs the videos
re-uploaded to new links (Charles's video host login).

**Approved, deferred:** a new access code for each month's buyers. Old codes
keep working (lifetime access promise); a leaked code is retired alone and
that month's buyers, listed in Stripe, get a fresh one. Needs: course pages
that accept several codes, plus a monthly task that adds the new code and
updates the Stripe payment link redirect (either with a limited Stripe key
stored as an environment secret, or by reminding Charles). Charles said on
2026-10-06: start selling first, build this later. Do not build it unprompted;
offer it once sales have started.

**Charles will not pay for more services** (declined Stan Store, $29/mo, and any
new monthly cost). Keep fixes free.

**Stripe checkout setup, confirmed by Charles 2026-10-07:** both payment links
show a custom confirmation message with the course link and that course's
access code (no redirect). Both require accepting the terms of service
(terms.html set in Stripe Public details, plus privacy.html and support URL
`https://learn.aireestate.com/#start`). Product descriptions now read "Seven
modules and a Capstone" and name the Claude requirements; new product
pictures are in `assets/stripe/` for Charles to upload.

**Stripe confirmation messages, saved by Charles 2026-10-11:** both now carry
"Your access code is below. It is not the 6-digit Link code Stripe may text
you." (first buyer mistook Stripe Link's SMS code for the access code). The
messages are short; the box is small, so no blank lines. When Charles asks for
text he will paste into Stripe, give it ready to paste with the real code in
it, never a placeholder; he was frustrated twice by "YOUR-CODE". Still keep
codes out of files and commits.

**hello@aireestate.com forwarding verified 2026-10-12:** ImprovMX (MX and SPF
correct) forwards to charlesharrisonvail@gmail.com. A test from outside
(nbmentalhealth.com) arrived, first in spam. Tests from Charles's own Gmail or
epique.me (same mailbox) are dropped by Gmail's loop rule, so never test that
way. His @epivail TikTok is tied to that Gmail; the AiRE TikTok needs its own
email (hello@aireestate.com, or a +aire alias).

**Gift codes (2026-10-15):** free Part One goes through Stripe, not the site:
one 100%-off coupon per person ("AiRE Estate Guest Pass", Part One only, coupon
and code each limited to 1 use; a coupon's limit covers all its codes, so each
gift needs a new coupon). "Allow promotion codes" is on for the $67 link
(cNi14m...kw00). Issued: AIRE-GUEST-67 (Adriana Azar), AIRE-GUEST-67B (Steve
Bichel); emails drafted in Gmail, Charles sends. Chelsea Boone on hold.

**Locked lesson videos (2026-11-03):** `docs/course.html` (Listing Media) now plays
`enc:media/...bin` files like Lead to Keys does (`loadLocked`, same AES-GCM format as
`tools/course-lock/lock.mjs media`). Modules 2, 3, 7 play `media/lm-m2.bin`,
`lm-m3.bin`, `lm-m7.bin` (the course author's avatar, Starfish voice, 720p). To swap a
lesson: lock the 720p MP4 with that course's code, then re-lock the VPAYLOAD map with
the new `enc:` path. The Prompt Playbook is in both courses (key `P` in Listing Media,
`2` in Lead to Keys), so it needs one `.bin` per course, each locked with its own code.
Listing Media also gained a Capstone section (m9, TOTAL=9). Lead to Keys' lesson text was
renumbered 01-07 to match its sales pages.

**First buyer got no email (2026-12-11):** Rebecca Brooks (Epique agent sale,
$33.50, Listing Media) paid, then wrote to hello@aireestate.com that she got no
receipt and no login email. Stripe "Successful payments" receipts were already
ON (Charles checked 2026-12-11), so the receipt likely landed in spam or another
folder. A receipt never carries the course link or code anyway; only the
confirmation page does. Charles declined an automatic welcome-email draft
(2026-12-11). Don't offer it again unprompted. A session missed her email at first; when
checking on a buyer, search Gmail by the buyer's name AND hello@aireestate.com,
in:anywhere, before saying nothing has arrived.

**Listing Media re-cut live (2026-12-11):** Modules 4 and 6 now play locked
`lm-m4.bin` / `lm-m6.bin` (course author's avatar and voice, 720p); Module 4 keeps
the live-class footage and drone results at its three original spots. Module Two
(Ground Floor) embeds Eva's terminal video (`media/eva-terminal-lesson.mp4`, public).
Lead to Keys re-cuts (LK3-7, Capstone) are rendered but NOT installed: Charles
said 2026-12-11 he doesn't care about Lead to Keys right now. Don't push it.
A GitHub Pages deploy can time out ("Timeout reached"); the next push retries it.

**Several codes per course (Listing Media, 2026-12-12):** `docs/course.html` has a
`KEYS` list. Each entry is the course's main code locked with another code;
`resolve()` tries the typed code directly, then through each entry, and opens
the same lessons and videos. Charles chose to keep the first buyer's code
working and give new buyers a new code (now in the Stripe confirmation message).
To add a code: lock the main code (plain text file, deleted right after) with
`AIRE_LOCK_CODE=<new> node tools/course-lock/lock.mjs text <file>` and append the
JSON to `KEYS`. To retire a code, delete its entry. Retiring the MAIN code means
re-locking everything. Other courses still take one code each.

**Post-payment invoice (2026-12-12):** Charles ticked "Create an invoice PDF" on the
$67 Listing Media payment link (Stripe fee 0.4%, max $2). The course link and the
new-buyer code are in Stripe's account-wide **Default memo** (invoice template
settings); the Default footer is left empty because footers also print on receipts.
The memo is account-wide: before invoices are turned on for any other course's
link, its code has to be handled separately, or those buyers get the wrong code.
