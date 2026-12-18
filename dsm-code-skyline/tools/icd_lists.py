#!/usr/bin/env python3
"""Make the claim checker's and code finder's data from the CMS FY2027 files.

    python3 tools/icd_lists.py "<folder with the CMS Code Descriptions files>"

Writes, all public domain (CMS ICD-10-CM):
  data/fy2027-valid.txt    every FY2027 code, billable and header, compact; fetched
                           by the page only when a checked code is off the map
  data/fy2027-tree.json    code -> [billable "1"/header "0", title] for every
                           3-character category either edition's map touches
  data/fy2027-changes.json codes added, deleted and retitled on October 1, 2026

Compact format of fy2027-valid.txt, one line per 3-character category:
  CAT;billable suffixes;header suffixes     ("-" stands for the category itself)
  e.g. F32;0,1,2,3,4,5,9,A,81,89;-,8
"""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent.parent


def main():
    src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
    order = {}
    for line in (src / "icd10cm_order_2027.txt").read_text(encoding="latin-1").splitlines():
        c = line[6:13].strip()
        if c:
            order[c] = (line[14], line[77:].strip())

    cats = {}
    for c, (flag, _) in order.items():
        b, h = cats.setdefault(c[:3], ([], []))
        (b if flag == "1" else h).append(c[3:] or "-")
    lines = [f"{k};{','.join(b)};{','.join(h)}" for k, (b, h) in cats.items()]
    (HERE / "data/fy2027-valid.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")

    used = set()
    for name in ("icd-bh.json", "crosswalk.json"):
        for ch in json.loads((HERE / "data" / name).read_text(encoding="utf-8")):
            for f in ch["f"]:
                used.update(x[0][:3] for x in f[1])
    tree = {c: [flag, t] for c, (flag, t) in order.items() if c[:3] in used}
    (HERE / "data/fy2027-tree.json").write_text(
        json.dumps(tree, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    chg = {"add": [], "del": [], "rev": []}
    for line in (src / "icd10cm_codes_addenda_2027.txt").read_text(encoding="latin-1").splitlines():
        parts = line.split()
        if len(parts) > 1 and parts[0] in ("Add:", "Delete:", "Revise"):
            code = parts[1] if parts[0] != "Revise" else next((p for p in parts[1:] if p[:1].isalpha() and p[1:2].isdigit()), "")
            key = {"Add:": "add", "Delete:": "del", "Revise": "rev"}[parts[0]]
            if code and code not in chg[key]:
                chg[key].append(code)
    (HERE / "data/fy2027-changes.json").write_text(json.dumps(chg, separators=(",", ":")), encoding="utf-8")
    print(f"{len(order)} codes in {len(cats)} categories; tree {len(tree)} codes; "
          f"changes: {len(chg['add'])} added, {len(chg['del'])} deleted, {len(chg['rev'])} retitled")


if __name__ == "__main__":
    main()
