export default {
  id: "heart-failure",
  name: "Heart failure",
  shortName: "Heart failure",
  aka: ["HF", "congestive heart failure", "CHF", "cardiac failure", "HFrEF", "HFpEF", "weak heart", "acute decompensated heart failure"],
  region: "heart",
  tissues: ["heart", "muscle", "lung"],
  onset: "acute-or-gradual",
  mechanismType: ["vascular", "degenerative", "metabolic", "genetic"],
  populations: ["older adults", "people after a heart attack", "people with high blood pressure, diabetes, valve disease, cardiomyopathy or atrial fibrillation"],
  sports: [],
  urgency: "urgent",
  summary: "The heart cannot pump or fill well enough for the body's needs, causing breathlessness, fatigue and fluid. Exercise rehabilitation reduces hospital admissions and improves quality of life.",
  keyFacts: [
    { label: "Scale", value: "More than 64 million people worldwide" },
    { label: "Key tests", value: "Natriuretic peptides and echocardiogram (ejection fraction)" },
    { label: "Types", value: "Reduced (LVEF ≤40%), mildly reduced (41–49%) and preserved (≥50%) ejection fraction" },
    { label: "Exercise", value: "Likely fewer all-cause hospital admissions and better quality of life; no clear short-term effect on death" },
    { label: "Watch for", value: "Rapid weight gain, new orthopnoea, chest pain or fainting" }
  ],
  overview: "Heart failure is a clinical syndrome: symptoms or signs caused by a structural or functional heart abnormality, supported by raised natriuretic peptides or objective evidence of congestion [r1]. It is classified by left ventricular ejection fraction (LVEF) as reduced (HFrEF), mildly reduced (HFmrEF) or preserved (HFpEF), and by stage from at risk (A) to advanced (D) [r1].\n\nPhysiotherapists work with it on acute wards during decompensation, in cardiac and heart failure rehabilitation, and at home. Exercise is part of standard care for stable people [r2,r3,r4]; the skills are screening for fluid overload, dosing intensity and rebuilding strength in frail older people.",

  epidemiology: {
    text: "Heart failure affects more than 64 million people worldwide [r5]. Incidence appears to have stabilised or fallen in industrialised countries while prevalence is rising, because of population ageing and better survival from heart disease and heart failure itself [r5].",
    riskFactors: {
      intrinsic: [
        "Older age",
        "Coronary heart disease and previous infarction [r5]",
        "High blood pressure (modifiable), diabetes and obesity (modifiable)",
        "Cardiomyopathies, valve disease, congenital heart disease and atrial fibrillation"
      ],
      extrinsic: [
        "Smoking and heavy alcohol use (modifiable)",
        "Some cancer treatments and other cardiotoxic agents",
        "Infections such as myocarditis",
        "Missed medicines, excess salt or fluid, or anti-inflammatory drugs triggering decompensation"
      ]
    }
  },

  mechanism: {
    summary: "A heart muscle injured or overloaded by infarction, high pressure, valve disease or cardiomyopathy either contracts weakly or relaxes and fills poorly. Hormone and nerve systems that try to support blood pressure retain salt and water and drive further remodelling. Fluid then backs up into the lungs and body, and skeletal muscle suffers.",
    sequence: [
      "An insult or long-term load damages or stiffens the heart muscle.",
      "Output or filling falls, especially when effort demands more.",
      "Sympathetic and hormonal systems raise heart rate, constrict vessels and retain salt and water.",
      "The ventricle remodels: it dilates, or thickens and stiffens.",
      "Pressure backs up into the lungs (breathlessness) and veins (oedema).",
      "Muscle blood flow and quality decline, so fatigue sets in early.",
      "A trigger such as infection, arrhythmia or missed medicine can tip into acute decompensation."
    ],
    variants: [
      { name: "HFrEF", description: "LVEF 40% or less: weak contraction, often with a dilated ventricle [r1]." },
      { name: "HFmrEF and HF with improved EF", description: "LVEF 41–49%, or a previously reduced value that has risen [r1]." },
      { name: "HFpEF", description: "LVEF 50% or more [r1] with stiff filling; common with older age, hypertension, obesity and diabetes." },
      { name: "Right-sided failure", description: "Often from lung disease or pulmonary hypertension, or following left-sided failure; oedema and liver congestion dominate." }
    ]
  },

  anatomy: {
    text: "The right side of the heart collects blood from the body and sends it through the lungs; the left side receives it and pumps it to the body. Each ventricle must fill in diastole and eject in systole, and valves keep flow one way.",
    structures: [
      { name: "Left ventricle", role: "Main pump to the body; its ejection fraction defines the type" },
      { name: "Right ventricle", role: "Pumps to the lungs; sensitive to high lung pressures" },
      { name: "Atria", role: "Receive blood and top up ventricular filling" },
      { name: "Valves", role: "Keep blood moving forward" },
      { name: "Kidneys", role: "Regulate salt and water, and are affected by low flow and congestion" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Heart muscle cells are lost, enlarge or change their energy use, and collagen accumulates, so the chamber contracts weakly or relaxes poorly. Persistent sympathetic and renin–angiotensin–aldosterone activation increases load and remodelling, which is why medicines that block these systems are central to treatment [r12].\n\nExercise intolerance comes from the heart and from the periphery: impaired blood flow, smaller and less oxidative skeletal muscle, weak respiratory muscles and, in some people, anaemia or lung congestion.",
    structures: [
      { name: "Myocardium", effect: "Loss or stiffening of muscle and fibrosis" },
      { name: "Lungs", effect: "Raised venous pressure, fluid and reduced compliance" },
      { name: "Liver, gut and kidneys", effect: "Congestion and reduced perfusion" },
      { name: "Legs", effect: "Dependent oedema and higher skin breakdown risk" }
    ],
    muscles: [
      { name: "Leg muscles", effect: "Wasting, fewer oxidative fibres and early fatigue" },
      { name: "Respiratory muscles", effect: "Weakness adds to breathlessness; inspiratory training may add to exercise capacity [r6]" },
      { name: "Whole body", effect: "Frailty is very common in older people admitted with decompensation [r7]" }
    ],
    cellular: [
      { phase: "Initial injury", timing: "At onset", description: "Myocyte loss or pressure and volume overload." },
      { phase: "Neurohormonal activation", timing: "Days onward", description: "Sympathetic and hormonal signals support pressure but retain fluid." },
      { phase: "Remodelling", timing: "Weeks to years", description: "Hypertrophy or dilatation, fibrosis and altered calcium handling." },
      { phase: "Partial reverse remodelling", timing: "Months", description: "Medicines and devices can improve ejection fraction in many; exercise improves peripheral function." }
    ],
    systems: [
      { system: "Nervous and hormonal", effect: "Raised sympathetic drive and fluid retention." },
      { system: "Respiratory", effect: "Breathlessness, orthopnoea, sleep-disordered breathing." },
      { system: "Renal", effect: "Function can fall with congestion or with diuretics." },
      { system: "Psychological and cognitive", effect: "Depression, anxiety and memory problems affect self-care." }
    ]
  },

  grading: {
    system: "New York Heart Association (NYHA) functional class (clinical convention); disease stages A–D are separate [r1]",
    grades: [
      { grade: "Class I", description: "No limitation of ordinary activity", prognosis: "Better" },
      { grade: "Class II", description: "Slight limitation; comfortable at rest", prognosis: "Most rehabilitation candidates" },
      { grade: "Class III", description: "Marked limitation; comfortable only at rest", prognosis: "Low-level, interval-based training" },
      { grade: "Class IV", description: "Symptoms at rest", prognosis: "Medical stabilisation first; gentle mobility" }
    ]
  },

  timeframes: {
    summary: "A long-term condition with episodes of decompensation. The phases below describe recovery after an admission and rehabilitation; days are typical, not from a trial.",
    healing: [
      { phase: "Acute decompensation", startDay: 0, endDay: 7, description: "Diuresis, medicine adjustment, early mobility" },
      { phase: "Early post-discharge", startDay: 7, endDay: 30, description: "High-risk period: close monitoring and gentle activity" },
      { phase: "Structured rehabilitation", startDay: 14, endDay: 90, description: "Progressive strength, balance, mobility and endurance" },
      { phase: "Maintenance", startDay: 90, endDay: 365, description: "Lifelong activity and self-monitoring" }
    ],
    milestones: [
      { label: "Sitting out and walking on ward", day: 2, note: "When stable enough (clinical convention)" },
      { label: "Starts rehabilitation", day: 14 },
      { label: "Outcome review", day: 90 }
    ],
    returnToSport: "Goals are function, independence, work and chosen activities. Competitive or vigorous sport needs specialist risk assessment; follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: [
      "Breathlessness on exertion, lying flat (orthopnoea) or waking at night",
      "Fatigue and reduced exercise tolerance",
      "Ankle, leg or abdominal swelling and weight gain",
      "Cough or wheeze, poor appetite, dizziness, confusion in older people"
    ],
    signs: [
      "Raised jugular venous pressure",
      "Lung crackles or reduced bases (effusion)",
      "Pitting oedema",
      "Fast or irregular pulse, low blood pressure in advanced disease",
      "Third heart sound (heard by trained examiners)"
    ]
  },

  assessment: {
    subjective: [
      "Breathlessness, pillows used, night waking and change since last visit",
      "Daily weight trend and the person's fluid and weight action plan",
      "Type, ejection fraction, cause, admissions, devices (pacemaker or defibrillator) and rhythm",
      "Medicines: diuretic timing, beta-blocker, other blood pressure lowering drugs, anticoagulant",
      "Falls, frailty, cognition, mood, home set-up and goals"
    ],
    observation: ["Breathing rate, posture and ability to speak in sentences", "Oedema, colour, cool hands and feet", "Skin over swollen legs and sacrum"],
    palpation: ["Pulse rate and regularity", "Pitting oedema depth and level", "Calf tenderness"],
    rangeOfMotion: ["Ankle and knee range where oedema is marked", "Posture and thoracic mobility"],
    strength: ["Sit-to-stand test", "Grip strength", "Major lower limb groups with submaximal loading"],
    neuro: ["Cognition screen if self-care is uncertain"],
    functional: ["Short Physical Performance Battery for frail older inpatients [r7]", "Six-minute walk test with saturation and exertion", "Gait speed and balance"],
    specialTests: [
      { name: "Short Physical Performance Battery (SPPB)", purpose: "Balance, gait speed and chair rise in older adults", procedure: "Standing balance positions, short timed walk and five chair stands, scored 0–12.", positive: "Lower scores mean worse physical function [r7].", refs: ["r7"] },
      { name: "Six-minute walk test", purpose: "Functional capacity and progress", procedure: "Walk a marked course for 6 minutes with monitoring.", positive: "No cut-off used here; track change and symptoms.", refs: [] },
      { name: "Orthopnoea and oedema check", purpose: "Screen for fluid overload before exercise", procedure: "Ask about pillows and night breathlessness, compare weight, press over the shin and listen to the lung bases if trained.", positive: "New orthopnoea, weight gain, more oedema or crackles: hold exercise and contact the team.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Minnesota Living with Heart Failure Questionnaire", use: "Disease-specific quality of life [r2]" },
      { name: "Kansas City Cardiomyopathy Questionnaire", use: "Symptoms, function and quality of life" },
      { name: "Six-minute walk distance", use: "Capacity" },
      { name: "SPPB", use: "Physical function in older adults [r7]" }
    ],
    imaging: [
      { modality: "Natriuretic peptide blood test", indication: "Suspected heart failure", findings: "Raised levels support the diagnosis [r1]" },
      { modality: "Echocardiogram", indication: "All new diagnoses and major change", findings: "Ejection fraction, chamber size, valves, filling" },
      { modality: "ECG", indication: "All patients", findings: "Atrial fibrillation, conduction delay, previous infarction" },
      { modality: "Chest radiograph and bloods", indication: "Acute breathlessness and monitoring medicines", findings: "Congestion, effusion; kidney function and potassium" }
    ]
  },

  differentials: [
    { name: "COPD", id: "copd", distinguishing: "Smoking history, wheeze, spirometry; often coexists." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, pleuritic pain, one-leg swelling." },
    { name: "Acute coronary syndrome", id: "acute-coronary-syndrome", distinguishing: "Chest pain with ECG and troponin change; can trigger failure." },
    { name: "Atrial fibrillation", id: "atrial-fibrillation", distinguishing: "Irregular pulse; both cause and consequence." },
    { name: "Deconditioning, obesity or anaemia", distinguishing: "Breathlessness without congestion or raised peptides." },
    { name: "Kidney or liver disease", distinguishing: "Fluid overload with abnormal blood tests and a normal heart study." }
  ],
  redFlags: [
    "Breathless at rest, pink frothy sputum, blue lips or confusion: call an ambulance or activate the rapid response team; sit the person up.",
    "Chest pain, fainting or a defibrillator shock: emergency response.",
    "Rapid weight gain (for example about 2 kg over a few days, a common convention), new orthopnoea or more oedema: same-day contact with the heart failure team.",
    "One hot, painful, swollen calf: assess for deep vein thrombosis before mobilising further."
  ],

  management: {
    principles: "Relieve congestion, give medicines that improve survival, treat causes and rhythm, and add exercise, education and self-management across a multidisciplinary team [r3,r4,r8].",
    medical: [
      { name: "Guideline-directed medicines for HFrEF", description: "Drugs acting on the renin–angiotensin system (such as an angiotensin receptor–neprilysin inhibitor), beta-blockers, mineralocorticoid antagonists and SGLT2 inhibitors [r12]. Expect lower blood pressure and possible dizziness; beta-blockers lower heart rate.", evidence: "strong", recommendation: "recommended", refs: ["r12", "r3"] },
      { name: "Diuretics for congestion", description: "Standard care to relieve fluid. Plan sessions around timing, and watch for cramps, dizziness, falls and rhythm change from low potassium.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Devices (CRT, ICD) and advanced therapy", description: "For selected people: cardiac resynchronisation [r13] and implantable defibrillators [r14], and in advanced disease ventricular assist devices or transplant. Follow device and arm movement precautions.", evidence: "strong", recommendation: "consider", refs: ["r13", "r14", "r3"] }
    ],
    physio: [
      { name: "Exercise-based cardiac rehabilitation", description: "Likely reduces all-cause hospital admissions (risk ratio 0.69) and improves quality of life; no clear short-term difference in death [r2]. Effects appeared consistent across centre and home models [r2].", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r3", "r4"] },
      { name: "Supervised aerobic training then home training", description: "In a large trial in HFrEF, the unadjusted reduction in death or hospitalisation was not significant, and adherence fell over time [r9]. Support adherence actively.", evidence: "moderate", recommendation: "recommended", refs: ["r9"] },
      { name: "Early tailored rehabilitation for older inpatients", description: "Strength, balance, mobility and endurance started in or soon after hospital improved physical function at 3 months; rehospitalisation and death did not differ significantly [r7].", evidence: "moderate", recommendation: "recommended", refs: ["r7"] },
      { name: "High-intensity interval training", description: "In a multicentre trial in HFrEF it was not superior to moderate continuous training for heart remodelling or peak oxygen uptake [r10]. Either can be used; do not promise more from intervals.", evidence: "conflicting", recommendation: "consider", refs: ["r10"] },
      { name: "Inspiratory muscle training", description: "Combined with aerobic and resistance training it ranked best for peak oxygen uptake in an indirect network comparison [r6]. Consider with inspiratory weakness.", evidence: "limited", recommendation: "consider", refs: ["r6"] },
      { name: "Prolonged rest for stable heart failure", description: "Speeds muscle loss; not recommended once stable.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Weigh each morning after the toilet and before breakfast; a common trigger to ring the team is a gain of about 2 kg over 2 days (follow your own plan)",
      "Take medicines as prescribed and check before using anti-inflammatory drugs",
      "Regular activity helps; pace it and recover between bouts",
      "Follow your own salt and fluid advice from your team",
      "Know when to ring the team and when to call an ambulance"
    ]
  },

  rehab: {
    overview: "Start only when euvolaemic or stable enough, then progress duration, frequency and intensity. Use exertion ratings (beta-blockers and atrial fibrillation limit heart rate). Interval formats help very limited people. Doses are common clinical conventions.",
    stages: [
      {
        name: "Acute ward phase",
        timeframe: "Admission",
        goals: ["Maintain mobility and prevent deconditioning", "Ease breathing", "Plan discharge and referral"],
        precautions: ["Not if unstable, needing escalating support or with untreated arrhythmia", "Check oxygen order and blood pressure"],
        exercises: [
          { name: "Upright positioning and breathing control", dosage: "Sit well supported; relaxed breathing as needed", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Ankle pumps", dosage: "10 each waking hour", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit to stand", dosage: "1–3 × 3–8 with help as needed, 2–3 times daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Short walks with rests", dosage: "2–5 minutes, several times daily, rating 9–11 on the 6–20 scale" }
        ],
        progressionCriteria: ["Stable observations and weight trend down or steady", "Walks without new symptoms", "Safe for discharge setting"]
      },
      {
        name: "Early transition home",
        timeframe: "Weeks 1–4 after discharge (typical)",
        goals: ["Daily activity", "Strength and balance for function", "Self-monitoring"],
        precautions: ["Hold exercise with fluid overload signs", "Falls risk with diuretics"],
        exercises: [
          { name: "Walking", dosage: "5–15 minutes, 1–2 times daily, rating 11–12" },
          { name: "Chair rises", dosage: "2 × 5–10, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Calf raises with support", dosage: "2 × 10, daily", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Tandem stance near a bench", dosage: "3 × 20–30 seconds, daily", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["No decompensation signs for 1–2 weeks", "Tolerates 15 minutes of walking in total"]
      },
      {
        name: "Supervised or supported rehabilitation",
        timeframe: "Weeks 2–12 and beyond",
        goals: ["Raise endurance and strength", "Improve quality of life", "Build adherence"],
        precautions: ["Check weight, symptoms, blood pressure and rhythm each session", "Device settings and upper limb limits after implant"],
        exercises: [
          { name: "Cycle or treadmill", dosage: "Build to 20–40 minutes, 3–5 days weekly, rating 11–14; intervals if needed", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Treadmill walking", dosage: "10–30 minutes, progress time before speed", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Resistance training", dosage: "1–3 × 10–15, 2–3 days weekly, light to moderate, no breath-holding", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Threshold inspiratory training", dosage: "About 30% of maximal inspiratory pressure, 20–30 minutes daily split if needed", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Longer or harder work at the same exertion", "Stable weight and symptoms", "Independent with home plan"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Keep function and independence", "Early recognition of worsening"],
        precautions: ["Reduce load during illness or after medicine changes"],
        exercises: [
          { name: "Home walking or cycling", dosage: "Most days, total 150 minutes weekly if tolerated", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Step-ups", dosage: "2 × 8–10, 2 days weekly", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Balance practice", dosage: "3 days weekly", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Uses action plan correctly", "Keeps activity over time"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Specialist risk assessment before vigorous or competitive activity [r11]", "Euvolaemic and stable on treatment", "No exercise-induced arrhythmia or blood pressure fall"],
    tests: ["Cardiopulmonary exercise test where indicated", "Six-minute walk test"]
  },

  prognosis: "Heart failure remains a serious, life-limiting condition for many, with high morbidity and mortality [r5], but treatment has lengthened survival [r5] and some people's ejection fraction improves [r1]. Where the disease is advanced, goals move to comfort, energy conservation and independence.",
  prevention: [
    "Treat high blood pressure, diabetes and coronary disease [r4]",
    "Do not smoke; limit alcohol",
    "Stay active and manage weight"
  ],
  clinicalPearls: [
    "Ask how many pillows they used last night",
    "Weight trend tells you more than one reading",
    "Older people with HFpEF often need strength and balance before endurance",
    "With a defibrillator, know the shock threshold heart rate and train well below it (10–20 beats per minute under is a common convention)"
  ],
  related: ["acute-coronary-syndrome", "atrial-fibrillation", "valvular-heart-disease", "pacemaker-icd", "copd"],

  safety: {
    beforeTreatment: [
      "Weight trend, breathlessness, orthopnoea and oedema since last session; hold exercise and contact the heart failure team with a gain of about 2 kg over 2 days, new orthopnoea or night breathlessness, or more oedema (common convention; follow the person's plan)",
      "Do not train with decompensated heart failure, unstable angina, new or uncontrolled arrhythmia, symptomatic low blood pressure, resting heart rate over 120 per minute, symptomatic severe aortic stenosis, suspected myocarditis or acute febrile illness (clinical convention; follow local policy)",
      "Heart rate, rhythm, blood pressure and oxygen saturation at rest; current oxygen order",
      "Recent kidney function and potassium, medicine changes and diuretic timing",
      "Device type and settings, lines and drains, infusions such as intravenous diuretic or inotrope"
    ],
    stopCriteria: [
      "Chest pain, faintness, new arrhythmia or device shock: stop and call for emergency help (clinical convention; follow local policy)",
      "Saturation below the ordered target, rapidly rising breathlessness or frothy sputum: sit up, stop, call the nurse or rapid response team",
      "Fall in blood pressure with exercise, pallor, sweating or confusion (clinical convention; follow local policy)"
    ],
    precautions: [
      "No training during acute decompensation beyond gentle mobility agreed with the team",
      "Longer warm-up and cool-down; avoid breath-holding and lying flat if orthopnoeic",
      "Falls care with diuretics and anticoagulants; keep a defibrillator available",
      "With a ventricular assist device the pulse and standard blood pressure may not be measurable: exercise only under the device team's protocol"
    ]
  },

  references: [
    { id: "r1", citation: "Bozkurt B, Coats AJS, Tsutsui H, et al. Universal definition and classification of heart failure. Eur J Heart Fail. 2021;23(3):352-380.", pmid: "33605000", doi: "10.1002/ejhf.2115", type: "consensus-statement", year: 2021 },
    { id: "r2", citation: "Molloy C, Long L, Mordi IR, et al. Exercise-based cardiac rehabilitation for adults with heart failure. Cochrane Database Syst Rev. 2024;3(3):CD003331.", pmid: "38451843", doi: "10.1002/14651858.CD003331.pub6", type: "systematic-review", year: 2024 },
    { id: "r3", citation: "Heidenreich PA, Bozkurt B, Aguilar D, et al. 2022 AHA/ACC/HFSA Guideline for the Management of Heart Failure. Circulation. 2022;145(18):e895-e1032.", pmid: "35363499", doi: "10.1161/CIR.0000000000001063", type: "clinical-practice-guideline", year: 2022 },
    { id: "r4", citation: "Atherton JJ, Sindone A, De Pasquale CG, et al. National Heart Foundation of Australia and Cardiac Society of Australia and New Zealand: Guidelines for the Prevention, Detection, and Management of Heart Failure in Australia 2018. Heart Lung Circ. 2018;27(10):1123-1208.", pmid: "30077227", doi: "10.1016/j.hlc.2018.06.1042", type: "clinical-practice-guideline", year: 2018 },
    { id: "r5", citation: "Savarese G, Becher PM, Lund LH, et al. Global burden of heart failure: a comprehensive and updated review of epidemiology. Cardiovasc Res. 2022;118(17):3272-3287.", pmid: "35150240", doi: "10.1093/cvr/cvac013", type: "narrative-review", year: 2022 },
    { id: "r6", citation: "Wang T, Zhang L, Cai M, et al. Effects of different exercise modalities on inhibiting left ventricular pathological remodeling in patients with heart failure with reduced ejection fraction: A systematic review and network meta-analysis. Life Sci. 2023;319:121511.", pmid: "36822317", doi: "10.1016/j.lfs.2023.121511", type: "meta-analysis", year: 2023 },
    { id: "r7", citation: "Kitzman DW, Whellan DJ, Duncan P, et al. Physical Rehabilitation for Older Patients Hospitalized for Heart Failure. N Engl J Med. 2021;385(3):203-216.", pmid: "33999544", doi: "10.1056/NEJMoa2026141", type: "rct", year: 2021 },
    { id: "r8", citation: "Woodruffe S, Neubeck L, Clark RA, et al. Australian Cardiovascular Health and Rehabilitation Association (ACRA) core components of cardiovascular disease secondary prevention and cardiac rehabilitation 2014. Heart Lung Circ. 2015;24(5):430-41.", pmid: "25637253", doi: "10.1016/j.hlc.2014.12.008", type: "consensus-statement", year: 2015 },
    { id: "r9", citation: "O'Connor CM, Whellan DJ, Lee KL, et al. Efficacy and safety of exercise training in patients with chronic heart failure: HF-ACTION randomized controlled trial. JAMA. 2009;301(14):1439-50.", pmid: "19351941", doi: "10.1001/jama.2009.454", type: "rct", year: 2009 },
    { id: "r10", citation: "Ellingsen Ø, Halle M, Conraads V, et al. High-Intensity Interval Training in Patients With Heart Failure With Reduced Ejection Fraction. Circulation. 2017;135(9):839-849.", pmid: "28082387", doi: "10.1161/CIRCULATIONAHA.116.022924", type: "rct", year: 2017 },
    { id: "r11", citation: "Pelliccia A, Sharma S, Gati S, et al. 2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease. Eur Heart J. 2021;42(1):17-96.", pmid: "32860412", doi: "10.1093/eurheartj/ehaa605", type: "clinical-practice-guideline", year: 2021 },
    { id: "r12", citation: "Vaduganathan M, Claggett BL, Jhund PS, et al. Estimating lifetime benefits of comprehensive disease-modifying pharmacological therapies in patients with heart failure with reduced ejection fraction: a comparative analysis of three randomised controlled trials. Lancet. 2020;396(10244):121-128.", pmid: "32446323", doi: "10.1016/S0140-6736(20)30748-0", type: "other", year: 2020 },
    { id: "r13", citation: "Cleland JG, Daubert JC, Erdmann E, et al. The effect of cardiac resynchronization on morbidity and mortality in heart failure. N Engl J Med. 2005;352(15):1539-49.", pmid: "15753115", doi: "10.1056/NEJMoa050496", type: "rct", year: 2005 },
    { id: "r14", citation: "Bardy GH, Lee KL, Mark DB, et al. Amiodarone or an implantable cardioverter-defibrillator for congestive heart failure. N Engl J Med. 2005;352(3):225-37.", pmid: "15659722", doi: "10.1056/NEJMoa043399", type: "rct", year: 2005 }
  ],

  animation: {
    title: "How heart failure makes people breathless",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -50 } },
          { t: 1.4, pose: "walk-push-off", root: { x: -20 } },
          { t: 2.8, pose: "tripod-stand", root: { x: 0 } },
          { t: 4.4, pose: "tripod-stand", root: { x: 0 } }
        ],
        highlights: [{ t: [2.6, 6], at: "chest" }],
        captions: [
          { t: 0, text: "A short walk across the house now leaves this person worn out." },
          { t: 2.8, text: "They stop, lean forward and fight for breath." },
          { t: 4.4, text: "Swollen ankles, weight gain and needing extra pillows are common clues." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Zooming into the four chambers of the heart." }] },
      {
        type: "closeup", label: "Inside the heart", duration: 10, scene: "heart-chambers",
        actions: [
          { t: 0, do: "hide", target: "pacingLead" },
          { t: 0.2, do: "beat", target: "leftVentricleWall" },
          { t: 0.3, do: "unhighlight", target: "leftVentricleWall", at: 0.95 },
          { t: 0.3, do: "unhighlight", target: "leftAtrium", at: 0.05 },
          { t: 0.3, do: "unhighlight", target: "rightVentricleWall", at: 0.9 },
          { t: 0.5, do: "label", target: "leftVentricleWall", text: "Left ventricle" },
          { t: 2.0, do: "dilate", target: "leftVentricleWall", amount: 0.8, dur: 2 },
          { t: 2.1, do: "unhighlight", target: "leftVentricleWall", at: 0.95 },
          { t: 2.2, do: "label", target: "leftVentricleWall", text: "Stretched, weak left ventricle" },
          { t: 4.2, do: "camera", at: "mitralValveCentre", zoom: 1.7, dur: 1 },
          { t: 4.4, do: "label", target: "leftAtrium", text: "Pressure backs up" },
          { t: 5.4, do: "dilate", target: "pulmonaryVeins", amount: 0.8, dur: 1.5 },
          { t: 5.6, do: "label", target: "pulmonaryVeins", at: "leftAtrialAppendage", text: "Congested lung veins" },
          { t: 7.2, do: "camera", zoom: 1, dur: 1 },
          { t: 7.4, do: "highlight", target: "rightVentricleWall" },
          { t: 7.6, do: "label", target: "rightVentricleWall", text: "Right ventricle" }
        ],
        captions: [
          { t: 0, text: "The left ventricle fills, then pumps blood out to the body." },
          { t: 2.0, text: "In one form of heart failure it stretches and contracts weakly." },
          { t: 4.6, text: "Blood and pressure back up into the atrium and lung veins." },
          { t: 5.6, text: "Fluid in the lungs causes breathlessness, worse lying flat." },
          { t: 7.4, text: "The right side can then struggle, and fluid gathers in the body." }
        ]
      },
      {
        type: "micro", label: "Heart muscle", duration: 10, tissue: "myocardium",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.0, stage: "scar" }, { t: 4.0, stage: "hypertrophy" },
          { t: 6.0, stage: "failing" }, { t: 8.2, stage: "training-adaptation" }
        ],
        captions: [
          { t: 0, text: "Healthy muscle cells contract together and relax fully." },
          { t: 2.0, text: "Injury such as a heart attack can replace cells with scar." },
          { t: 4.0, text: "Remaining cells enlarge to carry the extra load." },
          { t: 6.0, text: "Over time the muscle weakens or stiffens and fibrosis spreads." },
          { t: 8.2, text: "Medicines support the heart; exercise mainly improves how the body uses oxygen." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C1" }
};
