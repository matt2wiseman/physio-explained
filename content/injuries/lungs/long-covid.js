export default {
  id: "long-covid",
  name: "Long COVID",
  shortName: "Long COVID",
  aka: ["post-COVID-19 condition", "post-COVID syndrome", "post-acute sequelae of SARS-CoV-2", "PASC", "long-haul COVID"],
  region: "lungs",
  tissues: ["lung", "muscle", "heart", "immune"],
  onset: "acute-or-gradual",
  mechanismType: ["infective"],
  populations: ["adults of any age", "children and adolescents", "people after mild or severe COVID-19"],
  sports: [],
  urgency: "routine",
  summary: "Symptoms that persist or appear after COVID-19, commonly fatigue, breathlessness and brain fog. Physiotherapy starts with screening, then pacing, breathing retraining and carefully matched activity.",
  keyFacts: [
    { label: "Definition", value: "Usually 3 months from onset, lasting at least 2 months, not explained by another diagnosis [r1]" },
    { label: "How common", value: "Estimated at least 10% of infections in a 2023 review [r2]; estimates vary" },
    { label: "Key screen", value: "Post-exertional symptom worsening before any exercise plan [r3]" },
    { label: "Course", value: "Symptoms can fluctuate or relapse [r1]" },
    { label: "Physio priority", value: "Pacing and symptom-matched activity, not fixed increases" }
  ],
  overview: "Long COVID, called post-COVID-19 condition by the World Health Organization, means continuing or new symptoms after SARS-CoV-2 infection that affect daily life [r1]. It can follow a mild illness.\n\nIt is not one disease. Some people mainly have breathlessness, others exhaustion, symptom flares after effort, dizziness on standing or memory problems. Care starts by ruling out other causes, then matching support to the person's pattern.",

  epidemiology: {
    text: "A 2023 review estimated that at least 10% of SARS-CoV-2 infections lead to long COVID, with more than 200 reported symptoms [r2]. Figures differ widely between studies because definitions, variants, vaccination and study methods differ.",
    riskFactors: {
      intrinsic: ["Female sex [r3]", "Older age or higher body mass index [r3]", "More than five symptoms in the first week [r3]", "Pre-existing health conditions", "More severe acute illness, although mild cases are affected too"],
      extrinsic: ["Repeat infection (modifiable in part)", "Not being vaccinated (modifiable)", "Pressure to return to full activity too early (modifiable, clinical experience)"]
    }
  },

  mechanism: {
    summary: "It begins with SARS-CoV-2 infection. Why symptoms persist is not settled; several processes are being studied and may differ between people [r2].",
    sequence: [
      "Acute COVID-19, which may be mild.",
      "Symptoms persist, or return after apparent recovery.",
      "Proposed contributors include persisting virus, immune and clotting changes, autonomic dysfunction and organ injury [r2].",
      "Activity may trigger delayed worsening in some people.",
      "Reduced activity, poor sleep and distress can add to the load."
    ],
    variants: [
      { name: "Fatigue with post-exertional symptom exacerbation", description: "Effort is followed, often a day later, by a marked flare. Overlaps with ME/CFS [r2]." },
      { name: "Breathlessness-predominant", description: "Breathless with or without abnormal lung tests; altered breathing pattern is common in clinic." },
      { name: "Autonomic", description: "Dizziness, palpitations and tachycardia on standing [r2,r4]." },
      { name: "After severe illness", description: "Persisting lung changes, weakness or post-intensive care problems." }
    ]
  },

  anatomy: {
    text: "Long COVID can involve many body systems. The lungs and breathing muscles, the heart and blood vessels, the autonomic nervous system, skeletal muscle and the brain are the ones physiotherapists consider most.",
    structures: [
      { name: "Lungs and diaphragm", role: "Gas exchange and efficient breathing." },
      { name: "Autonomic nervous system", role: "Adjusts heart rate and blood vessels when you stand or exert yourself." },
      { name: "Heart", role: "Raises output with activity." },
      { name: "Skeletal muscle", role: "Uses oxygen to produce energy for movement." },
      { name: "Brain", role: "Attention, memory, sleep and effort perception." }
    ]
  },

  pathophysiology: {
    tissueDamage: "No single lesion explains long COVID. In a case-control study, people with long COVID and post-exertional malaise had muscle findings and metabolic disturbances that worsened after post-exertional malaise was induced [r5]. This was a small study, but it supports taking delayed flares seriously rather than treating them as simple unfitness.",
    structures: [
      { name: "Lungs", effect: "Usually normal tests after mild illness; some have persisting changes after severe disease." },
      { name: "Blood vessels and autonomic nerves", effect: "Impaired control on standing in some people [r4]." },
      { name: "Heart", effect: "Some need assessment for myocardial or rhythm problems before exercise [r3]." }
    ],
    muscles: [
      { name: "Leg muscles", effect: "Lower exercise capacity, with damage and metabolic changes after post-exertional malaise [r5]." },
      { name: "Diaphragm and breathing muscles", effect: "Possible weakness or inefficient breathing pattern." },
      { name: "Accessory neck and shoulder muscles", effect: "Overused with upper-chest breathing (clinical experience)." }
    ],
    cellular: [
      { phase: "Acute infection", timing: "Weeks 0–4", description: "Viral illness and immune response." },
      { phase: "Persisting symptoms", timing: "4–12 weeks", description: "Many people are still improving; assess and support." },
      { phase: "Post-COVID-19 condition", timing: "From about 3 months", description: "Meets the WHO definition if symptoms last at least 2 months with no other explanation [r1]." }
    ],
    systems: [
      { system: "Respiratory", effect: "Breathlessness, cough, chest tightness." },
      { system: "Cardiovascular and autonomic", effect: "Palpitations, light-headedness, orthostatic intolerance [r4]." },
      { system: "Nervous", effect: "Brain fog, headache, sleep disturbance, altered smell or taste." },
      { system: "Musculoskeletal", effect: "Fatigue, muscle and joint pain, reduced capacity." },
      { system: "Psychological", effect: "Anxiety and low mood, often a consequence as well as a contributor." }
    ]
  },

  grading: {
    system: "Working groups by exercise response (clinical convention; no validated grading system)",
    grades: [
      { grade: "No delayed worsening", description: "Deconditioned or breathless but recovers normally after activity.", prognosis: "Can usually progress gradually" },
      { grade: "Delayed worsening", description: "Post-exertional symptom exacerbation present.", prognosis: "Pacing first; fluctuating course" },
      { grade: "Severe activity limitation", description: "Largely house- or bed-bound.", prognosis: "Needs low-load, multidisciplinary home-based care" }
    ]
  },

  timeframes: {
    summary: "Many people improve over months; others have symptoms for years. There is no fixed healing timetable, so progress follows symptoms.",
    healing: [
      { phase: "Early persisting symptoms", startDay: 28, endDay: 84, description: "Assess, exclude complications, advise on pacing." },
      { phase: "Established condition", startDay: 84, endDay: 180, description: "Targeted rehabilitation and symptom management." },
      { phase: "Longer term", startDay: 180, endDay: 540, description: "Review, adjust goals, support work or study." }
    ],
    milestones: [
      { label: "Screen for complications", day: 28, note: "Earlier if red flags" },
      { label: "WHO definition can be met", day: 90, note: "[r1]" },
      { label: "Review plan", day: 180, note: "Look for other diagnoses again" }
    ],
    returnToSport: "Only when daily life is stable without delayed flares and cardiac and lung causes have been excluded. Chest pain, breathlessness, palpitations or fainting need ECG, troponin and echocardiogram first; myocarditis means a period out of exercise under cardiology care [r6,r7,r8]. Build up over weeks to months."
  },

  clinicalPresentation: {
    symptoms: ["Fatigue not relieved by rest", "Breathlessness", "Cognitive difficulty or brain fog [r1]", "Symptom flares after physical or mental effort", "Palpitations or dizziness on standing", "Chest discomfort, cough, headache, pain or poor sleep"],
    signs: ["Often few findings at rest", "Heart rate rise or blood pressure change on standing", "Upper-chest or irregular breathing pattern", "Desaturation on exertion in some, mainly after severe illness (clinical experience)"]
  },

  assessment: {
    subjective: [
      "Acute illness, admission and oxygen or ventilation history",
      "Main symptoms, daily pattern and what triggers flares",
      "Delayed worsening after effort: onset, size and recovery time",
      "Dizziness, fainting, palpitations and chest pain",
      "Sleep, mood, work, carer roles and goals"
    ],
    observation: ["Breathing rate and pattern at rest and while talking", "Energy and concentration during the session; keep it short if needed"],
    palpation: ["Chest and neck muscle overactivity", "Calf tenderness or swelling"],
    rangeOfMotion: ["Thoracic and neck movement if stiff or painful"],
    strength: ["Grip strength", "Sit-to-stand only if safe for post-exertional symptoms", "Maximum inspiratory pressure if inspiratory training is considered"],
    neuro: ["Brief cognitive screen", "Neurological examination for new weakness or sensory change"],
    functional: ["Activity and symptom diary over 1–2 weeks", "Standing heart rate and blood pressure", "Walk or sit-to-stand test with SpO2, skipped or modified if flares are likely"],
    specialTests: [
      { name: "Active stand test", purpose: "Screen for orthostatic intolerance.", procedure: "Lie 5–10 min, then stand up to 10 min, recording heart rate, blood pressure and symptoms.", positive: "POTS is suggested by a symptomatic heart rate rise of more than 30 beats/min (more than 40 under age 19), lasting over 30 seconds, without orthostatic hypotension (a fall of 20 mm Hg systolic or 10 mm Hg diastolic within 3 minutes) [r6]. Needs medical confirmation. Stand beside the person in case of fainting (clinical convention).", refs: ["r6"] },
      { name: "Exertional oxygen check", purpose: "Detect desaturation.", procedure: "Short graded task with SpO2 and heart rate, only if post-exertional risk allows.", positive: "Fall below target or abnormal recovery [r3].", refs: ["r3"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "DePaul Symptom Questionnaire (post-exertional items)", use: "Screen for post-exertional malaise." },
      { name: "Fatigue scale (e.g. FACIT-Fatigue or Checklist Individual Strength)", use: "Track fatigue." },
      { name: "Nijmegen Questionnaire", use: "Symptoms of dysfunctional breathing." },
      { name: "EQ-5D or SF-36", use: "Health-related quality of life." },
      { name: "COMPASS-31", use: "Autonomic symptoms." }
    ],
    imaging: [
      { modality: "Blood tests", indication: "Exclude other causes of fatigue.", findings: "Anaemia, thyroid, glucose, kidney or liver problems." },
      { modality: "Chest X-ray, lung function, CT", indication: "Persisting breathlessness or low SpO2.", findings: "Often normal; fibrosis or other disease in some." },
      { modality: "ECG, echocardiogram, cardiac MRI", indication: "Chest pain, palpitations, fainting or new intolerance.", findings: "Arrhythmia, myocarditis or other heart disease." }
    ]
  },

  differentials: [
    { name: "Myalgic encephalomyelitis / chronic fatigue syndrome", id: "me-cfs", distinguishing: "Overlapping picture; may be diagnosed alongside [r2]." },
    { name: "Postural orthostatic tachycardia syndrome", id: "postural-orthostatic-tachycardia-syndrome", distinguishing: "Tachycardia and symptoms on standing [r2]." },
    { name: "Breathing pattern disorder", id: "breathing-pattern-disorder", distinguishing: "Irregular or upper-chest breathing with normal tests." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "New or sudden breathlessness, pleuritic pain, low SpO2." },
    { name: "Myocarditis or pericarditis", id: "myocarditis-pericarditis", distinguishing: "Chest pain, arrhythmia, raised troponin." },
    { name: "Interstitial lung disease", id: "interstitial-lung-disease", distinguishing: "Exertional desaturation with abnormal CT and lung function." }
  ],
  redFlags: [
    "Chest pain with breathlessness, sweating or fainting: call an ambulance.",
    "Sudden breathlessness, coughing blood or a swollen calf: emergency assessment for clot.",
    "New weakness, facial droop or speech change: call an ambulance.",
    "Fainting on exertion, sustained palpitations or SpO2 below target: stop and get urgent medical review.",
    "Thoughts of self-harm: seek immediate help."
  ],

  management: {
    principles: "Exclude other causes, then treat the main problems with the person. Screen for cardiac impairment, post-exertional symptom exacerbation, exertional desaturation and orthostatic intolerance before prescribing physical activity [r3]. Where delayed flares occur, use stop, rest and pace approaches and do not push through [r3].",
    medical: [
      { name: "Investigation and symptom-based treatment", description: "Manage heart, lung, autonomic, sleep, pain and mood problems. No proven curative medicine [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Cognitive behavioural therapy (online)", description: "Probably reduces fatigue and improves concentration versus usual care [r9]. This is support for coping and function, not a claim that symptoms are psychological.", evidence: "moderate", recommendation: "consider", refs: ["r9"] }
    ],
    physio: [
      { name: "Screening before activity", description: "Check heart, post-exertional symptoms, oxygen and standing tolerance [r3].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3"] },
      { name: "Pacing and activity management", description: "Balance activity and rest within the current energy limit when post-exertional symptoms are present [r3].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3"] },
      { name: "Supervised physical and mental health rehabilitation", description: "An 8-week online group programme gave a small, sustained quality-of-life gain in adults previously admitted with COVID-19 [r10]; a living review rates the evidence moderate [r9].", evidence: "moderate", recommendation: "consider", refs: ["r9", "r10"] },
      { name: "Individualised exercise training", description: "Meta-analyses report less fatigue and breathlessness, with limited certainty and mixed participants [r11,r12]. Use only after screening and adjust to response.", evidence: "limited", recommendation: "consider", refs: ["r11", "r12"] },
      { name: "Recumbent exercise for orthostatic intolerance or tachycardia", description: "Cardiology consensus advises starting with rowing, swimming or recumbent cycling, about 5–10 minutes a day at a full-sentence pace, then moving upright as tolerated [r6]. Screen for post-exertional symptom exacerbation first; if present, do not apply a set progression [r3].", evidence: "expert-opinion", recommendation: "consider", refs: ["r6", "r3"] },
      { name: "Breathing retraining", description: "A 6-week online singing-based programme improved the mental component of quality of life and breathlessness on running, not the physical component [r13].", evidence: "limited", recommendation: "consider", refs: ["r13"] },
      { name: "Inspiratory muscle training", description: "One trial found better breathlessness and muscle strength but no overall quality-of-life difference [r14]; a later review found no compelling evidence [r9].", evidence: "conflicting", recommendation: "consider", refs: ["r14", "r9"] },
      { name: "Fixed incremental exercise despite symptom flares", description: "Increasing on a set schedule when post-exertional symptoms are present risks worsening [r3,r5].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r3", "r5"] }
    ],
    education: [
      "Your symptoms are real, even when routine tests are normal.",
      "Plan, prioritise and pace; rest before you are exhausted.",
      "Keep a simple diary to find your current limit.",
      "Stop, rest and pace if effort brings on a flare [r3].",
      "Get new chest pain, fainting or sudden breathlessness checked at once."
    ]
  },

  rehab: {
    overview: "Start below the level that causes a flare and judge each change over the next 24–72 hours (clinical convention). Lying or seated exercise suits orthostatic intolerance. People without delayed worsening can progress more like general deconditioning, using light to moderate effort.",
    stages: [
      {
        name: "Stabilise",
        timeframe: "Until the pattern is predictable",
        goals: ["Fewer flares", "Know the current limit"],
        precautions: ["No exercise testing to exhaustion"],
        exercises: [
          { name: "Relaxed nose breathing", dosage: "2–5 min, 2–3 times daily", cues: "Quiet, low, slow breaths; stop if dizzy", figure: { pose: "bed-supine", props: ["hospital-bed"] } },
          { name: "Gentle ankle and leg movements", dosage: "5–10 repetitions before getting up", figure: { pose: "ex-bed-ankle-pump", props: ["hospital-bed"] } },
          { name: "Planned seated rests", dosage: "Short rests between daily tasks", figure: { pose: "slump-right", props: ["chair"] } }
        ],
        progressionCriteria: ["1–2 weeks without a significant flare", "Daily tasks manageable"]
      },
      {
        name: "Gentle conditioning",
        timeframe: "Weeks to months",
        goals: ["Build tolerance without flares"],
        precautions: ["Hold or reduce if symptoms rise the next day"],
        exercises: [
          { name: "Bridge", dosage: "1 set of 5, 2–3 days a week", figure: { pose: "ex-bed-bridge", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "1 set of 3–8, 2–3 days a week", figure: { pose: "ex-sit-to-stand", props: ["chair"] } },
          { name: "Seated or recumbent cycling", dosage: "2–10 min at very light effort", figure: { pose: "ex-static-cycle", props: ["static-cycle"] } },
          { name: "Pursed-lip breathing on effort", dosage: "During stairs and tasks", figure: { pose: "ex-pursed-lip", props: ["chair"] } }
        ],
        progressionCriteria: ["Stable symptoms for 1–2 weeks", "Normal recovery after sessions"]
      },
      {
        name: "Build capacity",
        timeframe: "When stable",
        goals: ["Walking, strength and endurance for daily roles"],
        precautions: ["Increase one thing at a time by small steps"],
        exercises: [
          { name: "Walking", dosage: "Short bouts, increasing by a few minutes a week if tolerated", figure: { pose: "run-midstance" } },
          { name: "Resistance exercises", dosage: "4–6 exercises at submaximal effort, up to 3 days a week [r15]", figure: { pose: "ex-squat" } },
          { name: "Inspiratory muscle training (selected people)", dosage: "One clinic's approach for breathlessness: 30 breaths a day at 50% or more of maximum inspiratory pressure, only if tolerated [r15]", figure: { pose: "ex-imt", props: ["chair"] } }
        ],
        progressionCriteria: ["Meets daily and work demands", "No delayed worsening"]
      },
      {
        name: "Return to work, study or sport",
        timeframe: "Individual",
        goals: ["Valued activities with a flare plan"],
        precautions: ["Medical clearance if cardiac or lung disease was found"],
        exercises: [
          { name: "Aerobic intervals", dosage: "Short easy-to-moderate intervals with rest, 2–3 days a week", figure: { pose: "ex-treadmill-walk", props: ["treadmill"] } },
          { name: "Step-ups", dosage: "1–3 sets of 6–10 each leg", figure: { pose: "ex-step-up", props: ["step"] } },
          { name: "Whole-body strength", dosage: "2 days a week, 1–3 sets of 8–12 at a comfortable effort", figure: { pose: "ex-squat" } }
        ],
        progressionCriteria: ["Graduated duties or training tolerated for 2 or more weeks", "Has a written flare plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cardiac and lung causes excluded or cleared [r6]", "Daily life and work tolerated without flares", "Normal heart rate and breathing recovery"],
    tests: ["Symptom diary across graduated training", "Supervised submaximal exercise test"]
  },
  prognosis: "The course is variable and can fluctuate or relapse [r1]. Many people improve over months, but some remain limited for a long time and may meet criteria for ME/CFS or POTS [r2].",
  prevention: ["Avoiding or reducing reinfection", "Keeping COVID-19 vaccination up to date", "Returning to activity gradually after acute illness (clinical convention)"],
  clinicalPearls: [
    "Ask what happens the day after activity, not just during it.",
    "A good session can still be too much.",
    "Normal resting tests do not exclude a problem on standing or exertion.",
    "Choose outcome measures that do not themselves trigger a flare.",
    "Progress in people without post-exertional symptoms should not be held back by rules meant for those with them."
  ],
  related: ["influenza-covid-19", "me-cfs", "postural-orthostatic-tachycardia-syndrome", "breathing-pattern-disorder", "post-intensive-care-syndrome"],

  safety: {
    beforeTreatment: [
      "Screen for post-exertional symptom exacerbation [r3]",
      "Screen for cardiac impairment and arrange medical review if suspected [r3]",
      "Chest pain or tightness, breathlessness, palpitations or fainting: cardiac testing (ECG, troponin, echocardiogram) before exercise training [r6]",
      "Check resting and, where safe, exertional SpO2 [r3]",
      "Check standing heart rate, blood pressure and symptoms [r3]"
    ],
    stopCriteria: [
      "Chest pain, fainting or near-fainting, or new irregular heartbeat (clinical convention; follow local policy)",
      "SpO2 falling below the person's target or by about 4 points from rest (clinical convention; follow local policy)",
      "Marked dizziness, confusion or sharp symptom rise: stop, rest and reassess (clinical convention; follow local policy)",
      "Delayed flare after the last session: do not progress; return to a tolerated level [r3]"
    ],
    precautions: [
      "Do not push through post-exertional symptoms [r3]",
      "No exercise training with suspected or confirmed myocarditis; at least 1 month of restriction, then return guided by cardiology [r7,r8]",
      "Offer lying or seated options for orthostatic intolerance",
      "Allow for fatigue and brain fog: short sessions, written instructions, telehealth"
    ]
  },

  references: [
    { id: "r1", citation: "Soriano JB, Murthy S, Marshall JC, et al. A clinical case definition of post-COVID-19 condition by a Delphi consensus. Lancet Infect Dis. 2022;22(4):e102-e107.", pmid: "34951953", doi: "10.1016/S1473-3099(21)00703-9", type: "consensus-statement", year: 2022 },
    { id: "r2", citation: "Davis HE, McCorkell L, Vogel JM, Topol EJ. Long COVID: major findings, mechanisms and recommendations. Nat Rev Microbiol. 2023;21(3):133-146.", pmid: "36639608", doi: "10.1038/s41579-022-00846-2", type: "narrative-review", year: 2023 },
    { id: "r3", citation: "Thomas P, Baldwin C, Beach L, et al. Physiotherapy management for COVID-19 in the acute hospital setting and beyond: an update to clinical practice recommendations. J Physiother. 2022;68(1):8-25.", pmid: "34953756", doi: "10.1016/j.jphys.2021.12.012", type: "clinical-practice-guideline", year: 2022 },
    { id: "r4", citation: "Hira R, Karalasingham K, Baker JR, Raj SR. Autonomic manifestations of long-COVID syndrome. Curr Neurol Neurosci Rep. 2023;23(12):881-892.", pmid: "37947962", doi: "10.1007/s11910-023-01320-z", type: "narrative-review", year: 2023 },
    { id: "r5", citation: "Appelman B, Charlton BT, Goulding RP, et al. Muscle abnormalities worsen after post-exertional malaise in long COVID. Nat Commun. 2024;15(1):17.", pmid: "38177128", doi: "10.1038/s41467-023-44432-3", type: "case-control", year: 2024 },
    { id: "r6", citation: "Writing Committee, Gluckman TJ, Bhave NM, et al. 2022 ACC expert consensus decision pathway on cardiovascular sequelae of COVID-19 in adults: myocarditis and other myocardial involvement, post-acute sequelae of SARS-CoV-2 infection, and return to play. J Am Coll Cardiol. 2022;79(17):1717-1756.", pmid: "35307156", doi: "10.1016/j.jacc.2022.02.003", type: "consensus-statement", year: 2022 },
    { id: "r7", citation: "Schulz-Menger J, Collini V, Gröschel J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J. 2025;46(40):3952-4041.", pmid: "40878297", doi: "10.1093/eurheartj/ehaf192", type: "clinical-practice-guideline", year: 2025 },
    { id: "r8", citation: "Hayat A, Tuiskunen Bäck A. New European Society of Cardiology guidelines covering the spectrum of myocarditis and pericardial disease [in Swedish]. Lakartidningen. 2026;123:25167.", pmid: "42026924", type: "narrative-review", year: 2026 },
    { id: "r9", citation: "Zeraatkar D, Ling M, Kirsh S, et al. Interventions for the management of long covid (post-covid condition): living systematic review. BMJ. 2024;387:e081318.", pmid: "39603702", doi: "10.1136/bmj-2024-081318", type: "systematic-review", year: 2024 },
    { id: "r10", citation: "McGregor G, Sandhu H, Bruce J, et al. Clinical effectiveness of an online supervised group physical and mental health rehabilitation programme for adults with post-covid-19 condition (REGAIN study): multicentre randomised controlled trial. BMJ. 2024;384:e076506.", pmid: "38325873", doi: "10.1136/bmj-2023-076506", type: "rct", year: 2024 },
    { id: "r11", citation: "Zheng C, Chen XK, Sit CH, et al. Effect of physical exercise-based rehabilitation on long COVID: a systematic review and meta-analysis. Med Sci Sports Exerc. 2024;56(1):143-154.", pmid: "37586104", doi: "10.1249/MSS.0000000000003280", type: "meta-analysis", year: 2024 },
    { id: "r12", citation: "Chen YC, Yang HT, Wu CF, et al. Exercise effectiveness on fatigue in Long-COVID: systematic review and meta-analysis. Ann Behav Med. 2026;60(1).", pmid: "42847395", doi: "10.1093/abm/kaag048", type: "meta-analysis", year: 2026 },
    { id: "r13", citation: "Philip KEJ, Owles H, McVey S, et al. An online breathing and wellbeing programme (ENO Breathe) for people with persistent symptoms following COVID-19: a parallel-group, single-blind, randomised controlled trial. Lancet Respir Med. 2022;10(9):851-862.", pmid: "35489367", doi: "10.1016/S2213-2600(22)00125-4", type: "rct", year: 2022 },
    { id: "r14", citation: "McNarry MA, Berg RMG, Shelley J, et al. Inspiratory muscle training enhances recovery post-COVID-19: a randomised controlled trial. Eur Respir J. 2022;60(4).", pmid: "35236727", doi: "10.1183/13993003.03101-2021", type: "rct", year: 2022 },
    { id: "r15", citation: "Maher A, Bennett M, Huang HC, et al. Personalized exercise prescription in long COVID: a practical toolbox for a multidisciplinary approach. J Multidiscip Healthc. 2024;17:3981-3991.", pmid: "39161542", doi: "10.2147/JMDH.S465946", type: "narrative-review", year: 2024 }
  ],

  animation: {
    title: "Long COVID: when recovery stalls",
    phases: [
      {
        type: "moi", label: "Daily life", duration: 6.5, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "walk-push-off", root: { x: 40 } },
          { t: 1.8, pose: "tripod-stand", root: { x: 40 } },
          { t: 3.2, pose: "dizzy-sway", root: { x: 30 } },
          { t: 4.6, pose: "sit-head-hold", root: { x: 0 } },
          { t: 6.0, pose: "sit-head-hold", root: { x: 0 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.6, 4.0], at: "chest" }, { t: [4.4, 6.5], at: "head" }],
        captions: [
          { t: 0, text: "Weeks or months after COVID-19, ordinary activity can still feel hard." },
          { t: 1.8, text: "Breathlessness, a racing heart or dizziness may appear." },
          { t: 4.4, text: "Some people crash hours or a day later, with exhaustion and brain fog." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Breathing, heart and circulation." }] },
      {
        type: "closeup", label: "Lungs and heart", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "breathe", target: "leftLowerLobe" },
          { t: 0.2, do: "breathe", target: "rightLowerLobe" },
          { t: 1.5, do: "highlight", target: "diaphragm" },
          { t: 1.6, do: "unhighlight", target: "diaphragm", at: 0.05 },
          { t: 1.7, do: "label", target: "diaphragm", text: "Breathing pattern may change" },
          { t: 4.0, do: "highlight", target: "heart" },
          { t: 4.2, do: "beat", target: "heart" },
          { t: 4.4, do: "label", target: "heart", text: "Racing on standing" },
          { t: 6.5, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "Lung tests may look normal" }
        ],
        captions: [
          { t: 0, text: "The lungs often look and test normally after a mild illness." },
          { t: 1.5, text: "Breathing can become upper-chest, fast or irregular." },
          { t: 4.0, text: "Heart rate control can be disturbed, especially when upright." },
          { t: 6.5, text: "Other causes still need to be checked." }
        ]
      },
      {
        type: "micro", label: "Standing up", duration: 9, tissue: "autonomic-vessel",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "standing" }, { t: 3.2, stage: "failed-constriction" },
          { t: 4.6, stage: "pooling" }, { t: 6.0, stage: "tachycardia" }, { t: 7.6, stage: "compression-and-training" }
        ],
        captions: [
          { t: 0, text: "Autonomic nerves normally adjust blood vessels moment to moment." },
          { t: 1.6, text: "On standing, gravity pulls blood towards the legs." },
          { t: 3.2, text: "In some people the vessels do not tighten enough." },
          { t: 4.6, text: "Blood pools and less returns to the heart." },
          { t: 6.0, text: "The heart speeds up to compensate, causing symptoms." },
          { t: 7.6, text: "Compression, fluids on medical advice and paced lying exercise may help." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C9" }
};
