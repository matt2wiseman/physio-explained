export default {
  id: "sepsis",
  name: "Sepsis and septic shock",
  shortName: "Sepsis",
  aka: ["septicaemia", "septic shock", "blood poisoning", "severe infection with organ dysfunction", "post-sepsis syndrome"],
  region: "critical-care",
  tissues: ["immune", "vascular", "multiple"],
  onset: "acute",
  mechanismType: ["infective"],
  populations: ["older adults", "infants and very young children", "people with weakened immunity or chronic disease", "people after surgery, trauma or childbirth"],
  sports: [],
  urgency: "emergency",
  summary: "Life-threatening organ dysfunction caused by the body's disordered response to infection. It is a medical emergency; physiotherapy supports breathing, mobility and recovery once it is safe.",
  keyFacts: [
    { label: "Emergency", value: "Suspected sepsis needs immediate medical assessment: call emergency services or the rapid response team" },
    { label: "Typical recovery", value: "About half of survivors recover; many have new physical, thinking or mood problems" },
    { label: "Key definition", value: "Sepsis-3: infection plus a rise of 2 or more points in the SOFA organ score" },
    { label: "Imaging", value: "Chosen to find the source of infection; it must not delay treatment" },
    { label: "Global burden", value: "An estimated 48.9 million cases and 11.0 million related deaths in 2017" }
  ],
  overview: "Sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection. Septic shock is the subset with profound circulatory and metabolic disturbance: vasopressors are needed to keep mean arterial pressure at 65 mm Hg or more, and lactate is above 2 mmol/L despite no hypovolaemia; hospital mortality is above 40% [r1].\n\nIt is a medical emergency. Guidelines advise antimicrobials immediately, ideally within 1 hour, when septic shock is possible or sepsis is highly likely, with fluids, vasopressors and control of the source [r2]. The Surviving Sepsis Campaign updated its guideline in 2026, including graded certainty of diagnosis and a lower blood pressure target option for people aged 65 and over [r3,r4]. In Australia, the Sepsis Clinical Care Standard asks clinicians to consider sepsis in any acute illness or deterioration that may be due to infection, and to take family or carer concern seriously [r13]. Local hospital protocols take priority.\n\nPhysiotherapy is not a treatment for the infection. Its role is to support lung clearance and positioning, to prevent and treat weakness, and to guide recovery after discharge [r5].",

  epidemiology: {
    text: "A Global Burden of Disease analysis estimated 48.9 million incident cases and 11.0 million sepsis-related deaths worldwide in 2017, about 20% of all global deaths [r6]. Survivors often face further illness: about 40% were rehospitalised within 90 days, often with infection [r7].",
    riskFactors: {
      intrinsic: ["Very young or older age", "Weakened immunity, cancer treatment or no working spleen", "Diabetes, kidney, liver, lung or heart disease", "Frailty"],
      extrinsic: ["Invasive lines, catheters and drains (partly modifiable)", "Recent surgery, trauma, burns or childbirth", "Delayed recognition and treatment (modifiable)", "Missed vaccinations and poor access to care (modifiable)"]
    }
  },

  mechanism: {
    summary: "An infection, often in the lungs, abdomen, urinary tract, skin or bloodstream, triggers a response that damages the person's own organs. Circulation to tissues fails, and several organs can be affected at once [r1].",
    sequence: [
      "A local infection establishes, for example pneumonia or an abdominal infection.",
      "Immune and clotting responses become widespread and unbalanced [r1].",
      "Blood vessels dilate and leak; blood pressure and tissue perfusion fall.",
      "Organs such as the lungs, kidneys, brain and liver begin to fail.",
      "Without rapid treatment, shock and death can follow.",
      "Survivors may carry weakness, cognitive change and higher risk of further infection [r7]."
    ],
    variants: [
      { name: "Sepsis", description: "Infection with new organ dysfunction [r1]." },
      { name: "Septic shock", description: "Sepsis with vasopressor need and raised lactate despite adequate volume [r1]." },
      { name: "Post-sepsis syndrome", description: "Informal term for persisting physical, cognitive and psychological problems after survival [r2,r7]." }
    ]
  },

  anatomy: {
    text: "Sepsis is a whole-body problem. The key site of failure is the microcirculation, the network of tiny vessels that delivers oxygen to tissues. Which organs fail depends on the source, the person's reserve and the severity.",
    structures: [
      { name: "Microcirculation and vessel lining", role: "Delivers oxygen and controls fluid movement" },
      { name: "Lungs", role: "Gas exchange; a common source and a common target" },
      { name: "Heart and large vessels", role: "Maintain blood pressure and output" },
      { name: "Kidneys", role: "Filter blood and control fluid" },
      { name: "Brain", role: "Attention and consciousness; acute confusion is often an early sign" },
      { name: "Skeletal muscle and nerves", role: "Movement and breathing; vulnerable to wasting and weakness" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Organ dysfunction arises from disordered immune, clotting, vascular and cellular metabolic responses rather than from the germ alone [r1]. Leaking capillaries cause oedema and low circulating volume, small clots and uneven flow starve tissue, and cells use oxygen poorly.\n\nIn skeletal muscle, critical illness with multiple organ failure is associated with rapid wasting; one ultrasound study found much greater loss with multi-organ than single-organ failure [r8].",
    structures: [
      { name: "Vessel lining", effect: "Leak, abnormal dilation and clotting" },
      { name: "Lungs", effect: "Oedema and poor gas exchange, sometimes acute respiratory distress syndrome" },
      { name: "Kidneys", effect: "Acute kidney injury" }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Rapid loss of size and strength [r8]" },
      { name: "Diaphragm and respiratory muscles", effect: "Weakness that can slow weaning from a ventilator" }
    ],
    cellular: [
      { phase: "Acute", timing: "Hours to days", description: "Inflammation, vessel leak and impaired perfusion [r1]." },
      { phase: "Persisting critical illness", timing: "Days to weeks", description: "Catabolism, muscle wasting and immune suppression [r8]." },
      { phase: "Recovery", timing: "Months", description: "Variable repair; inflammation and immune change may persist [r7]." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Low blood pressure, fast heart rate, sometimes heart muscle depression." },
      { system: "Respiratory", effect: "Rising respiratory rate and oxygen need." },
      { system: "Neurological", effect: "Confusion or delirium; later memory and attention problems [r9]." },
      { system: "Renal", effect: "Reduced urine output." },
      { system: "Musculoskeletal", effect: "Weakness and new difficulty with daily tasks [r9]." }
    ]
  },

  grading: {
    system: "Sepsis-3 clinical categories",
    grades: [
      { grade: "Sepsis", description: "Suspected infection with an acute rise in SOFA score of 2 or more points [r1].", prognosis: "In-hospital mortality above 10% [r1]." },
      { grade: "Septic shock", description: "Vasopressor needed for MAP 65 mm Hg or more and lactate above 2 mmol/L without hypovolaemia [r1].", prognosis: "Mortality above 40% [r1]." }
    ]
  },

  timeframes: {
    summary: "Recovery phases are illustrative; many people take months and some do not return to their previous level.",
    healing: [
      { phase: "Resuscitation", startDay: 0, endDay: 2, description: "Antimicrobials, circulatory and organ support, source control [r2]." },
      { phase: "Stabilisation", startDay: 2, endDay: 14, description: "De-escalation, weaning, early mobility when safe." },
      { phase: "Inpatient rehabilitation", startDay: 7, endDay: 60, description: "Restoring transfers, walking and daily tasks." },
      { phase: "Community recovery", startDay: 30, endDay: 365, description: "Reconditioning, cognition, mood and follow-up [r7]." }
    ],
    milestones: [
      { label: "First safety-screened mobility", day: 3, note: "Only when stable; may be much later" },
      { label: "Discharge education and follow-up plan", day: 14, note: "Timing depends on the stay" },
      { label: "Review of function and mood", day: 90, note: "Service dependent (clinical convention)" }
    ],
    returnToSport: "Return to activity is symptom and function based, usually over weeks to months, with medical clearance after organ injury. Fever or active infection means no exercise training."
  },

  clinicalPresentation: {
    symptoms: ["Feeling very unwell, or unlike any previous illness", "Fever, shivering or feeling very cold", "Breathlessness", "New confusion or drowsiness", "Little or no urine, severe pain, mottled or clammy skin"],
    signs: ["Fast breathing and fast heart rate", "Low blood pressure and slow capillary refill [r2]", "Low oxygen saturation", "Fever or low temperature", "Mottling, cyanosis or a non-blanching rash"]
  },

  assessment: {
    subjective: [
      "Source of infection, course, organ support and current plan (from notes and team)",
      "Pre-illness mobility, frailty, cognition and home support",
      "Breathlessness, pain, fatigue, dizziness and sleep",
      "Patient and family goals"
    ],
    observation: ["Early warning score and trends before entering", "Vasopressor type, dose and direction of change", "Respiratory support, work of breathing and secretions", "Conscious state and delirium screen", "Skin colour, mottling, lines, drains and wounds"],
    palpation: ["Peripheral temperature and capillary refill", "Chest expansion and secretions", "Calf swelling or tenderness"],
    rangeOfMotion: ["Joint range, especially ankles and shoulders, in immobile patients"],
    strength: ["MRC sum score and handgrip once cooperative"],
    neuro: ["Arousal, orientation and attention; sensation and reflexes if weakness is unexplained"],
    functional: ["Highest mobility level", "Sit to stand, walking distance, activities of daily living"],
    specialTests: [
      { name: "SOFA score", purpose: "Medical measure of organ dysfunction used in the sepsis definition", procedure: "Calculated by the medical team from breathing, clotting, liver, circulation, brain and kidney data.", positive: "Acute rise of 2 or more points with infection [r1].", refs: ["r1"] },
      { name: "Capillary refill time", purpose: "Quick bedside sign of perfusion, used with other measures", procedure: "Press the fingertip until it blanches, release and time the return of colour (local standard).", positive: "Prolonged refill suggests poor perfusion; follow the local cut-off [r2].", refs: ["r2"] }
    ],
    clinicalRules: [
      { name: "qSOFA is not a stand-alone screen", description: "qSOFA (respiratory rate 22/min or more, altered mentation, systolic pressure 100 mm Hg or less) flags a higher risk of poor outcome [r1]. A negative score does not exclude sepsis; guidelines advise against using it rather than SIRS, NEWS or MEWS as a single screening tool [r2]." },
      { name: "Lactate supports but does not make the diagnosis", description: "A raised or normal lactate shifts the likelihood of sepsis, but lactate alone cannot rule it in or out [r2]. Do not wait for it before escalating." },
      { name: "Sepsis Clinical Care Standard (Australia)", description: "Use a locally agreed tool with clinical judgement; older people may lack the usual signs, and family or carer concern warrants assessment [r13]." }
    ],
    outcomeMeasures: [
      { name: "Physical Function in ICU Test or ICU Mobility Scale", use: "Function during critical illness" },
      { name: "6-minute walk test", use: "Endurance after the acute phase" },
      { name: "Sit-to-stand test and handgrip", use: "Strength and daily function" },
      { name: "Cognitive, mood and quality-of-life screens", use: "Detect post-sepsis problems for referral [r7]" }
    ],
    imaging: [
      { modality: "Chest X-ray or CT", indication: "Find a lung or other source (medical decision)", findings: "Consolidation, collection or effusion." },
      { modality: "Ultrasound", indication: "Source and circulatory assessment", findings: "Collections, heart function, fluid status." }
    ]
  },

  differentials: [
    { name: "Cardiogenic shock or heart attack", id: "heart-failure", distinguishing: "Cardiac history, chest pain, ECG changes; emergency medical assessment." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, chest pain or calf swelling without a clear infection." },
    { name: "Hypovolaemia or haemorrhage", distinguishing: "Bleeding, fluid loss or recent surgery." },
    { name: "Anaphylaxis", distinguishing: "Rapid onset after a trigger with swelling, wheeze or rash." },
    { name: "Delirium from another cause", id: "delirium", distinguishing: "Drugs, withdrawal, low glucose or metabolic causes." },
    { name: "Pneumonia without sepsis", id: "pneumonia", distinguishing: "Infection without new organ dysfunction; can progress." }
  ],
  redFlags: [
    "Suspected sepsis (infection plus new confusion, fast breathing, low blood pressure, mottled skin or very little urine): call emergency services (000, 111, 999 or local number) or the hospital rapid response team now. Do not exercise, and do not wait for a lactate or a score. Fever may be absent, especially in older people [r13].",
    "Rising vasopressor or oxygen requirement, new fever or falling consciousness during recovery: stop and escalate.",
    "New sepsis after discharge: survivors are at risk of further infection, so seek urgent care early.",
    "Non-blanching rash, severe limb pain or cold discoloured limbs: emergency."
  ],

  management: {
    principles: "Recognise early, treat urgently and follow the sepsis protocol. Physiotherapy starts with the question of whether it is safe and useful today. Once stabilising, screen safety and progress mobility; after discharge, follow up physical, cognitive and emotional problems [r2,r5].",
    medical: [
      { name: "Urgent antimicrobials", description: "Immediately, ideally within 1 hour, when septic shock is possible or sepsis highly likely. For possible sepsis without shock, rapid assessment, then antimicrobials within 3 hours if concern persists. The Australian standard sets 60 minutes when there are signs of infection-related organ dysfunction.", evidence: "limited", recommendation: "recommended", refs: ["r2", "r13"] },
      { name: "Fluids, vasopressors and blood pressure target", description: "The 2021 guideline sets an initial MAP target of 65 mm Hg; the 2026 update allows 60–65 mm Hg for people aged 65 and over. Noradrenaline is first line.", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r3", "r4"] },
      { name: "Source control", description: "Drain, debride or remove the infected source promptly; the 2026 update suggests within 6 hours.", evidence: "limited", recommendation: "recommended", refs: ["r3", "r4"] },
      { name: "ICU admission and organ support", description: "Admit to ICU within 6 hours when needed.", evidence: "limited", recommendation: "recommended", refs: ["r2"] },
      { name: "Post-hospital follow-up", description: "Education about post-sepsis problems, discharge planning and referral to rehabilitation or post-ICU clinics.", evidence: "very-limited", recommendation: "consider", refs: ["r2", "r7"] }
    ],
    physio: [
      { name: "Positioning and secretion clearance for a specific respiratory problem", description: "Used when there is lung involvement and only when haemodynamically appropriate.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Early rehabilitation in ICU once stable", description: "Sepsis trials are small: a pilot found better self-reported physical function at 6 months but no difference in strength or exercise capacity. Intensive protocols may increase adverse events.", evidence: "limited", recommendation: "consider", refs: ["r5", "r10"] },
      { name: "Rehabilitation referral after discharge", description: "Suggested for survivors ventilated more than 48 hours or in ICU more than 72 hours; trials of benefit are sparse.", evidence: "very-limited", recommendation: "consider", refs: ["r2", "r5"] },
      { name: "Exercise during haemodynamic instability or uncontrolled infection", description: "Active mobilisation should wait until the team agrees the patient is stable.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Sepsis is an emergency; know the warning signs and seek help early if infection returns.",
      "Tiredness, weakness, poor sleep, memory problems and low mood are common afterwards.",
      "Build activity gradually and pace yourself.",
      "Keep follow-up appointments and ask about vaccinations."
    ]
  },

  rehab: {
    overview: "Screen safety every session, including vasopressor trend and perfusion [r11]. Start low, watch the response and progress by function. A more intensive programme is not automatically better [r5,r12].",
    stages: [
      {
        name: "Unstable or newly resuscitated", timeframe: "Hours to days",
        goals: ["Protect skin, joints and lungs", "Do no harm"],
        precautions: ["No active mobilisation until the team agrees stability (clinical convention; follow local policy)"],
        exercises: [
          { name: "Positioning", dosage: "Change position about 2-hourly with nursing, as tolerated (clinical convention)", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Passive range of motion", dosage: "5–10 reps per joint daily (clinical convention)" },
          { name: "Breathing support and clearance if indicated", dosage: "Short sessions for a defined problem only (clinical convention)" }
        ],
        progressionCriteria: ["Vasopressor dose stable or falling and perfusion adequate, agreed with team [r11]", "Oxygen needs within safe limits"]
      },
      {
        name: "Early mobility", timeframe: "Once stabilising",
        goals: ["Active movement, sitting and standing"],
        precautions: ["Re-check observations before, during and after"],
        exercises: [
          { name: "Ankle pumps and bed exercises", dosage: "10 reps several times daily (clinical convention)", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Bridging", dosage: "5–10 reps, 1–2 sets (clinical convention)", figure: { pose: "ex-bed-bridge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Edge-of-bed sitting", dosage: "5–15 min (clinical convention)", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit to stand", dosage: "1–3 sets of 3–5 (clinical convention)", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Tolerates upright activity with stable observations", "Follows instructions"]
      },
      {
        name: "Ward rehabilitation", timeframe: "Days to weeks",
        goals: ["Safe transfers and walking", "Plan discharge"],
        precautions: ["Watch for recurrent infection, falls and delirium"],
        exercises: [
          { name: "Walking with aid", dosage: "Short bouts several times daily (clinical convention)", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Marching on the spot", dosage: "2–3 bouts of 20–60 s (clinical convention)", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Sit to stand progression", dosage: "2–3 sets of 8 (clinical convention)", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Deep breathing", dosage: "5 breaths hourly while awake if lung involvement (clinical convention)", figure: { pose: "ex-deep-breathing", view: "lateral" } }
        ],
        progressionCriteria: ["Safe with planned help at home", "Follow-up arranged"]
      },
      {
        name: "Community recovery", timeframe: "Months",
        goals: ["Endurance, strength, participation", "Manage fatigue"],
        precautions: ["Medical clearance after heart, kidney or lung injury", "No training with fever or active infection (clinical convention)"],
        exercises: [
          { name: "Walking or cycling", dosage: "10 min building to 30 min, Borg 3–4 of 10 (clinical convention)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Band rows", dosage: "2 sets of 10, 2 days a week (clinical convention)", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Squats to a chair", dosage: "2 sets of 8–12, 2 days a week (clinical convention)", figure: { pose: "ex-squat", view: "lateral", props: ["chair"] } },
          { name: "Single-leg balance with support", dosage: "3 × 20 s each leg daily (clinical convention)", figure: { pose: "ex-single-leg-balance", view: "anterior" } }
        ],
        progressionCriteria: ["Personal goals met or plateau reviewed", "Cognition and mood screened and referred as needed"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Infection treated and no fever", "Organ problems reviewed and medically cleared", "Normal heart rate and breathing response to graded activity", "Daily function restored"],
    tests: ["6-minute walk test", "Sit-to-stand test", "Handgrip strength"]
  },
  prognosis: "Among patients who survive to discharge, about half recover, a third die within the following year and a sixth have severe persistent impairments [r7]. Survivors often gain one to two new limitations in daily tasks [r7]; in older people, moderate to severe cognitive impairment and functional disability increased and persisted for years [r9].",
  prevention: ["Vaccination and hand hygiene", "Prompt treatment of infections", "Remove unnecessary lines and catheters", "Good chronic disease care", "Know the warning signs"],
  clinicalPearls: [
    "Check the vasopressor trend, not only the current blood pressure.",
    "New confusion in an older person with infection is a warning, not just ageing.",
    "Ask about sepsis history when a patient presents with unexplained deconditioning.",
    "Screen mood, memory and sleep, not just strength."
  ],
  related: ["pneumonia", "icu-acquired-weakness", "delirium", "acute-respiratory-distress-syndrome", "post-intensive-care-syndrome", "mechanical-ventilation-weaning"],

  safety: {
    beforeTreatment: [
      "Confirm with nurse and doctor that today's plan allows therapy; review observations, early warning score, lactate and trends",
      "Vasopressor dose and direction, fluid status and signs of perfusion; there is no agreed safe dose [r11]",
      "Oxygen or ventilator settings: for ventilated adults FiO2 below 0.6, SpO2 above 90% and respiratory rate below 30 are consensus safe values with no other contraindication [r11]",
      "Platelets, clotting, DVT/PE status, lines, drains and dialysis; femoral venous, arterial or dialysis catheters are not in themselves a barrier, but intra-aortic balloon pumps carried more risk [r14]",
      "Glucose, potassium, magnesium and phosphate, especially with arrhythmia, kidney injury or steroids (no consensus cut-offs; follow local policy)",
      "On vasoactive drugs, a structured risk assessment can support the team decision but gives no validated dose threshold [r15]",
      "Conscious state and delirium",
      "Infection-control precautions for the organism"
    ],
    stopCriteria: [
      "Fall in mean arterial pressure below the prescribed target, dizziness or fainting: return to lying, call nurse or doctor (clinical convention; follow local policy)",
      "SpO2 below the prescribed target (often 90%) and not recovering, or marked rise in work of breathing: stop and escalate (clinical convention; follow local policy)",
      "New arrhythmia, chest pain or marked heart rate change: stop and escalate (clinical convention; follow local policy)",
      "New confusion, reduced consciousness, mottling or cold clammy skin: rapid response call (clinical convention; follow local policy)",
      "Line or airway displacement or bleeding: emergency call (clinical convention; follow local policy)"
    ],
    precautions: [
      "Defer active mobilisation with escalating vasopressor or ventilator support, uncontrolled source of infection, active bleeding or active cardiac ischaemia (clinical convention; follow local policy)",
      "High fever raises oxygen demand: keep activity light (clinical convention)",
      "Very low platelets or anticoagulation: avoid percussion and manage falls risk (clinical convention)",
      "Protect fragile or discoloured skin and limbs"
    ]
  },

  references: [
    { id: "r1", citation: "Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801-810.", pmid: "26903338", doi: "10.1001/jama.2016.0287", type: "consensus-statement", year: 2016 },
    { id: "r2", citation: "Evans L, Rhodes A, Alhazzani W, et al. Surviving sepsis campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181-1247.", pmid: "34599691", doi: "10.1007/s00134-021-06506-y", type: "clinical-practice-guideline", year: 2021 },
    { id: "r3", citation: "Prescott HC, Antonelli M, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2026. Crit Care Med. 2026;54(4):725-812.", pmid: "41869847", doi: "10.1097/CCM.0000000000007075", type: "clinical-practice-guideline", year: 2026 },
    { id: "r4", citation: "Schmoch T, Wurth A, Theobald V, et al. [New sepsis guidelines: Surviving Sepsis Campaign 2026 and German Sepsis Society 2025-competing or complementary?]. Anaesthesiologie. 2026;75(12):862-874.", pmid: "42972097", doi: "10.1007/s00101-026-01753-4", type: "narrative-review", year: 2026 },
    { id: "r5", citation: "Zhang Y, Teng K, Li P, Song B. Rehabilitation after sepsis and septic shock: current evidence, safety considerations, and a phase-based practical framework. Respir Med. 2026;266:109375.", pmid: "43211887", doi: "10.1016/j.rmed.2026.109375", type: "narrative-review", year: 2026 },
    { id: "r6", citation: "Rudd KE, Johnson SC, Agesa KM, et al. Global, regional, and national sepsis incidence and mortality, 1990-2017: analysis for the Global Burden of Disease Study. Lancet. 2020;395(10219):200-211.", pmid: "31954465", doi: "10.1016/S0140-6736(19)32989-7", type: "other", year: 2020 },
    { id: "r7", citation: "Prescott HC, Angus DC. Enhancing recovery from sepsis: a review. JAMA. 2018;319(1):62-75.", pmid: "29297082", doi: "10.1001/jama.2017.17687", type: "narrative-review", year: 2018 },
    { id: "r8", citation: "Puthucheary ZA, Rawal J, McPhail M, et al. Acute skeletal muscle wasting in critical illness. JAMA. 2013;310(15):1591-1600.", pmid: "24108501", doi: "10.1001/jama.2013.278481", type: "cohort", year: 2013 },
    { id: "r9", citation: "Iwashyna TJ, Ely EW, Smith DM, et al. Long-term cognitive impairment and functional disability among survivors of severe sepsis. JAMA. 2010;304(16):1787-1794.", pmid: "20978258", doi: "10.1001/jama.2010.1553", type: "cohort", year: 2010 },
    { id: "r10", citation: "Kayambu G, Boots R, Paratz J. Early physical rehabilitation in intensive care patients with sepsis syndromes: a pilot randomised controlled trial. Intensive Care Med. 2015;41(5):865-874.", pmid: "25851383", doi: "10.1007/s00134-015-3763-8", type: "rct", year: 2015 },
    { id: "r11", citation: "Hodgson CL, Stiller K, Needham DM, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18(6):658.", pmid: "25475522", doi: "10.1186/s13054-014-0658-y", type: "consensus-statement", year: 2014 },
    { id: "r12", citation: "TEAM Study Investigators and the ANZICS Clinical Trials Group, Hodgson CL, Bailey M, et al. Early active mobilization during mechanical ventilation in the ICU. N Engl J Med. 2022;387(19):1747-1758.", pmid: "36286256", doi: "10.1056/NEJMoa2209083", type: "rct", year: 2022 },
    { id: "r13", citation: "Australian Commission on Safety and Quality in Health Care. Sepsis Clinical Care Standard. Sydney: ACSQHC; 2022.", url: "https://www.safetyandquality.gov.au/sites/default/files/2022-06/sepsis_clinical_care_standard_2022.pdf", type: "clinical-practice-guideline", year: 2022 },
    { id: "r14", citation: "Caceres-Parra AV, Martini S, Medeiros AR, et al. Femoral catheter-related adverse events during physical rehabilitation of patients with critical illness: a systematic review. Nurs Crit Care. 2026;31(2):e70397.", pmid: "41693357", doi: "10.1111/nicc.70397", type: "systematic-review", year: 2026 },
    { id: "r15", citation: "Woodbridge HR, McCarthy CJ, Jones M, et al. Assessing the safety of physical rehabilitation in critically ill patients: a Delphi study. Crit Care. 2024;28(1):144.", pmid: "38689372", doi: "10.1186/s13054-024-04919-x", type: "consensus-statement", year: 2024 }
  ],

  animation: {
    title: "When infection overwhelms the body",
    phases: [
      {
        type: "moi", label: "Getting sick", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "patient", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "bed-semi" },
          { t: 2.5, pose: "bed-semi" },
          { t: 4.2, pose: "bed-supine" },
          { t: 6.8, pose: "bed-supine" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "drip", type: "drip-stand" }, { id: "mon", type: "monitor" }],
        highlights: [{ t: [0.5, 3.5], at: "chest" }],
        captions: [
          { t: 0, text: "An infection, here in the chest, makes the person unwell." },
          { t: 2.6, text: "They become drowsy, breathe fast and blood pressure falls." },
          { t: 4.6, text: "This is an emergency: antibiotics and support cannot wait." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Starting at the lungs." }] },
      {
        type: "closeup", label: "Source", duration: 8, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "fade", target: "diaphragm", to: 0.25 },
          { t: 0, do: "highlight", target: "rightLowerLobe" },
          { t: 0.4, do: "label", target: "rightLowerLobe", text: "Infected lobe" },
          { t: 1.5, do: "consolidate", target: "rightLowerLobe", amount: 0.8, dur: 2 },
          { t: 3.8, do: "unhighlight", target: "rightLowerLobe" },
          { t: 4, do: "highlight", target: "pulmonaryArteries" },
          { t: 4.2, do: "label", target: "pulmonaryArteries", at: "leftPulmonaryArtery", text: "Bloodstream" },
          { t: 5.5, do: "inflame", target: "leftLowerLobe", amount: 0.4, dur: 1.5 }
        ],
        captions: [
          { t: 0, text: "Pneumonia is one common starting point." },
          { t: 4, text: "The body's response spreads through the bloodstream." },
          { t: 5.6, text: "Organs away from the infection can begin to fail." }
        ]
      },
      {
        type: "micro", label: "Tiny vessels", duration: 10, tissue: "microcirculation",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.4, stage: "infection" }, { t: 3, stage: "cytokine-storm" },
          { t: 4.6, stage: "capillary-leak" }, { t: 6.2, stage: "microthrombi" }, { t: 7.6, stage: "hypoperfusion" }, { t: 8.8, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Capillaries deliver oxygen to every tissue." },
          { t: 1.4, text: "Germs or their products trigger alarm signals." },
          { t: 4.6, text: "Vessel walls leak and fluid escapes into tissues." },
          { t: 6.2, text: "Small clots and poor flow starve cells of oxygen." },
          { t: 8.8, text: "With prompt treatment flow can recover, though strength may lag." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H1" }
};
