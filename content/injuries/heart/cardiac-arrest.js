export default {
  id: "cardiac-arrest",
  name: "Cardiac arrest: recovery and rehabilitation",
  shortName: "Cardiac arrest recovery",
  aka: ["sudden cardiac arrest", "out-of-hospital cardiac arrest", "OHCA", "in-hospital cardiac arrest", "post-cardiac arrest syndrome", "resuscitated cardiac death", "hypoxic brain injury after arrest"],
  region: "heart",
  tissues: ["heart", "brain", "bone"],
  onset: "acute",
  mechanismType: ["vascular", "genetic", "metabolic"],
  populations: ["older adults", "people with coronary disease or heart muscle disease", "young people with inherited rhythm or muscle conditions"],
  sports: [],
  urgency: "emergency",
  summary: "The heart suddenly stops pumping. Survivors may have brain, chest wall, heart and emotional effects, so rehabilitation covers thinking, fatigue and confidence as well as fitness.",
  keyFacts: [
    { label: "Survival", value: "About 8.8% survive to hospital discharge after out-of-hospital arrest treated with CPR (global pooled)" },
    { label: "Thinking problems", value: "Common; 59% of tested survivors at 6 months in one trial of people comatose on admission" },
    { label: "Fatigue", value: "29% of survivors 1–5 years later in a Danish survey" },
    { label: "First action", value: "Call an ambulance or arrest team, start CPR, use a defibrillator" },
    { label: "Screen", value: "Cognition, mood, fatigue and function, not only the heart" }
  ],
  overview: "Cardiac arrest is the sudden loss of effective pumping, so blood stops reaching the brain and organs. It is fatal without immediate CPR and, for shockable rhythms, defibrillation. After the heart restarts, a **post-cardiac arrest syndrome** of brain injury, weak heart muscle, whole-body reperfusion effects and the original cause needs intensive care [r1].\n\nSurvivorship is the next task. Physical, cognitive and emotional effects may linger for months or years, and patients and caregivers need planned rehabilitation [r2]. The physiotherapist works from ICU to the community, often alongside occupational therapy, psychology and cardiac rehabilitation.",

  epidemiology: {
    text: "In a meta-analysis of 141 studies of out-of-hospital arrest treated with CPR, pooled return of circulation was 29.7%, survival to discharge 8.8% and one-year survival 7.7%; survival was higher with witnessed arrest and bystander CPR, and has improved over time [r3]. Survival differs widely between places, so local figures matter.",
    riskFactors: {
      intrinsic: [
        "Coronary artery disease and previous heart attack",
        "Cardiomyopathy or heart failure",
        "Inherited rhythm disorders, especially in younger people",
        "Older age"
      ],
      extrinsic: [
        "Smoking, high blood pressure and diabetes (modifiable)",
        "Drug toxicity and electrolyte disturbance",
        "Hypoxia from drowning, choking or respiratory failure",
        "Delay to CPR and defibrillation [r3]"
      ]
    }
  },

  mechanism: {
    summary: "Most adult arrests start in the heart, often a dangerous rhythm (ventricular fibrillation or tachycardia) during heart attack or with diseased muscle. Others are non-shockable (asystole or pulseless electrical activity), often from hypoxia, blood loss or clot.",
    sequence: [
      "A trigger such as a blocked coronary artery destabilises the rhythm.",
      "The ventricles quiver or stop and output ceases.",
      "The person collapses, becomes unresponsive and stops breathing normally; brief jerking or gasping may occur.",
      "Brain cells run out of oxygen and energy within minutes.",
      "CPR gives partial flow; a shock or treatment of the cause restores circulation.",
      "Reperfusion brings inflammation, weak heart muscle and further brain injury over hours to days."
    ],
    variants: [
      { name: "Shockable rhythm", description: "Ventricular fibrillation or pulseless ventricular tachycardia; defibrillation is the key treatment." },
      { name: "Non-shockable rhythm", description: "Asystole or pulseless electrical activity; treat the underlying cause." },
      { name: "In-hospital arrest", description: "Often follows deterioration from illness, with earlier recognition possible." },
      { name: "Exercise-related arrest", description: "May be the first sign of coronary, muscle or inherited disease." }
    ]
  },

  anatomy: {
    text: "The heart's conduction system times each beat so the ventricles contract together. The brain has little energy store and depends on continuous flow; some regions are especially vulnerable to lack of oxygen. The ribs and sternum take the force of chest compressions.",
    structures: [
      { name: "Left ventricle", role: "Pumps blood to brain and body" },
      { name: "Coronary arteries", role: "Feed the heart muscle" },
      { name: "Conduction system", role: "Coordinates the rhythm" },
      { name: "Hippocampus, cortex, basal ganglia and cerebellum", role: "Memory, attention, movement and balance; sensitive to hypoxia" },
      { name: "Ribs and sternum", role: "Protect the heart and lungs and move with breathing" }
    ]
  },

  pathophysiology: {
    tissueDamage: "With no flow, cells lose energy, ion pumps fail and excitatory chemicals build up. When flow returns, oxidative stress and inflammation add further injury. Heart muscle is often stunned and may recover over days, while infarcted muscle scars.\n\nCompressions commonly injure the chest wall. In a retrospective study of non-survivors who had manual CPR, anterolateral rib fractures were seen in 88.9% and sternal fractures in 56.7% [r4]; rates in survivors may differ. A meta-analysis found mechanical compression devices caused more injuries overall than manual CPR but no more life-threatening ones [r5].",
    structures: [
      { name: "Brain", effect: "Hypoxic–ischaemic injury affecting memory, attention, movement or consciousness" },
      { name: "Heart", effect: "Stunning, infarction, heart failure and recurrent arrhythmia" },
      { name: "Ribs, sternum and lungs", effect: "Fractures, pain, pneumothorax, contusion and aspiration pneumonia" },
      { name: "Kidneys and liver", effect: "Ischaemic injury" }
    ],
    muscles: [
      { name: "All skeletal muscles", effect: "Wasting and ICU-acquired weakness after ventilation and bed rest" },
      { name: "Respiratory muscles", effect: "Weakness and pain-limited breathing and cough" },
      { name: "Limb muscles with brain injury", effect: "Myoclonus, spasticity, ataxia or incoordination" }
    ],
    cellular: [
      { phase: "No flow and low flow", timing: "Minutes", description: "Energy failure and ion shifts." },
      { phase: "Reperfusion", timing: "Hours to days", description: "Oxidative stress, inflammation and swelling." },
      { phase: "Cell death or recovery", timing: "Days to weeks", description: "Vulnerable neurones die; stunned heart muscle recovers." },
      { phase: "Adaptation", timing: "Months", description: "Brain plasticity and reconditioning." }
    ],
    systems: [
      { system: "Nervous", effect: "Cognitive impairment was found in 59% of tested survivors at 6 months in the TTM2 trial population, mostly mild [r6]; an earlier trial found it was also common in matched heart attack patients without arrest [r7]." },
      { system: "Cardiovascular", effect: "Reduced pumping, arrhythmia risk, implanted defibrillator in many." },
      { system: "Respiratory", effect: "Aspiration, ventilator weaning, chest wall pain." },
      { system: "Psychological", effect: "Fatigue, anxiety and depression in 29%, 20% and 15% of survey respondents 1–5 years later [r8]." },
      { system: "Social", effect: "Limits in pre-arrest roles were common at 6 months (about 40%) [r6]." }
    ]
  },

  grading: {
    system: "No single severity grade for recovery. Outcome is often described with the Cerebral Performance Category (CPC) or Glasgow Outcome Scale Extended (GOSE).",
    grades: [
      { grade: "CPC 1", description: "Good cerebral performance; may have mild deficits" },
      { grade: "CPC 2", description: "Moderate disability; independent in daily activities" },
      { grade: "CPC 3", description: "Severe disability; dependent" },
      { grade: "CPC 4–5", description: "Unresponsive wakefulness or death" }
    ]
  },

  timeframes: {
    summary: "Most neurological recovery happens early, but fatigue and emotional problems can persist for years [r8]. Days are typical clinical ranges.",
    healing: [
      { phase: "Intensive care", startDay: 0, endDay: 10, description: "Organ support, waking, prognostic assessment" },
      { phase: "Ward", startDay: 5, endDay: 28, description: "Mobility, cognition, device or revascularisation" },
      { phase: "Early outpatient", startDay: 21, endDay: 120, description: "Cardiac and, if needed, neurological rehabilitation" },
      { phase: "Long-term adjustment", startDay: 90, endDay: 365, description: "Roles, work, fatigue and mood" }
    ],
    milestones: [
      { label: "First sitting out once stable", day: 4, note: "Clinical convention; varies greatly" },
      { label: "Cognitive and mood screen before discharge", day: 14 },
      { label: "Follow-up screen", day: 90 },
      { label: "One-year review", day: 365 }
    ],
    returnToSport: "Depends on the cause, heart function, rhythm device and brain recovery, decided with cardiology; often months. Driving restrictions apply: follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: [
      "No memory of the event and short-term memory gaps",
      "Chest wall pain with breathing, coughing or moving",
      "Fatigue out of proportion to activity",
      "Fear of another arrest or of exertion",
      "Poor concentration, irritability, low mood"
    ],
    signs: [
      "At the arrest: unresponsive, not breathing normally",
      "Later: reduced attention or memory on testing",
      "Tender ribs or sternum, shallow breathing",
      "Weakness, ataxia, action-induced jerks (myoclonus) after hypoxia"
    ]
  },

  assessment: {
    subjective: [
      "Cause, rhythm, down time if known, treatment (stents, surgery, device)",
      "Pre-arrest function, work, home and driving",
      "Chest pain: site, mechanical or cardiac in character",
      "Memory, concentration, fatigue, sleep, mood; family member's view",
      "Palpitations, faintness, shocks from a defibrillator"
    ],
    observation: ["Alertness, orientation, ability to follow two-step commands", "Breathing pattern, cough and pain behaviour", "Wounds, lines, device site"],
    palpation: ["Pulse rate and rhythm", "Gentle palpation of ribs and sternum for pain or step; do not spring the chest", "Calf swelling"],
    rangeOfMotion: ["Shoulder and thoracic movement within pain and device advice", "Ankle and hip range after long ICU stay"],
    strength: ["MRC sum score in ICU", "Sit-to-stand test", "Grip strength"],
    neuro: ["Cognitive screen (for example MoCA) with occupational therapy [r6]", "Tone, coordination, ataxia, myoclonus, balance, vision", "Delirium screen"],
    functional: ["Bed mobility, transfers and gait", "Six-minute walk test when cleared", "Balance measure such as Berg or Mini-BESTest"],
    specialTests: [
      { name: "Montreal Cognitive Assessment", purpose: "Screen cognition", procedure: "Brief scored test by a trained clinician when delirium has cleared.", positive: "Low score prompts fuller assessment; a normal screen does not exclude problems.", refs: ["r6"] },
      { name: "Symbol Digit Modalities Test", purpose: "Attention and mental speed", procedure: "Match symbols to digits against time.", positive: "Low score; in one trial impairment was associated with low physical activity at 6 months [r9].", refs: ["r9"] },
      { name: "Hospital Anxiety and Depression Scale", purpose: "Screen mood", procedure: "14-item questionnaire.", positive: "Raised score prompts referral.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Modified Fatigue Impact Scale", use: "Fatigue impact [r8]" },
      { name: "WHODAS 2.0", use: "Disability [r8]" },
      { name: "GOSE", use: "Societal participation [r6]" },
      { name: "SF-36", use: "Quality of life [r10]" }
    ],
    imaging: [
      { modality: "ECG and telemetry", indication: "All survivors", findings: "Ischaemia, arrhythmia, conduction disease" },
      { modality: "Coronary angiography and echocardiogram", indication: "Find the cause and measure function", findings: "Blocked artery, ejection fraction" },
      { modality: "Chest X-ray or CT", indication: "Pain, breathlessness, low saturation", findings: "Rib or sternal fracture, pneumothorax, consolidation" },
      { modality: "EEG, CT or MRI brain and biomarkers", indication: "Persisting coma, seizures or prognosis", findings: "Extent of hypoxic injury; used together, never alone [r1]" }
    ]
  },

  differentials: [
    { name: "Vasovagal or orthostatic faint", id: "orthostatic-hypotension", distinguishing: "Brief, breathing and pulse maintained, rapid full recovery." },
    { name: "Seizure", distinguishing: "Arrest may look like a seizure at onset; if unresponsive and not breathing normally, treat as arrest." },
    { name: "Stroke", distinguishing: "Focal deficit; usually has a pulse." },
    { name: "Acute coronary syndrome without arrest", id: "acute-coronary-syndrome", distinguishing: "Chest pain, conscious with circulation." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "A cause of non-shockable arrest; breathlessness, clot risk." }
  ],
  redFlags: [
    "Unresponsive and not breathing normally: call for help or an ambulance, start CPR and attach a defibrillator.",
    "Chest pain at rest, fainting, new palpitations or breathlessness: stop and summon emergency help.",
    "A shock from an implanted defibrillator with symptoms, or repeated shocks: call an ambulance.",
    "A single shock with full, immediate recovery: stop, and contact the device clinic or cardiology the same day.",
    "New sudden breathlessness or one-sided chest pain after CPR: possible pneumothorax; urgent medical review.",
    "New abdominal or shoulder-tip pain, expanding bruising or falling haemoglobin after CPR, especially on anticoagulants: possible internal bleeding; urgent medical review.",
    "New neurological deficit, seizure or falling conscious level: rapid response.",
    "Thoughts of self-harm or severe distress: same-day mental health escalation."
  ],

  management: {
    principles: "Treat the cause and protect the brain in intensive care, then screen every survivor for physical, cognitive and emotional effects and match rehabilitation to findings [r1,r2]. Include family, who often notice changes first. Short, clear, repeated instructions help with memory problems.",
    medical: [
      { name: "Post-resuscitation intensive care", description: "Oxygen and blood pressure targets, temperature control with fever prevention, seizure control and reperfusion of blocked arteries [r1]. In the TTM2 trial, cooling to 33 °C gave no functional or cognitive advantage over controlled normothermia [r6].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r6"] },
      { name: "Treat the cause and prevent recurrence", description: "Coronary intervention or surgery, medicines, and an implanted defibrillator when indicated. See the pacemaker and ICD page.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Structured follow-up with referral", description: "A brief early nursing intervention to detect cognitive and emotional problems improved some quality of life domains and anxiety at one year, and more people were back at work at 3 months (185 survivors) [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r10"] }
    ],
    physio: [
      { name: "Early mobilisation and chest care", description: "Once haemodynamically stable: positioning, breathing, supported cough with analgesia, sitting and walking. Chest wall injury changes handling.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Exercise-based cardiac rehabilitation", description: "A review of 3 trials and 11 observational studies could not determine effectiveness; two small studies reported no adverse events [r11]. Guidelines still support offering rehabilitation [r1,r2].", evidence: "limited", recommendation: "recommended", refs: ["r1", "r2", "r11"] },
      { name: "Neurological rehabilitation for brain injury", description: "Task practice, balance and mobility with cognitive support; very low-quality evidence of better neurological function with inpatient rehabilitation [r11].", evidence: "very-limited", recommendation: "recommended", refs: ["r11"] },
      { name: "Fatigue management", description: "Education, pacing and graded activity within a team; a one-arm feasibility study of a residential program showed promise only [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] },
      { name: "Exercise training with an implanted defibrillator", description: "Small gain in peak VO2 (very low-quality evidence), with no clear difference in shocks [r13].", evidence: "very-limited", recommendation: "recommended", refs: ["r13"] },
      { name: "Assessing the heart only", description: "Do not clear someone on exercise capacity alone; unnoticed cognitive problems affect safety and participation.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Manual chest techniques over recent CPR injury", description: "Avoid vigorous percussion, vibrations or springing over fractures.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Memory gaps, tiredness and worry are common after arrest and worth reporting",
      "Chest pain from CPR usually settles over weeks, but new or exertional pain must be checked",
      "Do not drive until a doctor has cleared you: there is usually a non-driving period after arrest or a new defibrillator, with stricter rules for commercial licences",
      "Build activity steadily; pace rather than push through exhaustion",
      "Family members can learn CPR and should be offered support too",
      "Ask before driving, swimming alone or returning to hazardous work"
    ]
  },

  rehab: {
    overview: "Progress on medical stability, cognition and symptoms. Screen thinking early, since it changes how you teach. Use exertion ratings; if a defibrillator is present, keep heart rate below its therapy threshold. Doses are common clinical conventions.",
    stages: [
      {
        name: "Intensive and acute care",
        timeframe: "Days 0–14",
        goals: ["Prevent lung and musculoskeletal complications", "Early sitting and standing"],
        precautions: ["Medical clearance and haemodynamic stability", "Chest wall pain or flail segment: modify handling, no pulling on arms", "Lines, airway, sternal wound after surgery"],
        exercises: [
          { name: "Active or assisted limb movement", dosage: "10 reps each, 1–2 times daily", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Supported breathing and cough", dosage: "5 breaths hourly with pillow support", figure: { pose: "ex-splint-cough", view: "lateral", props: ["chair"] } },
          { name: "Edge of bed sitting", dosage: "5–15 minutes, 1–2 times daily", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Stable rhythm and blood pressure", "Follows simple instructions or has a supervision plan"]
      },
      {
        name: "Ward recovery",
        timeframe: "Weeks 1–4",
        goals: ["Safe transfers and walking", "Screen cognition and mood before discharge"],
        precautions: ["Supervise if attention or insight is reduced", "Device arm advice if newly implanted"],
        exercises: [
          { name: "Sit to stand", dosage: "1–3 × 5–8, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Progressive walking", dosage: "2–4 bouts daily, rating 9–12 on the 6–20 scale", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Standing balance", dosage: "3 × 30 seconds, daily", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Walks safely at discharge level", "Home plan written and shared with family", "Referrals made"]
      },
      {
        name: "Outpatient cardiac and neuro rehabilitation",
        timeframe: "Months 1–4",
        goals: ["Raise fitness and strength", "Manage fatigue and confidence"],
        precautions: ["Cardiology clearance, ideally after symptom-limited exercise test", "Heart rate at least 10–20 beats below the defibrillator threshold", "Newly implanted device: follow the implant team's arm and wound advice"],
        exercises: [
          { name: "Cycle or treadmill", dosage: "20–40 minutes, 2–5 days weekly, rating 11–14", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Squat pattern", dosage: "2–3 × 10–12, 2 days weekly", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-ups", dosage: "2 × 8–10", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Dual-task walking", dosage: "3 × 2 minutes with a counting or recall task", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } }
        ],
        progressionCriteria: ["No exertional symptoms or shocks", "Manages a week of activity without prolonged fatigue"]
      },
      {
        name: "Long-term participation",
        timeframe: "Month 4 onwards",
        goals: ["Return to roles, work and leisure", "Self-manage"],
        precautions: ["Water, height and collision activities need specific advice"],
        exercises: [
          { name: "Preferred aerobic activity", dosage: "Towards 150 minutes weekly", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Strength program", dosage: "2 days weekly", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Balance practice", dosage: "Most days", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Meets own participation goals", "Knows emergency plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cause diagnosed and treated, with cardiology clearance", "Exercise response and rhythm assessed", "Cognition adequate for the activity and environment", "Defibrillator settings and contact risk discussed"],
    tests: ["Symptom-limited exercise test", "Six-minute walk test", "Cognitive screen"]
  },

  prognosis: "Outcome depends on the time without flow, rhythm, bystander CPR, age and illness [r3]. Many survivors walk and live independently, yet limits in roles and mild cognitive problems are common at 6 months [r6], 34% reported low physical activity [r9], and fatigue, mood and disability affected up to about a third 1–5 years on, with similar rates across time groups [r8]. Working-age survivors reported more fatigue than older ones [r14].",
  prevention: [
    "Treat coronary risk factors and heart disease",
    "Family screening after unexplained or inherited arrest",
    "Community CPR training and defibrillator access [r3]",
    "Implanted defibrillator for those at high risk"
  ],
  clinicalPearls: [
    "If the person forgets yesterday's advice, screen cognition before blaming motivation",
    "Sharp pain on coughing after CPR is often rib injury, but never assume exertional pain is",
    "Ask the family what has changed",
    "A new defibrillator and a new fear often arrive together: coach graded, monitored effort"
  ],
  related: ["pacemaker-icd", "acute-coronary-syndrome", "heart-failure", "icu-acquired-weakness", "post-intensive-care-syndrome", "delirium"],

  safety: {
    beforeTreatment: [
      "Cause of arrest, current rhythm, blood pressure, heart rate, saturation and telemetry",
      "Device type and therapy threshold, recent shocks, pacing settings",
      "Chest X-ray and rib or sternal injury, pain plan; drains and lines",
      "Conscious level, delirium, seizure or myoclonus, ability to follow instructions",
      "Anticoagulant or antiplatelet use and access-site healing"
    ],
    stopCriteria: [
      "Chest pain, faintness, new arrhythmia, fall in blood pressure or marked breathlessness: stop and call for help (clinical convention; follow local policy)",
      "Defibrillator shock: stop, stay with the person and arrange urgent review; call an ambulance if unwell or repeated (clinical convention)",
      "Saturation below the ordered target, or new confusion or reduced responsiveness: stop and escalate (clinical convention; follow local policy)"
    ],
    precautions: [
      "Rib or sternal fractures: support the chest, avoid traction under the arms, and watch breathing",
      "Before positive-pressure techniques (non-invasive ventilation, IPPB, manual hyperinflation, PEP), check that pneumothorax has been excluded or drained after CPR, and get medical agreement",
      "Cause not yet known, or inherited or heart muscle disease: no vigorous or competitive exercise until cardiology has set limits",
      "Seizure: protect the head, do not restrain or put anything in the mouth, time it and call for help; if unresponsive and not breathing normally, start CPR",
      "With a defibrillator, keep training heart rate at least 10–20 beats below the lowest therapy zone (clinical convention)",
      "Cognitive impairment: supervise, simplify and write instructions",
      "Falls and seizure precautions with hypoxic brain injury; driving per local licensing rules"
    ]
  },

  references: [
    { id: "r1", citation: "Nolan JP, Sandroni C, Cariou A, et al. European Resuscitation Council and European Society of Intensive Care Medicine Guidelines 2025 Post-Resuscitation Care. Resuscitation. 2025;215 Suppl 1:110809.", pmid: "41117575", doi: "10.1016/j.resuscitation.2025.110809", type: "clinical-practice-guideline", year: 2025 },
    { id: "r2", citation: "Sawyer KN, Camp-Rogers TR, Kotini-Shah P, et al. Sudden Cardiac Arrest Survivorship: A Scientific Statement From the American Heart Association. Circulation. 2020;141(12):e654-e685.", pmid: "32078390", doi: "10.1161/CIR.0000000000000747", type: "consensus-statement", year: 2020 },
    { id: "r3", citation: "Yan S, Gan Y, Jiang N, et al. The global survival rate among adult out-of-hospital cardiac arrest patients who received cardiopulmonary resuscitation: a systematic review and meta-analysis. Crit Care. 2020;24(1):61.", pmid: "32087741", doi: "10.1186/s13054-020-2773-2", type: "meta-analysis", year: 2020 },
    { id: "r4", citation: "Hayashi M, Tanizaki S, Nishida N, et al. Compression-associated injuries using CLOVER3000 device in non-survivor patients of OHCA: A retrospective cohort study. Am J Emerg Med. 2023;68:127-131.", pmid: "36996591", doi: "10.1016/j.ajem.2023.03.032", type: "cohort", year: 2023 },
    { id: "r5", citation: "Gao Y, Sun T, Yuan D, et al. Safety of mechanical and manual chest compressions in cardiac arrest patients: A systematic review and meta-analysis. Resuscitation. 2021;169:124-135.", pmid: "34699924", doi: "10.1016/j.resuscitation.2021.10.028", type: "meta-analysis", year: 2021 },
    { id: "r6", citation: "Lilja G, Ullén S, Dankiewicz J, et al. Effects of Hypothermia vs Normothermia on Societal Participation and Cognitive Function at 6 Months in Survivors After Out-of-Hospital Cardiac Arrest: A Predefined Analysis of the TTM2 Randomized Clinical Trial. JAMA Neurol. 2023;80(10):1070-1079.", pmid: "37548968", doi: "10.1001/jamaneurol.2023.2536", type: "rct", year: 2023 },
    { id: "r7", citation: "Lilja G, Nielsen N, Friberg H, et al. Cognitive function in survivors of out-of-hospital cardiac arrest after target temperature management at 33°C versus 36°C. Circulation. 2015;131(15):1340-9.", pmid: "25681466", doi: "10.1161/CIRCULATIONAHA.114.014414", type: "rct", year: 2015 },
    { id: "r8", citation: "Joshi VL, Tang LH, Mikkelsen TB, et al. Does time heal fatigue, psychological, cognitive and disability problems in people who experience an out-of-hospital cardiac arrest? Results from the DANCAS survey study. Resuscitation. 2023;182:109639.", pmid: "36455704", doi: "10.1016/j.resuscitation.2022.11.005", type: "cross-sectional", year: 2023 },
    { id: "r9", citation: "Heimburg K, Blennow Nordström E, Dankiewicz J, et al. Low physical activity level in out-of-hospital cardiac arrest survivors with obesity, mobility problems and cognitive impairment: Results from the TTM2 trial. Resuscitation. 2024;204:110407.", pmid: "39368797", doi: "10.1016/j.resuscitation.2024.110407", type: "cohort", year: 2024 },
    { id: "r10", citation: "Moulaert VR, van Heugten CM, Winkens B, et al. Early neurologically-focused follow-up after cardiac arrest improves quality of life at one year: A randomised controlled trial. Int J Cardiol. 2015;193:8-16.", pmid: "26005166", doi: "10.1016/j.ijcard.2015.04.229", type: "rct", year: 2015 },
    { id: "r11", citation: "Joshi VL, Christensen J, Lejsgaard E, et al. Effectiveness of rehabilitation interventions on the secondary consequences of surviving a cardiac arrest: a systematic review and meta-analysis. BMJ Open. 2021;11(9):e047251.", pmid: "34475160", doi: "10.1136/bmjopen-2020-047251", type: "systematic-review", year: 2021 },
    { id: "r12", citation: "Joshi VL, Tang LH, Kim YJ, et al. Promising results from a residential rehabilitation intervention focused on fatigue and the secondary psychological and physical consequences of cardiac arrest: The SCARF feasibility study. Resuscitation. 2022;173:12-22.", pmid: "35150773", doi: "10.1016/j.resuscitation.2022.02.002", type: "cohort", year: 2022 },
    { id: "r13", citation: "Nielsen KM, Zwisler AD, Taylor RS, et al. Exercise-based cardiac rehabilitation for adult patients with an implantable cardioverter defibrillator. Cochrane Database Syst Rev. 2019;2(2):CD011828.", pmid: "30746679", doi: "10.1002/14651858.CD011828.pub2", type: "systematic-review", year: 2019 },
    { id: "r14", citation: "Ebsen ST, Petersson NB, Wieghorst A, et al. Fatigue after out-of-hospital cardiac arrest: prevalence, severity, and age-related differences from the DANCAS survey. Eur J Cardiovasc Nurs. 2026.", pmid: "42334379", doi: "10.1093/eurjcn/zvag154", type: "cross-sectional", year: 2026 }
  ],

  animation: {
    title: "Sudden cardiac arrest and the brain",
    phases: [
      {
        type: "moi", label: "Collapse", duration: 6, view: "lateral", environment: "road",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -50 } },
          { t: 1.5, pose: "chest-clutch", root: { x: -20 } },
          { t: 2.6, pose: "faint", root: { x: -10 } },
          { t: 4.0, pose: "collapse", root: { x: 0 } }
        ],
        captions: [
          { t: 0, text: "Arrest can strike with little or no warning." },
          { t: 2.6, text: "The person drops, unresponsive and not breathing normally." },
          { t: 4.0, text: "Call for help, start CPR and use a defibrillator." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Inside, the pump has stopped." }] },
      {
        type: "closeup", label: "The heart", duration: 10, scene: "heart-anterior",
        actions: [
          { t: 0, do: "hide", target: "sternum" },
          { t: 0.2, do: "beat", target: "leftVentricle" },
          { t: 0.8, do: "camera", at: "proximalLAD", zoom: 2.4, dur: 1 },
          { t: 1.8, do: "clot", target: "leftAnteriorDescending", at: 0.42, amount: 1 },
          { t: 2.0, do: "label", target: "leftAnteriorDescending", at: "proximalLAD", text: "Blocked coronary artery" },
          { t: 3.6, do: "camera", zoom: 1, dur: 1 },
          { t: 3.8, do: "fibrillate", target: "leftVentricle" },
          { t: 4.0, do: "label", target: "leftVentricle", text: "Quivering, not pumping" },
          { t: 6.8, do: "impact", at: "apex" },
          { t: 7.2, do: "reset", target: "leftVentricle" },
          { t: 7.3, do: "beat", target: "leftVentricle" },
          { t: 7.5, do: "label", target: "leftVentricle", text: "Rhythm restored" }
        ],
        captions: [
          { t: 0, text: "Normally the ventricles contract together." },
          { t: 1.8, text: "A heart attack is a common trigger, though there are many causes." },
          { t: 3.8, text: "In fibrillation the muscle quivers and blood stops moving." },
          { t: 6.8, text: "A shock can reset a shockable rhythm; CPR keeps some blood flowing." }
        ]
      },
      {
        type: "micro", label: "Brain cells", duration: 9, tissue: "brain-ischaemia",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "energy-failure" }, { t: 3.6, stage: "excitotoxicity" }, { t: 5.4, stage: "reperfusion" }, { t: 7.2, stage: "plasticity" }
        ],
        captions: [
          { t: 0, text: "Brain cells need a constant supply of oxygen." },
          { t: 1.8, text: "Without flow, their energy runs out." },
          { t: 3.6, text: "Chemicals build up and injure cells." },
          { t: 5.4, text: "Returning blood flow is essential but adds inflammation." },
          { t: 7.2, text: "Recovering brain networks adapt with practice and time." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C3" }
};
