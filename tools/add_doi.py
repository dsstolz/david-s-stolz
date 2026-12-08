#!/usr/bin/env python3
"""
Fill in publication metadata from DOIs.

Usage
    python tools/add_doi.py                      # complete all entries that only have a DOI
    python tools/add_doi.py 10.1234/abc ...      # add new DOIs (URLs like https://doi.org/... work too)
    python tools/add_doi.py --mailto you@uni.edu # identify yourself to Crossref (recommended)

What it does
    For every entry in data/publications.js with a DOI, empty fields are filled
    from Crossref (journal articles, most preprints incl. Research Square,
    PsyArXiv, bioRxiv) or DataCite (Zenodo, OSF, ...):
      title, authors, venue, date, abstract, and a draft "summary"
      (= the first three sentences of the abstract).
    Fields that already have content are NEVER overwritten, so your
    hand-written summaries are safe. Delete a field to have it re-filled.

Only the Python standard library is used.
"""
import html
import json
import pathlib
import re
import sys
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
FILE = ROOT / "data" / "publications.js"
MARK = "window.PUBLICATIONS"
MAILTO = "anonymous@example.org"


def load():
    txt = FILE.read_text(encoding="utf-8")
    i = txt.index(MARK)
    start = txt.index("[", i)
    end = txt.rindex("]")
    return txt[:i], json.loads(txt[start:end + 1])


def save(header, pubs):
    body = json.dumps(pubs, indent=2, ensure_ascii=False)
    FILE.write_text(header + MARK + " = " + body + ";\n", encoding="utf-8")


def norm_doi(s):
    s = (s or "").strip()
    s = re.sub(r"^(https?://)?(dx\.)?doi\.org/", "", s, flags=re.I)
    s = re.sub(r"^doi:\s*", "", s, flags=re.I)
    return s


def get_json(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": f"personal-website-publications/1.0 (mailto:{MAILTO})",
        "Accept": "application/json",
    })
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def clean(text):
    text = re.sub(r"<[^>]+>", " ", text or "")          # JATS/HTML tags
    text = html.unescape(text)
    text = re.sub(r"\s+", " ", text).strip()
    text = re.sub(r"^(abstract|summary)\s*[:.]?\s*", "", text, flags=re.I)
    return text


def first_sentences(text, n=3):
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"“(])", text)
    return " ".join(parts[:n]).strip()


def date_from_parts(parts):
    parts = [p for p in parts if p]
    return "-".join(str(p) if i == 0 else f"{p:02d}" for i, p in enumerate(parts))


def from_crossref(doi):
    m = get_json("https://api.crossref.org/works/" + urllib.parse.quote(doi))["message"]
    authors = []
    for a in m.get("author", []):
        name = " ".join(x for x in (a.get("given"), a.get("family")) if x) or a.get("name", "")
        if name:
            authors.append(name)
    venue = (m.get("container-title") or [""])[0]
    if not venue:
        inst = (m.get("institution") or [{}])[0].get("name", "")
        venue = inst or m.get("publisher", "")
        if m.get("type") == "posted-content" and venue:
            venue += " (preprint)"
    date = ""
    for k in ("published-online", "published-print", "posted", "issued", "created"):
        dp = (m.get(k) or {}).get("date-parts")
        if dp and dp[0] and dp[0][0]:
            date = date_from_parts(dp[0])
            break
    return {
        "title": clean(" ".join(m.get("title") or [])),
        "authors": authors,
        "venue": venue,
        "date": date,
        "abstract": clean(m.get("abstract", "")),
    }


def from_datacite(doi):
    a = get_json("https://api.datacite.org/dois/" + urllib.parse.quote(doi))["data"]["attributes"]
    authors = []
    for c in a.get("creators", []):
        if c.get("givenName"):
            authors.append(f"{c['givenName']} {c.get('familyName', '')}".strip())
        elif c.get("name"):
            authors.append(c["name"])
    date = str(a.get("publicationYear") or "")
    for d in a.get("dates", []):
        if d.get("dateType") == "Issued" and d.get("date"):
            date = d["date"][:10]
    abstract = ""
    for d in a.get("descriptions", []):
        if d.get("descriptionType") == "Abstract":
            abstract = clean(d.get("description", ""))
            break
    pub = a.get("publisher", "")
    if isinstance(pub, dict):
        pub = pub.get("name", "")
    return {
        "title": clean((a.get("titles") or [{}])[0].get("title", "")),
        "authors": authors,
        "venue": pub,
        "date": date,
        "abstract": abstract,
    }


def enrich(p):
    doi = norm_doi(p.get("doi"))
    if not doi:
        return False
    p["doi"] = doi
    wanted = ("title", "authors", "venue", "date", "summary")
    if all(p.get(k) for k in wanted):
        return False
    meta = None
    for fetch in (from_crossref, from_datacite):
        try:
            meta = fetch(doi)
            break
        except Exception as e:  # network error, 404, ...
            print(f"  {fetch.__name__} failed for {doi}: {e}", file=sys.stderr)
    if not meta:
        return False
    changed = False
    for k in ("title", "authors", "venue", "date", "abstract"):
        if not p.get(k) and meta.get(k):
            p[k] = meta[k]
            changed = True
    if not p.get("summary") and p.get("abstract"):
        p["summary"] = first_sentences(p["abstract"])
        p["summary_auto"] = True   # reminder: draft summary, edit by hand
        changed = True
    if changed:
        print(f"  filled: {doi} — {p.get('title', '')[:70]}")
    return changed


def main(argv):
    global MAILTO
    args = list(argv)
    if "--mailto" in args:
        i = args.index("--mailto")
        if i + 1 < len(args) and args[i + 1]:
            MAILTO = args[i + 1]
        del args[i:i + 2]

    header, pubs = load()
    have = {norm_doi(p.get("doi")).lower() for p in pubs if p.get("doi")}
    for raw in args:
        d = norm_doi(raw)
        if d and d.lower() not in have:
            pubs.insert(0, {"doi": d})
            have.add(d.lower())
            print(f"added {d}")

    changed = any([enrich(p) for p in pubs])
    if changed or args:
        save(header, pubs)
        print("data/publications.js updated")
    else:
        print("nothing to do")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
