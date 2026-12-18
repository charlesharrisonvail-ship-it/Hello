#!/usr/bin/env python3
"""Build the DSM-5-TR code map page and check every code against CMS.

    python3 build.py                        # build index.html and data/crosswalk.csv
    python3 build.py --cms icd10cm_order_2027.txt   # also check every code and title
    python3 build.py --url https://example.org/dsm-codes/   # absolute links for posting
    python3 build.py --edition icd --cms icd10cm_order_2027.txt   # Dx City, the public-domain edition, into dx-city/

The CMS order file is in the "Code Descriptions in Tabular Order" zip at
https://www.cms.gov/medicare/coding-billing/icd-10-codes (FY2027 file name:
2027-code-descriptions-tabular-order.zip). The check fails the build if any
code is missing, is a header (not billable), or carries a different title.
"""
import argparse, csv, datetime, json, pathlib, re, shutil, sys

HERE = pathlib.Path(__file__).resolve().parent


def load(edition):
    name = "icd-bh.json" if edition == "icd" else "crosswalk.json"
    return json.loads((HERE / "data" / name).read_text(encoding="utf-8"))


def in_range(c):
    return c[0] == "F" or (c[0] == "Z" and c[1:3].isdigit() and 55 <= int(c[1:3]) <= 65)


def rows(chapters):
    for ch in chapters:
        for family, codes, *_ in ch["f"]:
            for code, dsm, title in codes:
                yield code, ch["n"], family, dsm, title


def check_cms(chapters, path, complete=False):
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
    if complete:
        have = {r[0].replace(".", "") for r in rows(chapters)}
        for c, (flag, t) in order.items():
            if flag == "1" and c and in_range(c) and c not in have:
                problems.append(f"{c}: billable in CMS but missing from the map ({t})")
    return problems


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cms", help="CMS icd10cm_order_YYYY.txt to check against")
    ap.add_argument("--url", help="public address of the page, ending in /")
    ap.add_argument("--hd", action="store_true",
                    help="with --edition icd: Harrison Development skin into ../harrison-development/dx-city/")
    ap.add_argument("--edition", choices=["dsm", "icd"], default="dsm",
                    help="dsm: the private DSM-5-TR crosswalk; icd: Dx City, public domain only")
    a = ap.parse_args()
    icd = a.edition == "icd"
    if a.hd and not icd:
        sys.exit("--hd needs --edition icd: the DSM edition is never published")
    out = HERE.parent / "harrison-development" / "dx-city" if a.hd else HERE / "dx-city" if icd else HERE
    if a.hd and not a.url:
        from edition_hd import URL
        a.url = URL

    chapters = load(a.edition)
    all_rows = list(rows(chapters))
    codes = [r[0] for r in all_rows]
    if len(codes) != len(set(codes)):
        sys.exit("A code appears twice in data/crosswalk.json")

    # The headline says the two largest chapters hold more than half.
    per = sorted((sum(len(f[1]) for f in ch["f"]) for ch in chapters), reverse=True)
    if icd:
        sub = next(sum(len(f[1]) for f in ch["f"]) for ch in chapters if ch["s"] == "Substance use")
        if not (0.4 <= sub / len(codes) < 0.5 and sub == per[0]):
            sys.exit("Headline no longer true: substance use is not 'nearly half' and the largest block")
        if "DSM" in json.dumps(chapters) + (HERE / "edition_icd.py").read_text().split('"""', 2)[2]:
            sys.exit("The public edition must not name the DSM")
    elif per[0] + per[1] <= len(codes) / 2:
        sys.exit("Headline no longer true: the two largest chapters hold half or less")

    if a.cms:
        problems = check_cms(chapters, a.cms, complete=icd)
        if problems:
            sys.exit("CMS check failed:\n  " + "\n  ".join(problems))
        print(f"CMS check: all {len(codes)} codes billable, every title exact"
              + (", none missing from F01-F99 and Z55-Z65" if icd else ""))

    base = (a.url or "").rstrip("/") + "/" if a.url else ""
    built = datetime.date.today().isoformat()
    page = (HERE / "src/page.html").read_text(encoding="utf-8")
    if icd:
        from edition_icd import LINES
        lines = page.split("\n")
        for key, new in LINES.items():
            hits = [i for i, l in enumerate(lines) if l.startswith(key)]
            if len(hits) != 1:
                sys.exit(f"edition_icd.py: '{key}' matches {len(hits)} lines of src/page.html")
            lines[hits[0]] = new.replace("/*N*/", f"{len(codes):,}")
        page = "\n".join(lines)
        if a.hd:
            import edition_hd as hd
            i = page.index(hd.FONTS_LINK_START)
            j = page.index("\n", page.index("\n", i) + 1)  # the two Google Fonts lines
            page = page[:i] + page[j + 1:]
            page = page.replace("</head>", hd.CSS + "</head>", 1)
            page = page.replace('<section class="hero">', hd.HEADER + '<section class="hero">', 1)
            page = page.replace('<script src="three.min.js">', hd.FOOTER + '<script src="three.min.js">', 1)
            out.mkdir(parents=True, exist_ok=True)
            shutil.copy(HERE / "dx-city" / "og.png", out / "og.png")  # render with src/og-dxcity.js first
            if "googleapis" in page or "gstatic" in page:
                sys.exit("HD page must not load third-party fonts")
        if "DSM" in page.split("<script>{")[0]:
            sys.exit("DSM still named in the public edition's text")
        out.mkdir(exist_ok=True)
        (out / "data").mkdir(exist_ok=True)
        shutil.copy(HERE / "three.min.js", out / "three.min.js")
        for f in (HERE / "src/app").iterdir():  # installable-app files: manifest, offline cache, icons
            if f.name == "sw.js":
                (out / f.name).write_text(f.read_text().replace("/*BUILT*/", built))
            else:
                shutil.copy(f, out / f.name)
    if icd:  # drop the private edition's DSM-only strings from the shipped script
        page = re.sub(r"/\*D\{\*/.*?/\*\}D\*/", "null", page, flags=re.S)
        if "DSM" in page:
            sys.exit("DSM still named somewhere in the public edition")
    else:
        page = page.replace("/*D{*/", "").replace("/*}D*/", "")
    tree = json.loads((HERE / "data/fy2027-tree.json").read_text(encoding="utf-8"))
    keep = set()
    for c in codes:  # the map's codes and every header above them, nothing else
        c = c.replace(".", "")
        keep.update(c[:n] for n in range(3, len(c) + 1) if c[:n] in tree)
    if any(tree[c][0] != "1" for c in (x.replace(".", "") for x in codes)):
        sys.exit("A map code is a header in data/fy2027-tree.json")
    page = page.replace("/*TREE*/", json.dumps({c: tree[c] for c in tree if c in keep}, ensure_ascii=False, separators=(",", ":")))
    page = page.replace("/*CHG*/", (HERE / "data/fy2027-changes.json").read_text(encoding="utf-8").strip())
    if icd:
        shutil.copy(HERE / "data/fy2027-valid.txt", out / "data/fy2027-valid.txt")
    page = page.replace("/*ICD*/", "true" if icd else "false")
    page = page.replace("/*DATA*/", json.dumps(chapters, ensure_ascii=False, separators=(",", ":")))
    page = page.replace("/*BUILT*/", built)
    page = page.replace("/*OGIMAGE*/", base + "og.png")
    csvname = "data/codes.csv" if icd else "data/crosswalk.csv"
    page = page.replace("/*CSVURL*/", base + csvname)
    page = page.replace("<!--CANONICAL-->", f'<link rel="canonical" href="{base}">' if base else "")
    (out / "index.html").write_text(page, encoding="utf-8")

    with open(out / csvname, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        if icd:
            w.writerow(["ICD-10-CM code", "ICD-10-CM block", "ICD-10-CM category", "ICD-10-CM FY2027 title"])
            w.writerows((r[0], r[1], r[2], r[4]) for r in all_rows)
        else:
            w.writerow(["ICD-10-CM code", "DSM-5-TR chapter", "DSM-5-TR diagnosis",
                        "DSM-5-TR specifier or name", "ICD-10-CM FY2027 title"])
            w.writerows(all_rows)
    print(f"Built {out.name}/index.html and {csvname}: {len(codes)} codes, {built}")


if __name__ == "__main__":
    main()
