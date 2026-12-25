export default {
  id: "valvular-heart-disease",
  name: "Valvular heart disease",
  shortName: "Valve disease",
  aka: ["VHD", "heart valve disease", "aortic stenosis", "mitral regurgitation", "leaky valve", "narrowed valve", "rheumatic heart disease", "TAVI", "valve replacement"],
  region: "heart",
  tissues: ["heart", "muscle", "lung"],
  onset: "acute-or-gradual",
  mechanismType: ["degenerative", "autoimmune", "infective", "genetic"],
  populations: ["older adults", "Aboriginal and Torres Strait Islander people and others exposed to rheumatic fever", "people born with a bicuspid aortic valve", "people with a previous valve repair or replacement"],
  sports: [],
  urgency: "urgent",
  summary: "A heart valve narrows or leaks, overloading the heart over years. Physiotherapists screen for warning symptoms, keep people active within safe limits and rehabilitate them after valve procedures.",
  keyFacts: [
    { label: "How common", value: "Moderate or severe disease in about 2.5% of US adults (age-adjusted), rising to 13.3% at 75 and over" },
    { label: "Worldwide", value: "Rheumatic heart disease is the most common form (about 41 million people)" },
    { label: "Key test", value: "Echocardiogram" },
    { label: "Warning symptoms", value: "Exertional breathlessness, chest pain or fainting" },
    { label: "Exercise evidence", value: "Capacity may improve around valve procedures; certainty is low to very low" }
  ],
  overview: "Heart valves keep blood moving one way. **Stenosis** is a narrowed valve the heart must push against; **regurgitation** is a leak that sends blood backwards, so the heart handles extra volume. Disease of the aortic and mitral valves matters most to physiotherapists. Causes differ around the world: degenerative and functional disease dominate in high-income countries, and rheumatic heart disease in low- and middle-income countries [r1]. In Australia, rheumatic fever and rheumatic heart disease cause significant illness and early death among Aboriginal and Torres Strait Islander peoples [r2].\n\nMany people have no symptoms for years. Decisions about repair or replacement, by open surgery or catheter, follow valve guidelines and a heart team [r3]. The physiotherapist meets valve disease as a new finding, a limit on exercise, or before and after a procedure.",

  epidemiology: {
    text: "In pooled US population studies using echocardiography, moderate or severe valve disease rose from 0.7% at 18–44 years to 13.3% at 75 years and over, with a national age- and sex-corrected prevalence of 2.5% [r4]. Worldwide, rheumatic heart disease affects about 41 million people, calcific aortic stenosis 9 million and degenerative mitral valve disease 24 million [r1].",
    riskFactors: {
      intrinsic: [
        "Older age [r4]",
        "Bicuspid aortic valve or other congenital abnormality",
        "Connective tissue disorders and mitral valve prolapse",
        "Heart muscle disease or dilatation that stops the leaflets meeting"
      ],
      extrinsic: [
        "Streptococcal infection leading to rheumatic fever, linked with household crowding (modifiable) [r2]",
        "Infective endocarditis, including from injecting drug use",
        "Chest radiotherapy",
        "High blood pressure, smoking and kidney disease (associated with calcific disease)"
      ]
    }
  },

  mechanism: {
    summary: "A valve is damaged by calcium, rheumatic inflammation, infection, degeneration or a change in heart shape. Stenosis creates pressure overload and regurgitation creates volume overload. The heart compensates for a long time, then symptoms and pump failure can follow.",
    sequence: [
      "The valve thickens, calcifies, fuses or stops closing fully.",
      "The chamber behind it works against higher pressure or larger volume.",
      "The muscle thickens or the chamber enlarges to cope.",
      "Exercise exposes the limit first: breathlessness, fatigue, chest pain or light-headedness.",
      "Pressure backs up into the atrium and lungs; atrial fibrillation may start.",
      "Without timely intervention, heart failure, fainting or sudden death can occur in severe disease."
    ],
    variants: [
      { name: "Aortic stenosis", description: "Narrowed outlet from the left ventricle, usually calcific in older people; exertional symptoms are important." },
      { name: "Aortic regurgitation", description: "Blood leaks back into the left ventricle, which enlarges over years." },
      { name: "Mitral regurgitation", description: "Leak into the left atrium; from the leaflets themselves or from a changed ventricle." },
      { name: "Mitral stenosis", description: "Mostly rheumatic; raised atrial and lung pressure, atrial fibrillation and clot risk." },
      { name: "Tricuspid and pulmonary disease", description: "Right-sided; often secondary to left heart or lung disease, or congenital." }
    ]
  },

  anatomy: {
    text: "Four valves open and close with each beat. The mitral and tricuspid valves sit between atria and ventricles and are held by cords and papillary muscles; the aortic and pulmonary valves guard the outlets of the ventricles.",
    structures: [
      { name: "Aortic valve", role: "Lets blood leave the left ventricle for the body" },
      { name: "Mitral valve", role: "Lets blood fill the left ventricle and stops it returning to the atrium" },
      { name: "Left ventricle", role: "Generates systemic pressure and adapts to overload" },
      { name: "Left atrium", role: "Takes up back-pressure; enlargement favours atrial fibrillation" },
      { name: "Lungs", role: "Become congested when left-sided pressure rises" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In calcific aortic disease the leaflets stiffen as calcium and fibrous tissue accumulate. Rheumatic disease follows an immune reaction after streptococcal infection that scars and fuses the leaflets [r2]. Degenerative mitral disease stretches leaflets or ruptures cords; infection can destroy a leaflet quickly.\n\nThe ventricle facing stenosis thickens, while one handling regurgitation dilates. Both can hide severe disease until reserve is used up, and some damage may not reverse after the valve is treated.",
    structures: [
      { name: "Valve leaflets and cords", effect: "Calcification, fusion, prolapse, perforation or rupture" },
      { name: "Left ventricle", effect: "Hypertrophy (pressure load) or dilatation (volume load), then dysfunction" },
      { name: "Left atrium", effect: "Enlargement, atrial fibrillation and clot formation" },
      { name: "Lungs and right heart", effect: "Raised lung pressure and right-sided failure" }
    ],
    muscles: [
      { name: "Leg muscles", effect: "Deconditioning from years of reduced activity" },
      { name: "Respiratory muscles", effect: "May weaken with heart failure, adding to breathlessness" },
      { name: "Whole body", effect: "Frailty is common in older people having aortic valve procedures [r5]" }
    ],
    cellular: [
      { phase: "Valve injury", timing: "Years (or days in endocarditis)", description: "Inflammation, calcium and fibrous deposition, or infection damage the leaflets." },
      { phase: "Compensation", timing: "Months to years", description: "Myocytes enlarge and chambers remodel to maintain output." },
      { phase: "Decompensation", timing: "Variable", description: "Fibrosis and impaired filling or contraction; symptoms appear." },
      { phase: "Recovery after intervention", timing: "Weeks to months", description: "Loading falls and the ventricle can remodel back, to a variable degree." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Limited rise in output with effort; low blood pressure or fainting in severe stenosis." },
      { system: "Respiratory", effect: "Exertional breathlessness, orthopnoea and pulmonary hypertension." },
      { system: "Nervous and vascular", effect: "Embolic stroke from atrial fibrillation, prostheses or vegetations." },
      { system: "Immune", effect: "Damaged and prosthetic valves are vulnerable to infective endocarditis [r6]." },
      { system: "Psychological", effect: "Anxiety about exertion and about waiting for surgery." }
    ]
  },

  grading: {
    system: "Echocardiographic severity (mild, moderate, severe) as defined in valve guidelines [r3]; symptoms are often described with NYHA class",
    grades: [
      { grade: "Mild", description: "Small effect on flow", prognosis: "Periodic review; usually no activity limits" },
      { grade: "Moderate", description: "Measurable overload", prognosis: "Regular imaging; exercise advice individualised" },
      { grade: "Severe", description: "Major stenosis or leak", prognosis: "Symptoms or ventricular change prompt discussion of intervention" }
    ]
  },

  timeframes: {
    summary: "Disease usually progresses over years, with follow-up intervals set by severity. The phases below describe the course around a procedure; days are typical clinical ranges.",
    healing: [
      { phase: "Surveillance or work-up", startDay: 0, endDay: 90, description: "Imaging, symptom review, prehabilitation" },
      { phase: "Procedure and inpatient", startDay: 90, endDay: 97, description: "Catheter procedures often mean a shorter stay than open surgery" },
      { phase: "Early recovery", startDay: 97, endDay: 132, description: "Access site or sternal healing, walking" },
      { phase: "Rehabilitation and maintenance", startDay: 104, endDay: 365, description: "Progressive training and lifelong follow-up" }
    ],
    milestones: [
      { label: "Walking after catheter procedure", day: 91, note: "Often the next day (clinical convention)" },
      { label: "Starts rehabilitation", day: 104 },
      { label: "Outcome review", day: 180 }
    ],
    returnToSport: "Depends on the valve, severity, ventricle, rhythm, anticoagulation and symptoms; sports cardiology guidance supports individual assessment [r7]. Follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: [
      "Breathlessness on exertion or lying flat",
      "Chest pain or tightness with effort",
      "Light-headedness or fainting, especially during or just after exertion",
      "Fatigue and doing less than a year ago",
      "Palpitations; fever and malaise if the valve is infected"
    ],
    signs: [
      "A heart murmur",
      "Irregular pulse",
      "Lung crackles, raised neck veins or ankle oedema",
      "Low or narrow pulse pressure in severe stenosis; wide pulse pressure in aortic regurgitation",
      "Scars or a mechanical valve click after replacement"
    ]
  },

  assessment: {
    subjective: [
      "Which valve, lesion, severity and date of last echocardiogram",
      "Change in exercise tolerance; ask what the person has stopped doing",
      "Chest pain, fainting, orthopnoea, palpitations",
      "Previous procedures, prosthesis type, anticoagulant, INR and bleeding",
      "History of rheumatic fever and regular penicillin prophylaxis; recent fever or dental work",
      "Home set-up, falls, cognition and goals"
    ],
    observation: ["Breathing rate and posture", "Colour, sweating and oedema", "Wounds, femoral or radial access sites and bruising"],
    palpation: ["Pulse rate, rhythm and volume", "Pitting oedema", "Groin access site for swelling or a pulsatile lump"],
    rangeOfMotion: ["Hip and knee range after groin access, within comfort", "Shoulder and thoracic range after sternotomy"],
    strength: ["Five-times sit-to-stand or chair rise", "Grip strength", "Lower limb strength with submaximal loading"],
    neuro: ["New face, arm, leg, speech or visual change (embolism)", "Cognition screen in older people before and after a procedure"],
    functional: ["Six-minute walk test when cleared", "Gait speed", "Short Physical Performance Battery"],
    specialTests: [
      { name: "Essential Frailty Toolset", purpose: "Frailty before aortic valve replacement", procedure: "Four items: chair rise (leg weakness), cognition, haemoglobin and albumin.", positive: "Higher frailty scores predicted death and worsening disability at 1 year in 1020 older adults [r5].", refs: ["r5"] },
      { name: "Six-minute walk test", purpose: "Functional capacity and change over time", procedure: "Monitored walk on a marked course, only when the team agrees the lesion allows it.", positive: "No cut-off used here; stop for symptoms and track distance.", refs: [] },
      { name: "Supervised exercise test (medical)", purpose: "Unmask symptoms in apparently symptom-free severe disease", procedure: "Physician-supervised graded test with ECG and blood pressure. Contraindicated in symptomatic severe aortic stenosis [r12]; guidelines differ on its use when there are no symptoms [r8].", positive: "Symptoms, blood pressure fall or arrhythmia.", refs: ["r8", "r12"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Six-minute walk distance", use: "Capacity before and after intervention [r9]" },
      { name: "Kansas City Cardiomyopathy Questionnaire", use: "Symptoms and quality of life" },
      { name: "SF-12", use: "Health-related quality of life [r10]" },
      { name: "Barthel Index", use: "Independence in daily activities [r10]" }
    ],
    imaging: [
      { modality: "Echocardiogram", indication: "Murmur with symptoms, follow-up and after procedures", findings: "Valve lesion, severity, ventricular size and function, lung pressure" },
      { modality: "ECG", indication: "All patients", findings: "Atrial fibrillation, hypertrophy, heart block after aortic procedures" },
      { modality: "CT, catheter or transoesophageal echo", indication: "Procedure planning or suspected endocarditis", findings: "Anatomy, coronary disease, vegetations" },
      { modality: "Blood tests and cultures", indication: "Fever with valve disease; before procedures", findings: "Infection, anaemia, kidney function, INR" }
    ]
  },

  differentials: [
    { name: "Heart failure from another cause", id: "heart-failure", distinguishing: "Echocardiogram shows muscle disease without a primary valve lesion." },
    { name: "Coronary artery disease", id: "stable-coronary-artery-disease", distinguishing: "Effort angina; often coexists with aortic stenosis." },
    { name: "Atrial fibrillation", id: "atrial-fibrillation", distinguishing: "Irregular pulse; may be the first sign of mitral disease." },
    { name: "Hypertrophic cardiomyopathy", id: "hypertrophic-cardiomyopathy", distinguishing: "Outflow obstruction below the valve from thick septum." },
    { name: "COPD or anaemia", id: "copd", distinguishing: "Breathlessness with spirometry or blood findings and a normal valve study." }
  ],
  redFlags: [
    "Fainting (including during or just after exertion, even if fully recovered) in someone with significant valve disease, chest pain at rest or breathlessness at rest: stop and call an ambulance or rapid response team.",
    "Other new exertional symptoms (breathlessness, chest tightness, light-headedness) in known severe disease: same-day medical contact before any further exercise.",
    "After valve surgery, new breathlessness, faintness, fast pulse or falling blood pressure, even weeks later and especially on anticoagulants: possible tamponade, emergency [r13].",
    "Fever, rigors or unexplained malaise with a prosthetic or diseased valve: urgent review for endocarditis [r6].",
    "Sudden neurological deficit: activate the stroke pathway.",
    "Expanding groin swelling, bleeding or a cold leg after a catheter procedure: urgent review."
  ],

  management: {
    principles: "Match activity to the lesion and symptoms, time intervention with the heart team, prevent infection and rheumatic recurrence, and rebuild function before and after procedures. Medicines treat consequences but do not repair a severely diseased valve.",
    medical: [
      { name: "Surveillance, heart team decisions and timely intervention", description: "Repair or replacement by surgery or catheter according to severity, symptoms, ventricle and the person's preferences [r3].", evidence: "strong", recommendation: "recommended", refs: ["r3"] },
      { name: "Early intervention in symptom-free severe aortic stenosis", description: "Pooled randomised data show fewer major cardiac events, mainly fewer unplanned admissions; guidelines differ [r8].", evidence: "moderate", recommendation: "consider", refs: ["r8"] },
      { name: "Secondary penicillin prophylaxis for rheumatic heart disease", description: "Regular injections prevent recurrent rheumatic fever; duration is set by the Australian guideline [r2]. Ask whether doses are up to date.", evidence: "strong", recommendation: "recommended", refs: ["r2"] },
      { name: "Endocarditis prevention and dental care", description: "Good oral and skin hygiene for all; antibiotic cover before certain procedures for high-risk groups [r6].", evidence: "moderate", recommendation: "recommended", refs: ["r6"] },
      { name: "Anticoagulation and symptom medicines", description: "For mechanical valves, atrial fibrillation and some mitral stenosis; diuretics relieve congestion. Plan for bleeding, dizziness and toileting.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Screening and individualised activity advice", description: "Keep people with mild or moderate disease active; restrict vigorous effort in symptomatic severe disease until assessed [r7].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r7"] },
      { name: "Exercise rehabilitation around valve intervention", description: "Across 29 trials, walking distance improved by about 41 m and stay was shorter, but certainty was very low for most outcomes [r9].", evidence: "very-limited", recommendation: "consider", refs: ["r9"] },
      { name: "Rehabilitation after TAVI", description: "Exercise-based programs were associated with better six-minute walk distance, independence and quality of life (11 studies, 685 people) [r10].", evidence: "limited", recommendation: "recommended", refs: ["r10"] },
      { name: "Claiming a survival benefit after valve surgery", description: "Randomised evidence is too sparse to show effects on death, admission or quality of life [r11]. Do not promise it.", evidence: "very-limited", recommendation: "not-recommended", refs: ["r11"] },
      { name: "Prehabilitation and frailty-focused strength work", description: "Sit-to-stand, walking and balance while waiting, if the cardiology team clears it. Frailty predicts poor outcomes [r5], but that does not prove training changes them.", evidence: "expert-opinion", recommendation: "consider", refs: ["r5"] },
      { name: "Maximal lifting or hard intervals in symptomatic severe stenosis", description: "Risk of low blood pressure and arrhythmia; avoid until treated or cleared.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Report new breathlessness, chest pain or fainting promptly, even if it settles",
      "Keep teeth and gums healthy and tell your dentist about your valve",
      "Keep every penicillin injection if you have rheumatic heart disease",
      "Stay active at the level your heart team has agreed",
      "After a procedure you can usually rebuild fitness gradually"
    ]
  },

  rehab: {
    overview: "Clearance and symptoms come first. Use exertion ratings, not heart rate alone, and progress duration before intensity. Doses are common clinical conventions. Sternotomy adds chest precautions (see the cardiac surgery page); catheter access adds short-term limits on the groin or wrist.",
    stages: [
      {
        name: "Before intervention or during surveillance",
        timeframe: "While waiting or being monitored",
        goals: ["Keep function and independence", "Teach warning symptoms"],
        precautions: ["Cardiology agreement for severe lesions", "Symptomatic severe aortic stenosis: no exercise training or exercise testing until treated or cleared; only the daily activity cardiology advises (clinical convention)", "Stop for chest pain, faintness or unusual breathlessness", "No breath-holding"],
        exercises: [
          { name: "Gentle walking", dosage: "5–20 minutes, most days, rating 9–12 on the 6–20 scale" },
          { name: "Sit to stand", dosage: "1–2 × 5–10, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Seated knee extension", dosage: "1–2 × 10, 2–3 days weekly, light", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Supported balance practice", dosage: "3 × 20–30 seconds, daily", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["No new symptoms", "Knows when to stop and who to call"]
      },
      {
        name: "Inpatient after procedure",
        timeframe: "Days 0–7",
        goals: ["Safe early mobility", "Lung care", "Discharge readiness"],
        precautions: ["Rhythm and heart block watch, especially after aortic procedures", "Access site or sternal instructions", "Anticoagulation"],
        exercises: [
          { name: "Deep breathing and huff", dosage: "Hourly while awake if volumes are low", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Ankle pumps", dosage: "10 each waking hour", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit to stand", dosage: "1–3 × 3–8, with help as needed", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Progressive walking", dosage: "3–4 short walks daily, building distance", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Stable rhythm and blood pressure", "Access site or wound secure", "Walks at discharge level"]
      },
      {
        name: "Outpatient rehabilitation",
        timeframe: "Weeks 2–12",
        goals: ["Raise endurance and strength", "Return to daily roles"],
        precautions: ["Check symptoms, rhythm, blood pressure and wound each session", "Sternal or access-site limits"],
        exercises: [
          { name: "Cycle or treadmill", dosage: "20–40 minutes, 3–5 days weekly, rating 11–14", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Step-ups", dosage: "2 × 8–10, 2 days weekly", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Resistance circuit", dosage: "1–3 × 10–15, 2–3 days weekly, moderate, breathing out on effort", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Calf raises", dosage: "2 × 10–15", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["More work at the same exertion", "Stable observations", "Independent home plan"]
      },
      {
        name: "Long-term activity",
        timeframe: "Ongoing",
        goals: ["Stay active and detect change early"],
        precautions: ["Keep echocardiogram follow-up", "Falls and collision care if anticoagulated"],
        exercises: [
          { name: "Home walking or cycling", dosage: "Towards 150 minutes weekly if cleared", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Whole-body strength", dosage: "2 days weekly", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Single-leg balance", dosage: "3 × 30 seconds, most days", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Recognises warning signs", "Maintains weekly activity"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Specialist assessment of the valve, ventricle and rhythm [r7]", "No symptoms, blood pressure fall or significant arrhythmia on testing", "Wound or access site healed", "Bleeding risk discussed for anyone on anticoagulants"],
    tests: ["Medically supervised exercise test (not in symptomatic severe aortic stenosis)", "Six-minute walk test"]
  },

  prognosis: "Valve disease is associated with higher mortality in the general population [r4]. The outlook varies with the valve, severity, ventricular function and timing of treatment. Replacement valves can deteriorate, clot or become infected, so follow-up is lifelong. Exercise-based rehabilitation after TAVI is associated with better function and quality of life [r10], though the certainty of this evidence is limited.",
  prevention: [
    "Treat streptococcal infections promptly and address overcrowding and hygiene [r2]",
    "Keep rheumatic fever prophylaxis up to date [r2]",
    "Dental and skin care to reduce endocarditis [r6]",
    "Manage blood pressure and do not smoke"
  ],
  clinicalPearls: [
    "A person who says they have no symptoms may simply have stopped doing the things that cause them",
    "Exertional fainting in an older person is aortic stenosis until checked",
    "After TAVI, frailty and leg weakness often limit more than the valve",
    "A new fever weeks after a valve procedure needs blood cultures, not just rest"
  ],
  related: ["cardiac-surgery", "heart-failure", "atrial-fibrillation", "hypertrophic-cardiomyopathy", "stable-coronary-artery-disease"],

  safety: {
    beforeTreatment: [
      "Latest echocardiogram, severity and any activity restriction from the cardiology team",
      "Symptoms since last session: chest pain, fainting, breathlessness, fever",
      "Heart rate, rhythm, blood pressure, saturation and weight trend",
      "INR or anticoagulant, haemoglobin, access site or wound, lines and telemetry"
    ],
    stopCriteria: [
      "Chest pain, faintness, new confusion or marked breathlessness: stop, sit or lie down and summon help (clinical convention; follow local policy)",
      "Fall in blood pressure with exercise, or new irregular or slow pulse (clinical convention; follow local policy)",
      "Bleeding or expanding swelling at an access site: apply pressure and call for urgent help"
    ],
    precautions: [
      "Symptomatic severe aortic stenosis: no exercise testing [r12], and no exercise training or vigorous or maximal effort until treated or cleared by cardiology (clinical convention)",
      "Dilated aorta (which can accompany a bicuspid valve): follow the cardiology limit on heavy lifting, straining and contact sport [r7]",
      "Avoid breath-holding and sudden stops; cool down gradually",
      "Falls care with anticoagulants; sternal or access-site precautions after procedures"
    ]
  },

  references: [
    { id: "r1", citation: "Coffey S, Roberts-Thomson R, Brown A, et al. Global epidemiology of valvular heart disease. Nat Rev Cardiol. 2021;18(12):853-864.", pmid: "34172950", doi: "10.1038/s41569-021-00570-z", type: "narrative-review", year: 2021 },
    { id: "r2", citation: "Ralph AP, Noonan S, Wade V, et al. The 2020 Australian guideline for prevention, diagnosis and management of acute rheumatic fever and rheumatic heart disease. Med J Aust. 2021;214(5):220-227.", pmid: "33190309", doi: "10.5694/mja2.50851", type: "clinical-practice-guideline", year: 2021 },
    { id: "r3", citation: "Praz F, Borger MA, Lanz J, et al. 2025 ESC/EACTS Guidelines for the management of valvular heart disease. Eur Heart J. 2025;46(44):4635-4736.", pmid: "40878295", doi: "10.1093/eurheartj/ehaf194", type: "clinical-practice-guideline", year: 2025 },
    { id: "r4", citation: "Nkomo VT, Gardin JM, Skelton TN, et al. Burden of valvular heart diseases: a population-based study. Lancet. 2006;368(9540):1005-11.", pmid: "16980116", doi: "10.1016/S0140-6736(06)69208-8", type: "cohort", year: 2006 },
    { id: "r5", citation: "Afilalo J, Lauck S, Kim DH, et al. Frailty in Older Adults Undergoing Aortic Valve Replacement: The FRAILTY-AVR Study. J Am Coll Cardiol. 2017;70(6):689-700.", pmid: "28693934", doi: "10.1016/j.jacc.2017.06.024", type: "cohort", year: 2017 },
    { id: "r6", citation: "Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948-4042.", pmid: "37622656", doi: "10.1093/eurheartj/ehad193", type: "clinical-practice-guideline", year: 2023 },
    { id: "r7", citation: "Pelliccia A, Sharma S, Gati S, et al. 2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease. Eur Heart J. 2021;42(1):17-96.", pmid: "32860412", doi: "10.1093/eurheartj/ehaa605", type: "clinical-practice-guideline", year: 2021 },
    { id: "r8", citation: "Grbac AJ, Lee MGY, Chye D, et al. Management of asymptomatic severe aortic stenosis: A critical review of guidelines and clinical outcomes. Am Heart J. 2025;288:28-40.", pmid: "40246047", doi: "10.1016/j.ahj.2025.04.012", type: "meta-analysis", year: 2025 },
    { id: "r9", citation: "Lin S, Wang H, Zhu Y, et al. Efficacy and safety of exercise rehabilitation across the valve intervention pathway: A systematic review and meta-analysis. Front Cardiovasc Med. 2026;13:2004830.", pmid: "43022571", doi: "10.3389/fcvm.2026.2004830", type: "meta-analysis", year: 2026 },
    { id: "r10", citation: "Hosseinpour A, Azami P, Hosseinpour H, et al. Efficacy of exercise training-based cardiac rehabilitation programmes after transcatheter aortic valve implantation: A systematic review and meta-analysis. Int J Cardiol Cardiovasc Risk Prev. 2024;20:200238.", pmid: "38322761", doi: "10.1016/j.ijcrp.2024.200238", type: "meta-analysis", year: 2024 },
    { id: "r11", citation: "Abraham LN, Sibilitz KL, Berg SK, et al. Exercise-based cardiac rehabilitation for adults after heart valve surgery. Cochrane Database Syst Rev. 2021;5(5):CD010876.", pmid: "33962483", doi: "10.1002/14651858.CD010876.pub3", type: "systematic-review", year: 2021 },
    { id: "r12", citation: "Magne J, Lancellotti P, Piérard LA. Exercise testing in asymptomatic severe aortic stenosis. JACC Cardiovasc Imaging. 2014;7(2):188-99.", pmid: "24524744", doi: "10.1016/j.jcmg.2013.08.011", type: "narrative-review", year: 2014 },
    { id: "r13", citation: "Leiva EH, Carreño M, Bucheli FR, et al. Factors associated with delayed cardiac tamponade after cardiac surgery. Ann Card Anaesth. 2018;21(2):158-166.", pmid: "29652277", doi: "10.4103/aca.ACA_147_17", type: "case-control", year: 2018 }
  ],

  animation: {
    title: "What a narrowed or leaking valve does",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "road",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -60 } },
          { t: 1.4, pose: "walk-push-off", root: { x: -30 } },
          { t: 2.8, pose: "chest-clutch", root: { x: -10 } },
          { t: 4.6, pose: "tripod-stand", root: { x: 0 } }
        ],
        highlights: [{ t: [2.8, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Valve disease can be silent for years, then show up on a walk." },
          { t: 2.8, text: "Chest tightness, breathlessness or light-headedness with effort are warnings." },
          { t: 4.6, text: "Stopping helps for now, but these symptoms need prompt medical review." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Looking inside the heart at the valves." }] },
      {
        type: "closeup", label: "The valves", duration: 10, scene: "heart-long-axis",
        actions: [
          { t: 0.2, do: "beat", target: "leftVentricleWall" },
          { t: 0.2, do: "camera", at: "aorticValveCentre", zoom: 1.7, dur: 1 },
          { t: 0.5, do: "label", target: "aorticValve", at: "aorticValveCentre", text: "Aortic valve" },
          { t: 2.0, do: "stenose", target: "aorticValve", amount: 1, dur: 1.5 },
          { t: 2.4, do: "label", target: "aorticValve", at: "aorticValveCentre", text: "Narrowed outlet" },
          { t: 3.6, do: "camera", at: "leftVentricleCentre", zoom: 1.2, dur: 1 },
          { t: 3.8, do: "hypertrophy", target: "leftVentricleWall", amount: 0.6, dur: 1.5 },
          { t: 3.9, do: "unhighlight", target: "leftVentricleWall", at: 0.95 },
          { t: 4.0, do: "label", target: "leftVentricleWall", at: "posteriorWall", text: "Thickened wall" },
          { t: 5.6, do: "camera", at: "mitralValveCentre", zoom: 1.7, dur: 1 },
          { t: 5.8, do: "leak", target: "mitralValve", amount: 0.7 },
          { t: 6.0, do: "label", target: "mitralValve", at: "mitralValveCentre", text: "Leaking mitral valve" },
          { t: 6.2, do: "label", target: "leftAtrium", at: "leftAtriumCentre", text: "Blood returns to the left atrium" },
          { t: 8.0, do: "camera", at: "aorticValveCentre", zoom: 2.4, dur: 1 },
          { t: 8.2, do: "replace", target: "aorticValve" },
          { t: 8.4, do: "label", target: "aorticValve", at: "aorticValveCentre", text: "Replacement valve" }
        ],
        captions: [
          { t: 0, text: "Healthy valves open wide and close tightly with every beat." },
          { t: 2.0, text: "In stenosis the heart must force blood through a small opening." },
          { t: 3.8, text: "The muscle thickens to cope." },
          { t: 5.8, text: "A leaking valve sends blood backwards, adding volume load." },
          { t: 8.2, text: "Severe disease can be treated with repair or a new valve, by surgery or catheter." }
        ]
      },
      {
        type: "micro", label: "Heart muscle", duration: 8, tissue: "myocardium",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.0, stage: "hypertrophy" }, { t: 4.0, stage: "failing" }, { t: 6.0, stage: "training-adaptation" }
        ],
        captions: [
          { t: 0, text: "Healthy muscle cells contract and relax in step." },
          { t: 2.0, text: "Under extra load the cells enlarge." },
          { t: 4.0, text: "If the load continues, the muscle stiffens or weakens." },
          { t: 6.0, text: "After the valve is treated, graded training helps the body use oxygen again." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C2" }
};
