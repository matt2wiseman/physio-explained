# Writer brief: neurological, cardiorespiratory and hospital conditions

Read `docs/WRITER_BRIEF.md` first; all of it applies (PubMed-verified references, no invented numbers, criteria-based rehab, validation).
This page adds what differs for conditions that are not injuries. Read as examples: `content/injuries/knee/acl-rupture.js` (depth and structure) and `content/injuries/brain/concussion.js` (a neurological page).

## How to fill injury fields for a condition
- `mechanism` = how the condition develops and what the onset looks like. `sequence` = onset and progression in order. `variants` = subtypes.
- `anatomy`, `pathophysiology` = the organ, the cells and the whole-body effects. `muscles` = weakness, spasticity, wasting, respiratory muscles, as relevant.
- `grading` = the accepted severity scale (NIHSS bands, Hoehn & Yahr, GOLD, NYHA, ASIA, GMFCS, Fontaine…), or null.
- `timeframes.healing` = phases of the illness or recovery in days (long-term conditions: use disease phases or the phases of a rehabilitation course and say so in the summary). `milestones` likewise.
- `timeframes.returnToSport` and `returnToSport` = return to activity, work, driving (say "follow local licensing rules") and participation; for progressive or palliative conditions, the goals that replace it. Never promise recovery that the evidence does not support.
- `assessment` = the physiotherapist's assessment across settings: ward/ICU, inpatient rehabilitation and community. `palpation`, `rangeOfMotion`, `strength` need ≥ 1 real item each (e.g. chest expansion on palpation, tone, MRC sum score). `specialTests` = condition-specific bedside tests and measures. `imaging` includes key investigations (ECG, echo, bloods, ABG, lung function, CT, MRI).
- `management.medical` = what the medical team does and what it means for physiotherapy. `management.physio` = interventions with honest evidence labels, including things shown NOT to work or to harm (e.g. very early high-dose mobilisation after stroke; routine chest physiotherapy in bronchiolitis or uncomplicated pneumonia; graded exercise therapy prescribed as fixed incremental exercise in ME/CFS).
- `rehab.stages` = acute/hospital → early rehabilitation → community → long-term self-management. Real dosages with intensity prescribed the way the field does it (Borg/RPE, % heart-rate reserve, talk test). Frailer patients: assistance level and equipment.
- `safety` is REQUIRED: `beforeTreatment`, `stopCriteria`, `precautions`. Thresholds must be cited or worded "(clinical convention; follow local policy)". Think: blood pressure limits, SpO2 targets, INR/platelets/DVT status, lines and drains, sternal or surgical precautions, seizure, autonomic dysreflexia, dysphagia, infection control, glucose, falls.
- `redFlags` = deterioration and emergencies, with the action (e.g. "call an ambulance", "activate the rapid response team"). `urgency` = the condition at first presentation.
- `sports` may be []. `populations` = who gets it.
- Guidelines first: Australian Stroke Foundation, NICE, ESC/ESH, AHA/ASA, ERS/ATS, GOLD, GINA, BTS, TSANZ, SCCM, Movement Disorder Society, APTA/ANPT, International Headache Society, Cochrane. Prefer Australian guidance where it exists. Say when practice differs between countries.
- Medicines: name classes and what matters to a physiotherapist (dizziness, bleeding, beta-blocker heart rate, timing around levodopa). No prescribing doses.
- Person-first, respectful wording. No fear language.

## Animation
Four phases as in `docs/ANIMATION_DSL.md`, with ids from `js/anim/catalogue.js` only:
1. `moi`, labelled for example "Onset": what an onlooker would see (sudden arm drop, clutching the chest, stooped shuffle, breathless and leaning forward, lying in bed for days). Use the medical and hospital poses, `kit` "patient" / "patient-older" / "older-adult" / "child", environments "home", "hospital-ward", "icu", "rehab-gym", "road", and props such as "hospital-bed", "walking-frame", "monitor". 5–7 s, 3–6 keyframes, 2–3 captions, 1–2 `forces` or `highlights` only where they teach something. No falls for drama if falling is not how it presents. When a pose uses a bed, include the `hospital-bed` prop with no x/y.
2. `zoom` to the body target nearest the organ ("head", "chest", "abdomen", "lowBack", "calfR"…).
3. `closeup`: one of the organ scenes ("heart-anterior", "heart-chambers", "lungs-anterior", "upper-airway", "brain-lateral", "brain-deep", "brain-base", "head-trigeminal", "face-nerve", "spinal-cord", "leg-vessels", "residual-limb", "skin-layers", "abdomen-anterior", "hip-replacement", "knee-replacement", "axilla-lymph") or an existing scene if it fits better. Tell the true sequence (plaque → clot → muscle turns pale and stops contracting). Label structures as they act; keep ≤ 4 labels visible.
   Parameters: every medical action takes `t`, `target`, `do`, optional `at` (anchor), `amount` 0–1 (default .7) and `dur` seconds. Continuous ones (`beat`, `breathe`, `fibrillate`, `fire`, `flow`) run from `t` until `reset` or the end.
4. `micro`: the matching tissue and stages in natural order, 3–6 stages, ending with what treatment or rehabilitation does where a stage shows it.
In the brain scenes the LEFT hemisphere is affected so the RIGHT side of the body is weak, matching the poses.
Captions carry the teaching: one plain sentence each, ≤ 110 characters, no numbers unless they are cited on the page.
The new scenes and tissues are being built while you write, so `tools/render-anim.mjs` may show a placeholder for them: validate only; the orchestrator checks the pictures.

## Meta
`meta: { lastReviewed: "2026-12", team: "<your code>" }`.

## Working order for a writer batch
Your four conditions are the entries in `content/catalogue.json` whose `agent` is your code. For each: research (PubMed, `get_article_metadata` for every paper cited), write the complete file `content/injuries/<region>/<id>.js`, validate with `node scripts/build.mjs --check --only <id>`, fix everything, then start the next. If a file already exists and validates, skip it; if it exists but is incomplete, finish it. Never invent a reference; if PubMed tools stop responding, save what is verified and report. Do not run a browser or git. Do not edit the catalogue or any other file except appending to `docs/REQUESTS.md`.
Before finishing each file, re-read it once as an auditor: every number with a marker must be in that paper's abstract or full text you actually read; every `safety` threshold is cited or labelled as a convention; captions match the text; the page says what a physiotherapist does on a ward, in rehabilitation and at home.
Report under 200 words: ids done, references per id, claims you could not trace, anything clinically uncertain.
Agents share the scratchpad and `/tmp`: keep helper scripts only in your own folder `/tmp/<your batch code>/`. Before reporting, confirm on disk that each file contains your final text.
