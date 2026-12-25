# Expansion plan: neurological, cardiorespiratory and hospital conditions

Requested by the site owner on 2026-12-24. This file is the running log: whoever resumes the work starts here.

**Ask:** a drop-down at the top of the site for the kind of condition; a neurological section (vestibular, migraine, concussion, headache, stroke…);
a cardiovascular section (all heart and lung conditions); every hospital condition physiotherapists are involved in; the same standards
and system as the first 131 pages (writers, evidence audit, 3-D animations); continue until finished and all checks have run.

## Scope
`content/catalogue.json` is the list. Every entry has `categories` (first = main tab). New pages: agents N1–N12 (neurological), C1–C12 (heart, lungs, vessels; C12 also writes four fractures seen on wards), H1–H7 (hospital).
The 37 other unwritten musculoskeletal pages are NOT part of this request.

## Steps
- [x] Contract: categories, regions, `safety` schema, scenes, tissues, poses, props, validator, `docs/MEDICAL_BRIEF.md`
- [ ] Engine: E1 body scenes · E2 brain, nerve and surgical scenes · E3 close-up actions · E4 heart and lung tissues · E5 nervous-system tissues · E6 poses, props, ward · E7 other tissues
- [ ] Platform: header drop-down, category filter and landing pages, home, search, labels, `safety` section
- [ ] Writers: 31 batches (see catalogue `agent`; a page is done when its file exists and `node scripts/build.mjs --check --only <id>` has no errors)
- [ ] Evidence audit of every new page: numbers against the cited abstracts, PMIDs, `safety` thresholds
- [ ] Look at every new animation (`tools/render-anim.mjs`), fix, check on phone width
- [ ] Glossary, body map/healing links, docs, About page counts
- [ ] `npm run validate`, `npm run build`, `tools/scan-render.sh k/4`, `tests/smoke.mjs --part k/4`; push to `claude/epic-hopper-mso73t` and `claude/physio-explained-site`
- [ ] Delete the hourly restart task and report

## Log
- 2026-12-24: engine E1–E7, platform P1 and first writers launched
- 2026-12-24: usage limit stopped all 16 agents; checkpoint committed (11 new pages, part of menu, search, stroke/alveolus/wasting tissues, neuro scene baker); agents resumed after 09:00 UTC
- 2026-12-24: N7 written; audits use docs/AUDIT_BRIEF.md (log each audited batch here)
- 2026-12-24: written N1 N3 N6 N7 C1 C5 C7 (audits running); writing N2 N4 N5 N8 C2 C6 C8 C9; not started N9-N12 C3 C4 C10-C12 H1-H7. No micro phase by design: PPPD, breathing-pattern-disorder, inducible-laryngeal-obstruction
- Audited: N7 (clinician points go in docs/CLINICIAN_REVIEW.md)
- 2026-12-24 14:40 UTC: second usage-limit stop. RULE: run about 10 agents at a time, resume before starting new ones (each stop re-reads whole contexts). Queue order: P1 E3 E6 E1, audits N1 C1 C5, writers N2 C2 N8; then E2 E4 E5 E7, audits N3 N6 C7 C9, writers N4 N5 N9 C6 C8 C10; then not started: N10-N12 C3 C4 C11 C12 H1-H7.
- Audited: C5
- Audited: C1; P1 done (menu, category pages)
- Audited: N1. BPPV, cervicogenic dizziness, concussion, PPCS, cervicogenic headache moved to vestibular/brain/headache groups
- Audited: N6, N3 (24 pages total)
- Audited: C7 (28 pages total)
- Written: N2 (audit running)
- Written: C2 (audit running)
- Audited: N2, C9 (36 pages). C2 audit edits did not reach disk (3 of 4 pages): sent back. Orchestrator now greps every claimed fix.
- Written: N8 (audit running). Still queued: resume N4 N5; then N10-N12 C3 C4 C11 C12 H1-H7
- Audited: C2 (40 pages). Engine E4, E6 done.
- 2026-12-24 19:40 UTC: third limit stop. Resumed E1 E2 E3 E5 E6 E7, audit N8, writers C6 C8 N9; queued: C10 N5 N4, then audits C6 C8 C9.. as written
- Audited: N8 (44 pages)
- Written: C6 (audit running); resumed C10 N4
- Written: N9 (audit running); E6 done incl. patient variety (wired via anim.person = page id); resumed N5
- Audited: C6 (48 pages). H1 started
- Written: C8 (audit running); H3 started
- E7 done (all 8 tissues); H5 started
- Audited: N9 (52 pages). Running: E1 E2 E3 E5, C10 N4 N5 H1 H3 H5, audit C8. Next writers: N10 N11 N12 C3 C4 C11 C12 H2 H4 H6 H7
- E2 done (all 11 scenes). Trapezius name swap in cervical-sagittal/shoulder-girdle being checked
- Audited: C8 (56 pages). Written: C10 N4 N5 (audits running). E5 done. Trapezius swap fixed and both scenes re-baked. Variants added: brain-ischaemia haemorrhage, neuromuscular-junction antibody/botulinum, vestibular-hair-cell nerve
- Running: E1 E3, writers H1 H3 H5 N10 N11 C3. Next writers: N12 C4 C11 C12 H2 H4 H6 H7
- Audited: N4 (60 pages). H4 started
- Audited: C10 (64 pages). C11 started
- Audited: N5 (68 pages)
- 2026-12-25 00:40 UTC: fourth limit stop. Resumed E1 E3, writers H1 H3 H4 H5 N10 N11 C3 C11. Then: N12 C4 C12 H2 H6 H7, and audits of each
- Written: H1 H3 (audits running); H2 started
### Visual fixes to do in the final animation pass
- total-knee-replacement 31 s: "Worn medial side" points at bare cut bone; show the worn surface first, then the cuts
- frailty-falls 21 s: the falling person passes through the chair; move the chair clear or start further forward
- delirium 12 s: walking frame overlaps bed side and legs before standing
- cerebral-palsy: white matter injury hardly visible beside the ventricles; "Early white matter injury" label should sit on it
- heart-failure: "Congested lung veins" / "Pressure backs up" anchors point at right side
- Audited: H3 (72 pages). H6 started
- Written: C3 (audit running); C4 started
- Written: N10 (audit running); N12 started
- Written: H5 (audit running); C12 started. Only H7 not started
- Audited: H1 (76 pages). H7 started (last writer batch)
- E3 done (close-up actions, 9 page fixes); docs ANIMATION_DSL §1.3
- E1 done (all 7 scenes): all builders finished. Written: N11 (audit running). QA1 (heart, lungs, vessels animations) running; QA2 (brain, headache, vestibular, spinal-cord, nerve-muscle) and QA3 (critical-care, surgery, medical) to follow
- Audited: C3 (80 pages)
- Audited: H5 (84 pages). QA2 running
- Written: H4 (audit running)
- Audited: N10 (88 pages). QA3 (hospital animations) started
- Written: C11 (audit running)
- Written: H2 (audit running). Still writing: C4 C12 H6 H7 N12
- 2026-12-25 05:40 UTC: fifth limit stop. Resumed audits H2 C11 H4 N11, writers C4 C12 H6 H7 N12, QA1 QA2 QA3. Unwritten: tibia-fibula-shaft-fracture, cancer-related-fatigue, septic-arthritis-osteomyelitis, end-of-life-care
- Audited: H4 (92 pages). Written: N12 (audit running)
- Written: C4 (audit running); glossary terms being added
- Audited: N11 (96 pages)
- Audited: C11 (100 pages)
- Written: C12 (audit running). Glossary 157 → 246 terms
- Written: H6 (audit running)
- Audited: N12 (104 pages)
- Audited: H2 (108 pages). All 124 written; H7 audit running
- Audited: C4 (112 pages)
- Audited: C12 (116 pages)
- Audited: H7 (120 pages)
- Audited: H6. ALL 124 new pages evidence-checked. Left: QA1-3 animation checks, full smoke, scan-render, performance, docs, final push to both branches
- QA3 done (32 hospital pages). E8 builder: vertebral wedge, comminuted femur, skin layers, tracheostomy tube, bed pivot, anchors
- QA1 done (44 pages). E9 builder: mitral jet, infant, cavity, lobectomy vessels, aortic wall split, pulmonary artery narrowing, sternotomy/graft. Smoke 269 routes 0 failures at 05:5x UTC 25 Dec (re-run at end)
- QA2 done (53 pages): all animation page checks complete. E10 builder: nerve demyelination variants, dissection cell view, inclusions, poses. Then: final view, full smoke, scan-render, docs, push both branches
- 2026-12-25 10:40 UTC: sixth limit stop. Resumed E8, E9, E10 (their part-done work committed)
- E8 done and viewed: vertebral wedge (thoracic-sagittal scene), comminuted shafts, skin, tracheostomy tube, log-roll, joint replacement order. Waiting: E9, E10
- E10 done and viewed. Only E9 (heart/lung) still building; then rebuild data, smoke, scan-render, regression against old pages, push both branches, delete timer
- E9 done and viewed. ALL builders finished. Final checks running: smoke, scan-render
- 2026-12-25: ALL DONE. Smoke 269 routes 0 failures; 255 animations drawn, 0 errors; pushed to both branches; timer deleted. Not done: 37 unwritten older musculoskeletal pages, clinician review
