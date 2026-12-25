export default {
  id: "cervical-dystonia",
  name: "Cervical dystonia",
  shortName: "Cervical dystonia",
  aka: ["spasmodic torticollis", "torticollis spasmodica", "focal neck dystonia", "CD", "wry neck (dystonic)"],
  region: "brain",
  tissues: ["brain", "muscle"],
  onset: "gradual",
  mechanismType: ["insidious", "genetic"],
  populations: ["adults, typically with onset in mid-life", "people with a family history of dystonia (a minority)"],
  sports: [],
  urgency: "routine",
  summary: "A focal dystonia in which involuntary neck muscle contractions twist or tilt the head, often with pain and tremor. Botulinum toxin is the main treatment; physiotherapy can be a useful add-on.",
  keyFacts: [
    { label: "What it is", value: "Sustained or intermittent neck muscle contractions causing abnormal, often repetitive movements or postures" },
    { label: "Key sign", value: "A sensory trick (geste antagoniste), such as touching the face, may briefly ease the posture" },
    { label: "Key test", value: "Diagnosis is clinical; severity is often rated with the TWSTRS scale" },
    { label: "Main treatment", value: "Botulinum toxin injections into the overactive muscles, repeated as the effect wears off" },
    { label: "Physio evidence", value: "Mixed: specialised programs have not clearly beaten standard physiotherapy; one small trial favoured adding physiotherapy to injections" }
  ],
  overview: "Dystonia is a movement disorder of sustained or intermittent muscle contractions that cause abnormal, often repetitive movements, postures or both; the movements are patterned and twisting and may be tremulous [r1]. Cervical dystonia affects the neck, and pain is relatively common with it [r2].\n\nIt is a neurological condition, not a psychological one or a stiff neck from a minor strain. Sensory tricks and pain are characteristic features [r2,r3], and dystonia is classified by clinical features and cause [r1].",

  epidemiology: {
    text: "A meta-analysis estimated the prevalence of all primary dystonia at 16.43 per 100,000, and the authors believe this is likely an underestimate [r4]. Most primary dystonias start in adulthood [r2]. Cervical dystonia is one of the common focal forms.",
    riskFactors: {
      intrinsic: ["Adult age", "Family history of dystonia or tremor in some people", "Some genetic causes, more often with early or widespread onset"],
      extrinsic: ["Neck or head injury is reported before onset by some people; a causal link is uncertain", "Dopamine-blocking medicines can cause a similar (acquired) dystonia"]
    }
  },

  mechanism: {
    summary: "Brain circuits that select and restrain movement (basal ganglia, cerebellum, sensorimotor cortex) send excessive, poorly coordinated signals to neck muscles. Voluntary movement often triggers or worsens it, and nearby muscles can be drawn in.",
    sequence: [
      "Neck discomfort, stiffness or a mild head pull or tremor appears gradually.",
      "The head turns, tilts, flexes or extends involuntarily, often worse with walking or stress.",
      "A light touch to the face or head may ease it for a moment.",
      "Muscles that are constantly active become painful and enlarged; antagonists weaken.",
      "Focal dystonia can occasionally remit, sometimes for years [r2].",
      "Without treatment, long-standing severe dystonia can lead to a fixed posture [r2]."
    ],
    variants: [
      { name: "Torticollis (rotation)", description: "The head turns to one side." },
      { name: "Laterocollis, anterocollis and retrocollis", description: "Side tilt, forward flexion or backward extension, often combined." },
      { name: "Dystonic head tremor", description: "Rhythmic or jerky head movement that can lessen with a sensory trick or particular position." }
    ]
  },

  anatomy: {
    text: "Head position depends on many paired neck muscles. In cervical dystonia, different combinations overact, so the pattern must be assessed individually before injection or exercise.",
    structures: [
      { name: "Sternocleidomastoid", role: "Turns the head to the opposite side and tilts to the same side." },
      { name: "Splenius capitis and cervicis", role: "Turn and tilt to the same side and extend." },
      { name: "Upper trapezius and levator scapulae", role: "Shoulder elevation, side flexion and extension." },
      { name: "Semispinalis and suboccipital muscles", role: "Extend the head and upper neck." },
      { name: "Deep neck flexors", role: "Control head position and posture." },
      { name: "Basal ganglia, cerebellum and cortex", role: "Plan and restrain movement." }
    ]
  },

  pathophysiology: {
    tissueDamage: "There is no inflammation or tissue injury at the start. The problem lies in how the brain networks control muscles: excess and overflow activation, and altered sensory processing [r1]. Muscles exposed to long-term overactivity can hypertrophy and become painful, and joints can stiffen.",
    structures: [
      { name: "Sensorimotor network", effect: "Abnormal motor output and reduced inhibition." },
      { name: "Neck joints and discs", effect: "Asymmetrical loading; secondary degeneration or nerve root irritation can develop." },
      { name: "Neck muscles", effect: "Overactivity in some, inhibition and weakness in others." }
    ],
    muscles: [
      { name: "Sternocleidomastoid, splenius, trapezius", effect: "Commonly overactive; pattern varies with head position." },
      { name: "Antagonists", effect: "Weaker and lengthened, partly from disuse." },
      { name: "Shoulder girdle", effect: "Elevated shoulder and compensatory trunk posture." }
    ],
    cellular: [
      { phase: "Network dysfunction", timing: "At onset", description: "Signals to neck muscles are excessive and poorly selective." },
      { phase: "Muscle adaptation", timing: "Months to years", description: "Overactive muscle enlarges; underused muscle weakens." },
      { phase: "Botulinum effect", timing: "After injection", description: "Acetylcholine release is blocked at the injected junctions, then gradually recovers as nerve endings restore function." }
    ],
    systems: [
      { system: "Nervous", effect: "Abnormal motor control and sensory processing." },
      { system: "Pain", effect: "Pain is relatively common and adds to disability [r2]." },
      { system: "Psychological", effect: "Anxiety, low mood, stigma and avoidance of social activity." },
      { system: "Musculoskeletal", effect: "Neck, shoulder and back strain, reduced range." },
      { system: "Daily function", effect: "Difficulty with driving, reading, screens and walking." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Cervical dystonia is usually long-term; the phases below describe a treatment cycle, not healing. Injection timing is set by the treating clinician.",
    healing: [
      { phase: "Onset of injection effect", startDay: 3, endDay: 14, description: "Weakening begins over days (usual clinical convention)." },
      { phase: "Peak effect", startDay: 14, endDay: 56, description: "Often the best window for active practice (usual clinical convention)." },
      { phase: "Wearing off", startDay: 56, endDay: 112, description: "Symptoms gradually return; reinjection is planned (usual clinical convention)." }
    ],
    milestones: [
      { label: "Home program started", day: 14, note: "After injection, if comfortable" },
      { label: "Review of response", day: 42, note: "Clinical convention" },
      { label: "Next injection planning", day: 90, note: "Interval varies by person and product" }
    ],
    returnToSport: "Most activity can continue, adapted to symptoms; follow local licensing rules before driving if the head cannot be turned or held safely."
  },

  clinicalPresentation: {
    symptoms: ["Head pulling, turning or tilting", "Neck and shoulder pain", "Head tremor or jerks", "Fatigue, difficulty reading or driving", "Embarrassment, low mood"],
    signs: ["Patterned abnormal head posture or movement", "Sensory trick that reduces it", "Hypertrophy of overactive muscles", "Shoulder elevation", "Posture that changes with position, task or stress"]
  },

  assessment: {
    subjective: [
      "Onset, pattern, triggers, relieving tricks and positions.",
      "Pain, sleep, mood and impact on work, driving and social life.",
      "Injection dates, response, side effects (swallowing, neck weakness) and next review.",
      "Medicines, including any dopamine-blocking drugs, and family history."
    ],
    observation: ["Resting head posture and movement sitting, standing and walking", "Shoulder height and trunk compensation", "Effect of sensory trick and eyes closed"],
    palpation: ["Overactive and tender muscles (sternocleidomastoid, splenius, trapezius, levator)", "Muscle bulk side to side"],
    rangeOfMotion: ["Active and passive cervical range in all planes (note whether the posture can be corrected)", "Shoulder and thoracic mobility"],
    strength: ["Antagonist strength and endurance", "Deep neck flexor control", "Scapular stabilisers"],
    neuro: ["Upper limb neurological examination if there is arm pain or numbness", "Screen for other movement signs (tremor elsewhere, parkinsonism)"],
    functional: ["Time able to hold head midline", "Walking, reading or screen tolerance", "Ability to check blind spots"],
    specialTests: [
      { name: "Sensory trick (geste antagoniste)", purpose: "Characteristic feature supporting dystonia.", procedure: "Ask the person what eases the movement, then observe a light touch to the chin, cheek or back of head.", positive: "A temporary reduction in the dystonic posture or movement [r3].", refs: ["r3"] },
      { name: "TWSTRS", purpose: "Rate severity, disability and pain.", procedure: "Clinician-rated severity scale plus patient-reported disability and pain subscales.", positive: "Tracks change over time rather than diagnosing; used as the primary outcome in a physiotherapy trial [r5].", refs: ["r5"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Toronto Western Spasmodic Torticollis Rating Scale (TWSTRS)", use: "Severity, disability and pain." },
      { name: "Cervical Dystonia Impact Profile (CDIP-58)", use: "Quality of life." },
      { name: "Pain numeric rating scale", use: "Pain tracking." }
    ],
    imaging: [
      { modality: "None routinely", indication: "Typical adult-onset focal presentation.", findings: "Diagnosis is clinical [r2]." },
      { modality: "Neck or brain imaging", indication: "Acute onset, fixed posture, neurological signs, trauma, fever or young onset.", findings: "Looks for fracture, infection, tumour or other cause." }
    ]
  },

  differentials: [
    { name: "Acute wry neck", id: "acute-wry-neck", distinguishing: "Sudden painful restriction after waking or a movement, settling over days; no patterned movement or sensory trick." },
    { name: "Cervical radiculopathy", id: "cervical-radiculopathy", distinguishing: "Arm pain, sensory or reflex change." },
    { name: "Cervical spine fracture or instability", id: "cervical-spine-fracture", distinguishing: "Trauma, severe pain, guarding: immobilise and refer." },
    { name: "Degenerative cervical myelopathy", id: "degenerative-cervical-myelopathy", distinguishing: "Clumsy hands, gait change, upper motor neurone signs." },
    { name: "Functional neurological disorder", id: "functional-neurological-disorder", distinguishing: "Sudden fixed posture, variable and distractible features." },
    { name: "Atlantoaxial or infective causes", distinguishing: "Child or recent throat or neck infection with fixed painful torticollis: urgent review." }
  ],

  redFlags: [
    "Sudden fixed torticollis after trauma, or with fever, neck stiffness, severe headache or neurological signs: urgent medical assessment or call an ambulance.",
    "New difficulty swallowing, breathing or speaking after botulinum toxin injections, which can appear days or weeks later: seek emergency care at once.",
    "Fever, chest signs or breathlessness in someone with swallowing difficulty: possible aspiration pneumonia; same-day medical review.",
    "Sudden return of severe dystonia in someone with a deep brain stimulator: possible device or battery failure; contact the neurosurgical or neurology team urgently.",
    "Arm weakness, gait change or bladder or bowel change: urgent assessment for cord compression.",
    "Severe low mood or thoughts of self-harm: urgent mental health help."
  ],

  management: {
    principles: "Specialist diagnosis and botulinum toxin form the usual base, with physiotherapy to support pain, control and activity [r6,r5]. Set realistic goals, teach self-management, and time harder work around the injection cycle.",
    medical: [
      { name: "Botulinum toxin injections", description: "A Cochrane review of botulinum toxin type A found a mean 8-point greater reduction in TWSTRS total score than placebo 4 weeks after one injection session, with more neck weakness (14%), dysphagia (11%) and tiredness or general weakness (8%) in treated people [r6]. Ask about swallowing and head control after every injection.", evidence: "moderate", recommendation: "recommended", refs: ["r6"] },
      { name: "Oral medicines", description: "Anticholinergics or other agents may be tried; side effects can include drowsiness and dry mouth.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Pallidal deep brain stimulation", description: "For medication- and injection-refractory cases: a sham-controlled trial showed greater reduction in TWSTRS severity at 3 months (5.1 versus 1.3 points) [r7].", evidence: "moderate", recommendation: "consider", refs: ["r7"] }
    ],
    physio: [
      { name: "Tailored exercise added to botulinum toxin", description: "A small crossover trial (18 completers) found greater gains in TWSTRS total score, disability and pain with a 6-week program plus injections than injections alone [r8].", evidence: "limited", recommendation: "consider", refs: ["r8"] },
      { name: "Specialised dystonia physiotherapy versus standard care", description: "Two trials found no clear difference between specialised and standard physiotherapy on the main outcome: in one (110 patients) both groups improved [r5]; in another (96 patients) disability was similar at 12 months, with better self-perceived improvement and lower costs for the specialised program [r9].", evidence: "moderate", recommendation: "consider", refs: ["r5", "r9"] },
      { name: "Kinesiology taping", description: "After injections it did not add to severity reduction, though quality of life improved in one small study [r10]; a second trial found no benefit on non-motor symptoms [r11].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r10", "r11"] },
      { name: "Education, pain self-management and pacing", description: "Explain the condition, sensory tricks and positions that help.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Forceful passive correction or neck manipulation", description: "Do not force the head or manipulate a dystonic neck (safe-care convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "This is a brain signal problem, not damage or weakness of willpower.",
      "Keep moving and exercising within comfort.",
      "Use your sensory trick and supportive positions when helpful.",
      "Plan demanding tasks around your injection cycle.",
      "Report swallowing problems or marked neck weakness after injections straight away; call emergency services if breathing or swallowing is hard."
    ]
  },

  rehab: {
    overview: "Gentle, active control training rather than forceful stretching. Practise holding and moving away from the pull, strengthen antagonists, keep general fitness, and review against TWSTRS and personal goals.",
    stages: [
      {
        name: "Settle and learn",
        timeframe: "Weeks 1–2 of a program",
        goals: ["Understand the pattern", "Ease pain"],
        precautions: ["Check for side effects after injections"],
        exercises: [
          { name: "Relaxed breathing with head supported", dosage: "5 minutes, 2–3 times a day (clinical convention)", cues: "Support head on a pillow; let shoulders drop", figure: { pose: "lie-supine", view: "lateral", props: ["mat", "pillow"] } },
          { name: "Gentle range of motion away from the pull", dosage: "5–10 slow repetitions, twice daily (clinical convention)", cues: "Move only as far as comfortable", figure: { pose: "sit", view: "anterior", props: ["chair"] } },
          { name: "Deep neck flexor nod", dosage: "10 × 5-second holds, daily (clinical convention)", cues: "Small nod, no chin poke", figure: { pose: "ex-chin-tuck", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Can describe the pattern and sensory trick", "Pain settles to a tolerable level"]
      },
      {
        name: "Active control",
        timeframe: "Weeks 2–8, often around the peak injection effect",
        goals: ["Hold head nearer midline", "Strengthen antagonists"],
        precautions: ["Lower load if neck weakness after injections"],
        exercises: [
          { name: "Midline holding with a mirror", dosage: "5 × 30 seconds, daily (clinical convention)", cues: "Move gently into correction and breathe", figure: { pose: "sit-desk", view: "anterior", props: ["chair"] } },
          { name: "Isometric antagonist holds", dosage: "5–10 × 5 seconds, gentle effort, daily (clinical convention)", cues: "Push lightly into your hand", figure: { pose: "ex-neck-isometric", view: "lateral", props: ["chair"] } },
          { name: "Scapular rows", dosage: "2–3 sets of 10–12, 3 times a week (clinical convention)", cues: "Shoulders down and back", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Longer midline hold or smoother movement", "No sustained flare after exercise"]
      },
      {
        name: "Function and fitness",
        timeframe: "Weeks 8 onwards",
        goals: ["Use control in daily tasks", "General fitness"],
        precautions: ["Avoid positions that cause severe spasm"],
        exercises: [
          { name: "Head control during walking", dosage: "10–20 minutes, 3–5 times a week (clinical convention)", cues: "Look at a distant target", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Aerobic exercise", dosage: "Build toward 150 minutes a week of moderate activity (general activity convention)", cues: "Choose enjoyable activity", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Task practice: screen and reading", dosage: "Short blocks with breaks, daily (clinical convention)", cues: "Set screen where control is easiest", figure: { pose: "sit-desk", view: "lateral", props: ["chair", "desk"] } }
        ],
        progressionCriteria: ["Participates in chosen activities with acceptable symptoms", "Independent home program"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Can turn and hold the head well enough for the activity", "No marked post-injection weakness or swallowing problem", "Symptoms settle after activity"],
    tests: []
  },
  prognosis: "Cervical dystonia is usually long-lasting; some people with focal dystonia have remissions lasting years [r2]. In a physiotherapy trial both groups improved, with most of the change in the first four weeks [r5]; with injections continuing, this cannot be attributed to physiotherapy alone.",
  prevention: ["No known way to prevent primary cervical dystonia", "Review dopamine-blocking medicines if symptoms begin after starting one"],
  clinicalPearls: [
    "A sensory trick is a strong clue to dystonia [r3].",
    "Note the date of the last injection alongside every outcome score.",
    "In a small study, taping after injections did not add to the reduction in severity [r10].",
    "A specialised program was not clearly better than standard neck physiotherapy advice [r5]."
  ],
  related: ["acute-wry-neck", "cervical-radiculopathy", "cervicogenic-headache", "parkinsons-disease", "functional-neurological-disorder"],

  safety: {
    beforeTreatment: [
      "Recent injections: date, muscles, any neck weakness, swallowing or breathing difficulty (ask about coughing with food or drink); refer mild new swallowing change to the injector and speech pathology the same day.",
      "Recent trauma, fever, arm neurological signs or sudden change.",
      "Deep brain stimulator: note device and check electrotherapy advice.",
      "Mood and drowsiness from medicines."
    ],
    stopCriteria: [
      "New swallowing, breathing or speech difficulty: stop and call emergency services.",
      "Dizziness, visual change, sudden severe neck pain or headache, or arm or leg symptoms: stop and arrange urgent medical review.",
      "Pain or spasm that rises sharply and does not settle: stop and reassess (clinical convention)."
    ],
    precautions: [
      "No manipulation or forceful passive correction.",
      "Reduce load if post-injection neck weakness is present.",
      "Deep brain stimulation: never use shortwave, microwave or other diathermy on any part of the body; diathermy has caused permanent brain damage [r12]. Check device advice before therapeutic ultrasound, electrical stimulation or MRI (manufacturer guidance).",
      "Neck weakness that stops the person holding the head up: no loaded neck work, and check they are safe to drive."
    ]
  },

  references: [
    { id: "r1", citation: "Albanese A, Bhatia K, Bressman SB, et al. Phenomenology and classification of dystonia: a consensus update. Mov Disord. 2013;28(7):863-73.", pmid: "23649720", doi: "10.1002/mds.25475", type: "consensus-statement", year: 2013 },
    { id: "r2", citation: "LeDoux MS. Dystonia: phenomenology. Parkinsonism Relat Disord. 2012;18 Suppl 1:S162-4.", pmid: "22166421", doi: "10.1016/S1353-8020(11)70050-5", type: "narrative-review", year: 2012 },
    { id: "r3", citation: "Poisson A, Krack P, Thobois S, et al. History of the 'geste antagoniste' sign in cervical dystonia. J Neurol. 2012;259(8):1580-4.", pmid: "22234840", doi: "10.1007/s00415-011-6380-7", type: "narrative-review", year: 2012 },
    { id: "r4", citation: "Steeves TD, Day L, Dykeman J, et al. The prevalence of primary dystonia: a systematic review and meta-analysis. Mov Disord. 2012;27(14):1789-96.", pmid: "23114997", doi: "10.1002/mds.25244", type: "meta-analysis", year: 2012 },
    { id: "r5", citation: "Counsell C, Sinclair H, Fowlie J, et al. A randomized trial of specialized versus standard neck physiotherapy in cervical dystonia. Parkinsonism Relat Disord. 2016;23:72-9.", pmid: "26723272", doi: "10.1016/j.parkreldis.2015.12.010", type: "rct", year: 2016 },
    { id: "r6", citation: "Rodrigues FB, Duarte GS, Marques RE, et al. Botulinum toxin type A therapy for cervical dystonia. Cochrane Database Syst Rev. 2020;11(11):CD003633.", pmid: "33180963", doi: "10.1002/14651858.CD003633.pub4", type: "systematic-review", year: 2020 },
    { id: "r7", citation: "Volkmann J, Mueller J, Deuschl G, et al. Pallidal neurostimulation in patients with medication-refractory cervical dystonia: a randomised, sham-controlled trial. Lancet Neurol. 2014;13(9):875-84.", pmid: "25127231", doi: "10.1016/S1474-4422(14)70143-7", type: "rct", year: 2014 },
    { id: "r8", citation: "Verriello L, Bellizzi F, Lettieri C, et al. Optimizing treatment for cervical dystonia: botulinum toxin alone or combined with physical therapy? Neurol Sci. 2026;47(1):69.", pmid: "41483253", doi: "10.1007/s10072-025-08636-3", type: "rct", year: 2026 },
    { id: "r9", citation: "van den Dool J, Visser B, Koelman JH, et al. Long-Term Specialized Physical Therapy in Cervical Dystonia: Outcomes of a Randomized Controlled Trial. Arch Phys Med Rehabil. 2019;100(8):1417-1425.", pmid: "30796919", doi: "10.1016/j.apmr.2019.01.013", type: "rct", year: 2019 },
    { id: "r10", citation: "Dec-Ćwiek M, Porębska K, Sawczyńska K, et al. KinesioTaping after botulinum toxin type A for cervical dystonia in adult patients. Brain Behav. 2022;12(4):e2541.", pmid: "35238494", doi: "10.1002/brb3.2541", type: "rct", year: 2022 },
    { id: "r11", citation: "Dec-Ćwiek M, Sawczyńska K, Porębska K, et al. KinesioTaping: impact on non-motor symptoms in cervical dystonia patients treated with botulinum toxin injection. Neurol Neurochir Pol. 2024;58(1):127-133.", pmid: "37376975", doi: "10.5603/PJNNS.a2023.0042", type: "rct", year: 2024 },
    { id: "r12", citation: "Nutt JG, Anderson VC, Peacock JH, et al. DBS and diathermy interaction induces severe CNS damage. Neurology. 2001;56(10):1384-6.", pmid: "11376192", doi: "10.1212/wnl.56.10.1384", type: "other", year: 2001 }
  ],

  animation: {
    title: "How cervical dystonia pulls the head",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "anterior", environment: "office",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.4, pose: "stand", joints: { neck: 12 }, root: { x: 0 } },
          { t: 3.2, pose: "stand", joints: { neck: 32, shoulderR: 14 }, root: { x: 0 } },
          { t: 4.6, pose: "dizzy-sway", joints: { neck: 20, trunk: 0, shoulderL: 10, elbowL: 8, hipR: 4, hipL: 4 }, root: { x: 0, roll: 0 } },
          { t: 5.6, pose: "dizzy-sway", joints: { neck: 4, trunk: 0, shoulderL: 10, elbowL: 8, hipR: 4, hipL: 4 }, root: { x: 0, roll: 0 } }
        ],
        highlights: [{ t: [1.4, 4.6], at: "neck" }],
        captions: [
          { t: 0, text: "While standing still, the head starts to drift off centre." },
          { t: 1.8, text: "Neck muscles contract involuntarily and hold the head tilted and turned." },
          { t: 4.6, text: "A light touch near the face can ease it for a while: a sensory trick." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "neck", captions: [{ t: 0, text: "Looking at the neck muscles." }] },
      {
        type: "closeup", label: "Neck muscles", duration: 9, scene: "neck-plexus",
        actions: [
          { t: 0, do: "highlight", target: "sternocleidomastoid" },
          { t: 0.4, do: "label", target: "sternocleidomastoid", text: "Sternocleidomastoid" },
          { t: 1.8, do: "spasm", target: "sternocleidomastoid" },
          { t: 3.0, do: "highlight", target: "upperTrapezius" },
          { t: 3.1, do: "pulse", target: "upperTrapezius", at: 0.8 },
          { t: 3.2, do: "label", target: "upperTrapezius", text: "Upper trapezius" },
          { t: 3.8, do: "spasm", target: "upperTrapezius" },
          { t: 6.0, do: "inflame", target: "upperTrapezius", amount: 0.3 },
          { t: 6.2, do: "pain", at: "headSide" }
        ],
        captions: [
          { t: 0, text: "Several paired muscles control head position." },
          { t: 1.8, text: "The brain drives some of them to contract when they should be quiet." },
          { t: 3.8, text: "Which muscles overact differs between people, so the pattern is assessed first." },
          { t: 6.0, text: "Constant activity is often painful." }
        ]
      },
      {
        type: "micro", label: "Botulinum effect", duration: 9, tissue: "neuromuscular-junction", variant: "botulinum",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.2, stage: "reduced-transmission" }, { t: 4.8, stage: "fibre-atrophy" }, { t: 6.8, stage: "reinnervation" }
        ],
        captions: [
          { t: 0, text: "A nerve releases acetylcholine to switch a muscle fibre on." },
          { t: 2.2, text: "Injected botulinum toxin blocks that release, so the muscle pulls less." },
          { t: 4.8, text: "The treated muscle weakens and can lose some bulk." },
          { t: 6.8, text: "Nerve endings recover and the effect wears off, so injections are repeated." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N3" }
};
