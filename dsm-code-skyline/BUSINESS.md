# Dx City: how this could make money

Draft for Charles, 2026-12-17. Nothing here has been posted, bought, or signed up
for. Every step that spends money or goes public is marked **your call**. This
is not legal advice. Before money changes hands, a short call with an
intellectual-property lawyer is worth the fee.

## The short version

1. **The name splits in two.** Your private copy is *Dx City: the DSM Skyline*.
   Anything sold or public is *Dx City: the Diagnosis Skyline*. "DSM" can't be
   in that name (see "The DSM problem" below).
2. **The public edition is built** (`dx-city/`). It holds every billable FY2027
   mental health ICD-10-CM code, 989 in all (F01–F99 plus the Z55–Z65 social
   circumstance codes), checked against the CMS file. It uses no DSM wording. It
   installs on a phone like an app and works offline.
3. **The best first money is small and steady:** a free web version people find
   on Google, plus a paid yearly "Pro" with the practice's own code list,
   printable cheat sheets and an October update. Your day job gives you the
   perfect first tester: you run a behavioral health practice and know what its
   billers need.

## The DSM problem, plainly

The American Psychiatric Association owns "DSM" and "DSM-5-TR" as registered
trademarks and holds the copyright to the manual. Its permissions page
(appi.org/support/customer-information/permissions) says:

- written permission is needed for **any** use, commercial or not;
- among the uses it does **not** grant: "Use of the DSM trademark, which
  includes all DSM editions, for any purpose", self-diagnosis tools, and
  reproducing the manual's content;
- software and EHR licenses are considered case by case, priced on request,
  and take about four weeks.

The ICD-10-CM codes and their official titles are a US government work, in
the public domain. Anyone may use and sell them. So:

| | Private copy (yours) | Dx City, public edition |
|---|---|---|
| Name | Dx City: the DSM Skyline | Dx City: the Diagnosis Skyline |
| Groups codes by | DSM-5-TR chapter and diagnosis | ICD-10-CM block and subcategory |
| Diagnosis names | DSM-5-TR wording | Official ICD-10-CM titles only |
| Codes | 772 | 989 |
| Can be sold or posted | No, unless the APA licenses it | Yes |
| Where | `dsm-code-skyline/` | `dsm-code-skyline/dx-city/` |

If you want the DSM wording in a paid product later, the route is the APA's
permissions form. Ask for an electronic product license and expect a fee.
**Your call.**

## Who would pay

- **Billers, coders and practice managers** at behavioral health practices.
  They look up F and Z codes every day, and the codes change every October 1.
- **Coding and billing training programs.** A 3D map that shows why F10–F19
  holds nearly half the codes teaches better than a PDF.
- **Billing companies and small EHR vendors** that want a code picker they can
  embed in their own software.

## Ways to earn, best first

| # | Product | Rough price (my guess, untested) | What it takes | Cost to start |
|---|---|---|---|---|
| 1 | **Free Dx City on the web**, at harrisondev.org/dx-city/. It brings people in from Google searches like "F43.10" or "mental health ICD-10 codes". | Free | Already built into the HD site; goes live with the next HD publish | None |
| 2 | **Dx City Pro**: "My codes" list, a printable one-page cheat sheet for the practice, an email when October's new codes land | $19–$49 a year per person | A checkout (Stripe, Gumroad or Lemon Squeezy) and a license key | Card fees only (Stripe: 2.9% + 30¢ per sale). **Your call** |
| 3 | **Team or embed license** for billing companies and training programs | $199–$499 a year | A contract and a white-label build | None up front |
| 4 | **Wall poster**: the skyline printed 18×24 with every code | $25–$35 | Print-on-demand shop. The poster renders from the same model | None up front with print-on-demand |
| 5 | **App stores**: the same app wrapped for iPhone and Android | Free download with Pro inside | Capacitor wrapper and store review | Apple $99 a year, Google $25 once. **Your call** |

My pick is to start with 1 and 2. They cost almost nothing, and they show
whether anyone will pay before you put money into 3 to 5.

## What others charge, and why this is different

- **Free lookups:** icd10data.com, the CDC's ICD-10-CM browser, NLM's
  I-MAGIC, and free cheat sheets from billing companies. A free option will
  always exist, so Pro has to save time, not just list codes.
- **Paid coder suites:** AAPC Codify and Find-A-Code. They cover every
  specialty and cost far more. Dx City is narrow and cheap on purpose.
- **The APA's own DSM-5-TR criteria app.** It covers criteria, not billing, and
  only the APA can sell the DSM wording.
- **What sets Dx City apart:** none of these is a 3D picture. It's the one
  people share ("nearly half of all mental health codes are for substance
  use"). It works offline, and it covers behavioral health only.

## Risks, said straight

- **Wrong codes cost real money.** Every build is checked against the CMS file
  and fails if a single code or title is off. The page says to confirm a code
  before billing. Keep that line.
- **Codes change every October 1.** CMS posts the next year's file in early
  summer. One run of `build.py` updates everything, but someone has to run it
  every year. That yearly update is also the reason Pro is a subscription.
- **Keep it separate from your job.** NBMH is its own business. Test with its
  billers only if NBMH agrees. Don't use its name, logo or patient data, and
  don't post Dx City from any NBMH account.
- **No patient data, ever.** Dx City stores nothing about patients, so HIPAA
  doesn't come into it. Keep it that way. "My codes" stays on the user's own
  device.

## Decided (Charles, 2026-12-18)

- **Name:** Dx City: the Diagnosis Skyline. Yes.
- **Domain:** no new domain. Dx City lives on the Harrison Development site at
  harrisondev.org/dx-city/, since it's a 3D model, and HD is its home brand.
  Build it with `python3 build.py --edition icd --hd`, which writes
  `harrison-development/dx-city/` in HD's look. It goes live only with an HD
  publish (merge to main, then Charles says "publish").

## Still open

1. Do you want to show it to NBMH's billers for feedback?
2. Do you want the APA license explored for DSM wording?
3. Should the HD homepage link to it? Today only the sitemap and search
   engines point to it, which keeps the homepage short.
