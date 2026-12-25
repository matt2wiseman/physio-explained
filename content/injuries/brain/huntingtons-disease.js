export default {
  id: "huntingtons-disease",
  name: "Huntington's disease",
  shortName: "Huntington's disease",
  aka: ["HD", "Huntington disease", "Huntington's chorea", "Huntington chorea"],
  region: "brain",
  tissues: ["brain"],
  onset: "gradual",
  mechanismType: ["genetic", "neurodegenerative"],
  populations: ["adults, most often in the prime of adult life", "children of an affected parent", "a smaller group with juvenile onset"],
  sports: [],
  urgency: "routine",
  summary: "An inherited, progressive brain disorder causing involuntary movements (chorea), slowed and clumsy movement, and changes in thinking and behaviour. Exercise and gait training help; care spans decades.",
  keyFacts: [
    { label: "Cause", value: "An expanded CAG repeat in the HTT gene, inherited in an autosomal dominant pattern" },
    { label: "Prevalence", value: "About 4.88 per 100,000 people in a pooled estimate, higher in Europe and North America" },
    { label: "Key test", value: "Genetic test together with clinical examination; predictive testing needs genetic counselling" },
    { label: "Falls", value: "60% of early to mid-stage patients in one study reported two or more falls in the previous year" },
    { label: "Exercise", value: "Aerobic exercise (with or without resistance) and supervised gait training carry the strongest recommendations" }
  ],
  overview: "Huntington's disease (HD) is caused by an expanded CAG repeat in the gene for the protein huntingtin, inherited in an autosomal dominant pattern, so each child of an affected parent has a 50% chance of inheriting it [r1]. It usually starts in adult life and combines movement, thinking and behaviour changes that progress over many years [r1].\n\nThere is no effective disease-modifying treatment, so care is multidisciplinary and symptom-focused [r1]. Physiotherapists help people keep fit, walk safely, manage falls, breathing and positioning, and support families at each stage [r2].",

  epidemiology: {
    text: "A meta-analysis of studies published from 2010 to 2022 gave a pooled prevalence of 4.88 per 100,000 and incidence of 0.48 per 100,000 person-years, higher in Europe and North America [r3]. Prevalence is higher than previously thought and varies with geography [r1].",
    riskFactors: {
      intrinsic: ["A parent with HD (50% inheritance risk for each child)", "Longer CAG repeats are linked with earlier onset", "Other modifier genes influence onset and course"],
      extrinsic: ["No environmental cause of the disease itself", "Inactivity and isolation may worsen function (modifiable)"]
    }
  },

  mechanism: {
    summary: "The expanded gene produces huntingtin with a long polyglutamine chain that is toxic to nerve cells. Cells in the striatum are especially vulnerable, then the cortex and wider brain.",
    sequence: [
      "The gene expansion is present from birth; many people have no symptoms for decades.",
      "Subtle changes in thinking, mood and movement appear years before diagnosis [r4].",
      "Chorea, clumsiness and impaired eye movements become evident.",
      "Gait and balance deteriorate and falls occur.",
      "Chorea may lessen while slowness, stiffness and dystonia increase.",
      "Late disease brings dependence, swallowing problems and weight loss."
    ],
    variants: [
      { name: "Adult-onset HD", description: "The usual form, with chorea, cognitive and behavioural features." },
      { name: "Juvenile HD (onset before adulthood)", description: "Often associated with longer repeats; rigidity and slowness may dominate over chorea, and seizures can occur." }
    ]
  },

  anatomy: {
    text: "The striatum (caudate and putamen) is the input station of the basal ganglia. It filters and scales movement, and contributes to planning, motivation and emotional control through loops with the frontal cortex.",
    structures: [
      { name: "Caudate nucleus", role: "Planning, attention and behaviour loops." },
      { name: "Putamen", role: "Motor loop: selecting and suppressing movements." },
      { name: "Cerebral cortex", role: "Movement commands and thinking; thins as disease advances." },
      { name: "Globus pallidus and thalamus", role: "Output of the circuit to the cortex." },
      { name: "Brainstem and breathing and swallow muscles", role: "Coordinate swallow, cough and speech, which become affected." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Mutant huntingtin is prone to fragmentation and aggregation, and neurones malfunction and then die [r1]. Gene regulation, energy production and protein handling are among the processes disrupted. Neurodegeneration starts many years before signs can be diagnosed, alongside subtle cognitive, motor and psychiatric changes [r4].\n\nEarly loss of particular striatal cells releases unwanted movement (chorea). Later loss of more pathways brings slowness, rigidity and dystonia.",
    structures: [
      { name: "Caudate and putamen", effect: "Progressive atrophy; ventricles enlarge as they shrink." },
      { name: "Cortex and white matter", effect: "Atrophy and disconnection, affecting thinking and control." },
      { name: "Frontal circuits", effect: "Apathy, irritability, impulsivity and poor insight." }
    ],
    muscles: [
      { name: "Trunk and limbs", effect: "Chorea and motor impersistence: sudden flicks and inability to hold a grip or posture." },
      { name: "Postural muscles", effect: "Dystonia and rigidity later in disease; excessive trunk sway when walking [r5]." },
      { name: "Respiratory muscles", effect: "Reduced strength and cough; training can raise inspiratory and expiratory pressures [r6]." },
      { name: "Swallowing muscles", effect: "Choking, aspiration and weight loss." }
    ],
    cellular: [
      { phase: "Gene expansion present", timing: "From birth", description: "Every cell carries the expanded repeat." },
      { phase: "Protein misfolding", timing: "Years before symptoms", description: "Huntingtin fragments and aggregates." },
      { phase: "Neurone dysfunction and death", timing: "Progressive", description: "Striatum first, then wider networks." }
    ],
    systems: [
      { system: "Nervous (motor)", effect: "Chorea, bradykinesia, gait and balance problems; falls are common [r5]." },
      { system: "Cognitive", effect: "Slowed thinking, difficulty planning, switching and dividing attention." },
      { system: "Psychiatric", effect: "Depression, apathy, irritability, obsessive features and raised suicide risk." },
      { system: "Metabolic and nutritional", effect: "Weight loss despite eating, partly from movement and swallowing problems." }
    ]
  },

  grading: {
    system: "Total Functional Capacity stages (Shoulson–Fahn [r7]; bands are the usual clinical convention). Research staging (HD-ISS) runs from stage 0 (gene carrier) to stage 3 (functional decline) [r8].",
    grades: [
      { grade: "I", description: "TFC 11–13: largely independent.", prognosis: "Fitness, gait and education." },
      { grade: "II", description: "TFC 7–10: some difficulty with work or finances.", prognosis: "Balance, falls and task practice." },
      { grade: "III", description: "TFC 3–6: needs help with many tasks.", prognosis: "Supervision, equipment, transfers." },
      { grade: "IV", description: "TFC 1–2: needs major help.", prognosis: "Seating, positioning, carer training." },
      { grade: "V", description: "TFC 0: full-time care.", prognosis: "Comfort, respiratory and skin care." }
    ]
  },

  timeframes: {
    summary: "HD progresses over many years. The bands below are phases of care, not healing times, and vary widely.",
    healing: [
      { phase: "Early", startDay: 0, endDay: 2920, description: "Mild movement and cognitive signs; independent." },
      { phase: "Middle", startDay: 1825, endDay: 4380, description: "Falls, help with daily tasks, gait aids." },
      { phase: "Late", startDay: 3650, endDay: 7300, description: "Full care, swallowing and positioning needs." }
    ],
    milestones: [
      { label: "Baseline assessment and exercise plan", day: 30, note: "As early as possible (clinical convention)" },
      { label: "Review", day: 180, note: "Six-monthly reviews are a common convention" },
      { label: "Annual reassessment", day: 365, note: "Falls, gait, breathing, seating" }
    ],
    returnToSport: "No return-to-sport timeline applies. Keep enjoyed activities going for as long as safe; follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: ["Fidgeting or restlessness, dropping things", "Stumbling and falls", "Forgetfulness, poor planning, irritability, low mood", "Coughing with food or drink"],
    signs: ["Chorea", "Motor impersistence (for example, cannot keep tongue out)", "Slow or jerky eye movements", "Wide-based, irregular, swaying gait", "Later: rigidity, dystonia and bradykinesia"]
  },

  assessment: {
    subjective: [
      "Falls and near falls, where and how, and injuries.",
      "What the person and carers find hardest now, and their goals.",
      "Mood, motivation, irritability; ask directly about thoughts of suicide or self-harm (escalate).",
      "Swallow, weight, chest infections and medicines (including anti-chorea drugs).",
      "Current activity, work, driving and support at home."
    ],
    observation: ["Chorea and dystonia at rest and during tasks", "Gait: step variability, trunk sway, turning", "Sit to stand and sitting down (look for uncontrolled drops)", "Sitting posture and fit of chair"],
    palpation: ["Tone and rigidity in later stages", "Skin over areas of rubbing or injury from involuntary movement"],
    rangeOfMotion: ["Neck, trunk and hips", "Hamstrings, ankles and hands where dystonia is present"],
    strength: ["Sit-to-stand (repetitions or time)", "Grip (note impersistence)", "Maximum inspiratory and expiratory pressure if equipment available"],
    neuro: ["Coordination and eye movements", "Sensation and reflexes", "Cognition screen with occupational therapy or psychology"],
    functional: ["Six Minute Walk Test", "Timed Up and Go", "Berg Balance Scale", "Getting up from the floor"],
    specialTests: [
      { name: "Core assessment set", purpose: "Track change across visits.", procedure: "Six Minute Walk Test, Timed Up and Go, Berg Balance Scale and SF-36 were identified as a core physiotherapy set [r9].", positive: "Change from the person's own baseline guides the plan.", refs: ["r9"] },
      { name: "Motor impersistence (milk-maid grip)", purpose: "Screen for HD motor signs.", procedure: "Ask the person to hold your two fingers in a steady grip.", positive: "Grip waxes and wanes involuntarily (clinical convention).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Unified Huntington's Disease Rating Scale (UHDRS), including Total Functional Capacity", use: "Disease severity and function." },
      { name: "Falls diary", use: "Frequency and circumstances." },
      { name: "SF-36", use: "Health-related quality of life [r9]." }
    ],
    imaging: [
      { modality: "Genetic testing", indication: "Suspected HD or predictive testing with counselling.", findings: "Expanded CAG repeat in HTT [r1]." },
      { modality: "MRI brain", indication: "Diagnostic doubt or other pathology.", findings: "Caudate and putamen atrophy in established disease." }
    ]
  },

  differentials: [
    { name: "Parkinson's disease", id: "parkinsons-disease", distinguishing: "Slowness and rest tremor predominate; no autosomal dominant chorea picture." },
    { name: "Atypical parkinsonism", id: "atypical-parkinsonism", distinguishing: "Parkinsonism with early falls, autonomic failure or apraxia, not chorea." },
    { name: "Cerebellar ataxia", id: "cerebellar-ataxia", distinguishing: "Intention tremor and dysmetria without flicking chorea." },
    { name: "Functional neurological disorder", id: "functional-neurological-disorder", distinguishing: "Inconsistent, distractible signs; still check genetics when family history exists." },
    { name: "Drug-induced or metabolic chorea", distinguishing: "Medicine exposure, thyroid, glucose or autoimmune causes; no family history needed." }
  ],

  redFlags: [
    "Talk of suicide or self-harm: do not leave the person alone; get urgent mental health help or call emergency services. Suicidal thoughts and attempts are more common in HD at all stages, especially with depression or previous attempts [r12,r11].",
    "Fever with new severe rigidity or confusion in someone taking or recently changing antipsychotic or anti-chorea medicines: possible neuroleptic malignant syndrome (clinical convention); call an ambulance or activate the rapid response team.",
    "Choking, fever or breathlessness after eating: possible aspiration pneumonia; same-day medical review.",
    "Fall with head strike, loss of consciousness or new weakness: urgent medical assessment.",
    "Sudden change over hours or days: look for infection, medicine side effect, head injury (including subdural bleed) or stroke."
  ],

  management: {
    principles: "Multidisciplinary, stage-based and family-centred care [r1,r11]. Start exercise early, adapt it for cognition (routine, simple steps, carer involvement), and plan ahead for seating, equipment and care [r2,r9].",
    medical: [
      { name: "Medicines for chorea", description: "Deutetrabenazine lowered chorea scores compared with placebo over 12 weeks, without a significant balance benefit [r10]. Other options include tetrabenazine or antipsychotics (neuroleptics). Tetrabenazine is avoided with poorly managed depression or suicidal thoughts, and both can cause or increase rigidity [r11]. Watch for sleepiness, slowness, low mood and falls, and report new low mood the same day.", evidence: "moderate", recommendation: "consider", refs: ["r10", "r11"] },
      { name: "Psychiatric, cognitive and behavioural care", description: "Assessment and treatment of depression, irritability, apathy and suicide risk, with specialist teams.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r11"] },
      { name: "Nutrition and speech pathology", description: "Energy needs and swallow safety, including texture and tube feeding discussions.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r11"] },
      { name: "Disease-modifying therapy", description: "None is established; trials are ongoing [r1].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Aerobic exercise, alone or with resistance training", description: "Recommended at grade A to improve fitness and motor function [r2].", evidence: "strong", recommendation: "recommended", refs: ["r2"] },
      { name: "Supervised gait training", description: "Recommended at grade A to improve spatial and timing features of walking [r2].", evidence: "strong", recommendation: "recommended", refs: ["r2"] },
      { name: "Balance and exercise training", description: "Weak (grade B) evidence for better balance; it has not been shown to reduce fall frequency [r2].", evidence: "limited", recommendation: "consider", refs: ["r2"] },
      { name: "Walking aids, such as a four-wheeled walker", description: "The European guideline advises considering assistive devices recommended by a physiotherapist or occupational therapist to improve stability and reduce fall risk [r11].", evidence: "limited", recommendation: "consider", refs: ["r11"] },
      { name: "Respiratory muscle training", description: "Inspiratory and expiratory training improves breathing function (grade B) [r2]. A pilot trial in 18 people found higher mouth pressures but little effect on swallowing or walking distance [r6].", evidence: "limited", recommendation: "consider", refs: ["r2", "r6"] },
      { name: "Transfers, floor recovery and carer strategies", description: "Weak evidence that training these in mid-stage disease may improve performance [r2].", evidence: "limited", recommendation: "recommended", refs: ["r2"] },
      { name: "Late-stage positioning, seating and carer training", description: "Expert consensus [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Restraints or forceful holding to stop chorea", description: "Do not use restraint to control movement; pad and protect instead (safe-care convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Regular exercise is worthwhile at every stage you can manage it.",
      "Keep a routine; do one thing at a time and allow extra time.",
      "Make home safer: clear floors, firm chairs with arms, padding where needed.",
      "Eat slowly, upright, and report coughing or weight loss.",
      "Genetic counselling is available for family members before any testing."
    ]
  },

  rehab: {
    overview: "Set goals with the person and carers, use simple, repeated, task-based practice and supervision that matches cognition and falls risk. Judge progress against the person's own baseline; keeping function counts as success.",
    stages: [
      {
        name: "Hospital or acute setback",
        timeframe: "During admission after a fall, infection or behaviour change",
        goals: ["Safe mobility", "Chest care", "Preserve routine"],
        precautions: ["Check swallow plan", "Padding and low bed for large involuntary movements", "Calm, single instructions"],
        exercises: [
          { name: "Sit-to-stand with support", dosage: "2 sets of 5, twice daily (clinical convention)", cues: "Feet set, hands on arms of chair", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supervised walking", dosage: "Short bouts 3–4 times a day with a belt", cues: "Wide base, slow turns", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Breathing and huff", dosage: "5 deep breaths and 2 huffs, several times daily (clinical convention)", cues: "Sit upright", figure: { pose: "ex-huff", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Stable observations", "Mobility plan agreed with staff and family"]
      },
      {
        name: "Early disease: build fitness",
        timeframe: "From diagnosis while independent",
        goals: ["Aerobic fitness and strength", "Exercise habit"],
        precautions: ["Cardiac screen before vigorous work", "Choose machines with support"],
        exercises: [
          { name: "Stationary cycling or treadmill walking", dosage: "20–30 minutes, 3 times a week at moderate effort (clinical convention)", cues: "Talk test: can speak in short sentences", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Resistance training for legs and trunk", dosage: "2–3 sets of 8–12, twice a week (clinical convention)", cues: "Controlled lowering", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Walking with step targets", dosage: "10 minutes, 3 times a week", cues: "Even, steady steps", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Sessions completed for several weeks without falls or adverse effects", "Walk or balance measure maintained or improved"]
      },
      {
        name: "Middle disease: balance and daily tasks",
        timeframe: "When falls or help with daily tasks appear",
        goals: ["Fewer injuries", "Transfers and floor recovery", "Breathing strength"],
        precautions: ["Close supervision", "Harness or rail for challenging balance"],
        exercises: [
          { name: "Tandem and weight-shift balance", dosage: "3 × 30 s each, 3 times a week, beside a rail (clinical convention)", cues: "Fix eyes on a spot", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Getting down to and up from the floor", dosage: "2–3 repetitions, weekly, only if safe (clinical convention)", cues: "Use a sturdy chair; same steps every time", figure: { pose: "kneel", view: "lateral", props: ["chair"] } },
          { name: "Inspiratory and expiratory muscle training", dosage: "The pilot trial used 5 sets of 5 breaths for each, 6 days a week for 4 months, progressing resistance from 30% to 75% of maximum pressure [r6]", cues: "Seal lips; sit upright", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Carer can cue and assist safely", "Falls pattern reviewed and hazards addressed"]
      },
      {
        name: "Late disease: comfort and positioning",
        timeframe: "Full-time care",
        goals: ["Comfort and skin protection", "Safe eating posture", "Carer confidence"],
        precautions: ["No restraint", "Padded seating; watch for skin shear"],
        exercises: [
          { name: "Assisted range of motion", dosage: "Gentle, daily, 5 repetitions per joint (clinical convention)", cues: "Slow, never force", figure: { pose: "bed-supine", view: "lateral", props: ["hospital-bed"] } },
          { name: "Supported sitting and positioning", dosage: "Change position regularly, at least every 2 hours (clinical convention)", cues: "Head and trunk supported", figure: { pose: "wheelchair-sit", view: "lateral", props: ["wheelchair"] } },
          { name: "Supported standing when safe", dosage: "A few minutes with two helpers, as tolerated (clinical convention)", cues: "Stop if distressed", figure: { pose: "tilt-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Skin intact and comfortable", "Care plan working for carers"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Activity is safe for current balance, judgement and behaviour", "Supervision arranged for water, heights and roads", "Driving reviewed under local licensing rules"],
    tests: ["Berg Balance Scale", "Six Minute Walk Test"]
  },
  prognosis: "HD is progressive and fatal [r4]. Repeat length is related to the clinical picture, but it cannot give one person an exact timeline [r1]. Function can often be supported for a long time with exercise, equipment and coordinated care.",
  prevention: ["The genetic cause cannot be prevented; genetic counselling supports family planning", "Prevent secondary harm: falls, aspiration, deconditioning and pressure injury"],
  clinicalPearls: [
    "Cognition limits learning: use routine, repetition and carer involvement.",
    "Apathy is not refusal: schedule sessions and start them together.",
    "Anti-chorea medicines can add slowness, sedation and low mood; tell the prescriber about changes.",
    "Better balance scores do not mean fewer falls have been proven [r2]."
  ],
  related: ["parkinsons-disease", "atypical-parkinsonism", "cerebellar-ataxia", "dementia", "frailty-falls"],

  safety: {
    beforeTreatment: [
      "Falls and injuries since last visit, and any head strike.",
      "Mood, irritability and carer concerns; assess suicide risk at every stage, especially around diagnosis and when daily life is first affected [r11].",
      "Swallow advice, chest status, fatigue and food intake.",
      "Sedating medicine changes and resting heart rate and blood pressure."
    ],
    stopCriteria: [
      "Chest pain, unusual breathlessness, faintness or new irregular pulse: stop and seek medical help (clinical convention; follow local policy).",
      "Choking or wet, gurgling voice: stop, sit upright, escalate.",
      "Rising agitation or distress: stop and try again later.",
      "Disclosure of suicidal thoughts: stay with the person and escalate at once.",
      "Sudden drowsiness, new stiffness or new falls after a medicine change: stop and contact the prescriber."
    ],
    precautions: [
      "Belt and close guard for standing tasks; clear space for sudden movements.",
      "Protect skin from repeated rubbing; pad equipment.",
      "No restraint to control chorea.",
      "No food or drink unless cleared by swallow advice."
    ]
  },

  references: [
    { id: "r1", citation: "Bates GP, Dorsey R, Gusella JF, et al. Huntington disease. Nat Rev Dis Primers. 2015;1:15005.", pmid: "27188817", doi: "10.1038/nrdp.2015.5", type: "narrative-review", year: 2015 },
    { id: "r2", citation: "Quinn L, Kegelmeyer D, Kloos A, et al. Clinical recommendations to guide physical therapy practice for Huntington disease. Neurology. 2020;94(5):217-228.", pmid: "31907286", doi: "10.1212/WNL.0000000000008887", type: "clinical-practice-guideline", year: 2020 },
    { id: "r3", citation: "Medina A, Mahjoub Y, Shaver L, et al. Prevalence and Incidence of Huntington's Disease: An Updated Systematic Review and Meta-Analysis. Mov Disord. 2022;37(12):2327-2335.", pmid: "36161673", doi: "10.1002/mds.29228", type: "meta-analysis", year: 2022 },
    { id: "r4", citation: "Ross CA, Tabrizi SJ. Huntington's disease: from molecular pathogenesis to clinical treatment. Lancet Neurol. 2011;10(1):83-98.", pmid: "21163446", doi: "10.1016/S1474-4422(10)70245-3", type: "narrative-review", year: 2011 },
    { id: "r5", citation: "Grimbergen YAM, Knol MJ, Bloem BR, et al. Falls and gait disturbances in Huntington's disease. Mov Disord. 2008;23(7):970-976.", pmid: "18381643", doi: "10.1002/mds.22003", type: "cohort", year: 2008 },
    { id: "r6", citation: "Reyes A, Cruickshank T, Nosaka K, et al. Respiratory muscle training on pulmonary and swallowing function in patients with Huntington's disease: a pilot randomised controlled trial. Clin Rehabil. 2015;29(10):961-73.", pmid: "25552526", doi: "10.1177/0269215514564087", type: "rct", year: 2015 },
    { id: "r7", citation: "Shoulson I, Fahn S. Huntington disease: clinical care and evaluation. Neurology. 1979;29(1):1-3.", pmid: "154626", doi: "10.1212/wnl.29.1.1", type: "other", year: 1979 },
    { id: "r8", citation: "Tabrizi SJ, Schobel S, Gantman EC, et al. A biological classification of Huntington's disease: the Integrated Staging System. Lancet Neurol. 2022;21(7):632-644.", pmid: "35716693", doi: "10.1016/S1474-4422(22)00120-X", type: "consensus-statement", year: 2022 },
    { id: "r9", citation: "Fritz NE, Kegelmeyer DA, Rao AK, et al. Clinical Decision Trees to Guide Physical Therapy Management of Persons with Huntington's Disease. J Huntingtons Dis. 2022;11(4):435-453.", pmid: "36155527", doi: "10.3233/JHD-220549", type: "narrative-review", year: 2022 },
    { id: "r10", citation: "Huntington Study Group, Frank S, Testa CM, et al. Effect of Deutetrabenazine on Chorea Among Patients With Huntington Disease: A Randomized Clinical Trial. JAMA. 2016;316(1):40-50.", pmid: "27380342", doi: "10.1001/jama.2016.8655", type: "rct", year: 2016 },
    { id: "r11", citation: "Bachoud-Lévi AC, Ferreira J, Massart R, et al. International Guidelines for the Treatment of Huntington's Disease. Front Neurol. 2019;10:710.", pmid: "31333565", doi: "10.3389/fneur.2019.00710", type: "clinical-practice-guideline", year: 2019 },
    { id: "r12", citation: "Kachian ZR, Cohen-Zimerman S, Bega D, et al. Suicidal ideation and behavior in Huntington's disease: Systematic review and recommendations. J Affect Disord. 2019;250:319-329.", pmid: "30875675", doi: "10.1016/j.jad.2019.03.043", type: "systematic-review", year: 2019 }
  ],

  animation: {
    title: "How Huntington's disease affects movement",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: -30 } },
          { t: 1.0, pose: "ataxic-walk-r", joints: { neck: 14, shoulderR: 40, elbowR: 70 }, root: { x: -20 } },
          { t: 2.1, pose: "ataxic-walk-l", joints: { neck: -10, shoulderL: -30, trunk: 14 }, root: { x: -8 } },
          { t: 3.1, pose: "ataxic-walk-r", joints: { neck: 6, shoulderR: -25, trunk: -8, wristR: 40 }, root: { x: 0 } },
          { t: 4.2, pose: "ataxic-walk-l", joints: { shoulderL: 55, elbowL: 40, trunk: 16 }, root: { x: 10 } },
          { t: 5.4, pose: "ataxic-walk-r", joints: { neck: -8, trunk: -6, shoulderR: -20 }, root: { x: 14 } },
          { t: 6.6, pose: "ataxic-walk-l", joints: { neck: 10, trunk: 6 }, root: { x: 20 } }
        ],
        highlights: [{ t: [1, 6], at: "handR" }],
        captions: [
          { t: 0, text: "Small, random flicking movements start to appear." },
          { t: 2.1, text: "Walking becomes irregular, with a swaying trunk." },
          { t: 4.2, text: "The movements are involuntary and hard to suppress." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "The source is deep in the brain." }] },
      {
        type: "closeup", label: "Striatum", duration: 9, scene: "brain-deep",
        actions: [
          { t: 0, do: "highlight", target: "caudate" },
          { t: 0, do: "highlight", target: "putamen" },
          { t: 0.2, do: "camera", at: "ventricleCentre", zoom: 1.8, dur: 1.2 },
          { t: 0.4, do: "pulse", target: "caudate", at: "periventricularRight" },
          { t: 0.5, do: "label", target: "caudate", text: "Caudate" },
          { t: 0.8, do: "label", target: "putamen", at: "leftPutamen", text: "Putamen" },
          { t: 2.5, do: "atrophy", target: "caudate", amount: 0.8, dur: 2 },
          { t: 2.8, do: "atrophy", target: "putamen", amount: 0.6, dur: 2 },
          { t: 5.0, do: "label", target: "lateralVentricles", at: "ventricleCentre", text: "Ventricles widen" },
          { t: 5.0, do: "pressure", target: "lateralVentricles", amount: 0.15 },
          { t: 6.6, do: "camera", zoom: 1, dur: 1 },
          { t: 6.8, do: "atrophy", target: "cortex", amount: 0.6, dur: 1.2 },
          { t: 7.0, do: "label", target: "cortex", at: "watershedRight", text: "Cortex thins" }
        ],
        captions: [
          { t: 0, text: "The caudate and putamen help select and restrain movement." },
          { t: 2.5, text: "In Huntington's disease they shrink, so unwanted movements escape." },
          { t: 5.0, text: "As they waste, the fluid spaces beside them enlarge." },
          { t: 6.8, text: "The cortex is affected too, changing thinking and behaviour." }
        ]
      },
      {
        type: "micro", label: "Cell changes", duration: 9, tissue: "neurodegeneration",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "tangles" }, { t: 3.6, stage: "synapse-loss" },
          { t: 5.2, stage: "neurone-loss" }, { t: 6.8, stage: "network-failure" }, { t: 8.0, stage: "reserve" }
        ],
        captions: [
          { t: 0, text: "Healthy striatal neurones filter movement commands." },
          { t: 1.6, text: "Faulty huntingtin protein builds up inside them." },
          { t: 3.6, text: "Connections are lost before the cells die." },
          { t: 5.2, text: "Neurones are lost and the network fails." },
          { t: 8.0, text: "Exercise improves fitness, motor function and walking; it does not cure the disease." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N3" }
};
