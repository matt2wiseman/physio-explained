#!/usr/bin/env python3
"""Usage: epmc_ft.py PMID REGEX [REGEX ...]
Looks the PMID up in Europe PMC; if an open-access full text exists, prints only sentences
matching any REGEX (case-insensitive) with their section. Prints OA status otherwise.
Uses only the Europe PMC REST API. No contact details are sent."""
import sys, re, json, urllib.request, xml.etree.ElementTree as ET
B = "https://www.ebi.ac.uk/europepmc/webservices/rest/"
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "physio-explained-qc"}), timeout=30) as r:
        return r.read()
pmid, pats = sys.argv[1], [re.compile(p, re.I) for p in sys.argv[2:]]
res = json.loads(get(B + f"search?query=EXT_ID:{pmid}%20AND%20SRC:MED&format=json&resultType=core"))["resultList"]["result"]
if not res: sys.exit(f"{pmid}: not found in Europe PMC")
r = res[0]; pmc = r.get("pmcid")
print(f"{pmid} | {r.get('title','')[:70]} | pmcid={pmc} | OA={r.get('isOpenAccess')} | inEPMC={r.get('inEPMC')}")
if not pmc or r.get("inEPMC") != "Y" and r.get("isOpenAccess") != "Y":
    sys.exit("NO OPEN FULL TEXT: abstract only")
try: root = ET.fromstring(get(B + f"{pmc}/fullTextXML"))
except Exception as e: sys.exit(f"full text fetch failed: {e}")
def txt(e): return re.sub(r"\s+", " ", "".join(e.itertext())).strip()
n = 0
for sec in root.iter("sec"):
    title = txt(sec.find("title")) if sec.find("title") is not None else ""
    for p in sec.findall("p"):
        for s in re.split(r"(?<=[.!?])\s+(?=[A-Z(])", txt(p)):
            if any(x.search(s) for x in pats):
                n += 1; print(f"[{title[:30]}] {s[:800]}")
print(f"-- {n} matching sentences")
