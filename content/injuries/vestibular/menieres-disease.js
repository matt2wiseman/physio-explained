export default {
  id: "menieres-disease",
  name: "Ménière's disease",
  shortName: "Ménière's disease",
  aka: ["Meniere's disease", "Meniere disease", "Ménière disease", "endolymphatic hydrops", "MD", "Tumarkin drop attacks"],
  region: "vestibular",
  tissues: ["vestibular"],
  onset: "acute-or-gradual",
  mechanismType: ["degenerative", "genetic", "autoimmune"],
  populations: ["adults, usually in mid-life", "people with a family history", "people who also have migraine, allergy or immune conditions"],
  sports: [],
  urgency: "urgent",
  summary: "Recurring spinning attacks lasting 20 minutes to 12 hours with fluctuating hearing loss, tinnitus and ear fullness in one ear. Medical treatment targets attacks; physio targets lasting imbalance.",
  keyFacts: [
    { label: "Typical recovery", value: "A long-term condition with attacks that come and go; treatment aims to control them rather than cure [r2]" },
    { label: "Key test", value: "Audiometry showing low- to mid-frequency sensorineural hearing loss in the affected ear, with a matching history [r1]" },
    { label: "Attack length", value: "Vertigo lasting 20 minutes to 12 hours in definite disease [r1]" },
    { label: "Imaging", value: "Conventional imaging is typically normal; used to exclude other causes [r2]" },
    { label: "Physiotherapy", value: "Vestibular rehabilitation is for lasting imbalance or vestibular loss, not for stopping attacks [r3,r4]" }
  ],
  overview: "Ménière's disease is an inner ear disorder with spontaneous vertigo attacks, documented low- to mid-frequency sensorineural hearing loss and fluctuating hearing, tinnitus or fullness in the affected ear [r1,r2]. The cause is not fully understood; it is associated with an increased volume of inner ear fluid (endolymph) [r2].\n\nMedical treatment aims to reduce the number and severity of vertigo attacks and protect hearing [r2]. The evidence for most treatments is low or very low certainty [r5,r6,r7].\n\nPhysiotherapy does not stop attacks. It helps when balance stays poor between attacks, or after treatment that deliberately removes vestibular function. French ear specialist guidance recommends supervised rehabilitation in those situations [r3]. A physiotherapist also screens falls risk, including sudden drop attacks, and recognises when the story does not fit.",

  epidemiology: {
    text: "In population terms Ménière's disease is about 10 times less frequent than benign paroxysmal positional vertigo and appears to be overdiagnosed [r8]. It is associated with migraine, anxiety, allergy and immune disorders, and rare genetic variants have been found in some families [r9].",
    riskFactors: {
      intrinsic: [
        "Family history, with rare variants in genes such as OTOG and TECTA in some families [r9]",
        "Migraine, allergy and immune disorders are associated conditions [r9]",
        "Anxiety is a common comorbidity [r9]"
      ],
      extrinsic: [
        "Environmental factors such as air pollution and atmospheric pressure have been studied; no proven modifiable cause [r9]",
        "Dietary salt and caffeine are often discussed, but no placebo-controlled trials test restricting them [r7]"
      ]
    }
  },

  mechanism: {
    summary: "An excess of endolymph in the inner ear is associated with the condition [r2]. Attacks bring sudden disturbance of both balance and hearing signals from one ear. Repeated episodes can leave permanent loss of hearing and, in some people, of vestibular function.",
    sequence: [
      "Inner ear fluid regulation is disturbed and endolymph volume increases [r2].",
      "Ear fullness, tinnitus or muffled hearing may build in one ear.",
      "A spontaneous spinning attack starts, lasting 20 minutes to 12 hours [r1].",
      "Hearing in the low to middle frequencies drops and may fluctuate [r1].",
      "The attack settles and the person is often tired and unsteady.",
      "Over years, hearing and balance function on that side may stay reduced."
    ],
    variants: [
      { name: "Definite Ménière's disease", description: "Episodic vertigo of 20 minutes to 12 hours, audiometric low-to-mid frequency loss and fluctuating ear symptoms [r1]." },
      { name: "Probable Ménière's disease", description: "Episodic vertigo or dizziness with fluctuating ear symptoms lasting 20 minutes to 24 hours [r1]." },
      { name: "Vestibular drop attacks (Tumarkin)", description: "Sudden falls or near-falls without warning, lasting seconds [r10]." }
    ]
  },

  anatomy: {
    text: "The inner ear is a set of fluid-filled tubes and sacs. The cochlea handles hearing; the semicircular canals, utricle and saccule handle balance. A membranous labyrinth filled with endolymph sits inside a bony labyrinth filled with perilymph. The endolymphatic sac helps regulate fluid volume.",
    structures: [
      { name: "Cochlea", role: "Turns sound into nerve signals; low frequencies are affected first in this condition" },
      { name: "Utricle and saccule", role: "Detect tilt and linear movement; sudden otolith disturbance may explain drop attacks" },
      { name: "Semicircular canals", role: "Detect head rotation" },
      { name: "Endolymphatic sac and duct", role: "Regulate endolymph" },
      { name: "Vestibulocochlear nerve", role: "Carries hearing and balance signals to the brainstem" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The exact cause is unclear. It is associated with increased endolymph volume (hydrops), which produces episodic ear symptoms [r2]. Hydrops is thought to distort the membranes and disturb the sensory hair cells, with fluctuating function early on and permanent loss in some people over time.",
    structures: [
      { name: "Cochlear hair cells", effect: "Fluctuating then possibly fixed low-to-mid frequency hearing loss [r1]" },
      { name: "Vestibular hair cells", effect: "Attacks of false motion signals; reduced function can develop" },
      { name: "Otolith organs", effect: "Sudden disturbance is the proposed source of drop attacks" }
    ],
    muscles: [
      { name: "Postural muscles", effect: "Sudden loss of postural control during attacks and stiffening between them" },
      { name: "Eye muscles", effect: "Nystagmus during attacks and gaze instability if function is lost" },
      { name: "General", effect: "Deconditioning from avoiding activity and fear of attacks" }
    ],
    cellular: [
      { phase: "Fluid disturbance", timing: "Ongoing", description: "Endolymph volume increases [r2]" },
      { phase: "Attack", timing: "20 minutes to 12 hours", description: "Disrupted signalling from hair cells [r1]" },
      { phase: "Cumulative change", timing: "Years", description: "Possible hair cell loss with persisting hearing and balance deficits" }
    ],
    systems: [
      { system: "Auditory", effect: "Hearing loss, tinnitus and ear fullness in the affected ear [r1]" },
      { system: "Vestibular and nervous", effect: "Attacks and, later, the need for central compensation" },
      { system: "Autonomic", effect: "Nausea, vomiting and sweating during attacks" },
      { system: "Psychological", effect: "Persisting vestibular impairment is linked with psychological disorders, particularly in conditions such as Ménière's disease [r11]" },
      { system: "Musculoskeletal", effect: "Injury from falls, including drop attacks [r10]" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "A long-term relapsing condition. The phases describe one attack and a rehabilitation course when there is lasting imbalance; day ranges are planning guides.",
    healing: [
      { phase: "Attack", startDay: 0, endDay: 1, description: "Vertigo of 20 minutes to 12 hours [r1]" },
      { phase: "Recovery after an attack", startDay: 1, endDay: 3, description: "Fatigue and unsteadiness settle (clinical observation)" },
      { phase: "Stability before rehabilitation", startDay: 3, endDay: 90, description: "Guidance advises waiting for 3 months of stability before rehabilitation [r3]" },
      { phase: "Vestibular rehabilitation", startDay: 90, endDay: 180, description: "Supervised program tailored to the person's complaint [r3]" }
    ],
    milestones: [
      { label: "Audiology and ENT review", day: 14, note: "Typical clinical aim" },
      { label: "Falls plan in place", day: 14, note: "Clinical convention" },
      { label: "Start rehabilitation if stable", day: 90, note: "French guidance [r3]" }
    ],
    returnToSport: "Activity between attacks is encouraged. Water, heights, cycling and driving need an individual plan; follow local licensing rules, particularly with drop attacks."
  },

  clinicalPresentation: {
    symptoms: [
      "Spontaneous spinning vertigo lasting 20 minutes to 12 hours [r1,r2]",
      "Hearing that fluctuates, mostly in one ear [r1]",
      "Tinnitus and ear fullness in the affected ear [r1]",
      "Nausea and vomiting during attacks",
      "Sudden drop attacks or near-falls in some people [r10]"
    ],
    signs: [
      "Examination is often unremarkable between attacks [r2]",
      "Low- to mid-frequency sensorineural hearing loss on audiometry [r1]",
      "Nystagmus during an attack",
      "Gaze or balance deficit if vestibular function has been lost"
    ]
  },

  assessment: {
    subjective: [
      "Length and frequency of attacks and whether they are spontaneous or positional [r1]",
      "Which ear has hearing change, tinnitus or fullness, and whether hearing has been tested [r1]",
      "Falls, drop attacks, injuries and warning signs [r10]",
      "Migraine history and migraine features during attacks, which may indicate vestibular migraine [r12]",
      "Treatments so far, including ear injections or surgery, and date of last attack",
      "Work, driving, water and height exposure, mood and confidence"
    ],
    observation: [
      "Posture and walking between attacks",
      "Hearing difficulty in conversation; position yourself on the better side",
      "Signs of anxiety or activity avoidance"
    ],
    palpation: [
      "Neck and upper trapezius tension",
      "Jaw and temporomandibular region if ear fullness or pain is prominent"
    ],
    rangeOfMotion: [
      "Cervical range before head impulse or gaze testing",
      "Ankle dorsiflexion and hip range in older people with balance problems"
    ],
    strength: [
      "Five-times sit-to-stand",
      "Lower limb strength screen in those who have reduced activity"
    ],
    neuro: [
      "Cranial nerve, coordination, power and sensation screen to exclude central disease",
      "Head impulse test, gaze-evoked nystagmus and ocular motor screen"
    ],
    functional: [
      "Functional Gait Assessment",
      "Balance on firm and foam surfaces with eyes open and closed",
      "Dynamic visual acuity if oscillopsia is reported"
    ],
    specialTests: [
      { name: "Pure-tone audiometry", purpose: "Core diagnostic test (performed by an audiologist)", procedure: "Hearing thresholds are measured across frequencies, ideally around attacks.", positive: "Low- to mid-frequency sensorineural loss in the affected ear [r1].", refs: ["r1"] },
      { name: "Head impulse and vestibular function tests", purpose: "Document any lasting vestibular loss before rehabilitation", procedure: "Bedside head impulse test, with video head impulse or caloric testing in a laboratory.", positive: "Reduced response on the affected side indicates hypofunction.", refs: [] },
      { name: "Dix-Hallpike", purpose: "Exclude BPPV as a cause of extra positional attacks", procedure: "Head turned 45° and extended over the edge of the plinth.", positive: "Brief torsional, upbeating nystagmus with vertigo.", refs: [] }
    ],
    clinicalRules: [
      { name: "Bárány Society diagnostic criteria", description: "Definite disease: episodic vertigo lasting 20 minutes to 12 hours with low-to-mid frequency sensorineural hearing loss and fluctuating ear symptoms. Probable disease: episodic vestibular symptoms with fluctuating ear symptoms, 20 minutes to 24 hours [r1]." }
    ],
    outcomeMeasures: [
      { name: "Dizziness Handicap Inventory", use: "Disability; the main outcome in rehabilitation meta-analysis [r4]" },
      { name: "Attack diary", use: "Frequency, duration, severity and hearing symptoms" },
      { name: "Functional Gait Assessment", use: "Balance and falls risk between attacks" }
    ],
    imaging: [
      { modality: "Audiometry", indication: "All suspected cases and to track change", findings: "Low- to mid-frequency sensorineural loss [r1]" },
      { modality: "MRI of the inner ear and posterior fossa", indication: "One-sided hearing symptoms, to exclude vestibular schwannoma and central causes", findings: "Conventional imaging is typically normal in Ménière's disease [r2]" }
    ]
  },

  differentials: [
    { name: "Vestibular migraine", id: "vestibular-migraine", distinguishing: "Migraine history; hearing loss is usually absent or bilateral and does not become profound [r12]." },
    { name: "Vestibular schwannoma", id: "vestibular-schwannoma", distinguishing: "Gradual one-sided hearing loss and tinnitus; MRI needed." },
    { name: "Benign paroxysmal positional vertigo", id: "bppv", distinguishing: "Seconds-long positional vertigo without hearing change." },
    { name: "Vestibular neuritis or labyrinthitis", id: "vestibular-neuritis", distinguishing: "A single attack lasting days; neuritis spares hearing." },
    { name: "Transient ischaemic attack or stroke", id: "transient-ischaemic-attack", distinguishing: "Sudden onset with vascular risk factors and neurological signs." },
    { name: "Persistent postural-perceptual dizziness", id: "persistent-postural-perceptual-dizziness", distinguishing: "Dizziness on most days for three months or more rather than discrete attacks [r13]." }
  ],
  redFlags: [
    "Sudden hearing loss: same-day medical or ear specialist review.",
    "New weakness, numbness, double vision, speech difficulty or severe headache with vertigo: call an ambulance.",
    "Drop attacks or falls with injury: urgent medical review and falls precautions [r10].",
    "Steadily worsening one-sided hearing loss or facial symptoms: specialist review and imaging.",
    "Low mood with thoughts of self-harm: arrange immediate mental health support."
  ],

  management: {
    principles: "Diagnosis and attack control are led by an ear specialist or neurologist. Physiotherapy covers safety, falls, activity, and rehabilitation of lasting deficits. Set expectations: exercise improves balance between attacks but does not prevent them.",
    medical: [
      { name: "Lifestyle and dietary advice", description: "Salt and caffeine restriction are often advised. A Cochrane review found no placebo-controlled trials of either and very uncertain evidence for other diet or lifestyle measures [r7].", evidence: "very-limited", recommendation: "consider", refs: ["r7"] },
      { name: "Betahistine and diuretics", description: "Widely used. A Cochrane review found the evidence very uncertain [r5]. A German review concluded preventive betahistine at 48 mg or 144 mg a day is not superior to placebo [r14].", evidence: "very-limited", recommendation: "consider", refs: ["r5", "r14"] },
      { name: "Intratympanic corticosteroid", description: "Dexamethasone injected into the middle ear. Evidence uncertain; it may make little or no difference to the number reporting vertigo improvement at 6–12 months, and may slightly reduce vertigo frequency at 3–6 months (low certainty) [r6].", evidence: "very-limited", recommendation: "consider", refs: ["r6"] },
      { name: "Intratympanic gentamicin", description: "Deliberately reduces vestibular function for resistant attacks. More people may report vertigo improvement but evidence is very uncertain, and hearing loss is a possible harm [r15]. Refer for rehabilitation afterwards [r3].", evidence: "very-limited", recommendation: "consider", refs: ["r15", "r3"] },
      { name: "Surgery", description: "Endolymphatic sac surgery, labyrinthectomy and others for refractory disease. A Cochrane review found trials only for ventilation tubes and sac decompression, with low or very low certainty [r16].", evidence: "very-limited", recommendation: "consider", refs: ["r16"] },
      { name: "Positive pressure therapy", description: "Pressure pulse device; very uncertain evidence [r17].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r17"] }
    ],
    physio: [
      { name: "Vestibular rehabilitation for lasting deficit", description: "Supervised, individualised gaze and balance exercise for uncompensated loss, or after gentamicin or surgery; wait for stability [r3]. A meta-analysis of three studies found a medium immediate improvement in DHI, with severe heterogeneity, high risk of bias and no long-term data [r4]. Gaze exercise doses are extrapolated from general vestibular hypofunction [r18].", evidence: "limited", recommendation: "recommended", refs: ["r3", "r4", "r18"] },
      { name: "Rehabilitation to stop attacks", description: "Exercise is not expected to reduce the frequency of fluctuating attacks; do not offer it for that purpose.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Unsupervised self-directed rehabilitation", description: "French guidance advises supervision by a rehabilitation professional rather than self-rehabilitation [r3].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Falls prevention and attack plan", description: "Home hazards, night lighting, safe position during attacks, and caution with ladders and water.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "Know your warning signs and have a plan: sit or lie down somewhere safe.",
      "Do not drive during an attack or if attacks come without warning.",
      "Keep active between attacks to protect balance and fitness.",
      "Record attacks and hearing changes and share them with your specialist."
    ]
  },

  rehab: {
    overview: "Rehabilitation applies to the stable phase with lasting imbalance or after vestibular ablation [r3]. Stop progression and reassess if attacks return. Symptom limits and doses below are clinical conventions unless cited. No dose has been established for Ménière's disease: the American hypofunction guideline does not cover it, so its doses are an extrapolation, and it lists active Ménière's disease as a possible exclusion from exercise [r18].",
    stages: [
      {
        name: "Safety during active attacks",
        timeframe: "While attacks continue",
        goals: ["Prevent injury", "Keep basic fitness", "Set up monitoring"],
        precautions: ["No challenging balance work during or straight after an attack", "Falls precautions for drop attacks"],
        exercises: [
          { name: "Safe attack position", dosage: "Practise once: sit or lie with support, fix on one point", cues: "Head still; call for help if needed", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Walking", dosage: "10–30 minutes on attack-free days", cues: "Familiar routes, phone with you", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2–3 × 10, 3 days a week", cues: "Chair against a wall", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Medical review of attack control", "Stable for about 3 months [r3]; after surgery or ablation the treating team may start earlier, as practice differs (convention)"]
      },
      {
        name: "Gaze and static balance",
        timeframe: "Weeks 0–4 of rehabilitation",
        goals: ["Stable vision with head movement", "Better standing balance"],
        precautions: ["Supervised; rail or corner available"],
        exercises: [
          { name: "Gaze stability", dosage: "3–5 times a day, total at least 20 minutes: extrapolated from chronic one-sided hypofunction, not tested as a dose in Ménière's disease [r18]", cues: "Target stays clear; stop if an attack starts", figure: { pose: "ex-gaze-stability", view: "lateral" } },
          { name: "Tandem stance", dosage: "4 × 30 s each side, daily", cues: "Progress to eyes closed", figure: { pose: "ex-tandem-stand", view: "lateral", props: ["wall"] } },
          { name: "Weight shifts", dosage: "3 × 10 each direction", cues: "Move from the ankles", figure: { pose: "ex-weight-shift", view: "lateral" } }
        ],
        progressionCriteria: ["Gaze target stays clear at moderate head speed", "Tandem stance 30 s without support"]
      },
      {
        name: "Dynamic balance and life roles",
        timeframe: "Weeks 4–12",
        goals: ["Walk confidently in busy and uneven places", "Return to valued activities"],
        precautions: ["Pause and reassess if fluctuating attacks return"],
        exercises: [
          { name: "Walking with head turns", dosage: "4 × 10 m, 2 times a day", cues: "Stay on line", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Tandem walking", dosage: "4 × 10 m", cues: "Add a mental task", figure: { pose: "ex-tandem-walk", view: "lateral" } },
          { name: "Obstacle stepping", dosage: "3 × 10 passes", cues: "Vary height and speed", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Aerobic exercise", dosage: "20–30 minutes, 3–5 days a week, RPE 4–6 of 10", cues: "Choose a safe mode such as a static cycle", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Own goals met", "Functional Gait Assessment in the normal range for age, or plateau"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Attacks controlled or with reliable warning", "Balance adequate for the risk", "No recent drop attack for high-risk activity", "Specialist advice for driving, diving, heights and machinery"],
    tests: ["Functional Gait Assessment", "Foam balance with eyes closed", "Task-specific trial"]
  },
  prognosis: "The course varies, with periods of attacks and remission. Hearing and vestibular function may decline over years. Good controlled long-term data on treatments are lacking [r5,r7]. Vestibular drop attacks affect some people: in an electronic survey of 602 people with Ménière's disease, 50.7% reported them, 15% severe enough to fall to the ground [r10].",
  prevention: [
    "No proven way to prevent the condition",
    "Falls prevention once attacks occur",
    "Hearing protection for the better ear (general advice)"
  ],
  clinicalPearls: [
    "No documented hearing loss means the diagnosis is not yet definite [r1].",
    "Ask directly about falls without warning [r10].",
    "Stand on the person's better-hearing side and use written instructions.",
    "Migraine features are common; consider whether vestibular migraine explains the attacks better [r12]."
  ],
  related: ["vestibular-migraine", "vestibular-neuritis", "bppv", "persistent-postural-perceptual-dizziness", "bilateral-vestibulopathy"],

  safety: {
    beforeTreatment: [
      "Ask about attacks since the last session, warning symptoms today and recent drop attacks [r10]",
      "Ask about new hearing loss or neurological symptoms",
      "Check recent ear procedures or surgery and any surgical precautions",
      "Check sedating medicines and blood pressure if on diuretics (convention)"
    ],
    stopCriteria: [
      "Attack starting: stop, lower to sitting or lying, stay with the person",
      "Sudden hearing loss or new neurological signs: stop and arrange urgent medical care",
      "Fall, head strike, chest pain or fainting: stop and follow local emergency procedure"
    ],
    precautions: [
      "Guard closely during balance work in anyone with drop attacks",
      "Pause balance and gaze progression while attacks are active or hearing is fluctuating [r18]",
      "After ear or skull base surgery, follow the surgeon's limits on straining and head position"
    ]
  },

  references: [
    { id: "r1", citation: "Lopez-Escamez JA, Carey J, Chung WH, et al. Diagnostic criteria for Menière's disease. J Vestib Res. 2015;25(1):1-7.", pmid: "25882471", doi: "10.3233/VES-150549", type: "consensus-statement", year: 2015 },
    { id: "r2", citation: "Basura GJ, Adams ME, Monfared A, et al. Clinical Practice Guideline: Ménière's Disease. Otolaryngol Head Neck Surg. 2020;162(2_suppl):S1-S55.", pmid: "32267799", doi: "10.1177/0194599820909438", type: "clinical-practice-guideline", year: 2020 },
    { id: "r3", citation: "Dubernard X, Ortega Solis J, Fraysse MJ, et al. Guidelines of the French Society of ENT (short version) on the role and modalities of vestibular rehabilitation in Menière's disease. Eur Ann Otorhinolaryngol Head Neck Dis. 2026;143(1):50-55.", pmid: "41478836", doi: "10.1016/j.anorl.2025.12.001", type: "clinical-practice-guideline", year: 2026 },
    { id: "r4", citation: "Rezaeian A, Abtahi H, Moradi M, et al. The effect of vestibular rehabilitation in Meniere's disease: a systematic review and meta-analysis of clinical trials. Eur Arch Otorhinolaryngol. 2023;280(9):3967-3975.", pmid: "37341761", doi: "10.1007/s00405-023-08066-x", type: "meta-analysis", year: 2023 },
    { id: "r5", citation: "Webster KE, Galbraith K, Harrington-Benton NA, et al. Systemic pharmacological interventions for Ménière's disease. Cochrane Database Syst Rev. 2023;2:CD015171.", pmid: "36827524", doi: "10.1002/14651858.CD015171.pub2", type: "systematic-review", year: 2023 },
    { id: "r6", citation: "Webster KE, Lee A, Galbraith K, et al. Intratympanic corticosteroids for Ménière's disease. Cochrane Database Syst Rev. 2023;2:CD015245.", pmid: "36847608", doi: "10.1002/14651858.CD015245.pub2", type: "systematic-review", year: 2023 },
    { id: "r7", citation: "Webster KE, George B, Lee A, et al. Lifestyle and dietary interventions for Ménière's disease. Cochrane Database Syst Rev. 2023;2:CD015244.", pmid: "36848645", doi: "10.1002/14651858.CD015244.pub2", type: "systematic-review", year: 2023 },
    { id: "r8", citation: "Neuhauser HK. The epidemiology of dizziness and vertigo. Handb Clin Neurol. 2016;137:67-82.", pmid: "27638063", doi: "10.1016/B978-0-444-63437-5.00005-4", type: "narrative-review", year: 2016 },
    { id: "r9", citation: "Lopez-Escamez JA, Liu Y. Epidemiology and genetics of Meniere's disease. Curr Opin Neurol. 2024;37(1):88-94.", pmid: "37865853", doi: "10.1097/WCO.0000000000001227", type: "narrative-review", year: 2024 },
    { id: "r10", citation: "Pyykkö I, Pyykkö N, Manchaiah V. Vestibular drop attacks in Ménière's disease. J Vestib Res. 2021;31(5):389-399.", pmid: "33646189", doi: "10.3233/VES-201502", type: "cross-sectional", year: 2021 },
    { id: "r11", citation: "Borsetto D, Corazzi V, Obholzer R, et al. Dizziness, psychological disorders and cognitive decline. Panminerva Med. 2023;65(1):84-90.", pmid: "33988326", doi: "10.23736/S0031-0808.21.04209-9", type: "systematic-review", year: 2023 },
    { id: "r12", citation: "Lempert T, Olesen J, Furman J, et al. Vestibular migraine: Diagnostic criteria. J Vestib Res. 2022;32(1):1-6.", pmid: "34719447", doi: "10.3233/VES-201644", type: "consensus-statement", year: 2022 },
    { id: "r13", citation: "Staab JP, Eckhardt-Henn A, Horii A, et al. Diagnostic criteria for persistent postural-perceptual dizziness (PPPD): Consensus document of the committee for the Classification of Vestibular Disorders of the Bárány Society. J Vestib Res. 2017;27(4):191-208.", pmid: "29036855", doi: "10.3233/VES-170622", type: "consensus-statement", year: 2017 },
    { id: "r14", citation: "Strupp M, Dlugaiczyk J, Ertl-Wagner BB, et al. Vestibular Disorders. Dtsch Arztebl Int. 2020;117(17):300-310.", pmid: "32530417", doi: "10.3238/arztebl.2020.0300", type: "narrative-review", year: 2020 },
    { id: "r15", citation: "Webster KE, Galbraith K, Lee A, et al. Intratympanic gentamicin for Ménière's disease. Cochrane Database Syst Rev. 2023;2:CD015246.", pmid: "36847592", doi: "10.1002/14651858.CD015246.pub2", type: "systematic-review", year: 2023 },
    { id: "r16", citation: "Lee A, Webster KE, George B, et al. Surgical interventions for Ménière's disease. Cochrane Database Syst Rev. 2023;2:CD015249.", pmid: "36825750", doi: "10.1002/14651858.CD015249.pub2", type: "systematic-review", year: 2023 },
    { id: "r17", citation: "Webster KE, George B, Galbraith K, et al. Positive pressure therapy for Ménière's disease. Cochrane Database Syst Rev. 2023;2:CD015248.", pmid: "36815713", doi: "10.1002/14651858.CD015248.pub2", type: "systematic-review", year: 2023 },
    { id: "r18", citation: "Hall CD, Herdman SJ, Whitney SL, et al. Vestibular Rehabilitation for Peripheral Vestibular Hypofunction: An Updated Clinical Practice Guideline From the Academy of Neurologic Physical Therapy of the American Physical Therapy Association. J Neurol Phys Ther. 2022;46(2):118-177.", pmid: "34864777", doi: "10.1097/NPT.0000000000000382", type: "clinical-practice-guideline", year: 2022 }
  ],

  animation: {
    title: "What happens in a Ménière's attack",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "patient", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.8, pose: "head-hold", root: { x: 0 } },
          { t: 3.2, pose: "dizzy-sway", root: { x: -10 } },
          { t: 4.6, pose: "sit-head-hold", root: { x: -16 } },
          { t: 6.0, pose: "sit-head-hold", root: { x: -16 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.2, 6], at: "head" }],
        captions: [
          { t: 0, text: "One ear starts to feel full, with ringing and muffled hearing." },
          { t: 2.4, text: "A spinning attack comes on without any head movement." },
          { t: 4.6, text: "The person has to sit or lie down until it passes, which can take hours." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Zooming into the right inner ear." }] },
      {
        type: "closeup", label: "Inside the ear", duration: 9, scene: "inner-ear",
        actions: [
          { t: 0, do: "highlight", target: "cochlea" },
          { t: 0.2, do: "label", target: "cochlea", text: "Cochlea: hearing" },
          { t: 1.0, do: "label", target: "utricle", text: "Balance organs" },
          { t: 2.2, do: "effuse", target: "cochlea", amount: 0.7 },
          { t: 2.2, do: "swell", target: "saccule", amount: 0.8 },
          { t: 2.6, do: "swell", target: "utricle", amount: 0.6 },
          { t: 2.8, do: "label", target: "saccule", text: "Excess endolymph" },
          { t: 4.8, do: "irritate", target: "vestibularNerve" },
          { t: 5.0, do: "label", target: "vestibularNerve", text: "False motion signals" },
          { t: 7.6, do: "reset", target: "vestibularNerve" }
        ],
        captions: [
          { t: 0, text: "Hearing and balance organs share one fluid-filled inner ear." },
          { t: 2.2, text: "The condition is linked with too much endolymph fluid in the inner ear." },
          { t: 4.8, text: "During an attack, the balance signals are disturbed and hearing drops." },
          { t: 7.6, text: "The attack passes, but repeated episodes can leave lasting loss." }
        ]
      },
      {
        type: "micro", label: "Fluid and cells", duration: 9, tissue: "vestibular-hair-cell",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "endolymph-pressure" }, { t: 3.8, stage: "hair-cell-loss" }, { t: 5.6, stage: "asymmetry" }, { t: 7.2, stage: "compensation" }
        ],
        captions: [
          { t: 0, text: "Healthy: hair cells bend with fluid movement and report motion." },
          { t: 1.8, text: "Raised fluid volume disturbs the hair cells and their membranes." },
          { t: 3.8, text: "Over repeated attacks, some hair cells may be lost." },
          { t: 5.6, text: "The two ears then send unequal signals." },
          { t: 7.2, text: "Once stable, supervised exercise helps the brain adapt to the difference." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N7" }
};
