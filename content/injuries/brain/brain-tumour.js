export default {
  id: "brain-tumour",
  name: "Brain tumour",
  shortName: "Brain tumour",
  aka: ["brain cancer", "glioma", "glioblastoma", "meningioma", "brain metastases", "CNS tumour", "intracranial tumour"],
  region: "brain",
  tissues: ["brain"],
  onset: "acute-or-gradual",
  mechanismType: ["neoplastic"],
  populations: ["adults of all ages", "older adults", "children and adolescents", "people with cancer elsewhere (brain metastases)"],
  sports: [],
  urgency: "urgent",
  summary: "A growth in or around the brain, benign or malignant. Physiotherapy supports function, fitness and safety before and after surgery, during radiotherapy and chemotherapy, and into palliative care.",
  keyFacts: [
    { label: "Commonest types", value: "Meningioma (39% of primary tumours) and glioblastoma (14%) in United States registry data [r1]" },
    { label: "Incidence", value: "24.25 per 100,000 for all primary brain and CNS tumours (US registries) [r1]" },
    { label: "Warning signs", value: "Seizure, new weakness or confusion; headache alone is a weak predictor [r2]" },
    { label: "Imaging", value: "MRI with contrast; diagnosis is confirmed on tissue with molecular testing [r3]" },
    { label: "Typical course", value: "Depends on type: from watch-and-scan to rapidly progressive disease [r4,r5]" }
  ],
  overview: "Brain tumours include primary tumours that start in the brain or its coverings and metastases from cancer elsewhere. The 2021 World Health Organization classification combines microscopy with molecular markers to name and grade primary tumours [r3].\n\nOutlook ranges very widely. Many meningiomas, especially in people without symptoms or who are elderly, can be watched with serial scans [r4], whereas glioblastoma is usually rapidly fatal [r5]. Physiotherapy goals should follow the person's disease, treatment stage and priorities, and change as these change.",

  epidemiology: {
    text: "In United States registry data the average annual age-adjusted incidence of all primary brain and other CNS tumours was 24.25 per 100,000, higher in females. Glioblastoma made up 14% and meningioma 39% of all primary brain tumours [r1]. In a UK primary care case-control study of 8,184 adults with a brain tumour, seizure had the highest positive predictive value (1.6%), followed by weakness (1.5%) and confusion (1.4%), while headache alone was 0.1% [r2].",
    riskFactors: {
      intrinsic: ["Increasing age for many tumour types", "Inherited cancer syndromes (uncommon)"],
      extrinsic: ["Previous ionising radiation to the head (an established but uncommon risk)", "For metastases, a cancer elsewhere such as lung, breast or melanoma (clinical convention)"]
    }
  },

  mechanism: {
    summary: "Abnormal cells grow as a mass or infiltrate brain tissue. Symptoms come from the site (weakness, language, vision, balance), irritation (seizures), and from the mass, swelling or blocked fluid flow raising pressure. Treatment can also cause deficits.",
    sequence: [
      "A cell acquires genetic changes and begins to divide.",
      "The tumour grows as a discrete mass or spreads along white-matter tracts.",
      "Surrounding oedema adds pressure and worsens symptoms.",
      "Symptoms appear: seizure, headache with other features, weakness, confusion or personality change.",
      "Surgery, radiotherapy and drug therapy are planned by a neuro-oncology team.",
      "Function changes with treatment and, for some, with progression."
    ],
    variants: [
      { name: "Meningioma", description: "Arises from the meninges, the commonest intracranial tumour; often slow-growing [r4]." },
      { name: "Diffuse glioma", description: "Infiltrates brain tissue; graded and classified using histology and molecular markers [r3,r6]." },
      { name: "Glioblastoma", description: "Aggressive glioma of adults [r5]." },
      { name: "Brain metastases", description: "Spread from cancer elsewhere; prognosis depends on the primary cancer." },
      { name: "Posterior fossa tumours", description: "Affect the cerebellum and brainstem: ataxia, vomiting and swallow problems (important in children)." }
    ]
  },

  anatomy: {
    text: "Location explains the picture. Frontal tumours affect behaviour and movement, parietal tumours sensation and spatial attention, temporal tumours memory and language, occipital tumours vision, and cerebellar tumours balance.",
    structures: [
      { name: "Motor cortex and internal capsule", role: "Voluntary movement of the opposite side" },
      { name: "Parietal lobe", role: "Sensation, body awareness and spatial attention" },
      { name: "Temporal and language areas", role: "Memory and language" },
      { name: "Cerebellum and brainstem", role: "Balance, coordination, swallow and breathing control" },
      { name: "Ventricles", role: "Carry cerebrospinal fluid; blockage causes hydrocephalus" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The tumour compresses, displaces or infiltrates tissue. Leaky new vessels allow fluid into surrounding brain (vasogenic oedema), which corticosteroids reduce. Irritated cortex can seize. Inside a rigid skull, growing volume can raise intracranial pressure and in extreme cases shift brain tissue (herniation).",
    structures: [
      { name: "Cortex and tracts", effect: "Focal weakness, sensory, language or visual deficits" },
      { name: "Surrounding white matter", effect: "Oedema that can fluctuate and alter function from day to day" },
      { name: "Ventricles", effect: "Obstruction causes headache, vomiting and drowsiness" },
      { name: "Brain after treatment", effect: "Surgery or radiotherapy can add temporary or lasting deficits and fatigue" }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Upper motor neurone weakness and sometimes spasticity on the opposite side" },
      { name: "Proximal hip and shoulder muscles", effect: "Corticosteroids such as dexamethasone can cause proximal weakness: watch sit-to-stand and stairs (clinical convention)" },
      { name: "Whole body", effect: "Deconditioning and fatigue during treatment" }
    ],
    cellular: [
      { phase: "Initiation", timing: "Before symptoms", description: "Genetic changes drive unchecked division; molecular markers now help classify tumours [r3]." },
      { phase: "Growth and new vessels", timing: "Months to years", description: "Fast tumours recruit leaky vessels and cause oedema." },
      { phase: "Invasion", timing: "Variable", description: "Diffuse gliomas infiltrate, so surgery often cannot remove every cell." },
      { phase: "Treatment effect", timing: "Weeks to months", description: "Surgery, radiotherapy and chemotherapy reduce tumour and also stress normal tissue." }
    ],
    systems: [
      { system: "Vascular", effect: "Venous thromboembolism is common: pooled incidence 13.68% in malignant primary CNS tumours, higher in people 60 or older and in glioblastoma [r7]." },
      { system: "Seizure", effect: "Seizures may be the first sign and can recur." },
      { system: "Endocrine and metabolic", effect: "Corticosteroids raise glucose, weaken muscle and bone and disturb sleep and mood." },
      { system: "Haematological and immune", effect: "Chemotherapy can lower blood counts, raising infection and bleeding risk." },
      { system: "Psychological", effect: "Fear, low mood, cognitive change and caregiver strain." }
    ]
  },

  grading: {
    system: "WHO CNS grades 1–4 (fifth edition, 2021), with molecular classification",
    grades: [
      { grade: "Grade 1", description: "Least aggressive, for example many meningiomas; surgery may be curative [r4].", prognosis: "Often long survival" },
      { grade: "Grades 2–3", description: "Intermediate, including some diffuse gliomas [r3,r6].", prognosis: "Variable; molecular markers matter" },
      { grade: "Grade 4", description: "Most aggressive, including glioblastoma [r3].", prognosis: "Poor [r5]" }
    ]
  },

  timeframes: {
    noDays: true,
    summary: "Phases follow treatment, not tissue healing. Many people move back and forth between them.",
    healing: [
      { phase: "Diagnosis and surgery", startDay: 0, endDay: 14, description: "Imaging, steroids, seizure control, resection or biopsy" },
      { phase: "Post-operative recovery", startDay: 1, endDay: 42, description: "Early mobility and rehabilitation" },
      { phase: "Radiotherapy and chemotherapy", startDay: 28, endDay: 300, description: "In the trial that set the glioblastoma standard, 6 weeks of radiotherapy with temozolomide, then six 28-day cycles [r5]" },
      { phase: "Surveillance, recurrence or palliative care", startDay: 180, endDay: 1095, description: "Goals shift with disease" }
    ],
    milestones: [
      { label: "Mobilise after surgery", day: 1, note: "When medically cleared (clinical convention)" },
      { label: "Start radiotherapy, if planned", day: 35, note: "Often some weeks after surgery; the team sets the date (typical)" },
      { label: "Regular follow-up reviews", day: 90, note: "Repeat function, fitness and fatigue measures" }
    ],
    returnToSport: "Activity can continue through treatment as symptoms and blood counts allow. Driving and contact or water sports depend on seizure status, vision and local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["New seizure", "Headache that is new or progressive, especially with other neurological symptoms [r2]", "Nausea and vomiting", "Fatigue, memory or personality change"],
    signs: ["Focal weakness or sensory loss", "Ataxia or balance loss", "Language or visual field deficit", "Drowsiness or confusion"]
  },

  assessment: {
    subjective: ["Tumour type, grade, location and the person's understanding of it", "Treatment to date and planned, steroid dose changes, seizure history", "Symptom trend over days and weeks", "Falls, fatigue pattern, swallow and continence", "Goals, work, family and advance care wishes"],
    observation: ["Alertness, attention and behaviour", "Surgical wound, radiotherapy skin and steroid effects", "Gait, spatial neglect and posture"],
    palpation: ["Calf tenderness, warmth and swelling (high clot risk) [r7]", "Spine tenderness if drop metastases or bone metastases are possible"],
    rangeOfMotion: ["Shoulder of a weak arm (pain and subluxation)", "Ankle dorsiflexion and hip extension in people spending more time in bed"],
    strength: ["Manual muscle testing or dynamometry, including proximal muscles for steroid weakness", "30-second chair stand or five times sit-to-stand"],
    neuro: ["Power, tone, reflexes and sensation", "Coordination, visual fields and spatial attention", "Speech and swallow screen"],
    functional: ["Transfers and gait with aid and assistance level", "6 minute walk or step count when appropriate", "Fatigue rating before and after sessions"],
    specialTests: [
      { name: "Karnofsky Performance Status", purpose: "Overall function used in oncology decisions", procedure: "Rate independence and care needs from 0 to 100.", positive: "Lower or falling scores mean greater need and should be reported.", refs: [] },
      { name: "Berg Balance Scale", purpose: "Balance and falls risk", procedure: "Fourteen standing and transfer tasks.", positive: "Lower scores indicate greater falls risk.", refs: [] },
      { name: "Cardiopulmonary or submaximal exercise test", purpose: "Set aerobic intensity in stable, screened people", procedure: "Supervised graded test with medical clearance; used in a glioma exercise trial [r8].", positive: "Peak or estimated capacity guides training.", refs: ["r8"] }
    ],
    clinicalRules: [{ name: "Red-flag change", description: "A new or faster decline in neurology is a medical question first, not a training plateau (clinical convention)." }],
    outcomeMeasures: [
      { name: "EORTC QLQ-C30", use: "Cancer quality of life; used in a glioma rehabilitation trial [r9]" },
      { name: "6 minute walk test", use: "Endurance; used in a high-grade glioma trial [r10]" },
      { name: "Functional Independence Measure", use: "Inpatient rehabilitation gain [r11]" }
    ],
    imaging: [
      { modality: "MRI with contrast", indication: "Diagnosis, planning and surveillance", findings: "Mass, enhancement, oedema and midline shift" },
      { modality: "CT head", indication: "Urgent deterioration", findings: "Haemorrhage, hydrocephalus or swelling" },
      { modality: "Biopsy or resection tissue", indication: "Definitive diagnosis", findings: "Histology and molecular markers [r3]" },
      { modality: "Duplex ultrasound or CT pulmonary angiogram", indication: "Suspected venous thromboembolism", findings: "Clot [r7]" }
    ]
  },

  differentials: [
    { name: "Ischaemic stroke", id: "ischaemic-stroke", distinguishing: "Sudden onset in a vascular territory; tumours usually progress" },
    { name: "Haemorrhagic stroke", id: "haemorrhagic-stroke", distinguishing: "Abrupt bleed; a tumour can also bleed, so follow-up imaging matters" },
    { name: "Meningitis and encephalitis", id: "meningitis-encephalitis", distinguishing: "Fever, inflammatory CSF, abscess on imaging" },
    { name: "Multiple sclerosis", id: "multiple-sclerosis", distinguishing: "Relapsing lesions separated in time and place" },
    { name: "Migraine or tension-type headache", id: "tension-type-headache", distinguishing: "Stable long-standing pattern with a normal examination" },
    { name: "Metastatic spinal cord compression", id: "metastatic-spinal-cord-compression", distinguishing: "Back pain with a sensory level, leg weakness and bladder change" }
  ],
  redFlags: [
    "Seizure (especially first, prolonged or repeated): call an ambulance or follow the ward emergency protocol",
    "Worsening headache, vomiting, drowsiness, unequal pupils or new weakness: emergency assessment for raised pressure",
    "Swollen painful calf, sudden breathlessness or chest pain: urgent review for venous thromboembolism [r7]",
    "Fever during chemotherapy: treat as possible febrile neutropenia and call the oncology team immediately",
    "New back pain with leg weakness or bladder change: urgent review for spinal spread or cord compression"
  ],

  management: {
    principles: "A multidisciplinary neuro-oncology team decides treatment. Physiotherapy sits alongside it: prehabilitation where time allows, early mobility after surgery, fitness and function during therapy, and comfort, equipment and carer training in advanced disease. Match the dose to fatigue, counts and neurology, and agree goals openly.",
    medical: [
      { name: "Surgery", description: "Resection as far as safely possible or biopsy. Follow post-craniotomy precautions.", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r6"] },
      { name: "Radiotherapy with temozolomide (glioblastoma)", description: "Adding temozolomide raised median survival from 12.1 to 14.6 months and two-year survival from 10.4% to 26.5% in the trial. Watch fatigue, nausea and blood counts.", evidence: "strong", recommendation: "recommended", refs: ["r5"] },
      { name: "Watch-and-scan (selected meningiomas)", description: "Monitoring for many asymptomatic or older people; surgery or radiosurgery if needed.", evidence: "moderate", recommendation: "consider", refs: ["r4"] },
      { name: "Corticosteroids and antiseizure medicines", description: "Reduce oedema and control seizures. Physios should track dose changes, glucose, mood, muscle strength and drowsiness.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Venous thromboembolism prevention", description: "Mechanical and drug prophylaxis; anticoagulant timing after surgery has to balance the risk of bleeding inside the head.", evidence: "limited", recommendation: "recommended", refs: ["r12"] },
      { name: "Palliative care", description: "Symptom control, advance care planning and family support alongside treatment.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Supervised physio and occupational therapy during active treatment", description: "A trial of 64 independent adults with glioma found no significant difference in global quality of life at 6 weeks, with promising gains in fatigue, cognitive functioning and aerobic power; the trial was underpowered.", evidence: "limited", recommendation: "consider", refs: ["r9"] },
      { name: "Home-based aerobic exercise (stable grade II–III glioma)", description: "Pilot trials: feasible for a selected, interested group, with no adverse events in the feasibility trial and small improvements in some cognitive and symptom measures.", evidence: "limited", recommendation: "consider", refs: ["r8", "r13"] },
      { name: "Endurance or strength training during chemoradiotherapy (high grade)", description: "In a small trial (29 people), endurance training improved mood measures (as did an active control), but fatigue increased in both exercise groups and fitness did not change. Monitor fatigue and adjust.", evidence: "conflicting", recommendation: "consider", refs: ["r10"] },
      { name: "Inpatient rehabilitation for brain metastases", description: "A review of 3 studies (59 people) reported functional gains, mostly motor; evidence is thin. Plan it around oncology treatment.", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Falls prevention, equipment and carer training", description: "Especially with weakness, neglect, seizures or steroid myopathy.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Fixed exercise dose that ignores fatigue and neurology", description: "Do not push through new neurological change or large fatigue flares.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Activity is usually encouraged and can be scaled to good and bad days",
      "Report new or worsening symptoms promptly",
      "Know the signs of a clot and what to do after a seizure",
      "Planning ahead for equipment and help preserves independence"
    ]
  },

  rehab: {
    overview: "Goal-led and flexible. Use RPE (often 11–14 on the 6–20 scale, clinical convention), shorten sessions on treatment days and reassess often. In progressive disease, maintenance and comfort are valid goals.",
    stages: [
      {
        name: "Around surgery",
        timeframe: "Days 0–14",
        goals: ["Clear chest and prevent clots", "Safe mobility and discharge planning"],
        precautions: ["Neurosurgical orders, no straining or head-low positions unless cleared", "After surgery through the nose (pituitary), no forced coughing, nose blowing, nasal suction or positive airway pressure unless the surgeon clears it (clinical convention)", "External ventricular or lumbar drain: nurse clamps and re-levels it as ordered before position changes"],
        exercises: [
          { name: "Deep breathing and supported cough", dosage: "5–10 breaths hourly while awake (clinical convention)", cues: "Avoid hard straining", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Ankle pumps", dosage: "20 reps hourly while in bed (clinical convention)", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit to stand and short walks", dosage: "3–4 times a day with help as needed", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Stable neurology and observations", "Safe transfers with planned help"]
      },
      {
        name: "Rehabilitation",
        timeframe: "Weeks to months",
        goals: ["Regain function lost to tumour or surgery", "Practise priority tasks"],
        precautions: ["Seizure precautions", "Check counts during chemotherapy"],
        exercises: [
          { name: "Walking practice", dosage: "10–30 minutes, most days, in blocks", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Standing balance and weight shift", dosage: "3 × 10 each way with support", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Functional arm task practice", dosage: "Repetitive meaningful tasks, daily", figure: { pose: "ex-task-reach", view: "lateral", props: ["chair", "table", "cup"] } },
          { name: "Proximal strength: step-up", dosage: "2 × 8–10 each leg, 2–3 days a week", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } }
        ],
        progressionCriteria: ["Goals met or re-set", "Fatigue recovers by next day"]
      },
      {
        name: "Fitness during and after treatment",
        timeframe: "Ongoing if stable",
        goals: ["Maintain fitness, strength and mood"],
        precautions: ["Medical clearance, seizure safety (no solo swimming or unguarded heights)"],
        exercises: [
          { name: "Stationary cycling", dosage: "20–45 minutes, 3 days a week, moderate to vigorous if screened (dose based on a glioma pilot) [r13]", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Resistance exercise", dosage: "1–3 × 8–12, 2 days a week (clinical convention)", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Balance routine", dosage: "3 days a week (clinical convention)", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Stable symptoms for several weeks", "Self-monitors fatigue"]
      },
      {
        name: "Progression and palliative care",
        timeframe: "When disease advances",
        goals: ["Comfort, dignity and safe care", "Support family"],
        precautions: ["Skin, aspiration and handling risk", "Respect the person's wishes"],
        exercises: [
          { name: "Assisted sit at bed edge or chair", dosage: "Short, as tolerated", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Gentle range and positioning", dosage: "Daily for comfort" },
          { name: "Carer-practised transfers with equipment", dosage: "Rehearse until confident" }
        ],
        progressionCriteria: ["Review goals weekly", "Escalate equipment and help as needs change"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Oncology and neurosurgical clearance", "Seizure status compatible with the activity and local rules", "Skull healing after craniotomy for contact activities", "Adequate balance, vision and judgement"],
    tests: ["Berg Balance Scale", "6 minute walk test"]
  },
  prognosis: "Depends on tumour type, grade, molecular markers, age, function and treatment. Complete removal of a meningioma including its dura is often curative [r4]. Glioblastoma is usually rapidly fatal despite treatment, and in the standard-care trial median survival was 14.6 months in selected patients [r5]. Be honest without removing hope, and leave prognostic discussions to the treating team.",
  prevention: [],
  clinicalPearls: [
    "A sudden drop in function may be oedema, seizure, clot, infection or progression: check before treating",
    "Ask about steroid dose; new difficulty rising from a chair may be myopathy",
    "Screen calves and breathing at every session in high-grade glioma",
    "Schedule harder sessions at the person's best time of day"
  ],
  related: ["ischaemic-stroke", "cancer-related-fatigue", "metastatic-spinal-cord-compression", "end-of-life-care", "epilepsy"],

  safety: {
    beforeTreatment: ["Check neurology trend, latest imaging report and medical orders", "Check steroid dose and any recent reduction: fatigue, dizziness, nausea or low blood pressure during a taper can mean adrenal insufficiency and needs medical review (clinical convention)", "Check seizure history, medicines and time of last seizure", "Check blood counts during chemotherapy, anticoagulation and DVT status", "Check wound, drains, glucose on steroids, and fatigue level"],
    stopCriteria: ["Seizure: protect, time it, call for help per protocol", "New headache, vomiting, drowsiness or neurological change: stop and activate emergency review", "Chest pain, sudden breathlessness or calf signs: stop and call the medical team [r7]", "Observations outside ordered limits (follow local policy)", "Clear fluid or a leak from the wound or nose, fever, or neck stiffness: stop and tell the neurosurgical team (clinical convention)", "New headache, drowsiness or weakness when upright after craniectomy: lay the person down and tell the neurosurgical team (clinical convention)"],
    precautions: ["Follow platelet and neutrophil limits for exercise (local policy)", "No pressure over a craniectomy defect; follow helmet orders", "Possible raised pressure: avoid heavy straining, breath-holding and head-down positions, including postural drainage (clinical convention)", "Suspected deep vein thrombosis: do not exercise, massage or compress the limb until medically assessed [r7]", "Long-term corticosteroids: proximal weakness, fragile bone, raised glucose and infection with muted signs; new hip or back pain needs review (clinical convention)", "No therapeutic ultrasound, deep heat or electrical stimulation over the tumour, and use electrical stimulation elsewhere only with medical agreement if seizures have occurred (clinical convention)", "Bevacizumab, if used, raises bleeding, clot and blood pressure risk and slows wound healing: check observations and platelets (clinical convention)", "Falls and handling precautions for weakness and neglect", "Screen for bone metastases before loading in people with metastatic cancer"]
  },

  references: [
    { id: "r1", citation: "Price M, Ryan K, Shoaf ML, et al. Childhood, adolescent, and adult primary brain and central nervous system tumor statistics for practicing healthcare providers in neuro-oncology, CBTRUS 2015-2019. Neurooncol Pract. 2024;11(1):5-25.", pmid: "38222052", doi: "10.1093/nop/npad061", type: "cross-sectional", year: 2024 },
    { id: "r2", citation: "Ozawa M, Brennan PM, Zienius K, et al. The usefulness of symptoms alone or combined for general practitioners in considering the diagnosis of a brain tumour: a case-control study using the clinical practice research database (CPRD) (2000-2014). BMJ Open. 2019;9(8):e029686.", pmid: "31471440", doi: "10.1136/bmjopen-2019-029686", type: "case-control", year: 2019 },
    { id: "r3", citation: "Louis DN, Perry A, Wesseling P, et al. The 2021 WHO Classification of Tumors of the Central Nervous System: a summary. Neuro Oncol. 2021;23(8):1231-1251.", pmid: "34185076", doi: "10.1093/neuonc/noab106", type: "consensus-statement", year: 2021 },
    { id: "r4", citation: "Goldbrunner R, Stavrinou P, Jenkinson MD, et al. EANO guideline on the diagnosis and management of meningiomas. Neuro Oncol. 2021;23(11):1821-1834.", pmid: "34181733", doi: "10.1093/neuonc/noab150", type: "clinical-practice-guideline", year: 2021 },
    { id: "r5", citation: "Stupp R, Mason WP, van den Bent MJ, et al. Radiotherapy plus concomitant and adjuvant temozolomide for glioblastoma. N Engl J Med. 2005;352(10):987-96.", pmid: "15758009", doi: "10.1056/NEJMoa043330", type: "rct", year: 2005 },
    { id: "r6", citation: "Weller M, van den Bent M, Preusser M, et al. EANO guidelines on the diagnosis and treatment of diffuse gliomas of adulthood. Nat Rev Clin Oncol. 2021;18(3):170-186.", pmid: "33293629", doi: "10.1038/s41571-020-00447-z", type: "clinical-practice-guideline", year: 2021 },
    { id: "r7", citation: "Veiga VC, Peres SV, Ostolin TLVDP, et al. Incidence of venous thromboembolism and bleeding in patients with malignant central nervous system neoplasm: Systematic review and meta-analysis. PLoS One. 2024;19(6):e0304682.", pmid: "38900739", doi: "10.1371/journal.pone.0304682", type: "meta-analysis", year: 2024 },
    { id: "r8", citation: "Gehring K, Kloek CJ, Aaronson NK, et al. Feasibility of a home-based exercise intervention with remote guidance for patients with stable grade II and III gliomas: a pilot randomized controlled trial. Clin Rehabil. 2018;32(3):352-366.", pmid: "28882061", doi: "10.1177/0269215517728326", type: "rct", year: 2018 },
    { id: "r9", citation: "Hansen A, Pedersen CB, Jarden JO, et al. Effectiveness of Physical Therapy- and Occupational Therapy-Based Rehabilitation in People Who Have Glioma and Are Undergoing Active Anticancer Treatment: Single-Blind, Randomized Controlled Trial. Phys Ther. 2020;100(3):564-574.", pmid: "32043148", doi: "10.1093/ptj/pzz180", type: "rct", year: 2020 },
    { id: "r10", citation: "Eisenhut L, Sadeghi-Bahmani D, Gerber M, et al. Effects of two types of exercise training on psychological well-being, sleep and physical fitness in patients with high-grade glioma (WHO III and IV). J Psychiatr Res. 2022;151:354-364.", pmid: "35537372", doi: "10.1016/j.jpsychires.2022.03.058", type: "rct", year: 2022 },
    { id: "r11", citation: "Donnelly BM, Stark KG, Persaud CJ, et al. Optimizing post-acute care inpatient rehabilitation for patients with brain metastasis: A systematic review of functional outcomes. Support Care Cancer. 2025;33(5):418.", pmid: "40278896", doi: "10.1007/s00520-025-09468-9", type: "systematic-review", year: 2025 },
    { id: "r12", citation: "Cote DJ, Dawood HY, Smith TR. Venous Thromboembolism in Patients with High-Grade Glioma. Semin Thromb Hemost. 2016;42(8):877-883.", pmid: "27574964", doi: "10.1055/s-0036-1592334", type: "narrative-review", year: 2016 },
    { id: "r13", citation: "Gehring K, Stuiver MM, Visser E, et al. A pilot randomized controlled trial of exercise to improve cognitive performance in patients with stable glioma: a proof of concept. Neuro Oncol. 2020;22(1):103-115.", pmid: "31755917", doi: "10.1093/neuonc/noz178", type: "rct", year: 2020 }
  ],

  animation: {
    title: "How a brain tumour causes symptoms",
    phases: [
      { type: "moi", label: "Onset", duration: 6, view: "anterior", environment: "home",
        actors: [{ id: "person", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "person", pose: "stand" },
          { t: 1.8, actor: "person", pose: "head-hold" },
          { t: 3.6, actor: "person", pose: "arm-drift" },
          { t: 5.5, actor: "person", pose: "hemi-stand" }
        ],
        highlights: [{ t: [1.8, 3.4], at: "head" }, { t: [3.6, 6], at: "armR" }],
        captions: [
          { t: 0, text: "Symptoms often build over weeks, though a seizure can be the first sign." },
          { t: 1.8, text: "Headache matters most when it comes with other neurological changes." },
          { t: 3.6, text: "Weakness on one side can appear as the tumour or swelling grows." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "A growth in the left side of the brain." }] },
      { type: "closeup", label: "Mass and swelling", duration: 10, scene: "brain-deep",
        actions: [
          { t: 0, do: "highlight", target: "whiteMatter" },
          { t: 0.2, do: "camera", at: "ventricleCentre", zoom: 1.35, dur: 1.2 },
          { t: 1.2, do: "lesion", target: "whiteMatter", at: "leftHemisphere", amount: 0.7 },
          { t: 1.8, do: "label", target: "whiteMatter", at: "leftHemisphere", text: "Tumour growing" },
          { t: 3.8, do: "oedema", target: "whiteMatter", at: "leftHemisphere", amount: 0.8 },
          { t: 4.2, do: "label", target: "whiteMatter", at: "leftHemisphere", text: "Surrounding swelling" },
          { t: 5.8, do: "compress", target: "internalCapsule", at: "leftInternalCapsule" },
          { t: 6.2, do: "label", target: "internalCapsule", at: "leftInternalCapsule", text: "Movement fibres pressed" },
          { t: 8, do: "highlight", target: "lateralVentricles" },
          { t: 8, do: "label", target: "lateralVentricles", at: "ventricleCentre", text: "Fluid spaces can be pushed" }
        ],
        captions: [
          { t: 0, text: "White matter carries signals between the brain and body." },
          { t: 1.2, text: "A mass takes up space and may infiltrate nearby tissue." },
          { t: 3.8, text: "Leaky vessels let fluid into surrounding brain." },
          { t: 5.8, text: "Pressure on the movement pathway weakens the opposite side." },
          { t: 8, text: "The skull cannot expand, so rising pressure is an emergency." }
        ] },
      { type: "micro", label: "Tumour growth", duration: 10, tissue: "tumour",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "mutation" }, { t: 3.2, stage: "proliferation" },
          { t: 4.8, stage: "angiogenesis" }, { t: 6.4, stage: "invasion" }, { t: 8, stage: "treatment" }
        ],
        captions: [
          { t: 0, text: "Healthy cells divide under tight control." },
          { t: 1.6, text: "Genetic changes switch that control off." },
          { t: 3.2, text: "Abnormal cells multiply into a mass." },
          { t: 4.8, text: "Some tumours grow new, leaky blood vessels." },
          { t: 6.4, text: "Some cells spread into nearby brain tissue." },
          { t: 8, text: "Surgery, radiotherapy and medicines aim to remove or slow the tumour." }
        ] }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N2" }
};
