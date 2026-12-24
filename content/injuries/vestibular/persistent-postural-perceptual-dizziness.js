export default {
  id: "persistent-postural-perceptual-dizziness",
  name: "Persistent postural-perceptual dizziness (PPPD)",
  shortName: "PPPD",
  aka: ["PPPD", "3PD", "persistent postural perceptual dizziness", "chronic subjective dizziness", "visual vertigo", "phobic postural vertigo", "functional dizziness"],
  region: "vestibular",
  tissues: ["brain", "vestibular"],
  onset: "acute-or-gradual",
  mechanismType: ["functional"],
  populations: ["adults, including young adults", "people after a vestibular illness or concussion", "people with vestibular migraine", "people with anxiety or panic"],
  sports: [],
  urgency: "routine",
  summary: "Dizziness or unsteadiness on most days for 3 months or more, worse when upright, moving or in busy visual places. A positive, treatable diagnosis, not a structural or psychiatric one.",
  keyFacts: [
    { label: "Typical recovery", value: "Often persists without treatment [r1]; rehabilitation, medication and talking therapy can reduce disability, though evidence certainty is very low to moderate [r2,r3]" },
    { label: "Key test", value: "No laboratory test. Diagnosis needs all of the Bárány Society criteria A–E from the history [r1]" },
    { label: "Duration", value: "Symptoms on most days for 3 months or more [r1]" },
    { label: "Incidence", value: "Population frequency unknown; related diagnoses made up 15–20% of people seen for vestibular symptoms at specialist centres [r1]" },
    { label: "Imaging", value: "Not used to diagnose. Investigations are used to identify coexisting or alternative conditions [r1]" }
  ],
  overview: "Persistent postural-perceptual dizziness (PPPD) is a chronic functional vestibular disorder. The person has dizziness, unsteadiness or non-spinning vertigo on most days for 3 months or more, worse with upright posture, their own or passive movement, and moving or complex visual scenes [r1]. It is not a structural or psychiatric condition, and it may exist alongside other disorders [r1].\n\nIt usually starts after something that upsets balance, such as a vestibular illness, a migraine attack, a panic attack or a concussion. The acute problem settles but the brain stays in a high-alert balance mode [r1].\n\nPhysiotherapy is a core treatment: explaining the diagnosis, graded habituation to movement and visual motion, and retraining relaxed, automatic balance. Meta-analyses of vestibular rehabilitation report improvement, with very variable and mostly low quality studies [r4,r5].",

  epidemiology: {
    text: "No population studies exist. At specialist centres, related earlier diagnoses accounted for 15–20% of people presenting with vestibular symptoms, the most common diagnosis among young adults and second only to BPPV among all adults [r1]. After acute or episodic vestibular disorders, about 25% of patients had PPPD-like chronic dizziness or visual vertigo at 3–12 months, despite otherwise adequate recovery [r1].",
    riskFactors: {
      intrinsic: [
        "Anxiety-related personality traits such as high neuroticism and introversion; resilience and optimism were linked with lower risk (studied in the related conditions that informed the definition) [r1]",
        "Coexisting anxiety or depression, which is common [r1]",
        "A history of vestibular migraine or panic [r1]"
      ],
      extrinsic: [
        "A precipitating event: peripheral or central vestibular disorder (25–30% of cases), vestibular migraine (15–20%), panic or anxiety with prominent dizziness (15% each), concussion or whiplash (10–15%), autonomic disorders (7%) [r1]",
        "Avoidance of movement and busy places after the event (clinical observation; modifiable)"
      ]
    }
  },

  mechanism: {
    summary: "A balance-disrupting event triggers a normal protective response: stiffer posture, close attention to balance and reliance on vision. In PPPD that response does not switch off after the event has passed. The processes are not fully understood [r1].",
    sequence: [
      "A trigger causes vertigo, unsteadiness, dizziness or distress [r1].",
      "The body adopts a high-alert strategy: stiffened posture and heavy attention to balance.",
      "The trigger settles, but the strategy continues.",
      "Vision and self-monitoring are over-relied on, so busy scenes and movement feel unsettling.",
      "Avoidance reduces the chance to recalibrate.",
      "Symptoms settle into a persistent daily pattern, often worse later in the day [r1]."
    ],
    variants: [
      { name: "Onset after an acute event", description: "Chronic symptoms take over as the acute illness resolves [r1]." },
      { name: "Stuttering onset", description: "Days to weeks of symptoms after recurrent events such as BPPV, migraine or panic, which gradually merge [r1]." },
      { name: "Gradual onset", description: "Least common; with slow precipitants such as generalised anxiety, autonomic or degenerative disorders [r1]." }
    ]
  },

  anatomy: {
    text: "Upright balance combines signals from the inner ears, eyes and body position sensors. The brainstem and cerebellum run most of it automatically, while cortical areas handle spatial orientation, attention and judgements about threat. Research suggests PPPD involves changes in how these networks weigh and combine information, not damage to them [r1].",
    structures: [
      { name: "Inner ear", role: "Head motion and gravity sensing; often normal or compensated in PPPD" },
      { name: "Visual system", role: "Motion and orientation; over-weighted in many people with PPPD" },
      { name: "Somatosensory system", role: "Feet, ankles, neck: position and support surface" },
      { name: "Cerebellum and brainstem", role: "Automatic postural control" },
      { name: "Cortical spatial and threat networks", role: "Attention, orientation and fear responses" }
    ]
  },

  pathophysiology: {
    tissueDamage: "There is no tissue damage. Emerging research suggests functional changes in postural control, multisensory processing and cortical integration of spatial orientation with threat assessment [r1]. These are changes in how the system works, which is why they can be retrained.",
    structures: [
      { name: "Postural control system", effect: "Stiffened, high-alert strategy with more effort than needed [r1]" },
      { name: "Multisensory processing", effect: "Greater reliance on vision and poor filtering of visual motion [r1]" },
      { name: "Orientation and threat networks", effect: "Balance sensations are read as dangerous [r1]" }
    ],
    muscles: [
      { name: "Ankle muscles", effect: "Co-contraction even on easy surfaces" },
      { name: "Neck and shoulder muscles", effect: "Guarding, stiffness and headache" },
      { name: "Trunk and hip muscles", effect: "Rigid trunk and reduced natural sway" },
      { name: "General", effect: "Fatigue and deconditioning from effort and avoidance" }
    ],
    cellular: [
      { phase: "Trigger", timing: "Days", description: "Acute balance upset or distress [r1]" },
      { phase: "Adaptation", timing: "Weeks", description: "Protective strategies become habitual" },
      { phase: "Persistence", timing: "3 months or more", description: "Daily symptoms without ongoing need for the trigger [r1]" },
      { phase: "Retraining", timing: "Months", description: "Repeated graded exposure and relaxed movement allow recalibration" }
    ],
    systems: [
      { system: "Nervous", effect: "Altered sensory weighting and attention [r1]" },
      { system: "Visual", effect: "Visual motion and pattern sensitivity [r1]" },
      { system: "Musculoskeletal", effect: "Stiffness, neck pain and fatigue" },
      { system: "Psychological", effect: "Anxiety, low mood and avoidance, which often coexist [r1]" },
      { system: "Autonomic", effect: "Arousal symptoms in stressful environments" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "A long-term condition. The phases describe a typical course of treatment, not healing; day ranges are planning guides.",
    healing: [
      { phase: "Explanation and calming", startDay: 0, endDay: 14, description: "Understand the diagnosis and start gentle exposure" },
      { phase: "Graded habituation", startDay: 14, endDay: 90, description: "Daily movement and visual motion practice" },
      { phase: "Real-world return", startDay: 90, endDay: 180, description: "Shops, travel, screens, work and sport" },
      { phase: "Maintenance", startDay: 180, endDay: 365, description: "Manage flare-ups independently" }
    ],
    milestones: [
      { label: "Daily home program", day: 14, note: "Clinical convention" },
      { label: "Review Dizziness Handicap Inventory", day: 56, note: "Clinical convention" },
      { label: "Return to avoided places", day: 120, note: "Highly variable" }
    ],
    returnToSport: "Return gradually as movement and visual tolerance improve. Driving: most people need individual advice; follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: [
      "Dizziness, unsteadiness or swaying/rocking on most days for 3 months or more [r1]",
      "Worse when standing or walking [r1]",
      "Worse with self-motion or being moved, such as in cars or lifts [r1]",
      "Worse with moving or busy visual scenes: traffic, supermarket aisles, screens, patterned floors [r1]",
      "Symptoms often build through the day; brief spontaneous flares can occur [r1]"
    ],
    signs: [
      "Neurological and vestibular examination often normal or showing a compensated deficit [r1]",
      "Stiff, careful gait and reduced head movement",
      "Balance that improves when attention is distracted",
      "Signs of a coexisting condition may be present [r1]"
    ]
  },

  assessment: {
    subjective: [
      "How many days per month and how long per day (criteria: most days, 3 months or more) [r1]",
      "Effect of standing, walking, being driven, screens and busy places [r1]",
      "What started it: vestibular illness, migraine, panic, concussion, medical illness [r1]",
      "Ongoing spinning attacks, hearing change or neurological symptoms, which suggest another or additional disorder [r1]",
      "Avoidance, safety behaviours, beliefs about the symptoms, mood, sleep and risk",
      "Function: work, driving, shopping, exercise and family roles"
    ],
    observation: [
      "Posture and breathing; visible bracing",
      "Gait when observed and when distracted",
      "Eye and head movement during conversation"
    ],
    palpation: [
      "Neck, shoulder and jaw muscle tension",
      "Calf and ankle co-contraction in standing"
    ],
    rangeOfMotion: [
      "Cervical range, noting guarding and symptom response",
      "Ankle and hip range if gait is stiff"
    ],
    strength: [
      "Sit-to-stand and lower limb screen in deconditioned people",
      "Usually not the primary deficit"
    ],
    neuro: [
      "Full neurological and ocular motor screen to exclude other causes [r1]",
      "Head impulse, gaze-evoked nystagmus and positional tests to identify uncompensated loss or BPPV [r1]"
    ],
    functional: [
      "Balance on firm and foam surfaces with eyes open and closed, noting stiffness",
      "Functional Gait Assessment",
      "Visual motion tolerance with symptom rating",
      "Dual-task walking"
    ],
    specialTests: [
      { name: "Bárány Society criteria interview", purpose: "Make a positive diagnosis", procedure: "Check all of A (duration), B (three exacerbating factors), C (precipitant), D (distress or impairment) and E (not better explained) [r1].", positive: "All five criteria met.", refs: ["r1"] },
      { name: "Positional and head impulse tests", purpose: "Find treatable coexisting vestibular problems", procedure: "Dix-Hallpike, supine roll and head impulse tests after neck screening.", positive: "Nystagmus of BPPV or refixation saccade; treat or refer these as well.", refs: ["r1"] }
    ],
    clinicalRules: [
      { name: "Bárány Society diagnostic criteria", description: "Dizziness, unsteadiness or non-spinning vertigo on most days for 3 months or more; worse with upright posture, motion and visual stimuli; triggered by a balance-disrupting event; significant distress or impairment; not better explained [r1]." }
    ],
    outcomeMeasures: [
      { name: "Dizziness Handicap Inventory", use: "Most common outcome in treatment trials [r4,r5]" },
      { name: "Niigata PPPD Questionnaire", use: "Rates upright, movement and visual aggravating factors" },
      { name: "Hospital Anxiety and Depression Scale or GAD-7 and PHQ-9", use: "Screen and track mood [r3]" },
      { name: "Activities-specific Balance Confidence scale", use: "Balance confidence" }
    ],
    imaging: [
      { modality: "MRI brain", indication: "Red flags, abnormal neurological signs or atypical course", findings: "No diagnostic finding for PPPD" },
      { modality: "Vestibular function tests and audiometry", indication: "Suspected coexisting or uncompensated vestibular disorder", findings: "May be normal or show compensated loss [r1]" }
    ]
  },

  differentials: [
    { name: "Uncompensated vestibular neuritis", id: "vestibular-neuritis", distinguishing: "Head motion-provoked symptoms with signs of incomplete compensation, without persistent daily dizziness; both can coexist [r1]." },
    { name: "Vestibular migraine", id: "vestibular-migraine", distinguishing: "Discrete attacks of 5 minutes to 72 hours with migraine features; may coexist [r6]." },
    { name: "Benign paroxysmal positional vertigo", id: "bppv", distinguishing: "Seconds of positional vertigo with typical nystagmus." },
    { name: "Ménière's disease", id: "menieres-disease", distinguishing: "Attacks of 20 minutes to 12 hours with hearing loss [r7]." },
    { name: "Orthostatic hypotension", id: "orthostatic-hypotension", distinguishing: "Light-headed on standing with a measured blood pressure fall." },
    { name: "Persisting post-concussion symptoms", id: "persisting-post-concussion-symptoms", distinguishing: "Wider symptom cluster after head injury; PPPD can be one part." },
    { name: "Structural gait disorder or cerebellar disease", id: "cerebellar-ataxia", distinguishing: "Falls or near falls and abnormal neurological signs point beyond PPPD [r1]." }
  ],
  redFlags: [
    "New neurological signs, severe new headache or sudden vertigo: call an ambulance.",
    "New hearing loss: same-day medical review.",
    "Falls or near falls are not typical of PPPD alone: look for another cause [r1].",
    "Fainting, chest pain or palpitations with dizziness: urgent medical assessment.",
    "Thoughts of self-harm or severe depression: arrange immediate mental health support."
  ],

  management: {
    principles: "Give a positive, plain-language diagnosis; the symptoms are real and the system can be retrained. Combine vestibular rehabilitation with psychological therapy and medication where appropriate, and treat coexisting disorders. Progress gently: doses that cause large flares tend to reinforce avoidance (clinical convention).",
    medical: [
      { name: "SSRIs or SNRIs", description: "Commonly prescribed. A Cochrane review found no eligible placebo-controlled trials [r8]; a later meta-analysis with other comparisons found SSRIs plus rehabilitation better than either alone [r2]. Physio note: early nausea or dizziness can affect adherence; report worsening mood or thoughts of self-harm to the prescriber promptly.", evidence: "limited", recommendation: "consider", refs: ["r2", "r8"] },
      { name: "Cognitive behavioural therapy", description: "Adding CBT to other treatment improved disability and anxiety in a meta-analysis of six trials [r3].", evidence: "limited", recommendation: "recommended", refs: ["r3"] },
      { name: "Vestibular suppressant medicines", description: "Not a treatment for PPPD; sedation may slow adaptation.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    physio: [
      { name: "Vestibular rehabilitation and habituation", description: "Individualised graded movement, balance and visual motion exposure. Meta-analyses report improved disability, with high heterogeneity and few strong trials [r4,r5]. A Cochrane review of non-drug treatments found too little eligible evidence to conclude [r9].", evidence: "limited", recommendation: "recommended", refs: ["r4", "r5", "r9"] },
      { name: "Education and explanation", description: "Explain the high-alert balance loop and why graded exposure works.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Movement retraining with attention off balance", description: "Relaxed, automatic movement, dual tasks and reduced bracing.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Virtual reality exposure", description: "Virtual reality-based and customised programs both showed gains in a meta-analysis [r4].", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Non-invasive brain stimulation", description: "A network meta-analysis suggested balance and anxiety gains, with mostly high risk of bias [r10]. Research setting only.", evidence: "very-limited", recommendation: "consider", refs: ["r10"] },
      { name: "Aggressive high-dose exposure or rest and avoidance", description: "Large flares and avoidance both tend to maintain symptoms (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "PPPD is a recognised condition. Your symptoms are real, and nothing is being damaged when you move.",
      "The balance system is stuck on high alert and can relearn.",
      "Practise little and often; mild symptoms that settle are expected.",
      "Reduce safety habits, such as holding walls, step by step.",
      "Look after sleep, stress and mood; they affect symptoms."
    ]
  },

  rehab: {
    overview: "Start at a level the person can do without a large flare, then increase one thing at a time: duration, complexity, visual load or attention demands. A common clinical convention is to keep the rise within about 2 points on a 0–10 scale, settling within 30 minutes. Doses below are also conventions.",
    stages: [
      {
        name: "Settle and understand",
        timeframe: "Weeks 0–2",
        goals: ["Understand the diagnosis", "Reduce bracing", "Set a baseline"],
        precautions: ["Screen for red flags and mood risk"],
        exercises: [
          { name: "Relaxed breathing and grounding", dosage: "5 minutes, 2–3 times a day", cues: "Soft knees, long exhale", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Easy head movements in sitting", dosage: "3 × 10 each direction, twice daily", cues: "Smooth, not fast", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Daily walk", dosage: "10–15 minutes in a quiet place", cues: "Look ahead, swing arms", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Home program done most days", "Flares settle within 30 minutes (convention)"]
      },
      {
        name: "Habituate",
        timeframe: "Weeks 2–8",
        goals: ["Tolerate movement and visual motion", "Restore automatic balance"],
        precautions: ["Change one variable at a time"],
        exercises: [
          { name: "Gaze and head movement in standing", dosage: "3 × 60 s, 3 times a day", cues: "Relax shoulders", figure: { pose: "ex-gaze-stability", view: "lateral" } },
          { name: "Weight shifts with loose knees", dosage: "3 × 10 each way, daily", cues: "Allow natural sway", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Visual motion exposure", dosage: "2–5 minutes of moving-scene video, daily", cues: "Sitting then standing", figure: { pose: "stand", view: "lateral" } },
          { name: "Walking with a second task", dosage: "3 × 2 minutes", cues: "Count backwards or carry a cup", figure: { pose: "walk-push-off", view: "lateral" } }
        ],
        progressionCriteria: ["5 minutes of visual motion tolerated", "Less visible bracing", "DHI trending down"]
      },
      {
        name: "Real-world exposure and fitness",
        timeframe: "Weeks 8–24",
        goals: ["Return to shops, transport, screens and work", "Build fitness"],
        precautions: ["Plan steps so success is likely"],
        exercises: [
          { name: "Graded community exposure", dosage: "3–5 sessions a week, from quiet to busy places", cues: "Stay until symptoms ease a little", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Aerobic exercise", dosage: "20–40 minutes, 3–5 days a week, RPE 4–6 of 10", cues: "Progress time first", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Stepping and reaching", dosage: "3 × 10, 3 days a week", cues: "Head follows the hand", figure: { pose: "ex-reach-forward", view: "lateral" } },
          { name: "Sport or hobby drills", dosage: "2 sessions a week", cues: "Add turning and changing scenery", figure: { pose: "ex-march", view: "lateral" } }
        ],
        progressionCriteria: ["Own participation goals met", "Flare plan written and used"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Tolerates the movement and visual load of the activity", "Confidence adequate without safety behaviours", "Coexisting vestibular or migraine problems managed"],
    tests: ["Functional Gait Assessment", "Task trial with symptom rating", "DHI and balance confidence"]
  },
  prognosis: "Without treatment most people are likely to remain symptomatic, whatever the trigger [r1]. Treatment programs show improvement for many; in a tertiary multimodal program, people with PPPD tended to improve on vertigo and anxiety scores at 6 months, though without a control group and with 63.6% follow-up [r11].",
  prevention: [
    "Early explanation and return to normal movement after acute vertigo (clinical convention)",
    "Recognise and support anxiety early",
    "Treat precipitating disorders such as BPPV and migraine promptly"
  ],
  clinicalPearls: [
    "It is a positive diagnosis from the history, not what is left when tests are normal [r1].",
    "PPPD can coexist with BPPV, migraine or vestibular loss; treat each [r1].",
    "Supermarkets and scrolling screens are typical visual aggravators [r1].",
    "Watch how the person walks when distracted (clinical observation)."
  ],
  related: ["vestibular-migraine", "vestibular-neuritis", "bppv", "persisting-post-concussion-symptoms", "functional-neurological-disorder"],

  safety: {
    beforeTreatment: [
      "Confirm that red flags and coexisting disorders have been assessed [r1]",
      "Ask about new neurological, hearing or cardiac symptoms",
      "Check mood and self-harm risk, and recent medicine changes",
      "Agree the symptom limit for the session"
    ],
    stopCriteria: [
      "New neurological signs, chest pain or fainting: stop and follow emergency procedure",
      "Panic or a flare far above the agreed limit: pause, settle and reduce the dose (clinical convention)",
      "Disclosure of immediate self-harm risk: stay with the person and escalate"
    ],
    precautions: [
      "Guard during early balance work without encouraging reliance",
      "Screen the neck before positional or rapid head movements"
    ]
  },

  references: [
    { id: "r1", citation: "Staab JP, Eckhardt-Henn A, Horii A, et al. Diagnostic criteria for persistent postural-perceptual dizziness (PPPD): Consensus document of the committee for the Classification of Vestibular Disorders of the Bárány Society. J Vestib Res. 2017;27(4):191-208.", pmid: "29036855", doi: "10.3233/VES-170622", type: "consensus-statement", year: 2017 },
    { id: "r2", citation: "Zheng Y, Guo Z, Liu X, et al. Effect of conservative therapy for persistent postural-perceptual dizziness: a systematic review and meta-analysis. Front Psychiatry. 2025;16:1676218.", pmid: "41244873", doi: "10.3389/fpsyt.2025.1676218", type: "meta-analysis", year: 2025 },
    { id: "r3", citation: "Zang J, Zheng M, Chu H, et al. Additional cognitive behavior therapy for persistent postural-perceptual dizziness: a meta-analysis. Braz J Otorhinolaryngol. 2024;90(3):101393.", pmid: "38350404", doi: "10.1016/j.bjorl.2024.101393", type: "meta-analysis", year: 2024 },
    { id: "r4", citation: "Li Y, Pei X, Ding R, et al. Effect of vestibular rehabilitation therapy in patients with persistent postural perceptual dizziness: a systematic review and meta-analysis. Front Neurol. 2025;16:1599201.", pmid: "41069431", doi: "10.3389/fneur.2025.1599201", type: "meta-analysis", year: 2025 },
    { id: "r5", citation: "Piatti D, De Angelis S, Paolocci G, et al. The Role of Vestibular Physical Therapy in Managing Persistent Postural-Perceptual Dizziness: A Systematic Review and Meta-Analysis. J Clin Med. 2025;14(15):5524.", pmid: "40807145", doi: "10.3390/jcm14155524", type: "meta-analysis", year: 2025 },
    { id: "r6", citation: "Lempert T, Olesen J, Furman J, et al. Vestibular migraine: Diagnostic criteria. J Vestib Res. 2022;32(1):1-6.", pmid: "34719447", doi: "10.3233/VES-201644", type: "consensus-statement", year: 2022 },
    { id: "r7", citation: "Lopez-Escamez JA, Carey J, Chung WH, et al. Diagnostic criteria for Menière's disease. J Vestib Res. 2015;25(1):1-7.", pmid: "25882471", doi: "10.3233/VES-150549", type: "consensus-statement", year: 2015 },
    { id: "r8", citation: "Webster KE, Harrington-Benton NA, Judd O, et al. Pharmacological interventions for persistent postural-perceptual dizziness (PPPD). Cochrane Database Syst Rev. 2023;3:CD015188.", pmid: "36906836", doi: "10.1002/14651858.CD015188.pub2", type: "systematic-review", year: 2023 },
    { id: "r9", citation: "Webster KE, Kamo T, Smith L, et al. Non-pharmacological interventions for persistent postural-perceptual dizziness (PPPD). Cochrane Database Syst Rev. 2023;3:CD015333.", pmid: "36912784", doi: "10.1002/14651858.CD015333.pub2", type: "systematic-review", year: 2023 },
    { id: "r10", citation: "Shen J, Zhao X, Huo Y, et al. Comparative efficacy of non-pharmacological interventions for persistent postural-perceptual dizziness: a systematic review and network meta-analysis of balance, anxiety, and depression outcomes. J Neurol. 2026;273(6).", pmid: "42240653", doi: "10.1007/s00415-026-13891-1", type: "meta-analysis", year: 2026 },
    { id: "r11", citation: "Axer H, Finn S, Wassermann A, et al. Multimodal treatment of persistent postural-perceptual dizziness. Brain Behav. 2020;10(12):e01864.", pmid: "32989916", doi: "10.1002/brb3.1864", type: "cohort", year: 2020 }
  ],

  animation: {
    title: "How dizziness becomes persistent",
    phases: [
      {
        type: "moi", label: "Daily pattern", duration: 6, view: "lateral", environment: "plain",
        actors: [{ id: "patient", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -60 } },
          { t: 1.6, pose: "walk-push-off", root: { x: -25 } },
          { t: 3.0, pose: "stand", root: { x: 0 }, joints: { kneeR: 5, kneeL: 5 } },
          { t: 4.4, pose: "dizzy-sway", root: { x: 0 } },
          { t: 6.0, pose: "dizzy-sway", root: { x: 0 }, joints: { trunk: 6 } }
        ],
        highlights: [{ t: [2.8, 6], at: "head" }],
        captions: [
          { t: 0, text: "Weeks after a bout of vertigo, the illness has settled but dizziness has not." },
          { t: 2.8, text: "Standing in busy, moving surroundings brings swaying and unsteadiness." },
          { t: 4.4, text: "The person stiffens, watches every step and starts avoiding places." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Zooming into the brain's balance networks." }] },
      {
        type: "closeup", label: "Balance on alert", duration: 10, scene: "brain-lateral",
        actions: [
          { t: 0, do: "highlight", target: "cerebellum" },
          { t: 0.2, do: "label", target: "cerebellum", text: "Automatic balance" },
          { t: 2.2, do: "activate", target: "occipitalLobe" },
          { t: 2.2, do: "label", target: "occipitalLobe", text: "Vision over-relied on" },
          { t: 4.4, do: "activate", target: "frontalLobe" },
          { t: 4.4, do: "label", target: "frontalLobe", text: "Attention and threat" },
          { t: 6.4, do: "activate", target: "parietalLobe" },
          { t: 6.4, do: "label", target: "parietalLobe", text: "Sense of orientation" },
          { t: 8.4, do: "pulse", target: "cerebellum" }
        ],
        captions: [
          { t: 0, text: "Normally the brain keeps us balanced without thinking about it." },
          { t: 2.2, text: "In PPPD, the brain can lean heavily on vision, so moving scenes feel unsettling." },
          { t: 4.4, text: "Attention and threat networks keep checking balance, which keeps it on alert." },
          { t: 6.4, text: "Nothing is damaged. The way signals are combined and judged has changed." },
          { t: 8.4, text: "Graded movement practice and calm attention help the system become automatic again." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N7" }
};
