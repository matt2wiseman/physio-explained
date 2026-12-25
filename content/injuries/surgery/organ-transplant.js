export default {
  id: "organ-transplant",
  name: "Heart, lung and liver transplant",
  shortName: "Organ transplant",
  aka: ["heart transplant", "lung transplant", "liver transplant", "solid organ transplant", "cardiac allograft", "transplant rehabilitation"],
  region: "surgery",
  tissues: ["heart", "lung", "multiple", "immune", "muscle"],
  onset: "acute",
  mechanismType: ["surgical", "immobility", "autoimmune", "infective"],
  populations: ["adults with end-stage heart failure", "people with end-stage lung disease", "people with liver failure or liver cancer", "children at specialist centres"],
  sports: [],
  urgency: "urgent",
  summary: "Replacement of a failing heart, lung or liver. Physiotherapy rebuilds function before and after surgery while watching for rejection, infection, wound problems and drug effects.",
  keyFacts: [
    { label: "Exercise (heart)", value: "Improves peak oxygen uptake; high-intensity intervals often add more" },
    { label: "Denervated heart", value: "Heart rate rises slowly and less; use effort ratings, not age-predicted targets" },
    { label: "Exercise (lung and liver)", value: "Likely helpful, but trial evidence is limited or very uncertain" },
    { label: "Immunosuppression", value: "Lifelong; raises infection risk and steroids waste muscle and bone" },
    { label: "Red flags", value: "Fever, new breathlessness, falling oxygen or lung function, new arrhythmia, fainting, jaundice, wound discharge" }
  ],
  overview: "Transplantation replaces a failing organ with a donor organ. Heart and most lung transplants are done through the chest (median sternotomy or thoracotomy/clamshell); liver transplant uses a large upper abdominal incision. People often arrive weak and deconditioned, and some bridge to transplant on ventilators, extracorporeal support or heart assist devices.\n\nPhysiotherapy spans prehabilitation, intensive care, the ward and long-term exercise. International guidelines guide heart transplant care [r1]; local transplant-centre protocols should lead every decision.",

  epidemiology: {
    text: "Heart transplant one-year survival is reported as over 85% worldwide, and acute rejection, hypertension, diabetes, kidney disease and allograft vasculopathy are common later problems [r2]. Lung recipients have poorer long-term outcomes: in a registry analysis of primary transplants from 1994–2011, almost 90% had died or developed bronchiolitis obliterans syndrome within 10 years [r3].",
    riskFactors: {
      intrinsic: [
        "Frailty, sarcopenia and malnutrition before surgery [r4]",
        "Older age, diabetes and kidney disease",
        "Long pre-operative illness, ventilation or mechanical circulatory support",
        "Prior chest or abdominal surgery"
      ],
      extrinsic: [
        "Immunosuppression (infection, diabetes, bone loss)",
        "Prolonged intensive care and bed rest",
        "Infectious exposures: crowds, soil, contaminated food or water",
        "Smoking or alcohol relapse (modifiable)"
      ]
    }
  },

  mechanism: {
    summary: "End-stage organ disease leads to listing; the diseased organ is removed and a donor organ joined to the recipient's vessels and airway or bile duct. Rehabilitation then works against weakness, the wound and drug effects.",
    sequence: [
      "Organ failure limits activity and causes muscle wasting.",
      "Assessment and listing; prehabilitation while waiting.",
      "A donor organ is implanted through a chest or abdominal incision.",
      "Intensive care: ventilation, lines, drains and early mobilisation.",
      "Immunosuppression starts and continues for life.",
      "Surveillance for rejection and infection, with progressive exercise."
    ],
    variants: [
      { name: "Heart", description: "Sternotomy; the new heart is initially disconnected from autonomic nerves." },
      { name: "Lung (single or double)", description: "Thoracotomy or clamshell; the lung loses its cough reflex beyond the airway join and its lymph drainage." },
      { name: "Liver", description: "Large abdominal incision; bile duct and vessel complications and ascites may occur." },
      { name: "Bridge support", description: "ECMO or ventricular assist devices before transplant change mobility rules." }
    ]
  },

  anatomy: {
    text: "A heart graft lacks its usual nerve supply, so rate depends first on circulating hormones. A transplanted lung is cut off from sensation below the airway join, which blunts cough, and ciliary clearance is impaired. The liver sits under the right diaphragm, so a liver wound affects breathing and trunk movement.",
    structures: [
      { name: "Sternum or ribs", role: "Incision route; must heal" },
      { name: "Heart and autonomic nerves", role: "Nerve supply cut at surgery; partial reinnervation possible" },
      { name: "Airway anastomosis", role: "Join in the bronchus; vulnerable early" },
      { name: "Phrenic and recurrent laryngeal nerves", role: "Can be injured, affecting breathing and voice" },
      { name: "Abdominal wall", role: "Divided in liver transplant; hernia risk" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Surgery adds wound pain, fluid shifts and inflammation to long-standing weakness. The recipient's immune system can attack the graft (acute rejection, or chronic injury such as cardiac allograft vasculopathy and lung allograft dysfunction), which may cause few symptoms until function falls.\n\nAfter heart transplant the denervated heart has a slow, blunted heart rate response; partial reinnervation occurs in about 40% of recipients months to years later, and peak oxygen uptake averages about 60% of expected [r2]. Angina may be absent with coronary disease because of denervation (clinical convention).",
    structures: [
      { name: "Graft", effect: "Early dysfunction, rejection or infection" },
      { name: "Wound and sternum", effect: "Pain, instability or infection" },
      { name: "Lungs", effect: "Atelectasis, secretions, effusion and diaphragm weakness" },
      { name: "Bone", effect: "Accelerated loss, especially in the first months" }
    ],
    muscles: [
      { name: "Quadriceps and proximal muscles", effect: "Wasting and weakness from illness, bed rest and prednisone [r2]" },
      { name: "Respiratory muscles", effect: "Weakness after ventilation or nerve injury" },
      { name: "Trunk and abdominal wall", effect: "Weakness around the incision" }
    ],
    cellular: [
      { phase: "Early critical care", timing: "Days 0–14", description: "Inflammation, catabolism and rapid muscle loss; wound healing begins." },
      { phase: "Healing and drug adjustment", timing: "Weeks 2–12", description: "Higher immunosuppression doses; bone and incision healing." },
      { phase: "Adaptation", timing: "Months 3 onwards", description: "Muscle oxidative capacity and, for some heart recipients, heart rate response improve with training." }
    ],
    systems: [
      { system: "Immune", effect: "Infection risk and atypical signs; fever may be muted." },
      { system: "Endocrine and metabolic", effect: "Steroid and calcineurin inhibitor effects: diabetes, weight gain, hyperkalaemia and osteoporosis." },
      { system: "Renal and vascular", effect: "Hypertension and kidney injury from medicines." },
      { system: "Nervous", effect: "Tremor, neuropathy, delirium or seizures from drugs or illness." },
      { system: "Psychological", effect: "Anxiety about rejection, guilt and grief about the donor, adherence challenges." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Recovery varies greatly with organ, complications and pre-operative strength. These phases are typical guides.",
    healing: [
      { phase: "Intensive care and ward", startDay: 0, endDay: 21, description: "Lines, drains, breathing and first mobility" },
      { phase: "Early outpatient rehabilitation", startDay: 21, endDay: 90, description: "Walking, strength, incision protection, frequent biopsies or tests" },
      { phase: "Consolidation", startDay: 90, endDay: 365, description: "Fitness and strength building; return to roles" }
    ],
    milestones: [
      { label: "Sitting out and first walk", day: 2, note: "When stable; often earlier than expected (clinical convention)" },
      { label: "Sternum largely healed", day: 84, note: "About 3 months by convention" },
      { label: "Exercise testing and higher intensity", day: 90, note: "With transplant team clearance (clinical convention)" }
    ],
    returnToSport: "Many people return to work, travel and sport when the team clears them; contact sport needs individual advice. Follow local driving rules."
  },

  clinicalPresentation: {
    symptoms: ["Fatigue and weakness", "Breathlessness and incision pain", "Poor sleep, tremor and appetite changes", "Anxiety about exertion"],
    signs: ["Low walking capacity and strength", "Resting tachycardia with slow response after heart transplant", "Reduced chest expansion and weak cough", "Oedema or ascites", "Wound dressings, drains or lines"]
  },

  assessment: {
    subjective: [
      "Organ, date, incision, complications and team restrictions",
      "Rejection or infection history, latest biopsy or lung function",
      "Medicines: steroids, calcineurin inhibitors, beta-blockers, anticoagulants",
      "Pre-operative function and prehabilitation",
      "Goals, mood, home and support"
    ],
    observation: ["Work of breathing, cough and sputum", "Wound and drains", "Skin colour, jaundice and oedema", "Tremor, confusion"],
    palpation: ["Sternal stability by team protocol: clicking or movement", "Calves", "Chest expansion"],
    rangeOfMotion: ["Shoulders and thorax within incision limits", "Ankle and hip range after long bed stay"],
    strength: ["Sit-to-stand", "Hand-held dynamometry of quadriceps and grip", "MRC sum score in ICU"],
    neuro: ["Power and sensation for critical illness weakness or drug neuropathy", "Delirium screen"],
    functional: ["6-minute walk test", "Transfers, gait and stairs", "Cardiopulmonary exercise test under medical supervision"],
    specialTests: [
      { name: "6-minute walk test", purpose: "Submaximal capacity and desaturation", procedure: "Walk a measured course for 6 minutes with SpO2, heart rate and effort recorded.", positive: "Low distance or new desaturation; compare with previous results (clinical convention).", refs: [] },
      { name: "Cardiopulmonary exercise test", purpose: "Peak oxygen uptake and safe training intensity", procedure: "Supervised graded test with ECG and gas analysis.", positive: "Reduced peak VO2; heart recipients average about 60% of expected [r2].", refs: ["r2"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "6-minute walk distance", use: "Functional capacity [r5]" },
      { name: "30-second sit-to-stand", use: "Muscle function [r6]" },
      { name: "SF-36", use: "Health-related quality of life [r7]" },
      { name: "Liver Frailty Index", use: "Frailty in liver candidates" }
    ],
    imaging: [
      { modality: "Chest radiograph", indication: "New breathlessness, fever or falling oxygen", findings: "Infection, effusion, collapse or pneumothorax" },
      { modality: "Echocardiogram, biopsy or donor-derived markers", indication: "Heart rejection surveillance by the team", findings: "Graft dysfunction or rejection" },
      { modality: "Spirometry", indication: "Lung graft monitoring, often at home", findings: "A sustained fall in FEV1 may signal rejection or infection" },
      { modality: "Liver blood tests and Doppler ultrasound", indication: "Liver graft monitoring", findings: "Rejection, bile duct or vessel problems" }
    ]
  },

  differentials: [
    { name: "Pneumonia", id: "pneumonia", distinguishing: "Fever, sputum and new chest signs; may be muted by immunosuppression." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, pain or collapse." },
    { name: "Pleural effusion", id: "pleural-effusion-empyema", distinguishing: "Dull base and reduced breath sounds." },
    { name: "Atrial fibrillation", id: "atrial-fibrillation", distinguishing: "Irregular pulse; in heart recipients may signal rejection." },
    { name: "ICU-acquired weakness", id: "icu-acquired-weakness", distinguishing: "Symmetrical weakness after critical illness." },
    { name: "Sepsis", id: "sepsis", distinguishing: "Unwell, hypotensive or confused, possibly without high fever." }
  ],
  redFlags: [
    "Fever, chills, or feeling suddenly unwell: treat as an emergency and contact the transplant team at once, day or night; call an ambulance if very unwell, confused, breathless or faint. Immunosuppression can hide severity, so a low fever still counts",
    "New breathlessness, falling SpO2 or home spirometry, new cough: possible rejection or infection; urgent review",
    "Fainting, new arrhythmia, marked drop in exercise capacity or new oedema after heart transplant: possible rejection or vasculopathy; urgent cardiac review",
    "Jaundice, dark urine, abdominal pain or confusion after liver transplant: urgent review",
    "Sternal click or instability, wound discharge or redness: surgical review",
    "New severe headache, visual disturbance, seizure or new confusion: possible drug neurotoxicity, infection or stroke; emergency assessment",
    "New back pain (especially after minor strain) or hip or groin pain on weight-bearing: possible fracture or bone death from steroids; stop loading and arrange prompt review",
    "Muscle pain with weakness or dark urine (statins with some immunosuppressants), or sudden tendon pain (steroids, fluoroquinolone antibiotics): stop and contact the team the same day",
    "Vomiting, diarrhoea or missed immunosuppressant doses: contact the transplant team the same day, as drug levels and rejection risk are affected",
    "Calf or arm swelling, warmth or pain: possible venous clot; same-day medical review",
    "Chest pain, collapse, stroke signs: call an ambulance or rapid response team (a denervated heart may not cause angina)"
  ],

  management: {
    principles: "Work to the transplant centre's protocol. Start before surgery where possible, mobilise early once stable, progress by symptoms and tests, and keep monitoring for rejection, infection and drug effects. Exercise is part of lifelong care.",
    medical: [
      { name: "Immunosuppression", description: "Usually a calcineurin inhibitor, an antiproliferative and corticosteroids. Exercise does not require changes to it [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2", "r1"] },
      { name: "Rejection and infection surveillance", description: "Biopsy, blood tests, imaging and spirometry, with prompt treatment.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Bone protection, glucose and blood pressure care", description: "Calcium, vitamin D and antiresorptive medicines as indicated; manage diabetes and hypertension.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Sternal precautions", description: "Protocols vary. In a cardiac surgery (not transplant) before-and-after study, pain-guided movement did not increase sternal wound complications and improved discharge home [r8].", evidence: "limited", recommendation: "consider", refs: ["r8"] }
    ],
    physio: [
      { name: "Prehabilitation while waiting", description: "Small pilot studies in liver candidates suggest exercise is feasible and safe with better fitness and walking distance [r4].", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Early mobilisation, breathing exercise and airway clearance", description: "Positioning, mobility, deep breathing and supported cough; lung recipients may need regular clearance because cough is blunted (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Exercise rehabilitation after heart transplant", description: "Cochrane review of 10 trials (300 people): peak oxygen uptake rose by 2.49 mL/kg/min versus no exercise, moderate quality, without short-term quality of life change [r7].", evidence: "moderate", recommendation: "recommended", refs: ["r7"] },
      { name: "High-intensity interval training in selected heart recipients", description: "In new recipients, intervals raised peak oxygen uptake more than moderate continuous training (25% versus 15%) with no serious exercise-related events [r9]; a network meta-analysis agrees [r10]. Needs individual assessment and supervision.", evidence: "moderate", recommendation: "consider", refs: ["r9", "r10"] },
      { name: "Exercise after lung transplant", description: "Studies suggest better or maintained capacity [r11], but a Cochrane review judged the evidence very uncertain [r5]. Offer it, explaining the uncertainty.", evidence: "very-limited", recommendation: "recommended", refs: ["r11", "r5"] },
      { name: "Exercise after liver transplant", description: "Eight trials (334 people): trends toward better fitness and strength, better physical quality of life and no exercise-related adverse events; low study quality [r6].", evidence: "limited", recommendation: "recommended", refs: ["r6"] },
      { name: "Age-predicted heart rate targets after heart transplant", description: "Unreliable with a denervated heart; use perceived exertion or test-based prescription [r2].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r2"] }
    ],
    education: [
      "Warm up and cool down longer if you have a new heart; its rate responds slowly.",
      "Check temperature, weight and (lung) home spirometry as your team asks.",
      "Wash hands, avoid sick contacts, and ask before pools, gardening or travel.",
      "Ask the team before any vaccine: live vaccines are generally avoided after transplant (clinical convention).",
      "Skin cancer risk is higher: cover up and use sunscreen when exercising outdoors, and have regular skin checks.",
      "Tremor is a common effect of tacrolimus; report it if it is new or worse.",
      "Regular exercise helps counter steroid muscle and bone loss.",
      "Never stop or change immunosuppression yourself."
    ]
  },

  rehab: {
    overview: "Progression depends on stability, graft function and wound healing. Intensity is set by Borg RPE (6–20), breathlessness and SpO2; doses are clinical conventions unless cited.",
    stages: [
      {
        name: "ICU and ward",
        timeframe: "Days 0–14+",
        goals: ["Clear airways", "Sit, stand and walk safely", "Prevent weakness"],
        precautions: ["Check graft function, rejection and infection status", "Protect lines, drains, pacing wires and ECMO cannulae", "Sternal or abdominal incision limits"],
        exercises: [
          { name: "Deep breathing and supported cough", dosage: "5–10 breaths, hourly awake", cues: "Hug a pillow to the wound", figure: { pose: "ex-splint-cough", view: "lateral", props: ["pillow"] } },
          { name: "In-bed cycling or ankle pumps", dosage: "5–20 min or 20 pumps, daily", figure: { pose: "ex-bed-cycle", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "3–5 repetitions, 2–3 times daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Assisted walking", dosage: "Short bouts several times daily, RPE 9–11", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Stable observations on minimal support", "Walks ward distances with little help", "Drains and lines allow transfer to rehabilitation"]
      },
      {
        name: "Early outpatient",
        timeframe: "Weeks 2–12",
        goals: ["Walking 30 minutes", "Lower limb strength", "Self-monitoring"],
        precautions: ["Incision limits on lifting and pushing", "Mask and hygiene rules in gyms; avoid crowded times"],
        exercises: [
          { name: "Treadmill walking or cycling", dosage: "20–30 min, RPE 11–13, 3–5 days a week; longer warm-up after heart transplant", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Squat to chair", dosage: "2–3 × 10, 2–3 days a week", figure: { pose: "ex-squat", view: "lateral", props: ["chair"] } },
          { name: "Step-ups", dosage: "2 × 8–10 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Thoracic and shoulder mobility", dosage: "10 reps daily within pain and incision limits", figure: { pose: "ex-shoulder-flexion", view: "lateral" } }
        ],
        progressionCriteria: ["Wound healed", "No rejection or active infection", "Tolerates 30 minutes of exercise"]
      },
      {
        name: "Long-term fitness",
        timeframe: "3 months onwards",
        goals: ["150 minutes a week moderate activity plus strength twice weekly", "Work and leisure roles"],
        precautions: ["Pause during rejection treatment or acute infection", "Consider bone density when choosing impact work"],
        exercises: [
          { name: "Interval training (selected heart recipients)", dosage: "4 × 4 min hard with 3 min active recovery, after team clearance and testing", cues: "Build gradually", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Resistance circuit", dosage: "2–3 × 8–12, 2 days a week", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Split squat", dosage: "3 × 8 each leg", figure: { pose: "ex-split-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Independent, sustained programme", "Fitness and strength improving on retest", "Knows when to stop and call"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Transplant team clearance", "Healed incision and stable graft function", "Safe response on exercise testing where indicated"],
    tests: ["Cardiopulmonary exercise test", "6-minute walk", "Strength testing"]
  },
  prognosis: "Function and quality of life usually improve greatly, but lifelong risks remain: rejection, infection, cancer, kidney disease and, after heart transplant, allograft vasculopathy [r2]. Lung graft dysfunction limits long-term survival [r3]. Exercise capacity often stays below normal.",
  prevention: [
    "Keep active before and after surgery",
    "Infection precautions, vaccination advice and food safety",
    "Strength and weight-bearing exercise with bone protection",
    "Adherence to medicines and surveillance"
  ],
  clinicalPearls: [
    "After heart transplant, a resting heart rate that is high and slow to change is expected; ask what is normal for this person.",
    "A lung recipient may not cough when they should: listen to the chest.",
    "A falling walk distance or home FEV1 can be the first sign of rejection.",
    "Weak quadriceps after steroids respond to loading.",
    "Ask what the latest biopsy or blood result showed before pushing intensity."
  ],
  related: ["heart-failure", "cardiac-surgery", "interstitial-lung-disease", "cystic-fibrosis", "cirrhosis-chronic-liver-disease", "icu-acquired-weakness"],

  safety: {
    beforeTreatment: [
      "Team notes: graft function, rejection treatment, infection isolation, incision limits",
      "Temperature, blood pressure, heart rate and rhythm, SpO2, weight, glucose",
      "Bloods: haemoglobin, platelets, white count, potassium, liver or kidney results, anticoagulation",
      "Lines, drains, pacing wires, support devices and dialysis timing"
    ],
    stopCriteria: [
      "Chest pain, syncope, new arrhythmia or blood pressure fall: stop and call emergency or rapid response (clinical convention; follow local policy)",
      "SpO2 below the prescribed target or marked new breathlessness: stop and escalate (clinical convention; follow local policy)",
      "Lung recipient with a sustained fall in home FEV1 (many centres use about 10% or more): hold training and contact the team that day (clinical convention; use the centre's threshold)",
      "Temperature rise, rigors or feeling suddenly unwell: stop and tell the transplant team (clinical convention; follow local policy)",
      "Sternal instability, wound bleeding or discharge, or a new abdominal bulge: stop and seek surgical review (clinical convention; follow local policy)",
      "Acute rejection under investigation: defer vigorous exercise until the team clears it (clinical convention)"
    ],
    precautions: [
      "Protective isolation and equipment cleaning; staff with infections should not treat",
      "Do not use age-predicted heart rate targets after heart transplant [r2]",
      "Surgeon-specific sternal, thoracotomy or abdominal restrictions",
      "After lung transplant: no head-down positioning (reflux and aspiration) and no deep suction without the team's approval (clinical convention)",
      "After liver transplant: keep to the surgeon's lifting and abdominal loading limits to protect against incisional hernia (clinical convention)",
      "Steroid skin fragility, diabetes and osteoporosis: careful handling and falls prevention"
    ]
  },

  references: [
    { id: "r1", citation: "Velleca A, Shullo MA, Dhital K, et al. The International Society for Heart and Lung Transplantation (ISHLT) guidelines for the care of heart transplant recipients. J Heart Lung Transplant. 2023;42(5):e1-e141.", pmid: "37080658", doi: "10.1016/j.healun.2022.10.015", type: "clinical-practice-guideline", year: 2023 },
    { id: "r2", citation: "Squires RW, Bonikowske AR. Cardiac rehabilitation for heart transplant patients: considerations for exercise training. Prog Cardiovasc Dis. 2022;70:40-48.", pmid: "34942234", doi: "10.1016/j.pcad.2021.12.003", type: "narrative-review", year: 2022 },
    { id: "r3", citation: "Kulkarni HS, Cherikh WS, Chambers DC, et al. Bronchiolitis obliterans syndrome-free survival after lung transplantation: an International Society for Heart and Lung Transplantation Thoracic Transplant Registry analysis. J Heart Lung Transplant. 2019;38(1):5-16.", pmid: "30391193", doi: "10.1016/j.healun.2018.09.016", type: "cohort", year: 2019 },
    { id: "r4", citation: "Benmassaoud A, Martel M, Carli F, et al. Prehabilitation in patients awaiting liver transplantation. Transplant Rev (Orlando). 2024;38(2):100835.", pmid: "38367398", doi: "10.1016/j.trre.2024.100835", type: "systematic-review", year: 2024 },
    { id: "r5", citation: "Gutierrez-Arias R, Martinez-Zapata MJ, Gaete-Mahn MC, et al. Exercise training for adult lung transplant recipients. Cochrane Database Syst Rev. 2021;7(7):CD012307.", pmid: "34282853", doi: "10.1002/14651858.CD012307.pub2", type: "systematic-review", year: 2021 },
    { id: "r6", citation: "De Smet S, O'Donoghue K, Lormans M, et al. Does exercise training improve physical fitness and health in adult liver transplant recipients? A systematic review and meta-analysis. Transplantation. 2023;107(1):e11-e26.", pmid: "36192838", doi: "10.1097/TP.0000000000004313", type: "meta-analysis", year: 2023 },
    { id: "r7", citation: "Anderson L, Nguyen TT, Dall CH, et al. Exercise-based cardiac rehabilitation in heart transplant recipients. Cochrane Database Syst Rev. 2017;4(4):CD012264.", pmid: "28375548", doi: "10.1002/14651858.CD012264.pub2", type: "systematic-review", year: 2017 },
    { id: "r8", citation: "Gach R, Triano S, Ogola GO, et al. \"Keep Your Move in the Tube\" safely increases discharge home following cardiac surgery. PM R. 2021;13(12):1321-1330.", pmid: "33527697", doi: "10.1002/pmrj.12562", type: "cohort", year: 2021 },
    { id: "r9", citation: "Nytrøen K, Rolid K, Andreassen AK, et al. Effect of high-intensity interval training in de novo heart transplant recipients in Scandinavia. Circulation. 2019;139(19):2198-2211.", pmid: "30773030", doi: "10.1161/CIRCULATIONAHA.118.036747", type: "rct", year: 2019 },
    { id: "r10", citation: "Beust de Lima J, Ferrari F, Dos Santos Soares D, et al. Comparative effectiveness of exercise training modalities in heart transplant recipients: a systematic review and network meta-analysis of randomized controlled trials. Eur J Prev Cardiol. 2026;33(2):251-264.", pmid: "41002251", doi: "10.1093/eurjpc/zwaf617", type: "meta-analysis", year: 2026 },
    { id: "r11", citation: "Hume E, Ward L, Wilkinson M, et al. Exercise training for lung transplant candidates and recipients: a systematic review. Eur Respir Rev. 2020;29(158):200053.", pmid: "33115788", doi: "10.1183/16000617.0053-2020", type: "systematic-review", year: 2020 }
  ],

  animation: {
    title: "Recovery after a heart transplant",
    phases: [
      {
        type: "moi", label: "Early recovery", duration: 7, view: "lateral", environment: "icu",
        actors: [{ id: "patient", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "bed-semi" },
          { t: 2.4, pose: "bed-semi" },
          { t: 4.2, pose: "bed-edge" },
          { t: 6, pose: "stand" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "monitor", type: "monitor" }],
        highlights: [{ t: [0.5, 7], at: "chest" }],
        captions: [
          { t: 0, text: "After transplant surgery, lines, drains and monitors surround the first days." },
          { t: 2.4, text: "Once stable, sitting up and standing begin, with the incision protected." },
          { t: 5.2, text: "Every session starts with a check of the observations and the team's notes." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Zooming into the chest and the new heart." }] },
      {
        type: "closeup", label: "The new heart", duration: 10, scene: "heart-anterior",
        actions: [
          { t: 0, do: "highlight", target: "sternum" },
          { t: 0.4, do: "label", target: "sternum", at: "sternumMid", text: "Sternum: healing" },
          { t: 2.4, do: "unhighlight", target: "sternum" },
          { t: 2.6, do: "fade", target: "sternum", to: 0.15, dur: 0.8 },
          { t: 2.8, do: "label", target: "sternum", at: "rightVentricleApex", text: "Donor heart" },
          { t: 3, do: "beat", target: "leftVentricle" },
          { t: 5, do: "label", target: "rightAtrium", at: "sinoatrialNode", text: "Nerves cut: slow rate response" },
          { t: 7.4, do: "inflame", target: "leftVentricle", amount: 0.6 },
          { t: 7.4, do: "inflame", target: "rightVentricle", amount: 0.6 },
          { t: 7.4, do: "label", target: "sternum", at: "anteriorWall", text: "Rejection can be silent" }
        ],
        captions: [
          { t: 0, text: "The breastbone is divided to reach the heart and needs protection while it heals." },
          { t: 3, text: "The donor heart takes over the pumping work." },
          { t: 5, text: "Without nerve supply, its rate rises and settles slowly, so warm up longer." },
          { t: 7.4, text: "Rejection may cause few symptoms, so follow the team's surveillance." }
        ]
      },
      {
        type: "micro", label: "Muscle rebuild", duration: 9, tissue: "muscle-wasting",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "catabolism" }, { t: 3.8, stage: "atrophy" }, { t: 5.8, stage: "resistance-training" }, { t: 7.4, stage: "regrowth" }
        ],
        captions: [
          { t: 0, text: "Healthy muscle fibres are full and well supplied." },
          { t: 1.8, text: "Organ failure, surgery and steroids speed protein breakdown." },
          { t: 3.8, text: "Fibres shrink, and simple tasks become hard." },
          { t: 5.8, text: "Progressive strength training gives muscle a signal to rebuild." },
          { t: 7.4, text: "Fibres regain size over weeks to months." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H4" }
};
