# Evidence audit tools

Used for the QC audit passes recorded in `docs/qa/audit-followups.md`.

- `audit-brief.txt`: the brief given to each Sonnet auditor (categories A label too strong, B claim cited to a paper that does not contain it, C safety wording, D inconsistent wording; fix in place; validate with `node scripts/build.mjs --check --only <id>`; report counts per category).
- `epmc_ft.py`: reads an open-access full text from Europe PMC and prints only sentences matching your regexes. Needs `www.ebi.ac.uk` on the environment allowlist. It sometimes returns HTTP 500; fall back to the PubMed full-text tool via the PMC id.

Run: `cd /tmp && python3 -I /home/user/physio-explained/docs/qa/audit-tools/epmc_ft.py <PMID> "<regex>"`
