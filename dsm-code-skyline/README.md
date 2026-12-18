# Dx City: mental health codes as a 3D city (FY2027)

One page, two editions, built from the same template:

| Edition | Folder | What it holds | Who it is for |
|---|---|---|---|
| **Dx City: the DSM Skyline** | this folder (`index.html`) | the 772 ICD-10-CM codes used with DSM-5-TR diagnoses, with the DSM names | Charles, private. Not for sale or posting: the APA licenses no use of the DSM trademark (see `BUSINESS.md`) |
| **Dx City: the Diagnosis Skyline** | `dx-city/` | every billable FY2027 code in F01–F99 and Z55–Z65 (989), official ICD-10-CM titles only | the public, sellable edition; installs as an app and works offline |

`BUSINESS.md` has the plan for making money with it and the decisions waiting on Charles.

Plain HTML, no build tools beyond Python. `three.min.js` (r128, MIT) is vendored
so the page needs no CDN. Brand-neutral: no EpiVail, AiRE Estate or Harrison
Development marks.

## Files

- `src/page.html` - the page template for both editions (edit this, never a built page)
- `edition_icd.py` - the public edition's text; it replaces whole lines of the template
  and must never name the DSM (the build checks)
- `src/app/` - the public edition's app files: manifest, offline service worker, icons
- `data/crosswalk.json` - private edition data: chapter, diagnosis, then `[code, DSM name, ICD-10-CM title]`
- `data/icd-bh.json` - public edition data, made by `tools/icd_data.py` from the CMS file
- `data/fy2027-tree.json`, `fy2027-changes.json`, `fy2027-valid.txt` - the claim checker's and
  code finder's data (every header and its children, this year's added, deleted and retitled
  codes, and every FY2027 code in compact form), made by `tools/icd_lists.py` from the CMS files
- `index.html`, `data/crosswalk.csv`, `og.png` - the built private edition
- `dx-city/` - the built public edition (`index.html`, `data/codes.csv`, `og.png`, app files)
- `src/og.js`, `src/og-dxcity.js` - re-render the share images from a local server
- `src/break-test.js` - worst-case browser checks (searches, bad links, phone widths, 200% text)

## Build and check

    python3 tools/icd_data.py icd10cm_order_2027.txt                  # refresh public data
    python3 tools/icd_lists.py "<CMS Code Descriptions folder>"       # refresh checker and finder data
    python3 build.py --cms icd10cm_order_2027.txt                     # private edition
    python3 build.py --edition icd --cms icd10cm_order_2027.txt       # Dx City
    python3 build.py --edition icd --hd                               # HD look, into ../harrison-development/dx-city/ (harrisondev.org/dx-city/)

The CMS file is in "Code Descriptions in Tabular Order" at
cms.gov/medicare/coding-billing/icd-10-codes. The build stops if any code is
missing, is a header code, or has a title that differs from CMS. For Dx City it
also stops if any billable code in F01–F99 or Z55–Z65 is left off, or if the
headline ("nearly half … substance use") stops being true. Last full check:
2026-12-17. Private: all 772 codes billable, every title exact. Dx City: all 989.

To test, serve this folder (`python3 -m http.server 8765`), then
`node src/break-test.js <outdir>` and `node src/break-test.js <outdir> http://localhost:8765/dx-city/`.

## Every October 1

The code set changes. CMS posts the new files in early summer.

1. Download the new order file and the addenda (what was added, deleted or retitled).
2. Run `tools/icd_data.py` and `tools/icd_lists.py` (rename the 2027 file names in it
   to the new year), then both builds with `--cms`, and fix what they report.
3. Update the FY wording in `src/page.html` and `edition_icd.py`, including the
   "New on October 1" line (FY2027 added one code in range: F64.A).

The DSM-5-TR side (which code goes with which diagnosis) is not machine-checked;
confirm against the APA's coding updates.

## Features

Drag, zoom and tilt the model; tap a block or search to read a code. Search
matches codes with or without the dot, common abbreviations (PTSD, ADHD, OCD),
curly quotes and hyphens. It lists the top matches and narrows the full list;
Enter picks the first. Copy a code or a link to it (`#F43.10` opens on that
code). **My codes** saves a practice's everyday codes on the device and prints
them as a one-page cheat sheet. Download every code as CSV. Print the list.
Dx City also installs to a phone's home screen and works offline.

**Check a claim**: paste the codes from a claim or superbill. Each comes back
billable, needs more characters (a header such as F32 or F10.2, with the codes
that complete it), deleted this year, or not valid, with codes new or retitled
on October 1 tagged. Codes off the map are checked against the whole FY2027 set,
fetched only when needed (about 85 KB compressed). The checked codes light up in
the city; the billable ones save to My codes in one tap. **Walk to the exact
code**: one question at a time, from the kind of condition down to a billable
code, narrowing the city at each step. Tapping a block opens the walk at that
code, with its neighbors as the other choices. A coding aid against the code set
only: it does not know payers' own rules.
