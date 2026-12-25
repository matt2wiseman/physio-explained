export default {
  id: "hypoxic-brain-injury",
  name: "Hypoxic–ischaemic brain injury",
  shortName: "Hypoxic brain injury",
  aka: ["anoxic brain injury", "hypoxic brain injury", "HIBI", "HIE", "post-cardiac arrest brain injury", "anoxia", "hypoxic-ischaemic encephalopathy"],
  region: "brain",
  tissues: ["brain"],
  onset: "acute",
  mechanismType: ["vascular", "environmental", "metabolic"],
  populations: ["cardiac arrest survivors", "people after drowning, hanging or choking", "people after drug overdose with breathing failure", "children after respiratory or cardiac arrest"],
  sports: [],
  urgency: "emergency",
  summary: "Brain injury from too little oxygen or blood flow, most often after cardiac arrest. Survivors range from prolonged coma to subtle memory, fatigue and balance problems.",
  keyFacts: [
    { label: "Common cause", value: "Cardiac arrest; also drowning, hanging, choking and drug overdose" },
    { label: "Vulnerable areas", value: "Memory, basal ganglia and border-zone regions (clinical convention)" },
    { label: "Key test", value: "Bedside neurological examination plus, in coma, a multimodal prognosis assessment [r1]" },
    { label: "Hidden problems", value: "Memory, attention and executive difficulties are easily missed [r2]" },
    { label: "Typical recovery", value: "Very variable; in one study of children, cognitive gains continued after inpatient rehabilitation [r3]" }
  ],
  overview: "Hypoxic–ischaemic brain injury happens when the whole brain is starved of oxygen and blood flow. After cardiac arrest it is a leading cause of death and long-term neurological disability in survivors. There is a first hit when flow stops, then a second wave of injury over the following hours and days [r4].\n\nSurvivors differ enormously. Some remain in a prolonged disorder of consciousness. Many walk out of hospital with memory, concentration, fatigue and mood problems that are easy to miss, so physiotherapists need to screen beyond mobility [r2,r5].",

  epidemiology: {
    text: "A systematic review of out-of-hospital cardiac arrest survivors found reported rates of cognitive impairment from 6% to 100%, a sign of very mixed study quality. Memory problems were the most common, then attention and executive function, and three high-quality prospective studies found cognitive problems in about half of survivors [r2]. Physical, cognitive and emotional effects of cardiac arrest may linger for months or years [r5].",
    riskFactors: {
      intrinsic: ["Heart disease that predisposes to cardiac arrest (modifiable risk factors)", "Severe lung or neuromuscular disease with risk of respiratory failure"],
      extrinsic: ["Delay to bystander CPR and defibrillation (clinical convention)", "Drug overdose, especially with sedatives or opioids causing breathing failure", "Drowning, hanging, choking or carbon monoxide exposure"]
    }
  },

  mechanism: {
    summary: "Blood or oxygen supply to the whole brain fails. Neurones run out of energy within minutes. When circulation returns, reperfusion, poor microcirculation, low or very high oxygen, fever, carbon dioxide swings and swelling can add further damage [r4].",
    sequence: [
      "The heart stops or breathing fails, so oxygen delivery to the brain falls.",
      "Neurones quickly run out of energy and lose their ion gradients.",
      "Circulation or breathing is restored by CPR, defibrillation or ventilation.",
      "Over hours to days, secondary injury adds to the first hit [r4].",
      "Temperature, oxygen, carbon dioxide, blood pressure and seizures are controlled in intensive care [r1].",
      "The person wakes, or remains unconscious and has a prognosis assessment."
    ],
    variants: [
      { name: "Cardiac arrest", description: "Sudden loss of circulation: the usual cause in adults." },
      { name: "Respiratory or asphyxial", description: "Drowning, choking, hanging or overdose, where oxygen falls before the heart stops. In one paediatric rehabilitation cohort, children after respiratory arrest alone had better function than after cardiac arrest [r3]." },
      { name: "Delayed post-hypoxic leukoencephalopathy", description: "A rare relapse with widespread white-matter change after an apparent recovery [r6]." }
    ]
  },

  anatomy: {
    text: "The brain has high energy needs and no store of oxygen, so it depends on continuous flow. Regions with high demand or at the border between arterial territories suffer first: the hippocampus, basal ganglia, thalamus, cerebellum and watershed cortex (textbook pattern).",
    structures: [
      { name: "Hippocampus", role: "Forming new memories" },
      { name: "Basal ganglia and thalamus", role: "Movement control, tone and arousal" },
      { name: "Cerebellum", role: "Coordination and balance" },
      { name: "Watershed cortex", role: "Border zones between major arteries; involved in vision, shoulder and hip control" },
      { name: "White matter", role: "Connects brain areas" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The primary injury is the immediate loss of cerebral blood flow. The secondary injury follows in the hours and days after circulation returns, with reperfusion injury, microcirculatory dysfunction, impaired autoregulation, abnormal oxygen or carbon dioxide levels, fever, anaemia and oedema implicated [r4]. This is often called a two-hit model [r4].",
    structures: [
      { name: "Hippocampus", effect: "Memory loss" },
      { name: "Basal ganglia", effect: "Rigidity, dystonia or slowness" },
      { name: "Cerebellum", effect: "Ataxia and action myoclonus may be seen" },
      { name: "Cortex", effect: "Visual, language and planning problems; severe injury causes coma" }
    ],
    muscles: [
      { name: "Limb and trunk muscles", effect: "Tone change, spasticity or dystonia, with contracture risk in severe injury" },
      { name: "Antigravity muscles", effect: "Weakness and wasting after intensive care" },
      { name: "Muscles affected by myoclonus", effect: "Sudden jerks, worse with movement in the chronic (Lance–Adams) form, can be significantly disabling [r7]" },
      { name: "Respiratory muscles", effect: "Weakness after ventilation and poor cough" }
    ],
    cellular: [
      { phase: "Energy failure", timing: "Minutes", description: "No oxygen or glucose means ion pumps fail." },
      { phase: "Excitotoxicity", timing: "Minutes to hours", description: "Glutamate and calcium overload damage neurones." },
      { phase: "Reperfusion and secondary injury", timing: "Hours to days", description: "Microcirculatory failure, oedema and metabolic disturbance [r4]." },
      { phase: "Reorganisation", timing: "Weeks to months and beyond", description: "Surviving networks adapt; delayed white-matter injury is rare [r6]." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "The heart condition that caused the arrest, and recovery from it, limit exercise; a defibrillator may be implanted." },
      { system: "Cognition and emotion", effect: "Memory, attention and executive problems, anxiety and depression affect daily life and rehabilitation [r2,r8]." },
      { system: "Autonomic", effect: "Severe acquired brain injury can cause paroxysmal sympathetic hyperactivity with fast heart rate, sweating and posturing [r9]." },
      { system: "Musculoskeletal and chest wall", effect: "CPR can leave painful rib or sternum injuries that limit cough and exercise (clinical convention)." }
    ]
  },

  grading: {
    system: "Cerebral Performance Category (CPC), used in resuscitation research",
    grades: [
      { grade: "CPC 1–2", description: "Good cerebral performance to moderate disability (independent). Counted as a good outcome [r10]." },
      { grade: "CPC 3", description: "Severe disability, dependent for daily support (standard scale definition)." },
      { grade: "CPC 4–5", description: "Coma or vegetative state, and death (standard scale definition)." }
    ]
  },

  timeframes: {
    summary: "Phases overlap. Early prognosis is uncertain, and unconscious people need multimodal assessment rather than a single sign [r1,r10].",
    healing: [
      { phase: "Intensive care", startDay: 0, endDay: 7, description: "Organ support, temperature and seizure control, early prognosis assessment (typical range)" },
      { phase: "Emergence and acute ward", startDay: 3, endDay: 30, description: "Arousal, confusion, mobility and cardiac work-up (illustrative)" },
      { phase: "Inpatient rehabilitation", startDay: 14, endDay: 120, description: "Task practice and cognitive support (illustrative)" },
      { phase: "Community recovery", startDay: 60, endDay: 365, description: "Fitness, fatigue, mood and participation" }
    ],
    milestones: [
      { label: "Cognitive and emotional screen", day: 14, note: "Screen before discharge and again at follow-up (illustrative day)" },
      { label: "3-month review", day: 90, note: "A follow-up intervention improved return to work at 3 months [r8]" },
      { label: "12-month review", day: 365, note: "Quality of life measured at one year in the same trial [r8]" }
    ],
    returnToSport: "Depends on the cardiac cause and brain recovery. Cardiology clearance first; driving follows local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Memory loss and difficulty concentrating", "Fatigue", "Anxiety or low mood, including fear of another arrest", "Chest wall pain after CPR"],
    signs: ["Coma or disorder of consciousness in severe cases", "Myoclonus, rigidity, dystonia or ataxia", "Visual or planning difficulties", "Balance loss and reduced exercise tolerance"]
  },

  assessment: {
    subjective: ["Cause and duration of arrest, time to CPR and circulation, if known", "Cardiac diagnosis, device (ICD or pacemaker), medicines and activity orders", "Family report of memory, behaviour and premorbid function", "Fatigue, sleep, mood and fear of exertion", "Goals, home, work and driving"],
    observation: ["Arousal and attention", "Myoclonus at rest and on movement", "Posture, tone and spontaneous movement", "Sweating, breathing pattern, colour and pain behaviour"],
    palpation: ["Chest wall tenderness and expansion after CPR", "Calf and device wound checks", "Muscle tone and soft tissue length"],
    rangeOfMotion: ["Ankle, hip, knee, elbow and hand range in low-arousal or spastic limbs", "Shoulder range on the side of a new device, within cardiology limits"],
    strength: ["Functional strength: sit-to-stand, step-up, bridging", "Manual muscle testing or dynamometry once commands are followed"],
    neuro: ["Tone, reflexes and involuntary movements", "Coordination, gait, visual fields and visual attention", "Swallow screen status"],
    functional: ["Bed mobility, transfers and gait with assistance level", "6 minute walk with heart rate, rhythm, SpO2 and RPE when cleared", "Dual-task and real-life tasks to expose planning problems"],
    specialTests: [
      { name: "Coma Recovery Scale-Revised", purpose: "Serial assessment of consciousness", procedure: "Structured sensory, motor and communication items, repeated with arousal optimised.", positive: "Reproducible purposeful responses suggest minimal consciousness.", refs: ["r11"] },
      { name: "Cognitive screen", purpose: "Detects memory and executive problems", procedure: "A brief validated screen (such as the Montreal Cognitive Assessment) with occupational therapy or psychology follow-up.", positive: "Scores below the tool's cut-off, or functional concern, prompt formal assessment.", refs: [] },
      { name: "PSH Assessment Measure", purpose: "Identifies autonomic storming", procedure: "Score episode severity and likelihood using the published tool.", positive: "Scores consistent with paroxysmal sympathetic hyperactivity.", refs: ["r9"] }
    ],
    clinicalRules: [{ name: "Multimodal prognosis", description: "In comatose survivors, the team combines examination, EEG, biomarkers and imaging; do not give prognosis from a single finding [r1,r10]." }],
    outcomeMeasures: [
      { name: "6 minute walk test", use: "Endurance once cardiology allows" },
      { name: "Berg Balance Scale", use: "Balance with assistance" },
      { name: "Hospital Anxiety and Depression Scale", use: "Emotional state; used in the follow-up trial [r8]" },
      { name: "SF-36", use: "Health-related quality of life [r8]" }
    ],
    imaging: [
      { modality: "MRI brain", indication: "Prognosis in coma and unexplained deficits", findings: "Diffusion changes in cortex and deep grey matter; a normal MRI at 72–168 hours was studied as a favourable sign [r10]" },
      { modality: "EEG", indication: "Seizures, myoclonus and prognosis", findings: "Epileptiform activity or background patterns" },
      { modality: "ECG, echocardiogram, cardiac investigations", indication: "Cause of arrest and exercise safety", findings: "Rhythm, function and ischaemia" }
    ]
  },

  differentials: [
    { name: "Ischaemic stroke", id: "ischaemic-stroke", distinguishing: "Focal deficit in one arterial territory" },
    { name: "Traumatic brain injury", id: "traumatic-brain-injury", distinguishing: "Head trauma history; can coexist after a collapse" },
    { name: "Delirium", id: "delirium", distinguishing: "Fluctuating attention from infection, drugs or metabolic causes" },
    { name: "Meningitis and encephalitis", id: "meningitis-encephalitis", distinguishing: "Fever, headache and infective or immune features" },
    { name: "Epilepsy or non-convulsive status", id: "epilepsy", distinguishing: "EEG shows seizure activity" },
    { name: "Post-intensive care syndrome", id: "post-intensive-care-syndrome", distinguishing: "Weakness and cognitive problems after critical illness; often overlaps" }
  ],
  redFlags: [
    "Chest pain, syncope, palpitations or a defibrillator shock: stop and call an ambulance or rapid response team",
    "New drop in consciousness, new focal sign or seizure: urgent medical review",
    "New decline days to weeks after good recovery: consider delayed leukoencephalopathy and refer urgently [r6]",
    "Painful swollen calf or sudden breathlessness: urgent review for venous thromboembolism",
    "Suicidal thoughts, particularly after self-harm or overdose: escalate immediately"
  ],

  management: {
    principles: "Intensive care aims to limit secondary injury [r1]. Rehabilitation is interdisciplinary and matched to arousal, cognition, heart status and fatigue. Direct evidence is weak, so use task practice and fitness training with careful monitoring, and involve family with memory supports.",
    medical: [
      { name: "Post-resuscitation intensive care", description: "Oxygen and ventilation targets, blood pressure support, coronary reperfusion, seizure and temperature control, then prognosis assessment, as set out in European guidance.", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Routine hypothermia at 33°C rather than normothermia with fever treatment", description: "In a trial of comatose adults after out-of-hospital arrest, 33°C did not reduce death by 6 months and caused more haemodynamically significant arrhythmia.", evidence: "strong", recommendation: "not-recommended", refs: ["r12"] },
      { name: "Myoclonus and seizure medicines", description: "Treatment differs for early and chronic post-hypoxic myoclonus [r7]. Sedating effects matter for sessions.", evidence: "very-limited", recommendation: "consider", refs: ["r7"] },
      { name: "Cardiac device and secondary prevention", description: "ICD, revascularisation and medicines as indicated; beta-blockers lower exercise heart rate.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Early mobility and task-specific training", description: "Positioning, sitting, standing, walking and real tasks, progressed by arousal and stability. Evidence specific to this injury is very low quality.", evidence: "very-limited", recommendation: "recommended", refs: ["r13"] },
      { name: "Exercise-based cardiac rehabilitation", description: "Supervised, monitored exercise after cardiology clearance. Two small observational studies found it safe in arrest survivors; benefit is unproven.", evidence: "very-limited", recommendation: "consider", refs: ["r13"] },
      { name: "Screening and follow-up for cognition and emotion", description: "A brief early neurologically focused follow-up (information, support, self-management, referral) improved some quality-of-life, mood and 3-month return-to-work outcomes, not societal participation.", evidence: "moderate", recommendation: "recommended", refs: ["r8"] },
      { name: "Fatigue and activity pacing with memory aids", description: "Written routines, calendars, rests and graded activity agreed with the person.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Routine stretching to prevent contracture", description: "Across neurological conditions, stretch did not have clinically important effects on joint range.", evidence: "strong", recommendation: "not-recommended", refs: ["r14"] }
    ],
    education: [
      "Memory, tiredness and mood changes are common after cardiac arrest and help is available",
      "Recovery can continue after discharge",
      "Know your heart symptoms and what to do, including after a device shock",
      "Family support and written reminders make practice easier"
    ]
  },

  rehab: {
    overview: "Progress by consciousness, cardiac stability and cognition. Use RPE and prescribed heart-rate limits; with beta-blockers, rely on RPE and the talk test. Teach in short, repeated, errorless steps when memory is poor.",
    stages: [
      {
        name: "Intensive care",
        timeframe: "Once stable",
        goals: ["Protect skin, chest and joints", "Support arousal", "Begin upright tolerance"],
        precautions: ["Orders for temperature, blood pressure and sedation", "Chest wall pain; lines and recent access sites"],
        exercises: [
          { name: "Positioning and turns", dosage: "Per unit protocol (clinical convention)", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Gentle range and sensory engagement with family voice", dosage: "Daily, short bouts (clinical convention)" },
          { name: "Sitting at the edge of the bed", dosage: "2–10 minutes daily with help (clinical convention)", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Stable observations in sitting", "No ongoing arrhythmia or seizures"]
      },
      {
        name: "Ward and inpatient rehabilitation",
        timeframe: "Weeks to months",
        goals: ["Safe transfers and walking", "Practise daily tasks with memory support", "Build tolerance"],
        precautions: ["Cardiology exercise orders", "Device wound and arm limits", "Myoclonus and falls"],
        exercises: [
          { name: "Sit-to-stand", dosage: "2–3 × 8–10 daily (clinical convention)", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Walking practice", dosage: "Build to 20–30 minutes total at RPE 11–13 on the Borg 6–20 scale (clinical convention)", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Standing balance and reaching", dosage: "3 × 10 each direction with support nearby", figure: { pose: "ex-reach-forward", view: "lateral" } },
          { name: "Seated task practice", dosage: "Many repetitions, same order each time", figure: { pose: "ex-task-reach", view: "lateral", props: ["chair", "table", "cup"] } }
        ],
        progressionCriteria: ["Stable heart rate, rhythm and symptoms with activity", "Recalls key safety steps with cues"]
      },
      {
        name: "Cardiac and community rehabilitation",
        timeframe: "Months",
        goals: ["Aerobic and strength fitness", "Confidence in exertion", "Home and community mobility"],
        precautions: ["Cardiac rehabilitation entry criteria", "Keep a safety margin below the ICD therapy heart-rate threshold, as set by cardiology (often 10–20 beats a minute; clinical convention)"],
        exercises: [
          { name: "Stationary cycling", dosage: "20–30 minutes, 3 days a week, moderate RPE (clinical convention)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Resistance training", dosage: "1–3 × 10–15, 2 days a week (clinical convention)", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Tandem and obstacle walking", dosage: "10 minutes, 3 days a week", figure: { pose: "ex-tandem-walk", view: "lateral" } }
        ],
        progressionCriteria: ["Completes sessions without cardiac symptoms", "Uses a written plan independently or with family"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Regular activity", "Return to roles", "Monitor mood, memory and fatigue"],
        precautions: ["Review driving under local licensing rules"],
        exercises: [
          { name: "Brisk walking", dosage: "Build towards 150 minutes a week if cleared (public health convention)", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Home strength routine", dosage: "2 days a week", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Planned rest and activity diary", dosage: "Daily, reviewed weekly" }
        ],
        progressionCriteria: ["Stable routine for several weeks", "Knows when to seek review"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cardiology clearance for the underlying cause and any device", "Safe balance and judgement", "Stable response to graded exercise", "Supervision plan if memory is impaired"],
    tests: ["Cardiac exercise test", "6 minute walk test"]
  },
  prognosis: "Prognosis ranges from full independence to death or prolonged unconsciousness. In unconscious survivors, adding favourable predictors to the 2021 European algorithm reduced uncertainty in a pooled analysis of 3,388 patients [r10]. In prolonged disorders of consciousness, a non-traumatic cause is associated with a less favourable outcome than a traumatic one [r11]. Motor skills on admission to rehabilitation predicted outcome in a cohort that included anoxia [r15].",
  prevention: ["Early CPR and defibrillation", "Cardiovascular risk management and device therapy where indicated", "Water safety, choking first aid and overdose prevention including naloxone (public health convention)"],
  clinicalPearls: [
    "A person who walks and talks well can still fail to remember yesterday's session: check carry-over",
    "Ask about fear of exertion; reassurance with monitoring unlocks activity",
    "Look at vision and visual attention when someone bumps into things",
    "Protect the sternum and ribs when teaching transfers soon after CPR"
  ],
  related: ["traumatic-brain-injury", "post-intensive-care-syndrome", "icu-acquired-weakness", "delirium", "ischaemic-stroke"],

  safety: {
    beforeTreatment: ["Read cardiology and ICU orders: heart-rate, blood pressure, SpO2 and activity limits", "Check rhythm, observations, temperature, glucose and sedation", "Check for ICD or pacemaker, new wounds, femoral or arterial access sites, lines and anticoagulation", "Check seizure and myoclonus history and swallow status", "Tracheostomy, if present: check tube, cuff, ties and emergency airway equipment (clinical convention)", "After hanging, diving, near-drowning with a possible fall or other trauma, confirm the neck and spine are cleared before moving (clinical convention)", "After self-harm or overdose, check the current suicide risk plan before the session (clinical convention)", "After a long time collapsed, check for pressure injuries, a tense painful limb (compartment syndrome) and rhabdomyolysis (clinical convention)"],
    stopCriteria: ["Chest pain, new arrhythmia, syncope or an ICD shock: stop and call the rapid response team or an ambulance", "SpO2, blood pressure or heart rate outside ordered limits (follow local policy)", "New neurological change, seizure or a marked increase in myoclonus", "Bleeding or swelling at a femoral or wrist access site: apply pressure and call for help (clinical convention)", "Severe breathlessness, pallor or unusual distress (clinical convention)"],
    precautions: ["Follow device-arm and sternal or rib precautions as ordered", "CPR can fracture ribs or the sternum: check before percussion, vibrations or manual hyperinflation and before pulling on the arms (clinical convention)", "Where self-harm is a risk, do not leave exercise bands, cords or other ligature risks with the person (clinical convention)", "Falls precautions for myoclonus and ataxia", "Repeat safety instructions; do not rely on recall"]
  },

  references: [
    { id: "r1", citation: "Nolan JP, Sandroni C, Cariou A, et al. European Resuscitation Council and European Society of Intensive Care Medicine Guidelines 2025 Post-Resuscitation Care. Resuscitation. 2025;215 Suppl 1:110809.", pmid: "41117575", doi: "10.1016/j.resuscitation.2025.110809", type: "clinical-practice-guideline", year: 2025 },
    { id: "r2", citation: "Moulaert VR, Verbunt JA, van Heugten CM, et al. Cognitive impairments in survivors of out-of-hospital cardiac arrest: a systematic review. Resuscitation. 2009;80(3):297-305.", pmid: "19117659", doi: "10.1016/j.resuscitation.2008.10.034", type: "systematic-review", year: 2009 },
    { id: "r3", citation: "Gray JM, Kramer ME, Suskauer SJ, et al. Functional Recovery During Inpatient Rehabilitation in Children With Anoxic or Hypoxic Brain Injury. Arch Phys Med Rehabil. 2023;104(6):918-924.", pmid: "36758714", doi: "10.1016/j.apmr.2023.01.018", type: "cohort", year: 2023 },
    { id: "r4", citation: "Sekhon MS, Ainslie PN, Griesdale DE. Clinical pathophysiology of hypoxic ischemic brain injury after cardiac arrest: a \"two-hit\" model. Crit Care. 2017;21(1):90.", pmid: "28403909", doi: "10.1186/s13054-017-1670-9", type: "narrative-review", year: 2017 },
    { id: "r5", citation: "Sawyer KN, Camp-Rogers TR, Kotini-Shah P, et al. Sudden Cardiac Arrest Survivorship: A Scientific Statement From the American Heart Association. Circulation. 2020;141(12):e654-e685.", pmid: "32078390", doi: "10.1161/CIR.0000000000000747", type: "consensus-statement", year: 2020 },
    { id: "r6", citation: "Zamora CA, Nauen D, Hynecek R, et al. Delayed posthypoxic leukoencephalopathy: a case series and review of the literature. Brain Behav. 2015;5(8):e00364.", pmid: "26357591", doi: "10.1002/brb3.364", type: "other", year: 2015 },
    { id: "r7", citation: "Gupta HV, Caviness JN. Post-hypoxic Myoclonus: Current Concepts, Neurophysiology, and Treatment. Tremor Other Hyperkinet Mov (N Y). 2016;6:409.", pmid: "27708982", doi: "10.7916/D89C6XM4", type: "narrative-review", year: 2016 },
    { id: "r8", citation: "Moulaert VR, van Heugten CM, Winkens B, et al. Early neurologically-focused follow-up after cardiac arrest improves quality of life at one year: A randomised controlled trial. Int J Cardiol. 2015;193:8-16.", pmid: "26005166", doi: "10.1016/j.ijcard.2015.04.229", type: "rct", year: 2015 },
    { id: "r9", citation: "Baguley IJ, Perkes IE, Fernandez-Ortega JF, et al. Paroxysmal sympathetic hyperactivity after acquired brain injury: consensus on conceptual definition, nomenclature, and diagnostic criteria. J Neurotrauma. 2014;31(17):1515-20.", pmid: "24731076", doi: "10.1089/neu.2013.3301", type: "consensus-statement", year: 2014 },
    { id: "r10", citation: "Lagebrant A, Sandroni C, Nolan JP, et al. Prediction of good functional outcome decreases diagnostic uncertainty in unconscious survivors after out-of-hospital cardiac arrest. Resuscitation. 2025;214:110686.", pmid: "40533052", doi: "10.1016/j.resuscitation.2025.110686", type: "cohort", year: 2025 },
    { id: "r11", citation: "Giacino JT, Katz DI, Schiff ND, et al. Practice guideline update recommendations summary: Disorders of consciousness. Neurology. 2018;91(10):450-460.", pmid: "30089618", doi: "10.1212/WNL.0000000000005926", type: "clinical-practice-guideline", year: 2018 },
    { id: "r12", citation: "Dankiewicz J, Cronberg T, Lilja G, et al. Hypothermia versus Normothermia after Out-of-Hospital Cardiac Arrest. N Engl J Med. 2021;384(24):2283-2294.", pmid: "34133859", doi: "10.1056/NEJMoa2100591", type: "rct", year: 2021 },
    { id: "r13", citation: "Joshi VL, Christensen J, Lejsgaard E, et al. Effectiveness of rehabilitation interventions on the secondary consequences of surviving a cardiac arrest: a systematic review and meta-analysis. BMJ Open. 2021;11(9):e047251.", pmid: "34475160", doi: "10.1136/bmjopen-2020-047251", type: "systematic-review", year: 2021 },
    { id: "r14", citation: "Harvey LA, Katalinic OM, Herbert RD, et al. Stretch for the treatment and prevention of contracture: an abridged republication of a Cochrane Systematic Review. J Physiother. 2017;63(2):67-75.", pmid: "28433236", doi: "10.1016/j.jphys.2017.02.014", type: "systematic-review", year: 2017 },
    { id: "r15", citation: "Gunn S, Burgess GH. Factors predicting rehabilitation outcomes after severe acquired brain injury in trauma, stroke and anoxia populations: A cohort study. Neuropsychol Rehabil. 2022;32(2):179-210.", pmid: "32880210", doi: "10.1080/09602011.2020.1810077", type: "cohort", year: 2022 }
  ],

  animation: {
    title: "How the brain is starved of oxygen",
    phases: [
      { type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "person", pose: "stand" },
          { t: 1.6, actor: "person", pose: "chest-clutch" },
          { t: 2.8, actor: "person", pose: "faint" },
          { t: 4, actor: "person", pose: "collapse", ease: "in" },
          { t: 6, actor: "person", pose: "collapse" }
        ],
        highlights: [{ t: [1.6, 4], at: "chest" }, { t: [4, 6], at: "head" }],
        captions: [
          { t: 0, text: "One common cause is cardiac arrest." },
          { t: 2.8, text: "The heart stops pumping and the person collapses, unresponsive." },
          { t: 4.2, text: "Call an ambulance, start CPR and use a defibrillator." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Without blood flow, the whole brain is short of oxygen." }] },
      { type: "closeup", label: "Vulnerable areas", duration: 10, scene: "brain-deep",
        actions: [
          { t: 0, do: "highlight", target: "middleCerebralArteries" },
          { t: 0.2, do: "camera", at: "midbrainCentre", zoom: 1.35, dur: 1.2 },
          { t: 0.4, do: "label", target: "middleCerebralArteries", text: "Flow stops" },
          { t: 2, do: "infarct", target: "hippocampus", at: "hippocampusLeft", amount: 0.7, radius: 0.9 },
          { t: 2, do: "infarct", target: "hippocampus", at: "hippocampusRight", amount: 0.7, radius: 0.9 },
          { t: 2.4, do: "label", target: "hippocampus", at: "hippocampusLeft", text: "Memory centre" },
          { t: 3.8, do: "infarct", target: "putamen", at: "leftPutamen", amount: 0.5, radius: 0.9 },
          { t: 3.8, do: "infarct", target: "putamen", at: "striatumRight", amount: 0.5, radius: 0.9 },
          { t: 4.2, do: "label", target: "putamen", at: "leftPutamen", text: "Movement control" },
          { t: 5.2, do: "camera", zoom: 1, dur: 1 },
          { t: 5.6, do: "infarct", target: "cortex", at: "watershedLeft", amount: 0.5 },
          { t: 5.6, do: "infarct", target: "cortex", at: "watershedRight", amount: 0.5 },
          { t: 6, do: "label", target: "cortex", at: "watershedLeft", text: "Border zones" },
          { t: 8, do: "oedema", target: "whiteMatter", amount: 0.5 }
        ],
        captions: [
          { t: 0, text: "The arteries stop delivering oxygen to both sides of the brain." },
          { t: 2, text: "The hippocampus, which makes new memories, is especially vulnerable." },
          { t: 3.8, text: "Deep movement centres can be damaged too." },
          { t: 5.6, text: "Border zones between arteries are at risk." },
          { t: 8, text: "After circulation returns, a second wave of injury can follow." }
        ] },
      { type: "micro", label: "Cells and repair", duration: 10, tissue: "brain-ischaemia",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "energy-failure" }, { t: 3.2, stage: "excitotoxicity" },
          { t: 5, stage: "infarct-core" }, { t: 6.8, stage: "inflammation" }, { t: 8.2, stage: "plasticity" }
        ],
        captions: [
          { t: 0, text: "Neurones need a constant supply of oxygen and glucose." },
          { t: 1.5, text: "Energy runs out and ion balance fails." },
          { t: 3.2, text: "Excess glutamate and calcium damage cells." },
          { t: 5, text: "The worst-affected cells die, and returning flow can add further injury." },
          { t: 6.8, text: "Inflammation and swelling follow." },
          { t: 8.2, text: "Surviving networks can adapt with practice and support." }
        ] }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N2" }
};
