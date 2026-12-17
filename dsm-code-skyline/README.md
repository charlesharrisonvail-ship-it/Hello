# DSM-5-TR to ICD-10-CM code map (FY2027)

An interactive 3D map of the 772 ICD-10-CM codes used with DSM-5-TR diagnoses,
plus a searchable list, CSV download, and print view. Plain HTML, no build tools
beyond Python; `three.min.js` (r128, MIT) is vendored so the page needs no CDN.

Brand-neutral: it carries no EpiVail, AiRE Estate or Harrison Development marks.

## Files

- `index.html` - the built page (do not edit by hand; edit `src/page.html`)
- `src/page.html` - the page template; `/*DATA*/` and `/*BUILT*/` are filled by the build
- `data/crosswalk.json` - the source data: chapter, diagnosis, then `[code, DSM name, ICD-10-CM title]`
- `data/crosswalk.csv` - the same, as a spreadsheet (built)
- `og.png` - 1200x630 share image; `src/og.js` re-renders it from a local server
- `build.py` - builds the page and CSV, and checks the data

## Build and check

    python3 build.py --cms icd10cm_order_2027.txt
    python3 build.py --cms icd10cm_order_2027.txt --url https://<address>/   # when it has a home

The CMS file is in "Code Descriptions in Tabular Order" at
cms.gov/medicare/coding-billing/icd-10-codes. The build stops if any code is
missing, is a header code, or has a title that differs from CMS. Last full check:
2026-12-17, all 772 billable, every title exact.

Each October 1 the code set changes: download the new CMS file, run the check,
fix what it reports, and update the FY wording in `src/page.html`.

The DSM-5-TR side (which code goes with which diagnosis) is not machine-checked;
confirm against the APA's coding updates.

## Features

Drag, zoom and tilt the model; tap a block or search to read a code. Search
matches codes with or without the dot, lists the top matches, and narrows the
full list. Enter picks the first match. Copy a code or a link to it
(`index.html#F43.10` opens on that code). Download every code as CSV. Print the list.
