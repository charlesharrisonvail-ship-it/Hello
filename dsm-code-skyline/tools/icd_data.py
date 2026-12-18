#!/usr/bin/env python3
"""Make data/icd-bh.json, the public-domain edition's data, from the CMS order file.

    python3 tools/icd_data.py icd10cm_order_2027.txt

Takes every billable code in F01-F99 and Z55-Z65 with its official title,
grouped by ICD-10-CM block (wedge) and by subcategory header, or category where
there is none (tower).
Nothing here comes from the DSM.
"""
import json, pathlib, sys

BLOCKS = [
    ("F01", "F09", "Mental disorders due to known physiological conditions", "Dementia and medical causes", "F"),
    ("F10", "F19", "Mental and behavioral disorders due to psychoactive substance use", "Substance use", "T"),
    ("F20", "F29", "Schizophrenia, schizotypal, delusional, and other non-mood psychotic disorders", "Schizophrenia and psychosis", "F"),
    ("F30", "F39", "Mood [affective] disorders", "Depression and bipolar", "F"),
    ("F40", "F48", "Anxiety, dissociative, stress-related, somatoform and other nonpsychotic mental disorders", "Anxiety, trauma and OCD", "F"),
    ("F50", "F59", "Behavioral syndromes associated with physiological disturbances and physical factors", "Eating, sleep and sexual", "F"),
    ("F60", "F69", "Disorders of adult personality and behavior", "Personality disorders", "F"),
    ("F70", "F79", "Intellectual disabilities", "Intellectual disability", "G"),
    ("F80", "F89", "Pervasive and specific developmental disorders", "Autism, speech and learning", "G"),
    ("F90", "F98", "Behavioral and emotional disorders with onset usually occurring in childhood and adolescence", "ADHD and childhood behavior", "G"),
    ("F99", "F99", "Mental disorder, not otherwise specified", "Unspecified mental disorder", "F"),
    ("Z55", "Z65", "Persons with potential health hazards related to socioeconomic and psychosocial circumstances", "Life circumstances: housing, money, family", "Z"),
]


def dotted(c):
    return c if len(c) == 3 else c[:3] + "." + c[3:]


def main(path):
    rows = []
    for line in pathlib.Path(path).read_text(encoding="latin-1").splitlines():
        c = line[6:13].strip()
        if c[:1] in ("F", "Z"):
            rows.append((c, line[14], line[77:].strip()))
    cats = {c: t for c, _, t in rows if len(c) == 3}
    heads = {c: t for c, b, t in rows if len(c) == 4 and b == "0"}
    out = []
    for lo, hi, name, short, kind in BLOCKS:
        fams = []
        for cat in sorted(x for x in cats if lo <= x <= hi):
            # one tower per subcategory header (F10.2 Alcohol dependence), else per category (F20)
            towers = {}
            for c, b, t in rows:
                if b == "1" and c.startswith(cat):
                    head = c[:4] if len(c) > 4 and c[:4] in heads else cat
                    towers.setdefault(head, []).append([dotted(c), t, t])
            for head, codes in towers.items():
                fams.append([heads.get(head, cats[cat]), codes, dotted(head)])
        rng = lo if lo == hi else f"{lo}–{hi}"
        out.append({"n": f"{name} ({rng})", "s": short, "k": kind, "f": fams})
    dest = pathlib.Path(__file__).resolve().parent.parent / "data/icd-bh.json"
    dest.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    total = sum(len(f[1]) for b in out for f in b["f"])
    print(f"Wrote {dest.name}: {total} codes, {sum(len(b['f']) for b in out)} towers, {len(out)} blocks")
    for b in out:
        print(f"  {b['s']:24} {sum(len(f[1]) for f in b['f']):4}")


if __name__ == "__main__":
    main(sys.argv[1])
