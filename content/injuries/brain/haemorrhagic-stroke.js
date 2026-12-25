export default {
  id: "haemorrhagic-stroke",
  name: "Intracerebral haemorrhage (haemorrhagic stroke)",
  shortName: "Haemorrhagic stroke",
  aka: ["intracerebral haemorrhage", "ICH", "brain bleed", "haemorrhagic stroke", "intraparenchymal haemorrhage", "cerebral haemorrhage", "hypertensive bleed"],
  region: "brain",
  tissues: ["brain", "vascular"],
  onset: "acute",
  mechanismType: ["vascular"],
  populations: ["older adults", "people with high blood pressure", "people taking anticoagulants", "people with cerebral amyloid angiopathy"],
  sports: [],
  urgency: "emergency",
  summary: "Bleeding into the brain tissue from a ruptured small vessel. Sudden weakness with headache, vomiting or drowsiness needs an ambulance; rehabilitation is task-specific once the person is stable.",
  keyFacts: [
    { label: "Incidence", value: "24.6 per 100 000 person-years worldwide in a meta-analysis of population studies" },
    { label: "Typical recovery", value: "Highly variable. About 40% died within 1 month in pooled older studies; 12–39% were independent in the six studies that reported it" },
    { label: "Key test", value: "Only brain imaging separates a bleed from a blocked artery: call an ambulance" },
    { label: "Imaging", value: "Urgent non-contrast CT; vessel imaging for a structural cause" },
    { label: "Early care", value: "A bundle including rapid blood pressure lowering improved outcome in a large international trial" }
  ],
  overview: "Sudden weakness, speech or vision change, especially with severe headache, vomiting or growing drowsiness, is an emergency. Call an ambulance. A bleed cannot be told from a clot without a scan [r1].\n\nIntracerebral haemorrhage (ICH) is bleeding inside the brain tissue. High blood pressure is the most common cause (about 65% of spontaneous ICH in a review), followed by causes such as cerebral amyloid angiopathy, vascular malformations and anticoagulant medicines [r2]. ICH made up 28.8% of new strokes worldwide in 2021 [r3].\n\nThe clot presses on tissue, can keep growing on the first day, and is followed by swelling and chemical injury [r2]. Acute care controls blood pressure, glucose, temperature and clotting [r4], sometimes with surgery [r5]. Physiotherapy starts once stable and follows stroke rehabilitation principles.",

  epidemiology: {
    text: "A meta-analysis of 36 population-based studies (8145 patients, 1980–2008) found an incidence of 24.6 per 100 000 person-years, rising steeply with age and highest in Asian populations (51.8 per 100 000). Median 1-month case fatality was 40.4%, and independence rates ranged from 12% to 39% in the six studies reporting function [r6]. These data predate current acute care. Globally, ICH was 28.8% of incident strokes in 2021 [r3].",
    riskFactors: {
      intrinsic: ["Older age [r6]", "Cerebral amyloid angiopathy [r2]", "Vascular malformation or aneurysm [r2]", "Previous intracerebral haemorrhage"],
      extrinsic: ["High blood pressure (the most common cause; modifiable) [r2]", "Anticoagulant medicines [r2]", "Heavy alcohol use and smoking (modifiable)", "Antiplatelet medicines and stimulant drug use"]
    }
  },

  mechanism: {
    summary: "A weakened artery, often a small deep perforator damaged by long-standing high blood pressure or a surface vessel affected by amyloid, ruptures into brain tissue. The clot compresses and displaces tissue.",
    sequence: [
      "A damaged small artery or malformed vessel ruptures.",
      "Blood collects in the tissue, commonly the putamen, thalamus or a lobe [r2].",
      "The clot disrupts cells and may raise pressure inside the skull [r2].",
      "Symptoms start suddenly: weakness, speech change, headache, vomiting or drowsiness.",
      "In some people the clot expands during the first day [r2].",
      "Swelling around the clot increases and peaks around the second week [r2]."
    ],
    variants: [
      { name: "Deep (hypertensive)", description: "Putamen, caudate or thalamus, the most common sites [r2]." },
      { name: "Lobar", description: "Nearer the surface; amyloid angiopathy is a key cause in older people [r7]." },
      { name: "Cerebellar", description: "Imbalance and vomiting; surgical decompression can be life-saving [r2]." },
      { name: "Brainstem (pontine)", description: "Often severe with high mortality [r2]." },
      { name: "Intraventricular extension", description: "Blood enters the ventricles and predicts worse outcome [r2]; hydrocephalus may need a drain." }
    ]
  },

  anatomy: {
    text: "The basal ganglia and thalamus are supplied by small perforating arteries that arise directly from large vessels. The internal capsule, which carries the corticospinal tract, lies between them, so a small deep bleed can cause dense weakness.",
    structures: [
      { name: "Lenticulostriate arteries", role: "Small branches to the basal ganglia and internal capsule, a common source of deep bleeding" },
      { name: "Putamen and thalamus", role: "Movement control and sensory relay" },
      { name: "Internal capsule", role: "Carries movement signals to the opposite side of the body" },
      { name: "Ventricles", role: "Fluid spaces that blood can enter and obstruct" },
      { name: "Cerebellum and brainstem", role: "Balance, coordination and vital functions" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The first injury is physical: blood splits and compresses tissue, and a large clot can raise intracranial pressure and cause herniation [r2]. The clot expands in about 20–40% of people on the first day, which predicts worse outcome [r2].\n\nSecondary injury follows from thrombin, the breakdown of red cells releasing haemoglobin and iron, inflammation and swelling; much of this mechanism evidence comes from animal studies [r2]. Surviving people usually see the clot resolve gradually, often leaving a cavity [r2].",
    structures: [
      { name: "Haematoma", effect: "Mass effect on nearby tissue [r2]" },
      { name: "Perihaematomal tissue", effect: "Oedema and injury from blood products and inflammation [r2]" },
      { name: "Internal capsule", effect: "Disruption causes contralateral weakness" },
      { name: "Ventricles", effect: "Blood can obstruct fluid flow (hydrocephalus)" }
    ],
    muscles: [
      { name: "Contralateral limb muscles", effect: "Weakness, often dense at first with deep bleeds, then possible spasticity" },
      { name: "Trunk muscles", effect: "Poor sitting balance and pushing towards the weak side can occur" },
      { name: "Swallowing and respiratory muscles", effect: "Aspiration risk, especially with reduced consciousness" }
    ],
    cellular: [
      { phase: "Primary injury", timing: "Minutes to hours", description: "Physical disruption and compression by the clot [r2]." },
      { phase: "Haematoma expansion", timing: "Mostly the first day", description: "Occurs in a subset of people [r2]." },
      { phase: "Inflammation", timing: "Hours to weeks (animal timing)", description: "Microglia activate early and peak around days 3–7 in animal models; neutrophils and monocytes enter [r2]." },
      { phase: "Oedema and blood breakdown", timing: "Days to weeks", description: "Swelling peaks around the second week; iron from red cells adds injury [r2]." },
      { phase: "Resolution and plasticity", timing: "Weeks to months", description: "Clot is cleared and surviving networks adapt [r2]." }
    ],
    systems: [
      { system: "Nervous", effect: "Weakness, sensory loss, speech, vision, attention and consciousness changes" },
      { system: "Cardiovascular", effect: "Blood pressure is often high acutely and needs tight medical control [r4]" },
      { system: "Endocrine and temperature", effect: "High glucose and fever are managed as part of care bundles [r4]" },
      { system: "Vascular", effect: "Immobility raises venous thromboembolism risk while anticoagulants are restricted [r8]" },
      { system: "Psychological", effect: "Fear of another bleed, low mood and fatigue" }
    ]
  },

  grading: {
    system: "ICH Score for 30-day mortality risk, from one hospital series [r9]",
    grades: [
      { grade: "GCS 3–4: 2 points; 5–12: 1; 13–15: 0", description: "Level of consciousness" },
      { grade: "Age 80 or over: 1", description: "Age" },
      { grade: "Below the tentorium: 1", description: "Brainstem or cerebellar origin" },
      { grade: "Volume 30 cm³ or more: 1", description: "Clot size" },
      { grade: "Intraventricular blood: 1", description: "Extension into ventricles", prognosis: "In the original series all 26 people scoring 0 survived and all 6 scoring 5 died; it guides risk, not individual decisions" }
    ]
  },

  timeframes: {
    summary: "Early deterioration risk is highest in the first days; recovery then continues over months. Phases are typical, not limits.",
    healing: [
      { phase: "Hyperacute and unstable phase", startDay: 0, endDay: 3, description: "Monitoring for expansion, blood pressure control; activity guided by medical stability (clinical convention)" },
      { phase: "Swelling and early rehabilitation", startDay: 1, endDay: 21, description: "Oedema peaks around the second week [r2]; graded mobilisation" },
      { phase: "Active rehabilitation", startDay: 14, endDay: 180, description: "Intensive task and walking practice (clinical convention)" },
      { phase: "Long-term", startDay: 180, endDay: 730, description: "Fitness, participation and prevention of another bleed" }
    ],
    milestones: [
      { label: "Out of bed if stable", day: 3, note: "A small trial mobilised mild to moderate ICH at 24–72 hours [r10]" },
      { label: "Function review", day: 90, note: "Common outcome point [r10]" },
      { label: "Six-month review", day: 180, note: "Goals, mood, driving (clinical convention)" }
    ],
    returnToSport: "No fixed timeline. Return to vigorous exercise, work and driving depends on blood pressure control, cause of bleeding, function and local licensing rules; contact sport needs specialist clearance."
  },

  clinicalPresentation: {
    symptoms: ["Sudden weakness or numbness on one side", "Severe headache (not always present)", "Nausea and vomiting", "Speech, vision or balance change", "Increasing sleepiness"],
    signs: ["Reduced or falling Glasgow Coma Scale", "Hemiparesis, facial droop, gaze deviation", "Markedly raised blood pressure", "Neck stiffness if blood reaches the fluid spaces", "Seizures in some (about 8% in a review)"]
  },

  assessment: {
    subjective: ["Onset time and first symptoms", "Anticoagulant or antiplatelet use and blood pressure history", "Prior function, home, work and goals", "Headache, nausea, dizziness and fatigue now compared with baseline", "Communication and cognition supports needed"],
    observation: ["Level of alertness, pupils as recorded by nursing staff", "Posture, midline orientation and pushing behaviour", "Drains (external ventricular drain), lines and monitoring", "Breathing pattern and cough"],
    palpation: ["Calf tenderness, warmth or swelling", "Shoulder alignment on the weak side", "Muscle tone during slow passive movement"],
    rangeOfMotion: ["Shoulder, elbow, wrist, hand and ankle passive range", "Neck range only if not restricted by medical orders"],
    strength: ["MRC grading of major groups", "Grip and hand function when alert"],
    neuro: ["Glasgow Coma Scale and any change", "Tone, reflexes, sensation, coordination", "Visual fields, neglect, swallow status"],
    functional: ["Bed mobility and sitting balance", "Transfers and standing", "Walking with assistance level", "Upper limb tasks"],
    specialTests: [
      { name: "Glasgow Coma Scale trend", purpose: "Detect deterioration", procedure: "Score eye, verbal and motor responses before, during and after sessions, alongside nursing observations.", positive: "Any fall from baseline: stop and escalate (clinical convention).", refs: [] },
      { name: "NIHSS", purpose: "Quantify deficit", procedure: "Trained clinician scores the 15 items.", positive: "A rising score suggests deterioration (clinical convention).", refs: [] }
    ],
    clinicalRules: [{ name: "ICH Score", description: "Risk stratification at presentation; not a reason to withhold rehabilitation [r9]." }],
    outcomeMeasures: [
      { name: "Modified Rankin Scale", use: "Global disability, the main outcome in ICH trials [r4,r5]" },
      { name: "FIM motor score and Functional Ambulation Category", use: "Used in the ICH early mobilisation trial [r10]" },
      { name: "Berg Balance Scale and 10-metre walk", use: "Balance and walking progress" }
    ],
    imaging: [
      { modality: "Non-contrast CT brain", indication: "Immediately, and repeat if the person deteriorates", findings: "Fresh blood appears bright; size, site and ventricular extension" },
      { modality: "CT angiography or catheter angiography", indication: "Look for aneurysm or malformation", findings: "Vascular cause" },
      { modality: "MRI brain", indication: "Later, for cause", findings: "Microbleeds and superficial siderosis in amyloid angiopathy, per the Boston criteria v2.0 [r7]" }
    ]
  },

  differentials: [
    { name: "Ischaemic stroke", id: "ischaemic-stroke", distinguishing: "Looks the same at the bedside; CT separates them." },
    { name: "Subarachnoid haemorrhage", id: "subarachnoid-haemorrhage", distinguishing: "Thunderclap headache and neck stiffness, often without focal weakness." },
    { name: "Traumatic brain haemorrhage", id: "traumatic-brain-injury", distinguishing: "Clear head trauma history." },
    { name: "Brain tumour with bleeding", id: "brain-tumour", distinguishing: "Preceding progressive symptoms; MRI." },
    { name: "Hypoglycaemia or seizure", id: "epilepsy", distinguishing: "Glucose check and history." }
  ],
  redFlags: [
    "Falling consciousness, new pupil change, worsening headache or repeated vomiting: stop, activate the rapid response team.",
    "New or worse weakness or speech change: emergency medical review and repeat scan.",
    "Seizure: protect from injury, time it, call for help.",
    "Calf swelling, chest pain or sudden breathlessness: possible DVT or pulmonary embolism; escalate."
  ],

  management: {
    principles: "Acute care aims to limit expansion and protect the brain: reverse clotting problems, control blood pressure and other physiology, treat in a stroke or intensive care unit, and consider surgery for selected people [r1,r4]. Rehabilitation then follows stroke principles with goal setting, repetition and progressive intensity [r11], paced to consciousness, blood pressure and fatigue. In Australia, check the current online version of the living Clinical Guidelines for Stroke Management [r12].",
    medical: [
      { name: "Care bundle with early intensive blood pressure lowering", description: "Protocols for blood pressure, glucose, temperature and abnormal anticoagulation; in 7036 patients, poor outcome was less likely (common odds ratio 0.86) [r4].", evidence: "strong", recommendation: "recommended", refs: ["r4", "r1"] },
      { name: "Anticoagulation reversal", description: "Specific agents for the medicine involved. Andexanet improved haemostatic efficacy over usual care for factor Xa inhibitor bleeds (67.0% versus 53.1%) but had more thrombotic events, including ischaemic stroke (6.5% versus 1.5%), and no clear difference in disability [r13]. Report any new neurological sign.", evidence: "moderate", recommendation: "consider", refs: ["r13", "r1"] },
      { name: "Early minimally invasive clot removal", description: "In the ENRICH trial (surgery within 24 hours, lobar or anterior basal ganglia bleeds), function at 180 days was better, with the benefit attributable to lobar bleeds [r5].", evidence: "moderate", recommendation: "consider", refs: ["r5"] },
      { name: "External ventricular drain or decompression", description: "For hydrocephalus or cerebellar bleeds with brainstem pressure; decompression can be life-saving [r2].", evidence: "limited", recommendation: "consider", refs: ["r2", "r1"] },
      { name: "Venous thromboembolism prevention", description: "Intermittent pneumatic compression reduced proximal DVT in immobile stroke patients (8.5% versus 12.1%) [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r8"] }
    ],
    physio: [
      { name: "Mobilisation at 24–72 hours for mild to moderate ICH", description: "Once stable. In a 60-person trial, early out-of-bed sessions (30 minutes, 5 days a week) improved FIM motor scores and shortened stroke centre stay [r10].", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Intensive very early mobilisation in the first 24 hours", description: "In AVERT (ischaemic and haemorrhagic stroke), the high-dose protocol worsened 3-month outcome [r14], and 14-day deaths were higher (adjusted odds ratio 1.76), with exploratory signals in ICH [r15].", evidence: "moderate", recommendation: "not-recommended", refs: ["r14", "r15"] },
      { name: "Task-specific and walking practice", description: "Repeated practice of functional tasks, progressed by intensity; physical rehabilitation likely helps function and mobility after stroke [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r11"] },
      { name: "Fitness and strength training", description: "Walking-based cardiorespiratory and mixed training improve fitness and walking after stroke [r16]. Confirm blood pressure control and avoid breath-holding with heavy loads.", evidence: "moderate", recommendation: "recommended", refs: ["r16"] },
      { name: "Positioning, shoulder care and respiratory care", description: "Head-of-bed per orders, support the weak arm, help clear secretions without provoking blood pressure surges.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: ["A brain bleed is an emergency and another one is possible: take blood pressure medicine.", "Ask before restarting any blood thinner or anti-inflammatory medicine.", "Recovery takes months and practice matters.", "Seek urgent help for sudden headache, weakness or drowsiness."]
  },

  rehab: {
    overview: "Progress by medical stability and criteria. Keep blood pressure within the ordered limits, monitor symptoms and build intensity gradually. Dosages are typical clinical ranges unless cited.",
    stages: [
      {
        name: "Acute unit",
        timeframe: "Days 0–7",
        goals: ["Stay safe and prevent complications", "Start upright sitting and transfers when cleared"],
        precautions: ["Follow ordered blood pressure limits and activity orders", "No intensive or prolonged out-of-bed activity in the first 24 hours [r14,r15]", "Nil by mouth until a swallow screen is passed [r17]", "Do not strain or breath-hold", "Before any change of position, have the nurse or doctor clamp a ventricular drain if local policy requires, then re-level and unclamp afterwards"],
        exercises: [
          { name: "Ankle pumps and gentle limb movement", dosage: "10 repetitions hourly while awake (clinical convention)", cues: "Breathe normally", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Graded head-up and edge-of-bed sitting", dosage: "Start a few minutes, increase as observations stay stable", cues: "Check blood pressure and symptoms", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Deep breathing", dosage: "5 slow breaths, several times a day", cues: "No forceful coughing drills unless needed", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Neurological status stable", "Blood pressure within ordered range when upright"]
      },
      {
        name: "Early rehabilitation",
        timeframe: "Week 1 to about 3 months",
        goals: ["Regain transfers and walking", "Use the weak arm in tasks"],
        precautions: ["Watch for headache or new signs", "Moderate effort only until the team clears more"],
        exercises: [
          { name: "Sit-to-stand practice", dosage: "3 × 8–10, daily", cues: "Exhale as you stand", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Assisted walking", dosage: "Short bouts totalling 15–30 minutes a day", cues: "Right aid, right help", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Reaching and grasping tasks", dosage: "Many repetitions, daily", cues: "Real objects", figure: { pose: "ex-task-reach", view: "lateral", props: ["table", "cup", "chair"] } },
          { name: "Standing balance and weight shift", dosage: "3 × 10 each way", cues: "Hold a rail", figure: { pose: "ex-weight-shift", view: "lateral" } }
        ],
        progressionCriteria: ["Safe mobility plan for discharge", "Tolerates sessions of 30–45 minutes without adverse signs (clinical convention)"]
      },
      {
        name: "Community rehabilitation and fitness",
        timeframe: "3 months onwards",
        goals: ["Build walking speed, endurance and strength", "Resume roles"],
        precautions: ["Blood pressure checked and controlled", "Avoid maximal lifts and contact unless cleared"],
        exercises: [
          { name: "Walking or treadmill training", dosage: "20–40 minutes, 3–5 times a week, moderate effort (RPE 11–14, clinical convention)", cues: "Talk test", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Stationary cycling", dosage: "20–30 minutes, 3 times a week", cues: "Steady breathing", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Submaximal strength circuit", dosage: "2–3 sets of 10–15, twice a week", cues: "Breathe out on effort", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Heel-to-toe and stepping balance", dosage: "3 × 30 seconds, most days", cues: "Support nearby", figure: { pose: "ex-tandem-walk", view: "lateral" } }
        ],
        progressionCriteria: ["Independent home programme", "Participation goals reviewed"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cause of bleeding identified and treated or controlled", "Blood pressure controlled", "Balance, cognition and vision safe", "Specialist clearance before contact, heavy lifting or driving"],
    tests: ["6-minute walk test", "Berg Balance Scale or Mini-BESTest"]
  },
  prognosis: "Early mortality is high and depends strongly on consciousness, clot size, site, age and ventricular blood [r9,r6]. Survivors can keep improving with rehabilitation, although recovery is often incomplete [r2]. The risk of another bleed depends on the cause, such as blood pressure control or amyloid angiopathy [r1,r7].",
  prevention: ["Control blood pressure", "Review anticoagulant and antiplatelet need with the doctor", "Limit alcohol and stop smoking"],
  clinicalPearls: ["Check the observation chart and orders every session: the situation can change within hours in the first days.", "A falling GCS matters more than any exercise plan.", "Lobar bleeds in older people raise the question of amyloid angiopathy [r7].", "Avoid Valsalva during transfers and strength work."],
  related: ["ischaemic-stroke", "subarachnoid-haemorrhage", "transient-ischaemic-attack", "traumatic-brain-injury"],

  safety: {
    beforeTreatment: ["Latest imaging result, medical orders and blood pressure limits", "Use the written blood pressure target; the INTERACT3 care bundle aimed for systolic pressure below 140 mmHg [r4]", "GCS, pupils, blood pressure, heart rate, SpO2, temperature and pain or headache", "Anticoagulant status, VTE prophylaxis, drain settings and lines", "Swallow status and seizure history"],
    stopCriteria: ["Drop in GCS, new neurological signs, severe headache or vomiting: stop and call the rapid response team", "Blood pressure outside ordered limits (follow local policy)", "Seizure, chest pain, significant desaturation or new breathlessness", "Drain dislodged, leaking, or left open or unlevelled after a position change; new headache or drowsiness with a drain: stay with the person and call the nurse urgently (clinical convention)"],
    precautions: ["No breath-holding or heavy straining early on", "External ventricular drain: only staff trained in drain management adjust, level, clamp or unclamp it. Arrange this before sitting, standing, turning or changing bed height, and confirm afterwards that it is level and open as ordered (follow local policy)", "No food, drink or oral medicines until a swallow screen is passed; early screening is linked with less stroke pneumonia [r17]", "Support the weak arm, never pull on it, and do not use overhead pulleys, which were linked with more shoulder pain [r18]", "After craniectomy, protect the side without bone and use a helmet out of bed as ordered (clinical convention)", "Falls precautions, protect the weak shoulder", "Bleeding precautions"]
  },

  references: [
    { id: "r1", citation: "Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 Guideline for the Management of Patients With Spontaneous Intracerebral Hemorrhage: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2022;53(7):e282-e361.", pmid: "35579034", doi: "10.1161/STR.0000000000000407", type: "clinical-practice-guideline", year: 2022 },
    { id: "r2", citation: "Keep RF, Hua Y, Xi G. Intracerebral haemorrhage: mechanisms of injury and therapeutic targets. Lancet Neurol. 2012;11(8):720-31.", pmid: "22698888", doi: "10.1016/S1474-4422(12)70104-7", type: "narrative-review", year: 2012 },
    { id: "r3", citation: "GBD 2021 Stroke Risk Factor Collaborators. Global, regional, and national burden of stroke and its risk factors, 1990-2021: a systematic analysis for the Global Burden of Disease Study 2021. Lancet Neurol. 2024;23(10):973-1003.", pmid: "39304265", doi: "10.1016/S1474-4422(24)00369-7", type: "cross-sectional", year: 2024 },
    { id: "r4", citation: "Ma L, Hu X, Song L, et al. The third Intensive Care Bundle with Blood Pressure Reduction in Acute Cerebral Haemorrhage Trial (INTERACT3): an international, stepped wedge cluster randomised controlled trial. Lancet. 2023;402(10395):27-40.", pmid: "37245517", doi: "10.1016/S0140-6736(23)00806-1", type: "rct", year: 2023 },
    { id: "r5", citation: "Pradilla G, Ratcliff JJ, Hall AJ, et al. Trial of Early Minimally Invasive Removal of Intracerebral Hemorrhage. N Engl J Med. 2024;390(14):1277-1289.", pmid: "38598795", doi: "10.1056/NEJMoa2308440", type: "rct", year: 2024 },
    { id: "r6", citation: "van Asch CJ, Luitse MJ, Rinkel GJ, et al. Incidence, case fatality, and functional outcome of intracerebral haemorrhage over time, according to age, sex, and ethnic origin: a systematic review and meta-analysis. Lancet Neurol. 2010;9(2):167-76.", pmid: "20056489", doi: "10.1016/S1474-4422(09)70340-0", type: "meta-analysis", year: 2010 },
    { id: "r7", citation: "Charidimou A, Boulouis G, Frosch MP, et al. The Boston criteria version 2.0 for cerebral amyloid angiopathy: a multicentre, retrospective, MRI-neuropathology diagnostic accuracy study. Lancet Neurol. 2022;21(8):714-725.", pmid: "35841910", doi: "10.1016/S1474-4422(22)00208-3", type: "diagnostic-accuracy", year: 2022 },
    { id: "r8", citation: "CLOTS (Clots in Legs Or sTockings after Stroke) Trials Collaboration, Dennis M, Sandercock P, et al. Effectiveness of intermittent pneumatic compression in reduction of risk of deep vein thrombosis in patients who have had a stroke (CLOTS 3): a multicentre randomised controlled trial. Lancet. 2013;382(9891):516-24.", pmid: "23727163", doi: "10.1016/S0140-6736(13)61050-8", type: "rct", year: 2013 },
    { id: "r9", citation: "Hemphill JC, Bonovich DC, Besmertis L, et al. The ICH score: a simple, reliable grading scale for intracerebral hemorrhage. Stroke. 2001;32(4):891-7.", pmid: "11283388", doi: "10.1161/01.str.32.4.891", type: "cohort", year: 2001 },
    { id: "r10", citation: "Yen HC, Jeng JS, Chen WS, et al. Early Mobilization of Mild-Moderate Intracerebral Hemorrhage Patients in a Stroke Center: A Randomized Controlled Trial. Neurorehabil Neural Repair. 2020;34(1):72-81.", pmid: "31858865", doi: "10.1177/1545968319893294", type: "rct", year: 2020 },
    { id: "r11", citation: "Todhunter-Brown A, Sellers CE, Baer GD, et al. Physical rehabilitation approaches for the recovery of function and mobility following stroke. Cochrane Database Syst Rev. 2025;2(2):CD001920.", pmid: "39932103", doi: "10.1002/14651858.CD001920.pub4", type: "systematic-review", year: 2025 },
    { id: "r12", citation: "Hill K, English C, Campbell BCV, McDonald S, Pattuwage L, Bates P, et al. Feasibility of national living guideline methods: The Australian Stroke Guidelines. J Clin Epidemiol. 2022;142:184-193.", pmid: "34785347", doi: "10.1016/j.jclinepi.2021.11.020", type: "other", year: 2022 },
    { id: "r13", citation: "Connolly SJ, Sharma M, Cohen AT, et al. Andexanet for Factor Xa Inhibitor-Associated Acute Intracerebral Hemorrhage. N Engl J Med. 2024;390(19):1745-1755.", pmid: "38749032", doi: "10.1056/NEJMoa2313040", type: "rct", year: 2024 },
    { id: "r14", citation: "AVERT Trial Collaboration group. Efficacy and safety of very early mobilisation within 24 h of stroke onset (AVERT): a randomised controlled trial. Lancet. 2015;386(9988):46-55.", pmid: "25892679", doi: "10.1016/S0140-6736(15)60690-0", type: "rct", year: 2015 },
    { id: "r15", citation: "Bernhardt J, Borschmann K, Collier JM, et al. Fatal and Nonfatal Events Within 14 days After Early, Intensive Mobilization Poststroke. Neurology. 2021;96(8):e1156-e1166.", pmid: "33144512", doi: "10.1212/WNL.0000000000011106", type: "rct", year: 2021 },
    { id: "r16", citation: "Saunders DH, Sanderson M, Hayes S, et al. Physical fitness training for stroke patients. Cochrane Database Syst Rev. 2020;3(3):CD003316.", pmid: "32196635", doi: "10.1002/14651858.CD003316.pub7", type: "systematic-review", year: 2020 },
    { id: "r17", citation: "Eltringham SA, Kilner K, Gee M, et al. Impact of Dysphagia Assessment and Management on Risk of Stroke-Associated Pneumonia: A Systematic Review. Cerebrovasc Dis. 2018;46(3-4):99-107.", pmid: "30199856", doi: "10.1159/000492730", type: "systematic-review", year: 2018 },
    { id: "r18", citation: "Kumar R, Metter EJ, Mehta AJ, Chew T. Shoulder pain in hemiplegia. The role of exercise. Am J Phys Med Rehabil. 1990;69(4):205-8.", pmid: "2383382", doi: "10.1097/00002060-199008000-00007", type: "other", year: 1990 }
  ],

  animation: {
    title: "How a bleed in the brain happens",
    phases: [
      { type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        props: [{ id: "chair", type: "chair" }],
        keyframes: [
          { t: 0, actor: "person", pose: "sit" },
          { t: 2, actor: "person", pose: "sit" },
          { t: 3.2, actor: "person", pose: "sit-head-hold" },
          { t: 5.5, actor: "person", pose: "slump-right" }
        ],
        highlights: [{ t: [2.5, 5.8], at: "head" }],
        captions: [
          { t: 0, text: "A bleed often starts suddenly, during everyday activity." },
          { t: 2.5, text: "Headache, weakness and nausea build quickly." },
          { t: 4.5, text: "Growing drowsiness is a warning sign: call an ambulance." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Deep inside the brain, a small artery gives way." }] },
      { type: "closeup", label: "Deep bleed", duration: 9, scene: "brain-deep",
        actions: [
          { t: 0, do: "highlight", target: "lenticulostriateArteries" },
          { t: 0.3, do: "camera", at: "leftPutamen", zoom: 1.5, dur: 1.2 },
          { t: 2, do: "rupture", target: "lenticulostriateArteries" },
          { t: 2.6, do: "bleed", target: "putamen", at: "leftPutamen", amount: 0.8 },
          { t: 3.2, do: "label", target: "putamen", at: "leftPutamen", text: "Clot in the putamen" },
          { t: 4.5, do: "highlight", target: "internalCapsule" },
          { t: 4.7, do: "label", target: "internalCapsule", at: "periventricularLeft", text: "Movement fibres squeezed" },
          { t: 6.5, do: "oedema", target: "whiteMatter", at: "leftPutamen", amount: 0.5 }
        ],
        captions: [
          { t: 0, text: "Tiny deep arteries supply the basal ganglia." },
          { t: 2, text: "A weakened wall bursts and blood pushes into the tissue." },
          { t: 4.5, text: "The clot presses on the pathway that moves the opposite side." },
          { t: 6.5, text: "Swelling then builds around the clot over the following days." }
        ] },
      { type: "micro", label: "Cells and repair", duration: 10, tissue: "brain-ischaemia", variant: "haemorrhage",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "haemorrhage" }, { t: 4, stage: "energy-failure" },
          { t: 6, stage: "inflammation" }, { t: 8, stage: "plasticity" }
        ],
        captions: [
          { t: 0, text: "Healthy tissue with intact small vessels." },
          { t: 1.8, text: "Blood escapes and pushes cells apart." },
          { t: 4, text: "Compressed, irritated cells struggle for energy." },
          { t: 6, text: "Immune cells clear the clot but also add to swelling." },
          { t: 8, text: "Practice helps surviving networks take on new roles." }
        ] }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N1" }
};
