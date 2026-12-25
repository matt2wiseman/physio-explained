export default {
  id: "multiple-sclerosis",
  name: "Multiple sclerosis",
  shortName: "Multiple sclerosis",
  aka: ["MS", "disseminated sclerosis", "relapsing-remitting MS", "primary progressive MS", "secondary progressive MS"],
  region: "brain",
  tissues: ["brain", "spinal-cord", "nerve", "immune"],
  onset: "acute-or-gradual",
  mechanismType: ["autoimmune", "neurodegenerative"],
  populations: ["young adults", "women more than men", "people with long-standing MS in later life"],
  sports: [],
  urgency: "urgent",
  summary: "An immune-mediated disease of the brain, optic nerves and spinal cord that causes relapses, progression or both. Exercise is safe for most people and improves fitness, strength and function.",
  keyFacts: [
    { label: "Incidence", value: "About 2.8 million people worldwide (35.9 per 100,000); females twice as likely as males [r1]" },
    { label: "Peak age", value: "Mean age at diagnosis 32 years [r1]" },
    { label: "Key test", value: "Clinical assessment plus MRI, with CSF and other markers, under the 2024 McDonald criteria [r2]" },
    { label: "Imaging", value: "MRI of brain, spinal cord and, where relevant, optic nerve [r2]" },
    { label: "Exercise target", value: "Work towards at least 150 minutes a week of exercise and/or lifestyle activity, built up gradually [r3]" }
  ],
  overview: "Multiple sclerosis (MS) is an immune-mediated disease in which inflammation damages myelin and nerve fibres in the central nervous system. It is one of the commonest causes of neurological disability in young adults [r4]. Some people have relapses with recovery between them (relapsing-remitting MS); others accumulate disability steadily, from the start (primary progressive) or after a relapsing phase (secondary progressive).\n\nThe physiotherapist works on walking, balance, strength, fitness, spasticity, fatigue and participation across the whole course. New or clearly worsening neurological symptoms lasting more than about a day, without infection or heat, may be a relapse and need prompt medical review (clinical convention).",

  epidemiology: {
    text: "The third edition of the Atlas of MS estimated that 2.8 million people live with MS worldwide (35.9 per 100,000), with a pooled incidence of 2.1 per 100,000 persons per year across 75 reporting countries, a mean age at diagnosis of 32 years and females twice as likely as males to live with it [r1]. Genetic and environmental factors both contribute; low vitamin D, cigarette smoking and obesity are recognised environmental factors [r5]. In a cohort of more than 10 million US military personnel, the risk of MS rose 32-fold after Epstein-Barr virus infection, although most people infected never develop MS [r6].",
    riskFactors: {
      intrinsic: ["Female sex [r1]", "Genetic susceptibility (family history) [r5]"],
      extrinsic: ["Epstein-Barr virus infection [r6]", "Cigarette smoking (modifiable) [r5]", "Low vitamin D levels [r5]", "Obesity (modifiable) [r5]"]
    }
  },

  mechanism: {
    summary: "Immune cells enter the central nervous system and attack myelin and the cells that make it, leaving plaques that slow or block conduction. A relapse is the clinical result of a new area of inflammation. Progression reflects ongoing damage and loss of nerve fibres.",
    sequence: [
      "Immune cells are activated in a genetically susceptible person, influenced by environmental exposures [r4].",
      "Immune cells cross the blood-brain barrier into the brain, optic nerves or spinal cord.",
      "Inflammation strips myelin, often around the ventricles, in the brainstem, cerebellum, optic nerves and cord.",
      "Conduction slows or fails, producing weakness, numbness, visual loss or unsteadiness.",
      "Inflammation settles; some myelin is repaired and function often improves over weeks to months.",
      "Repeated or smouldering injury damages axons, and recovery becomes incomplete."
    ],
    variants: [
      { name: "Clinically isolated syndrome", description: "A first episode typical of MS, such as optic neuritis, a brainstem syndrome or partial myelitis. Some people already meet the 2024 criteria for MS [r2]." },
      { name: "Relapsing-remitting MS", description: "Discrete relapses with full or partial recovery and stability in between." },
      { name: "Secondary progressive MS", description: "Gradual worsening after a relapsing course, with or without further relapses." },
      { name: "Primary progressive MS", description: "Gradual worsening from onset, often as a slowly progressive walking problem." },
      { name: "Radiologically isolated syndrome", description: "MRI changes typical of MS without symptoms; in certain cases the 2024 criteria now allow a diagnosis [r2]." }
    ]
  },

  anatomy: {
    text: "Myelin is a fatty sheath made by oligodendrocytes in the central nervous system. It lets impulses jump between gaps in the sheath, so signals travel quickly and without much energy cost. White matter tracts carry these signals: the corticospinal tract for movement, the dorsal columns for position and vibration sense, cerebellar pathways for coordination, and the optic nerves for vision. Grey matter is also affected.",
    structures: [
      { name: "Periventricular white matter", role: "Long connections between brain areas; a typical plaque site" },
      { name: "Corticospinal tract", role: "Carries voluntary movement commands to the spinal cord" },
      { name: "Cerebellum and its connections", role: "Times and scales movement, and controls balance" },
      { name: "Brainstem", role: "Eye movements, swallowing, speech and balance pathways" },
      { name: "Spinal cord", role: "Motor, sensory, bladder and bowel pathways" },
      { name: "Optic nerves", role: "Vision; the fifth location used for diagnosis in the 2024 criteria [r2]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Inflammation in MS produces focal areas of demyelination (plaques) with loss of oligodendrocytes. Bare axons conduct slowly or not at all, and conduction near its limit can fail when body temperature rises. Some axons remyelinate, usually with thinner myelin, and the nervous system reorganises around damaged pathways.\n\nAxon and neurone loss also occur, including in normal-appearing tissue and grey matter, and are thought to underlie permanent disability. Developing treatments that protect neurones and restore myelin remains a major challenge [r5].",
    structures: [
      { name: "Myelin and oligodendrocytes", effect: "Stripped and lost in plaques; partial repair is possible" },
      { name: "Axons", effect: "Transected or degenerate, leading to lasting loss of function" },
      { name: "Cortex and deep grey matter", effect: "Atrophy that contributes to cognitive change and fatigue" },
      { name: "Spinal cord", effect: "Plaques cause weakness, sensory level, spasticity and bladder symptoms" }
    ],
    muscles: [
      { name: "Ankle dorsiflexors, hip flexors and knee flexors", effect: "Commonly weak in an upper motor neurone pattern, causing foot drop and a short swing phase" },
      { name: "Antigravity muscles (e.g. quadriceps, plantarflexors, adductors)", effect: "Spasticity and spasms that can limit range, and in some people help weight-bearing" },
      { name: "Whole-body musculature", effect: "Deconditioning from inactivity adds to disease-related weakness and is trainable [r7]" },
      { name: "Trunk and respiratory muscles", effect: "Weakness in advanced disease reduces sitting balance and cough" }
    ],
    cellular: [
      { phase: "Immune entry", timing: "Before and during a relapse", description: "T cells, B cells and macrophages cross a leaky blood-brain barrier." },
      { phase: "Demyelination and conduction block", timing: "Days", description: "Myelin is removed and impulses slow or fail; oedema adds to the deficit." },
      { phase: "Resolution and remyelination", timing: "Weeks to months", description: "Inflammation and oedema subside and some myelin is rebuilt." },
      { phase: "Chronic damage", timing: "Years", description: "Smouldering inflammation and axon loss drive gradual progression." }
    ],
    systems: [
      { system: "Nervous", effect: "Weakness, spasticity, ataxia, sensory loss, pain, visual loss, vertigo and cognitive slowing" },
      { system: "Thermoregulation", effect: "Heat can temporarily worsen symptoms (Uhthoff phenomenon), reported by 26 of 54 people with MS in a Japanese survey [r8]" },
      { system: "Bladder and bowel", effect: "Urgency, retention and constipation, which affect exercise attendance and infection risk" },
      { system: "Cardiorespiratory", effect: "Low aerobic fitness, which exercise can improve [r7]" },
      { system: "Musculoskeletal", effect: "Falls, contracture, pressure injury and reduced bone health when mobility falls; repeated steroid courses also affect bone" },
      { system: "Psychological", effect: "Fatigue, low mood and anxiety are common and reduce participation" }
    ]
  },

  grading: {
    system: "Expanded Disability Status Scale (EDSS), 0 (normal) to 10 (death from MS), in half-point steps [r9]",
    grades: [
      { grade: "0–3.5", description: "No to moderate disability, fully walking. Defined mainly by functional system grades (band summary is a clinical convention)." },
      { grade: "4.0–5.5", description: "Walking limitation without an aid; distance limits daily activity (clinical convention)." },
      { grade: "6.0–6.5", description: "Needs one or two walking aids to walk a short distance (clinical convention)." },
      { grade: "7.0–7.5", description: "Essentially a wheelchair user (clinical convention)." },
      { grade: "8.0–9.5", description: "Mainly in bed or chair and increasingly dependent (clinical convention)." }
    ]
  },

  timeframes: {
    summary: "MS is lifelong with a very variable course. The phases below describe one relapse and the rehabilitation around it, not the whole disease.",
    healing: [
      { phase: "Relapse onset and worsening", startDay: 0, endDay: 14, description: "Symptoms evolve over hours to days, then plateau (clinical convention)." },
      { phase: "Early recovery", startDay: 7, endDay: 90, description: "Most improvement usually occurs over weeks to a few months (clinical convention)." },
      { phase: "Later recovery and adaptation", startDay: 60, endDay: 365, description: "Slower gains through remyelination, neuroplasticity and training; some deficit may remain (clinical convention)." }
    ],
    milestones: [
      { label: "Physiotherapy review", day: 7, note: "Safety, equipment and gentle activity (clinical convention)" },
      { label: "Progressive exercise resumed", day: 30, note: "Once neurologically stable (clinical convention)" },
      { label: "Re-measure outcomes", day: 90, note: "Compare with pre-relapse baseline (clinical convention)" }
    ],
    returnToSport: "No fixed time. People can usually exercise and play sport when symptoms allow; after a relapse, rebuild load as function returns."
  },

  clinicalPresentation: {
    symptoms: ["Fatigue, often out of proportion to activity", "Numbness, tingling or band-like sensation", "Blurred or lost vision in one eye, often painful", "Weakness, stiffness or heaviness, commonly in the legs", "Unsteadiness, dizziness or double vision", "Bladder urgency", "Slowed thinking or memory difficulty"],
    signs: ["Upper motor neurone weakness, hyperreflexia and extensor plantar responses", "Ataxia, intention tremor or nystagmus", "Reduced vibration and position sense", "Foot drop or circumduction that may appear only after a few minutes of walking", "Lhermitte sign: electric sensation down the spine on neck flexion"]
  },

  assessment: {
    subjective: [
      "MS type, relapse history, current disease-modifying therapy and recent steroids",
      "Fatigue pattern, heat sensitivity and time of day when function is best",
      "Falls, near-falls, aids used, distance walked and activities given up",
      "Bladder, bowel, pain, spasms, sleep, mood and cognition",
      "Current exercise, goals, work, driving and caring roles"
    ],
    observation: ["Gait at the start and after several minutes, noting fatigable foot drop", "Posture, sitting balance and transfers", "Skin over pressure areas and orthoses in people with limited mobility"],
    palpation: ["Muscle tone and spasm, especially calf, hamstrings, quadriceps and adductors", "Tender shoulders, back and hips from compensatory movement"],
    rangeOfMotion: ["Ankle dorsiflexion with the knee straight and bent", "Hip extension, abduction and knee extension, where contracture develops with prolonged sitting"],
    strength: ["MRC grading of key lower limb groups, both sides", "Repeated efforts (e.g. repeated heel raises or sit-to-stands) to expose fatigability"],
    neuro: ["Reflexes, plantar responses, clonus and Modified Ashworth Scale", "Light touch, vibration and position sense", "Finger-nose, heel-shin, eye movements and vestibular screen if dizzy"],
    functional: ["Timed 25-foot walk", "Six-minute or two-minute walk with symptom and fatigue ratings", "Timed Up and Go, with and without a second task", "Five times sit-to-stand", "Berg Balance Scale"],
    specialTests: [
      {
        name: "Timed 25-foot walk (T25FW)",
        purpose: "Quantify walking speed and track change",
        procedure: "The person walks 25 feet (7.62 m) as quickly and safely as they can with their usual aid; time two trials.",
        positive: "Slower than baseline. An improvement in speed of at least 20% is meaningful to people with MS [r10].",
        refs: ["r10", "r11"]
      },
      {
        name: "Lhermitte sign",
        purpose: "Suggests irritation of the dorsal columns in the cervical cord",
        procedure: "In sitting, ask the person to flex the neck gently. Do not do this if cervical instability or trauma is possible.",
        positive: "A brief electric sensation down the spine or limbs. It is not specific to MS.",
        refs: []
      }
    ],
    clinicalRules: [
      { name: "McDonald criteria (2024)", description: "Used by neurologists to diagnose MS from dissemination of lesions, MRI and CSF findings; the optic nerve now counts as a fifth location [r2]." }
    ],
    outcomeMeasures: [
      { name: "Timed 25-foot walk", use: "Reliable, valid walking measure across a wide range of disability [r11]" },
      { name: "12-item MS Walking Scale", use: "Self-reported walking difficulty" },
      { name: "Modified Fatigue Impact Scale or Fatigue Severity Scale", use: "Track the impact of fatigue" },
      { name: "Symbol Digit Modalities Test", use: "Processing speed, usually with the MS team" }
    ],
    imaging: [
      { modality: "MRI brain and spinal cord (with contrast when indicated)", indication: "Diagnosis, suspected relapse in doubt and treatment monitoring", findings: "Periventricular, cortical or juxtacortical, infratentorial and cord lesions; optic nerve involvement can also count [r2]" },
      { modality: "Lumbar puncture", indication: "To support diagnosis", findings: "CSF-specific oligoclonal bands or raised kappa free light chains [r2]" },
      { modality: "Visual evoked potentials and optical coherence tomography", indication: "Suspected optic nerve involvement", findings: "Delayed conduction or retinal nerve fibre thinning" }
    ]
  },

  differentials: [
    { name: "Stroke", id: "ischaemic-stroke", distinguishing: "Sudden maximal onset, vascular risk factors. Treat sudden deficit as stroke and call an ambulance." },
    { name: "Neuromyelitis optica spectrum or MOG antibody disease", distinguishing: "Severe optic neuritis or long spinal cord lesions, specific antibodies; treatment differs." },
    { name: "Vitamin B12 deficiency", distinguishing: "Symmetrical sensory loss and position sense impairment with low B12." },
    { name: "Degenerative cervical myelopathy", id: "degenerative-cervical-myelopathy", distinguishing: "Neck degeneration with cord compression on MRI; hand clumsiness and gait change." },
    { name: "Functional neurological disorder", id: "functional-neurological-disorder", distinguishing: "Positive signs of inconsistency such as Hoover sign; may coexist with MS." },
    { name: "Cerebellar ataxia from other causes", id: "cerebellar-ataxia", distinguishing: "Progressive cerebellar signs without relapses or typical MS lesions." }
  ],
  redFlags: [
    "New or worsening neurological symptoms lasting more than 24 hours: check for infection, overheating and other causes, and refer to the MS team promptly as a possible relapse (clinical convention).",
    "Sudden weakness, facial droop or speech disturbance: call an ambulance; do not assume it is MS.",
    "Fever, urinary symptoms or feeling unwell, especially on immunosuppressive treatment: same-day medical review because infection can be serious.",
    "Rapidly ascending weakness, new sensory level, or new retention or incontinence: call an ambulance for emergency assessment of the spinal cord.",
    "New swallowing difficulty, coughing on food or breathing difficulty: urgent medical and speech pathology review.",
    "New loss or blurring of vision, with or without eye pain (possible optic neuritis or another cause): same-day medical review; sudden loss of vision: call an ambulance.",
    "Gradually worsening thinking, behaviour, vision, speech or one-sided weakness over weeks in a person on natalizumab or other immunotherapy: urgent neurology review to exclude PML [r18].",
    "Intrathecal baclofen pump with sudden rise in spasticity, itching, fever, agitation or confusion (possible withdrawal), or drowsiness and slow breathing (possible overdose): call an ambulance.",
    "Hot, swollen or painful calf, sudden breathlessness or chest pain, especially with reduced mobility or recent high-dose steroids: emergency assessment for thrombosis.",
    "New hip or groin pain on weight-bearing after steroid courses: medical review and imaging for avascular necrosis or fracture.",
    "Thoughts of self-harm or severe low mood: act the same day using local mental health crisis pathways."
  ],

  management: {
    principles: "Care is multidisciplinary and lifelong: disease-modifying therapy to reduce inflammatory activity, prompt relapse management, symptom treatment, wellness and comorbidity management [r4,r5]. Physiotherapy sets goals with the person, trains what is trainable, plans around fatigue and heat, and reviews regularly rather than waiting for a crisis. Structured multidisciplinary rehabilitation and exercise can improve function and quality of life, though certainty varies between interventions [r12].",
    medical: [
      { name: "Disease-modifying therapy", description: "Injectable, oral or infusion immunotherapies chosen by the neurologist, balancing efficacy and side effects [r5]. For physiotherapy: infection risk, infusion reactions and injection-site soreness matter. Some agents can slow the heart, particularly around the first dose (e.g. fingolimod and related drugs), and natalizumab carries a risk of progressive multifocal leukoencephalopathy (PML), a serious brain infection [r18].", evidence: "strong", recommendation: "recommended", refs: ["r4", "r5", "r18"] },
      { name: "High-dose corticosteroids for relapse", description: "A short course of methylprednisolone speeds recovery in the first weeks; long-term disability benefit is not established [r13]. Watch for mood change, insomnia, stomach upset, raised glucose and proximal weakness. Repeated courses can affect bone, including avascular necrosis of the hip.", evidence: "moderate", recommendation: "consider", refs: ["r13"] },
      { name: "Symptom medicines", description: "Antispasticity agents, bladder medicines, pain and fatigue treatments. Sedation, weakness or dizziness can affect balance; fampridine (dalfampridine) may improve walking speed in some people [r10] but can cause seizures and is not used with a history of seizure or significant kidney impairment (check product information). Some people have an intrathecal baclofen pump; sudden interruption is an emergency.", evidence: "moderate", recommendation: "consider", refs: ["r10"] },
      { name: "Immunisation review", description: "Inactivated vaccines according to local schedules including yearly influenza; live vaccines are avoided on immunosuppressive therapy, and vaccination is delayed during a relapse [r14].", evidence: "moderate", recommendation: "recommended", refs: ["r14"] }
    ],
    physio: [
      { name: "Aerobic and resistance training", description: "At least twice a week at moderate intensity improves aerobic capacity and strength in mild to moderate disability [r7]. Build towards 150 minutes a week of exercise and/or lifestyle activity [r3].", evidence: "strong", recommendation: "recommended", refs: ["r7", "r3"] },
      { name: "Exercise is not a cause of relapse", description: "Across randomised trials, exercise training did not raise the risk of relapse (relative risk 0.95, 95% CI 0.61–1.48) or serious adverse events [r15]. Temporary symptom rise with heat is not a relapse.", evidence: "strong", recommendation: "recommended", refs: ["r15"] },
      { name: "Multidisciplinary rehabilitation", description: "Inpatient or outpatient programmes gave longer-term gains in activity and participation on moderate-quality evidence [r12].", evidence: "moderate", recommendation: "recommended", refs: ["r12"] },
      { name: "Balance and gait training", description: "Task-specific balance, walking and dual-task practice, with aids and ankle-foot orthosis or electrical stimulation for foot drop as needed. Functional training studies show promise but are very mixed [r16].", evidence: "limited", recommendation: "recommended", refs: ["r16"] },
      { name: "Fatigue and heat management", description: "Pacing, rest breaks, exercise in a cool room, cool drinks or cooling garments, and timing sessions for the best part of the day.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Spasticity management", description: "Regular movement, positioning, stretching and splinting alongside medical treatment; evidence for non-drug spasticity programmes is low quality [r12].", evidence: "limited", recommendation: "consider", refs: ["r12"] },
      { name: "Aerobic exercise to improve cognition in progressive MS", description: "In the CogEx trial, exercise, cognitive rehabilitation or both did not improve processing speed more than sham in progressive MS with cognitive impairment [r17]. Still exercise for physical benefits.", evidence: "moderate", recommendation: "not-recommended", refs: ["r17"] },
      { name: "Advising rest and avoiding exertion", description: "Blanket rest leads to deconditioning; exercise should be promoted as safe and beneficial [r15,r3].", evidence: "moderate", recommendation: "not-recommended", refs: ["r15", "r3"] }
    ],
    education: [
      "Exercise is safe for most people with MS and does not bring on relapses in trials.",
      "Symptoms that rise when you are hot should settle as you cool down. If new symptoms persist beyond a day, contact your MS team.",
      "Spread effort through the day and save energy for what matters to you.",
      "Stopping smoking and managing weight support long-term health.",
      "Ask for a physiotherapy review when walking, balance or falls change, not only after a relapse."
    ]
  },

  rehab: {
    overview: "Progress by function and tolerance, not by date. Use a Borg rating of about 11–13 out of 20 for aerobic work and a moderate effort for strength, building gradually (a common clinical convention). Symptoms may rise briefly; they should return to baseline within a few hours (clinical convention).",
    stages: [
      {
        name: "Relapse or hospital phase",
        timeframe: "Days to weeks around a relapse",
        goals: ["Keep safe and moving", "Prevent contracture, pressure injury and chest complications", "Arrange aids and discharge needs"],
        precautions: ["Check with the medical team for infection and steroid effects", "Avoid exhaustive or high-load work while symptoms are still worsening (clinical convention)", "Use a falls plan and appropriate assistance"],
        exercises: [
          { name: "Bed mobility and rolling", dosage: "5 each way, 2–3 times a day", cues: "Use the stronger limbs to help, not to do all the work", figure: { pose: "ex-bed-roll", view: "lateral", props: ["hospital-bed"] } },
          { name: "Ankle pumps and supported calf stretch", dosage: "10 pumps hourly while awake; 3 × 30 s stretch daily", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand with assistance", dosage: "2–3 × 5, raised seat if needed", cues: "Nose over toes, push through both feet", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Short supervised walks with aid", dosage: "Several short bouts a day with seated rests", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Neurological symptoms stable or improving", "Safe transfers and mobility with the planned level of help", "No untreated infection"]
      },
      {
        name: "Early rehabilitation",
        timeframe: "Typically weeks 2–8",
        goals: ["Recover walking and balance", "Restart strength and aerobic training", "Learn fatigue and heat strategies"],
        precautions: ["Cool environment with rest breaks", "Guard balance tasks near a rail"],
        exercises: [
          { name: "Recumbent or stationary cycling", dosage: "10–20 min in intervals, RPE 11–13, 2–3 days a week", cues: "Fan on, drink available", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sit-to-stand or squat to a plinth", dosage: "2–3 × 8–12, 2 days a week", figure: { pose: "ex-squat", view: "lateral", props: ["chair"] } },
          { name: "Standing weight shift and reaching", dosage: "3 × 10 each direction, daily", cues: "Keep the trunk tall and load the weaker leg", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Double-leg calf raise", dosage: "2 × 8–15, 2–3 days a week", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Treadmill or overground gait practice", dosage: "Bouts of 3–6 min, totalling 15–20 min, 2–3 days a week", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } }
        ],
        progressionCriteria: ["Completes sessions with symptoms back to baseline within a few hours (clinical convention)", "Improvement on walking and sit-to-stand measures", "Safe independent home programme"]
      },
      {
        name: "Community conditioning",
        timeframe: "From about week 8, ongoing",
        goals: ["Reach activity targets", "Build strength, endurance and balance reserve", "Return to work, leisure and sport"],
        precautions: ["Scale down during heat waves, infection or relapse"],
        exercises: [
          { name: "Progressive resistance training of major muscle groups", dosage: "2–3 sets × 8–12 at moderate to hard effort, 2 non-consecutive days a week", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Moderate aerobic exercise", dosage: "Build to 30 min, 2–5 days a week", cues: "Intervals are fine if continuous work is too fatiguing", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Step-ups", dosage: "2–3 × 8 each leg, rail within reach", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Tandem walking and obstacle stepping with a second task", dosage: "10 min, 2–3 days a week", figure: { pose: "ex-tandem-walk", view: "lateral" } }
        ],
        progressionCriteria: ["Exercises independently 2 or more times a week", "Person can adjust the programme for fatigue and heat", "Falls plan in place"]
      },
      {
        name: "Long-term self-management, including advanced MS",
        timeframe: "Lifelong",
        goals: ["Maintain function and participation", "Prevent secondary complications", "Review when function changes"],
        precautions: ["Trained assistant for exercise when mobility is very limited [r3]", "Check skin and positioning"],
        exercises: [
          { name: "Supported standing", dosage: "20–30 min, several days a week if tolerated (clinical convention)", figure: { pose: "tilt-stand", view: "lateral" } },
          { name: "Seated arm cycling", dosage: "10–20 min, RPE 11–13, 2–3 days a week", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } },
          { name: "Breathing and supported cough practice", dosage: "3 × 5 deep breaths, 2–3 times a day", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Seated reaching and trunk control", dosage: "2 × 10 each direction, daily", figure: { pose: "ex-task-reach", view: "lateral", props: ["chair", "table"] } }
        ],
        progressionCriteria: ["Goals reviewed at least yearly (clinical convention)", "New problems trigger early review"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Neurologically stable, not in an active relapse", "Balance, strength and endurance adequate for the activity", "Able to manage heat, fatigue and hydration", "Driving: follow local licensing rules and medical advice"],
    tests: ["Timed 25-foot walk and six-minute walk compared with baseline", "Activity-specific practice with supervision"]
  },
  prognosis: "The course varies widely between people. Current therapies, mostly for relapsing forms, and earlier diagnosis allow earlier effective treatment, but stopping progression remains difficult [r4,r5]. Many people stay active and working for years; fatigue, walking limitation and cognitive change commonly affect participation.",
  prevention: ["Not smoking and maintaining a healthy weight address recognised risk factors for developing MS [r5]", "Prevent secondary problems with regular activity, falls prevention and skin care", "Keep vaccinations up to date as advised [r14]"],
  clinicalPearls: [
    "Re-test after a few minutes of walking: foot drop and hip weakness may only appear with fatigue.",
    "A hot room, fever or a urinary infection can mimic a relapse (pseudo-relapse); look for a cause before reacting.",
    "Some leg extensor tone helps a weak person stand; treat spasticity for function, not for the score.",
    "Offer intervals and cooling before concluding that someone cannot tolerate aerobic work.",
    "Ask about cognition and give written plans; instructions are easily lost when fatigued."
  ],
  related: ["cerebellar-ataxia", "ischaemic-stroke", "degenerative-cervical-myelopathy", "functional-neurological-disorder"],

  safety: {
    beforeTreatment: [
      "Ask about new or worsening neurological symptoms, fever and urinary or chest symptoms since the last session.",
      "Check current medicines: immunotherapy (infection risk, recent infusion), recent steroids (glucose, mood, sleep), antispasticity agents and sedation. Ask about seizures, and after a new cardiac-slowing immunotherapy check resting heart rate and dizziness before exercise.",
      "Check falls, fatigue today, room temperature, continence plan, skin and any pump, catheter or line.",
      "In hospital: review observations, swallow status, mobility orders and pressure injury risk."
    ],
    stopCriteria: [
      "New neurological symptom during the session that does not settle with rest and cooling: stop and contact the MS or medical team (clinical convention; follow local policy).",
      "Chest pain, fainting, severe breathlessness, or facial droop or sudden weakness: stop and call emergency services.",
      "Unsafe fatigue, repeated knee giving way or near-falls: stop, seat the person and reduce the load.",
      "Fever or signs of infection: defer vigorous exercise and arrange medical review."
    ],
    precautions: [
      "Manage heat: cool room, fan, fluids and rest; avoid hot pools.",
      "Test sensation before heat, cold or electrical stimulation; follow device contraindications (e.g. implanted stimulators, pregnancy, epilepsy).",
      "Avoid resistance or high-intensity progression during an acute relapse (clinical convention).",
      "Autonomic involvement can blunt heart rate and blood pressure responses: monitor symptoms and perceived exertion, not heart rate alone (clinical convention).",
      "Protect osteoporotic bone and contractured joints during passive movement and standing.",
      "Infection control for people on immunosuppressive therapy: hand hygiene and avoid contact with infectious staff or patients."
    ]
  },

  references: [
    { id: "r1", citation: "Walton C, King R, Rechtman L, et al. Rising prevalence of multiple sclerosis worldwide: insights from the Atlas of MS, third edition. Mult Scler. 2020;26(14):1816-1821.", pmid: "33174475", doi: "10.1177/1352458520970841", type: "cross-sectional", year: 2020 },
    { id: "r2", citation: "Montalban X, Lebrun-Frénay C, Oh J, et al. Diagnosis of multiple sclerosis: 2024 revisions of the McDonald criteria. Lancet Neurol. 2025;24(10):850-865.", pmid: "40975101", doi: "10.1016/S1474-4422(25)00270-4", type: "consensus-statement", year: 2025 },
    { id: "r3", citation: "Kalb R, Brown TR, Coote S, et al. Exercise and lifestyle physical activity recommendations for people with multiple sclerosis throughout the disease course. Mult Scler. 2020;26(12):1459-1469.", pmid: "32323606", doi: "10.1177/1352458520915629", type: "consensus-statement", year: 2020 },
    { id: "r4", citation: "Jakimovski D, Bittner S, Zivadinov R, et al. Multiple sclerosis. Lancet. 2024;403(10422):183-202.", pmid: "37949093", doi: "10.1016/S0140-6736(23)01473-3", type: "narrative-review", year: 2024 },
    { id: "r5", citation: "Thompson AJ, Baranzini SE, Geurts J, et al. Multiple sclerosis. Lancet. 2018;391(10130):1622-1636.", pmid: "29576504", doi: "10.1016/S0140-6736(18)30481-1", type: "narrative-review", year: 2018 },
    { id: "r6", citation: "Bjornevik K, Cortese M, Healy BC, et al. Longitudinal analysis reveals high prevalence of Epstein-Barr virus associated with multiple sclerosis. Science. 2022;375(6578):296-301.", pmid: "35025605", doi: "10.1126/science.abj8222", type: "cohort", year: 2022 },
    { id: "r7", citation: "Latimer-Cheung AE, Pilutti LA, Hicks AL, et al. Effects of exercise training on fitness, mobility, fatigue, and health-related quality of life among adults with multiple sclerosis: a systematic review to inform guideline development. Arch Phys Med Rehabil. 2013;94(9):1800-1828.e3.", pmid: "23669008", doi: "10.1016/j.apmr.2013.04.020", type: "systematic-review", year: 2013 },
    { id: "r8", citation: "Park K, Tanaka K, Tanaka M. Uhthoff's phenomenon in multiple sclerosis and neuromyelitis optica. Eur Neurol. 2014;72(3-4):153-156.", pmid: "25195501", doi: "10.1159/000361045", type: "cross-sectional", year: 2014 },
    { id: "r9", citation: "Kurtzke JF. Rating neurologic impairment in multiple sclerosis: an expanded disability status scale (EDSS). Neurology. 1983;33(11):1444-1452.", pmid: "6685237", doi: "10.1212/wnl.33.11.1444", type: "other", year: 1983 },
    { id: "r10", citation: "Hobart J, Blight AR, Goodman A, et al. Timed 25-foot walk: direct evidence that improving 20% or greater is clinically meaningful in MS. Neurology. 2013;80(16):1509-1517.", pmid: "23535489", doi: "10.1212/WNL.0b013e31828cf7f3", type: "cohort", year: 2013 },
    { id: "r11", citation: "Motl RW, Cohen JA, Benedict R, et al. Validity of the timed 25-foot walk as an ambulatory performance outcome measure for multiple sclerosis. Mult Scler. 2017;23(5):704-710.", pmid: "28206828", doi: "10.1177/1352458517690823", type: "narrative-review", year: 2017 },
    { id: "r12", citation: "Amatya B, Khan F, Galea M. Rehabilitation for people with multiple sclerosis: an overview of Cochrane Reviews. Cochrane Database Syst Rev. 2019;1:CD012732.", pmid: "30637728", doi: "10.1002/14651858.CD012732.pub2", type: "systematic-review", year: 2019 },
    { id: "r13", citation: "Filippini G, Brusaferri F, Sibley WA, et al. Corticosteroids or ACTH for acute exacerbations in multiple sclerosis. Cochrane Database Syst Rev. 2000;(4):CD001331.", pmid: "11034713", doi: "10.1002/14651858.CD001331", type: "systematic-review", year: 2000 },
    { id: "r14", citation: "Farez MF, Correale J, Armstrong MJ, et al. Practice guideline update summary: vaccine-preventable infections and immunization in multiple sclerosis. Neurology. 2019;93(13):584-594.", pmid: "31462584", doi: "10.1212/WNL.0000000000008157", type: "clinical-practice-guideline", year: 2019 },
    { id: "r15", citation: "Learmonth YC, Herring MP, Russell DI, et al. Safety of exercise training in multiple sclerosis: an updated systematic review and meta-analysis. Mult Scler. 2023;29(13):1604-1631.", pmid: "37880997", doi: "10.1177/13524585231204459", type: "meta-analysis", year: 2023 },
    { id: "r16", citation: "Adammek F, Gralla W, Kupjetz M, et al. Functional exercise training in persons with multiple sclerosis: a systematic review. J Neurol. 2025;272(9):590.", pmid: "40849402", doi: "10.1007/s00415-025-13311-w", type: "systematic-review", year: 2025 },
    { id: "r17", citation: "Feinstein A, Amato MP, Brichetto G, et al. Cognitive rehabilitation and aerobic exercise for cognitive impairment in people with progressive multiple sclerosis (CogEx): a randomised, blinded, sham-controlled trial. Lancet Neurol. 2023;22(10):912-924.", pmid: "37739574", doi: "10.1016/S1474-4422(23)00280-6", type: "rct", year: 2023 },
    { id: "r18", citation: "Vargas DL, Tyor WR. Update on disease-modifying therapies for multiple sclerosis. J Investig Med. 2017;65(5):883-891.", pmid: "28130412", doi: "10.1136/jim-2016-000339", type: "narrative-review", year: 2017 }
  ],

  animation: {
    title: "How multiple sclerosis affects walking",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -60 } },
          { t: 1.4, pose: "walk-push-off", root: { x: -34 } },
          { t: 2.8, pose: "walk-heel-strike", root: { x: -10 } },
          { t: 4.4, pose: "foot-drop-walk", root: { x: 10 } },
          { t: 6.6, pose: "foot-drop-walk", root: { x: 20 } }
        ],
        highlights: [{ t: [4.4, 7], at: "footR" }],
        captions: [
          { t: 0, text: "Walking can look normal at first." },
          { t: 4.4, text: "With fatigue or heat, the right foot may start to drag." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "The problem lies in the brain or spinal cord, not the foot." }] },
      {
        type: "closeup", label: "Plaques", duration: 9, scene: "brain-deep",
        actions: [
          { t: 0, do: "highlight", target: "whiteMatter" },
          { t: 0.2, do: "camera", at: "ventricleCentre", zoom: 1.3, dur: 1.2 },
          { t: 0.4, do: "label", target: "whiteMatter", at: "periventricularLeft", text: "White matter wiring" },
          { t: 2.4, do: "label", target: "whiteMatter", at: "periventricularLeft", text: "Plaque beside ventricle" },
          { t: 2.5, do: "unhighlight", target: "whiteMatter" },
          { t: 2.6, do: "lesion", type: "plaque", target: "whiteMatter", at: "periventricularLeft", amount: 0.7, dur: 1.4 },
          { t: 3.2, do: "lesion", type: "plaque", target: "whiteMatter", at: "periventricularRight", amount: 0.45, dur: 1.4 },
          { t: 3.8, do: "lesion", type: "plaque", target: "pons", at: "ponsCentre", amount: 0.6, dur: 1.4 },
          { t: 4.6, do: "highlight", target: "internalCapsule" },
          { t: 4.8, do: "label", target: "internalCapsule", at: "leftInternalCapsule", text: "Movement signals slowed" },
          { t: 7.0, do: "highlight", target: "cerebellum" },
          { t: 7.0, do: "highlight", target: "pons" },
          { t: 7.2, do: "label", target: "pons", at: "ponsCentre", text: "Balance pathways" }
        ],
        captions: [
          { t: 0, text: "Myelinated fibres carry signals quickly through the white matter." },
          { t: 2.4, text: "Immune attack creates inflamed patches, often beside the ventricles." },
          { t: 4.6, text: "A patch on the left movement pathway can weaken the right leg." },
          { t: 7.0, text: "Lesions elsewhere affect balance, sensation, vision or bladder." }
        ]
      },
      {
        type: "micro", label: "Myelin", duration: 10, tissue: "cns-myelin",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "immune-attack" }, { t: 3.2, stage: "demyelination" },
          { t: 4.8, stage: "conduction-block" }, { t: 6.6, stage: "remyelination" }, { t: 8.4, stage: "plasticity" }
        ],
        captions: [
          { t: 0, text: "Healthy myelin lets impulses jump quickly along the axon." },
          { t: 1.6, text: "Immune cells attack the myelin." },
          { t: 3.2, text: "Myelin is stripped from the axon." },
          { t: 4.8, text: "Signals slow or stop, and heat can make this worse for a while." },
          { t: 6.6, text: "Some myelin is rebuilt as inflammation settles." },
          { t: 8.4, text: "Practice and exercise help people use the pathways they have." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N4" }
};
