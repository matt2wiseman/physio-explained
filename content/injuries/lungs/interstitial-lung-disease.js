export default {
  id: "interstitial-lung-disease",
  name: "Interstitial lung disease and pulmonary fibrosis",
  shortName: "Interstitial lung disease",
  aka: ["ILD", "pulmonary fibrosis", "idiopathic pulmonary fibrosis", "IPF", "lung scarring", "fibrosing lung disease"],
  region: "lungs",
  tissues: ["lung"],
  onset: "gradual",
  mechanismType: ["environmental", "autoimmune", "genetic", "insidious"],
  populations: ["older adults, particularly with idiopathic pulmonary fibrosis", "people with connective tissue disease", "people exposed to asbestos, silica, moulds or birds", "people with drug or radiation lung injury"],
  sports: [],
  urgency: "routine",
  summary: "A group of conditions that inflame or scar the lung tissue, causing breathlessness, dry cough and oxygen desaturation on effort. Pulmonary rehabilitation helps.",
  keyFacts: [
    { label: "Course", value: "Varies widely; idiopathic pulmonary fibrosis and progressive fibrosis worsen over time" },
    { label: "Key test", value: "High-resolution CT with lung function" },
    { label: "Core physio", value: "Pulmonary rehabilitation (strong guideline recommendation)" },
    { label: "Ward safety", value: "Saturation can fall sharply with effort: monitor continuously and have oxygen ready" },
    { label: "Alarm", value: "Rapid worsening over days to weeks may be an acute exacerbation: urgent care" }
  ],
  overview: "Interstitial lung disease (ILD) is an umbrella term for many conditions that affect the tissue around the air sacs, often with scarring (fibrosis). Idiopathic pulmonary fibrosis (IPF) is the best known. Other forms are linked to connective tissue disease, inhaled exposures such as asbestos, medicines or sarcoidosis.\n\nSome people with ILD other than IPF develop progressive pulmonary fibrosis, defined by at least two of worsening symptoms, radiological progression and physiological progression within a year, without another explanation [r1].\n\nPeople typically have breathlessness, reduced exercise capacity and low oxygen during exercise. Pulmonary rehabilitation probably improves walking distance and quality of life and may reduce breathlessness [r2]. It has a strong guideline recommendation [r3] and is advised by Australian and New Zealand guidelines [r4]. Physiotherapists also help with oxygen titration during exercise, pacing, cough, deconditioning and advance planning.",

  epidemiology: {
    text: "IPF is rare: modelled estimates ranged from 0.09 to 1.30 per 10,000 for incidence and 0.33 to 4.51 per 10,000 for prevalence, with wide differences between countries and study methods [r5]. IPF mainly affects older adults, and men more than women (clinical convention). Other ILDs affect a wider age range.",
    riskFactors: {
      intrinsic: [
        "Older age and male sex, for IPF (clinical convention)",
        "Family history and genetic variants (clinical convention)",
        "Connective tissue disease such as systemic sclerosis, rheumatoid arthritis or myositis (clinical convention)"
      ],
      extrinsic: [
        "Asbestos, silica and other dusts (modifiable) (clinical convention)",
        "Birds, mould and other antigens causing hypersensitivity pneumonitis (modifiable) (clinical convention)",
        "Some medicines, such as amiodarone, methotrexate and bleomycin, and chest radiotherapy (clinical convention)",
        "Tobacco smoking (modifiable) (clinical convention)"
      ]
    }
  },

  mechanism: {
    summary: "Repeated injury to the alveolar lining, or immune-driven inflammation, is followed by abnormal repair that lays down scar tissue. Stiff lungs hold less air and oxygen crosses the thickened membrane slowly, especially during exercise. Onset is usually over months to years.",
    sequence: [
      "An exposure, immune disease or unknown trigger injures the alveolar lining in a susceptible person.",
      "Inflammation and abnormal repair follow.",
      "Fibroblasts build up and deposit collagen in the interstitium.",
      "The lungs become stiff and lose volume.",
      "Gas transfer falls, so oxygen drops on exertion first and later at rest.",
      "Breathlessness reduces activity and leads to muscle deconditioning."
    ],
    variants: [
      { name: "Idiopathic pulmonary fibrosis", description: "Fibrosis of unknown cause with a typical CT or biopsy pattern [r1]." },
      { name: "Connective tissue disease-related ILD", description: "Linked to autoimmune disease; joints, muscles and skin also matter." },
      { name: "Exposure-related ILD", description: "Asbestosis, silicosis and hypersensitivity pneumonitis; removing the exposure matters (clinical convention)." },
      { name: "Sarcoidosis and others", description: "Granulomatous and rarer forms with variable course (clinical convention)." },
      { name: "Acute exacerbation", description: "An acute, clinically significant respiratory deterioration of unidentifiable cause, described in IPF [r6]." }
    ]
  },

  anatomy: {
    text: "Alveoli are tiny air sacs whose walls are very thin so gas can pass to the capillaries. The interstitium is the supporting tissue between the air sac lining and the capillaries. Healthy lungs are compliant and recoil gently. The diaphragm and intercostal muscles must work harder when the lung becomes stiff. The right heart pumps blood through the lung vessels.",
    structures: [
      { name: "Alveolar–capillary membrane", role: "Passes oxygen into blood and carbon dioxide out." },
      { name: "Interstitium", role: "Scaffold of collagen and elastin around the air sacs." },
      { name: "Pulmonary capillaries", role: "Carry blood for gas exchange." },
      { name: "Diaphragm and intercostals", role: "Expand the chest against lung recoil." },
      { name: "Right ventricle", role: "Pumps through the lungs; strained by raised pulmonary pressure." }
    ]
  },

  pathophysiology: {
    tissueDamage: "The alveolar walls thicken with inflammation or collagen. In fibrotic forms the architecture is distorted and may form honeycomb cysts, and airways are pulled open (traction bronchiectasis) (clinical convention). Lung volumes and diffusing capacity fall, giving a restrictive pattern.\n\nExercise shortens the time blood spends beside the thickened membrane, so saturation can fall quickly even when it is normal at rest. Low oxygen constricts lung vessels and can lead to pulmonary hypertension (clinical convention).",
    structures: [
      { name: "Alveolar walls", effect: "Thickened and scarred, slowing diffusion." },
      { name: "Lung tissue", effect: "Stiff, with reduced volume and honeycombing in advanced fibrosis." },
      { name: "Pulmonary circulation", effect: "Vessel loss and hypoxic constriction may raise pressure." },
      { name: "Right heart", effect: "Can enlarge and fail in advanced disease." }
    ],
    muscles: [
      { name: "Quadriceps and limb muscles", effect: "Weakness and early fatigue from inactivity, low oxygen, age and corticosteroids (clinical convention)." },
      { name: "Respiratory muscles", effect: "Loaded by stiff lungs; breathing becomes rapid and shallow (clinical convention)." },
      { name: "Muscles in connective tissue disease", effect: "Inflammatory myopathy can add proximal weakness (clinical convention)." }
    ],
    cellular: [
      { phase: "Injury", timing: "Ongoing, often unrecognised", description: "Alveolar lining cells are damaged (clinical convention)." },
      { phase: "Inflammation or aberrant repair", timing: "Months", description: "Immune cells and signalling molecules activate fibroblasts (clinical convention)." },
      { phase: "Fibrosis", timing: "Months to years", description: "Collagen builds up and alveoli are lost (clinical convention)." },
      { phase: "Progression or exacerbation", timing: "Variable", description: "Steady decline, or sudden worsening with diffuse new damage [r6]." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Pulmonary hypertension and coexisting coronary disease limit exercise and raise risk (clinical convention)." },
      { system: "Musculoskeletal", effect: "Deconditioning, and steroid-related muscle weakness and bone loss (clinical convention)." },
      { system: "Psychological", effect: "Anxiety, low mood and uncertainty about the future are common (clinical convention)." },
      { system: "Digestive", effect: "Reflux is common; antifibrotic medicines often cause gut side effects such as diarrhoea [r7]." },
      { system: "Sleep", effect: "Night-time desaturation and poor sleep can add fatigue (clinical convention)." }
    ]
  },

  grading: {
    system: "Severity is judged from symptoms, lung function, oxygen need and change over time (clinical convention); no single staging system is used on this page",
    grades: [
      { grade: "Milder", description: "Breathless on hills or faster walking, normal resting saturation." },
      { grade: "Moderate", description: "Breathless on level walking, desaturates with exercise." },
      { grade: "Advanced", description: "Breathless with daily tasks and needs oxygen at rest.", prognosis: "Discuss transplant suitability and palliative care early." }
    ]
  },

  timeframes: {
    summary: "Fibrotic ILD does not heal, and course differs greatly between types. The phases describe a rehabilitation course and afterwards.",
    healing: [
      { phase: "Assessment and set-up", startDay: 0, endDay: 14, description: "Walk test, oxygen titration, strength and goals." },
      { phase: "Supervised rehabilitation", startDay: 14, endDay: 70, description: "For example 8 weeks of supervised training, as in a large trial [r8]." },
      { phase: "Maintenance and review", startDay: 70, endDay: 365, description: "Continue exercise, adjust oxygen and plan ahead; gains can fade [r8]." }
    ],
    milestones: [
      { label: "Exercise oxygen needs assessed", day: 7 },
      { label: "Start supervised rehabilitation", day: 14 },
      { label: "End-of-programme reassessment", day: 70 },
      { label: "Six-month review", day: 180, note: "Check whether gains are kept [r8]" }
    ],
    returnToSport: "Aim to keep valued activity, adapted to breathlessness and oxygen need. In advanced disease the goals shift to comfort, independence and planning; recovery of lost lung is not expected."
  },

  clinicalPresentation: {
    symptoms: ["Breathlessness on exertion that builds over months", "Persistent dry cough", "Fatigue", "Reduced exercise tolerance", "Joint, muscle or skin symptoms when autoimmune"],
    signs: ["Fine inspiratory crackles at the lung bases", "Finger clubbing, especially in IPF", "Rapid shallow breathing", "Desaturation on walking", "Signs of right heart failure in advanced disease"]
  },

  assessment: {
    subjective: [
      "Breathlessness (mMRC), cough and fatigue, and what they stop the person doing",
      "Recent change in symptoms over days to weeks",
      "Occupation, hobbies, birds, mould, medicines and radiotherapy",
      "Joint, muscle and skin features, reflux and swallowing",
      "Oxygen prescription, equipment and use; antifibrotic or immune treatments",
      "Chest pain, fainting, ankle swelling, falls, mood and goals"
    ],
    observation: ["Resting respiratory rate and saturation", "Work of breathing, speech and posture", "Cyanosis, clubbing and ankle oedema", "Oxygen delivery device and flow"],
    palpation: ["Reduced symmetrical chest expansion", "Ankle or sacral oedema", "Calf tenderness or swelling"],
    rangeOfMotion: ["Thoracic and shoulder range", "Joint range where connective tissue disease is present"],
    strength: ["Quadriceps and grip strength", "Sit-to-stand", "Proximal strength for myopathy or steroid weakness"],
    neuro: [],
    functional: ["Six-minute walk test with continuous pulse oximetry and Borg scores [r9]", "Daily activity tasks: stairs, showering, carrying"],
    specialTests: [
      { name: "Six-minute walk test", purpose: "Capacity, exertional desaturation and change", procedure: "Standardised walk with two tests where possible [r9].", positive: "Distance and lowest saturation recorded; SpO2 of 88% or less was the eligibility threshold in an ambulatory oxygen trial [r10].", refs: ["r9", "r10"] },
      { name: "Spirometry and gas transfer", purpose: "Severity and progression", procedure: "Performed by a lung function laboratory.", positive: "Restrictive pattern with reduced diffusing capacity; falls over time suggest progression [r1].", refs: ["r1"] },
      { name: "High-resolution CT", purpose: "Identify pattern and extent", procedure: "Thin-section chest CT reviewed by an ILD team.", positive: "Patterns such as usual interstitial pneumonia [r1].", refs: ["r1"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "King's Brief Interstitial Lung Disease questionnaire (K-BILD)", use: "Health status [r10]" },
      { name: "St George's Respiratory Questionnaire and Chronic Respiratory Questionnaire", use: "Quality of life before and after rehabilitation [r2]" },
      { name: "mMRC dyspnoea and Borg scales", use: "Breathlessness in daily life and during exercise" }
    ],
    imaging: [
      { modality: "High-resolution CT", indication: "Diagnosis, progression or sudden worsening", findings: "Reticulation, honeycombing, ground glass; new diffuse opacity in exacerbation." },
      { modality: "Echocardiogram", indication: "Suspected pulmonary hypertension", findings: "Raised estimated pressure, right ventricular change." },
      { modality: "Chest X-ray", indication: "Acute deterioration or chest pain", findings: "Pneumothorax, infection or heart failure." },
      { modality: "Blood tests and biopsy", indication: "Specialist diagnostic work-up [r1]", findings: "Autoantibodies; tissue pattern when needed." }
    ]
  },

  differentials: [
    { name: "Heart failure", id: "heart-failure", distinguishing: "Orthopnoea, oedema, raised natriuretic peptide and crackles that change with diuretics." },
    { name: "COPD", id: "copd", distinguishing: "Obstructive spirometry and wheeze; fibrosis and emphysema can coexist." },
    { name: "Bronchiectasis", id: "bronchiectasis", distinguishing: "Daily sputum and dilated airways without widespread interstitial change." },
    { name: "Pneumonia", id: "pneumonia", distinguishing: "Fever and focal consolidation; must be excluded in sudden worsening." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness or pleuritic pain, sometimes a swollen leg." },
    { name: "Pulmonary hypertension", distinguishing: "Breathlessness or fainting out of proportion to lung function; can also complicate ILD." }
  ],
  redFlags: [
    "Breathlessness or oxygen need worsening over days to a few weeks (typically under a month): possible acute exacerbation; stop exercise and arrange same-day emergency medical assessment [r6,r11].",
    "Fainting, chest pain or new swelling with breathlessness: stop exercise and arrange urgent cardiac and pulmonary assessment.",
    "Sudden sharp chest pain and breathlessness: consider pneumothorax or pulmonary embolism; call an ambulance.",
    "Fever or new sputum in someone on immunosuppressants: urgent medical review for infection.",
    "Haemoptysis or unexplained weight loss: refer to exclude cancer."
  ],

  management: {
    principles: "Care depends on the type of ILD: remove exposures, treat inflammatory disease, consider antifibrotic medicines for fibrosing disease, and support symptoms, fitness and planning. A specialist multidisciplinary team should confirm the diagnosis. Rehabilitation, oxygen assessment and palliative care can run alongside disease treatment at any stage.",
    medical: [
      { name: "Antifibrotic medicines for IPF (nintedanib or pirfenidone)", description: "In phase 3 trials, nintedanib [r12] and pirfenidone [r13] each slowed the decline in lung function compared with placebo. Watch for nausea, diarrhoea and weight loss; with pirfenidone, sun sensitivity and dizziness; with nintedanib, abnormal liver tests [r7] and bleeding risk, especially on anticoagulants (clinical convention).", evidence: "moderate", recommendation: "recommended", refs: ["r12", "r13"] },
      { name: "Nintedanib for progressive fibrosis other than IPF", description: "Slowed annual decline in forced vital capacity compared with placebo [r7]; conditional guideline recommendation [r1].", evidence: "moderate", recommendation: "consider", refs: ["r1", "r7"] },
      { name: "Prednisone, azathioprine and N-acetylcysteine combined, for IPF", description: "The three-drug combination increased death and hospitalisation compared with placebo; do not use [r14].", evidence: "strong", recommendation: "not-recommended", refs: ["r14"] },
      { name: "Immunosuppression for inflammatory ILD", description: "Used for connective tissue disease and some other forms; affects infection risk and muscle strength.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Ambulatory oxygen for exertional desaturation", description: "In a 2-week crossover trial it improved health status in fibrotic ILD with exertional hypoxia [r10]; TSANZ says it may be considered in some people with exertional desaturation [r11]. Prescribed by the medical team.", evidence: "limited", recommendation: "consider", refs: ["r10", "r11"] },
      { name: "Lung transplant assessment and palliative care", description: "Consider both for people with IPF or progressive fibrosis, alongside disease treatment; palliative care covers symptom relief as well as end-of-life care, and being listed for transplant does not exclude it [r11].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r11"] }
    ],
    physio: [
      { name: "Pulmonary rehabilitation", description: "Probably improves 6-minute walk distance (mean about 40 m) and quality of life and may reduce breathlessness; studies that reported adverse events found none during rehabilitation [r2]. Strong guideline recommendation [r3]. The TSANZ statement notes guidance to use a programme that can give oxygen for exercise desaturation and to re-refer if function or symptoms worsen [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r3", "r11"] },
      { name: "Progressive endurance and resistance training", description: "In a 142-person trial, 8 weeks of supervised training improved walking distance and quality of life; greater gains followed successful progression, and benefits declined by 6 months except in connective tissue disease [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r8"] },
      { name: "Refer early, not only when severe", description: "Sustained gains were associated with better lung function and less pulmonary hypertension [r8].", evidence: "limited", recommendation: "recommended", refs: ["r8"] },
      { name: "Oxygen titration during exercise", description: "Adjust flow to the prescribed target with continuous oximetry.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Breathlessness, pacing and energy conservation", description: "Positions, paced breathing with effort, planning tasks and a handheld fan.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Choice of centre-based or telerehabilitation", description: "Offering the choice is strongly recommended for chronic respiratory disease [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Chest percussion or routine airway clearance for dry fibrotic disease", description: "No sputum to clear, and it adds fatigue; reserve for coexisting infection or bronchiectasis (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Exercise progression during an acute exacerbation", description: "Do not train; provide positioning, gentle movement and symptom support as the medical plan allows (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Breathlessness with exercise is expected; your team will set safe limits and oxygen settings.",
      "Staying active helps keep strength and independence even though it does not reverse scarring.",
      "Act quickly if your breathing gets clearly worse over a few days.",
      "Never smoke or allow naked flames near oxygen.",
      "Talking early about your wishes and support is part of good care."
    ]
  },

  rehab: {
    overview: "Use intervals to build training time while keeping saturation at target. Aim for breathlessness and leg effort of about 3–5 on the 0–10 Borg scale (clinical convention), and progress whenever tolerated, as progression is linked to better gains [r8].",
    stages: [
      {
        name: "Ward or acute care",
        timeframe: "During admission",
        goals: ["Keep oxygenation at target", "Prevent deconditioning", "Make moving and self-care manageable"],
        precautions: ["Confirm oxygen target and flow with the medical team before moving", "No exercise progression in a suspected acute exacerbation"],
        exercises: [
          { name: "Supported positioning", dosage: "As needed", cues: "Upright or forward lean with arms supported", figure: { pose: "tripod-sit", view: "lateral", props: ["chair"] } },
          { name: "Ankle pumps", dosage: "10–20 every waking hour if in bed", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit on the edge of the bed", dosage: "A few minutes, several times a day", cues: "Let saturation recover before standing", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Short assisted walks", dosage: "Little and often with oxygen", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Stable or falling oxygen need", "Recovers promptly after standing and walking", "Medical clearance to progress"]
      },
      {
        name: "Start rehabilitation",
        timeframe: "Weeks 1–3 of the course",
        goals: ["Baseline tests and oxygen titration", "Learn pacing and self-monitoring"],
        precautions: ["Continuous oximetry during first sessions", "Screen for pulmonary hypertension and cardiac disease"],
        exercises: [
          { name: "Interval treadmill walking", dosage: "Bouts of 1–3 min to 15–20 min total", cues: "Rest until saturation recovers", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Stationary cycling", dosage: "10–15 min, intervals", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sit-to-stand", dosage: "2 × 5–10", cues: "Breathe out on the way up", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Seated knee extension", dosage: "2 × 8–10", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Saturation kept at target on a stable oxygen setting", "No chest pain, faintness or excessive recovery time"]
      },
      {
        name: "Build capacity",
        timeframe: "Weeks 3–8 or longer",
        goals: ["Longer continuous exercise", "Stronger legs and arms", "Confidence with daily tasks"],
        precautions: ["Step back after any exacerbation or unexplained decline"],
        exercises: [
          { name: "Walking", dosage: "Work towards 20–30 min, 3–5 days a week", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Step-ups", dosage: "2–3 × 8–12", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Band row", dosage: "2–3 × 10", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Balance practice", dosage: "Most days with support nearby", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Walk test or goals improved", "Home plan written with oxygen settings"]
      },
      {
        name: "Maintain and adapt",
        timeframe: "After the course",
        goals: ["Keep function", "Adjust as disease changes", "Support advance care planning"],
        precautions: ["Review saturation and oxygen needs regularly"],
        exercises: [
          { name: "Daily walk", dosage: "Accumulate activity in short bouts", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Home strength set", dosage: "2 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Seated arm and leg exercise on harder days", dosage: "5–15 min", figure: { pose: "ex-march", view: "lateral" } }
        ],
        progressionCriteria: ["Reviewed at about 3–6 months", "Re-refer to rehabilitation when function declines"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Stable symptoms", "Saturation acceptable for the activity with any prescribed oxygen", "No fainting or chest pain on exertion", "Medical advice before flying or altitude"],
    tests: ["Six-minute walk test with oximetry", "Sit-to-stand performance"]
  },
  prognosis: "Course differs widely. IPF is progressive [r5], and some other ILDs develop progressive fibrosis [r1]. Antifibrotic treatment slows lung function decline [r7]; it is not expected to reverse scarring. Acute exacerbation of IPF has a poor prognosis, with in-hospital mortality above 50% in cohort data summarised by TSANZ [r11].",
  prevention: ["Avoid or reduce dust, bird and mould exposures (clinical convention)", "Do not smoke", "Keep vaccinations up to date", "Report new breathlessness early in people on lung-toxic medicines"],
  clinicalPearls: [
    "A normal resting saturation does not rule out major desaturation on walking.",
    "Oxygen needs for exercise are often much higher than at rest: titrate, then recheck.",
    "Ask about birds, down bedding and mould; the exposure may still be there.",
    "In connective tissue disease, check joints and proximal strength before prescribing.",
    "Start advance care conversations while the person is well enough to lead them."
  ],
  related: ["copd", "bronchiectasis", "heart-failure", "acute-respiratory-failure", "pneumonia"],

  safety: {
    beforeTreatment: [
      "Check resting saturation, heart rate, blood pressure, respiratory rate, oxygen prescription and target.",
      "Ask about change over the past days, fever, chest pain, fainting and new swelling.",
      "Check echocardiogram or notes for pulmonary hypertension and cardiac disease.",
      "In connective tissue disease, check for active myositis, swallowing problems and Raynaud phenomenon; a finger oximeter may read poorly with cold or sclerosed fingers, so use an ear or forehead probe (clinical convention).",
      "Check oxygen supply is enough for the whole session, plus antifibrotic side effects, steroids and infection risk."
    ],
    stopCriteria: [
      "SpO2 below the prescribed target or below about 85–88% despite planned oxygen (clinical convention; follow local policy): stop, sit, increase oxygen only as prescribed and tell medical staff.",
      "Chest pain, fainting or near-fainting, new irregular pulse or blood pressure drop: stop and seek urgent medical help.",
      "Sudden breathlessness or one-sided chest pain: activate the rapid response team or call an ambulance.",
      "Saturation or breathlessness that does not return towards baseline with rest: do not restart; escalate."
    ],
    precautions: [
      "Do not exercise train during a suspected acute exacerbation, active infection with fever or unstable heart disease (clinical convention).",
      "With pulmonary hypertension or fainting history, avoid breath-holding and heavy straining and get medical clearance (clinical convention).",
      "Long-term steroids: check for osteoporosis, skin fragility, high glucose and weakness before loading (clinical convention).",
      "Immunosuppressed people: apply infection-control precautions and keep away from people with respiratory infections (clinical convention).",
      "Keep oxygen away from naked flames and check tubing as a trip hazard."
    ]
  },

  references: [
    { id: "r1", citation: "Raghu G, Remy-Jardin M, Richeldi L, et al. Idiopathic Pulmonary Fibrosis (an Update) and Progressive Pulmonary Fibrosis in Adults: An Official ATS/ERS/JRS/ALAT Clinical Practice Guideline. Am J Respir Crit Care Med. 2022;205(9):e18-e47.", pmid: "35486072", doi: "10.1164/rccm.202202-0399ST", type: "clinical-practice-guideline", year: 2022 },
    { id: "r2", citation: "Dowman L, Hill CJ, May A, et al. Pulmonary rehabilitation for interstitial lung disease. Cochrane Database Syst Rev. 2021;2(2):CD006322.", pmid: "34559419", doi: "10.1002/14651858.CD006322.pub4", type: "meta-analysis", year: 2021 },
    { id: "r3", citation: "Rochester CL, Alison JA, Carlin B, et al. Pulmonary Rehabilitation for Adults with Chronic Respiratory Disease: An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2023;208(4):e7-e26.", pmid: "37581410", doi: "10.1164/rccm.202306-1066ST", type: "clinical-practice-guideline", year: 2023 },
    { id: "r4", citation: "Alison JA, McKeough ZJ, Johnston K, et al. Australian and New Zealand Pulmonary Rehabilitation Guidelines. Respirology. 2017;22(4):800-819.", pmid: "28339144", doi: "10.1111/resp.13025", type: "clinical-practice-guideline", year: 2017 },
    { id: "r5", citation: "Maher TM, Bendstrup E, Dron L, et al. Global incidence and prevalence of idiopathic pulmonary fibrosis. Respir Res. 2021;22(1):197.", pmid: "34233665", doi: "10.1186/s12931-021-01791-z", type: "systematic-review", year: 2021 },
    { id: "r6", citation: "Collard HR, Ryerson CJ, Corte TJ, et al. Acute Exacerbation of Idiopathic Pulmonary Fibrosis. An International Working Group Report. Am J Respir Crit Care Med. 2016;194(3):265-75.", pmid: "27299520", doi: "10.1164/rccm.201604-0801CI", type: "consensus-statement", year: 2016 },
    { id: "r7", citation: "Flaherty KR, Wells AU, Cottin V, et al. Nintedanib in Progressive Fibrosing Interstitial Lung Diseases. N Engl J Med. 2019;381(18):1718-1727.", pmid: "31566307", doi: "10.1056/NEJMoa1908681", type: "rct", year: 2019 },
    { id: "r8", citation: "Dowman LM, McDonald CF, Hill CJ, et al. The evidence of benefits of exercise training in interstitial lung disease: a randomised controlled trial. Thorax. 2017;72(7):610-619.", pmid: "28213592", doi: "10.1136/thoraxjnl-2016-208638", type: "rct", year: 2017 },
    { id: "r9", citation: "Holland AE, Spruit MA, Troosters T, et al. An official European Respiratory Society/American Thoracic Society technical standard: field walking tests in chronic respiratory disease. Eur Respir J. 2014;44(6):1428-46.", pmid: "25359355", doi: "10.1183/09031936.00150314", type: "consensus-statement", year: 2014 },
    { id: "r10", citation: "Visca D, Mori L, Tsipouri V, et al. Effect of ambulatory oxygen on quality of life for patients with fibrotic lung disease (AmbOx): a prospective, open-label, mixed-method, crossover randomised controlled trial. Lancet Respir Med. 2018;6(10):759-770.", pmid: "30170904", doi: "10.1016/S2213-2600(18)30289-3", type: "rct", year: 2018 },
    { id: "r11", citation: "Mackintosh JA, Keir G, Troy LK, et al. Treatment of idiopathic pulmonary fibrosis and progressive pulmonary fibrosis: A position statement from the Thoracic Society of Australia and New Zealand 2023 revision. Respirology. 2024;29(2):105-135.", pmid: "38211978", doi: "10.1111/resp.14656", type: "consensus-statement", year: 2024 },
    { id: "r12", citation: "Richeldi L, du Bois RM, Raghu G, et al. Efficacy and safety of nintedanib in idiopathic pulmonary fibrosis. N Engl J Med. 2014;370(22):2071-82.", pmid: "24836310", doi: "10.1056/NEJMoa1402584", type: "rct", year: 2014 },
    { id: "r13", citation: "King TE, Bradford WZ, Castro-Bernardini S, et al. A phase 3 trial of pirfenidone in patients with idiopathic pulmonary fibrosis. N Engl J Med. 2014;370(22):2083-92.", pmid: "24836312", doi: "10.1056/NEJMoa1402582", type: "rct", year: 2014 },
    { id: "r14", citation: "Idiopathic Pulmonary Fibrosis Clinical Research Network, Raghu G, Anstrom KJ, et al. Prednisone, azathioprine, and N-acetylcysteine for pulmonary fibrosis. N Engl J Med. 2012;366(21):1968-77.", pmid: "22607134", doi: "10.1056/NEJMoa1113354", type: "rct", year: 2012 }
  ],

  animation: {
    title: "How pulmonary fibrosis limits breathing",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "p", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "p", pose: "walk-heel-strike", root: { x: -90 } },
          { t: 1.5, actor: "p", pose: "walk-push-off", root: { x: -50 } },
          { t: 3, actor: "p", pose: "stand", root: { x: -30 } },
          { t: 4.2, actor: "p", pose: "tripod-stand", root: { x: -30 } },
          { t: 6, actor: "p", pose: "tripod-stand", root: { x: -30 } }
        ],
        highlights: [{ t: [3, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Breathlessness on walking creeps up over months, often with a dry cough." },
          { t: 3, text: "Stopping to recover becomes part of everyday tasks." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Look at the lung tissue around the air sacs." }] },
      {
        type: "closeup", label: "In the lungs", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "fade", target: "diaphragm", to: 0.2 },
          { t: 0, do: "fade", target: "rightMiddleLobe", to: 0.1 },
          { t: 0, do: "fade", target: "pulmonaryArteries", to: 0.1 },
          { t: 0, do: "fade", target: "pulmonaryVeins", to: 0.1 },
          { t: 0.3, do: "label", target: "rightLowerLobe", at: "rightBase", text: "Lung base" },
          { t: 1.5, do: "fibrose", target: "leftLowerLobe", amount: 0.5, dur: 2 },
          { t: 1.5, do: "fibrose", target: "rightLowerLobe", amount: 0.5, dur: 2 },
          { t: 3.3, do: "label", target: "rightLowerLobe", at: "rightBase", text: "Scarred, stiff lung" },
          { t: 6, do: "label", target: "leftLowerLobe", at: "leftBase", text: "Each breath takes more work" }
        ],
        captions: [
          { t: 0, text: "In pulmonary fibrosis, scarring often starts at the lung bases." },
          { t: 3.5, text: "Scar tissue makes the lung stiff and smaller." },
          { t: 6, text: "Each breath takes more work and less oxygen gets through." }
        ]
      },
      {
        type: "micro", label: "Air sacs", duration: 8, tissue: "alveolus",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "oedema" }, { t: 4, stage: "fibrosis" }],
        captions: [
          { t: 0, text: "Oxygen normally crosses a very thin wall into the blood." },
          { t: 2, text: "Injury and inflammation can thicken the wall with fluid and cells." },
          { t: 4, text: "Scarring slows oxygen; exercise training improves fitness but does not remove it." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C8" }
};
