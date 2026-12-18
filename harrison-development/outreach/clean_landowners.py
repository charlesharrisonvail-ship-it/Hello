#!/usr/bin/env python3
"""Clean a REcolorado (Realist) Eagle County parcel export into one row per owner.

Usage:
    python clean_landowners.py data/realist-export.csv [--emails data/emails.csv]

Writes data/eagle-landowners.csv (owner, parcels, acres, mailing address, email,
email source) and data/mail-list.csv (owners with no email, for postcards/letters),
and prints the counts. Owner data stays in data/, which git ignores.

It drops government, tax-exempt, utility and HOA owners, merges duplicate owners,
keeps parcels of 5+ acres, and removes the absolute never-contact entries.
--emails takes a CSV of owner,email,email_source filled in from free sources only
(Lofty, public company sites). Nothing here sends anything.
"""
import argparse
import csv
import re
import sys
from collections import OrderedDict
from pathlib import Path

MIN_ACRES = 5.0

# Absolute never-contact (CLAUDE.md "Do not contact" + Charles's campaign rules).
NEVER = [r"\bKARPEL\b", r"karpel@karpel\.com", r"\bLMS\s+CONSTRUCTION\b"]

# Public, exempt, utility and association owners.
EXCLUDE = [
    r"\bCOUNTY\b", r"\bSTATE OF\b", r"\bCOLORADO STATE\b", r"\bUNITED STATES\b", r"\bU\s?S\s?A\b",
    r"\bUSDA\b", r"\bFOREST SERVICE\b", r"\bUSFS\b", r"\bBUREAU OF LAND\b", r"\bBLM\b",
    r"\bTOWN OF\b", r"\bCITY OF\b", r"\bDISTRICT\b", r"\bMETRO(POLITAN)?\b", r"\bAUTHORITY\b",
    r"\bSCHOOL\b", r"\bCHURCH\b", r"\bPARISH\b", r"\bDIOCESE\b", r"\bMINISTR", r"\bCONGREGATION\b",
    r"\bHOMEOWNERS?\b", r"\bHOA\b", r"\bOWNERS? ASS(OC|N)", r"\bCOMMUNITY ASS(OC|N)", r"\bMASTER ASS(OC|N)",
    r"\bCONDOMINIUM ASS", r"\bPROPERTY OWNERS\b",
    r"\bUTILIT", r"\bELECTRIC\b", r"\bHOLY CROSS ENERGY\b", r"\bXCEL\b", r"\bPUBLIC SERVICE CO",
    r"\bWATER (AND|&) SAN", r"\bSANITATION\b", r"\bRAILROAD\b", r"\bRAILWAY\b", r"\bUNION PACIFIC\b",
    r"\bTELEPHONE\b", r"\bQWEST\b", r"\bCENTURYLINK\b", r"\bPIPELINE\b",
    r"\bHOUSING AUTHORITY\b", r"\bLAND TRUST\b", r"\bCONSERVANCY\b", r"\bOPEN SPACE\b",
    r"\bHOSPITAL\b", r"\bFIRE PROTECTION\b", r"\bRECREATION\b",
]
# Exempt land-use codes (Colorado assessor: 9xxx exempt). Realist labels vary, so match text too.
EXEMPT_USE = re.compile(r"^9\d{3}$|EXEMPT|GOVERNMENT|POLITICAL SUB|CHARITABLE|RELIGIOUS|SCHOOL|PUBLIC", re.I)

NEVER_RE = re.compile("|".join(NEVER), re.I)
EXCLUDE_RE = re.compile("|".join(EXCLUDE), re.I)

# Realist column names differ by export template; first match wins.
COLS = {
    "owner": ["Owner Name", "Owner Name 1", "Owner", "Owner 1 Full Name", "Owner(s)"],
    "owner2": ["Owner Name 2", "Owner 2 Full Name"],
    "mail_addr": ["Owner Mailing Address", "Mailing Address", "Mail Address", "Owner Address"],
    "mail_city": ["Mailing City", "Mail City", "Owner City"],
    "mail_state": ["Mailing State", "Mail State", "Owner State"],
    "mail_zip": ["Mailing Zip", "Mail Zip", "Owner Zip", "Mailing Zip Code"],
    "situs": ["Site Address", "Situs Address", "Property Address", "Address"],
    "acres": ["Lot Acres", "Acres", "Lot Size (Acres)", "Acreage", "Lot Acreage"],
    "sqft": ["Lot Sq Ft", "Lot Size (SqFt)", "Lot Square Feet"],
    "parcel": ["Parcel Number", "APN", "Parcel ID", "Parcel #", "Tax ID"],
    "use": ["Land Use", "Use Code", "Property Use", "Land Use Code", "County Use Code"],
    "email": ["Email", "Owner Email"],
}


def pick(row, key):
    for name in COLS[key]:
        for col in row:
            if col and col.strip().lower() == name.lower():
                v = (row[col] or "").strip()
                if v:
                    return v
    return ""


def acres_of(row):
    raw = pick(row, "acres").replace(",", "")
    try:
        return float(raw)
    except ValueError:
        pass
    sq = pick(row, "sqft").replace(",", "")
    try:
        return float(sq) / 43560.0
    except ValueError:
        return None


def owner_key(name):
    n = re.sub(r"[^A-Z0-9 ]", " ", name.upper())
    n = re.sub(r"\b(THE|INC|LLC|L L C|LTD|CO|CORP|LP|LLP|TRUST|TRUSTEE|TRUSTEES|TR|ETAL|ET AL|JT|JTWROS)\b", " ", n)
    return " ".join(n.split())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("export")
    ap.add_argument("--emails", help="CSV with owner,email,email_source (free sources only)")
    ap.add_argument("--out", default=None)
    a = ap.parse_args()

    src = Path(a.export)
    outdir = src.parent
    out = Path(a.out) if a.out else outdir / "eagle-landowners.csv"

    with src.open(newline="", encoding="utf-8-sig") as f:
        rows = list(csv.DictReader(f))

    total = len(rows)
    dropped = {"under_5_acres_or_unknown": 0, "never_contact": 0, "government_exempt_utility_hoa": 0, "no_owner": 0}
    owners = OrderedDict()

    for r in rows:
        name = pick(r, "owner")
        name2 = pick(r, "owner2")
        full = name + (" & " + name2 if name2 else "")
        if not name:
            dropped["no_owner"] += 1
            continue
        blob = " ".join(str(v) for v in r.values() if v)
        if NEVER_RE.search(blob):
            dropped["never_contact"] += 1
            continue
        if EXCLUDE_RE.search(full) or EXEMPT_USE.search(pick(r, "use")):
            dropped["government_exempt_utility_hoa"] += 1
            continue
        ac = acres_of(r)
        if ac is None or ac < MIN_ACRES:
            dropped["under_5_acres_or_unknown"] += 1
            continue
        mail = ", ".join(x for x in [pick(r, "mail_addr"), pick(r, "mail_city"),
                                     " ".join(x for x in [pick(r, "mail_state"), pick(r, "mail_zip")] if x)] if x)
        k = owner_key(name)
        o = owners.setdefault(k, {"owner": full, "parcels": [], "acres": 0.0, "mail": mail, "email": pick(r, "email"),
                                  "email_source": "REcolorado export" if pick(r, "email") else ""})
        o["parcels"].append(f"{pick(r, 'parcel') or '?'} ({pick(r, 'situs') or 'no situs'}; {ac:.2f} ac)")
        o["acres"] += ac
        if not o["mail"] and mail:
            o["mail"] = mail

    if a.emails:
        with open(a.emails, newline="", encoding="utf-8-sig") as f:
            for e in csv.DictReader(f):
                k = owner_key(e.get("owner", ""))
                em = (e.get("email") or "").strip()
                if k in owners and em and not NEVER_RE.search(em):
                    owners[k]["email"] = em
                    owners[k]["email_source"] = (e.get("email_source") or "").strip()

    with out.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["owner", "parcels", "acres", "mailing address", "email", "email source"])
        for o in owners.values():
            w.writerow([o["owner"], "; ".join(o["parcels"]), f"{o['acres']:.2f}", o["mail"], o["email"], o["email_source"]])

    mail_list = outdir / "mail-list.csv"
    with mail_list.open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["owner", "mailing address", "parcels"])
        for o in owners.values():
            if not o["email"]:
                w.writerow([o["owner"], o["mail"], len(o["parcels"])])

    kept_parcels = sum(len(o["parcels"]) for o in owners.values())
    with_email = sum(1 for o in owners.values() if o["email"])
    print(f"Parcels in export:        {total}")
    for k, v in dropped.items():
        print(f"  dropped {k}: {v}")
    print(f"Parcels after cleaning:   {kept_parcels}")
    print(f"Owners after merging:     {len(owners)}")
    print(f"Owners with an email:     {with_email}")
    print(f"Owners for postcard list: {len(owners) - with_email}")
    print(f"Wrote {out} and {mail_list}")


if __name__ == "__main__":
    sys.exit(main())
