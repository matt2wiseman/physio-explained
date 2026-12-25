export default {
  id: "cerebral-palsy",
  name: "Cerebral palsy",
  shortName: "Cerebral palsy",
  aka: ["CP", "spastic diplegia", "spastic hemiplegia", "quadriplegic cerebral palsy", "dyskinetic cerebral palsy", "ataxic cerebral palsy"],
  region: "brain",
  tissues: ["brain", "muscle"],
  onset: "gradual",
  mechanismType: ["vascular", "infective", "genetic"],
  populations: ["infants and children", "adolescents", "adults who grew up with cerebral palsy", "people born preterm"],
  sports: ["swimming", "cycling", "boccia", "athletics", "football"],
  urgency: "routine",
  summary: "A lifelong disorder of movement and posture from a non-progressive disturbance of the developing brain. Goal-directed practice, fitness and strength training, and hip surveillance are central.",
  keyFacts: [
    { label: "Birth prevalence", value: "About 1.6 per 1000 live births in high-income countries; higher in low- and middle-income regions [r1]" },
    { label: "Function", value: "In high-income countries about 2 in 3 will walk, 3 in 4 will talk and 1 in 2 have normal intelligence [r2]" },
    { label: "Key test", value: "GMFCS levels I to V describe everyday gross motor function [r3]" },
    { label: "Imaging", value: "Brain MRI supports early diagnosis; hip X-ray surveillance follows guidelines [r2,r4]" },
    { label: "Physiotherapy", value: "Child-chosen goals practised as whole tasks in real settings [r5]" }
  ],
  overview: "Cerebral palsy (CP) is a group of permanent disorders of movement and posture that limit activity, caused by a non-progressive disturbance of the developing fetal or infant brain. Problems of sensation, perception, cognition, communication and behaviour, epilepsy and secondary musculoskeletal problems often accompany it [r6].\n\nThe brain injury does not progress, but the effects on muscles, joints and function change with growth and ageing [r6]. Diagnosis can now often be made before 6 months corrected age, which allows earlier intervention [r2].\n\nCurrent guidance favours practising the person's own goals in real-life settings, with family support and a team approach [r5]. Neurodevelopmental (Bobath) therapy is not recommended [r7].",

  epidemiology: {
    text: "CP is the most common physical disability of childhood [r8]. Birth prevalence in high-income countries has declined to about 1.6 per 1000 live births, and pre- or perinatal CP has been measured as high as 3.4 per 1000 in low- and middle-income regions [r1]. Prevention strategies with evidence include antenatal corticosteroids, magnesium sulphate, caffeine and therapeutic hypothermia [r8].",
    riskFactors: {
      intrinsic: ["Preterm birth and low birth weight", "Genetic and brain malformation causes", "Multiple pregnancy"],
      extrinsic: ["Perinatal hypoxic-ischaemic injury or neonatal stroke", "Intrauterine or neonatal infection", "Severe neonatal jaundice", "Brain injury in infancy (postneonatal CP) [r1]"]
    }
  },

  mechanism: {
    summary: "Injury or altered development of the immature brain disturbs motor control. Signs emerge over the first two years as the nervous system develops [r2]; later muscle and bone changes arise from how the person moves and grows.",
    sequence: [
      "A disturbance affects the developing brain before, around or soon after birth [r6]",
      "Motor pathways, basal ganglia or cerebellum develop differently",
      "Early signs such as atypical general movements, delayed motor milestones or early hand preference appear",
      "Spasticity, weakness, dystonia or ataxia become clearer with development",
      "Growing muscles lag behind bone, and contracture, hip displacement or scoliosis can develop [r4]",
      "In adulthood, pain, fatigue and loss of mobility can occur [r9]"
    ],
    variants: [
      { name: "Spastic unilateral (hemiplegia)", description: "One side of the body, often the arm more than the leg." },
      { name: "Spastic bilateral (diplegia or quadriplegia)", description: "Both legs mainly, or all four limbs and trunk." },
      { name: "Dyskinetic", description: "Dystonia or choreoathetosis with fluctuating tone." },
      { name: "Ataxic", description: "Poor coordination and balance." },
      { name: "Mixed", description: "More than one movement type in the same person." }
    ]
  },

  anatomy: {
    text: "Voluntary movement depends on the motor cortex and the corticospinal tract, which runs past the lateral ventricles through the white matter and internal capsule. The basal ganglia and thalamus help select and scale movement, and the cerebellum coordinates it. The periventricular white matter is vulnerable in the preterm brain.",
    structures: [
      { name: "Periventricular white matter", role: "Carries motor fibres, especially to the legs" },
      { name: "Motor cortex and corticospinal tract", role: "Selective voluntary control" },
      { name: "Basal ganglia and thalamus", role: "Select, scale and relay movement signals" },
      { name: "Cerebellum", role: "Coordination and balance" },
      { name: "Hip joint", role: "Depends on muscle balance and weight bearing to develop a deep socket" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The original brain disturbance is static. Its type and timing vary: white matter injury, grey matter injury, focal stroke, malformation or no visible lesion. Reduced and poorly selective descending drive produces weakness, spasticity and co-contraction.\n\nOver time muscles become smaller, weaker and less extensible, and altered forces on growing bone contribute to torsion, hip displacement and spinal deformity. Children with CP are significantly weaker than typically developing children [r10].",
    structures: [
      { name: "Brain white and grey matter", effect: "Non-progressive injury or maldevelopment [r6]" },
      { name: "Hips", effect: "Progressive displacement; risk rises with higher GMFCS level [r4]" },
      { name: "Spine", effect: "Scoliosis and pelvic obliquity, linked to progression of hip displacement [r4]" },
      { name: "Bone", effect: "Low bone density and fragility fracture in less mobile people" }
    ],
    muscles: [
      { name: "Calf, hamstrings, hip flexors and adductors", effect: "Spasticity and reduced length, contributing to equinus, crouch or scissoring" },
      { name: "Antigravity muscles and trunk", effect: "Weakness, a primary impairment [r10]" },
      { name: "Upper limb flexors and pronators", effect: "Poorly selective control and reduced hand function" }
    ],
    cellular: [
      { phase: "Early insult", timing: "Fetal to infant period", description: "Energy failure, inflammation or developmental error injures vulnerable brain cells" },
      { phase: "Developmental reorganisation", timing: "First years", description: "The young brain reorganises; early task practice aims to use this plasticity [r2]" },
      { phase: "Secondary musculoskeletal change", timing: "Childhood growth onwards", description: "Muscle, tendon and bone adapt to altered activity and loading [r6]" }
    ],
    systems: [
      { system: "Nervous", effect: "Epilepsy, sensory, visual, hearing and cognitive differences can accompany CP [r6]" },
      { system: "Musculoskeletal", effect: "Difficulties can progress with age [r6]" },
      { system: "Cardiometabolic", effect: "Low fitness and activity raise the risk of metabolic and cardiovascular disease [r10]" },
      { system: "Respiratory and nutrition", effect: "Dysphagia, reflux, aspiration and weak cough in more severe CP" },
      { system: "Psychological and social", effect: "Pain, fatigue, participation barriers and mental health need active attention" }
    ]
  },

  grading: {
    system: "Gross Motor Function Classification System (GMFCS), five levels [r3]. Descriptions are summarised and age-specific wording applies.",
    grades: [
      { grade: "I", description: "Walks without limitation; difficulty with higher-level skills such as speed and balance." },
      { grade: "II", description: "Walks with limitations; may need a rail on stairs or help over distance and uneven ground." },
      { grade: "III", description: "Walks with a hand-held mobility device; uses wheeled mobility over longer distances." },
      { grade: "IV", description: "Self-mobility limited; usually uses powered mobility or is pushed." },
      { grade: "V", description: "Transported in a manual wheelchair; limited head and trunk control." }
    ]
  },

  timeframes: {
    summary: "CP is lifelong, so these bands are life phases for planning, not healing. Gross motor curves differ by GMFCS level, with wide variation within each level [r11].",
    healing: [
      { phase: "Infancy: detect and start early intervention", startDay: 0, endDay: 730, description: "Signs emerge and evolve before age 2 years [r2]." },
      { phase: "Childhood: build skills and participation", startDay: 730, endDay: 4380, description: "Goal practice, fitness, orthoses and surveillance." },
      { phase: "Adolescence: growth and transition", startDay: 4380, endDay: 6570, description: "Growth can tighten muscles; plan transfer to adult services." },
      { phase: "Adulthood: maintain function", startDay: 6570, endDay: 25550, description: "Manage pain, fatigue, fitness and mobility change [r9]." }
    ],
    milestones: [
      { label: "Diagnosis or high-risk label possible", day: 180, note: "Often possible before 6 months corrected age [r2]" },
      { label: "GMFCS becomes more reliable", day: 730, note: "Agreement was higher from age 2 than under 2 [r3]" },
      { label: "Start transition planning", day: 5110, note: "Clinical convention" }
    ],
    returnToSport: "Participation is a goal at every GMFCS level. After surgery or injury, return is criteria-based and set with the treating team."
  },

  clinicalPresentation: {
    symptoms: ["Delayed motor milestones or early hand preference", "Stiffness or floppiness, clumsiness, falls or tiredness with walking", "Pain, commonly hip, back, knee or foot", "Feeding, swallowing, speech or sleep difficulty"],
    signs: ["Spasticity, dystonia or ataxia", "Weakness and reduced selective motor control", "Gait patterns such as equinus, crouch, scissoring or circumduction", "Reduced range, leg-length or pelvic asymmetry, scoliosis"]
  },

  assessment: {
    subjective: [
      "Goals chosen by the child or adult and family, and what gets in the way [r5]",
      "Birth and development history, diagnosis, GMFCS level and recent change in function",
      "Pain (including in people who cannot report it verbally), sleep, fatigue",
      "Seizures and rescue plan, swallowing, chest infections, fractures",
      "Previous surgery, botulinum toxin, baclofen (including pump), orthoses and equipment"
    ],
    observation: ["Posture in lying, sitting and standing; transfers and gait, with and without orthoses", "Skin under orthoses and seating; signs of pain or distress", "Hand use in real tasks"],
    palpation: ["Muscle bulk and tenderness, hip and spine discomfort, pressure areas, baclofen pump site if present"],
    rangeOfMotion: ["Hip abduction and extension, popliteal angle, ankle dorsiflexion with knee extended and flexed (goniometry, same method each time)", "Upper limb supination, wrist and finger extension"],
    strength: ["Functional strength: sit-to-stand, step-up, heel raise repetitions", "Hand-held dynamometry where the person can isolate the movement"],
    neuro: ["Tone (modified Ashworth or Tardieu), dystonia, selective motor control, sensation, coordination and balance"],
    functional: ["GMFM in children", "Timed walking and endurance tests, mobility over 5, 50 and 500 m (Functional Mobility Scale)", "Seating, transfers and self-care"],
    specialTests: [
      { name: "GMFCS classification", purpose: "Describe usual gross motor function and guide surveillance", procedure: "Choose the level that matches usual performance at home, school and in the community, using the age band.", positive: "Level I to V. Interrater kappa was 0.55 under 2 years and 0.75 from 2 to 12 years.", refs: ["r3"] },
      { name: "Early detection battery", purpose: "Identify infants at high risk", procedure: "Before 5 months corrected age: term-age MRI, Prechtl General Movements Assessment and Hammersmith Infant Neurological Examination, with history.", positive: "Congruent abnormal findings. Sensitivities of 86–89% (MRI), 98% (General Movements) and 90% (Hammersmith) were reported.", refs: ["r2"] },
      { name: "Hip surveillance radiograph", purpose: "Detect displacement before symptoms", procedure: "Standardised anteroposterior pelvis X-ray at guideline intervals set by GMFCS level and other risk factors; migration percentage is measured.", positive: "A migration percentage of 30% or more, a rising percentage or hip pain usually prompts referral to paediatric orthopaedics; confirm thresholds and intervals in the current Australian guideline.", refs: ["r4", "r12"] }
    ],
    clinicalRules: [{ name: "Australian Hip Surveillance Guidelines", description: "Every child with CP, including those who walk, should be in a hip surveillance programme from diagnosis. GMFCS is the best indicator of displacement risk; surveillance continues into adulthood for adolescents with identified risk factors [r4]." }],
    outcomeMeasures: [
      { name: "Gross Motor Function Measure (GMFM)", use: "Change in gross motor skills [r11]" },
      { name: "Canadian Occupational Performance Measure or Goal Attainment Scaling", use: "Progress on chosen goals" },
      { name: "Six-minute walk test and shuttle tests", use: "Endurance in ambulant people" },
      { name: "Manual Ability Classification System (MACS)", use: "Describe hand use in daily tasks" }
    ],
    imaging: [
      { modality: "Brain MRI", indication: "Diagnosis and cause", findings: "White or grey matter injury, stroke or malformation [r2]" },
      { modality: "Pelvis X-ray", indication: "Hip surveillance", findings: "Migration percentage and acetabular shape [r4]" },
      { modality: "Spine X-ray", indication: "Clinical scoliosis", findings: "Curve size and progression" }
    ]
  },

  differentials: [
    { name: "Progressive genetic or metabolic disorder", distinguishing: "Loss of skills, family history or fluctuating course: refer to paediatric neurology" },
    { name: "Duchenne muscular dystrophy", id: "duchenne-muscular-dystrophy", distinguishing: "Proximal weakness, Gowers sign, raised creatine kinase" },
    { name: "Spinal cord lesion including spina bifida", id: "spina-bifida", distinguishing: "Sensory level, bladder and bowel change" },
    { name: "Spinal muscular atrophy", id: "spinal-muscular-atrophy", distinguishing: "Low tone with absent reflexes" },
    { name: "Traumatic brain injury later in childhood", id: "traumatic-brain-injury", distinguishing: "Clear event after early brain development" }
  ],
  redFlags: [
    "Loss of previously acquired skills or new neurological signs: urgent medical review",
    "Seizure lasting 5 minutes or more, repeated seizures or breathing difficulty: call an ambulance (clinical convention; follow the person's seizure plan)",
    "Baclofen pump withdrawal (rapidly rising tone or spasms, itch, fever, agitation, confusion, hallucinations or seizures) can be fatal: call an ambulance and contact the pump team (clinical convention)",
    "Baclofen overdose, especially after a pump refill or dose change (unusual drowsiness, floppiness, slow or shallow breathing, hard to wake): call an ambulance; support breathing (clinical convention)",
    "Shunt in place with headache, vomiting, unusual drowsiness or behaviour change: possible shunt blockage, emergency review (clinical convention)",
    "Fever, breathlessness or wet breathing after meals: possible aspiration pneumonia, urgent review",
    "New hip pain, swelling or refusal to weight bear: exclude fracture or hip displacement",
    "New neck pain, hand weakness or bladder change in an adult, especially with dyskinetic CP: exclude cervical myelopathy",
    "Swallowing, breathing or generalised weakness after botulinum toxin: emergency review (clinical convention)"
  ],

  management: {
    principles: "Set goals chosen by the child or adult, practise the whole task in the real setting, support the family and work as a team, taking account of age, ability and preferences [r5]. Treat impairments when they limit a goal or threaten health. Keep hip, pain, fitness and participation surveillance going across the lifespan.",
    medical: [
      { name: "Botulinum toxin A", description: "Targets focal spasticity; often paired with occupational therapy or casting. Effect is temporary.", evidence: "moderate", recommendation: "consider", refs: ["r8"] },
      { name: "Intrathecal or oral anti-spasticity medicine", description: "Intrathecal baclofen or diazepam; watch for drowsiness, low trunk tone and falls. Do not let oral baclofen stop suddenly. With a pump, know the refill date, the pump team contact and the signs of withdrawal and overdose [r14].", evidence: "moderate", recommendation: "consider", refs: ["r8", "r14"] },
      { name: "Selective dorsal rhizotomy and orthopaedic surgery", description: "For selected children; need intensive rehabilitation afterwards with surgeon-set precautions.", evidence: "moderate", recommendation: "consider", refs: ["r8"] },
      { name: "Hip surveillance and scoliosis care", description: "Radiographic surveillance and timely orthopaedic treatment.", evidence: "moderate", recommendation: "recommended", refs: ["r8", "r4", "r12"] },
      { name: "Epilepsy, bone health, nutrition and swallowing care", description: "Anti-seizure medicines, bisphosphonates in selected cases, dietetics and speech pathology.", evidence: "moderate", recommendation: "recommended", refs: ["r8"] }
    ],
    physio: [
      { name: "Goal-directed, task-specific training", description: "Child-chosen goals, whole-task practice in real settings with family coaching.", evidence: "moderate", recommendation: "recommended", refs: ["r5", "r8"] },
      { name: "Walking practice", description: "Overground walking, supplemented with treadmill training.", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Constraint-induced movement and bimanual therapy", description: "For hand-use goals, usually with occupational therapy.", evidence: "moderate", recommendation: "recommended", refs: ["r5", "r8"] },
      { name: "Strength and aerobic fitness training", description: "Progressive programme at the doses below. Strength training is not contraindicated by spasticity.", evidence: "moderate", recommendation: "recommended", refs: ["r10", "r8"] },
      { name: "Casting and orthoses", description: "Casting to gain range, often with botulinum toxin; orthoses chosen for a functional aim and checked for skin and fit.", evidence: "moderate", recommendation: "consider", refs: ["r8"] },
      { name: "Passive stretching alone for contracture", description: "A Cochrane review of mixed neurological conditions found no clinically important effect on joint mobility; not CP-specific.", evidence: "moderate", recommendation: "not-recommended", refs: ["r13"] },
      { name: "Neurodevelopmental (Bobath) therapy", description: "No better than control and less effective than activity-based approaches, at any dose.", evidence: "strong", recommendation: "not-recommended", refs: ["r7"] }
    ],
    education: [
      "The brain injury does not get worse, but your body changes with growth and age, so reviews matter [r6]",
      "Practise the things you want to do, where you want to do them [r5]",
      "Being active and breaking up sitting protects long-term health [r10]",
      "New pain or loss of ability is not just part of CP: get it checked"
    ]
  },

  rehab: {
    overview: "Organised around goals and life stage rather than a single recovery path. Exercise doses follow CP-specific recommendations built from trials, expert opinion and experience, mostly in ambulant children and adolescents; adapt for GMFCS IV and V [r10].",
    stages: [
      {
        name: "Goals and familiarisation", timeframe: "First 2–4 weeks of a training block",
        goals: ["Agree goals and baseline measures", "Learn exercises safely", "Break up long sitting"],
        precautions: ["Check seizure plan, swallowing and recent surgery", "Guard or harness for fall risk"],
        exercises: [
          { name: "Sit-to-stand", dosage: "1–2 sets of 8–12, twice a week", cues: "Feet back, lean forward, stand tall.", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Bridge", dosage: "1–2 sets of 6–10, twice a week", cues: "Even push through both feet.", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Goal task practice", dosage: "10–20 min of the chosen task, most days", cues: "Whole task, real setting [r5].", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Movement breaks", dosage: "2 min every 30–60 min of sitting [r10]", cues: "Stand, step or push up from the chair.", figure: { pose: "ex-march", view: "lateral" } }
        ],
        progressionCriteria: ["Performs exercises with agreed help and good tolerance", "No sustained pain or fatigue the next day"]
      },
      {
        name: "Strength and fitness block", timeframe: "At least 12–16 weeks",
        goals: ["Improve strength and aerobic fitness", "Carry gains into goals"],
        precautions: ["Allow recovery; watch for pain and overtraining", "Follow surgical loading limits"],
        exercises: [
          { name: "Step-up", dosage: "1–3 sets of 6–15, 2–4 days a week on non-consecutive days [r10]", cues: "Add weight or height gradually.", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Squat or supported squat", dosage: "1–3 sets of 6–15 [r10]", cues: "Knees track over feet.", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Calf raise", dosage: "1–3 sets of 6–15", cues: "Hold support; full available range.", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Static cycle or arm ergometer", dosage: "At least 20 min, start 1–2 and build to 3 sessions a week, above 60% peak heart rate or 40% heart rate reserve [r10]", cues: "Use talk test or RPE if heart rate is unreliable.", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Load or repetitions have increased", "Goal measure improving or goal revised"]
      },
      {
        name: "Participation", timeframe: "Ongoing",
        goals: ["Take part in chosen sport and community activity", "Meet activity targets where realistic"],
        precautions: ["Check equipment, orthoses and pool or water supervision with epilepsy"],
        exercises: [
          { name: "Sport or recreation of choice", dosage: "Towards 60 min moderate-to-vigorous activity on 5 or more days a week for those able [r10]", cues: "Enjoyment first.", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Treadmill or overground walking", dosage: "15–30 min, 2–3 times a week", cues: "Harness or rails as needed.", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Balance practice", dosage: "3 × 30 s, most days", cues: "Task-based reaching is often more engaging.", figure: { pose: "ex-reach-forward", view: "lateral" } }
        ],
        progressionCriteria: ["Attends chosen activity regularly", "Person and family can manage the plan"]
      },
      {
        name: "Lifespan maintenance", timeframe: "Adolescence and adulthood",
        goals: ["Preserve mobility and independence", "Manage pain and fatigue"],
        precautions: ["Investigate any decline before adding load"],
        exercises: [
          { name: "Resistance circuit", dosage: "2 times a week, 1–3 sets of 6–15", cues: "Machines or free weights.", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Aerobic activity", dosage: "20–30 min, 2–3 times a week", cues: "Cycle, swim or wheel.", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } },
          { name: "Supported standing (GMFCS IV–V)", dosage: "As prescribed by the team, commonly daily", cues: "Check skin, comfort and hip status.", figure: { pose: "tilt-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Annual review of goals and function (clinical convention)", "Plan updated after any change"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cleared by the surgeon after surgery, with loading limits met", "Pain-free or usual pain levels during and after activity", "Seizures controlled or a supervision plan in place", "Equipment and orthoses fit and are safe"],
    tests: ["Chosen goal task", "Timed walk, wheel or shuttle test", "Sit-to-stand repetitions"]
  },

  prognosis: "Five distinct gross motor curves by GMFCS level give families a realistic picture, though children within a level vary widely [r11]. Many ambulant adults lose mobility earlier than peers: a review suggests 25% or more experience gait decline, with higher risk for those with poorer initial gait, bilateral involvement, older age and more pain or fatigue [r9].",
  prevention: ["Antenatal corticosteroids, magnesium sulphate, caffeine and neonatal hypothermia in the relevant perinatal groups [r8]", "Hip surveillance to prevent dislocation [r12]", "Lifelong activity and pressure care"],
  clinicalPearls: [
    "Start with the person's goal, then work out which impairments actually matter to it [r5]",
    "A hip can be displacing without pain: keep surveillance up to date [r4]",
    "Behaviour change, poor sleep or refusing to sit may be how pain shows in someone without speech",
    "Weakness often limits function more than spasticity: strengthen [r10]",
    "Adults with CP are often lost to follow-up; ask about decline [r9]"
  ],
  related: ["epilepsy", "spina-bifida", "traumatic-brain-injury", "cervical-dystonia"],

  safety: {
    beforeTreatment: [
      "Seizure history, usual type, rescue medicine and written seizure plan",
      "Swallowing and aspiration risk, positioning after feeds, chest status",
      "Recent surgery, fracture, botulinum toxin, casting or baclofen pump changes, with any weight-bearing or range limits",
      "Hip surveillance status and new pain; bone fragility in non-ambulant people",
      "Skin under orthoses, casts and seating; shunt or feeding tube care",
      "Communication method, consent and how this person shows pain"
    ],
    stopCriteria: [
      "Seizure: make safe, do not restrain, put nothing in the mouth, time it, follow the seizure plan; in a wheelchair leave the harness on and support the head (first aid convention)",
      "Call an ambulance for a first seizure, 5 minutes or more, repeated seizures, a seizure unlike usual, injury, breathing difficulty, a seizure in water or in pregnancy, or slow recovery (first aid convention; follow local policy)",
      "New or unexplained pain, swelling, deformity or refusal to bear weight: stop and seek medical review",
      "Cyanosis, choking, marked breathlessness or coughing after feeds: stop, position safely and call for help",
      "Chest pain, faintness or unusual exhaustion during aerobic exercise (clinical convention)",
      "Sudden large change in tone, fever, confusion or unusual drowsiness in someone with a baclofen pump: call an ambulance (clinical convention)"
    ],
    precautions: [
      "Never force range, particularly in non-ambulant people with fragile bone or displaced hips",
      "Use safe manual handling and hoists; do not lift by the arms",
      "Follow surgeon-specific precautions after orthopaedic surgery or rhizotomy",
      "Baclofen pump: avoid direct pressure from straps or slings over the pump and no diathermy or deep heat over it; follow the manufacturer's instructions (clinical convention)",
      "One-to-one supervision in water for people with epilepsy (clinical convention; follow local policy)"
    ]
  },

  references: [
    { id: "r1", citation: "McIntyre S, Goldsmith S, Webb A, et al. Global prevalence of cerebral palsy: A systematic analysis. Dev Med Child Neurol. 2022;64(12):1494-1506.", pmid: "35952356", doi: "10.1111/dmcn.15346", type: "systematic-review", year: 2022 },
    { id: "r2", citation: "Novak I, Morgan C, Adde L, et al. Early, Accurate Diagnosis and Early Intervention in Cerebral Palsy: Advances in Diagnosis and Treatment. JAMA Pediatr. 2017;171(9):897-907.", pmid: "28715518", doi: "10.1001/jamapediatrics.2017.1689", type: "systematic-review", year: 2017 },
    { id: "r3", citation: "Palisano R, Rosenbaum P, Walter S, et al. Development and reliability of a system to classify gross motor function in children with cerebral palsy. Dev Med Child Neurol. 1997;39(4):214-23.", pmid: "9183258", doi: "10.1111/j.1469-8749.1997.tb07414.x", type: "cohort", year: 1997 },
    { id: "r4", citation: "Wynter M, Gibson N, Willoughby KL, et al. Australian hip surveillance guidelines for children with cerebral palsy: 5-year review. Dev Med Child Neurol. 2015;57(9):808-20.", pmid: "25846730", doi: "10.1111/dmcn.12754", type: "clinical-practice-guideline", year: 2015 },
    { id: "r5", citation: "Jackman M, Sakzewski L, Morgan C, et al. Interventions to improve physical function for children and young people with cerebral palsy: international clinical practice guideline. Dev Med Child Neurol. 2022;64(5):536-549.", pmid: "34549424", doi: "10.1111/dmcn.15055", type: "clinical-practice-guideline", year: 2022 },
    { id: "r6", citation: "Rosenbaum P, Paneth N, Leviton A, et al. A report: the definition and classification of cerebral palsy April 2006. Dev Med Child Neurol Suppl. 2007;109:8-14.", pmid: "17370477", type: "consensus-statement", year: 2007 },
    { id: "r7", citation: "Te Velde A, Morgan C, Finch-Edmondson M, et al. Neurodevelopmental Therapy for Cerebral Palsy: A Meta-analysis. Pediatrics. 2022;149(6):e2021055061.", pmid: "35607928", doi: "10.1542/peds.2021-055061", type: "meta-analysis", year: 2022 },
    { id: "r8", citation: "Novak I, Morgan C, Fahey M, et al. State of the Evidence Traffic Lights 2019: Systematic Review of Interventions for Preventing and Treating Children with Cerebral Palsy. Curr Neurol Neurosci Rep. 2020;20(2):3.", pmid: "32086598", doi: "10.1007/s11910-020-1022-z", type: "systematic-review", year: 2020 },
    { id: "r9", citation: "Morgan P, McGinley J. Gait function and decline in adults with cerebral palsy: a systematic review. Disabil Rehabil. 2014;36(1):1-9.", pmid: "23594053", doi: "10.3109/09638288.2013.775359", type: "systematic-review", year: 2014 },
    { id: "r10", citation: "Verschuren O, Peterson MD, Balemans AC, et al. Exercise and physical activity recommendations for people with cerebral palsy. Dev Med Child Neurol. 2016;58(8):798-808.", pmid: "26853808", doi: "10.1111/dmcn.13053", type: "narrative-review", year: 2016 },
    { id: "r11", citation: "Rosenbaum PL, Walter SD, Hanna SE, et al. Prognosis for gross motor function in cerebral palsy: creation of motor development curves. JAMA. 2002;288(11):1357-63.", pmid: "12234229", doi: "10.1001/jama.288.11.1357", type: "cohort", year: 2002 },
    { id: "r12", citation: "Gibson N, Wynter M, Thomason P, et al. Australian hip surveillance guidelines at 10 years: New evidence and implementation. J Pediatr Rehabil Med. 2022;15(1):31-37.", pmid: "35311729", doi: "10.3233/PRM-220017", type: "narrative-review", year: 2022 },
    { id: "r13", citation: "Harvey LA, Katalinic OM, Herbert RD, et al. Stretch for the treatment and prevention of contracture: an abridged republication of a Cochrane Systematic Review. J Physiother. 2017;63(2):67-75.", pmid: "28433236", doi: "10.1016/j.jphys.2017.02.014", type: "systematic-review", year: 2017 },
    { id: "r14", citation: "Winter G, Beni-Adani L, Ben-Pazi H. Intrathecal Baclofen Therapy-Practical Approach: Clinical Benefits and Complication Management. J Child Neurol. 2018;33(11):734-741.", pmid: "30009656", doi: "10.1177/0883073818785074", type: "narrative-review", year: 2018 }
  ],

  animation: {
    title: "Cerebral palsy: an early brain injury, a lifelong movement pattern",
    phases: [
      {
        type: "moi", label: "Walking pattern", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "child" }],
        keyframes: [
          { t: 0, actor: "athlete", pose: "crouch-gait", root: { x: -80 } },
          { t: 2, actor: "athlete", pose: "crouch-gait", joints: { hipR: 45, kneeR: 45, hipL: 15 }, root: { x: -30 } },
          { t: 4, actor: "athlete", pose: "crouch-gait", joints: { hipL: 45, kneeL: 45, hipR: 15 }, root: { x: 20 } },
          { t: 6, actor: "athlete", pose: "crouch-gait", root: { x: 60 } }
        ],
        highlights: [{ t: [1.5, 6], at: "kneeR" }],
        captions: [
          { t: 0, text: "One common pattern: a child walks with hips and knees bent, up on the forefeet." },
          { t: 2.5, text: "It reflects weakness, spasticity and growth on top of an early brain difference." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Looking at the developing brain, from the front." }] },
      {
        type: "closeup", label: "Inside the brain", duration: 10, scene: "brain-deep",
        actions: [
          { t: 0, do: "highlight", target: "internalCapsule" },
          { t: 0.3, do: "camera", at: "ventricleCentre", zoom: 1.8, dur: 1.2 },
          { t: 0.4, do: "label", target: "internalCapsule", at: "leftInternalCapsule", text: "Motor pathway" },
          { t: 2.2, do: "infarct", target: "whiteMatter", at: "periventricularLeft", amount: 1, radius: 1 },
          { t: 2.2, do: "infarct", target: "whiteMatter", at: "periventricularRight", amount: 1, radius: 1 },
          { t: 2.6, do: "label", target: "whiteMatter", at: "periventricularRight", text: "Early white matter injury" },
          { t: 6, do: "pulse", target: "lateralVentricles" },
          { t: 6.2, do: "label", target: "lateralVentricles", at: "ventricleCentre", text: "Ventricles" }
        ],
        captions: [
          { t: 0, text: "Motor fibres pass close to the fluid-filled ventricles." },
          { t: 2.2, text: "In one typical pattern, white matter beside both ventricles is injured early in life." },
          { t: 6, text: "The injury does not spread, but muscles and bones keep changing as the child grows." }
        ]
      },
      {
        type: "micro", label: "Cells", duration: 9, tissue: "brain-ischaemia",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.8, stage: "energy-failure" }, { t: 3.6, stage: "excitotoxicity" }, { t: 5.4, stage: "inflammation" }, { t: 7.2, stage: "plasticity" }],
        captions: [
          { t: 0, text: "Developing brain cells are building connections quickly." },
          { t: 1.8, text: "In some children, low oxygen or blood supply starves cells of energy." },
          { t: 3.6, text: "Stressed cells release chemicals that injure their neighbours." },
          { t: 5.4, text: "Inflammation adds to the damage; infection is another route." },
          { t: 7.2, text: "The young brain can reorganise, and practising real tasks makes use of this." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N5" }
};
