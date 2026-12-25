export default {
  id: "bilateral-vestibulopathy",
  name: "Bilateral vestibulopathy",
  shortName: "Bilateral vestibulopathy",
  aka: ["bilateral vestibular hypofunction", "bilateral vestibular loss", "bilateral vestibular failure", "vestibular areflexia", "BVP", "gentamicin ototoxicity"],
  region: "vestibular",
  tissues: ["vestibular", "nerve"],
  onset: "acute-or-gradual",
  mechanismType: ["degenerative", "infective", "autoimmune", "metabolic"],
  populations: ["adults, often in later life", "people treated with aminoglycoside antibiotics", "people with Ménière's disease in both ears or after meningitis", "people with cerebellar disease or polyneuropathy"],
  sports: [],
  urgency: "urgent",
  summary: "Loss of balance-organ function on both sides. It causes unsteadiness that is worse in the dark or on uneven ground, and vision that bounces with head movement. Rehabilitation helps.",
  keyFacts: [
    { label: "Typical recovery", value: "Function often does not return: more than 80% of one followed-up series did not improve on testing [r3]" },
    { label: "Key test", value: "Head impulse test abnormal to both sides, confirmed on vestibular laboratory testing [r1]" },
    { label: "Hallmark", value: "Usually no symptoms sitting or lying still; unsteadiness walking, worse in the dark, on uneven ground or with head motion [r1]" },
    { label: "Falls", value: "A survey-based US estimate found 31 times higher odds of falling [r4]" },
    { label: "Imaging", value: "Brain and inner-ear imaging help look for a cause; the diagnosis itself rests on vestibular function tests [r1,r2]" }
  ],
  overview: "Bilateral vestibulopathy is a long-term vestibular syndrome in which the vestibulo-ocular reflex is severely reduced or absent on both sides. People are unsteady when standing or walking, especially in darkness or on uneven ground, and may see the world blur or bounce (oscillopsia) when the head moves. Symptoms are typically absent while sitting or lying still [r1].\n\nBecause there may be no spinning, it is easy to miss. It can be mistaken for ageing, anxiety or a neurological gait disorder (clinical observation). A simple bedside head impulse test and dynamic visual acuity check can raise suspicion [r1].\n\nPhysiotherapy cannot restore lost hair cells, but a clinical practice guideline found strong evidence that vestibular rehabilitation reduces activity limitation and symptoms in vestibular hypofunction, including bilateral loss [r6]. Falls prevention and realistic goals are central.",

  epidemiology: {
    text: "A survey-based estimate put the prevalence of bilateral vestibular hypofunction at 28 per 100,000 US adults. Among those identified, 44% had changed their driving, 56% took part less in social activities and 58% had difficulty with daily activities [r4]. These figures rely on self-reported symptoms, not vestibular testing. In a review of 255 patients from a specialist dizziness unit, the mean age was 62 years and 62% were male [r2].",
    riskFactors: {
      intrinsic: [
        "Ménière's disease affecting both sides (7% of causes in one large series) [r2]",
        "Cerebellar disease, often with peripheral polyneuropathy [r2]",
        "Older age, which was the typical profile in a specialist clinic series [r2]",
        "Autoimmune conditions such as Cogan's syndrome [r2]"
      ],
      extrinsic: [
        "Aminoglycoside antibiotics such as gentamicin, the most common identified cause in one series (13%) (modifiable) [r2]",
        "Meningitis (5% of causes in the same series) [r2]",
        "Gentamicin courses, where normal kidney function does not rule out toxicity: 53% of one toxicity series had no kidney injury [r8]"
      ]
    }
  },

  mechanism: {
    summary: "The hair cells of both labyrinths, or the nerve pathways from them, are damaged by toxins, infection, inflammation or degeneration. The loss may come all at once, step by step after attacks, or slowly. In about half of patients no cause is found despite investigation [r2].",
    sequence: [
      "A toxin, infection, inner-ear disease or degenerative process damages both sides.",
      "Signals about head movement fall sharply or stop [r1].",
      "The vestibulo-ocular reflex can no longer hold the eyes on a target during head movement [r1].",
      "Vision blurs or bounces with walking and head turns [r1].",
      "Balance now depends on vision and on feeling through the feet.",
      "In darkness or on soft or uneven ground, unsteadiness worsens and falls become more likely [r1]."
    ],
    variants: [
      { name: "Aminoglycoside toxicity", description: "Imbalance and oscillopsia rather than vertigo or hearing loss may be the warning signs [r7]. In one series, 40% had delayed toxicity up to 10 days after stopping treatment [r8]." },
      { name: "Sequential loss", description: "36% of one series had earlier vertigo attacks, suggesting one side failed and then the other [r2]." },
      { name: "With cerebellar signs or neuropathy", description: "25% of one series had cerebellar signs; a subgroup also had peripheral polyneuropathy [r2]." },
      { name: "Idiopathic", description: "No cause found, which is common [r2]." },
      { name: "Presbyvestibulopathy", description: "A separate, milder age-related loss on both sides, with test values between normal and the bilateral vestibulopathy thresholds [r9]." }
    ]
  },

  anatomy: {
    text: "Each inner ear has three semicircular canals for head rotation and two otolith organs (utricle and saccule) for tilt and straight-line movement. Hair cells turn movement into nerve signals carried by the vestibular nerve. The vestibulo-ocular reflex moves the eyes opposite to the head to keep vision steady, while vestibulospinal pathways adjust posture.",
    structures: [
      { name: "Vestibular hair cells", role: "Sense head movement and gravity" },
      { name: "Semicircular canals", role: "Drive the vestibulo-ocular reflex during head rotation" },
      { name: "Utricle and saccule", role: "Sense tilt and linear acceleration" },
      { name: "Vestibular nerve", role: "Carries signals to the brainstem and cerebellum" },
      { name: "Vision and proprioception", role: "The other senses used for balance, which must take on more of the work" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Aminoglycosides damage the inner ear and can leave a lasting loss on both sides [r7]. In a gentamicin series, the semicircular canals were affected more often than the saccule, and a single daily dosing schedule was linked to vestibular toxicity at a lower cumulative dose than multiple daily doses, although it caused less kidney toxicity [r8].\n\nDiagnosis needs significantly impaired or absent reflex function on both sides, shown by head impulse, caloric or rotational chair testing [r1].",
    structures: [
      { name: "Vestibular hair cells and nerve", effect: "Severe loss of signal on both sides [r1]" },
      { name: "Vestibulo-ocular reflex", effect: "Low gain to both sides; oscillopsia [r1]" },
      { name: "Cochlea", effect: "Hearing loss on both sides in a quarter of one series, mostly with certain causes [r2]" },
      { name: "Cerebellum and peripheral nerves", effect: "Affected in some people, which adds to imbalance [r2]" }
    ],
    muscles: [
      { name: "Eye movement system", effect: "Catch-up saccades replace some of the lost reflex" },
      { name: "Lower limb and trunk muscles", effect: "Stiffening and co-contraction to reduce sway" },
      { name: "Neck muscles", effect: "Holding the head still to avoid blurred vision can cause stiffness and pain" },
      { name: "General", effect: "Deconditioning when people stop going out" }
    ],
    cellular: [
      { phase: "Injury", timing: "Days to years, depending on cause", description: "Hair cells or nerve fibres are damaged; gentamicin effects can appear after the course ends [r8]" },
      { phase: "Established loss", timing: "Months onwards", description: "Measured function usually stays low [r3]" },
      { phase: "Substitution", timing: "Weeks to months of practice", description: "The brain leans more on vision, proprioception, eye saccades and prediction [r6]" }
    ],
    systems: [
      { system: "Nervous", effect: "Reliance on vision and proprioception; walking takes more attention" },
      { system: "Ocular motor", effect: "Oscillopsia and reduced dynamic visual acuity [r1]" },
      { system: "Musculoskeletal", effect: "Falls and fall injuries; a quarter of survey cases reported a recent fall-related injury [r4]" },
      { system: "Psychological and social", effect: "Reduced social activity, driving changes and impaired quality of life [r3,r4]" },
      { system: "Cardiovascular", effect: "Fitness declines if activity drops" }
    ]
  },

  grading: {
    system: "Bárány Society diagnostic categories [r1]",
    grades: [
      { grade: "Bilateral vestibulopathy", description: "Typical symptoms plus head impulse gain below 0.6 on both sides, and/or caloric response below 6°/s on each side, and/or rotational chair gain below 0.1 (or phase lead above 68°) [r1]" },
      { grade: "Probable bilateral vestibulopathy", description: "Typical symptoms and an abnormal bedside head impulse test to both sides [r1]" },
      { grade: "Presbyvestibulopathy (separate category)", description: "Milder age-related loss with values between normal and the thresholds above [r9]" }
    ]
  },

  timeframes: {
    summary: "A long-term condition. The day ranges describe phases of a rehabilitation course, not healing of the inner ear.",
    healing: [
      { phase: "Onset or recognition", startDay: 0, endDay: 14, description: "Find the cause, stop harmful medicines where possible and make walking safe" },
      { phase: "Active rehabilitation", startDay: 7, endDay: 63, description: "Gaze and balance exercise; the guideline suggests approximately 5–7 weeks for gaze exercise and at least 6–9 weeks for balance [r6]" },
      { phase: "Consolidation", startDay: 63, endDay: 180, description: "Real-world practice in harder settings" },
      { phase: "Long-term self-management", startDay: 180, endDay: 365, description: "Keep active; most do not regain measured function [r3]" }
    ],
    milestones: [
      { label: "Falls plan and home lighting in place", day: 7, note: "Clinical convention" },
      { label: "Review of gaze exercise response", day: 42, note: "Within the guideline dose window [r6]" },
      { label: "Goal review and maintenance program", day: 90, note: "Clinical convention" }
    ],
    returnToSport: "Return to work, driving and sport depends on the task, lighting and terrain. Some activities (swimming alone, diving, working at heights) may remain unsafe. Follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: [
      "Unsteadiness standing or walking, worse in darkness or on uneven ground [r1]",
      "Unsteadiness with head movement [r1]",
      "Blurred or bouncing vision with head or body movement [r1]",
      "Little or nothing while sitting or lying still [r1]",
      "Hearing loss in some causes [r2]"
    ],
    signs: [
      "Catch-up saccades on head impulse to both sides [r1]",
      "Dynamic visual acuity drop of 0.2 logMAR or more (supportive, not part of the criteria) [r1]",
      "Positive Romberg, which is not specific to the vestibular system [r1]",
      "Poor or no balance when vision and surface information are both disturbed [r10]",
      "Wide-based, cautious gait"
    ]
  },

  assessment: {
    subjective: [
      "Onset: sudden, after an illness or antibiotic course, in steps after attacks, or slow [r2,r7]",
      "Admissions with intravenous antibiotics, dialysis, endocarditis or osteomyelitis; ask about gentamicin [r8]",
      "Symptoms in the dark, on grass or soft ground, and when reading signs while walking [r1]",
      "Hearing change, earlier vertigo attacks, meningitis, autoimmune disease [r2]",
      "Falls, near falls, driving, work, confidence and what has been stopped",
      "Numb feet or clumsiness suggesting neuropathy or cerebellar disease [r2]"
    ],
    observation: [
      "Gait: width, speed, variability, head held stiff, reaching for walls",
      "Gait at slow speed, where variability relates to falls [r5]",
      "Eye movements and any spontaneous nystagmus or cerebellar signs"
    ],
    palpation: [
      "Neck and upper trapezius tone and tenderness from head guarding",
      "Feet and calves for skin problems if neuropathy is present"
    ],
    rangeOfMotion: [
      "Cervical rotation and flexion–extension before head impulse testing",
      "Ankle dorsiflexion and big toe extension, which affect balance strategies"
    ],
    strength: [
      "Lower limb strength (sit-to-stand, calf raise)",
      "Trunk and hip strength for balance recovery"
    ],
    neuro: [
      "Vibration and joint position sense in the feet; reflexes (neuropathy raises fall risk) [r5]",
      "Coordination, eye movements and speech for cerebellar signs [r2]",
      "Hearing screen"
    ],
    functional: [
      "Walking at slow and comfortable speeds, with head turns",
      "Standing balance on firm and foam surfaces, eyes open and closed [r10]",
      "Stairs, uneven ground and low light",
      "Dual-task walking"
    ],
    specialTests: [
      { name: "Bedside head impulse test", purpose: "Screen for reflex loss on both sides", procedure: "After neck screening, make quick small head turns each way while the person fixes on your nose.", positive: "Catch-up saccades after turns to both sides; this supports probable bilateral vestibulopathy [r1].", refs: ["r1"] },
      { name: "Video head impulse, caloric or rotational chair testing", purpose: "Confirm the diagnosis", procedure: "Vestibular laboratory tests covering high, low and middle frequencies.", positive: "Values below the Bárány thresholds on both sides [r1].", refs: ["r1"] },
      { name: "Dynamic visual acuity", purpose: "Measure gaze instability", procedure: "Read an eye chart with the head still, then during passive or active head oscillation.", positive: "A drop of 0.2 logMAR or more [r1].", refs: ["r1"] },
      { name: "Romberg and foam Romberg", purpose: "Show dependence on vision and surface information", procedure: "Stand feet together, eyes closed, on firm then foam surface with close guarding.", positive: "Marked sway or loss of balance; not specific to vestibular loss [r1].", refs: ["r1"] }
    ],
    clinicalRules: [
      { name: "Bárány Society criteria", description: "Chronic unsteadiness and/or oscillopsia with objectively reduced reflex on both sides; add the cause to the diagnosis when known [r1]." }
    ],
    outcomeMeasures: [
      { name: "Dizziness Handicap Inventory", use: "Patient-reported disability" },
      { name: "Activities-specific Balance Confidence scale", use: "Balance confidence in daily tasks" },
      { name: "Functional Gait Assessment", use: "Walking balance and falls risk" },
      { name: "Gait speed and dynamic visual acuity", use: "Track mobility and gaze stability" }
    ],
    imaging: [
      { modality: "MRI brain and internal auditory canals", indication: "Unknown cause, asymmetry, cerebellar or other neurological signs", findings: "May show tumours on both sides, cerebellar atrophy or other causes; often normal" },
      { modality: "Audiometry", indication: "All people with suspected bilateral loss", findings: "Hearing loss on both sides in some causes [r2]" },
      { modality: "Nerve conduction studies and blood tests", indication: "Numb feet, ataxia or unexplained cause", findings: "Polyneuropathy is common in the subgroup with cerebellar signs [r2]" }
    ]
  },

  differentials: [
    { name: "Persistent postural-perceptual dizziness", id: "persistent-postural-perceptual-dizziness", distinguishing: "Dizziness also present sitting or standing still and worse in busy visual settings; reflex tests normal." },
    { name: "Cerebellar ataxia (including multiple sclerosis)", id: "multiple-sclerosis", distinguishing: "Limb incoordination, speech and eye movement signs; may coexist with vestibular loss [r2]." },
    { name: "Peripheral neuropathy", id: "diabetic-peripheral-neuropathy", distinguishing: "Numb feet and reduced reflexes without oscillopsia; also worse in the dark." },
    { name: "Vestibular neuritis", id: "vestibular-neuritis", distinguishing: "One-sided loss with acute continuous vertigo and nystagmus." },
    { name: "Parkinson's disease or atypical parkinsonism", id: "atypical-parkinsonism", distinguishing: "Slowness, rigidity, shuffling or early backward falls; head impulse normal." },
    { name: "Orthostatic hypotension", id: "orthostatic-hypotension", distinguishing: "Light-headedness on standing with a blood pressure drop." }
  ],
  redFlags: [
    "New unsteadiness or bouncing vision during or after an aminoglycoside course: tell the prescribing team the same day; delayed toxicity can occur after stopping [r7,r8].",
    "Sudden hearing loss: emergency. Arrange ENT or emergency department review the same day, because treatment is time-critical (clinical convention).",
    "New weakness, numbness, speech or swallowing difficulty, double vision or severe headache: call an ambulance or activate the rapid response team.",
    "Progressive limb ataxia or speech change: neurology referral.",
    "Fever, neck stiffness or confusion: emergency care for possible meningitis."
  ],

  management: {
    principles: "Find and remove causes where possible, protect what function remains, train the other balance systems and prevent falls. Set goals around daily life: most people do not regain vestibular function [r3], but activity and symptoms can still improve with rehabilitation [r6].",
    medical: [
      { name: "Avoid or monitor ototoxic medicines", description: "Review aminoglycosides and other ototoxic drugs; symptom and vestibular checks during courses. Aminoglycoside ear drops can also be toxic when the eardrum is perforated [r7]. Blood level monitoring did not necessarily prevent delayed toxicity [r8]. Physio note: daily balance and head impulse checks on the ward can flag change early.", evidence: "limited", recommendation: "recommended", refs: ["r7", "r8"] },
      { name: "Treat the underlying cause", description: "For example immune therapy for autoimmune inner-ear disease, or management of Ménière's disease. Many cases have no treatable cause [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Vestibular suppressant medicines", description: "Sedating anti-vertigo medicines do not restore function and can add to falls; ask for review.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Vestibular implant", description: "Experimental device; a review found 36 recipients across four centres with promising but variable results [r12]. Available in research settings only.", evidence: "very-limited", recommendation: "consider", refs: ["r12"] }
    ],
    physio: [
      { name: "Vestibular rehabilitation", description: "Gaze stability, static and dynamic balance and walking, supervised with a home program. Guideline: offer it (strong evidence, across one- and two-sided loss) [r6]. An older review rated the evidence for gaze and postural stability in bilateral loss as moderate, with little on participation [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r6", "r11"] },
      { name: "Gaze stability dose", description: "3–5 times a day, 20–40 minutes in total daily, for approximately 5–7 weeks (moderate to weak evidence) [r6].", evidence: "limited", recommendation: "recommended", refs: ["r6"] },
      { name: "Balance exercise dose", description: "Static and dynamic balance for at least 20 minutes daily for at least 6–9 weeks (expert opinion) [r6].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r6"] },
      { name: "Saccade or pursuit exercises without head movement", description: "Should not be used alone to improve gaze stability [r6].", evidence: "strong", recommendation: "not-recommended", refs: ["r6"] },
      { name: "Falls prevention and sensory substitution", description: "Night lights, torch, walking stick or poles for extra touch cues, footwear and home review (clinical convention). Check gait variability and neuropathy, which relate to falls [r5].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r5"] },
      { name: "Noisy galvanic vestibular stimulation", description: "Low-level electrical noise behind the ears improved postural control while applied in a small meta-analysis; lasting effects are unknown [r13]. Research use.", evidence: "limited", recommendation: "consider", refs: ["r13"] }
    ],
    education: [
      "Both balance organs are sending little or no signal, so your eyes and feet now do more of the work.",
      "Darkness, soft ground and water take away the cues you rely on; plan for them.",
      "Head movement practice may feel blurry or unsteady at first; do it safely and often.",
      "Under water you may not know which way is up. Get advice before swimming, never swim alone, and avoid diving and swimming in dark or murky water.",
      "Avoid ladders and unprotected heights.",
      "Get medical advice before driving: blurred vision with head movement may affect safety, and licensing rules may require you to report the condition.",
      "Tell every prescriber about your condition before any antibiotic by drip or injection, and before ear drops if your eardrum has a hole [r7]."
    ]
  },

  rehab: {
    overview: "Progress by safety and task success. Exercise can provoke blur and unsteadiness; a common clinical convention is that symptoms should settle within about 15–30 minutes. Progress is often slower than in one-sided loss, and the guideline suggests a larger and longer gaze exercise dose than for one-sided loss [r6].",
    stages: [
      {
        name: "Ward or early safety phase",
        timeframe: "Weeks 0–2",
        goals: ["Safe transfers and walking with the right aid", "Start gaze exercise", "Falls plan"],
        precautions: ["Close guarding for balance work", "Night lighting; escort to toilet if unsteady", "Check lines, drips and blood pressure"],
        exercises: [
          { name: "Seated gaze stability", dosage: "3 × 30–60 s, horizontal and vertical, 3–5 times a day", cues: "Keep the target clear; slow the head if it blurs", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand with a visual target", dosage: "2 × 8, twice daily", cues: "Look at a fixed point, pause before stepping", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supported standing balance", dosage: "4 × 30 s, feet apart then together", cues: "Hand near a rail", figure: { pose: "stand", view: "lateral", props: ["parallel-bars"] } },
          { name: "Walking with an aid", dosage: "Short walks several times a day", cues: "Stick or frame adds touch information", figure: { pose: "stick-walk", view: "lateral", props: ["walking-stick"] } }
        ],
        progressionCriteria: ["Stands 30 s feet together with eyes open", "Walks indoors safely with or without an aid", "Understands the home program and falls plan"]
      },
      {
        name: "Gaze and balance training",
        timeframe: "Weeks 2–7",
        goals: ["Clearer vision with head movement", "Better use of vision and foot sensation"],
        precautions: ["Corner or bench set-up at home", "Do not use eyes-closed-on-foam work unsupervised"],
        exercises: [
          { name: "Standing gaze stability", dosage: "3–5 times a day, total 20–40 minutes daily [r6]", cues: "Increase head speed while words stay readable", figure: { pose: "ex-gaze-stability", view: "lateral" } },
          { name: "Tandem and foam stance", dosage: "4 × 30 s, daily", cues: "Change one challenge at a time", figure: { pose: "ex-tandem-stand", view: "lateral", props: ["wall"] } },
          { name: "Weight shifts and reaching", dosage: "3 × 10 each direction", cues: "Feel the pressure move under your feet", figure: { pose: "ex-reach-forward", view: "lateral" } },
          { name: "Walking with head turns", dosage: "4 × 10 m, 2–3 times a day", cues: "Beside a wall at first", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Tandem stance 30 s with eyes open", "Walks with head turns without stepping off line", "Dynamic visual acuity or reading-while-moving improved"]
      },
      {
        name: "Community mobility",
        timeframe: "Weeks 6–12",
        goals: ["Walk outdoors, on kerbs and in crowds", "Regain fitness"],
        precautions: ["Plan outings for good light at first"],
        exercises: [
          { name: "Obstacle and kerb practice", dosage: "3 × 10 passes, 3 days a week", cues: "Look ahead, slow down for changes of surface", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Tandem walking", dosage: "4 × 10 m", cues: "Progress to counting or carrying", figure: { pose: "ex-tandem-walk", view: "lateral" } },
          { name: "Stationary cycling or treadmill with rail", dosage: "20–30 minutes, 3–5 days a week, RPE 4–6 of 10", cues: "Cycle is the safer start", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Lower limb strength", dosage: "2–3 × 8–12 sit-to-stand and calf raises, 2–3 days a week", cues: "Hold support as needed", figure: { pose: "ex-calf-raise", view: "lateral", props: ["wall"] } }
        ],
        progressionCriteria: ["Own community goals met", "Functional Gait Assessment improved", "Falls and near falls reduced"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Month 3 onwards",
        goals: ["Keep the gains", "Manage hard settings"],
        precautions: ["Re-assess after illness, a fall or new medicines"],
        exercises: [
          { name: "Maintenance gaze and balance circuit", dosage: "10–15 minutes, most days", cues: "Include your hardest real task", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Group exercise such as tai chi", dosage: "1–2 sessions a week", cues: "Stand where you can reach support", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Daily walking", dosage: "Build towards 150 minutes a week of moderate activity", cues: "Use poles on rough ground", figure: { pose: "walk-push-off", view: "lateral" } }
        ],
        progressionCriteria: ["Independent with the program", "Knows when to seek review"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Task-specific balance adequate in the lighting and terrain required", "Medical advice for driving and safety-critical work", "A plan for darkness, water and heights"],
    tests: ["Functional Gait Assessment", "Dynamic visual acuity", "Simulated work or activity tasks"]
  },
  prognosis: "Recovery of measured function is uncommon. In 82 patients re-examined after a mean of about four years, more than 80% had not improved; 43% rated their course as stable, 28% as worse and 29% as better, and 84% had impaired health-related quality of life [r3].",
  prevention: [
    "Use aminoglycosides only when needed, for as short a time as possible, with symptom and vestibular monitoring [r7,r8]",
    "Ask about imbalance and oscillopsia during and after gentamicin courses [r7,r8]",
    "Prompt treatment of meningitis and inner-ear disease",
    "Home falls prevention once the condition is diagnosed"
  ],
  clinicalPearls: [
    "Unsteady in the dark, fine in a chair and no vertigo: do a head impulse test to both sides [r1].",
    "Gentamicin toxicity can present without hearing loss or vertigo [r7].",
    "Check the feet: coexisting neuropathy raises fall risk [r5].",
    "Slow walking can unmask gait variability that fast walking hides [r5]."
  ],
  related: ["vestibular-neuritis", "menieres-disease", "vestibular-schwannoma", "persistent-postural-perceptual-dizziness", "diabetic-peripheral-neuropathy"],

  safety: {
    beforeTreatment: [
      "Recent falls, injuries, walking aid and level of help needed",
      "Observations and current medicines, especially intravenous antibiotics, sedatives and antihypertensives",
      "Neck screen before head impulse testing or fast head movement",
      "Foot sensation and skin, vision (correct glasses) and hearing aids"
    ],
    stopCriteria: [
      "New neurological signs, severe headache or sudden hearing loss: stop and call the medical team or an ambulance",
      "Chest pain, fainting or marked blood pressure change (clinical convention; follow local policy)",
      "Loss of balance that cannot be controlled with the current level of support: reduce the challenge"
    ],
    precautions: [
      "High falls risk: gait belt, rail and guarding",
      "No unsupervised eyes-closed or foam balance work early on",
      "Pool or hydrotherapy only with one-to-one supervision within arm's reach (clinical convention)",
      "Cervical instability or suspected artery dissection: no rapid head movements"
    ]
  },

  references: [
    { id: "r1", citation: "Strupp M, Kim JS, Murofushi T, et al. Bilateral vestibulopathy: Diagnostic criteria Consensus document of the Classification Committee of the Bárány Society. J Vestib Res. 2017;27(4):177-189.", pmid: "29081426", doi: "10.3233/VES-170619", type: "consensus-statement", year: 2017 },
    { id: "r2", citation: "Zingler VC, Cnyrim C, Jahn K, et al. Causative factors and epidemiology of bilateral vestibulopathy in 255 patients. Ann Neurol. 2007;61(6):524-32.", pmid: "17393465", doi: "10.1002/ana.21105", type: "cohort", year: 2007 },
    { id: "r3", citation: "Zingler VC, Weintz E, Jahn K, et al. Follow-up of vestibular function in bilateral vestibulopathy. J Neurol Neurosurg Psychiatry. 2008;79(3):284-8.", pmid: "17635972", doi: "10.1136/jnnp.2007.122952", type: "cohort", year: 2008 },
    { id: "r4", citation: "Ward BK, Agrawal Y, Hoffman HJ, et al. Prevalence and impact of bilateral vestibular hypofunction: results from the 2008 US National Health Interview Survey. JAMA Otolaryngol Head Neck Surg. 2013;139(8):803-10.", pmid: "23949355", doi: "10.1001/jamaoto.2013.3913", type: "cross-sectional", year: 2013 },
    { id: "r5", citation: "Schniepp R, Schlick C, Schenkel F, et al. Clinical and neurophysiological risk factors for falls in patients with bilateral vestibulopathy. J Neurol. 2017;264(2):277-283.", pmid: "27878442", doi: "10.1007/s00415-016-8342-6", type: "cross-sectional", year: 2017 },
    { id: "r6", citation: "Hall CD, Herdman SJ, Whitney SL, et al. Vestibular Rehabilitation for Peripheral Vestibular Hypofunction: An Updated Clinical Practice Guideline From the Academy of Neurologic Physical Therapy of the American Physical Therapy Association. J Neurol Phys Ther. 2022;46(2):118-177.", pmid: "34864777", doi: "10.1097/NPT.0000000000000382", type: "clinical-practice-guideline", year: 2022 },
    { id: "r7", citation: "Rutka J. Aminoglycoside Vestibulotoxicity. Adv Otorhinolaryngol. 2019;82:101-110.", pmid: "30947191", doi: "10.1159/000490277", type: "narrative-review", year: 2019 },
    { id: "r8", citation: "Fu TS, Carr SD, Douglas-Jones P, et al. Gentamicin Vestibulotoxicity: Further Insights From a Large Clinical Series. Otol Neurotol. 2020;41(7):e864-e872.", pmid: "32569143", doi: "10.1097/MAO.0000000000002698", type: "cohort", year: 2020 },
    { id: "r9", citation: "Agrawal Y, Van de Berg R, Wuyts F, et al. Presbyvestibulopathy: Diagnostic criteria Consensus document of the classification committee of the Bárány Society. J Vestib Res. 2019;29(4):161-170.", pmid: "31306146", doi: "10.3233/VES-190672", type: "consensus-statement", year: 2019 },
    { id: "r10", citation: "Herssens N, Verbecque E, McCrum C, et al. A Systematic Review on Balance Performance in Patients With Bilateral Vestibulopathy. Phys Ther. 2020;100(9):1582-1594.", pmid: "32367131", doi: "10.1093/ptj/pzaa083", type: "systematic-review", year: 2020 },
    { id: "r11", citation: "Porciuncula F, Johnson CC, Glickman LB. The effect of vestibular rehabilitation on adults with bilateral vestibular hypofunction: a systematic review. J Vestib Res. 2012;22(5-6):283-98.", pmid: "23302709", doi: "10.3233/VES-120464", type: "systematic-review", year: 2012 },
    { id: "r12", citation: "Hansen JO, Sass HCR, West NC, et al. Methods and clinical outcomes in vestibular implantation - A systematic literature review. J Vestib Res. 2025;35(4):172-184.", pmid: "40155314", doi: "10.1177/09574271251332157", type: "systematic-review", year: 2025 },
    { id: "r13", citation: "McLaren R, Smith PF, Taylor RL, et al. Efficacy of nGVS to improve postural stability in people with bilateral vestibulopathy: A systematic review and meta-analysis. Front Neurosci. 2022;16:1010239.", pmid: "36248647", doi: "10.3389/fnins.2022.1010239", type: "meta-analysis", year: 2022 }
  ],

  animation: {
    title: "What happens in bilateral vestibulopathy",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "patient", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -60 } },
          { t: 1.5, pose: "ataxic-walk-r", root: { x: -30 } },
          { t: 3.0, pose: "ataxic-walk-l", root: { x: 0 } },
          { t: 4.5, pose: "dizzy-sway", root: { x: 10 } },
          { t: 6.0, pose: "dizzy-sway", root: { x: 10 }, joints: { trunk: 6 } }
        ],
        highlights: [{ t: [1.5, 6], at: "head" }],
        captions: [
          { t: 0, text: "Sitting still feels normal, but walking has become unsteady." },
          { t: 2.0, text: "The view bounces with each step and head turn." },
          { t: 4.0, text: "In the dark or on uneven ground, balance gets much worse." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Zooming into the inner ear. The same loss is present on both sides." }] },
      {
        type: "closeup", label: "Inside the ear", duration: 9, scene: "inner-ear",
        actions: [
          { t: 0, do: "label", target: "lateralCanal", at: "lateralCanalArm", text: "Canals sense turning" },
          { t: 0.8, do: "label", target: "utricle", text: "Utricle senses tilt" },
          { t: 1.6, do: "label", target: "vestibularNerve", text: "Vestibular nerve" },
          { t: 2.6, do: "highlight", target: "lateralCanal" },
          { t: 4.0, do: "fade", target: "lateralCanal", to: 0.35, dur: 1.2 },
          { t: 4.0, do: "fade", target: "anteriorCanal", to: 0.35, dur: 1.2 },
          { t: 4.0, do: "fade", target: "posteriorCanal", to: 0.35, dur: 1.2 },
          { t: 5.5, do: "fade", target: "vestibularNerve", to: 0.45, dur: 1.2 },
          { t: 6.5, do: "label", target: "vestibularNerve", text: "Weak or silent signal" }
        ],
        captions: [
          { t: 0, text: "Each inner ear reports head movement to the brain." },
          { t: 2.6, text: "Drugs such as gentamicin, infection or degeneration can damage the hair cells." },
          { t: 5.5, text: "When both ears fail, the reflex that steadies the eyes is lost." }
        ]
      },
      {
        type: "micro", label: "Hair cell loss", duration: 8, tissue: "vestibular-hair-cell",
        stages: [{ t: 0, stage: "healthy" }, { t: 2.0, stage: "hair-cell-loss" }, { t: 5.0, stage: "compensation" }],
        timeLabels: [{ t: 5.0, text: "Weeks to months" }],
        captions: [
          { t: 0, text: "Healthy hair cells bend with movement and signal the brain." },
          { t: 2.0, text: "Lost hair cells usually do not grow back, so measured function often stays low." },
          { t: 5.0, text: "Rehabilitation trains vision, foot sensation and eye movements to fill the gap." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N8" }
};
