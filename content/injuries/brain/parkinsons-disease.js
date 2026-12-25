export default {
  id: "parkinsons-disease",
  name: "Parkinson's disease",
  shortName: "Parkinson's disease",
  aka: ["PD", "Parkinson disease", "idiopathic Parkinson's disease", "Parkinson's", "paralysis agitans"],
  region: "brain",
  tissues: ["brain"],
  onset: "gradual",
  mechanismType: ["neurodegenerative", "genetic", "environmental"],
  populations: ["older adults", "more men than women", "people with a family history or a known gene variant"],
  sports: [],
  urgency: "routine",
  summary: "A progressive brain condition causing slowness of movement with rest tremor, rigidity or both, plus non-motor symptoms. Medicines help many symptoms; exercise and physiotherapy are core parts of care.",
  keyFacts: [
    { label: "Core feature", value: "Bradykinesia (slow, shrinking movement) with rest tremor, rigidity or both" },
    { label: "Key test", value: "Diagnosis is clinical; extra tests are reserved for atypical presentations" },
    { label: "Exercise", value: "Most types of exercise improve movement signs and quality of life, with little difference between types" },
    { label: "Prevalence", value: "About 6.1 million people worldwide in 2016" },
    { label: "Ward priority", value: "Never stop or delay levodopa: check dose times and escalate any missed dose" }
  ],
  overview: "Parkinson's disease (PD) is a progressive neurodegenerative condition. The diagnosis is clinical and rests on bradykinesia combined with rest tremor, rigidity or both [r1,r2]. It also causes many non-motor symptoms, such as constipation, and has a potentially long prodromal period before the movement signs appear [r1].\n\nNo treatment yet slows or stops the disease, but symptoms are treatable, levodopa is the most common first-line medicine, and care works best when it is multidisciplinary and starts at diagnosis [r1]. Physiotherapists see people with PD at every stage: in the community, in rehabilitation and on wards after falls, fractures, infections or surgery.",

  epidemiology: {
    text: "An estimated 6.1 million people had PD worldwide in 2016, compared with 2.5 million in 1990, and age-standardised prevalence was about 1.4 times higher in men than in women [r3]. Ageing populations explain much, but not all, of the rise [r3]. In most populations 3–5% of cases are explained by single known genes, and many other genetic variants add smaller risks [r1]. Having a relative with PD or tremor, constipation and being a non-smoker are each associated with at least double the risk [r1].",
    riskFactors: {
      intrinsic: ["Older age", "Male sex", "Family history of PD or tremor, or a known gene variant", "Constipation (may be an early feature rather than a cause)"],
      extrinsic: ["Possible environmental exposures, such as some pesticides and solvents (contributory, not proven for an individual)", "Physical inactivity may contribute to disability once PD is present (modifiable)"]
    }
  },

  mechanism: {
    summary: "Nerve cells in the substantia nigra that supply dopamine to the striatum are gradually lost, and clumps of the protein alpha-synuclein (Lewy bodies) build up. The basal ganglia then scale movement too small and too slow, especially automatic movements.",
    sequence: [
      "A prodromal phase may bring constipation, loss of smell, acting out dreams or low mood for years.",
      "Slowness and reduced amplitude appear, usually on one side: smaller handwriting, one arm not swinging.",
      "Rest tremor or stiffness is noticed, and the diagnosis is made clinically.",
      "Symptoms usually respond to dopaminergic medicine, often very well at first.",
      "Later, medicine benefit can wear off between doses, with 'off' periods and involuntary movements (dyskinesia).",
      "Balance, freezing of gait, falls, blood pressure, swallowing and cognition become bigger problems with time."
    ],
    variants: [
      { name: "Tremor-dominant presentation", description: "Rest tremor is the main feature; often described as progressing more slowly." },
      { name: "Postural instability and gait difficulty presentation", description: "Walking and balance problems are prominent early. Falls in the first years should prompt a check for an atypical cause." },
      { name: "Young-onset PD", description: "Onset in younger adults, more often with a genetic cause and medicine-related involuntary movements." }
    ]
  },

  anatomy: {
    text: "The basal ganglia are deep grey nuclei (caudate, putamen, globus pallidus) working with the substantia nigra, subthalamic nucleus, thalamus and cortex. Dopamine from the substantia nigra tunes these loops so that well-learned movements run automatically, at the right size and speed.",
    structures: [
      { name: "Substantia nigra (pars compacta)", role: "Supplies dopamine to the striatum." },
      { name: "Putamen", role: "Motor part of the striatum; helps run automatic, well-learned movement." },
      { name: "Caudate nucleus", role: "Contributes to planning, attention and goal-directed behaviour." },
      { name: "Globus pallidus and subthalamic nucleus", role: "Output and brake stations of the circuit; targets for deep brain stimulation." },
      { name: "Thalamus and motor cortex", role: "Receive basal ganglia output and drive movement." },
      { name: "Brainstem and autonomic nerves", role: "Control posture, gait, sleep, bowel and blood pressure; all can be affected." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Dopamine-producing neurones in the substantia nigra degenerate and alpha-synuclein aggregates in Lewy bodies and neurites. Genetic and environmental causes converge on problems with protein clearance, mitochondria and inflammation, and the process extends well beyond dopamine cells, which explains the non-motor symptoms [r1].\n\nLoss of dopamine in the striatum unbalances the basal ganglia loops, so their output over-inhibits movement. Automatic control suffers most; movements driven by attention or an external cue are relatively spared, which is the basis for cueing strategies.",
    structures: [
      { name: "Substantia nigra", effect: "Progressive loss of dopamine neurones." },
      { name: "Striatum (putamen, caudate)", effect: "Dopamine depletion; movements become small and slow." },
      { name: "Autonomic nervous system", effect: "Orthostatic hypotension, constipation, bladder symptoms and sweating changes." },
      { name: "Cortex and other transmitter systems", effect: "Cognitive change, apathy, depression and anxiety in many people." }
    ],
    muscles: [
      { name: "Trunk and limb muscles", effect: "Rigidity: resistance to passive movement through range, often with a cogwheel feel." },
      { name: "Flexor muscles", effect: "A stooped posture with flexed hips, knees, elbows and trunk." },
      { name: "Lower limb extensors", effect: "Weakness and reduced power, worsened by inactivity, make standing up and recovering balance harder." },
      { name: "Speech, swallow and breathing muscles", effect: "Soft voice, swallowing difficulty and weaker cough, raising aspiration risk in later disease." }
    ],
    cellular: [
      { phase: "Protein misfolding", timing: "Years before diagnosis", description: "Alpha-synuclein misfolds and aggregates in vulnerable neurones." },
      { phase: "Cellular stress", timing: "Ongoing", description: "Failing protein clearance, mitochondrial dysfunction and microglial activation." },
      { phase: "Neurone loss", timing: "Progressive", description: "Dopamine neurones die; motor signs appear once loss is substantial." },
      { phase: "Spread and network change", timing: "Later disease", description: "Cortex and non-dopamine systems are increasingly involved." }
    ],
    systems: [
      { system: "Nervous (motor)", effect: "Bradykinesia, rigidity, tremor, shuffling and freezing of gait." },
      { system: "Cardiovascular (autonomic)", effect: "Orthostatic hypotension affected about one in three people in a meta-analysis (33.1%) [r4]." },
      { system: "Cognitive and psychological", effect: "Slowed thinking, attention and executive problems, apathy, anxiety, depression, hallucinations." },
      { system: "Sleep and fatigue", effect: "Insomnia, daytime sleepiness, dream enactment and fatigue." },
      { system: "Musculoskeletal", effect: "Stooped posture, shoulder and back pain, deconditioning and fracture risk from falls." }
    ]
  },

  grading: {
    system: "Hoehn and Yahr stage (1–5) [r5]; stage descriptions are the usual clinical wording",
    grades: [
      { grade: "1", description: "Signs on one side only.", prognosis: "Exercise habit, education and fitness." },
      { grade: "2", description: "Both sides, balance not impaired.", prognosis: "Maintain capacity; dual-task and gait training." },
      { grade: "3", description: "Balance impaired but physically independent.", prognosis: "Falls prevention, cueing and balance training." },
      { grade: "4", description: "Severe disability, still able to stand or walk unaided.", prognosis: "Safety, aids, carer training." },
      { grade: "5", description: "Wheelchair or bed bound unless assisted.", prognosis: "Positioning, transfers, respiratory and skin care." }
    ]
  },

  timeframes: {
    summary: "PD is lifelong and progressive, and the pace varies widely between people. The bands below are phases of care, not healing times.",
    healing: [
      { phase: "Early (diagnosis, good medicine response)", startDay: 0, endDay: 1825, description: "Independence; build exercise habits. Duration varies widely." },
      { phase: "Middle (fluctuations, balance change)", startDay: 1095, endDay: 3650, description: "'On' and 'off' periods, freezing and falls may appear." },
      { phase: "Advanced (dependence, complex needs)", startDay: 2920, endDay: 7300, description: "Falls, cognition, swallowing and blood pressure dominate." }
    ],
    milestones: [
      { label: "Baseline physiotherapy assessment", day: 30, note: "Soon after diagnosis (clinical convention)" },
      { label: "Review of exercise program", day: 180, note: "Typical review interval (clinical convention)" },
      { label: "Annual reassessment", day: 365, note: "Or sooner after a fall or admission" }
    ],
    returnToSport: "Keep doing valued activities and sport for as long as safe, adapting as needs change; follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: ["Slowness, clumsiness or smaller handwriting", "Tremor at rest, often starting in one hand", "Stiffness, shoulder or back pain", "Shuffling, freezing or falls", "Constipation, sleep disturbance, low mood, dizziness on standing"],
    signs: ["Bradykinesia with decrement on repeated tapping", "Rest tremor that lessens with voluntary movement", "Rigidity, often cogwheel", "Reduced arm swing, short steps, stooped posture, soft voice and reduced facial expression"]
  },

  assessment: {
    subjective: [
      "Medicine names and exact dose times; when are you 'on' and 'off', and how long since the last dose?",
      "Falls and near falls in the last year, freezing, and where and when they happen.",
      "Dizziness or fainting on standing, hallucinations, memory or attention changes, sleepiness.",
      "Current activity, exercise preferences, goals, driving, work, carer support and home set-up.",
      "Deep brain stimulator or infusion pump, swallowing problems and recent infections.",
      "In hospital: any missed or late doses, nil-by-mouth orders, and new anti-nausea or antipsychotic medicines."
    ],
    observation: ["Posture, facial expression, tremor, dyskinesia", "Gait: step length, arm swing, turning, gait initiation and freezing at doorways", "Transfers: sit to stand, bed mobility and turning in bed"],
    palpation: ["Rigidity felt on slow passive movement of the neck, wrist and knee, with and without a distracting task", "Sore areas around shoulders and spine from posture and stiffness"],
    rangeOfMotion: ["Trunk and neck extension and rotation", "Shoulder flexion, hip extension and knee extension", "Ankle dorsiflexion and thoracic expansion"],
    strength: ["Five times sit-to-stand as a functional strength and power measure", "Hip and knee extensors, ankle plantarflexors, trunk extensors"],
    neuro: ["Finger and foot tapping for speed and amplitude", "Eye movements and reflexes to flag atypical signs", "Sensation and vision"],
    functional: ["Gait speed (10 m walk) in single and dual task", "Timed Up and Go, including turns", "360° turn and doorway walking to provoke freezing", "Six-minute walk for endurance"],
    specialTests: [
      { name: "Pull test (retropulsion)", purpose: "Screens postural reactions.", procedure: "Stand behind the person, explain, then give a brisk backward pull at the shoulders, ready to catch them.", positive: "More than a couple of corrective steps, or no step and a fall without support (clinical convention).", refs: [] },
      { name: "Three-step falls prediction tool", purpose: "Estimates risk of falling.", procedure: "Ask about a fall in the past year and freezing of gait in the past month, and measure comfortable gait speed.", positive: "Higher combined score means higher risk; a review reports it predicts falls with high accuracy [r6].", refs: ["r6"] },
      { name: "Lying and standing blood pressure", purpose: "Detects orthostatic hypotension.", procedure: "Measure after resting supine, then during the first 3 minutes of standing.", positive: "A fall of 20 mmHg systolic or 10 mmHg diastolic is the usual definition (clinical convention).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "MDS-UPDRS (part III is the motor examination)", use: "Disease severity; record on or off state and time since last dose." },
      { name: "PDQ-39 or PDQ-8", use: "Quality of life." },
      { name: "Mini-BESTest", use: "Balance, including reactive and dual-task items." },
      { name: "Activities-specific Balance Confidence scale or FES-I", use: "Confidence and fear of falling." },
      { name: "New Freezing of Gait Questionnaire", use: "Freezing severity." }
    ],
    imaging: [
      { modality: "No routine imaging", indication: "Typical clinical picture.", findings: "Diagnosis is clinical [r1]." },
      { modality: "MRI brain or dopamine transporter scan", indication: "Atypical features or diagnostic doubt.", findings: "MRI looks for other causes; a transporter scan shows dopaminergic loss but does not separate PD from atypical parkinsonism." }
    ]
  },

  differentials: [
    { name: "Atypical parkinsonism (PSP, MSA, CBD)", id: "atypical-parkinsonism", distinguishing: "Early falls, poor levodopa response, early severe autonomic failure, eye movement limitation or markedly one-sided apraxia." },
    { name: "Drug-induced parkinsonism", distinguishing: "Dopamine-blocking medicines such as some antipsychotics or antiemetics; often symmetrical." },
    { name: "Essential tremor", distinguishing: "Action and postural tremor without bradykinesia." },
    { name: "Normal pressure hydrocephalus", id: "normal-pressure-hydrocephalus", distinguishing: "Broad-based 'magnetic' gait with early continence and cognitive change; enlarged ventricles." },
    { name: "Vascular parkinsonism or stroke", id: "ischaemic-stroke", distinguishing: "Lower-body predominance, vascular risk, stepwise course or sudden onset." },
    { name: "Dementia with Lewy bodies", id: "dementia", distinguishing: "Cognitive decline and hallucinations before or near the start of movement signs." }
  ],

  redFlags: [
    "Sudden inability to move or severe stiffness with fever, confusion or reduced consciousness, especially after missed or stopped medicine or a deep brain stimulator failure: possible parkinsonism–hyperpyrexia syndrome, a potentially fatal emergency [r19]; call an ambulance or activate the rapid response team.",
    "Falls in the first year, fast decline or poor response to medicine: refer back to the neurologist to reconsider the diagnosis.",
    "New hallucinations, delirium or sudden worsening: screen for infection, dehydration, constipation or medicine change and refer the same day.",
    "Coughing with meals, wet voice or recurrent chest infections: refer to speech pathology and medical review.",
    "Fainting, or a fall with head strike or hip pain: urgent medical assessment."
  ],

  management: {
    principles: "Individualise to the person's stage, goals and medicine cycle [r1]. Start exercise at diagnosis and keep it going; choose the types the person will continue, then add specific training for gait, balance, transfers and freezing. Train in the 'on' state to build capacity, and also practise strategies for 'off' periods.",
    medical: [
      { name: "Levodopa and other dopaminergic medicines", description: "Levodopa with a decarboxylase inhibitor, dopamine agonists and MAO-B inhibitors treat motor symptoms. For physiotherapy: timing matters, and dizziness, sleepiness and dyskinesia can affect sessions. Ask about sudden sleep and impulsive behaviour, especially with dopamine agonists, and report them. Doses must not be stopped abruptly.", evidence: "strong", recommendation: "recommended", refs: ["r1", "r7"] },
      { name: "Device-assisted therapies", description: "Deep brain stimulation or infusion therapies for fluctuations, tremor or dyskinesia not controlled by tablets, in selected people.", evidence: "strong", recommendation: "consider", refs: ["r7"] },
      { name: "Non-motor symptom care", description: "Treatment of orthostatic hypotension, mood, sleep, pain, constipation and cognition.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Regular exercise of any preferred type", description: "A Cochrane network meta-analysis found probable moderate benefit on motor signs for dance and gait, balance and functional training, small or possible benefits for several others, and little evidence of differences between types [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r8"] },
      { name: "Conventional physiotherapy, gait, balance and strategy training", description: "A meta-analysis found benefits for motor symptoms, gait, balance or quality of life across several approaches, including treadmill and resistance training (gait) and strategy training (balance and gait) [r9]. The MDS review rated physiotherapy clinically useful as an add-on to medicine [r7].", evidence: "moderate", recommendation: "recommended", refs: ["r9", "r7"] },
      { name: "Aerobic exercise", description: "In mild disease, home stationary cycling three times a week for 6 months reduced off-state motor decline compared with stretching [r10]. High-intensity treadmill training at 80–85% of maximum heart rate was feasible and passed a futility test in untreated early PD (phase 2, not proof of efficacy) [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r10", "r11"] },
      { name: "Tai chi", description: "Twice weekly for 24 weeks improved postural stability more than stretching or resistance training and reduced falls compared with stretching, but not compared with resistance training [r12].", evidence: "moderate", recommendation: "recommended", refs: ["r12"] },
      { name: "Treadmill training", description: "Improved comfortable walking speed and stride length in a meta-analysis of small trials [r13].", evidence: "moderate", recommendation: "consider", refs: ["r13"] },
      { name: "Rhythmical cueing", description: "Home cueing improved gait and reduced freezing severity in freezers by a small amount, and effects had reduced considerably 6 weeks after training stopped [r14]. Cues also sped up turning in the short term [r15].", evidence: "moderate", recommendation: "recommended", refs: ["r14", "r15"] },
      { name: "Targeted falls prevention", description: "A large home program did not reduce repeat falling overall. Secondary and subgroup analyses suggested possible benefit in moderate disease and possibly more falls in severe disease, especially with freezing [r16]. Match challenge to supervision.", evidence: "conflicting", recommendation: "consider", refs: ["r16", "r6"] },
      { name: "Stretching alone as the program", description: "Do not rely on stretching alone: it was the weaker comparator for balance, falls and aerobic outcomes [r12,r10]. Keep it as an add-on.", evidence: "moderate", recommendation: "not-recommended", refs: ["r12", "r10"] }
    ],
    education: [
      "Exercise is part of treatment: find activities you enjoy and keep going.",
      "Take medicines on time and tell hospital staff your exact dose times.",
      "When feet freeze: stop, stand tall, shift your weight, then step to a beat or over a target.",
      "Stand up in stages if you feel dizzy, and report faints and falls.",
      "Ask for help early from the neurologist, Parkinson's nurse, physio, occupational therapist and speech pathologist."
    ]
  },

  rehab: {
    overview: "Progress by stage and goals, not by weeks. Use large-amplitude, task-specific and challenging practice, schedule harder work in 'on' time, and monitor effort with rating of perceived exertion, heart rate or the talk test. Medicines and autonomic problems can blunt heart rate, so use symptoms as well.",
    stages: [
      {
        name: "Hospital or setback",
        timeframe: "Days, during an admission or after a fall or illness",
        goals: ["Early safe mobility", "Levodopa timing respected", "Prevent chest and skin complications"],
        precautions: ["Check blood pressure lying and standing", "Time sessions to 'on' periods", "Screen swallow concerns and delirium"],
        exercises: [
          { name: "Bed mobility with rolling strategy", dosage: "5 rolls each way, once or twice daily (clinical convention)", cues: "Break it into steps and say them aloud", figure: { pose: "ex-bed-roll", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "2–3 sets of 5–8, daily (clinical convention)", cues: "Feet back, nose over toes, big push up", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Walking with aid and cues", dosage: "Short bouts several times a day, supervision as needed", cues: "Big heel-first steps to a count", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Medically stable without symptomatic blood pressure drop", "Transfers and walking safe with the agreed level of help"]
      },
      {
        name: "Build capacity",
        timeframe: "Early to middle disease; first 3–6 months of a program",
        goals: ["Aerobic fitness", "Strength and power", "Large-amplitude movement"],
        precautions: ["Screen cardiovascular risk before vigorous exercise"],
        exercises: [
          { name: "Stationary cycling or treadmill", dosage: "30–45 minutes, 3 times a week, moderate to vigorous effort, built up gradually", cues: "Breathe harder but stay in control", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Lower limb and trunk extensor strengthening", dosage: "2 sets of 8–12, 2 days a week, hard but with good form (clinical convention)", cues: "Stand tall at the top", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Large-amplitude reaching and stepping", dosage: "10 each direction, 3 sets, 3–5 days a week (clinical convention)", cues: "Make it bigger than feels normal", figure: { pose: "ex-reach-forward", view: "lateral" } },
          { name: "Dance, tai chi or a group class", dosage: "1–2 times a week, about an hour", cues: "Pick what you enjoy" }
        ],
        progressionCriteria: ["Target sessions completed for 4 weeks without adverse symptoms", "Improved walk, sit-to-stand or balance scores"]
      },
      {
        name: "Gait, balance and freezing",
        timeframe: "When balance, turning or freezing become problems",
        goals: ["Fewer near falls", "Freezing strategies", "Dual-task walking"],
        precautions: ["Guard or harness for reactive balance work", "Supervise high-challenge balance if disease is severe or freezing is frequent"],
        exercises: [
          { name: "Cued walking with metronome or music", dosage: "20–30 minutes, 3 times a week (the RESCUE program ran for 3 weeks) [r14]", cues: "Step on the beat", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Turning practice and doorways", dosage: "5–10 turns each way, daily (clinical convention)", cues: "Walk a wide arc and keep feet apart", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Step over targets", dosage: "3 sets of 10, 3 days a week (clinical convention)", cues: "Lift and reach the foot", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Tandem stance and tandem walking", dosage: "3 × 30 s, with a support near (clinical convention)", cues: "Eyes forward; add a count task when safe", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Uses a freezing strategy with prompting or alone", "Balance score stable or better with fewer near falls"]
      },
      {
        name: "Long-term self-management and advanced care",
        timeframe: "Lifelong",
        goals: ["Stay active", "Safe transfers and positioning", "Carer confidence"],
        precautions: ["Reassess after falls, admissions or medicine changes"],
        exercises: [
          { name: "Weekly activity plan", dosage: "Aim toward 150 minutes of moderate activity a week plus 2 strength days (general physical activity convention), scaled to ability", cues: "Little and often counts", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Seated or supported cycling", dosage: "10–30 minutes, most days, as tolerated", cues: "Steady rhythm", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } },
          { name: "Breathing and cough practice", dosage: "5 deep breaths and 2 huffs, several times a day (clinical convention)", cues: "Sit upright", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Carer and person can carry out the plan safely", "Goals reviewed at each follow-up"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Activity matches current balance, blood pressure and freezing status", "Aware of 'on' and 'off' timing for the activity", "Supervision or adaptations in place for water, heights and cycling on roads", "Driving reviewed under local licensing rules"],
    tests: ["Mini-BESTest", "Timed Up and Go with dual task", "Six-minute walk"]
  },
  prognosis: "PD progresses at very different rates, and prognostic counselling is guided by subtype [r1]. No therapy currently slows or stops it [r1]. Symptoms can be managed for many years, while falls, cognitive change and swallowing problems shape later care.",
  prevention: ["No proven way to prevent PD", "Regular physical activity for health", "Preventing secondary problems: falls, deconditioning, pressure injury and aspiration"],
  clinicalPearls: [
    "Always record time since the last dose next to every outcome measure.",
    "Freezing often improves with attention and an external cue: rhythm, a line to step over or counting.",
    "If a person on the ward is suddenly much slower or stiffer, check the medicine chart for missed doses before blaming fatigue or low effort.",
    "Dual-task practice should be graded; a meta-analysis found dual-task training did not significantly improve outcomes [r9].",
    "A home falls program may have increased falling in severe disease, especially with freezing (subgroup finding): match challenge to supervision [r16].",
    "Check standing blood pressure before blaming a fall on balance alone."
  ],
  related: ["atypical-parkinsonism", "normal-pressure-hydrocephalus", "dementia", "frailty-falls", "orthostatic-hypotension"],

  safety: {
    beforeTreatment: [
      "Medicine chart and time of last and next levodopa dose. Levodopa must not be stopped or delayed: escalate any missed or late dose at once; omitted doses in hospital are linked with longer stays and higher mortality [r17].",
      "Nil by mouth, vomiting or unsafe swallow: ask the medical team or pharmacist the same day how dopaminergic medicine will still be given.",
      "New anti-nausea or antipsychotic medicines: dopamine blockers such as metoclopramide, prochlorperazine or haloperidol can worsen parkinsonism; query them with the prescriber. Such prescribing in hospital is linked with higher mortality [r17].",
      "Lying and standing blood pressure and symptoms on standing.",
      "Falls history, freezing, cognition, hallucinations and swallowing advice.",
      "Deep brain stimulator or infusion pump: note device, lines and site."
    ],
    stopCriteria: [
      "Fainting, or symptomatic blood pressure drop on standing: lie the person down and tell the medical team (clinical convention; follow local policy).",
      "Chest pain, marked breathlessness or new irregular pulse: stop and call for help.",
      "Sudden severe rigidity, fever, confusion or reduced consciousness: emergency call.",
      "Freezing or fatigue that makes the task unsafe: sit, rest and regroup."
    ],
    precautions: [
      "Guard from the side or front-side and use a belt for balance work.",
      "Deep brain stimulation: never use shortwave, microwave or other diathermy on any part of the body; diathermy has caused permanent brain damage [r18]. Check device advice before therapeutic ultrasound, electrical stimulation or MRI (manufacturer guidance).",
      "Do not give food or drink unless swallow advice allows it.",
      "Allow extra time for responses; do not pull the person through a freeze."
    ]
  },

  references: [
    { id: "r1", citation: "Bloem BR, Okun MS, Klein C. Parkinson's disease. Lancet. 2021;397(10291):2284-2303.", pmid: "33848468", doi: "10.1016/S0140-6736(21)00218-X", type: "narrative-review", year: 2021 },
    { id: "r2", citation: "Postuma RB, Berg D, Stern M, et al. MDS clinical diagnostic criteria for Parkinson's disease. Mov Disord. 2015;30(12):1591-601.", pmid: "26474316", doi: "10.1002/mds.26424", type: "consensus-statement", year: 2015 },
    { id: "r3", citation: "GBD 2016 Parkinson's Disease Collaborators. Global, regional, and national burden of Parkinson's disease, 1990-2016: a systematic analysis for the Global Burden of Disease Study 2016. Lancet Neurol. 2018;17(11):939-953.", pmid: "30287051", doi: "10.1016/S1474-4422(18)30295-3", type: "systematic-review", year: 2018 },
    { id: "r4", citation: "Wang H, Zhang C, Xu D. Prevalence and impact of orthostatic hypotension in Parkinson's disease: a systematic review and meta-analysis. Clin Auton Res. 2025;35(6):697-710.", pmid: "40715652", doi: "10.1007/s10286-025-01146-4", type: "meta-analysis", year: 2025 },
    { id: "r5", citation: "Hoehn MM, Yahr MD. Parkinsonism: onset, progression and mortality. Neurology. 1967;17(5):427-42.", pmid: "6067254", doi: "10.1212/wnl.17.5.427", type: "cohort", year: 1967 },
    { id: "r6", citation: "Canning CG, Paul SS, Nieuwboer A. Prevention of falls in Parkinson's disease: a review of fall risk factors and the role of physical interventions. Neurodegener Dis Manag. 2014;4(3):203-21.", pmid: "25095816", doi: "10.2217/nmt.14.22", type: "narrative-review", year: 2014 },
    { id: "r7", citation: "Fox SH, Katzenschlager R, Lim SY, et al. International Parkinson and movement disorder society evidence-based medicine review: Update on treatments for the motor symptoms of Parkinson's disease. Mov Disord. 2018;33(8):1248-1266.", pmid: "29570866", doi: "10.1002/mds.27372", type: "systematic-review", year: 2018 },
    { id: "r8", citation: "Ernst M, Folkerts AK, Gollan R, et al. Physical exercise for people with Parkinson's disease: a systematic review and network meta-analysis. Cochrane Database Syst Rev. 2024;4(4):CD013856.", pmid: "38588457", doi: "10.1002/14651858.CD013856.pub3", type: "meta-analysis", year: 2024 },
    { id: "r9", citation: "Radder DLM, Lígia Silva de Lima A, Domingos J, et al. Physiotherapy in Parkinson's Disease: A Meta-Analysis of Present Treatment Modalities. Neurorehabil Neural Repair. 2020;34(10):871-880.", pmid: "32917125", doi: "10.1177/1545968320952799", type: "meta-analysis", year: 2020 },
    { id: "r10", citation: "van der Kolk NM, de Vries NM, Kessels RPC, et al. Effectiveness of home-based and remotely supervised aerobic exercise in Parkinson's disease: a double-blind, randomised controlled trial. Lancet Neurol. 2019;18(11):998-1008.", pmid: "31521532", doi: "10.1016/S1474-4422(19)30285-6", type: "rct", year: 2019 },
    { id: "r11", citation: "Schenkman M, Moore CG, Kohrt WM, et al. Effect of High-Intensity Treadmill Exercise on Motor Symptoms in Patients With De Novo Parkinson Disease: A Phase 2 Randomized Clinical Trial. JAMA Neurol. 2018;75(2):219-226.", pmid: "29228079", doi: "10.1001/jamaneurol.2017.3517", type: "rct", year: 2018 },
    { id: "r12", citation: "Li F, Harmer P, Fitzgerald K, et al. Tai chi and postural stability in patients with Parkinson's disease. N Engl J Med. 2012;366(6):511-9.", pmid: "22316445", doi: "10.1056/NEJMoa1107911", type: "rct", year: 2012 },
    { id: "r13", citation: "Robinson AG, Dennett AM, Snowdon DA. Treadmill training may be an effective form of task-specific training for improving mobility in people with Parkinson's disease and multiple sclerosis: a systematic review and meta-analysis. Physiotherapy. 2019;105(2):174-186.", pmid: "30876717", doi: "10.1016/j.physio.2018.11.007", type: "meta-analysis", year: 2019 },
    { id: "r14", citation: "Nieuwboer A, Kwakkel G, Rochester L, et al. Cueing training in the home improves gait-related mobility in Parkinson's disease: the RESCUE trial. J Neurol Neurosurg Psychiatry. 2007;78(2):134-40.", pmid: "17229744", doi: "10.1136/jnnp.200X.097923", type: "rct", year: 2007 },
    { id: "r15", citation: "Nieuwboer A, Baker K, Willems AM, et al. The short-term effects of different cueing modalities on turn speed in people with Parkinson's disease. Neurorehabil Neural Repair. 2009;23(8):831-6.", pmid: "19491396", doi: "10.1177/1545968309337136", type: "rct", year: 2009 },
    { id: "r16", citation: "Ashburn A, Pickering R, McIntosh E, et al. Exercise- and strategy-based physiotherapy-delivered intervention for preventing repeat falls in people with Parkinson's: the PDSAFE RCT. Health Technol Assess. 2019;23(36):1-150.", pmid: "31339100", doi: "10.3310/hta23360", type: "rct", year: 2019 },
    { id: "r17", citation: "Lertxundi U, Isla A, Solinís MÁ, et al. Medication errors in Parkinson's disease inpatients in the Basque Country. Parkinsonism Relat Disord. 2017;36:57-62.", pmid: "28065403", doi: "10.1016/j.parkreldis.2016.12.028", type: "cohort", year: 2017 },
    { id: "r18", citation: "Nutt JG, Anderson VC, Peacock JH, et al. DBS and diathermy interaction induces severe CNS damage. Neurology. 2001;56(10):1384-6.", pmid: "11376192", doi: "10.1212/wnl.56.10.1384", type: "other", year: 2001 },
    { id: "r19", citation: "Azar J, Jaber Y, Ayyad M, et al. Parkinsonism-Hyperpyrexia Syndrome: A Case Series and Literature Review. Cureus. 2022;14(9):e29646.", pmid: "36320988", doi: "10.7759/cureus.29646", type: "other", year: 2022 }
  ],

  animation: {
    title: "How Parkinson's disease changes movement",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "parkinson-stand", root: { x: -60 } },
          { t: 1.0, pose: "parkinson-shuffle-r", root: { x: -46 } },
          { t: 2.0, pose: "parkinson-shuffle-l", root: { x: -32 } },
          { t: 3.0, pose: "parkinson-shuffle-r", root: { x: -20 } },
          { t: 4.2, pose: "freeze", root: { x: -14 } },
          { t: 6.6, pose: "freeze", root: { x: -13 } }
        ],
        highlights: [{ t: [4.2, 7], at: "footR" }],
        captions: [
          { t: 0, text: "A stooped posture and little arm swing are typical." },
          { t: 2.0, text: "Steps become short and shuffling." },
          { t: 4.2, text: "Freezing: the trunk keeps going while the feet seem stuck." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "The cause lies deep in the brain." }] },
      {
        type: "closeup", label: "Deep brain", duration: 9, scene: "brain-deep",
        actions: [
          { t: 0, do: "highlight", target: "substantiaNigra" },
          { t: 0.2, do: "camera", at: "midbrainCentre", zoom: 1.7, dur: 1.2 },
          { t: 0.4, do: "label", target: "substantiaNigra", at: "nigraLeft", text: "Makes dopamine" },
          { t: 2.2, do: "arrow", at: "striatumLeft", dir: 55, label: "Dopamine supply" },
          { t: 3.6, do: "atrophy", target: "substantiaNigra", amount: 0.8, dur: 1.5 },
          { t: 4.0, do: "label", target: "substantiaNigra", at: "nigraLeft", text: "Neurones are lost" },
          { t: 5.6, do: "highlight", target: "putamen" },
          { t: 5.8, do: "label", target: "putamen", at: "leftPutamen", text: "Short of dopamine" },
          { t: 7.2, do: "highlight", target: "caudate" }
        ],
        captions: [
          { t: 0, text: "The substantia nigra in the midbrain makes dopamine." },
          { t: 2.2, text: "Dopamine reaches the striatum, which helps run automatic movement." },
          { t: 3.6, text: "In Parkinson's disease these dopamine neurones are gradually lost." },
          { t: 5.6, text: "The striatum runs short and movement becomes small and slow." }
        ]
      },
      {
        type: "micro", label: "Dopamine", duration: 10, tissue: "dopamine-synapse",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "protein-clumping" }, { t: 3.2, stage: "neurone-loss" },
          { t: 5.0, stage: "dopamine-loss" }, { t: 6.6, stage: "levodopa" }, { t: 8.2, stage: "exercise-plasticity" }
        ],
        captions: [
          { t: 0, text: "Healthy neurones release dopamine into the striatum." },
          { t: 1.5, text: "Alpha-synuclein protein clumps inside vulnerable neurones." },
          { t: 3.2, text: "The neurones fail and are lost." },
          { t: 5.0, text: "Less dopamine reaches the target cells." },
          { t: 6.6, text: "Levodopa is converted to dopamine and eases symptoms; it does not stop the disease." },
          { t: 8.2, text: "Exercise improves movement and quality of life; new connections are shown mainly in animal studies." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N3" }
};
