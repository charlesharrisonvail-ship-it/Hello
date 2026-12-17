#!/usr/bin/env python3
"""Build the DSM-5-TR code map page and check every code against CMS.

    python3 build.py                        # build index.html and data/crosswalk.csv
    python3 build.py --cms icd10cm_order_2027.txt   # also check every code and title
    python3 build.py --url https://example.org/dsm-codes/   # absolute links for posting

The CMS order file is in the "Code Descriptions in Tabular Order" zip at
https://www.cms.gov/medicare/coding-billing/icd-10-codes (FY2027 file name:
2027-code-descriptions-tabular-order.zip). The check fails the build if any
code is missing, is a header (not billable), or carries a different title.
"""
import argparse, csv, datetime, json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent


def load():
    return json.loads((HERE / "data/crosswalk.json").read_text(encoding="utf-8"))


def rows(chapters):
    for ch in chapters:
        for family, codes in ch["f"]:
            for code, dsm, title in codes:
                yield code, ch["n"], family, dsm, title


def check_cms(chapters, path):
    order = {}
    for line in pathlib.Path(path).read_text(encoding="latin-1").splitlines():
        order[line[6:13].strip()] = (line[14], line[77:].strip())
    problems = []
    for code, _, _, _, title in rows(chapters):
        got = order.get(code.replace(".", ""))
        if not got:
            problems.append(f"{code}: not in the CMS file")
        elif got[0] != "1":
            problems.append(f"{code}: a header code, not valid on a claim")
        elif got[1] != title:
            problems.append(f"{code}: title is '{title}', CMS says '{got[1]}'")
    return problems


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cms", help="CMS icd10cm_order_YYYY.txt to check against")
    ap.add_argument("--url", help="public address of the page, ending in /")
    a = ap.parse_args()

    chapters = load()
    all_rows = list(rows(chapters))
    codes = [r[0] for r in all_rows]
    if len(codes) != len(set(codes)):
        sys.exit("A code appears twice in data/crosswalk.json")

    # The headline says the two largest chapters hold more than half.
    per = sorted((sum(len(f[1]) for f in ch["f"]) for ch in chapters), reverse=True)
    if per[0] + per[1] <= len(codes) / 2:
        sys.exit("Headline no longer true: the two largest chapters hold half or less")

    if a.cms:
        problems = check_cms(chapters, a.cms)
        if problems:
            sys.exit("CMS check failed:\n  " + "\n  ".join(problems))
        print(f"CMS check: all {len(codes)} codes billable, every title exact")

    built = datetime.date.today().isoformat()
    base = (a.url or "").rstrip("/") + "/" if a.url else ""
    page = (HERE / "src/page.html").read_text(encoding="utf-8")
    page = page.replace("/*DATA*/", json.dumps(chapters, ensure_ascii=False, separators=(",", ":")))
    page = page.replace("/*BUILT*/", built)
    page = page.replace("/*OGIMAGE*/", base + "og.png")
    page = page.replace("/*CSVURL*/", base + "data/crosswalk.csv")
    page = page.replace("<!--CANONICAL-->", f'<link rel="canonical" href="{base}">' if base else "")
    (HERE / "index.html").write_text(page, encoding="utf-8")

    with open(HERE / "data/crosswalk.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["ICD-10-CM code", "DSM-5-TR chapter", "DSM-5-TR diagnosis",
                    "DSM-5-TR specifier or name", "ICD-10-CM FY2027 title"])
        w.writerows(all_rows)
    print(f"Built index.html and data/crosswalk.csv: {len(codes)} codes, {built}")


if __name__ == "__main__":
    main()
