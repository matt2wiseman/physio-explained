export default {
  id: "subarachnoid-haemorrhage",
  name: "Subarachnoid haemorrhage",
  shortName: "Subarachnoid haemorrhage",
  aka: ["SAH", "aSAH", "ruptured brain aneurysm", "ruptured berry aneurysm", "thunderclap headache bleed"],
  region: "brain",
  tissues: ["brain", "vascular"],
  onset: "acute",
  mechanismType: ["vascular"],
  populations: ["adults in mid-life", "women more often than men", "people who smoke", "people with high blood pressure"],
  sports: [],
  urgency: "emergency",
  summary: "Bleeding into the space around the brain, usually from a burst aneurysm. It causes a sudden severe headache and needs an ambulance. Early complications can cause further brain injury.",
  keyFacts: [
    { label: "Warning sign", value: "Sudden, severe headache that peaks within moments; call an ambulance" },
    { label: "Cause", value: "About 85% are from a ruptured intracranial aneurysm [r1]" },
    { label: "Seriousness", value: "About 15% die before reaching hospital and another 20% within 30 days [r1]" },
    { label: "Key complication", value: "Delayed cerebral ischaemia in the days after the bleed" },
    { label: "Physio role", value: "Careful early mobilisation once the aneurysm is secured, then longer-term rehabilitation" }
  ],
  overview: "A sudden, explosive headache, collapse, or a headache with neck stiffness or drowsiness is an emergency: call an ambulance. Do not exercise, massage or treat the neck.\n\nIn a subarachnoid haemorrhage (SAH), blood spreads into the fluid-filled space around the brain. Most non-traumatic cases come from a ruptured aneurysm on an artery at the base of the brain [r1]. Care aims to prevent rebleeding, secure the aneurysm, and detect complications early [r2].\n\nPhysiotherapists work with these patients in intensive care, on the ward and for months afterwards. Early work is guided by the neurosurgical and intensive care team.",

  epidemiology: {
    text: "A meta-analysis of 75 population studies put crude worldwide incidence at 7.9 per 100 000 person-years, falling from 10.2 in 1980 to 6.1 in 2010, in step with falls in blood pressure and smoking [r3]. The mean age affected is about 55 years and about two-thirds of patients are female [r1]. The meta-analysis estimated a smaller female excess (risk ratio 1.3, uncertain) [r3].",
    riskFactors: {
      intrinsic: ["Intracranial aneurysm", "Female sex and older age [r3]", "Family history of aneurysm or SAH", "Some inherited connective tissue or kidney conditions"],
      extrinsic: ["High blood pressure [r3]", "Smoking [r3]", "Heavy alcohol use", "Stimulant drug use"]
    }
  },

  mechanism: {
    summary: "A weak pouch in an artery wall bursts. Blood under arterial pressure floods the subarachnoid space, raising pressure inside the skull and irritating the brain and its vessels.",
    sequence: [
      "An aneurysm forms at a branch point of an artery at the base of the brain.",
      "The thin wall ruptures, sometimes during exertion, often at rest.",
      "Blood spreads into the subarachnoid space and pressure inside the skull rises sharply.",
      "Sudden severe headache occurs, sometimes with vomiting, collapse or loss of consciousness.",
      "The aneurysm can rebleed until it is coiled or clipped.",
      "Over the following days, vessels may narrow and parts of the brain may become ischaemic [r4]."
    ],
    variants: [
      { name: "Aneurysmal", description: "From a ruptured aneurysm; the focus of this entry [r1]." },
      { name: "Traumatic", description: "Follows head injury; managed as part of traumatic brain injury." },
      { name: "Non-aneurysmal spontaneous", description: "No aneurysm found on angiography, often a milder course (clinical convention)." }
    ]
  },

  anatomy: {
    text: "The subarachnoid space lies between the arachnoid and the pia and holds cerebrospinal fluid and the large arteries. The circle of Willis at the base of the brain is where most aneurysms form.",
    structures: [
      { name: "Anterior communicating artery", role: "Joins the two anterior cerebral arteries; a common aneurysm site" },
      { name: "Middle cerebral artery branch point", role: "Another common site" },
      { name: "Posterior communicating artery", role: "Aneurysms here can affect the third cranial nerve" },
      { name: "Subarachnoid space and ventricles", role: "Blood here can block fluid drainage and cause hydrocephalus" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Early brain injury follows the sudden pressure rise and reduced flow at the time of rupture. Later, delayed cerebral ischaemia can cause deterioration or infarction. It is related to, but not the same as, angiographic vasospasm, and probably has several causes [r4,r5].",
    structures: [
      { name: "Artery wall", effect: "Ruptured aneurysm with risk of rebleeding" },
      { name: "Cerebral vessels", effect: "Narrowing (vasospasm) and microvascular dysfunction" },
      { name: "Ventricles", effect: "Hydrocephalus, sometimes needing an external ventricular drain" },
      { name: "Brain tissue", effect: "Global and focal ischaemic injury" }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Weakness from brain injury, and deconditioning from bed rest" },
      { name: "Respiratory muscles", effect: "Weakness and poor cough in ventilated or drowsy patients" }
    ],
    cellular: [
      { phase: "Rupture and early brain injury", timing: "Minutes to 72 hours", description: "Pressure surge, low flow and cell stress (timing by clinical convention)." },
      { phase: "Delayed cerebral ischaemia window", timing: "About days 4 to 14", description: "Vessel narrowing and ischaemia can cause new deficits (clinical convention)." },
      { phase: "Recovery", timing: "Weeks to years", description: "Plasticity and adaptation; cognitive and mood problems often persist [r6]." }
    ],
    systems: [
      { system: "Cardiac", effect: "ECG changes and heart muscle stunning can follow the bleed (clinical convention)" },
      { system: "Respiratory", effect: "Pneumonia is common in hospital [r7]" },
      { system: "Endocrine and fluids", effect: "Low sodium and fluid disturbance are monitored (clinical convention)" },
      { system: "Cognitive and psychological", effect: "Memory, executive and language deficits, fatigue, anxiety and depression [r6]" }
    ]
  },

  grading: {
    system: "World Federation of Neurosurgical Societies (WFNS) scale at presentation (clinical convention)",
    grades: [
      { grade: "I", description: "Glasgow Coma Scale 15, no motor deficit" },
      { grade: "II–III", description: "Glasgow Coma Scale 13–14; III includes a motor deficit" },
      { grade: "IV–V", description: "Glasgow Coma Scale 7–12 (IV) or 3–6 (V)", prognosis: "Poorer outlook; neurological condition and age are the main prognostic factors [r1]" }
    ]
  },

  timeframes: {
    summary: "Acute care usually lasts weeks. Cognitive and fatigue problems can persist for months to years.",
    healing: [
      { phase: "Securing the aneurysm", startDay: 0, endDay: 2, description: "Coiling or clipping as early as feasible; rebleeding is an important early risk [r1]" },
      { phase: "Delayed ischaemia watch", startDay: 3, endDay: 14, description: "Close neurological monitoring, nimodipine and fluid care (clinical convention for timing)" },
      { phase: "Early rehabilitation", startDay: 14, endDay: 90, description: "Function, walking, cognition and fatigue" },
      { phase: "Long-term recovery", startDay: 90, endDay: 365, description: "Return to roles; support for thinking, mood and fatigue [r6]" }
    ],
    milestones: [
      { label: "First out-of-bed activity", day: 5, note: "Mean 5.4 days in one early mobilisation series [r8]" },
      { label: "Walking about 15 m", day: 11, note: "Mean 10.7 days in the same series [r8]" },
      { label: "Follow-up", day: 90, note: "Function, cognition, mood and vessel imaging (clinical convention)" }
    ],
    returnToSport: "Return is individual and set by the neurosurgical team after the aneurysm is secured. Build light activity first; avoid heavy straining and contact sport until cleared."
  },

  clinicalPresentation: {
    symptoms: ["Sudden, severe 'worst ever' headache", "Neck pain or stiffness", "Nausea and vomiting", "Sensitivity to light", "Brief loss of consciousness or collapse"],
    signs: ["Reduced consciousness", "Neck stiffness (may take hours to appear)", "Focal weakness or third nerve palsy in some", "Seizure", "Raised blood pressure"]
  },

  assessment: {
    subjective: ["Headache onset: how fast it peaked, activity at onset", "Collapse, seizure, vomiting", "Current headache, nausea and light sensitivity compared with yesterday", "Previous function, work and home"],
    observation: ["Conscious level and behaviour", "Drains, lines and monitoring", "Posture, breathing and cough"],
    palpation: ["Calf swelling and tenderness", "Chest expansion"],
    rangeOfMotion: ["Passive range in drowsy patients; avoid forceful neck movement"],
    strength: ["Limb strength compared with the previous recorded examination"],
    neuro: ["Glasgow Coma Scale, pupils, limb power, speech, before, during and after sessions", "Report any change at once: it may be delayed ischaemia or hydrocephalus"],
    functional: ["Bed mobility, sitting balance, transfers, walking, vestibular symptoms"],
    specialTests: [
      { name: "Ottawa SAH Rule", purpose: "Decide who with acute headache needs investigation (used by doctors)", procedure: "For alert adults with no neurological deficit and headache peaking within 1 hour: check age 40 or over, neck pain or stiffness, witnessed loss of consciousness, onset on exertion, thunderclap onset and limited neck flexion.", positive: "Any one item means SAH cannot be ruled out. Sensitivity 100% and specificity 15.3% in validation, so it rules out rather than rules in.", refs: ["r9"] }
    ],
    clinicalRules: [{ name: "Headache that peaks quickly", description: "A new severe headache reaching peak intensity within 1 hour needs urgent medical assessment; physiotherapists refer rather than apply the rule themselves [r9]." }],
    outcomeMeasures: [
      { name: "Modified Rankin Scale", use: "Overall disability" },
      { name: "Montreal Cognitive Assessment", use: "Cognitive screen (with the team)" },
      { name: "Fatigue Severity Scale", use: "Fatigue" },
      { name: "10-metre walk and Berg Balance Scale", use: "Mobility and balance" }
    ],
    imaging: [
      { modality: "Non-contrast CT", indication: "Urgently for suspected SAH", findings: "Blood in the subarachnoid space; in neurologically intact patients scanned within 6 hours and read by a qualified radiologist it detected all 121 bleeds, falling to 92.9% sensitivity overall [r10]" },
      { modality: "Lumbar puncture", indication: "Selected cases with a negative CT", findings: "Blood or xanthochromia" },
      { modality: "CT angiography or catheter angiography", indication: "Find the aneurysm", findings: "Aneurysm, vasospasm" }
    ]
  },

  differentials: [
    { name: "Migraine", id: "migraine", distinguishing: "Builds over minutes to hours and usually matches previous attacks; a first sudden severe headache must be investigated." },
    { name: "Intracerebral haemorrhage", id: "haemorrhagic-stroke", distinguishing: "Bleeding within brain tissue, usually with focal deficit." },
    { name: "Meningitis", id: "meningitis-encephalitis", distinguishing: "Fever, gradual onset, rash in some." },
    { name: "Ischaemic stroke or TIA", id: "transient-ischaemic-attack", distinguishing: "Focal deficit, usually without severe headache." },
    { name: "Cervical artery dissection or neck strain", distinguishing: "Neck pain after strain; new neurological signs or sudden onset need emergency assessment." }
  ],
  redFlags: [
    "Thunderclap or worst-ever headache: call an ambulance.",
    "In a known SAH patient: new or worse headache, drop in alertness (even slight), new confusion, agitation or unusual quietness, new weakness in an arm or leg, speech, vision or attention change, or seizure needs immediate medical review (rebleed, delayed ischaemia or hydrocephalus).",
    "New calf swelling, breathlessness or chest pain.",
    "Vomiting or a new pupil change."
  ],

  management: {
    principles: "Specialist neurocritical care: prevent rebleeding by securing the aneurysm, give nimodipine, watch for delayed ischaemia and hydrocephalus, and start rehabilitation as neurological and physiological stability allow [r2,r11].",
    medical: [
      { name: "Endovascular coiling or surgical clipping", description: "In aneurysms suitable for either, coiling led to less death or dependency at 1 year than clipping (23.7% versus 30.6%), with slightly more late rebleeding [r12]. Not all aneurysms suit coiling.", evidence: "strong", recommendation: "recommended", refs: ["r12"] },
      { name: "Oral nimodipine", description: "Reduces poor outcome and secondary ischaemia; the result rests largely on one large trial [r5]. Blood pressure can fall, so check before mobilising.", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Monitoring and management of complications", description: "Neurocritical care for delayed ischaemia, hydrocephalus and medical problems; evidence for many non-drug measures is poor [r11,r1].", evidence: "limited", recommendation: "recommended", refs: ["r11", "r1"] }
    ],
    physio: [
      { name: "Early progressive mobilisation after the aneurysm is secured", description: "A meta-analysis of 10 mostly retrospective studies (1292 patients) found mobilisation within 7 days was not associated with worse outcome, with shorter stay (about 6.6 days) and no excess of clinical vasospasm; evidence is low quality [r13]. Follow local criteria.", evidence: "limited", recommendation: "consider", refs: ["r13", "r8", "r7"] },
      { name: "Mobilising with an external ventricular drain", description: "Retrospective series suggest it is feasible with a protocol; transient headache, nausea and blood pressure changes occurred [r14]. Nursing or medical staff manage the drain level and clamping.", evidence: "very-limited", recommendation: "consider", refs: ["r14"] },
      { name: "Chest care, positioning and range of motion", description: "For drowsy or ventilated patients; avoid manoeuvres that provoke large rises in blood or intracranial pressure.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Rehabilitation for cognition, fatigue and return to roles", description: "Deficits in memory and executive function, fatigue and mood affect daily activities and work [r6]. Plan pacing and involve occupational therapy and psychology.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r6"] }
    ],
    education: ["Report any sudden or unusual headache straight away.", "Stop smoking and keep blood pressure controlled.", "Fatigue and concentration problems are common; pace activity.", "Ask the team about driving, flying, lifting and work."]
  },

  rehab: {
    overview: "Progression depends on neurological stability, not the calendar. Doses are clinical convention; evidence for any specific programme is weak.",
    stages: [
      {
        name: "Intensive care: protect and prepare",
        timeframe: "First days, especially before the aneurysm is secured",
        goals: ["Keep lungs clear", "Prevent complications of bed rest"],
        precautions: ["Before the aneurysm is secured, usually bed rest: only activity approved by the neurosurgical team, with no resisted exercise, mobilising or percussion and suction unless cleared (clinical convention)", "Nil by mouth until a swallow screen is passed", "Keep head of bed as ordered", "Avoid breath-holding and straining"],
        exercises: [
          { name: "Deep breathing", dosage: "5–10 breaths hourly while awake", cues: "Gentle, no forceful coughing", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Ankle pumps", dosage: "10 each hour awake", cues: "Relaxed breathing", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Gentle range of movement", dosage: "5–10 repetitions per joint, 1–2 times a day", cues: "Stop if headache rises", figure: { pose: "bed-supine", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Aneurysm secured", "Stable neurological examination and physiology"]
      },
      {
        name: "Early mobilisation",
        timeframe: "Once secured and stable, often within the first week",
        goals: ["Sit out of bed", "Stand, transfer and walk"],
        precautions: ["Check neurological status and blood pressure in each new position", "Have a ventricular or lumbar drain clamped if local policy requires, then re-levelled, by trained staff", "Pause for suspected delayed ischaemia until the team clears"],
        exercises: [
          { name: "Sitting on the edge of the bed", dosage: "5–15 minutes, 1–2 times a day", cues: "Feet supported, watch symptoms", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "2 × 5, progressing to 2 × 10", cues: "Breathe out as you stand", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Assisted walking", dosage: "Short walks, 2–3 times a day, RPE 9–11", cues: "Walk with help as needed", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Walks safely on the ward", "No symptom flare with activity"]
      },
      {
        name: "Fitness, balance and roles",
        timeframe: "After discharge, weeks to months",
        goals: ["Rebuild endurance and balance", "Manage fatigue and return to roles"],
        precautions: ["Gradual progression with medical clearance", "No maximal lifting until cleared"],
        exercises: [
          { name: "Walking or static cycling", dosage: "10–30 minutes, 3–5 days a week, RPE 11–13", cues: "Plan rest before fatigue builds", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Balance practice", dosage: "10 minutes, 3 days a week", cues: "Near a bench for safety", figure: { pose: "ex-tandem-walk", view: "anterior" } },
          { name: "Light strength work", dosage: "2 days a week, 2 × 10–15", cues: "Smooth, no breath-holding", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Meets daily function goals", "Fatigue manageable and self-paced"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Aneurysm secured and follow-up imaging acceptable to the neurosurgeon", "Blood pressure controlled", "Balance, cognition and fatigue adequate for the sport", "Medical clearance"],
    tests: []
  },
  prognosis: "Outcome depends mainly on neurological condition after the bleed and age [r1]. About 35% die before hospital or within 30 days [r1]. Many survivors have lasting memory, executive, mood and fatigue problems that affect daily life and work, even when movement recovers well [r6,r1].",
  prevention: ["Stop smoking [r3]", "Treat high blood pressure [r3]", "Moderate alcohol and avoid stimulant drugs", "Discuss screening if several close relatives have had aneurysms"],
  clinicalPearls: ["A change in alertness or speech during a session is an emergency until proven otherwise.", "A normal-looking walk can hide serious cognitive problems [r6].", "Check nimodipine timing and blood pressure before getting up.", "Ask about the headache at every session and compare with last time."],
  related: ["haemorrhagic-stroke", "ischaemic-stroke", "transient-ischaemic-attack", "migraine"],

  safety: {
    beforeTreatment: ["Confirm with the team that the aneurysm is secured, or what activity is allowed if not", "Read the latest neurological observations and delayed ischaemia status", "Check blood pressure, heart rate, oxygen saturation, intracranial pressure and drain orders if present"],
    stopCriteria: ["New or worsening headache, reduced alertness, new weakness, speech or pupil change, or seizure", "Mean arterial pressure below 70 or above 120 mmHg, or heart rate above 130 (adverse-event limits in one programme [r8]; follow local targets)", "Drain dislodged, leaking or left open or unlevelled, marked desaturation, chest pain or breathlessness (clinical convention; follow local policy)"],
    precautions: ["Unsecured ruptured aneurysm: no exertion, straining or breath-holding, and nothing beyond what the neurosurgical team has ordered (clinical convention)", "One programme deferred sessions for transcranial Doppler signs of vasospasm, intracranial pressure above 15 mmHg, no eye opening to voice, mean arterial pressure below 80 or above 110 mmHg, or heart rate below 40 [r8]", "External ventricular or lumbar drain: only trained staff level, clamp or unclamp it. Arrange this before sitting, standing, turning or changing bed height, and confirm afterwards that it is level and open as ordered (follow local policy)", "No food, drink or oral medicines until a swallow screen is passed (clinical convention)", "Falls and deconditioning risk"]
  },

  references: [
    { id: "r1", citation: "Etminan N, Macdonald RL. Neurovascular disease, diagnosis, and therapy: Subarachnoid hemorrhage and cerebral vasospasm. Handb Clin Neurol. 2021;176:135-169.", pmid: "33272393", doi: "10.1016/B978-0-444-64034-5.00009-2", type: "narrative-review", year: 2021 },
    { id: "r2", citation: "Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2023;54(7):e314-e370.", pmid: "37212182", doi: "10.1161/STR.0000000000000436", type: "clinical-practice-guideline", year: 2023 },
    { id: "r3", citation: "Etminan N, Chang HS, Hackenberg K, et al. Worldwide Incidence of Aneurysmal Subarachnoid Hemorrhage According to Region, Time Period, Blood Pressure, and Smoking Prevalence in the Population: A Systematic Review and Meta-analysis. JAMA Neurol. 2019;76(5):588-597.", pmid: "30659573", doi: "10.1001/jamaneurol.2019.0006", type: "meta-analysis", year: 2019 },
    { id: "r4", citation: "Vergouwen MD, Vermeulen M, van Gijn J, et al. Definition of delayed cerebral ischemia after aneurysmal subarachnoid hemorrhage as an outcome event in clinical trials and observational studies: proposal of a multidisciplinary research group. Stroke. 2010;41(10):2391-5.", pmid: "20798370", doi: "10.1161/STROKEAHA.110.589275", type: "consensus-statement", year: 2010 },
    { id: "r5", citation: "Dorhout Mees SM, Rinkel GJ, Feigin VL, et al. Calcium antagonists for aneurysmal subarachnoid haemorrhage. Cochrane Database Syst Rev. 2007;2007(3):CD000277.", pmid: "17636626", doi: "10.1002/14651858.CD000277.pub3", type: "systematic-review", year: 2007 },
    { id: "r6", citation: "Al-Khindi T, Macdonald RL, Schweizer TA. Cognitive and functional outcome after aneurysmal subarachnoid hemorrhage. Stroke. 2010;41(8):e519-36.", pmid: "20595669", doi: "10.1161/STROKEAHA.110.581975", type: "narrative-review", year: 2010 },
    { id: "r7", citation: "Yokobatake K, Ohta T, Kitaoka H, et al. Safety of early rehabilitation in patients with aneurysmal subarachnoid hemorrhage: A retrospective cohort study. J Stroke Cerebrovasc Dis. 2022;31(11):106751.", pmid: "36162375", doi: "10.1016/j.jstrokecerebrovasdis.2022.106751", type: "cohort", year: 2022 },
    { id: "r8", citation: "Olkowski BF, Devine MA, Slotnick LE, et al. Safety and feasibility of an early mobilization program for patients with aneurysmal subarachnoid hemorrhage. Phys Ther. 2013;93(2):208-15.", pmid: "22652987", doi: "10.2522/ptj.20110334", type: "cohort", year: 2013 },
    { id: "r9", citation: "Perry JJ, Stiell IG, Sivilotti ML, et al. Clinical decision rules to rule out subarachnoid hemorrhage for acute headache. JAMA. 2013;310(12):1248-55.", pmid: "24065011", doi: "10.1001/jama.2013.278018", type: "cohort", year: 2013 },
    { id: "r10", citation: "Perry JJ, Stiell IG, Sivilotti ML, et al. Sensitivity of computed tomography performed within six hours of onset of headache for diagnosis of subarachnoid haemorrhage: prospective cohort study. BMJ. 2011;343:d4277.", pmid: "21768192", doi: "10.1136/bmj.d4277", type: "cohort", year: 2011 },
    { id: "r11", citation: "Treggiari MM, Rabinstein AA, Busl KM, et al. Guidelines for the Neurocritical Care Management of Aneurysmal Subarachnoid Hemorrhage. Neurocrit Care. 2023;39(1):1-28.", pmid: "37202712", doi: "10.1007/s12028-023-01713-5", type: "clinical-practice-guideline", year: 2023 },
    { id: "r12", citation: "Molyneux A, Kerr R, Stratton I, et al. International Subarachnoid Aneurysm Trial (ISAT) of neurosurgical clipping versus endovascular coiling in 2143 patients with ruptured intracranial aneurysms: a randomised trial. Lancet. 2002;360(9342):1267-74.", pmid: "12414200", doi: "10.1016/s0140-6736(02)11314-6", type: "rct", year: 2002 },
    { id: "r13", citation: "Morello A, Spinello A, Staartjes VE, et al. Early versus delayed mobilization after aneurysmal subarachnoid hemorrhage: a systematic review and meta-analysis of efficacy and safety. Neurosurg Focus. 2023;55(6):E11.", pmid: "38262007", doi: "10.3171/2023.9.FOCUS23548", type: "meta-analysis", year: 2023 },
    { id: "r14", citation: "Yataco RA, Arnold SM, Brown SM, et al. Early Progressive Mobilization of Patients with External Ventricular Drains: Safety and Feasibility. Neurocrit Care. 2019;30(2):414-420.", pmid: "30357597", doi: "10.1007/s12028-018-0632-7", type: "cohort", year: 2019 }
  ],

  animation: {
    title: "How a subarachnoid haemorrhage happens",
    phases: [
      { type: "moi", label: "Sudden headache", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "person", pose: "stand" },
          { t: 1.6, actor: "person", pose: "head-hold" },
          { t: 3.6, actor: "person", pose: "dizzy-sway" },
          { t: 5.4, actor: "person", pose: "collapse" }
        ],
        highlights: [{ t: [1.2, 3.5], at: "head" }],
        captions: [
          { t: 0, text: "An ordinary moment." },
          { t: 1.6, text: "A sudden, explosive headache strikes." },
          { t: 4, text: "The person may collapse. Call an ambulance." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "The source is usually an artery at the base of the brain." }] },
      { type: "closeup", label: "Aneurysm bursts", duration: 10, scene: "brain-base",
        actions: [
          { t: 0, do: "highlight", target: "anteriorCerebrals" },
          { t: 0.2, do: "camera", at: "anteriorCommunicating", zoom: 1.7, dur: 1.2 },
          { t: 0.4, do: "label", target: "anteriorCerebrals", at: "anteriorCommunicating", text: "Weak pouch in the wall" },
          { t: 2.2, do: "rupture", target: "anteriorCerebrals", at: "anteriorCommunicating" },
          { t: 3, do: "bleed", target: "subarachnoidSpace", at: "anteriorCommunicating", amount: 0.8 },
          { t: 3.8, do: "label", target: "subarachnoidSpace", at: "basilarTip", text: "Blood around the brain" },
          { t: 6.6, do: "fade", target: "cerebrum", to: 0.3 },
          { t: 6.8, do: "spasm", target: "middleCerebrals" },
          { t: 7.2, do: "label", target: "middleCerebrals", at: "mcaBifurcation", text: "Vessels can narrow" }
        ],
        captions: [
          { t: 0, text: "An aneurysm is a thin-walled pouch at an artery branch." },
          { t: 2.2, text: "It bursts and blood spreads under arterial pressure." },
          { t: 4.5, text: "Pressure inside the skull rises." },
          { t: 6.8, text: "Days later, arteries may narrow and starve areas of brain." }
        ] },
      { type: "micro", label: "Brain cells", duration: 9, tissue: "brain-ischaemia", variant: "haemorrhage",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2, stage: "haemorrhage" }, { t: 4, stage: "energy-failure" }, { t: 5.8, stage: "inflammation" }, { t: 7.4, stage: "plasticity" }
        ],
        captions: [
          { t: 0, text: "Healthy neurones and supporting cells." },
          { t: 2, text: "Blood irritates the brain and its small vessels." },
          { t: 4, text: "Cells run short of energy if flow falls." },
          { t: 5.8, text: "Inflammation follows." },
          { t: 7.4, text: "Surviving networks adapt with time and practice." }
        ] }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N1" }
};
