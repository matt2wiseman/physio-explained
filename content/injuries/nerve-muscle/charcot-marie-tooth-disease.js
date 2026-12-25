export default {
  id: "charcot-marie-tooth-disease",
  name: "Charcot–Marie–Tooth disease",
  shortName: "CMT disease",
  aka: ["CMT", "Hereditary motor and sensory neuropathy", "Peroneal muscular atrophy"],
  region: "nerve-muscle",
  tissues: ["nerve", "muscle"],
  onset: "gradual",
  mechanismType: ["genetic", "neurodegenerative"],
  populations: ["children", "adolescents", "adults"],
  sports: [],
  urgency: "routine",
  summary: "An inherited peripheral neuropathy causing slowly progressive foot and leg weakness, numbness and high arches. Physiotherapy targets ankle strength, balance, orthoses, foot care and fatigue.",
  keyFacts: [
    { label: "Prevalence", value: "About 1 in 2500 people [r1]" },
    { label: "Cause", value: "Over 100 genes; PMP22 duplication (CMT1A) is one of the four most common causes [r1]" },
    { label: "Falls", value: "Falls or near falls reported by 86% of adults who answered one survey [r6]" },
    { label: "Exercise", value: "Progressive ankle strengthening was safe in a trial of children [r3]" },
    { label: "Medicines", value: "Vincristine, and possibly paclitaxel, can cause severe worsening; check new medicines [r7,r14]" }
  ],

  overview: "Charcot-Marie-Tooth disease (CMT) is a group of inherited disorders of the peripheral nerves, and together they are the commonest inherited neurological condition [r1]. It often appears in childhood [r2]. Weakness and sensory loss usually start in the feet and lower legs and later affect the hands.\n\nThere is no approved disease-modifying medicine [r11]. Care focuses on strength, balance, walking, joint range, orthoses, symptoms and, for some people, foot surgery [r2,r11,r8].\n\nProgression is usually slow. A sudden or rapid change is not typical and needs medical review (clinical convention).",

  epidemiology: {
    text: "Estimated prevalence is about 1 in 2500. More than 100 causative genes are known, although most people have a change in one of four: PMP22 duplication (CMT1A), MPZ, GJB1 or MFN2 [r1].",
    riskFactors: {
      intrinsic: ["A family history of CMT or of high arches and foot weakness [r1]", "Specific gene variants, which set the pattern and course [r1]"],
      extrinsic: ["Neurotoxic medicines, especially vincristine and possibly paclitaxel, which can worsen the neuropathy [r7,r14]", "Other causes of neuropathy on top of CMT, such as diabetes or heavy alcohol use (clinical convention)", "Ill-fitting footwear or orthoses on insensate skin (clinical convention)"]
    }
  },

  mechanism: {
    summary: "A gene change damages either the myelin sheath (demyelinating forms) or the axon (axonal forms). The longest nerves, to the feet, are affected first. Muscles lose their nerve supply, and uneven pull across joints shapes the foot.",
    sequence: [
      "A gene needed for myelin or axon health does not work normally [r1].",
      "Myelin becomes thin or axons are lost. Signals slow or weaken (nerve conduction studies separate the types) [r11].",
      "Feet and lower legs show weakness and reduced vibration and pinprick sense [r5,r6].",
      "Ankle dorsiflexors and small foot muscles weaken. Foot drop and cavovarus develop [r8].",
      "Tripping, ankle rolling, falls, fatigue and pain affect daily life [r5,r6]."
    ],
    variants: [
      { name: "CMT1", description: "Mainly demyelinating; includes CMT1A from PMP22 duplication and CMT1B from MPZ [r1]." },
      { name: "CMT2", description: "Mainly axonal, for example MFN2-related CMT2A [r1]." },
      { name: "CMTX1", description: "X-linked form from a GJB1 variant [r1]." },
      { name: "Severe early-onset forms", description: "Can involve breathing, voice or swallowing muscles (clinical convention)." }
    ]
  },

  anatomy: {
    text: "The common peroneal nerve winds around the fibular neck and divides into deep and superficial branches. The deep branch supplies tibialis anterior and the toe extensors, which lift the foot; the superficial branch supplies the peroneal muscles, which evert it. Small muscles in the foot and hand are supplied by the far ends of long nerves.",
    structures: [
      { name: "Common, deep and superficial peroneal nerves", role: "Supply the muscles that lift and evert the foot" },
      { name: "Tibial nerve", role: "Supplies the calf and most sole muscles" },
      { name: "Tibialis anterior", role: "Main ankle dorsiflexor" },
      { name: "Peroneus longus and brevis", role: "Evert and steady the ankle" },
      { name: "Intrinsic foot and hand muscles", role: "Toe posture, grip and pinch" },
      { name: "Large sensory fibres", role: "Vibration and position sense for balance" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Length-dependent loss of myelin, axons or both, with secondary wasting of the muscles they supply and reduced sensation from the skin and joints. Joint deformity develops slowly from muscle imbalance, most obviously at the foot and ankle.",
    structures: [
      { name: "Peripheral myelin", effect: "Poorly formed or lost in demyelinating forms" },
      { name: "Long axons", effect: "Degenerate from the far end; loss of axons largely drives disability (clinical convention)" },
      { name: "Foot and ankle joints", effect: "Cavovarus, claw toes and instability from muscle imbalance [r8]" }
    ],
    muscles: [
      { name: "Tibialis anterior and toe extensors", effect: "Weakness gives foot drop and tripping [r6]" },
      { name: "Peroneus brevis and other evertors", effect: "Weakness with relatively stronger invertors contributes to varus and ankle rolling (clinical convention)" },
      { name: "Calf muscles", effect: "Tightness and, later, weakness alter stance and push-off (clinical convention)" },
      { name: "Intrinsic hand muscles", effect: "Grip, pinch and fine tasks become harder [r2]" }
    ],
    cellular: [
      { phase: "Gene-related cell dysfunction", timing: "From early life", description: "Schwann cell or axonal protein function is disturbed, depending on the gene [r1]" },
      { phase: "Myelin or axon loss", timing: "Years", description: "Repeated demyelination and remyelination, or axon degeneration (clinical convention)" },
      { phase: "Denervation and reinnervation", timing: "Years", description: "Fibres lose supply, some are adopted by neighbouring axons, others shrink (clinical convention)" },
      { phase: "Muscle replacement", timing: "Late", description: "Fat replaces weak muscle, measurable on MRI [r3]" }
    ],
    systems: [
      { system: "Musculoskeletal", effect: "Foot deformity, reduced ankle range, hip or spine problems in some people (clinical convention)" },
      { system: "Sensory and balance", effect: "Reduced vibration and pinprick sense with poorer balance and more reliance on vision [r5]" },
      { system: "Respiratory", effect: "Impairment occurs in some people, mainly with particular subtypes; screen symptoms [r2]" },
      { system: "Psychosocial", effect: "Fatigue, pain and fear of falling limit participation [r6]" }
    ]
  },

  grading: {
    system: "Severity and type",
    grades: [
      { grade: "Mild", description: "Independent: Subtle foot weakness or high arches; walks without aids (descriptive, clinical convention). Focus: strength, balance, foot care and activity." },
      { grade: "Moderate", description: "Needs support: Foot drop, frequent trips, uses orthoses (descriptive, clinical convention). Focus: orthoses, falls prevention, hand function, pacing." },
      { grade: "Severe", description: "Major disability: Proximal weakness, wheelchair use, or breathing or bulbar involvement (descriptive, clinical convention). Focus: specialist multidisciplinary care, respiratory review, equipment." }
    ]
  },

  timeframes: {
    summary: "CMT is lifelong. The times below are review and training intervals, not healing times. Training effects on strength were measured over 6 to 24 months [r3].",
    healing: [
      { phase: "Early training", startDay: 0, endDay: 42, description: "Skill, tolerance and soreness response (clinical convention)" },
      { phase: "Strength block", startDay: 43, endDay: 180, description: "The child trial used a 6-month programme [r3]" },
      { phase: "Maintenance and review", startDay: 181, endDay: 730, description: "Dorsiflexor strength differed between groups at 24 months [r3]" }
    ],
    milestones: [
      { day: 0, label: "Baseline", note: "Strength, range, balance, gait, falls, skin, fatigue" },
      { day: 180, label: "Review", note: "Programme, orthoses and footwear reassessed" },
      { day: 365, label: "Annual review", note: "Function, deformity and hand use compared with baseline (clinical convention)" }
    ],
    returnToSport: "No fixed timeframe. Choose activities that match strength, balance, sensation and ankle stability, with suitable footwear or orthoses."
  },

  clinicalPresentation: {
    symptoms: ["Tripping, clumsiness or slapping gait", "Frequent ankle sprains", "Numbness, altered sensation or neuropathic pain", "Muscle cramps and fatigue [r2]", "Difficulty with buttons, writing or zips"],
    signs: ["High arches and claw or hammer toes [r8]", "Thin lower legs", "Foot drop and steppage gait", "Reduced or absent reflexes", "Reduced vibration and pinprick sense distally [r5]"],
    aggravating: ["Fatigue", "Uneven ground and dim light [r5]", "Prolonged standing"],
    easing: ["Supportive footwear and orthoses [r10]", "Rest and pacing"],
    typicalHistory: "A child or adult with years of slowly worsening trips and ankle rolling, high arches and often a relative with similar feet."
  },

  assessment: {
    subjective: [
      "Age of onset, rate of change and family history",
      "Trips, falls, ankle sprains, and where they happen [r6]",
      "Pain, cramps, fatigue and hand function [r2]",
      "Skin breaks, blisters or burns not felt",
      "Breathing, sleep, voice and swallowing symptoms",
      "Medicines, including planned chemotherapy [r7]"
    ],
    observation: ["Foot posture and callus pattern", "Calf and hand wasting", "Gait barefoot and in usual footwear or orthoses", "Spine and hips"],
    palpation: ["Skin temperature and pressure areas", "Tender points around lateral ankle ligaments", "Palpably thickened nerves in some demyelinating forms (clinical convention)"],
    rangeOfMotion: ["Ankle dorsiflexion with knee straight and bent", "Subtalar and forefoot flexibility (Coleman block test)", "Toes, thumb web space and fingers"],
    strength: ["Ankle dorsiflexion by hand-held dynamometry [r3,r5]", "Eversion, inversion, plantarflexion and toe extension", "Knee and hip", "Grip and pinch"],
    neuro: ["Vibration, pinprick, light touch and joint position [r5]", "Reflexes", "Romberg and balance with eyes open and closed"],
    functional: ["10-metre walk and 6-minute walk", "Sit to stand and stairs", "Standing balance and single-leg stance", "Hand tasks"],
    specialTests: [
      { name: "Coleman block test", purpose: "Check whether hindfoot varus is flexible and driven by the forefoot", procedure: "Stand with the heel and lateral forefoot on a block, letting the first ray drop off the edge", positive: "Hindfoot varus corrects: flexible hindfoot driven by a plantarflexed first ray (clinical convention)", refs: ["r8"] },
      { name: "Vibration with a 128 Hz tuning fork", purpose: "Screen large-fibre sensory loss", procedure: "Apply to the big toe and move proximally if not felt", positive: "Reduced or absent vibration distally", refs: ["r5"] },
      { name: "Romberg test", purpose: "Show reliance on vision for balance", procedure: "Stand feet together, eyes open then closed, with a therapist close by", positive: "Marked extra sway or loss of balance with eyes closed", refs: ["r5"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "CMT Pediatric Scale (CMTPedS)", use: "Disability in children [r5]" },
      { name: "CMT Neuropathy Score (CMTNS)", use: "Severity in adults (clinical convention)" },
      { name: "6-minute walk test", use: "Walking endurance" },
      { name: "Falls diary", use: "Falls, near falls and circumstances [r6]" }
    ],
    imaging: [
      { modality: "Nerve conduction studies", indication: "To confirm neuropathy and classify demyelinating or axonal [r11]", findings: "Slowed conduction or low amplitudes; arrange before or alongside genetic testing" },
      { modality: "Genetic testing", indication: "PMP22 duplication first where appropriate, then a gene panel [r11]", findings: "A causative variant; offer genetic counselling" },
      { modality: "Foot radiographs or MRI", indication: "Deformity, pain or surgical planning [r8]", findings: "Cavovarus alignment on weight-bearing views" }
    ]
  },

  differentials: [
    { name: "Chronic inflammatory demyelinating polyradiculoneuropathy", id: "cidp", distinguishing: "Acquired, often proximal and distal, progressing or relapsing over months; treatable" },
    { name: "Diabetic peripheral neuropathy", id: "diabetic-peripheral-neuropathy", distinguishing: "Diabetes, mainly sensory, adult onset" },
    { name: "Distal spinal muscular atrophy or other motor neuronopathy", id: "spinal-muscular-atrophy", distinguishing: "Motor signs with normal sensation" },
    { name: "Motor neurone disease", id: "motor-neurone-disease", distinguishing: "Faster progression, upper motor neurone signs, no sensory loss" },
    { name: "Lumbosacral radiculopathy or spinal cord lesion", distinguishing: "Back pain, asymmetry, upper motor neurone or bladder signs" }
  ],

  redFlags: [
    "Weakness developing over days or weeks: urgent medical assessment for an acquired neuropathy (clinical convention)",
    "New breathing difficulty, morning headache, voice change or swallowing problem: prompt medical review [r2]",
    "Ulcer, spreading redness, swelling or a hot foot, even without pain: same-day review (clinical convention)",
    "New bladder or bowel change, saddle numbness or upper motor neurone signs: emergency assessment (clinical convention)",
    "Sudden worsening after starting a medicine: contact the prescriber urgently [r7]"
  ],

  management: {
    principles: "Care is individualised, multidisciplinary and lifelong [r2,r11]. Strengthen what can be trained without provoking lasting weakness, protect the feet, prevent falls and review every new medicine [r7].",
    medical: [
      { name: "Neuromuscular diagnosis and genetic counselling", description: "Nerve conduction studies and staged genetic testing [r11].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r11"] },
      { name: "Medicine review", description: "Flag CMT in records. Use great caution with vincristine and caution with paclitaxel; a systematic review found no convincing evidence for the same advice about other drugs [r14]. The prescriber weighs risk against benefit so that effective cancer or other treatment is not withheld without good reason, and nerve function is monitored during any neurotoxic drug [r14]. Vincristine toxicity has appeared after only one or two doses, especially in undiagnosed demyelinating CMT [r7].", evidence: "very-limited", recommendation: "recommended", refs: ["r7", "r14"] },
      { name: "Symptom care", description: "Manage neuropathic pain, cramps and fatigue [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Orthopaedic surgery", description: "Soft-tissue release, tendon transfer and osteotomy for progressive cavovarus; early involvement of a foot and ankle surgeon is advised (expert opinion) [r8].", evidence: "expert-opinion", recommendation: "consider", refs: ["r8"] }
    ],
    physio: [
      { name: "Progressive ankle dorsiflexor strengthening", description: "A 6-month trial in children aged 6 to 17 (3 days a week, 50 to 70% of one-repetition maximum) slowed loss of dorsiflexor strength at 24 months with no serious adverse events [r3]. A review rated the evidence for this in children with CMT1A as moderate [r4]. Adult dosing is extrapolated.", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r4"] },
      { name: "General strength and aerobic activity", description: "Submaximal cycling, swimming or walking and whole-body strength. Trials of activity promotion in neuromuscular disease are uncertain but did not show more serious adverse events [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] },
      { name: "Balance training", description: "Graded standing and stepping tasks near support, matched to sensory loss and foot alignment [r5,r13].", evidence: "limited", recommendation: "recommended", refs: ["r5", "r13"] },
      { name: "Ankle-foot orthoses", description: "Custom to the person's weakness and alignment. Small studies show better ankle position and walking speed in some children [r10], but pooled effects were not significant [r9].", evidence: "limited", recommendation: "consider", refs: ["r9", "r10"] },
      { name: "Calf and foot stretching, serial casting or night splints", description: "To keep ankle range for comfort, orthosis fit and walking; check skin closely [r2].", evidence: "expert-opinion", recommendation: "consider", refs: ["r2"] },
      { name: "Hand therapy, pacing and falls prevention", description: "Adapted tools, energy management, lighting and home hazards [r2,r6].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2", "r6"] }
    ],
    education: [
      "Tell every prescriber you have CMT and ask before any new medicine, especially chemotherapy; do not stop a prescribed medicine without advice [r7,r14]",
      "Check feet and skin daily, test water temperature with your elbow or hand, and do not walk barefoot (clinical convention)",
      "Muscle soreness that settles is expected; weakness or cramps that are worse for more than a day or two mean reduce the load (clinical convention)",
      "Plan rest, footwear and lighting to lower fall risk [r6]"
    ]
  },

  rehab: {
    overview: "Stages describe needs rather than healing. Use submaximal to moderately hard loading with gradual progression, supervise early sessions, and reassess strength and fatigue regularly. Avoid loading to exhaustion (clinical convention).",
    stages: [
      {
        name: "Baseline and protect",
        timeframe: "Weeks 1-2",
        goals: ["Set baseline measures", "Fit safe footwear and check skin", "Learn the programme"],
        precautions: ["Inspect skin before and after orthosis or cuff use", "Guard balance tasks closely"],
        exercises: [
          { name: "Ankle range and alphabet", dosage: "1-2 sets daily", cues: "Slow, full movement; no force", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: [] } },
          { name: "Standing calf stretch", dosage: "3 x 30 s each leg, daily (clinical convention)", cues: "Heel down, arch supported" },
          { name: "Sit to stand", dosage: "1-2 sets of 8, 3 days a week (clinical convention)", cues: "Knees over toes, use arms if needed", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Skin intact", "No lasting increase in weakness, pain or fatigue"]
      },
      {
        name: "Build strength and balance",
        timeframe: "Months 1-6",
        goals: ["Progress dorsiflexor and limb strength", "Improve balance and walking confidence"],
        precautions: ["Do not train to exhaustion", "Reduce load if weakness lasts into the next session"],
        exercises: [
          { name: "Resisted ankle dorsiflexion", dosage: "Build from about 50% towards 70% of one-repetition maximum, 3 non-consecutive days a week, for those able to move against gravity [r3]", cues: "Slow and controlled; pad the cuff and check skin" },
          { name: "Seated and standing calf raise", dosage: "2 x 8-12, 2-3 days a week (clinical convention)", cues: "Even push through forefoot; hold support", figure: { pose: "ex-calf-raise", view: "lateral", props: [] } },
          { name: "Tandem and single-leg stance", dosage: "5 x 20-30 s, 3 days a week (clinical convention)", cues: "Near a bench or wall", figure: { pose: "ex-tandem-stand", view: "anterior", props: [] } },
          { name: "Static cycling", dosage: "10-30 min at a comfortable-to-moderate effort, 2-3 days a week (clinical convention)", cues: "Secure feet and check for rubbing", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Tolerates current loads without carry-over weakness", "Balance holds longer or with less support"]
      },
      {
        name: "Maintain and participate",
        timeframe: "Ongoing",
        goals: ["Keep strength and range", "Stay active in chosen activities", "Review orthoses as needs change"],
        precautions: ["Reassess after growth, surgery, illness or medicine changes"],
        exercises: [
          { name: "Home strength routine", dosage: "2-3 days a week (clinical convention)", cues: "Same key muscles, moderate effort", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Single-leg balance with task", dosage: "Short sets most days (clinical convention)", cues: "Support within reach", figure: { pose: "ex-single-leg-balance", view: "anterior", props: [] } },
          { name: "Preferred aerobic activity", dosage: "Build towards general activity guidance as able", cues: "Water or cycling if walking is limited" }
        ],
        progressionCriteria: ["Annual measures stable or explained", "Fewer falls or near falls than baseline"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Ankle stability and footwear or orthosis suit the activity", "Skin intact after a trial session", "Balance and strength adequate for the task, or the task adapted"],
    tests: ["Single-leg stance", "Timed walk", "Sport-specific trial with skin check"]
  },

  prognosis: "Usually slowly progressive and lifelong, with wide variation between subtypes and relatives [r1]. Many people walk throughout life and some need orthoses or a wheelchair for distance. Balance problems are common from childhood [r5].",
  prevention: ["Genetic counselling for families [r11]", "Avoid known neurotoxic medicines where an equally effective, safer option exists [r7,r14]", "Daily foot care and well-fitted footwear to prevent ulcers (clinical convention)"],
  clinicalPearls: [
    "High arches plus frequent ankle sprains with family history should prompt a sensory and reflex check",
    "Ask about falls: they are often under-reported [r6]",
    "Undiagnosed CMT can present as unexpectedly severe neuropathy after one or two vincristine doses [r7]",
    "Strength training evidence is mainly for dorsiflexors in children; apply it to other muscles and adults cautiously [r4]"
  ],
  related: ["cidp", "diabetic-peripheral-neuropathy", "spinal-muscular-atrophy", "lateral-ankle-sprain"],

  safety: {
    beforeTreatment: [
      "Inspect both feet, and skin under orthoses, for blisters, ulcers, swelling or heat (clinical convention; follow local policy)",
      "Check current and planned medicines, especially chemotherapy (vincristine, paclitaxel); report any faster change in strength or sensation to the prescriber [r7,r14]",
      "Ask about falls, new sprains, recent surgery and weight-bearing orders [r6]",
      "Screen for breathing, sleep, voice and swallowing symptoms [r2]",
      "Ask about diabetes or other added causes of neuropathy (clinical convention)"
    ],
    stopCriteria: [
      "New blister, skin break or pressure mark that does not fade: stop and protect the area (clinical convention; follow local policy)",
      "Ankle giving way, new joint pain or swelling: stop and assess; numbness can hide injury (clinical convention; follow local policy)",
      "Weakness, cramps or pain worse for more than 48 hours after a session: reduce the dose (clinical convention)",
      "Rapidly increasing weakness, breathlessness, chest pain or fainting: stop and seek urgent medical help (clinical convention; follow local policy)"
    ],
    precautions: [
      "Sensory loss: avoid unmonitored heat, ice or electrotherapy on affected skin (clinical convention; follow local policy)",
      "No training to exhaustion; progress gradually",
      "Protect nerves from prolonged pressure, especially at the fibular head and elbow, including during anaesthesia and casting (clinical convention; follow local policy)",
      "Tell anaesthetists about CMT and any breathing involvement before surgery (clinical convention; follow local policy)",
      "After foot surgery follow the surgeon's immobilisation and weight-bearing orders and check for clot signs (clinical convention; follow local policy)"
    ]
  },

  references: [
    { id: "r1", citation: "Pisciotta C, Shy ME. Hereditary neuropathy. Handb Clin Neurol. 2023;195:609-617.", pmid: "37562889", doi: "10.1016/B978-0-323-98818-6.00009-1", type: "narrative-review", year: 2023 },
    { id: "r2", citation: "Yiu EM, Bray P, Baets J, et al. Clinical practice guideline for the management of paediatric Charcot-Marie-Tooth disease. J Neurol Neurosurg Psychiatry. 2022;93(5):530-538.", pmid: "35140138", doi: "10.1136/jnnp-2021-328483", type: "clinical-practice-guideline", year: 2022 },
    { id: "r3", citation: "Burns J, Sman AD, Cornett KMD, et al. Safety and efficacy of progressive resistance exercise for Charcot-Marie-Tooth disease in children: a randomised, double-blind, sham-controlled trial. Lancet Child Adolesc Health. 2017;1(2):106-113.", pmid: "30169201", doi: "10.1016/S2352-4642(17)30013-5", type: "rct", year: 2017 },
    { id: "r4", citation: "Conde RM, Senem I, Dos Santos M, et al. Effectiveness of exercise therapy for individuals diagnosed with Charcot-Marie-Tooth disease: a systematic review of randomized clinical trials. J Peripher Nerv Syst. 2023;28(2):169-178.", pmid: "37060329", doi: "10.1111/jns.12548", type: "systematic-review", year: 2023 },
    { id: "r5", citation: "Estilow T, Glanzman AM, Burns J, et al. Balance impairment in pediatric Charcot-Marie-Tooth disease. Muscle Nerve. 2019;60(3):242-249.", pmid: "31026080", doi: "10.1002/mus.26500", type: "cross-sectional", year: 2019 },
    { id: "r6", citation: "Ramdharry GM, Reilly-O'Donnell L, Grant R, et al. Frequency and circumstances of falls for people with Charcot-Marie-Tooth disease: a cross sectional survey. Physiother Res Int. 2018;23(2):e1702.", pmid: "29282812", doi: "10.1002/pri.1702", type: "cross-sectional", year: 2018 },
    { id: "r7", citation: "Weimer LH, Podwall D. Medication-induced exacerbation of neuropathy in Charcot Marie Tooth disease. J Neurol Sci. 2006;242(1-2):47-54.", pmid: "16386273", doi: "10.1016/j.jns.2005.11.014", type: "narrative-review", year: 2006 },
    { id: "r8", citation: "Pfeffer GB, Gonzalez T, Brodsky J, et al. A consensus statement on the surgical treatment of Charcot-Marie-Tooth disease. Foot Ankle Int. 2020;41(7):870-880.", pmid: "32478578", doi: "10.1177/1071100720922220", type: "consensus-statement", year: 2020 },
    { id: "r9", citation: "Kim A, Frecklington M, Philps A, et al. The effect of ankle-foot orthoses on gait characteristics in people with Charcot-Marie-Tooth disease: a systematic review and meta-analysis. J Foot Ankle Res. 2024;17(3):e70003.", pmid: "39276325", doi: "10.1002/jfa2.70003", type: "meta-analysis", year: 2024 },
    { id: "r10", citation: "Õunpuu S, Garibay E, Acsadi G, et al. The impact of orthoses on gait in children with Charcot-Marie-Tooth disease. Gait Posture. 2021;85:198-204.", pmid: "33610823", doi: "10.1016/j.gaitpost.2021.02.005", type: "cohort", year: 2021 },
    { id: "r11", citation: "Sivera Mascaró R, García Sobrino T, Horga Hernández A, et al. Clinical practice guidelines for the diagnosis and management of Charcot-Marie-Tooth disease. Neurologia (Engl Ed). 2025;40(3):290-305.", pmid: "38431252", doi: "10.1016/j.nrleng.2024.02.008", type: "clinical-practice-guideline", year: 2025 },
    { id: "r12", citation: "Jones K, Hawke F, Newman J, et al. Interventions for promoting physical activity in people with neuromuscular disease. Cochrane Database Syst Rev. 2021;5(5):CD013544.", pmid: "34027632", doi: "10.1002/14651858.CD013544.pub2", type: "systematic-review", year: 2021 },
    { id: "r13", citation: "Ramdharry G. Peripheral nerve disease. Handb Clin Neurol. 2018;159:403-415.", pmid: "30482330", doi: "10.1016/B978-0-444-63916-5.00026-4", type: "narrative-review", year: 2018 },
    { id: "r14", citation: "Cavaletti G, Forsey K, Alberti P. Toxic medications in Charcot-Marie-Tooth patients: a systematic review. J Peripher Nerv Syst. 2023;28(3):295-307.", pmid: "37249082", doi: "10.1111/jns.12566", type: "systematic-review", year: 2023 }
  ],

  animation: {
    title: "How CMT leads to foot drop",
    phases: [
      {
        type: "moi", label: "Walking", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "person", pose: "walk-heel-strike", root: { x: -60 } },
          { t: 2.0, actor: "person", pose: "foot-drop-walk", root: { x: -25 } },
          { t: 4.0, actor: "person", pose: "foot-drop-walk", root: { x: 10 } },
          { t: 5.2, actor: "person", pose: "trip", root: { x: 35 } }
        ],
        highlights: [{ t: [1.6, 6], at: "shinR" }, { t: [1.6, 6], at: "ankleR" }],
        captions: [
          { t: 0, text: "Nerve damage builds slowly over years." },
          { t: 2.0, text: "Weak ankle muscles let the forefoot drop." },
          { t: 4.6, text: "The toes catch and the person trips." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "shinR", captions: [{ t: 0, text: "Zooming into the front of the lower leg." }] },
      {
        type: "closeup", label: "Lower leg", duration: 9, scene: "lower-leg-anterior",
        actions: [
          { t: 0, do: "highlight", target: "commonPeronealNerve" },
          { t: 0, do: "fade", target: "tibia", to: 0.4 },
          { t: 0, do: "fade", target: "fibula", to: 0.4 },
          { t: 0.1, do: "camera", at: "fibularNeck", zoom: 2.4, dur: 1.2 },
          { t: 0.4, do: "label", target: "commonPeronealNerve", at: "fibularNeck", text: "Common peroneal nerve" },
          { t: 2.2, do: "highlight", target: "deepPeronealNerve" },
          { t: 2.3, do: "label", target: "deepPeronealNerve", at: "fibularNeck", text: "Deep branch lifts the foot" },
          { t: 4.4, do: "demyelinate", target: "deepPeronealNerve" },
          { t: 4.6, do: "label", target: "deepPeronealNerve", at: "fibularNeck", text: "Signals slow or fail" },
          { t: 5.8, do: "camera", zoom: 1, dur: 1 },
          { t: 6.4, do: "atrophy", target: "tibialisAnterior", amount: 0.7, dur: 1.4 },
          { t: 6.6, do: "label", target: "tibialisAnterior", text: "Tibialis anterior wastes" }
        ],
        captions: [
          { t: 0, text: "Long nerves run down the leg to the feet." },
          { t: 2.2, text: "One branch supplies the muscles that lift the foot." },
          { t: 4.4, text: "In CMT the myelin or the axon is faulty." },
          { t: 6.4, text: "Muscles without good nerve supply waste." }
        ]
      },
      {
        type: "micro", label: "Nerve fibre", duration: 9, tissue: "nerve", variant: "inherited",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.5, stage: "demyelination" }, { t: 5.5, stage: "axonal-injury" }
        ],
        captions: [
          { t: 0, text: "In a healthy nerve, myelin wraps the axon and speeds signals." },
          { t: 2.5, text: "In demyelinating types, myelin is poorly formed or lost." },
          { t: 5.5, text: "Over years, long axons are lost from the far end, causing weakness and numbness." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N11" }
};
