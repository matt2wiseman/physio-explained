export default {
  id: "chronic-kidney-disease",
  name: "Chronic kidney disease and dialysis",
  shortName: "Kidney disease & dialysis",
  aka: ["CKD", "chronic renal failure", "kidney failure", "end-stage kidney disease", "haemodialysis", "peritoneal dialysis"],
  region: "medical",
  tissues: ["kidney", "muscle"],
  onset: "gradual",
  mechanismType: ["metabolic", "vascular", "degenerative"],
  populations: ["people with diabetes", "people with high blood pressure", "older adults", "Aboriginal and Torres Strait Islander peoples", "people on dialysis or with a kidney transplant"],
  sports: [],
  urgency: "routine",
  summary: "Long-term loss of kidney function, with muscle wasting, fatigue and high heart risk. Exercise is encouraged at all stages, including during haemodialysis; protect the access arm and check potassium, fluid and BP.",
  keyFacts: [
    { label: "How common", value: "Global prevalence about 9.1% (697.5 million cases) in 2017" },
    { label: "Exercise target", value: "150 minutes a week of moderate activity, or 75 vigorous, built up gradually" },
    { label: "On dialysis", value: "Exercise during or between sessions; the UK guideline suggests moderate intensity, RPE 12–14 on dialysis" },
    { label: "Access arm", value: "No BP cuff, needles or compression on a fistula arm (clinical convention)" },
    { label: "Higher-risk time", value: "The day after the long 2-day break between haemodialysis sessions" }
  ],
  overview: "Chronic kidney disease (CKD) is a lasting abnormality of kidney structure or function. It is staged by filtration rate and albumin in the urine using the KDIGO system [r1]. Some people progress to kidney failure needing dialysis or a transplant.\n\nPeople with CKD lose muscle and fitness [r2], and have a high risk of heart disease [r3]. Physical activity is recommended for people not on dialysis who have no contraindications and stable comorbidities, and is encouraged during haemodialysis and after transplant [r4].\n\nPhysiotherapists work with these people in wards, dialysis units, outpatient rehabilitation and at home.",

  epidemiology: {
    text: "In 2017 an estimated 697.5 million people had CKD (global prevalence 9.1%) and 1.2 million died of it; a further 1.4 million cardiovascular deaths were attributed to impaired kidney function. Diabetic kidney disease accounted for almost a third of disability-adjusted life years from CKD [r3].",
    riskFactors: {
      intrinsic: ["Diabetes", "High blood pressure", "Older age", "Family history and some ethnic backgrounds", "Previous acute kidney injury"],
      extrinsic: ["Regular use of anti-inflammatory drugs (NSAIDs) and some other medicines (modifiable)", "Smoking (modifiable)", "Obesity and inactivity (modifiable)", "Limited access to health care"]
    }
  },

  mechanism: {
    summary: "Diabetes, high blood pressure, glomerular disease and other causes destroy nephrons. The remaining nephrons filter harder and scar in turn. As function falls, fluid, potassium, acid and wastes accumulate, and anaemia and bone-mineral disorder develop.",
    sequence: [
      "Injury to glomeruli or tubules.",
      "Surviving nephrons hyperfilter.",
      "Filters thicken and scar; albumin leaks into urine.",
      "Filtration rate falls, often without symptoms.",
      "Acidosis, anaemia, mineral disorder and fluid overload appear.",
      "Fatigue, weakness and reduced activity set in.",
      "Kidney failure may need dialysis, transplant or conservative kidney care."
    ],
    variants: [
      { name: "Haemodialysis", description: "Usually three sessions a week through an arteriovenous fistula, graft or catheter." },
      { name: "Peritoneal dialysis", description: "Fluid in the abdomen acts across the peritoneum, at home, through a catheter." },
      { name: "Kidney transplant", description: "Needs lifelong immunosuppression; the graft sits in the lower abdomen." },
      { name: "Conservative kidney care", description: "Symptom-focused care without dialysis." }
    ]
  },

  anatomy: {
    text: "Each kidney has many nephrons: a glomerulus that filters blood and a tubule that returns water and salts. The kidneys also control blood pressure, acid and potassium balance, make erythropoietin and activate vitamin D.",
    structures: [
      { name: "Glomerulus", role: "Filters plasma" },
      { name: "Renal tubules", role: "Reabsorb water and salts and secrete potassium and acid" },
      { name: "Renal arteries", role: "Supply a large share of cardiac output" },
      { name: "Endocrine cells", role: "Erythropoietin, renin and vitamin D activation" },
      { name: "Skeletal muscle", role: "Main body protein store affected by CKD" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Loss of nephrons is followed by scarring of glomeruli and the surrounding tissue. Muscle protein breakdown is driven by metabolic acidosis, impaired insulin signalling, inflammation and higher angiotensin II, through the ubiquitin–proteasome system, caspase-3, lysosomes and myostatin [r2].\n\nNo reliable method yet prevents this wasting completely [r2], so exercise is one part of care alongside medical and nutritional management.",
    structures: [
      { name: "Kidneys", effect: "Scarring and shrinkage; less filtration and hormone production" },
      { name: "Heart and arteries", effect: "Left ventricular hypertrophy, vascular calcification, arrhythmia" },
      { name: "Bone", effect: "Mineral and bone disorder with fracture risk and bone pain" },
      { name: "Peripheral nerves", effect: "Uraemic neuropathy, restless legs, cramps" }
    ],
    muscles: [
      { name: "Lower limb extensors", effect: "Wasting and weakness that limit standing and walking [r2]" },
      { name: "Proximal muscles", effect: "Weakness with mineral disorder or steroid treatment" },
      { name: "Trunk and respiratory muscles", effect: "Deconditioning and breathlessness with fluid overload" }
    ],
    cellular: [
      { phase: "Nephron injury", timing: "Months to years", description: "Damage to filters and tubules." },
      { phase: "Compensation", timing: "Years", description: "Remaining nephrons work harder." },
      { phase: "Fibrosis", timing: "Progressive", description: "Scar replaces working tissue." },
      { phase: "Uraemic catabolism", timing: "Advanced disease", description: "Protein breakdown outstrips synthesis [r2]." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Hypertension, fluid overload, high risk of cardiac events" },
      { system: "Blood", effect: "Anaemia and fatigue; bleeding tendency" },
      { system: "Musculoskeletal", effect: "Wasting, bone disease, tendon rupture risk" },
      { system: "Nervous", effect: "Neuropathy, cognitive change, sleep disturbance" },
      { system: "Psychological", effect: "Depression and treatment burden" }
    ]
  },

  grading: {
    system: "KDIGO staging by estimated glomerular filtration rate (GFR, mL/min/1.73 m²) and albuminuria (A1–A3) [r1]",
    grades: [
      { grade: "G1–G2", description: "GFR 90 or above (G1) or 60–89 (G2), with markers of kidney damage." },
      { grade: "G3a–G3b", description: "GFR 45–59 or 30–44." },
      { grade: "G4", description: "GFR 15–29." },
      { grade: "G5", description: "GFR below 15, or on dialysis: kidney failure." }
    ]
  },

  timeframes: {
    summary: "A long-term condition with no healing phase. The periods below describe a rehabilitation course.",
    healing: [
      { phase: "Screening and baseline", startDay: 0, endDay: 14, description: "Medical clearance, bloods, BP and function measures." },
      { phase: "Build activity", startDay: 14, endDay: 90, description: "Aerobic and strength work progress." },
      { phase: "Consolidate", startDay: 90, endDay: 180, description: "Targets approached; reassess function." },
      { phase: "Maintain", startDay: 180, endDay: 1825, description: "Lifelong activity, adjusted for dialysis, transplant and illness." }
    ],
    milestones: [
      { label: "Baseline tests", day: 7 },
      { label: "Function review", day: 90 },
      { label: "Six-month review", day: 180 }
    ],
    returnToSport: "Activity, work and travel are adapted around treatment; contact sport after kidney transplant needs specialist advice [r4]."
  },

  clinicalPresentation: {
    symptoms: ["Often none until late", "Fatigue and low exercise tolerance", "Breathlessness and swelling", "Cramps, itch, restless legs, nausea", "Post-dialysis exhaustion"],
    signs: ["Raised creatinine, low eGFR, albuminuria", "High blood pressure", "Oedema", "Pallor from anaemia", "Fistula with thrill in the arm, or a dialysis catheter"]
  },

  assessment: {
    subjective: [
      "Stage, dialysis type and days, access site, dry weight, transplant history.",
      "How the last session went: hypotension, cramps, missed or shortened sessions.",
      "Recent potassium, haemoglobin and glucose; diabetes medicines.",
      "Chest pain, breathlessness lying flat, palpitations, fainting.",
      "Falls, fractures, bone pain, activity level and goals."
    ],
    observation: ["Breathing, oedema and colour", "Access site dressing, redness or swelling", "Gait, posture, muscle bulk"],
    palpation: ["Fistula thrill (ask the person or renal nurse to check)", "Peripheral oedema", "Foot pulses and temperature if diabetic"],
    rangeOfMotion: ["Ankle, knee and hip range", "Shoulder range after long sitting with a fixed access arm"],
    strength: ["Sit-to-stand", "Grip strength in the non-access arm (access arm only if cleared)", "Quadriceps strength"],
    neuro: ["Sensation and reflexes for neuropathy", "Balance"],
    functional: ["6-minute walk test", "5-times or 60-second sit-to-stand", "Timed Up and Go"],
    specialTests: [
      { name: "Blood pressure and heart rate", purpose: "Fitness to exercise", procedure: "Measure on the non-access arm before, during and after.", positive: "Resting systolic above 200 or diastolic above 110 mm Hg, or symptomatic hypo- or hypertension", refs: ["r4"] },
      { name: "Fluid check", purpose: "Fluid overload", procedure: "Weight against dry weight, oedema, breathlessness lying flat.", positive: "Large interdialytic gain or new breathlessness (clinical convention)", refs: [] },
      { name: "Blood results", purpose: "Electrolytes and anaemia", procedure: "Review latest potassium, haemoglobin, phosphate and glucose.", positive: "Results outside local exercise limits (follow local policy)", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "6-minute walk test", use: "Walking capacity [r8]" },
      { name: "Sit-to-stand (5 reps or 60 s)", use: "Leg strength" },
      { name: "Kidney Disease Quality of Life (KDQOL)", use: "Quality of life" },
      { name: "Timed Up and Go", use: "Mobility and falls risk" }
    ],
    imaging: [
      { modality: "Blood and urine tests", indication: "Diagnosis and monitoring", findings: "eGFR, albumin-to-creatinine ratio, potassium, haemoglobin" },
      { modality: "Renal ultrasound", indication: "Medical work-up", findings: "Kidney size, obstruction" },
      { modality: "ECG", indication: "High potassium, palpitations or cardiac symptoms", findings: "Potassium-related changes or arrhythmia" }
    ]
  },

  differentials: [
    { name: "Acute kidney injury", distinguishing: "Recent rapid rise in creatinine, often with acute illness." },
    { name: "Heart failure", id: "heart-failure", distinguishing: "Breathlessness and oedema from cardiac dysfunction; can coexist." },
    { name: "Hospital-associated deconditioning", id: "hospital-associated-deconditioning", distinguishing: "Weakness that follows low activity in hospital." },
    { name: "Sarcopenia of ageing", id: "sarcopenia", distinguishing: "Low muscle strength and mass without major kidney disease." },
    { name: "Peripheral arterial disease", id: "peripheral-arterial-disease", distinguishing: "Exertional calf pain and weak pulses." }
  ],
  redFlags: [
    "Chest pain, collapse, new irregular pulse or sudden severe weakness (possible high potassium or cardiac event): call the rapid response team or an ambulance.",
    "Breathlessness at rest or lying flat, or pink frothy sputum (fluid overload): emergency.",
    "Bleeding from a fistula or catheter: apply firm direct pressure and call an ambulance.",
    "Lost fistula thrill, a cold, painful or numb hand, or a swelling over the fistula with thin, shiny or broken skin: same-day renal or vascular review.",
    "Dialysis catheter pulled out or damaged: apply firm pressure to the site and call an ambulance.",
    "Fever, rigors or a red, discharging catheter or exit site, or cloudy peritoneal fluid: urgent renal review for infection."
  ],

  management: {
    principles: "Exercise is planned with the renal team around blood results, blood pressure, fluid status, access and dialysis times. Start low, progress slowly, and combine intradialytic work with activity on other days [r4].",
    medical: [
      { name: "Blood pressure, glucose and kidney-protective medicines", description: "Nephrology care to slow progression and reduce heart risk, following KDIGO [r1]. Physio: watch for dizziness and hypoglycaemia.", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Potassium management", description: "Dietary advice, dialysis and medicines. Recent thinking favours healthy eating patterns over blanket restriction, individualised by the renal team [r9].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r9"] },
      { name: "Anaemia and mineral-bone treatment", description: "Affects energy, fracture risk and exercise tolerance.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Dialysis or transplant", description: "Kidney replacement therapy, or conservative care by shared decision.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Combined aerobic and strength training (not on dialysis)", description: "Improves physical function; guideline recommended [r4]. Regular exercise improved fitness, walking capacity, blood pressure and quality of life in a Cochrane review of 45 studies [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r5"] },
      { name: "Intradialytic exercise for fitness", description: "Cycling with or without resistance work, mostly studied after at least 3 months on haemodialysis [r6]. A meta-analysis found better dialysis adequacy, peak oxygen uptake, depression and physical quality of life, with no difference in adverse events [r6].", evidence: "moderate", recommendation: "recommended", refs: ["r6", "r4"] },
      { name: "Intradialytic cycling as a sole fix for quality of life", description: "The PEDAL trial (335 baseline, 243 at 6 months) found no significant gain in physical quality of life; adherence was very poor [r7]. Set realistic goals and add strength work and home activity.", evidence: "conflicting", recommendation: "consider", refs: ["r7"] },
      { name: "Home walking programme on dialysis", description: "In the EXCITE trial, walking distance gained at 6 months (+36 m vs control) was maintained at 18 months [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r8"] },
      { name: "Kidney transplant recipients", description: "Aerobic and resistance training at least 3 times a week if no contraindications; avoid trauma to the graft [r4].", evidence: "limited", recommendation: "recommended", refs: ["r4"] },
      { name: "Light lifting with a mature fistula arm", description: "In one trial follow-up, lifting objects under 6 lb (about 2.7 kg) did not harm fistula patency at 6 months [r11]. Heavier loads and new access need surgeon or renal clearance (clinical convention).", evidence: "limited", recommendation: "consider", refs: ["r11"] }
    ],
    education: [
      "Some activity is better than none; build up slowly.",
      "Protect your fistula arm from pressure and tight clothing, but keep using it as advised.",
      "Tell staff about chest pain, palpitations, sudden weakness or breathlessness.",
      "Cycling during dialysis helps, but also move on non-dialysis days.",
      "Newly started on dialysis does not mean bed rest: ask your renal team which everyday activity and exercise to start with.",
      "Do not exercise if you have a fever or feel unwell."
    ]
  },

  rehab: {
    overview: "Use rating of perceived exertion (RPE 6–20 scale) to guide effort. For dialysis exercise the UK guideline suggests 12–14 and no higher than 15 [r4]. Check symptoms, BP and recent results each session.",
    stages: [
      {
        name: "Ward or acute illness: keep moving",
        timeframe: "During admission",
        goals: ["Maintain transfers and walking", "Safe plan around dialysis"],
        precautions: ["Stable observations and results first", "Protect access arm and catheter", "Do not exercise with fever or unstable condition [r4]"],
        exercises: [
          { name: "Ankle pumps and heel slides", dosage: "10 reps hourly while awake", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "2 × 5, several times a day", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Assisted walking", dosage: "2 or more short walks a day", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Medically stable", "Walks independently or with an aid"]
      },
      {
        name: "Dialysis unit programme",
        timeframe: "Usually from 3 months on haemodialysis: 12-week build, then ongoing",
        goals: ["At least 30 minutes of activity each session", "Build confidence and adherence"],
        precautions: ["The UK Kidney Association guidance for exercise during dialysis says to avoid it 'less than 3 months after initiation of haemodialysis'; follow this for on-dialysis sessions unless the renal team advises otherwise [r4]", "It is not advice to stay inactive: in the first 3 months keep stable people walking and doing gentle strength work away from the session, as agreed with the renal team (clinical judgement)", "Guideline suggests avoiding the first 30 minutes of treatment [r4]", "Keep the needled arm still"],
        exercises: [
          { name: "Recumbent cycle during dialysis", dosage: "Build to 30 min at RPE 12–14, each session (three times a week) [r4]", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Ankle-weight knee extension", dosage: "2–3 × 10, moderate effort", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Band work for legs and free arm", dosage: "2 × 10–15", figure: { pose: "ex-bed-bridge", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Sessions tolerated without hypotension or cramps", "RPE at a given load falls"]
      },
      {
        name: "Non-dialysis days and community",
        timeframe: "Ongoing",
        goals: ["150 min moderate or 75 min vigorous activity a week [r4]", "Strength and balance at least 2 days [r4]"],
        precautions: ["Allow for post-dialysis fatigue and low BP", "Avoid heavy breath-held lifting with uncontrolled BP"],
        exercises: [
          { name: "Walking", dosage: "Build up to 30 minutes on 5 days", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Squat or sit-to-stand with load", dosage: "2–3 × 8–12, 2 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-ups", dosage: "2 × 8–10 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Balance practice", dosage: "3 × 30 s, 2 days a week", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Weekly target met consistently", "Home plan written and understood"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cleared by the renal team", "Stable blood pressure and results", "Access or graft protection agreed"],
    tests: ["6-minute walk test", "Sit-to-stand"]
  },
  prognosis: "CKD progresses at very different rates. Risk of cardiovascular disease and death rises with falling function [r3]; on haemodialysis, death and cardiovascular admissions were higher on the day after the 2-day break (all-cause mortality 22.1 vs 18.0 per 100 person-years) [r10].",
  prevention: [
    "Control blood pressure and diabetes [r1].",
    "Avoid unnecessary NSAIDs and check medicines with a pharmacist.",
    "Do not smoke; stay active and keep a healthy weight."
  ],
  clinicalPearls: [
    "Ask which arm has the access before wrapping any cuff.",
    "The day after the long weekend break is a time to be cautious with intensity.",
    "A person flat after dialysis may manage well on a non-dialysis day.",
    "Weight gain between sessions plus breathlessness means fluid, not unfitness.",
    "Bone disease and steroids raise fracture and tendon rupture risk: progress loads gradually."
  ],
  related: ["type-2-diabetes", "heart-failure", "sarcopenia", "diabetic-foot-disease", "organ-transplant"],

  safety: {
    beforeTreatment: [
      "Check observations on the non-access arm, how the person feels and the last dialysis record [r4].",
      "Review potassium, haemoglobin and glucose; hold exercise and ask the renal team if potassium is above the local limit, often about 6.0 mmol/L, or below the normal range, or a session was missed (clinical convention; follow local policy). A potassium of 6.5 mmol/L or more, or a raised level with weakness, palpitations or ECG change, needs urgent medical action (clinical convention).",
      "Haemodialysis less than 3 months: do not start exercise during dialysis sessions without renal team agreement [r4]; gentle activity away from sessions is planned individually (clinical judgement).",
      "Check fluid status against dry weight and breathlessness lying flat, and ask about the fluid allowance before offering drinks (clinical convention).",
      "Identify fistula, graft, catheter or peritoneal catheter and any recent access surgery.",
      "Confirm no fever, infection, recent (within 2 weeks) heart attack, undiagnosed chest pain or unstable heart disease [r4].",
      "If on insulin or sulfonylureas, check glucose; dialysis can lower it (clinical convention)."
    ],
    stopCriteria: [
      "Chest pain, dizziness or light-headedness, altered consciousness, severe breathlessness, overheating, pain or excessive fatigue [r4].",
      "Symptomatic hypotension or hypertension, or RPE above 15 during dialysis exercise [r4].",
      "New irregular pulse, cramps or marked muscle weakness: stop and escalate (clinical convention).",
      "Needle movement, access bleeding or machine alarm: stop and call the dialysis nurse."
    ],
    precautions: [
      "Resting BP above 200 systolic or 110 diastolic, unstable ischaemia, uncompensated heart failure, uncontrolled arrhythmia or severe aortic stenosis: do not exercise [r4].",
      "Fistula arm: no BP cuff, venepuncture, tourniquet or sustained pressure (clinical convention).",
      "Catheter or PD exit site: avoid traction and immersion; infection control (clinical convention).",
      "Renal bone disease or long-term steroids: avoid sudden maximal or high-impact loads, progress gradually, prevent falls; new bone or tendon pain needs review (clinical convention).",
      "Peritoneal dialysis: avoid heavy straining with a full abdomen if leak or hernia (clinical convention).",
      "Transplant: avoid contact sport and blows to the graft; take care with infection while immunosuppressed [r4]."
    ]
  },

  references: [
    { id: "r1", citation: "Kidney Disease: Improving Global Outcomes (KDIGO) CKD Work Group. KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease. Kidney Int. 2024;105(4S):S117-S314.", pmid: "38490803", doi: "10.1016/j.kint.2023.10.018", type: "clinical-practice-guideline", year: 2024 },
    { id: "r2", citation: "Wang XH, Mitch WE. Mechanisms of muscle wasting in chronic kidney disease. Nat Rev Nephrol. 2014;10(9):504-16.", pmid: "24981816", doi: "10.1038/nrneph.2014.112", type: "narrative-review", year: 2014 },
    { id: "r3", citation: "GBD Chronic Kidney Disease Collaboration. Global, regional, and national burden of chronic kidney disease, 1990-2017: a systematic analysis for the Global Burden of Disease Study 2017. Lancet. 2020;395(10225):709-733.", pmid: "32061315", doi: "10.1016/S0140-6736(20)30045-3", type: "systematic-review", year: 2020 },
    { id: "r4", citation: "Baker LA, March DS, Wilkinson TJ, et al. Clinical practice guideline exercise and lifestyle in chronic kidney disease. BMC Nephrol. 2022;23(1):75.", pmid: "35193515", doi: "10.1186/s12882-021-02618-1", type: "clinical-practice-guideline", year: 2022 },
    { id: "r5", citation: "Heiwe S, Jacobson SH. Exercise training for adults with chronic kidney disease. Cochrane Database Syst Rev. 2011;2011(10):CD003236.", pmid: "21975737", doi: "10.1002/14651858.CD003236.pub2", type: "systematic-review", year: 2011 },
    { id: "r6", citation: "Pu J, Jiang Z, Wu W, et al. Efficacy and safety of intradialytic exercise in haemodialysis patients: a systematic review and meta-analysis. BMJ Open. 2019;9(1):e020633.", pmid: "30670499", doi: "10.1136/bmjopen-2017-020633", type: "meta-analysis", year: 2019 },
    { id: "r7", citation: "Greenwood SA, Koufaki P, Macdonald JH, et al. Exercise programme to improve quality of life for patients with end-stage kidney disease receiving haemodialysis: the PEDAL RCT. Health Technol Assess. 2021;25(40):1-52.", pmid: "34156335", doi: "10.3310/hta25400", type: "rct", year: 2021 },
    { id: "r8", citation: "Manfredini F, D'arrigo G, Lamberti N, et al. The legacy effect of a home walking exercise programme in kidney failure patients on dialysis. Nephrol Dial Transplant. 2022;37(10):1974-1981.", pmid: "35641182", doi: "10.1093/ndt/gfac147", type: "rct", year: 2022 },
    { id: "r9", citation: "Clase CM, Carrero JJ, Ellison DH, et al. Potassium homeostasis and management of dyskalemia in kidney diseases: conclusions from a Kidney Disease: Improving Global Outcomes (KDIGO) Controversies Conference. Kidney Int. 2020;97(1):42-61.", pmid: "31706619", doi: "10.1016/j.kint.2019.09.018", type: "consensus-statement", year: 2020 },
    { id: "r10", citation: "Foley RN, Gilbertson DT, Murray T, et al. Long interdialytic interval and mortality among patients receiving hemodialysis. N Engl J Med. 2011;365(12):1099-107.", pmid: "21992122", doi: "10.1056/NEJMoa1103313", type: "cohort", year: 2011 },
    { id: "r11", citation: "Mo YW, Song L, Huang JY, et al. Can the fistula arm be used to lift heavy items? Six-pound dumbbells versus handgrip exercise in a 6-month follow-up secondary analysis of a randomized controlled trial. J Vasc Access. 2020;21(5):602-608.", pmid: "31829085", doi: "10.1177/1129729819894090", type: "cohort", year: 2020 }
  ],

  animation: {
    title: "How chronic kidney disease affects the body",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, actor: "person", pose: "walk-heel-strike", root: { x: -40 } },
          { t: 2, actor: "person", pose: "walk-push-off", root: { x: -10 } },
          { t: 3.5, actor: "person", pose: "tripod-stand", root: { x: 0 } },
          { t: 6, actor: "person", pose: "sit", root: { x: 0 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [2, 6], at: "lowBack" }],
        captions: [
          { t: 0, text: "Kidney function can fall for years with little to notice." },
          { t: 2.5, text: "Later, tiredness, weakness and breathlessness limit a short walk." },
          { t: 4.5, text: "Less activity speeds the loss of muscle and fitness." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "abdomen", captions: [{ t: 0, text: "Looking at the kidneys at the back of the abdomen." }] },
      {
        type: "closeup", label: "Failing kidneys", duration: 8, scene: "abdomen-anterior",
        actions: [
          { t: 0, do: "fade", target: "stomach", to: 0.08 },
          { t: 0, do: "fade", target: "largeBowel", to: 0.08 },
          { t: 0, do: "fade", target: "smallBowel", to: 0.08 },
          { t: 0, do: "fade", target: "liver", to: 0.12 },
          { t: 0, do: "fade", target: "pancreas", to: 0.15 },
          { t: 0, do: "camera", at: "infrarenalAorta", zoom: 1.4, dur: 1 },
          { t: 0, do: "highlight", target: "rightKidney" },
          { t: 0, do: "highlight", target: "leftKidney" },
          { t: 0.4, do: "label", target: "rightKidney", at: "rightKidneyCentre", text: "Filters blood" },
          { t: 3, do: "atrophy", target: "rightKidney", amount: 0.7, dur: 2.5 },
          { t: 3, do: "atrophy", target: "leftKidney", amount: 0.7, dur: 2.5 },
          { t: 4.6, do: "label", target: "leftKidney", at: "leftKidneyCentre", text: "Scarred and smaller" }
        ],
        captions: [
          { t: 0, text: "Healthy kidneys balance fluid, potassium and acid and clear wastes." },
          { t: 3, text: "As filtering units scar, the kidneys often shrink." },
          { t: 5.5, text: "Wastes, fluid and potassium can then build up." }
        ]
      },
      {
        type: "micro", label: "Kidney filter", duration: 9, tissue: "kidney-filter",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.6, stage: "hyperfiltration" }, { t: 3.2, stage: "thickening" }, { t: 4.8, stage: "scarring" }, { t: 6.2, stage: "uraemia" }, { t: 7.6, stage: "dialysis" }],
        captions: [
          { t: 0, text: "A healthy filter keeps protein in the blood." },
          { t: 1.6, text: "Remaining filters work harder as others are lost." },
          { t: 3.2, text: "The filter thickens and leaks protein." },
          { t: 4.8, text: "Scar replaces working tissue." },
          { t: 6.2, text: "Wastes accumulate and drive muscle breakdown." },
          { t: 7.6, text: "Dialysis takes over some clearing; exercise helps keep function." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H6" }
};
