export default {
  id: "infective-endocarditis",
  name: "Infective endocarditis",
  shortName: "Endocarditis",
  aka: ["IE", "bacterial endocarditis", "heart valve infection", "prosthetic valve endocarditis", "device-related endocarditis", "subacute bacterial endocarditis"],
  region: "heart",
  tissues: ["heart", "vascular", "immune"],
  onset: "acute-or-gradual",
  mechanismType: ["infective", "vascular"],
  populations: ["older adults", "people with prosthetic valves or previous endocarditis", "people with cardiac devices or transcatheter valves", "people with valve or congenital heart disease", "Aboriginal and Torres Strait Islander people with rheumatic heart disease", "people who inject drugs"],
  sports: [],
  urgency: "emergency",
  summary: "Infection of the heart lining, valves or a cardiac device. Pieces of the growth can break off to the brain and other organs, so physiotherapy starts with screening and agreed activity limits.",
  keyFacts: [
    { label: "Global burden", value: "About 1.09 million new cases estimated worldwide in 2019" },
    { label: "Embolic events", value: "20.6% of patients in a 3116-person international registry" },
    { label: "In-hospital death", value: "17.1% in the same registry" },
    { label: "Key tests", value: "Blood cultures and echocardiogram (Duke-ISCVID criteria)" },
    { label: "Rehab evidence", value: "One underpowered trial; no clear effect on mental health or peak VO2" }
  ],
  overview: "Infective endocarditis is infection of a heart valve, the inner lining of the heart or an implanted device. Organisms in the blood settle on a surface and build a **vegetation**, a clump of fibrin, platelets and microbes that can damage the valve or break off. Guidelines manage it with a specialist endocarditis team, prolonged antimicrobial therapy and, for many, surgery [r1].\n\nIt remains life-threatening: in an international registry of 3116 adults, in-hospital mortality was 17.1% [r2]. The physiotherapist usually meets the person on a long admission, after valve surgery or during outpatient antibiotic treatment, and sometimes first hears the story that suggests it: fever, unexplained tiredness or new back pain in someone at risk.",

  epidemiology: {
    text: "Global Burden of Disease modelling estimated 1,090,527 new cases in 2019, with an age-standardised incidence of 13.8 per 100,000 person-years, rising over 30 years and shifting towards older people [r3]. In the EURO-ENDO registry, 56.6% of cases were on native valves, 30.1% on prosthetic valves and 9.9% on cardiac devices; staphylococci were involved in 44.1% [r2].",
    riskFactors: {
      intrinsic: [
        "Previous endocarditis [r4]",
        "Prosthetic or transcatheter valve, or endovascular cardiac device [r4]",
        "Valve disease and some congenital heart disease",
        "Rheumatic heart disease, which causes significant illness among Aboriginal and Torres Strait Islander peoples in Australia [r5]",
        "Older age [r3]"
      ],
      extrinsic: [
        "Injecting drug use",
        "Intravascular lines and invasive health care",
        "Poor oral health and dental infection (modifiable)",
        "Skin infection or wounds that let organisms into the blood"
      ]
    }
  },

  mechanism: {
    summary: "Organisms enter the bloodstream and stick to a damaged valve or foreign material. A vegetation grows, erodes the tissue and sheds fragments. The illness may be explosive over days or smoulder for weeks.",
    sequence: [
      "Organisms enter the blood from the mouth, skin, gut, urinary tract, a line or injection.",
      "They settle on damaged valve lining or device material.",
      "Fibrin and platelets cover them, forming a vegetation that antibiotics penetrate poorly.",
      "Fever, sweats, fatigue and weight loss develop.",
      "The valve is destroyed or an abscess forms, causing leak, heart failure or heart block.",
      "Fragments embolise to the brain, spleen, kidneys, limbs, spine or, from right-sided infection, the lungs."
    ],
    variants: [
      { name: "Native valve", description: "Infection of the person's own valve, often already abnormal." },
      { name: "Prosthetic valve", description: "Infection of a surgical or transcatheter valve; harder to clear and often more severe [r2]." },
      { name: "Cardiac device related", description: "Infection on pacemaker or defibrillator leads." },
      { name: "Right-sided", description: "Tricuspid or pulmonary valve, often with injecting drug use; emboli go to the lungs." }
    ]
  },

  anatomy: {
    text: "The endocardium is the smooth lining of the chambers and valves. Valve leaflets have little blood supply, so immune cells and antibiotics reach a surface infection with difficulty. Left-sided valves (mitral, aortic) send emboli into the systemic circulation; right-sided valves send them to the lungs.",
    structures: [
      { name: "Mitral valve", role: "One-way inflow to the left ventricle" },
      { name: "Aortic valve", role: "One-way outflow to the body" },
      { name: "Tricuspid valve", role: "One-way inflow to the right ventricle" },
      { name: "Conduction tissue near the aortic root", role: "Carries the beat from atria to ventricles" },
      { name: "Aorta and arteries", role: "Route for emboli to brain, organs and limbs" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Injured endothelium or foreign material collects fibrin and platelets. Circulating bacteria attach, multiply inside this meshwork and may form a biofilm. The growing vegetation can perforate leaflets, rupture cords or extend into the valve ring as an abscess.\n\nSize matters for embolism: in a meta-analysis of 21 studies, vegetations larger than 10 mm were associated with higher odds of embolic events (OR 2.28) and death (OR 1.63) [r6]. Stroke risk is highest early. In 1437 people with left-sided disease it fell from 4.82 per 1000 patient-days in the first week of effective antibiotics to 1.71 in the second, and kept falling [r7].",
    structures: [
      { name: "Valve leaflets", effect: "Vegetation, perforation, cord rupture and regurgitation" },
      { name: "Valve ring and conduction tissue", effect: "Abscess; new heart block" },
      { name: "Brain", effect: "Embolic stroke, bleeding, infected aneurysm or abscess" },
      { name: "Spine and joints", effect: "Vertebral osteomyelitis or septic arthritis from seeding" },
      { name: "Spleen, kidneys, lungs and limbs", effect: "Infarcts, abscesses or acute limb ischaemia" }
    ],
    muscles: [
      { name: "Leg and trunk muscles", effect: "Wasting and weakness from sepsis and weeks of reduced activity" },
      { name: "Respiratory muscles", effect: "Weakness after critical illness or cardiac surgery" },
      { name: "Paraspinal muscles", effect: "Guarding if the spine is infected" }
    ],
    cellular: [
      { phase: "Adherence", timing: "Hours", description: "Organisms bind to damaged lining or device surfaces." },
      { phase: "Vegetation growth", timing: "Days to weeks", description: "Fibrin, platelets and bacteria accumulate; host cells struggle to clear them." },
      { phase: "Destruction and embolism", timing: "Days to weeks", description: "Enzymes and inflammation erode tissue; fragments detach." },
      { phase: "Sterilisation and repair", timing: "Weeks to months", description: "Antimicrobials kill organisms; fibrosis may leave a leak." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Acute valve regurgitation, heart failure, heart block and arrhythmia." },
      { system: "Nervous", effect: "Stroke, confusion, delirium, headache." },
      { system: "Immune", effect: "Sepsis and immune-complex effects including kidney inflammation." },
      { system: "Musculoskeletal", effect: "Back, joint and muscle pain; associated infective endocarditis was found in 37% of people aged 75 or over with pyogenic vertebral osteomyelitis, against 14% of younger people, in one trial population [r8]." },
      { system: "Psychological", effect: "In a Danish survey 25% had signs of anxiety and 22% of depression after discharge [r9]." }
    ]
  },

  grading: {
    system: "2023 Duke-ISCVID diagnostic categories [r4]",
    grades: [
      { grade: "Definite", description: "Pathological proof, or enough major and minor clinical criteria (microbiology, imaging, surgical findings, predisposition, fever, vascular and immune signs)" },
      { grade: "Possible", description: "Some criteria met; still needs investigation" },
      { grade: "Rejected", description: "Another diagnosis explains the picture or criteria are not met" }
    ]
  },

  timeframes: {
    summary: "Antibiotic treatment usually lasts weeks; left-sided disease is often treated intravenously for up to 6 weeks [r10]. Deconditioning and fatigue can last months. Days below are typical clinical ranges.",
    healing: [
      { phase: "Acute, unstable", startDay: 0, endDay: 14, description: "Highest embolic and surgical risk" },
      { phase: "Continued antimicrobial therapy", startDay: 14, endDay: 42, description: "In hospital, at home with a line, or oral step-down for selected stable people" },
      { phase: "Recovery and rehabilitation", startDay: 42, endDay: 180, description: "Rebuild strength and fitness; watch for relapse" },
      { phase: "Long-term surveillance", startDay: 180, endDay: 365, description: "Valve follow-up and prevention of recurrence" }
    ],
    milestones: [
      { label: "Sitting out and short walks once stable", day: 3, note: "Clinical convention, team clearance needed" },
      { label: "End of antibiotic course", day: 42 },
      { label: "Structured rehabilitation", day: 56 },
      { label: "Six-month review", day: 180 }
    ],
    returnToSport: "Delayed until infection is cleared and the valve, rhythm and any neurological injury have been assessed; months rather than weeks. Follow local licensing rules for driving, especially after stroke or surgery."
  },

  clinicalPresentation: {
    symptoms: [
      "Fever, sweats, chills",
      "Fatigue, poor appetite, weight loss",
      "Breathlessness or new exercise intolerance",
      "New back, joint or flank pain",
      "Headache, confusion or a sudden neurological change"
    ],
    signs: [
      "Raised temperature (may be absent in older people)",
      "New or changed murmur",
      "Small skin or nail bed haemorrhages and other vascular or immune signs",
      "Signs of heart failure",
      "Signs of stroke or a cold, painful limb"
    ]
  },

  assessment: {
    subjective: [
      "Which valve or device, organism, start date of effective antibiotics and surgery plan",
      "Vegetation size and mobility, abscess, embolic events so far",
      "New neurological, visual, chest, abdominal, back or limb symptoms since yesterday",
      "Dizziness, imbalance or jumping vision, especially on an aminoglycoside",
      "Usual mobility, home set-up, drug use and support, goals"
    ],
    observation: ["Work of breathing, colour, sweating", "Intravenous line site and dressing", "Sternal or other wounds", "Alertness and delirium"],
    palpation: ["Pulse rate and rhythm", "Limb temperature and pulses if pain or colour change", "Calf and arm swelling (line-related clot)", "Spinal tenderness"],
    rangeOfMotion: ["Spine and painful joints, gently and only within comfort", "Shoulder range after sternotomy or with a central line"],
    strength: ["MRC sum score after critical illness", "30-second or five-times sit to stand", "Grip strength"],
    neuro: ["Repeat a brief face, arm, leg, speech, vision and balance screen each session", "Vestibular screen (gaze stability, head impulse by a trained clinician) if dizzy or unsteady"],
    functional: ["Bed mobility and transfers", "Gait speed and walking aid needs", "Six-minute walk test once medically cleared"],
    specialTests: [
      { name: "Face–arm–speech–time screen", purpose: "Detect embolic or haemorrhagic stroke", procedure: "Check facial symmetry, arm drift and speech, plus vision and balance, before and after mobilising.", positive: "Any new deficit: stop and activate the stroke or rapid response pathway.", refs: [] },
      { name: "Orthostatic vital signs", purpose: "Safety before standing", procedure: "Blood pressure and pulse lying or sitting, then standing.", positive: "Symptomatic fall in pressure (clinical convention; follow local policy).", refs: [] },
      { name: "Six-minute walk test", purpose: "Recovery of capacity", procedure: "Standard corridor test when cleared by the team.", positive: "No disease-specific cut-off; track change and symptoms.", refs: [] }
    ],
    clinicalRules: [
      { name: "2023 Duke-ISCVID criteria", description: "Medical diagnostic criteria combining microbiology, imaging, surgical findings and clinical features [r4]." }
    ],
    outcomeMeasures: [
      { name: "SF-36", use: "Physical and mental health after endocarditis [r11]" },
      { name: "Peak VO2 or maximal cycle power", use: "Exercise capacity [r11]" },
      { name: "Hospital Anxiety and Depression Scale", use: "Mood screening [r9]" }
    ],
    imaging: [
      { modality: "Blood cultures", indication: "Before antibiotics whenever endocarditis is suspected", findings: "Organism and clearance of bacteraemia" },
      { modality: "Transthoracic and transoesophageal echocardiogram", indication: "Suspected or confirmed endocarditis", findings: "Vegetation size and mobility, leak, abscess [r1]" },
      { modality: "Cardiac CT and FDG PET/CT", indication: "Prosthetic valve, device or uncertain cases", findings: "Abscess, infected material, distant sites [r1,r4]" },
      { modality: "Brain and spine imaging", indication: "Neurological signs or back pain", findings: "Emboli, haemorrhage, vertebral infection" },
      { modality: "ECG", indication: "Regularly during aortic valve infection", findings: "New conduction delay or block suggests abscess" }
    ]
  },

  differentials: [
    { name: "Sepsis from another source", id: "sepsis", distinguishing: "Another focus, no vegetation on echocardiogram; endocarditis may coexist." },
    { name: "Non-infective valve disease", id: "valvular-heart-disease", distinguishing: "No fever or positive cultures; chronic course." },
    { name: "Myocarditis or pericarditis", id: "myocarditis-pericarditis", distinguishing: "Chest pain, viral prodrome, muscle or sac inflammation without vegetation." },
    { name: "Vertebral osteomyelitis or septic arthritis", id: "septic-arthritis-osteomyelitis", distinguishing: "Focal spine or joint signs; check the heart too." },
    { name: "Mechanical back pain", distinguishing: "No fever or systemic illness, mechanical pattern; be suspicious in anyone with risk factors." },
    { name: "Non-bacterial thrombotic endocarditis", distinguishing: "Sterile vegetations, often with cancer, frequently presenting as stroke [r12]." }
  ],
  redFlags: [
    "New face, arm, leg, speech, vision or balance change, sudden severe headache or reduced consciousness: stop and activate the stroke or rapid response team.",
    "Cold, pale, painful or pulseless limb: emergency vascular review.",
    "New flank, left upper abdominal or chest pain, haemoptysis or sudden breathlessness: possible embolus or infarct; urgent medical review.",
    "New slow pulse, fainting or blackout: possible conduction block from abscess; emergency response.",
    "Breathlessness at rest, falling saturation or low blood pressure: acute valve failure or sepsis; emergency.",
    "New back pain, weakness, sensory change or bladder or bowel change: urgent spine assessment.",
    "Fever returning during or after treatment: medical review and repeat cultures before further exercise.",
    "Unexplained fever, sweats or feeling unwell with a prosthetic or transcatheter valve, cardiac device or past endocarditis, even months later: same-day medical assessment, with blood cultures before any antibiotics.",
    "Signs of heart failure (new breathlessness lying flat or at night, ankle or sacral swelling, rapid weight gain, falling exercise tolerance): stop exercise and get urgent medical review."
  ],

  management: {
    principles: "An endocarditis team treats the infection, protects the heart and decides on surgery [r1]. Physiotherapy limits deconditioning without adding risk: screen at every session, agree an activity ceiling with the team, mobilise gently once stable and build up after the infection is controlled. With Aboriginal and Torres Strait Islander people, especially those with rheumatic heart disease, plan culturally safe care with Aboriginal health staff [r5].",
    medical: [
      { name: "Prolonged targeted antimicrobials", description: "Chosen by organism and valve. In stable left-sided disease, switching to oral antibiotics was non-inferior to continued intravenous treatment in the 400-person POET trial [r10]. Watch for aminoglycoside-related dizziness.", evidence: "strong", recommendation: "recommended", refs: ["r1", "r10"] },
      { name: "Cardiac surgery when indicated", description: "For heart failure, uncontrolled infection or high embolic risk [r1]. In a small trial with severe valve disease and large vegetations, early surgery cut in-hospital death or embolism at 6 weeks from 23% to 3% [r13].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r13"] },
      { name: "Device and lead removal", description: "Usual for infected cardiac devices; arm and activity advice then follows the new plan [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Monitoring and complication care", description: "Cultures, ECG, echocardiogram, kidney function and drug levels; stroke and spine care as needed.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Gentle early mobility once stable", description: "Sitting out, breathing, limb exercises and short walks within the agreed limit. No study we found tests whether mobilising changes embolic risk, including with large vegetations.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Comprehensive cardiac rehabilitation after endocarditis", description: "A 117-person trial of 12 weeks of training plus psycho-education found no effect on the SF-36 mental score or peak VO2; maximal power and fatigue favoured rehab on exploratory analysis. It was underpowered and adherence was 28% [r11].", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Interval training after surgery for endocarditis", description: "A feasibility study (11 completers, no control group) reported gains and no serious adverse events [r14]. Not proof of effect or safety.", evidence: "very-limited", recommendation: "consider", refs: ["r14"] },
      { name: "Sternal and chest care after surgery", description: "Breathing, cough support, progressive walking and local sternal precautions.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Vestibular rehabilitation if gentamicin has damaged balance", description: "Screen early and refer. In a series, 40% of vestibular toxicity was delayed up to 10 days after stopping and often occurred without kidney injury [r15].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r15"] },
      { name: "Manipulating or vigorously loading new unexplained back pain", description: "Do not treat as mechanical pain in someone at risk until infection is excluded [r8].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r8"] },
      { name: "Hard or resisted exercise while infection is active", description: "Avoid maximal effort and breath-holding until the team clears it.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Report fever, sweats or new tiredness early, even after treatment ends",
      "Call emergency services for stroke signs, a cold limb, fainting or sudden breathlessness",
      "Look after teeth, gums and skin, and tell every clinician you have had endocarditis",
      "With a prosthetic valve, device or past endocarditis, see a doctor the same day for unexplained fever, and do not start leftover antibiotics before blood cultures",
      "Ask whether you need antibiotic cover before dental procedures",
      "Fatigue and low mood are common; recovery takes months"
    ]
  },

  rehab: {
    overview: "Progress by medical stability, not by calendar. The team sets the activity limit and revises it when imaging or symptoms change. Keep effort light while infection is active. Doses are common clinical conventions.",
    stages: [
      {
        name: "Acute ward",
        timeframe: "While unstable or newly treated",
        goals: ["Prevent deconditioning and chest complications", "Detect embolic signs early"],
        precautions: ["Team clearance for large or mobile vegetation, recent embolus, abscess or heart failure", "No breath-holding, resisted or maximal effort", "Protect intravenous lines"],
        exercises: [
          { name: "Ankle pumps", dosage: "10 each waking hour", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Deep breathing", dosage: "5 slow breaths, hourly while awake", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Sit on the edge of the bed or sit out", dosage: "1–3 times daily as tolerated", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Fever settling and observations stable", "Team agrees to walking", "No new embolic signs"]
      },
      {
        name: "Stable inpatient or home antibiotics",
        timeframe: "Roughly weeks 2–6",
        goals: ["Restore independent walking and transfers", "Build a daily activity habit"],
        precautions: ["Stop if fever, new symptoms or rhythm change", "Line arm: no heavy loading (follow line team advice)", "Sternal limits after surgery"],
        exercises: [
          { name: "Walking", dosage: "3–5 minutes building to 20, 2–3 times daily, rating 9–12 on the 6–20 scale" },
          { name: "Sit to stand", dosage: "1–2 × 5–10, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supported marching", dosage: "1–2 × 10 each leg, daily", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Calf raises with support", dosage: "1–2 × 10", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["Antibiotic course on track or complete", "Walks 10 minutes without undue symptoms", "Cleared for outpatient exercise"]
      },
      {
        name: "Outpatient rehabilitation",
        timeframe: "After infection controlled, about weeks 6–18",
        goals: ["Rebuild endurance and strength", "Restore confidence and mood"],
        precautions: ["Cardiology clearance and valve assessment first", "Check temperature and symptoms each session", "Sternal limits until healed"],
        exercises: [
          { name: "Cycle or treadmill", dosage: "20–30 minutes, 3 days weekly, rating 11–14", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Step-ups", dosage: "2 × 8–10, 2 days weekly", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Squat or leg press pattern", dosage: "2 × 10–12, light to moderate, breathing out on effort", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Single-leg balance", dosage: "3 × 20–30 seconds", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["More work at the same exertion", "No relapse signs", "Independent home program"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Stay active", "Recognise recurrence"],
        precautions: ["Keep valve follow-up", "Falls care if anticoagulated"],
        exercises: [
          { name: "Aerobic activity", dosage: "Towards 150 minutes weekly if cleared", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Whole-body strength", dosage: "2 days weekly", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Balance practice", dosage: "Most days", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Knows warning signs", "Maintains weekly activity"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Infection cleared and antibiotics complete", "Valve function, ventricle and rhythm assessed by cardiology", "Sternum healed after surgery", "Bleeding risk discussed if anticoagulated", "Neurological recovery assessed after embolism"],
    tests: ["Supervised exercise test if cardiology requests it", "Six-minute walk test"]
  },

  prognosis: "Outcomes remain serious. Predictors of in-hospital death in EURO-ENDO included comorbidity, kidney impairment, heart failure, vegetations longer than 10 mm, brain complications, abscess and not operating when indicated [r2]. In a Danish national cohort, one-year mortality after discharge was 18% and 65% were readmitted; almost half had not been offered cardiac rehabilitation [r9]. Recurrence is possible, so prevention is lifelong [r1].",
  prevention: [
    "Good oral and skin hygiene and regular dental care [r1]",
    "Antibiotic prophylaxis before certain dental procedures for high-risk groups [r1]",
    "Careful care and prompt removal of intravascular lines",
    "Harm-reduction support for people who inject drugs"
  ],
  clinicalPearls: [
    "New back pain plus fever or a new valve or device means think of endocarditis",
    "Do your neuro screen before you stand the person, so you know what changed",
    "A dizzy person on gentamicin needs a vestibular check, not just a blood pressure",
    "Long antibiotic courses are a window for mobility, not a reason for bed rest"
  ],
  related: ["valvular-heart-disease", "cardiac-surgery", "pacemaker-icd", "sepsis", "septic-arthritis-osteomyelitis"],

  safety: {
    beforeTreatment: [
      "Today's temperature, heart rate and rhythm, blood pressure, saturation and latest ECG",
      "Heart failure check: breathlessness lying flat, oedema, weight trend, oxygen need",
      "Latest echocardiogram: vegetation size and mobility, abscess, valve leak; activity limit from the team",
      "Embolic screen: neurological, vision, limbs, chest, abdomen, back",
      "Anticoagulant use, haemoglobin, platelets, kidney function and aminoglycoside exposure",
      "Line position and dressing; sternal or surgical orders"
    ],
    stopCriteria: [
      "Any new neurological sign, limb colour change or sudden pain: stop, keep the person safe and call the rapid response team (clinical convention; follow local policy)",
      "New slow or irregular pulse, fainting, chest pain or marked breathlessness: stop and call for emergency help (clinical convention; follow local policy)",
      "Fever, rigors or feeling acutely unwell: stop and inform nursing or medical staff (clinical convention; follow local policy)",
      "New breathlessness lying flat, rising oxygen need, crackles, new swelling or rapid weight gain: stop and request same-day medical review for heart failure (clinical convention; follow local policy)"
    ],
    precautions: [
      "Vegetation over 10 mm carries higher embolic odds [r6]; with large or mobile vegetations or a recent embolus, keep to the activity the endocarditis team agrees and avoid straining (clinical convention)",
      "After embolic stroke or brain bleeding, follow neurology limits on blood pressure and mobilisation",
      "No spinal manipulation or heavy spinal loading with possible vertebral infection",
      "Sternal precautions after surgery; falls care with anticoagulants or vestibular loss; standard and line-care infection control"
    ]
  },

  references: [
    { id: "r1", citation: "Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948-4042.", pmid: "37622656", doi: "10.1093/eurheartj/ehad193", type: "clinical-practice-guideline", year: 2023 },
    { id: "r2", citation: "Habib G, Erba PA, Iung B, et al. Clinical presentation, aetiology and outcome of infective endocarditis. Results of the ESC-EORP EURO-ENDO registry: a prospective cohort study. Eur Heart J. 2019;40(39):3222-3232.", pmid: "31504413", doi: "10.1093/eurheartj/ehz620", type: "cohort", year: 2019 },
    { id: "r3", citation: "Yang X, Chen H, Zhang D, et al. Global magnitude and temporal trend of infective endocarditis, 1990-2019: results from the Global Burden of Disease Study. Eur J Prev Cardiol. 2022;29(8):1277-1286.", pmid: "34739047", doi: "10.1093/eurjpc/zwab184", type: "cross-sectional", year: 2022 },
    { id: "r4", citation: "Fowler VG, Durack DT, Selton-Suty C, et al. The 2023 Duke-International Society for Cardiovascular Infectious Diseases Criteria for Infective Endocarditis: Updating the Modified Duke Criteria. Clin Infect Dis. 2023;77(4):518-526.", pmid: "37138445", doi: "10.1093/cid/ciad271", type: "consensus-statement", year: 2023 },
    { id: "r5", citation: "Ralph AP, Noonan S, Wade V, et al. The 2020 Australian guideline for prevention, diagnosis and management of acute rheumatic fever and rheumatic heart disease. Med J Aust. 2021;214(5):220-227.", pmid: "33190309", doi: "10.5694/mja2.50851", type: "clinical-practice-guideline", year: 2021 },
    { id: "r6", citation: "Mohananey D, Mohadjer A, Pettersson G, et al. Association of Vegetation Size With Embolic Risk in Patients With Infective Endocarditis: A Systematic Review and Meta-analysis. JAMA Intern Med. 2018;178(4):502-510.", pmid: "29459947", doi: "10.1001/jamainternmed.2017.8653", type: "meta-analysis", year: 2018 },
    { id: "r7", citation: "Dickerman SA, Abrutyn E, Barsic B, et al. The relationship between the initiation of antimicrobial therapy and the incidence of stroke in infective endocarditis: an analysis from the ICE Prospective Cohort Study (ICE-PCS). Am Heart J. 2007;154(6):1086-94.", pmid: "18035080", doi: "10.1016/j.ahj.2007.07.023", type: "cohort", year: 2007 },
    { id: "r8", citation: "Courjon J, Lemaignen A, Ghout I, et al. Pyogenic vertebral osteomyelitis of the elderly: Characteristics and outcomes. PLoS One. 2017;12(12):e0188470.", pmid: "29206837", doi: "10.1371/journal.pone.0188470", type: "cohort", year: 2017 },
    { id: "r9", citation: "Rasmussen TB, Zwisler AD, Thygesen LC, et al. High readmission rates and mental distress after infective endocarditis - Results from the national population-based CopenHeart IE survey. Int J Cardiol. 2017;235:133-140.", pmid: "28262341", doi: "10.1016/j.ijcard.2017.02.077", type: "cohort", year: 2017 },
    { id: "r10", citation: "Iversen K, Ihlemann N, Gill SU, et al. Partial Oral versus Intravenous Antibiotic Treatment of Endocarditis. N Engl J Med. 2019;380(5):415-424.", pmid: "30152252", doi: "10.1056/NEJMoa1808312", type: "rct", year: 2019 },
    { id: "r11", citation: "Rasmussen TB, Zwisler AD, Risom SS, et al. Comprehensive cardiac rehabilitation for patients following infective endocarditis: results of the randomized CopenHeartIE trial. Eur J Cardiovasc Nurs. 2022;21(3):261-270.", pmid: "34089600", doi: "10.1093/eurjcn/zvab047", type: "rct", year: 2022 },
    { id: "r12", citation: "Alhuarrat MAD, Garg V, Borkowski P, et al. Epidemiologic and Clinical Characteristics of Marantic Endocarditis: A Systematic Review and Meta-analysis of 416 Reports. Curr Probl Cardiol. 2024;49(1 Pt A):102027.", pmid: "37557941", doi: "10.1016/j.cpcardiol.2023.102027", type: "systematic-review", year: 2024 },
    { id: "r13", citation: "Kang DH, Kim YJ, Kim SH, et al. Early surgery versus conventional treatment for infective endocarditis. N Engl J Med. 2012;366(26):2466-73.", pmid: "22738096", doi: "10.1056/NEJMoa1112843", type: "rct", year: 2012 },
    { id: "r14", citation: "Müller M, Hanssen TA, Johansen D, et al. Feasibility of early interval training in patients recovering from heart valve surgery due to infective endocarditis. Pilot Feasibility Stud. 2026;12(1).", pmid: "42116217", doi: "10.1186/s40814-026-01830-w", type: "cohort", year: 2026 },
    { id: "r15", citation: "Fu TS, Carr SD, Douglas-Jones P, et al. Gentamicin Vestibulotoxicity: Further Insights From a Large Clinical Series. Otol Neurotol. 2020;41(7):e864-e872.", pmid: "32569143", doi: "10.1097/MAO.0000000000002698", type: "cohort", year: 2020 }
  ],

  animation: {
    title: "How infection grows on a heart valve",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.8, pose: "head-hold", root: { x: 0 } },
          { t: 3.6, pose: "sit", root: { x: 0 } },
          { t: 5.2, pose: "tripod-sit", root: { x: 0 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        captions: [
          { t: 0, text: "It can start quietly, like a lingering flu." },
          { t: 1.8, text: "Fever, sweats, aches and unusual tiredness build up." },
          { t: 3.6, text: "New breathlessness in someone at risk needs urgent medical review." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "The infection sits inside the heart." }] },
      {
        type: "closeup", label: "The valve", duration: 10, scene: "heart-chambers",
        actions: [
          { t: 0, do: "hide", target: "pacingLead" },
          { t: 0.2, do: "beat", target: "leftVentricleWall" },
          { t: 0.2, do: "camera", at: "mitralValveCentre", zoom: 1.9, dur: 1 },
          { t: 0.5, do: "label", target: "mitralValve", text: "Mitral valve" },
          { t: 2.0, do: "vegetate", target: "mitralValve", amount: 0.8, dur: 2 },
          { t: 2.4, do: "label", target: "mitralValve", text: "Vegetation" },
          { t: 4.6, do: "leak", target: "mitralValve", amount: 0.7 },
          { t: 4.8, do: "label", target: "mitralValve", text: "Damaged, leaking valve" },
          { t: 6.6, do: "camera", zoom: 1, dur: 1 },
          { t: 6.8, do: "embolise", target: "aorta", at: 0.1, amount: 0.9, dur: 3 },
          { t: 7.0, do: "label", target: "aorta", text: "Fragment carried away" }
        ],
        captions: [
          { t: 0, text: "Healthy valve leaflets are thin and close tightly." },
          { t: 2.0, text: "Germs in the blood settle and build a clump with fibrin and platelets." },
          { t: 4.6, text: "The infection can erode the leaflet so the valve leaks." },
          { t: 6.8, text: "Pieces can break off and block arteries in the brain, organs or limbs." }
        ]
      },
      {
        type: "micro", label: "Small vessels", duration: 8, tissue: "microcirculation",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "infection" }, { t: 4, stage: "microthrombi" }, { t: 6, stage: "recovery" }],
        captions: [
          { t: 0, text: "Small vessels deliver oxygen to tissues." },
          { t: 2, text: "Infection in the blood triggers inflammation." },
          { t: 4, text: "Clot and infected fragments can block small vessels." },
          { t: 6, text: "Antibiotics, and surgery when needed, control the source." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C3" }
};
