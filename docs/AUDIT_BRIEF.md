# Evidence audit brief (one writer batch per auditor)
You did not write these pages: assume there are errors. Your pages are the entries in `content/catalogue.json` whose `agent` is the batch code you were given. Edit only those content files (and append to `docs/REQUESTS.md`). Never run git or a browser.
1. **References:** fetch every PMID with PubMed `get_article_metadata`. Title, authors, journal, year, DOI must match; check for retraction. Remove or replace what does not match.
2. **Claims:** for every sentence with an `[rN]` marker, compare number, population, comparator, direction, time point and strength with the abstract (or full text through PubMed Central if open). Fix or soften what is not supported; never leave a number the source does not give. Search for a better source only where a key claim fails.
3. **Safety (highest priority):** `safety`, red flags, contraindications, stop criteria, precautions, doses, urgency. Each threshold cited or plainly labelled as a common convention to be set by local policy. Look for dangerous omissions, not just errors: what could a physiotherapist do after reading this page that would harm someone? Current guidelines take precedence over older trials.
4. **Clinical sense:** diagnosis criteria, differentials, drug effects relevant to exercise, consistency between sections, urgency level in line with the condition, animation captions and phase order true to the disease and to the text.
5. Australian/British spelling, plain clinical English, no filler.
Validate each with `node scripts/build.mjs --check --only <id>`: 0 errors.
Report under 200 words: per page, claims checked, claims changed (list the important ones), what remains uncertain and needs a clinician.

## Prove the edits are saved (added after one audit reported fixes that never reached disk)
- Several agents share the scratchpad and `/tmp`: keep helper scripts only in your own folder, `/tmp/audit-<batch>/`, and prefer the Edit tool.
- Before reporting, run `git diff --stat -- <your files>` (read-only) and grep each important fix in the file. Report only what that shows, with the added/removed line counts per page. Files not committed yet do not appear in the diff: grep them.
