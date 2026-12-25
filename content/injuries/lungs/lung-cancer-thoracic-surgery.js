export default {
  id: "lung-cancer-thoracic-surgery",
  name: "Lung cancer and thoracic surgery",
  shortName: "Lung cancer surgery",
  aka: ["lung cancer", "non-small cell lung cancer", "NSCLC", "lobectomy", "pneumonectomy", "lung resection", "VATS lobectomy"],
  region: "lungs",
  tissues: ["lung"],
  onset: "gradual",
  mechanismType: ["neoplastic", "surgical", "environmental"],
  populations: ["older adults, particularly current or former smokers", "people having lung resection", "people living with advanced lung cancer"],
  sports: [],
  urgency: "urgent",
  summary: "Cancer arising in the lung, often found late. Surgery offers cure for early disease; physiotherapy supports fitness before surgery, safe recovery afterwards and function through treatment.",
  keyFacts: [
    { label: "Incidence", value: "Most frequently diagnosed cancer worldwide in 2022, with almost 2.5 million new cases [r1]" },
    { label: "Key test", value: "CT and tissue diagnosis; staging guides treatment" },
    { label: "Before surgery", value: "Exercise training lowers postoperative pulmonary complication risk (RR 0.45) [r2]" },
    { label: "After surgery", value: "Exercise training within 12 months improves exercise capacity [r3]" },
    { label: "Typical recovery", value: "Weeks to months after lung resection; fitness may lag" }
  ],
  overview: "Lung cancer was the most frequently diagnosed cancer worldwide in 2022 and the leading cause of cancer death, with an estimated 1.8 million deaths [r1]. Non-small cell and small cell types behave and are treated differently. Screening high-risk people with low-dose CT reduced lung cancer deaths by 20% compared with chest radiography in a large trial [r4].\n\nFor early non-small cell lung cancer, surgery to remove a segment, lobe or whole lung offers the best chance of cure. Enhanced recovery pathways emphasise smoking cessation, prehabilitation for high-risk people, minimally invasive surgery, early drain removal, opioid-sparing analgesia and early mobilisation [r5].\n\nPhysiotherapy covers the whole path: assessing and training before surgery, protecting the lung and shoulder afterwards, and maintaining function during chemotherapy, radiotherapy, immunotherapy or palliative care.",

  epidemiology: {
    text: "Lung cancer accounted for one in eight new cancers (12.4%) and 18.7% of cancer deaths worldwide in 2022 [r1].",
    riskFactors: {
      intrinsic: ["Increasing age", "Family history and previous lung disease such as COPD or fibrosis (clinical convention)"],
      extrinsic: ["Tobacco smoking, the main modifiable cause (well established)", "Second-hand smoke, radon, asbestos, silica and air pollution (modifiable exposures)"]
    }
  },

  mechanism: {
    summary: "Carcinogen exposure damages airway and alveolar cells; mutations accumulate and a tumour grows, often silently, until it obstructs airways, invades the chest wall or spreads. Surgery removes lung tissue with its airway and vessels, which lowers ventilatory reserve and creates pleural space and stump healing problems.",
    sequence: [
      "Inhaled carcinogens cause cumulative DNA damage in lung epithelium.",
      "A clone of cells proliferates and recruits its own blood supply.",
      "Local invasion and nodal or distant spread may occur before symptoms.",
      "Cough, haemoptysis, chest pain, breathlessness or weight loss lead to imaging.",
      "Biopsy and staging decide whether curative surgery or other treatment is offered.",
      "Resection opens the chest; drains remove air and fluid while the lung re-expands and the airway stump heals."
    ],
    variants: [
      { name: "Lobectomy or segmentectomy", description: "Removes part of a lung; the remaining lung re-expands to fill the space." },
      { name: "Pneumonectomy", description: "Removes a whole lung; the empty cavity fills with fluid and there is no lung on that side to re-expand." },
      { name: "VATS or robotic versus thoracotomy", description: "Keyhole approaches limit muscle division; open thoracotomy often causes more pain and shoulder restriction." },
      { name: "Advanced disease", description: "Systemic treatment and palliative care, without curative surgery." }
    ]
  },

  anatomy: {
    text: "The right lung has three lobes and the left two, each with its own bronchus and vessels, divided further into segments. Pleura lines the lung and chest wall; a negative pressure in the space keeps the lung expanded. A lateral thoracotomy passes through latissimus dorsi, serratus anterior and intercostal muscles, close to the intercostal nerves and the long thoracic nerve.",
    structures: [
      { name: "Lobes and segments", role: "Independent units that can be removed with their bronchus and vessels" },
      { name: "Bronchial tree", role: "Conducts air; its cut end forms a stump after resection" },
      { name: "Pleural space", role: "Holds a thin fluid film and negative pressure" },
      { name: "Intercostal nerves", role: "Chest wall sensation; a source of post-thoracotomy pain" },
      { name: "Shoulder girdle muscles", role: "Move the arm and scapula, and may be divided or painful after surgery" },
      { name: "Diaphragm and phrenic nerve", role: "Main inspiratory drive on each side" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Tumour mass can obstruct a bronchus, causing collapse or infection behind it, or invade pleura, chest wall, nerves and great vessels. Removing lung reduces alveolar surface and pulmonary vascular bed in proportion to the tissue taken, and lung disease from smoking often limits reserve before surgery.\n\nAfter resection, pain, splinting, anaesthesia and supine positioning reduce lung volumes and cough. Raw lung surfaces can leak air into the pleural space. A bronchial stump that breaks down forms a bronchopleural fistula, which with empyema is rare but serious [r6].",
    structures: [
      { name: "Lung parenchyma", effect: "Reduced volume; atelectasis and infection risk after surgery" },
      { name: "Bronchial stump", effect: "Can break down, with air leak and infection [r6]" },
      { name: "Pleural space", effect: "Air or fluid collection; persistent air leak delays drain removal" },
      { name: "Chest wall and intercostal nerve", effect: "Acute and sometimes persistent pain" },
      { name: "Bone and brain", effect: "Common sites of spread; bone lesions carry fracture and cord compression risk" }
    ],
    muscles: [
      { name: "Latissimus dorsi, serratus anterior, rhomboids and rotator cuff", effect: "Guarding and weakness after thoracotomy, with reduced shoulder function" },
      { name: "Quadriceps and whole-body muscle", effect: "Wasting from inactivity, inflammation, cachexia and treatment" },
      { name: "Respiratory muscles", effect: "Weakened or inhibited by pain and surgery" }
    ],
    cellular: [
      { phase: "Initiation and proliferation", timing: "Years", description: "Accumulating mutations permit uncontrolled growth." },
      { phase: "Angiogenesis and invasion", timing: "Variable", description: "New vessels and local invasion enable spread." },
      { phase: "Surgical healing", timing: "Days to weeks", description: "Lung raw surface seals and the stump heals; air leak settles." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Atrial fibrillation can occur after lung resection (commonly recognised)" },
      { system: "Metabolic and nutritional", effect: "Weight loss and sarcopenia lower tolerance of treatment; nutritional screening is advised [r5]" },
      { system: "Haematological", effect: "Cancer and surgery raise venous thromboembolism risk; thromboprophylaxis is advised [r5]" },
      { system: "Psychological", effect: "Fear, breathlessness anxiety, stigma around smoking and family stress" },
      { system: "Neurological", effect: "Phrenic or recurrent laryngeal nerve injury affects cough, voice and swallow" }
    ]
  },

  grading: {
    system: "TNM stage groups (simplified)",
    grades: [
      { grade: "I–II", description: "Localised tumour with limited or no nodal spread; often resectable" },
      { grade: "III", description: "Locally advanced; multidisciplinary combined treatment" },
      { grade: "IV", description: "Distant spread; systemic and palliative treatment" }
    ]
  },

  timeframes: {
    summary: "Recovery depends on stage, the amount of lung removed, the surgical approach and other treatment. These phases are a guide.",
    healing: [
      { phase: "Acute postoperative", startDay: 0, endDay: 5, description: "Drain, pain control, lung re-expansion and early walking" },
      { phase: "Early home recovery", startDay: 5, endDay: 42, description: "Wound and chest wall healing, walking and shoulder exercise" },
      { phase: "Rehabilitation", startDay: 42, endDay: 180, description: "Aerobic and resistance training, often around adjuvant therapy" },
      { phase: "Surveillance and survivorship", startDay: 180, endDay: 1825, description: "Follow-up scans; fitness and symptoms managed" }
    ],
    milestones: [
      { label: "Sitting out and walking", day: 1, note: "Early mobilisation [r5]" },
      { label: "Drain removal", day: 3, note: "Depends on air leak and output (typical, not fixed)" },
      { label: "Shoulder function review", day: 90, note: "Benefit of exercise measured at 3 months [r7]" }
    ],
    returnToSport: "Return to work, driving and hobbies is usually gradual over weeks to months and depends on surgery, pain, medicines and symptoms; follow local licensing rules and surgical advice."
  },

  clinicalPresentation: {
    symptoms: ["New or changed persistent cough", "Coughing up blood", "Breathlessness, chest or shoulder pain", "Unexplained weight loss, fatigue, hoarseness or recurrent chest infection"],
    signs: ["Reduced breath sounds or dullness from collapse or effusion", "Finger clubbing", "Supraclavicular lymph nodes", "After surgery: drain, air leak, reduced expansion, shoulder guarding"]
  },

  assessment: {
    subjective: ["Stage, operation, approach, side and surgical notes, including instructions for positioning and pressure therapies", "Smoking history and cessation support", "Preoperative activity, breathlessness, falls, frailty and home support", "Pain, sputum, voice and swallowing change, nausea, dizziness", "Goals and what matters to the person"],
    observation: ["Work of breathing, oxygen requirement and posture", "Chest drain: position below chest, swinging, bubbling, fluid and any suction", "Wound, epidural or nerve catheter, urinary catheter, lines"],
    palpation: ["Chest expansion on each side (no percussion over a fresh wound)", "Surgical emphysema", "Calf tenderness", "Bony tenderness if metastases are possible"],
    rangeOfMotion: ["Shoulder flexion and abduction on the operated side", "Thoracic and trunk rotation within comfort"],
    strength: ["Sit-to-stand performance and quadriceps strength", "Handgrip as a marker of frailty"],
    neuro: ["Voice and swallow screen for recurrent laryngeal nerve injury", "Lower limb power and sensation if back pain or known bone spread"],
    functional: ["6-minute walk test", "Stair climbing or incremental shuttle walk test [r8]", "Transfers and walking with drain"],
    specialTests: [
      { name: "Stair climb or shuttle walk screen", purpose: "Fitness for resection when predicted postoperative lung function is borderline", procedure: "Standardised stair climbing or incremental shuttle walk, with oximetry.", positive: "Climbing more than 22 m or walking more than 400 m indicates low risk; poorer results lead to cardiopulmonary exercise testing [r8].", refs: ["r8"] },
      { name: "Cardiopulmonary exercise test", purpose: "Operative risk stratification", procedure: "Maximal incremental exercise with gas analysis in a specialist lab.", positive: "VO2peak below 10 mL/kg/min or 35% predicted is high risk; above 20 or 75% predicted is low risk [r8].", refs: ["r8"] }
    ],
    clinicalRules: [{ name: "ACCP physiological evaluation", description: "If predicted postoperative FEV1 and DLCO are both above 60%, no further tests are needed; lower values lead to exercise testing [r8]." }],
    outcomeMeasures: [
      { name: "6-minute walk distance", use: "Capacity before and after [r3]" },
      { name: "Shoulder Pain and Disability Index", use: "Shoulder function after thoracotomy [r7]" },
      { name: "EORTC QLQ-C30 and LC13", use: "Cancer-related quality of life and symptoms" },
      { name: "Borg dyspnoea and fatigue", use: "Exertion monitoring" }
    ],
    imaging: [
      { modality: "Chest radiograph", indication: "Symptoms, drains and post-operative complications", findings: "Mass, collapse, effusion, pneumothorax" },
      { modality: "CT chest and PET-CT", indication: "Diagnosis and staging", findings: "Primary tumour, nodes and spread" },
      { modality: "Spirometry and DLCO", indication: "Operative fitness [r8]", findings: "Predicted postoperative values" },
      { modality: "Biopsy (bronchoscopy or image-guided)", indication: "Tissue type and molecular testing", findings: "Histology and targets" }
    ]
  },

  differentials: [
    { name: "Pneumonia or lung abscess", id: "pneumonia", distinguishing: "Fever and resolution with treatment; follow-up imaging matters" },
    { name: "Tuberculosis", id: "tuberculosis", distinguishing: "Exposure history, sweats, cavitation and microbiology" },
    { name: "COPD exacerbation", id: "copd", distinguishing: "Known airflow limitation; does not explain a new mass" },
    { name: "Pleural effusion from other causes", id: "pleural-effusion-empyema", distinguishing: "Fluid analysis and imaging" }
  ],
  redFlags: [
    "Sudden breathlessness, falling SpO2, tracheal shift or a new large air leak: suspect tension pneumothorax and call for emergency help",
    "After pneumonectomy, sudden cough with large amounts of thin or blood-stained fluid: suspect bronchopleural fistula; sit up, or lie with the operated side down, so fluid cannot run into the remaining lung, and call for emergency help (clinical convention)",
    "New fever, persistent cough, foul or increasing sputum or a new air leak days to weeks after resection, including at home: possible bronchopleural fistula or empyema [r6]; arrange same-day surgical review",
    "After pneumonectomy, new breathlessness, tracheal or apex beat shift, low blood pressure or arrhythmia: possible mediastinal shift or cardiac compromise; call for emergency help (clinical convention)",
    "New or heavier bleeding in the drain or haemoptysis: stop and escalate",
    "New irregular fast heart rate, chest pain or hypotension: stop and alert the medical team",
    "New severe back pain, leg weakness, sensory change or bladder change: possible spinal cord compression, an emergency: do not mobilise and get medical help immediately",
    "Painful swollen calf or sudden pleuritic pain: possible venous thromboembolism"
  ],

  management: {
    principles: "Fit the programme to stage, treatment plan and goals. Before surgery, stop smoking and build fitness; after surgery, the priorities are pain control, sitting and walking, lung re-expansion, safe cough and shoulder movement. In advanced disease, exercise is adapted to symptoms and bone safety. Surgeon instructions override any general guidance.",
    medical: [
      { name: "Surgical resection", description: "Segmentectomy, lobectomy or pneumonectomy, minimally invasive where possible [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Enhanced recovery pathway", description: "Includes prehabilitation for high-risk people, regional anaesthesia, opioid-sparing analgesia, euvolaemia, early drain removal and early mobilisation [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Radiotherapy, chemotherapy, immunotherapy and targeted therapy", description: "Chosen by stage and tumour biology. Watch neutropenia, platelets, pneumonitis, neuropathy and fatigue.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Screening with low-dose CT", description: "For high-risk people in eligible programmes; fewer lung cancer deaths than radiography [r4].", evidence: "strong", recommendation: "recommended", refs: ["r4"] },
      { name: "Analgesia and nerve blocks", description: "Good pain control allows deep breathing and walking; paravertebral block helps early pain but does not prevent chronic pain [r9].", evidence: "moderate", recommendation: "recommended", refs: ["r5", "r9"] }
    ],
    physio: [
      { name: "Preoperative exercise training", description: "Aerobic and strength training before resection reduces postoperative pulmonary complications and probably length of stay [r2].", evidence: "strong", recommendation: "recommended", refs: ["r2"] },
      { name: "Preoperative inspiratory and breathing training", description: "Associated with fewer complications and shorter stay, although most studies also included aerobic exercise [r10].", evidence: "moderate", recommendation: "consider", refs: ["r10"] },
      { name: "Early mobilisation and sitting out", description: "A core enhanced recovery element [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Routine added respiratory physiotherapy after thoracotomy", description: "In a small trial with early mobilisation in both arms, adding targeted respiratory physiotherapy did not reduce complications, which were uncommon in both groups; the authors caution against applying this to people with poor preoperative lung function [r11]. Target high-risk or deteriorating people instead.", evidence: "limited", recommendation: "not-recommended", refs: ["r11"] },
      { name: "Routine incentive spirometry", description: "No benefit over thoracic expansion exercises after thoracotomy in 180 people [r12].", evidence: "moderate", recommendation: "not-recommended", refs: ["r12"] },
      { name: "Shoulder and thoracic exercise after thoracotomy", description: "Supervised progressive exercise reduced shoulder pain at discharge and improved shoulder function at 3 months [r7].", evidence: "moderate", recommendation: "recommended", refs: ["r7"] },
      { name: "Exercise training after resection", description: "Aerobic and resistance training improves peak oxygen uptake, walking distance and quadriceps strength [r3].", evidence: "strong", recommendation: "recommended", refs: ["r3"] },
      { name: "Exercise in advanced lung cancer", description: "May improve or maintain walking distance and quality of life; low-quality evidence [r13].", evidence: "limited", recommendation: "consider", refs: ["r13"] }
    ],
    education: [
      "Stopping smoking at any point improves healing and recovery.",
      "Walking and sitting out soon after surgery are part of treatment, not a risk to your stitches.",
      "Support the wound with a pillow when you cough; tell staff if pain stops you breathing deeply.",
      "Keep moving your arm on the operated side within the limits your surgeon sets.",
      "Seek urgent help for sudden breathlessness, coughing up blood or large amounts of fluid, or new leg weakness."
    ]
  },

  rehab: {
    overview: "Stages progress by criteria: stable observations, drain status, pain and ability. Intensity uses Borg breathlessness and exertion (about 3–5 of 10 for aerobic work) with oximetry. Cancer treatment days may need lighter sessions.",
    stages: [
      {
        name: "Prehabilitation",
        timeframe: "Weeks before surgery",
        goals: ["Improve aerobic fitness and strength", "Stop smoking", "Learn postoperative breathing, cough and walking plan"],
        precautions: ["Screen cardiac symptoms, desaturation, haemoptysis and bone metastases first"],
        exercises: [
          { name: "Interval or continuous cycling or walking", dosage: "20–30 min, 3–5 days a week, Borg 4–6 (convention)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Resistance training", dosage: "2–3 × 8–12, 2–3 days a week", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Inspiratory muscle training", dosage: "30 breaths, 1–2 times daily at about 30% of maximal inspiratory pressure (convention)", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } },
          { name: "Supported cough and huff practice", dosage: "3–5 cycles", figure: { pose: "ex-splint-cough", view: "lateral", props: ["chair", "pillow"] } }
        ],
        progressionCriteria: ["Person can perform the postoperative breathing and walking plan", "Tolerating training without adverse symptoms"]
      },
      {
        name: "Acute postoperative",
        timeframe: "Day 0 to discharge",
        goals: ["Sit out and walk", "Re-expand lung and clear secretions", "Maintain shoulder movement"],
        precautions: ["Protect drain and lines; follow surgical positioning orders", "No positive-pressure devices without surgical agreement"],
        exercises: [
          { name: "Sitting out and walking with drain carried low", dosage: "Several short walks daily from day 1", cues: "Keep drain upright and below the chest", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Deep breathing with end-inspiratory hold", dosage: "3–5 breaths, hourly while awake", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Huff and supported cough", dosage: "As needed with secretions", figure: { pose: "ex-huff", view: "lateral", props: ["chair"] } },
          { name: "Assisted shoulder flexion and abduction", dosage: "5–10 reps, 3 times daily within pain limits", figure: { pose: "ex-shoulder-flexion", view: "lateral" } },
          { name: "Ankle pumps", dosage: "10 each hour in bed", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Independent transfers and walking safe for home", "Stable observations on agreed oxygen", "Pain allows deep breathing"]
      },
      {
        name: "Early home recovery",
        timeframe: "Weeks 1–6",
        goals: ["Daily walking", "Full shoulder range", "Manage fatigue and wound pain"],
        precautions: ["Lifting and driving limits per surgeon", "Watch for fever, wound change, breathlessness"],
        exercises: [
          { name: "Progressive walking", dosage: "Build to 30 min daily, Borg 3–4", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Shoulder range and scapular control", dosage: "2 × 10, daily", figure: { pose: "ex-wall-slide", view: "lateral", props: ["wall"] } },
          { name: "Sit-to-stand and step-ups", dosage: "2 × 8–10", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } }
        ],
        progressionCriteria: ["Wound healing and surgeon approval for loading", "Walking tolerance increasing"]
      },
      {
        name: "Rehabilitation and survivorship",
        timeframe: "From about 6 weeks",
        goals: ["Rebuild capacity and strength [r3]", "Return to roles", "Keep active through adjuvant therapy"],
        precautions: ["Check blood counts, fever and bone lesions during treatment"],
        exercises: [
          { name: "Aerobic training", dosage: "20–40 min, 3 days a week, Borg 4–6", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Resistance training", dosage: "2–3 × 8–12 major groups, 2 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Band rows and overhead reach", dosage: "2 × 10–15", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Balance work if neuropathy or falls", dosage: "3 × 30 s", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Walk distance and strength improving on retest", "Self-management plan in place"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Surgical clearance for lifting and contact activities", "Pain and shoulder movement adequate for the task", "Exercise tolerance matching demands without unexpected desaturation"],
    tests: ["6-minute walk test", "Shoulder range and Shoulder Pain and Disability Index", "30-second sit-to-stand"]
  },

  prognosis: "Outcome depends mostly on stage and tumour biology. Early resectable disease has the best chance of cure; screening can find disease earlier [r4]. Fitness predicts operative risk [r8], and exercise training improves capacity after resection [r3].",
  prevention: ["Do not smoke, or stop with support", "Reduce radon and occupational exposures", "Low-dose CT screening for eligible high-risk people [r4]"],
  clinicalPearls: [
    "Know the operation and side before touching the patient; pneumonectomy changes positioning and suction rules.",
    "A bubbling drain is information: note whether it bubbles only on cough or continuously and report change.",
    "Ask about shoulder pain early; it is treatable [r7].",
    "Add respiratory treatment to mobilisation when there is a reason, not automatically [r11].",
    "Screen back pain in anyone with possible bone spread before loading."
  ],
  related: ["copd", "pneumothorax", "pleural-effusion-empyema", "pneumonia", "atelectasis", "cancer-related-fatigue"],

  safety: {
    beforeTreatment: [
      "Operation, side, approach and surgeon orders for positioning, suction, pressure therapy and arm limits",
      "Chest drain type, suction setting, fluid, air leak (bubbling), tubing connections and whether it may be disconnected from suction to walk",
      "SpO2, oxygen prescription, heart rhythm, blood pressure (especially with epidural), pain score",
      "With an epidural or nerve catheter, check leg power, sensation and sitting and standing blood pressure before walking; new or increasing leg weakness needs urgent anaesthetic review (clinical convention; follow local policy)",
      "Haemoglobin, platelets, neutrophils, anticoagulation and VTE status",
      "Bone or brain metastases and recent imaging"
    ],
    stopCriteria: [
      "SpO2 below the agreed target that does not recover with rest (commonly below 90%) (clinical convention; follow local policy)",
      "New or marked increase in air leak, surgical emphysema, sudden breathlessness or chest pain",
      "Sudden increase or bright-red blood in the drain (surgical escalation; follow local thresholds)",
      "New arrhythmia, significant drop in blood pressure or dizziness",
      "Accidental drain dislodgement: cover the site as local policy directs (a fully sealed dressing can trap air if there was a leak), watch for tension pneumothorax and call for help (clinical convention)"
    ],
    precautions: [
      "Chest drain: keep upright and below the insertion site; do not clamp, pull or disconnect without an order; clamping an actively leaking drain can cause tension pneumothorax",
      "Pneumonectomy: do not position in side-lying with the remaining lung down (operated side up), because fluid in the empty side can flood the remaining lung if the stump leaks; use upright sitting or the surgeon-ordered position (clinical convention; follow the written surgical order)",
      "After pneumonectomy with the pericardium opened, the surgeon may also forbid lying on the operated side because the heart can herniate; confirm before any turn (clinical convention)",
      "After pneumonectomy, drains may be clamped or managed differently: follow the written order",
      "Suction after lung resection: avoid deep nasotracheal or endotracheal suction; if essential, use only with surgeon approval and to a depth that stops short of the bronchial stump (clinical convention; follow local policy)",
      "No NIV, IPPB, hyperinflation or mechanical cough assist without surgical agreement, particularly with air leak or a fresh stump (clinical convention; follow local policy)",
      "Do not percuss or vibrate over wounds, drain sites, rib resection or possible bone metastases; modify resisted exercise for bone spread",
      "Infection protection during neutropenia"
    ]
  },

  references: [
    { id: "r1", citation: "Bray F, Laversanne M, Sung H, et al. Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2024;74(3):229-263.", pmid: "38572751", doi: "10.3322/caac.21834", type: "cross-sectional", year: 2024 },
    { id: "r2", citation: "Granger C, Cavalheri V. Preoperative exercise training for people with non-small cell lung cancer. Cochrane Database Syst Rev. 2022;9(9):CD012020.", pmid: "36170564", doi: "10.1002/14651858.CD012020.pub3", type: "systematic-review", year: 2022 },
    { id: "r3", citation: "Cavalheri V, Burtin C, Formico VR, et al. Exercise training undertaken by people within 12 months of lung resection for non-small cell lung cancer. Cochrane Database Syst Rev. 2019;6(6):CD009955.", pmid: "31204439", doi: "10.1002/14651858.CD009955.pub3", type: "systematic-review", year: 2019 },
    { id: "r4", citation: "National Lung Screening Trial Research Team, Aberle DR, Adams AM, et al. Reduced lung-cancer mortality with low-dose computed tomographic screening. N Engl J Med. 2011;365(5):395-409.", pmid: "21714641", doi: "10.1056/NEJMoa1102873", type: "rct", year: 2011 },
    { id: "r5", citation: "Batchelor TJP, Rasburn NJ, Abdelnour-Berchtold E, et al. Guidelines for enhanced recovery after lung surgery: recommendations of the Enhanced Recovery After Surgery (ERAS®) Society and the European Society of Thoracic Surgeons (ESTS). Eur J Cardiothorac Surg. 2019;55(1):91-115.", pmid: "30304509", doi: "10.1093/ejcts/ezy301", type: "clinical-practice-guideline", year: 2019 },
    { id: "r6", citation: "Zanotti G, Mitchell JD. Bronchopleural fistula and empyema after anatomic lung resection. Thorac Surg Clin. 2015;25(4):421-7.", pmid: "26515942", doi: "10.1016/j.thorsurg.2015.07.006", type: "narrative-review", year: 2015 },
    { id: "r7", citation: "Reeve J, Stiller K, Nicol K, et al. A postoperative shoulder exercise program improves function and decreases pain following open thoracotomy: a randomised trial. J Physiother. 2010;56(4):245-52.", pmid: "21091414", doi: "10.1016/s1836-9553(10)70007-2", type: "rct", year: 2010 },
    { id: "r8", citation: "Brunelli A, Kim AW, Berger KI, et al. Physiologic evaluation of the patient with lung cancer being considered for resectional surgery: Diagnosis and management of lung cancer, 3rd ed: American College of Chest Physicians evidence-based clinical practice guidelines. Chest. 2013;143(5 Suppl):e166S-e190S.", pmid: "23649437", doi: "10.1378/chest.12-2395", type: "clinical-practice-guideline", year: 2013 },
    { id: "r9", citation: "Na HS, Koo CH, Koo BW, et al. Effect of the Paravertebral Block on Chronic Postsurgical Pain After Thoracic Surgery: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. J Cardiothorac Vasc Anesth. 2023;37(2):252-260.", pmid: "36428202", doi: "10.1053/j.jvca.2022.10.029", type: "meta-analysis", year: 2023 },
    { id: "r10", citation: "Pu CY, Batarseh H, Zafron ML, et al. Effects of preoperative breathing exercise on postoperative outcomes for patients with lung cancer undergoing curative intent lung resection: a meta-analysis. Arch Phys Med Rehabil. 2021;102(12):2416-2427.e4.", pmid: "33930327", doi: "10.1016/j.apmr.2021.03.028", type: "meta-analysis", year: 2021 },
    { id: "r11", citation: "Reeve JC, Nicol K, Stiller K, et al. Does physiotherapy reduce the incidence of postoperative pulmonary complications following pulmonary resection via open thoracotomy? A preliminary randomised single-blind clinical trial. Eur J Cardiothorac Surg. 2010;37(5):1158-66.", pmid: "20138778", doi: "10.1016/j.ejcts.2009.12.011", type: "rct", year: 2010 },
    { id: "r12", citation: "Agostini P, Naidu B, Cieslik H, et al. Effectiveness of incentive spirometry in patients following thoracotomy and lung resection including those at high risk for developing pulmonary complications. Thorax. 2013;68(6):580-5.", pmid: "23429831", doi: "10.1136/thoraxjnl-2012-202785", type: "rct", year: 2013 },
    { id: "r13", citation: "Peddle-McIntyre CJ, Singh F, Thomas R, et al. Exercise training for advanced lung cancer. Cochrane Database Syst Rev. 2019;2(2):CD012685.", pmid: "30741408", doi: "10.1002/14651858.CD012685.pub2", type: "systematic-review", year: 2019 }
  ],
  animation: {
    title: "Lung cancer, resection and recovery",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 1.8, pose: "cough" },
          { t: 3.6, pose: "bed-semi" },
          { t: 5.4, pose: "bed-edge" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "drip", type: "drip-stand" }],
        highlights: [{ t: [0, 4], at: "chest" }],
        captions: [
          { t: 0, text: "A new or changed cough that does not settle deserves investigation." },
          { t: 2.0, text: "Scans and a biopsy confirm the type and stage of cancer." },
          { t: 3.8, text: "After surgery, sitting out and walking start early." }
        ]
      },
      { type: "zoom", label: "To the lung", duration: 1.4, to: "chest", captions: [{ t: 0, text: "Looking inside the right lung." }] },
      {
        type: "closeup", label: "Tumour and surgery", duration: 10, scene: "lungs-anterior",
        actions: [
          { t: 0.2, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "Right upper lobe" },
          { t: 1.2, do: "lesion", target: "rightUpperLobe", at: "peripheralNodule", amount: 0.5 },
          { t: 2.0, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "Tumour" },
          { t: 4.0, do: "resect", target: "rightUpperLobe" },
          { t: 4.6, do: "label", target: "rightUpperLobe", at: "rightHilum", text: "Upper lobe removed" },
          { t: 4.9, do: "hide", target: "rightUpperLobe" },
          { t: 4.9, do: "lesion", target: "rightUpperLobe", at: "peripheralNodule", amount: 0.01, radius: 0.01, dur: 0.1 },
          { t: 4.95, do: "hide", target: "rightUpperLobe" },
          { t: 5.4, do: "air", target: "rightPleuralSpace", amount: 0.5 },
          { t: 5.6, do: "label", target: "rightPleuralSpace", at: "rightApex", text: "Air and fluid drain" },
          { t: 7.5, do: "dilate", target: "rightMiddleLobe", amount: 0.6, dur: 1.5 },
          { t: 7.5, do: "recover", target: "rightLowerLobe" },
          { t: 7.6, do: "label", target: "rightMiddleLobe", text: "Remaining lung expands" }
        ],
        captions: [
          { t: 0, text: "Each lobe has its own airway and blood supply." },
          { t: 1.3, text: "A tumour grows, often without early symptoms." },
          { t: 4.0, text: "A lobectomy removes the affected lobe and seals its airway." },
          { t: 5.5, text: "A chest drain removes air and fluid from the space." },
          { t: 7.5, text: "Deep breathing and walking help the remaining lung expand." }
        ]
      },
      {
        type: "micro", label: "Tumour growth", duration: 9, tissue: "tumour",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.4, stage: "mutation" }, { t: 2.8, stage: "proliferation" }, { t: 4.2, stage: "angiogenesis" }, { t: 5.6, stage: "invasion" }, { t: 7.0, stage: "treatment" }],
        captions: [
          { t: 0, text: "Healthy lung cells divide in a controlled way." },
          { t: 1.4, text: "Carcinogens damage DNA and mutations build up." },
          { t: 2.8, text: "Cells multiply without normal restraint." },
          { t: 4.2, text: "The tumour recruits new blood vessels." },
          { t: 5.6, text: "It can invade nearby tissue and spread." },
          { t: 7.0, text: "Surgery, medicines and radiotherapy remove or control the cancer." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C11" }
};
