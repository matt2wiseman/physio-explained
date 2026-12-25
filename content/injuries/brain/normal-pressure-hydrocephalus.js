export default {
  id: "normal-pressure-hydrocephalus",
  name: "Normal pressure hydrocephalus",
  shortName: "NPH",
  aka: ["idiopathic normal pressure hydrocephalus", "iNPH", "Hakim-Adams syndrome", "communicating hydrocephalus in older adults"],
  region: "brain",
  tissues: ["brain"],
  onset: "gradual",
  mechanismType: ["neurodegenerative", "vascular"],
  populations: ["older adults, especially over 80", "people with hypertension or diabetes", "people with unexplained gait decline", "people after shunt surgery"],
  sports: [],
  urgency: "urgent",
  summary: "Enlarged brain ventricles in older adults causing a shuffling, wide-based walk, then thinking and bladder problems. Selected people improve with a shunt, so recognising the gait pattern matters.",
  keyFacts: [
    { label: "Prevalence", value: "Probable iNPH in 0.2% of people aged 70–79 and 5.9% aged 80 and over in a Swedish population study [r1]" },
    { label: "Key test", value: "Walking before and after CSF removal supports selection, but a negative tap test does not rule it out [r2]" },
    { label: "Typical recovery", value: "A shunt improved gait speed at 3 months in people who had responded to CSF drainage; cognition and continence did not clearly improve [r3]" },
    { label: "Imaging", value: "MRI or CT: large ventricles (Evans index 0.3 or more) with tight upper sulci [r2]" }
  ],
  overview: "Idiopathic normal pressure hydrocephalus (iNPH) is a condition of older adults in which the ventricles enlarge although lumbar CSF pressure is within the normal range. The classic features are gait disturbance, cognitive impairment and urinary incontinence; gait is usually the most prominent, and the full set is not always present [r2]. Secondary forms can follow haemorrhage, infection or head injury.\n\nIt matters because it can be treated. It also overlaps with Alzheimer's disease, vascular disease and parkinsonism, so careful assessment and specialist referral are needed [r2,r4]. Physiotherapists are often well placed to notice it and to measure the response to CSF drainage and surgery.",

  epidemiology: {
    text: "In 1,238 people aged 70 and over in Sweden, probable iNPH was found in 0.2% of those aged 70–79 and 5.9% of those aged 80 and over, with no difference between sexes, and very few had been treated [r1]. A meta-analysis of case-control studies found associations with hypertension, diabetes, coronary heart disease and peripheral vascular disease [r5]. These are associations, not proven causes.",
    riskFactors: {
      intrinsic: ["Older age", "Possibly a large head circumference in some people"],
      extrinsic: ["Hypertension and diabetes (associated, modifiable)", "Coronary or peripheral vascular disease", "Previous haemorrhage, meningitis or head injury (secondary forms)"]
    }
  },

  mechanism: {
    summary: "The cause of the idiopathic form is not fully understood. Impaired CSF circulation and absorption, often alongside small-vessel disease, is thought to enlarge the ventricles and stretch and under-perfuse the surrounding pathways.",
    sequence: [
      "CSF circulation and absorption become less effective.",
      "The ventricles slowly enlarge and the spaces over the top of the brain become crowded.",
      "White matter around the ventricles is stretched and its blood supply may suffer.",
      "Walking becomes slow, short-stepped and wide-based, with difficulty starting and turning.",
      "Slowed thinking, apathy and urinary urgency may follow."
    ],
    variants: [
      { name: "Idiopathic", description: "No known cause; usually older age. Diagnostic guidelines grade how likely it is [r6,r2]." },
      { name: "Secondary", description: "After subarachnoid haemorrhage, meningitis or head injury; managed as a separate category [r2]." },
      { name: "Mixed with other disease", description: "Coexisting Alzheimer's or vascular disease can limit the benefit of surgery [r2]." }
    ]
  },

  anatomy: {
    text: "CSF is made in the ventricles, flows out around the brain and spinal cord and is absorbed back into the circulation. Long fibres that control the legs and bladder, and connections with the frontal lobes, pass close to the lateral ventricles, which helps explain the pattern of symptoms.",
    structures: [
      { name: "Lateral ventricles", role: "CSF-filled spaces that enlarge" },
      { name: "Periventricular white matter", role: "Pathways for leg control, bladder and attention" },
      { name: "Frontal lobes and basal ganglia circuits", role: "Gait initiation, planning and motivation" },
      { name: "Upper (high convexity) sulci", role: "Often compressed on imaging" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Ventricular enlargement with crowding of the upper sulci and wider Sylvian fissures (called DESH on imaging) is a key feature, though not everyone who has iNPH shows it [r2]. Stretch and reduced blood flow in surrounding white matter are thought to disrupt networks. Longer-standing damage and other brain disease may be less reversible.",
    structures: [
      { name: "Ventricles", effect: "Enlarged out of proportion to brain shrinkage" },
      { name: "Periventricular white matter", effect: "Stretched and possibly under-perfused" },
      { name: "Frontal networks", effect: "Slowed thinking, apathy and poor gait initiation" }
    ],
    muscles: [
      { name: "Gait pattern", effect: "Short steps, feet seeming stuck to the floor (magnet gait) and a broad base [r2]" },
      { name: "Trunk and postural control", effect: "Poor balance, especially on turning, with a high falls risk" },
      { name: "Leg strength", effect: "Often less affected than the walking pattern; deconditioning adds weakness" },
      { name: "Bladder control", effect: "Urgency and incontinence that walking slowness makes worse" }
    ],
    cellular: [
      { phase: "Mechanical stretch", timing: "Gradual", description: "Fibres beside the ventricles are distorted." },
      { phase: "Reduced perfusion and clearance", timing: "Gradual", description: "Tissue function falls, possibly reversibly at first." },
      { phase: "Lasting injury", timing: "Later", description: "Axon loss and coexisting disease limit recovery." }
    ],
    systems: [
      { system: "Nervous", effect: "Gait, balance, processing speed and motivation" },
      { system: "Urinary", effect: "Urgency and incontinence" },
      { system: "Musculoskeletal", effect: "Falls, fractures and deconditioning" },
      { system: "Psychological", effect: "Apathy, anxiety and low mood; strain on carers" }
    ]
  },

  grading: {
    system: "Diagnostic likelihood (possible, probable) from clinical, imaging and drainage findings, plus the iNPH Grading Scale for symptom severity",
    grades: [
      { grade: "Possible", description: "Compatible symptoms and ventricular enlargement without another full explanation [r6,r2]." },
      { grade: "Probable", description: "Further support, such as DESH features or a response to CSF drainage [r2]." },
      { grade: "Symptom severity", description: "Gait, cognition and continence each rated 0–4 on the iNPH Grading Scale [r2]." }
    ]
  },

  timeframes: {
    summary: "Symptoms develop over months to years. The phases below follow a shunt pathway; times vary and are clinical conventions.",
    healing: [
      { phase: "Early after shunt", startDay: 0, endDay: 14, description: "Wound healing, early walking and watching for complications." },
      { phase: "Gait retraining", startDay: 14, endDay: 90, description: "Most measurable walking change is assessed around 3 months [r3]." },
      { phase: "Maintenance", startDay: 90, endDay: 365, description: "Keep gains and watch for decline, which may mean shunt malfunction." }
    ],
    milestones: [
      { label: "Baseline gait, balance and cognition recorded", day: 0 },
      { label: "Three-month review", day: 90 },
      { label: "Six-month review", day: 180 }
    ],
    returnToSport: "Walking, static cycling and light strength work can usually build up once the neurosurgeon clears them. Contact sport and heavy straining need specific neurosurgical advice (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Difficulty starting to walk and turning", "Unsteadiness and falls", "Forgetfulness, slowness and loss of interest", "Urinary urgency or incontinence"],
    signs: ["Short, slow, broad-based steps with low foot clearance [r2]", "Many steps to turn 180 degrees", "Slowed responses and executive difficulty", "Upper limbs often relatively spared compared with gait"]
  },

  assessment: {
    subjective: [
      "Onset and order of gait, memory and bladder changes, with a carer account",
      "Falls, fear of falling and level of help needed",
      "History of haemorrhage, meningitis or head injury; vascular risk factors",
      "Anticoagulant and antiplatelet medicines",
      "After surgery: headache (and whether it is posture related), drowsiness, fever, abdominal pain and return of symptoms"
    ],
    observation: ["Gait initiation, step length, base width and turns", "Sit-to-stand and posture", "Wound and shunt tract after surgery"],
    palpation: ["Tenderness, redness or swelling along the shunt tract (look and feel gently; do not press or pump the valve)"],
    rangeOfMotion: ["Hip, knee and ankle range needed for gait"],
    strength: ["Sit-to-stand and functional lower limb strength"],
    neuro: ["Tone, reflexes, sensation and coordination to look for other causes, such as cervical myelopathy or neuropathy"],
    functional: ["10 m walk test with number of steps", "Timed Up and Go", "Berg Balance Scale or Functional Gait Assessment", "Turning 180 degrees"],
    specialTests: [
      {
        name: "CSF tap test with timed walking",
        purpose: "Help predict response to a shunt",
        procedure: "Time the same walking tests before, then a few hours and about 24 hours after removal of CSF by lumbar puncture; guidelines mention 30–50 mL and repeat checks over up to a week [r2]. Use the same aid, footwear and instructions.",
        positive: "A clear improvement supports shunt referral. A pooled analysis found sensitivity about 64% and specificity 55% (low to very low certainty), so neither a positive nor a negative result should be used alone [r7,r2].",
        refs: ["r2", "r7"]
      },
      {
        name: "External lumbar drainage",
        purpose: "Longer trial of CSF drainage in uncertain cases",
        procedure: "Inpatient drain with repeated mobility testing; mobilise only according to the neurosurgical order.",
        positive: "A positive response increases the chance of response to shunting [r4].",
        refs: ["r4"]
      }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Gait speed (10 m walk)", use: "Primary outcome in the placebo-controlled shunt trial [r3]" },
      { name: "Timed Up and Go", use: "Mobility before and after drainage or surgery [r2]" },
      { name: "iNPH Grading Scale", use: "Gait, cognition and continence severity [r2]" },
      { name: "Functional Gait Assessment or Tinetti", use: "Balance during walking [r3,r8]" }
    ],
    imaging: [
      { modality: "MRI brain (or CT)", indication: "Suspected iNPH", findings: "Evans index 0.3 or more, tight high-convexity sulci and enlarged Sylvian fissures [r2]" },
      { modality: "Urgent CT", indication: "Headache, drowsiness, new weakness or a fall after shunt", findings: "Subdural collection, over- or under-drainage" }
    ]
  },

  differentials: [
    { name: "Parkinson's disease", id: "parkinsons-disease", distinguishing: "Narrow base, rest tremor, rigidity, reduced arm swing and clear levodopa response." },
    { name: "Atypical parkinsonism", id: "atypical-parkinsonism", distinguishing: "Early falls, eye movement or autonomic signs." },
    { name: "Dementia", id: "dementia", distinguishing: "Cognitive change usually leads in Alzheimer's disease; gait changes later. Can coexist." },
    { name: "Degenerative cervical myelopathy", id: "degenerative-cervical-myelopathy", distinguishing: "Clumsy hands, hyperreflexia, sensory signs and neck history." },
    { name: "Vascular gait disorder or stroke", id: "ischaemic-stroke", distinguishing: "Stepwise or sudden change with focal signs." }
  ],
  redFlags: [
    "After a shunt, increasing drowsiness, confusion, severe headache, vomiting, seizure or new weakness: call an ambulance.",
    "Fever, redness, swelling or wound leak along the shunt, neck stiffness or abdominal pain or swelling: same-day medical review for infection or abdominal complications; call an ambulance if drowsy or very unwell.",
    "With a lumbar drain or lumbar shunt: new back or leg pain, leg weakness, numbness, loss of bladder or bowel control, or fever with neck stiffness: emergency medical review.",
    "Headache worse on standing and eased lying flat: possible over-drainage; same-day neurosurgical advice.",
    "Return of gait, thinking or bladder symptoms after initial improvement: possible blockage, over-drainage with a subdural collection, or infection; prompt neurosurgical review (same day if rapid).",
    "Fall or head knock, particularly on anticoagulants: urgent assessment for subdural haematoma.",
    "Sudden speech, face, arm or leg change: stroke until proven otherwise."
  ],

  management: {
    principles: "Refer suspected cases to a neurologist or neurosurgeon. Selection for surgery balances likely benefit with serious risks and other illness [r4,r9]. Refer promptly: in a single-centre study, people whose shunt surgery was delayed by 6–24 months had higher mortality than those treated within 3 months [r11]. Physiotherapy provides objective before-and-after measures, falls prevention and rehabilitation; exercise does not drain CSF or replace a shunt.",
    medical: [
      { name: "Ventriculoperitoneal or lumboperitoneal shunt", description: "In a double-blind placebo-controlled trial of 99 people who responded to CSF drainage, an open shunt improved gait speed by 0.21 m/s more than a placebo setting at 3 months, with no clear difference in cognition or bladder scores [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Weighing shunt risks", description: "A 2015 guideline estimated serious adverse events at 11% [r4]. In the trial, subdural bleeding (12% v 2%) and positional headache (59% v 28%) were more common with an open shunt, and falls more common with placebo [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r3"] },
      { name: "Adjustable valve settings and follow-up", description: "Settings can be changed for over- or under-drainage; adjustable valves have been favoured on retrospective evidence [r9]. Over-drainage complications are more common with lumboperitoneal than ventriculoperitoneal shunts [r2].", evidence: "limited", recommendation: "consider", refs: ["r9", "r2"] }
    ],
    physio: [
      { name: "Standardised gait and balance assessment", description: "Repeat identical tests around CSF drainage and surgery [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Dynamic balance and gait training after shunt", description: "In a trial of 70 people, 6 weeks of dynamic equilibrium gait training improved Functional Gait Assessment scores and reduced falls compared with standard exercise or no extra training; standard exercise did not differ from none [r8].", evidence: "limited", recommendation: "recommended", refs: ["r8"] },
      { name: "Supervised high-intensity functional exercise after shunt", description: "A trial of 127 people found no added benefit on the overall iNPH scale after 12 weeks, with high drop-out; balance scores were better at 6 months [r10].", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Falls prevention and equipment", description: "Aids, home hazards, night-time toileting plan and carer training.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Exercise instead of specialist referral", description: "Do not delay referral with a trial of exercise when the pattern suggests iNPH.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "A shunt is more likely to help walking than memory or bladder control.",
      "Know the warning signs of over-drainage, blockage and infection.",
      "Keep the shunt card and tell clinicians about it. Some programmable valves can be reset by magnets: ask which valve you have, keep magnets (including some consumer electronics and therapy devices) away from it, and arrange a setting check after MRI if the device advice requires it (clinical convention; follow manufacturer advice).",
      "Keep walking and exercising to hold on to gains."
    ]
  },

  rehab: {
    overview: "Start when the neurosurgical team clears mobilisation. Progress from safe transfers to turning, stepping and dual-task walking, using external cues. Dosages are clinical conventions unless cited.",
    stages: [
      {
        name: "Early mobilisation after shunt",
        timeframe: "Days 0–14",
        goals: ["Safe transfers and walking", "Spot complications early"],
        precautions: ["Follow neurosurgical orders on head position and activity", "Monitor headache, drowsiness and wound", "No heavy lifting or straining"],
        exercises: [
          { name: "Sit on the edge of the bed", dosage: "2–5 min, checking symptoms, several times a day", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "2 × 5, 2–3 times a day", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Walk with aid", dosage: "Short walks 3 or more times a day, with supervision", cues: "Count steps aloud to start", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["No new neurological signs or posture-related headache", "Walking safely with agreed help"]
      },
      {
        name: "Gait and balance retraining",
        timeframe: "Weeks 2–12",
        goals: ["Longer steps and faster walking", "Better turns", "Fewer falls"],
        precautions: ["Stop for headache, dizziness or confusion", "Guard closely for turns and stepping"],
        exercises: [
          { name: "Marching with big steps", dosage: "3 × 10 each leg, most days", cues: "Lift the feet; use a metronome or count", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Step over low obstacles", dosage: "2 × 10, 3 days a week", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Weight shifts and reaching", dosage: "5–10 min, most days", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Sit-to-stand and squats", dosage: "2–3 × 10, 2–3 days a week", figure: { pose: "ex-squat", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Gait speed and balance better than baseline or stable", "Able to practise turns with supervision only"]
      },
      {
        name: "Community maintenance",
        timeframe: "3 months onwards",
        goals: ["Maintain mobility and fitness", "Detect decline early"],
        precautions: ["Any loss of gains needs medical review", "Avoid activities with a risk of blows to the head unless cleared"],
        exercises: [
          { name: "Static cycling", dosage: "20–30 min, 2–3 days a week, able to talk", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Tandem and narrow stance", dosage: "5 × 30 s beside a bench, 3 days a week", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Walking with a second task", dosage: "10–20 min, 3 days a week, once safe", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Independent or carer-supported routine", "Outcome measures recorded for future comparison"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Neurosurgical clearance", "Wound healed and no drainage symptoms", "Balance adequate for the activity"],
    tests: ["10 m walk and Timed Up and Go against baseline", "Supervised trial of the activity"]
  },
  prognosis: "Carefully selected people often walk better after a shunt [r3,r4]. Longer-term results depend strongly on other illnesses [r2]. Cognition and continence improve less predictably. Some people do not respond, and shunt complications or blockage can occur later.",
  prevention: ["No proven way to prevent the idiopathic form", "Manage blood pressure and diabetes, which are associated with it [r5]", "Seek review for unexplained walking decline"],
  clinicalPearls: [
    "Gait that looks stuck to the floor, with a wide base and many steps to turn, should prompt the question of iNPH.",
    "Film and time the walk before the tap test; memory of it is unreliable.",
    "Practise the tests once first so that learning is not mistaken for a drainage response (clinical convention).",
    "A patient who was better after surgery and is slipping back needs the shunt checked, not just more physiotherapy."
  ],
  related: ["dementia", "parkinsons-disease", "atypical-parkinsonism", "frailty-falls", "subarachnoid-haemorrhage"],

  safety: {
    beforeTreatment: [
      "Check the neurosurgical orders: activity level, head elevation and, with a lumbar drain, whether it must be clamped before moving.",
      "Check conscious state, headache, observations, temperature and wound against baseline.",
      "After a tap test, ask about headache (especially when upright) before repeating walking tests.",
      "Check anticoagulant or antiplatelet medicines, falls since the last session and continence needs.",
      "Confirm consent; involve a substitute decision maker if capacity is impaired."
    ],
    stopCriteria: [
      "Drop in alertness, new confusion, vomiting, seizure or new weakness: stop and call for emergency help.",
      "Headache that appears or worsens when upright: stop, position as ordered and tell medical staff.",
      "Lumbar drain disconnected, leaking or unclamped when it should be clamped: stop and call nursing staff at once (clinical convention; follow local policy).",
      "A fall or head strike: do not continue; request medical assessment."
    ],
    precautions: [
      "Do not press, massage or place hard equipment over the valve or tubing; care with the neck and abdomen during exercise.",
      "Do not apply magnets, magnetic stimulation, diathermy or electrotherapy near the valve or tubing unless the device instructions and neurosurgeon allow it (clinical convention).",
      "With a lumbar drain, do not change the height of the drain or bed, or unclamp it, unless the order says so (clinical convention; follow local policy).",
      "Avoid heavy lifting, straining and head-down positions until cleared (clinical convention).",
      "High falls risk: use a gait belt and close supervision for turns and stepping."
    ]
  },

  references: [
    { id: "r1", citation: "Jaraj D, Rabiei K, Marlow T, et al. Prevalence of idiopathic normal-pressure hydrocephalus. Neurology. 2014;82(16):1449-1454.", pmid: "24682964", doi: "10.1212/WNL.0000000000000342", type: "cross-sectional", year: 2014 },
    { id: "r2", citation: "Nakajima M, Yamada S, Miyajima M, et al. Guidelines for management of idiopathic normal pressure hydrocephalus (third edition): endorsed by the Japanese Society of Normal Pressure Hydrocephalus. Neurol Med Chir (Tokyo). 2021;61(2):63-97.", pmid: "33455998", doi: "10.2176/nmc.st.2020-0292", type: "clinical-practice-guideline", year: 2021 },
    { id: "r3", citation: "Luciano MG, Williams MA, Hamilton MG, et al. A randomized trial of shunting for idiopathic normal-pressure hydrocephalus. N Engl J Med. 2025;393(22):2198-2209.", pmid: "40960253", doi: "10.1056/NEJMoa2503109", type: "rct", year: 2025 },
    { id: "r4", citation: "Halperin JJ, Kurlan R, Schwalb JM, et al. Practice guideline: idiopathic normal pressure hydrocephalus: response to shunting and predictors of response. Neurology. 2015;85(23):2063-2071.", pmid: "26644048", doi: "10.1212/WNL.0000000000002193", type: "clinical-practice-guideline", year: 2015 },
    { id: "r5", citation: "Cai H, Yang F, Gao H, et al. Vascular risk factors for idiopathic normal pressure hydrocephalus: a systematic review and meta-analysis. Front Neurol. 2023;14:1220473.", pmid: "37638192", doi: "10.3389/fneur.2023.1220473", type: "meta-analysis", year: 2023 },
    { id: "r6", citation: "Relkin N, Marmarou A, Klinge P, Bergsneider M, Black PM. Diagnosing idiopathic normal-pressure hydrocephalus. Neurosurgery. 2005;57(3 Suppl):S4-16.", pmid: "16160425", doi: "10.1227/01.neu.0000168185.29659.c5", type: "clinical-practice-guideline", year: 2005 },
    { id: "r7", citation: "Aliyar A, Dash D, Fasano A, et al. Accuracy of CSF tap test and lumbar infusion test in predicting shunt response in idiopathic normal pressure hydrocephalus: a systematic review and meta-analysis. Front Neurol. 2026;17:1908328.", pmid: "42947937", doi: "10.3389/fneur.2026.1908328", type: "meta-analysis", year: 2026 },
    { id: "r8", citation: "Nikaido Y, Urakami H, Okada Y, et al. Rehabilitation effects in idiopathic normal pressure hydrocephalus: a randomized controlled trial. J Neurol. 2023;270(1):357-368.", pmid: "36071284", doi: "10.1007/s00415-022-11362-x", type: "rct", year: 2023 },
    { id: "r9", citation: "Bergsneider M, Black PM, Klinge P, Marmarou A, Relkin N. Surgical management of idiopathic normal-pressure hydrocephalus. Neurosurgery. 2005;57(3 Suppl):S29-39.", pmid: "16160427", doi: "10.1227/01.neu.0000168186.45363.4d", type: "clinical-practice-guideline", year: 2005 },
    { id: "r10", citation: "Rydja J, Kollén L, Hellström P, et al. Physical exercise and goal attainment after shunt surgery in idiopathic normal pressure hydrocephalus: a randomised clinical trial. Fluids Barriers CNS. 2021;18(1):51.", pmid: "34809666", doi: "10.1186/s12987-021-00287-8", type: "rct", year: 2021 },
    { id: "r11", citation: "Andrén K, Wikkelsø C, Hellström P, et al. Early shunt surgery improves survival in idiopathic normal pressure hydrocephalus. Eur J Neurol. 2021;28(4):1153-1159.", pmid: "33316127", doi: "10.1111/ene.14671", type: "case-control", year: 2021 }
  ],

  animation: {
    title: "How enlarged ventricles change walking",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "parkinson-stand", root: { x: -50 } },
          { t: 1.8, pose: "parkinson-shuffle-r", root: { x: -42 } },
          { t: 3.0, pose: "parkinson-shuffle-l", root: { x: -34 } },
          { t: 4.2, pose: "freeze", root: { x: -32 } },
          { t: 5.6, pose: "parkinson-shuffle-r", root: { x: -26 } },
          { t: 6.8, pose: "parkinson-shuffle-l", root: { x: -22 } }
        ],
        highlights: [{ t: [4.2, 7], at: "head" }],
        captions: [
          { t: 0, text: "Steps become short and slow, with the feet barely leaving the floor." },
          { t: 4.2, text: "Starting and turning are difficult, and balance is poor." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "The fluid spaces inside the brain have slowly enlarged." }] },
      {
        type: "closeup", label: "Ventricles", duration: 9, scene: "brain-deep",
        actions: [
          { t: 0, do: "highlight", target: "lateralVentricles" },
          { t: 0.2, do: "camera", at: "ventricleCentre", zoom: 1.4, dur: 1.2 },
          { t: 0.4, do: "label", target: "lateralVentricles", at: "ventricleCentre", text: "Fluid-filled ventricles" },
          { t: 2.4, do: "pressure", target: "lateralVentricles", amount: 0.8, dur: 1.8 },
          { t: 4.6, do: "highlight", target: "whiteMatter" },
          { t: 4.8, do: "label", target: "whiteMatter", at: "periventricularRight", text: "Stretched pathways" },
          { t: 6.8, do: "highlight", target: "internalCapsule" },
          { t: 7.0, do: "label", target: "internalCapsule", at: "periventricularLeft", text: "Leg control fibres" }
        ],
        captions: [
          { t: 0, text: "Cerebrospinal fluid normally flows through and out of these spaces." },
          { t: 2.4, text: "Enlarging ventricles press on the surrounding tissue." },
          { t: 4.6, text: "Nearby white matter is stretched." },
          { t: 6.8, text: "Pathways for walking and bladder control run close by." }
        ]
      },
      {
        type: "micro", label: "Fibres", duration: 8, tissue: "brain",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2, stage: "axonal-stretch" }, { t: 4, stage: "energy-crisis" }, { t: 6, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Healthy nerve fibres carry signals quickly." },
          { t: 2, text: "Stretched fibres work less well." },
          { t: 4, text: "Reduced blood flow may add to the problem." },
          { t: 6, text: "Draining fluid through a shunt can restore some function, especially walking." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N4" }
};
