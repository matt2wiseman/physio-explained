export default {
  id: "epilepsy",
  name: "Epilepsy",
  shortName: "Epilepsy",
  aka: ["seizure disorder", "seizures", "fits", "focal epilepsy", "generalised epilepsy", "tonic-clonic seizures", "status epilepticus"],
  region: "brain",
  tissues: ["brain"],
  onset: "acute-or-gradual",
  mechanismType: ["functional", "genetic", "vascular", "metabolic"],
  populations: ["children", "adults", "older adults", "people with stroke, brain injury, brain tumour or cerebral palsy"],
  sports: ["swimming", "cycling", "running", "team sports", "gym training"],
  urgency: "urgent",
  summary: "A brain disease with an enduring tendency to have seizures. Physiotherapists need seizure first aid, safe exercise planning and to know when a seizure is an emergency.",
  keyFacts: [
    { label: "Definition", value: "Two unprovoked seizures more than 24 hours apart, one with a high recurrence risk, or an epilepsy syndrome [r1]" },
    { label: "Incidence", value: "About 61 per 100,000 person-years; active epilepsy about 6.4 per 1000 people [r2]" },
    { label: "Emergency", value: "A convulsive seizure lasting 5 minutes is treated as status epilepticus [r3]" },
    { label: "Exercise", value: "Generally encouraged, with sport choice matched to seizure risk [r4]" },
    { label: "Key test", value: "Clinical history from the person and a witness, supported by EEG and MRI" }
  ],
  overview: "Epilepsy is a disease of the brain with an enduring predisposition to generate seizures. The practical definition is at least two unprovoked (or reflex) seizures more than 24 hours apart; one such seizure with at least a 60% chance of another over 10 years; or diagnosis of an epilepsy syndrome [r1].\n\nSeizures are classed as focal, generalised, unknown (focal or generalised) or unclassified [r5]. A single seizure provoked by, for example, low glucose or alcohol withdrawal is not by itself epilepsy.\n\nPhysiotherapists meet epilepsy as a main diagnosis or alongside stroke, brain injury, brain tumour or cerebral palsy. People with epilepsy are often advised against sport out of fear, yet exercise has broad benefits and may favourably affect seizure control [r4].",

  epidemiology: {
    text: "A meta-analysis of population studies found a point prevalence of active epilepsy of 6.38 per 1000 and an incidence rate of 61.44 per 100,000 person-years, with active period prevalence, lifetime prevalence and incidence rate higher in low- and middle-income countries [r2].",
    riskFactors: {
      intrinsic: ["Genetic predisposition and epilepsy syndromes", "Developmental brain differences, including cerebral palsy"],
      extrinsic: ["Stroke, traumatic brain injury, brain tumour or brain infection", "Modifiable seizure triggers: missed medicine, sleep loss, alcohol excess or withdrawal, acute illness"]
    }
  },

  mechanism: {
    summary: "A seizure is a burst of abnormal, excessive and synchronised neuronal activity. What it looks like depends on where it starts and how far it spreads: within one hemisphere's networks (focal) or involving both (generalised) [r5].",
    sequence: [
      "A susceptible brain network becomes unstable, sometimes with a trigger",
      "A group of neurones fires together excessively",
      "A focal seizure may cause a feeling, automatic movements or jerking, with awareness and responsiveness preserved or impaired [r5]",
      "Activity may spread to both hemispheres, producing a tonic-clonic seizure",
      "Inhibitory mechanisms usually end the seizure within minutes; if they fail, status epilepticus develops [r3]",
      "A post-ictal period of drowsiness, confusion, soreness or temporary weakness follows"
    ],
    variants: [
      { name: "Focal seizures", description: "Start in one area or network; described by whether consciousness is preserved or impaired [r5]." },
      { name: "Generalised seizures", description: "Absence, generalised tonic-clonic and other generalised seizures [r5]." },
      { name: "Unknown or unclassified", description: "Not enough information to say where the seizure began [r5]." }
    ]
  },

  anatomy: {
    text: "The cerebral cortex and its connections with the thalamus generate seizures. The temporal and frontal lobes are common sites of focal onset. The motor cortex determines which body parts jerk, and brainstem centres that control breathing and heart rhythm can be disturbed during and after a convulsion.",
    structures: [
      { name: "Cerebral cortex", role: "Perception, movement, language and memory" },
      { name: "Temporal lobe and hippocampus", role: "Memory and emotion; common focal onset site" },
      { name: "Thalamocortical network", role: "Rhythms of arousal; involved in generalised seizures" },
      { name: "Motor cortex", role: "Voluntary movement of the opposite side" },
      { name: "Brainstem", role: "Breathing, heart rate and arousal" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Most brief seizures end by themselves. The balance between excitation and inhibition in a network is disturbed through ion channel, receptor, structural or metabolic causes. Prolonged convulsive seizures are different: beyond about 30 minutes there is a risk of long-term consequences including neuronal injury and altered networks, an estimate based on incomplete evidence [r3].",
    structures: [
      { name: "Cortical networks", effect: "Excessive synchronous firing; focal or generalised [r5]" },
      { name: "Hippocampus and cortex in status epilepticus", effect: "Risk of neuronal injury when prolonged [r3]" },
      { name: "Bones and soft tissue", effect: "Injury from falls or violent contraction, including shoulder dislocation and fractures" }
    ],
    muscles: [
      { name: "All skeletal muscle in a tonic-clonic seizure", effect: "Forceful sustained then rhythmic contraction; soreness and fatigue afterwards" },
      { name: "One limb or side", effect: "Temporary post-ictal weakness (Todd paresis); new weakness still needs medical assessment" },
      { name: "Respiratory muscles", effect: "Disrupted breathing during the convulsion" }
    ],
    cellular: [
      { phase: "Onset", timing: "Seconds", description: "Ion shifts and excitatory transmitter release drive synchronous firing" },
      { phase: "Termination", timing: "Usually within minutes", description: "Inhibitory mechanisms stop the seizure; failure leads to prolonged seizures [r3]" },
      { phase: "Recovery", timing: "Minutes to hours", description: "Energy stores and ion balance are restored; post-ictal symptoms fade" },
      { phase: "Prolonged seizure", timing: "From about 30 minutes", description: "Risk of neuronal death and network change [r3]" }
    ],
    systems: [
      { system: "Respiratory and cardiovascular", effect: "Hypoxaemia, raised heart rate and, rarely, sudden unexpected death in epilepsy (SUDEP) [r6]" },
      { system: "Musculoskeletal", effect: "Falls, fractures, dislocations; some antiseizure medicines affect bone health" },
      { system: "Cognitive and psychological", effect: "Memory problems, low mood, anxiety and stigma" },
      { system: "Medicine effects", effect: "Dizziness, sleepiness, double vision and poor balance can follow dose changes" }
    ]
  },

  grading: {
    system: "ILAE operational classification of seizures (2025) and drug-resistance definition",
    grades: [
      { grade: "Focal", description: "Starts in one area; consciousness preserved or impaired [r5]" },
      { grade: "Generalised", description: "Absence, generalised tonic-clonic or other generalised [r5]" },
      { grade: "Drug-resistant epilepsy", description: "Failure of adequate trials of two tolerated, appropriately chosen and used antiseizure medicine schedules to achieve sustained seizure freedom [r7]" }
    ]
  },

  timeframes: {
    summary: "Epilepsy has no healing timeline. The bands show a typical course after a new diagnosis (clinical convention). It is considered resolved after 10 years seizure-free including at least 5 off medicine, or past the applicable age for an age-dependent syndrome [r1].",
    healing: [
      { phase: "Diagnosis and safety planning", startDay: 0, endDay: 30, description: "Specialist assessment, first aid plan, driving and water safety advice." },
      { phase: "Medicine adjustment", startDay: 14, endDay: 180, description: "Dose titration; side effects may affect balance and alertness." },
      { phase: "Long-term self-management", startDay: 180, endDay: 3650, description: "Trigger management, activity, review." }
    ],
    milestones: [
      { label: "Written seizure action plan", day: 14, note: "Clinical convention" },
      { label: "Return to activities with risk review", day: 30, note: "Depends on seizure control" },
      { label: "Specialist review of response", day: 180, note: "Clinical convention" }
    ],
    returnToSport: "Depends on seizure type, likelihood, triggers, usual timing and the risk in the sport [r4]."
  },

  clinicalPresentation: {
    symptoms: ["Aura such as a rising stomach feeling, déjà vu, odd smell or tingling", "Loss or alteration of awareness", "Jerking, stiffness, automatic movements or sudden falls", "Post-ictal confusion, sleepiness, headache and muscle soreness"],
    signs: ["Unresponsive staring or automatisms", "Tonic stiffening then rhythmic jerking", "Cyanosis, noisy breathing, tongue biting or incontinence", "Temporary focal weakness after the seizure"]
  },

  assessment: {
    subjective: [
      "Seizure types, how they look, warning signs, usual duration, frequency and date of the last one",
      "Triggers, time of day, adherence and recent medicine changes",
      "Rescue medicine, who may give it, and the written plan",
      "Injuries, falls, water or driving exposure, goals and fears about exercise",
      "Other conditions, mood and sleep"
    ],
    observation: ["Alertness and behaviour compared with usual", "Gait and balance, looking for medicine side effects", "Bruises, burns or tongue injury suggesting unreported seizures"],
    palpation: ["Shoulders, spine, ribs and hips after a convulsive seizure or fall, for fracture or dislocation"],
    rangeOfMotion: ["Screen shoulder and spine range after a seizure; loss of shoulder external rotation suggests posterior dislocation"],
    strength: ["General strength and endurance; compare sides if post-ictal weakness is reported"],
    neuro: ["Orientation, pupils, limb power, sensation and coordination, especially after a seizure or with new symptoms"],
    functional: ["Sit-to-stand, balance and gait tests", "Submaximal aerobic test once risk is reviewed"],
    specialTests: [
      { name: "Witness history and video", purpose: "Characterise events", procedure: "Record what happened before, during and after, with timing; a phone video helps the specialist.", positive: "A description consistent with a seizure type supports, but does not replace, specialist diagnosis.", refs: [] },
      { name: "Recurrence-risk assessment after one seizure", purpose: "Apply the ILAE definition", procedure: "Specialist review of history, EEG and imaging.", positive: "A 10-year recurrence risk of at least 60% after one unprovoked seizure meets the definition of epilepsy.", refs: ["r1"] }
    ],
    clinicalRules: [{ name: "Five-minute rule", description: "Treat a convulsive seizure that reaches 5 minutes as status epilepticus: emergency treatment is needed [r3,r8]." }],
    outcomeMeasures: [
      { name: "Seizure diary", use: "Frequency, type, triggers and relation to exercise" },
      { name: "QOLIE-31", use: "Epilepsy-specific quality of life [r9]" },
      { name: "Physical activity questionnaire or step count", use: "Participation over time" }
    ],
    imaging: [
      { modality: "EEG", indication: "After a first seizure and to classify epilepsy", findings: "Epileptiform activity; a normal EEG does not exclude epilepsy" },
      { modality: "MRI brain", indication: "Look for a structural cause", findings: "Scar, tumour, stroke, malformation or hippocampal sclerosis" },
      { modality: "ECG and blood tests", indication: "Exclude cardiac syncope and provoked seizures", findings: "Arrhythmia, glucose or electrolyte disturbance" }
    ]
  },

  differentials: [
    { name: "Functional (dissociative) seizures", id: "functional-neurological-disorder", distinguishing: "Specialist diagnosis, often with video-EEG; both can coexist" },
    { name: "Syncope, including cardiac arrhythmia", distinguishing: "Pallor, short duration, quick recovery; exertional collapse needs urgent cardiac assessment" },
    { name: "Transient ischaemic attack", id: "transient-ischaemic-attack", distinguishing: "Usually loss of function rather than jerking" },
    { name: "Migraine with aura", id: "migraine", distinguishing: "Symptoms build slowly over minutes" },
    { name: "Hypoglycaemia", id: "type-2-diabetes", distinguishing: "Check glucose; sweating, tremor, medicines that lower glucose" }
  ],
  redFlags: [
    "Convulsive seizure lasting 5 minutes or more, or repeated seizures without recovery between: call an ambulance [r3]",
    "First ever seizure, or first seizure in someone not known to have epilepsy: call an ambulance, even if it stops quickly (first aid convention)",
    "Breathing difficulty or cyanosis that does not resolve, seizure in water, serious injury or head strike, pregnancy or diabetes: call an ambulance, even if recovery seems complete (first aid convention)",
    "No response or not returning to usual self within about 5 minutes of the seizure ending, a seizure unlike or much longer than usual, new weakness, severe headache or fever with neck stiffness: call an ambulance (first aid convention)",
    "Collapse during exertion: treat as possible cardiac arrest; check breathing and start CPR if absent or abnormal",
    "Continuing or increasing tonic-clonic seizures, including in sleep: prompt neurology review because of SUDEP risk [r6]",
    "Thoughts of self-harm or a marked change in mood or behaviour (can occur with epilepsy and some antiseizure medicines): same-day medical help, or call an ambulance if in immediate danger"
  ],

  management: {
    principles: "Specialist diagnosis and antiseizure medicines come first. Physiotherapy supports safety, fitness, confidence and participation and treats associated problems. Share decisions about risk: weigh seizure likelihood and consequences against the harm of inactivity [r4].",
    medical: [
      { name: "Antiseizure medicines", description: "Chosen by seizure type and person. Ask about sleepiness, dizziness, ataxia and missed doses.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Rescue benzodiazepine and emergency care", description: "For prolonged seizures, per plan and trained givers; benzodiazepines are first-line in status epilepticus.", evidence: "strong", recommendation: "recommended", refs: ["r8"] },
      { name: "Epilepsy surgery, neurostimulation or dietary therapy", description: "Considered in drug-resistant epilepsy by a specialist centre.", evidence: "expert-opinion", recommendation: "consider", refs: ["r7"] },
      { name: "Psycho-behavioural programmes", description: "May reduce seizure frequency in the short term as an adjunct; certainty moderate, long-term data limited.", evidence: "moderate", recommendation: "consider", refs: ["r9"] }
    ],
    physio: [
      { name: "Exercise training", description: "Aerobic and strength training. Improved fitness and quality of life in a meta-analysis of small, mixed-quality studies; a Cochrane review found quality-of-life and seizure effects very uncertain or absent.", evidence: "limited", recommendation: "recommended", refs: ["r10", "r9", "r4"] },
      { name: "Sport and activity risk advice", description: "Use the ILAE groups: no significant added risk, moderate risk to the person, or major risk.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Rehabilitation of injuries, balance and associated neurological conditions", description: "Treat fractures, dislocations, deconditioning and falls risk with seizure precautions.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Blanket advice to avoid exercise", description: "Restriction based on fear denies health benefits.", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r4"] },
      { name: "Restraining or putting anything in the mouth during a seizure", description: "Causes injury; never do it (first aid convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Know your own seizure plan and share it with the people you exercise with",
      "Exercise is generally good for people with epilepsy [r4]",
      "Take medicines as prescribed and protect your sleep",
      "Never swim alone; choose a shower over a bath",
      "Do not drive after a seizure until your doctor confirms you meet the local licensing standard (in Australia, Austroads Assessing Fitness to Drive); this includes a first seizure",
      "Being free of seizures, especially tonic-clonic seizures, is strongly linked with a lower risk of SUDEP, so report every one [r6]"
    ]
  },

  rehab: {
    overview: "Progress exercise like any adult or child programme, set by seizure risk rather than the diagnosis alone [r4]. Doses are clinical conventions based on general activity guidance.",
    stages: [
      {
        name: "Safety and baseline", timeframe: "First sessions, or after a seizure or medicine change",
        goals: ["Agreed seizure plan", "Baseline fitness and balance"],
        precautions: ["Clear space, no heights or water", "Stop if warning signs appear"],
        exercises: [
          { name: "Walking", dosage: "10–20 min, RPE 11–12 (6–20 scale), most days", cues: "Note any warning signs.", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2 × 10, twice a week", cues: "Chair against a wall.", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supported single-leg balance", dosage: "3 × 30 s each leg", cues: "Next to a bench.", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Plan documented and understood", "Sessions completed without seizure-related or balance problems"]
      },
      {
        name: "Build fitness and strength", timeframe: "Weeks 2–12",
        goals: ["About 150 minutes a week of moderate activity", "Whole-body strength"],
        precautions: ["Prefer recumbent or static cycle if falls are likely", "No free weights overhead without a spotter"],
        exercises: [
          { name: "Stationary cycle", dosage: "20–30 min at RPE 12–14, 3 days a week", cues: "Stable seat, away from hard edges.", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Squat", dosage: "3 × 10, twice a week", cues: "Bodyweight first.", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Band row", dosage: "3 × 12, twice a week", cues: "Seated if balance is affected.", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Bridge", dosage: "3 × 12", cues: "Floor based and safe.", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Tolerates target dose", "Seizure pattern unchanged in diary"]
      },
      {
        name: "Participation", timeframe: "Ongoing",
        goals: ["Return to chosen sport", "Confident self-management"],
        precautions: ["Match sport to ILAE risk group and medical advice [r4]", "Companion who knows first aid for higher-risk settings"],
        exercises: [
          { name: "Running or team practice", dosage: "2–3 sessions a week", cues: "Hydrate, sleep well, know triggers.", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Gym strength", dosage: "2–3 sets of 8–12, 2 days a week", cues: "Machines or a trained spotter.", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Treadmill intervals", dosage: "20 min, 1–2 days a week", cues: "Safety clip on.", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } }
        ],
        progressionCriteria: ["Person can explain their risks and plan", "Review after any change in seizures"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Specialist advice on the sport where risk is moderate or major [r4]", "Seizure type, likelihood, triggers and timing considered [r4]", "Injuries from seizures rehabilitated", "Supervision and first aid plan in place"],
    tests: ["Sport-specific fitness and skill tests", "Balance and reaction screen if medicines have changed"]
  },

  prognosis: "Many people become seizure-free with medicines, while failure of two adequate medicine schedules defines drug resistance [r7]. SUDEP risk is about 0.22 per 1000 patient-years in children and 1.2 per 1000 in adults; generalised tonic-clonic seizures, especially when frequent, are the major risk factor [r6].",
  prevention: ["Prevent causes such as head injury and stroke", "Adherence, sleep and alcohol moderation to reduce seizures (clinical advice)", "Night-time and water safety planning"],
  clinicalPearls: [
    "Time every seizure with a clock: estimates are unreliable",
    "After a convulsive seizure with shoulder pain and blocked external rotation, think posterior dislocation",
    "New unsteadiness may be medicine toxicity: contact the prescriber",
    "Ask what the person has been told not to do; much of it may be unnecessary [r4]",
    "Status is treated by time: do not wait to see if it stops after 5 minutes [r3]"
  ],
  related: ["functional-neurological-disorder", "traumatic-brain-injury", "ischaemic-stroke", "brain-tumour", "cerebral-palsy"],

  safety: {
    beforeTreatment: [
      "Read the seizure plan: types, usual duration, triggers, rescue medicine and who can give it",
      "Ask about seizures since the last session, missed doses, medicine changes, illness, sleep and alcohol",
      "Check alertness, balance and any new injury or neurological symptom; defer exercise if not back to usual",
      "Make the area safe; know how to call for help; check glucose where diabetes coexists",
      "Screen for craniectomy, recent neurosurgery, pregnancy and cardiac disease, and follow their limits"
    ],
    stopCriteria: [
      "Warning signs or aura: stop, move the person down to a safe position",
      "Seizure: protect the head, clear hazards, do not restrain, put nothing in the mouth, time it; turn onto the side when jerking stops, or straight away if there is vomit, fluid or food in the mouth (first aid convention)",
      "After the jerking stops, check breathing: if absent or not normal, call an ambulance and start CPR",
      "Focal seizure with altered awareness: do not restrain; guide away from hazards, time it and stay until fully recovered (first aid convention)",
      "In a wheelchair: apply brakes, leave the lap belt or harness on and support the head; move out only if breathing is obstructed or the person is unsafe in the chair (first aid convention)",
      "In water: support the head with the face out of the water, get the person out as soon as it can be done safely, call an ambulance (first aid convention)",
      "Call an ambulance at 5 minutes or for repeated seizures without recovery [r3]; also for a first seizure, injury, breathing problems, water, pregnancy, diabetes, slow recovery, or after rescue medicine unless the written plan says otherwise (first aid convention; follow local policy)",
      "Do not resume exercise that day after a tonic-clonic seizure (clinical convention)",
      "Chest pain, palpitations or collapse without typical seizure features: emergency assessment"
    ],
    precautions: [
      "No unsupervised swimming, hydrotherapy, climbing or work at height unless cleared; hydrotherapy needs a rescue plan and local approval",
      "Guard treadmills and avoid heavy overhead free weights without spotting",
      "Padded, clear treatment area; plinth low with someone nearby",
      "Sport restrictions follow individual risk assessment and local law [r4]",
      "Electrical stimulation: do not apply over the head or neck; check with the treating neurologist before using it elsewhere (clinical convention)",
      "Implanted vagus nerve or brain stimulator: no diathermy, including shortwave and microwave; check the manufacturer's instructions before ultrasound or electrical stimulation"
    ]
  },

  references: [
    { id: "r1", citation: "Fisher RS, Acevedo C, Arzimanoglou A, et al. ILAE official report: a practical clinical definition of epilepsy. Epilepsia. 2014;55(4):475-82.", pmid: "24730690", doi: "10.1111/epi.12550", type: "consensus-statement", year: 2014 },
    { id: "r2", citation: "Fiest KM, Sauro KM, Wiebe S, et al. Prevalence and incidence of epilepsy: A systematic review and meta-analysis of international studies. Neurology. 2017;88(3):296-303.", pmid: "27986877", doi: "10.1212/WNL.0000000000003509", type: "meta-analysis", year: 2017 },
    { id: "r3", citation: "Trinka E, Cock H, Hesdorffer D, et al. A definition and classification of status epilepticus--Report of the ILAE Task Force on Classification of Status Epilepticus. Epilepsia. 2015;56(10):1515-23.", pmid: "26336950", doi: "10.1111/epi.13121", type: "consensus-statement", year: 2015 },
    { id: "r4", citation: "Capovilla G, Kaufman KR, Perucca E, et al. Epilepsy, seizures, physical exercise, and sports: A report from the ILAE Task Force on Sports and Epilepsy. Epilepsia. 2016;57(1):6-12.", pmid: "26662920", doi: "10.1111/epi.13261", type: "consensus-statement", year: 2016 },
    { id: "r5", citation: "Beniczky S, Trinka E, Wirrell E, et al. Updated classification of epileptic seizures: Position paper of the International League Against Epilepsy. Epilepsia. 2025;66(6):1804-1823.", pmid: "40264351", doi: "10.1111/epi.18338", type: "consensus-statement", year: 2025 },
    { id: "r6", citation: "Harden C, Tomson T, Gloss D, et al. Practice guideline summary: Sudden unexpected death in epilepsy incidence rates and risk factors. Neurology. 2017;88(17):1674-1680.", pmid: "28438841", doi: "10.1212/WNL.0000000000003685", type: "clinical-practice-guideline", year: 2017 },
    { id: "r7", citation: "Kwan P, Arzimanoglou A, Berg AT, et al. Definition of drug resistant epilepsy: consensus proposal by the ad hoc Task Force of the ILAE Commission on Therapeutic Strategies. Epilepsia. 2010;51(6):1069-77.", pmid: "19889013", doi: "10.1111/j.1528-1167.2009.02397.x", type: "consensus-statement", year: 2010 },
    { id: "r8", citation: "Glauser T, Shinnar S, Gloss D, et al. Evidence-Based Guideline: Treatment of Convulsive Status Epilepticus in Children and Adults: Report of the Guideline Committee of the American Epilepsy Society. Epilepsy Curr. 2016;16(1):48-61.", pmid: "26900382", doi: "10.5698/1535-7597-16.1.48", type: "clinical-practice-guideline", year: 2016 },
    { id: "r9", citation: "Huang Y, Nevitt SJ, Mayer J, et al. Service delivery, behavioural, and self-management interventions for adults with epilepsy. Cochrane Database Syst Rev. 2025;9(9):CD015284.", pmid: "40990160", doi: "10.1002/14651858.CD015284.pub2", type: "systematic-review", year: 2025 },
    { id: "r10", citation: "Duñabeitia I, Bidaurrazaga-Letona I, Diz JC, et al. Effects of physical exercise in people with epilepsy: A systematic review and meta-analysis. Epilepsy Behav. 2022;137(Pt A):108959.", pmid: "36399947", doi: "10.1016/j.yebeh.2022.108959", type: "meta-analysis", year: 2022 }
  ],

  animation: {
    title: "From focal onset to a generalised seizure",
    phases: [
      {
        type: "moi", label: "Seizure", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "athlete", pose: "stand", root: { x: 0 } },
          { t: 1.8, actor: "athlete", pose: "head-hold", root: { x: 0 } },
          { t: 3.0, actor: "athlete", pose: "faint", root: { x: 0 } },
          { t: 4.2, actor: "athlete", pose: "collapse", root: { x: 0 } },
          { t: 4.7, actor: "athlete", pose: "collapse", joints: { elbowR: 60, kneeR: 40, shoulderR: 30 }, root: { x: 0 } },
          { t: 5.2, actor: "athlete", pose: "collapse", root: { x: 0 } },
          { t: 6.4, actor: "athlete", pose: "lie-side", joints: { hipL: 60, kneeL: 85 }, root: { x: 0, yaw: 90, roll: 90, lift: -10 } }
        ],
        highlights: [{ t: [1.6, 4], at: "head" }],
        captions: [
          { t: 0, text: "A person may notice a warning feeling, which is itself a focal seizure." },
          { t: 2.8, text: "Awareness is lost and the body stiffens, then jerks rhythmically." },
          { t: 5.4, text: "Once jerking stops, turn them onto their side and stay until recovered." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Looking at the brain from the left side." }] },
      {
        type: "closeup", label: "Spread", duration: 10, scene: "brain-lateral",
        actions: [
          { t: 0, do: "highlight", target: "temporalLobe" },
          { t: 0.6, do: "wave", target: "temporalLobe" },
          { t: 0.8, do: "label", target: "temporalLobe", text: "Focal onset" },
          { t: 3.2, do: "activate", target: "frontalLobe" },
          { t: 4.2, do: "activate", target: "motorCortex" },
          { t: 4.4, do: "label", target: "motorCortex", text: "Motor cortex: jerking" },
          { t: 5.2, do: "activate", target: "parietalLobe" },
          { t: 5.8, do: "activate", target: "occipitalLobe" },
          { t: 8, do: "reset", target: "temporalLobe" },
          { t: 8, do: "reset", target: "frontalLobe" },
          { t: 8, do: "reset", target: "motorCortex" },
          { t: 8, do: "reset", target: "parietalLobe" },
          { t: 8, do: "reset", target: "occipitalLobe" }
        ],
        captions: [
          { t: 0, text: "Here a group of neurones in the temporal lobe starts firing together." },
          { t: 3.2, text: "The activity recruits neighbouring networks." },
          { t: 5.4, text: "It can spread to both sides of the brain, producing a tonic-clonic seizure." },
          { t: 8, text: "Usually the brain's braking systems end it. If not, it becomes an emergency." }
        ]
      },
      {
        type: "micro", label: "Cells", duration: 8, tissue: "brain",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "ionic-flux" }, { t: 4.2, stage: "energy-crisis" }, { t: 6.2, stage: "recovery" }],
        captions: [
          { t: 0, text: "Normally, excitation and inhibition are kept in balance." },
          { t: 2, text: "In a seizure, ions and excitatory chemicals move as many neurones fire together." },
          { t: 4.2, text: "Energy demand rises sharply." },
          { t: 6.2, text: "Balance returns after the seizure; drowsiness and confusion fade." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N5" }
};
