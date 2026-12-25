export default {
  id: "pulmonary-hypertension",
  name: "Pulmonary hypertension",
  shortName: "Pulmonary hypertension",
  aka: ["PH", "pulmonary arterial hypertension", "PAH", "CTEPH", "high blood pressure in the lungs"],
  region: "vessels",
  tissues: ["vascular"],
  onset: "gradual",
  mechanismType: ["vascular", "genetic", "autoimmune", "insidious"],
  populations: ["adults with unexplained exertional breathlessness", "people with left heart or lung disease", "people with connective tissue disease, liver disease, HIV or congenital heart disease", "people with previous pulmonary embolism"],
  sports: [],
  urgency: "urgent",
  summary: "Raised pressure in the lung arteries that strains the right side of the heart. Exercise helps stable, treated people under specialist supervision; fainting and infusion pump problems are emergencies.",
  keyFacts: [
    { label: "Definition", value: "Mean pulmonary artery pressure above 20 mmHg at rest on right heart catheter; pre-capillary disease also needs resistance above 2 Wood units [r1,r2]" },
    { label: "Exercise", value: "Supervised rehabilitation raised 6-minute walk distance by about 49 m in stable patients (low-certainty evidence) [r3]" },
    { label: "Infusions", value: "Never pause or adjust a prostacyclin pump: sudden dose changes can be life threatening [r4]" },
    { label: "Pregnancy", value: "Consensus guidelines advise against it [r5]" },
    { label: "Emergency", value: "Fainting or near-fainting on exertion needs urgent medical review (clinical convention)" }
  ],
  overview: "Pulmonary hypertension means high pressure in the arteries from the heart to the lungs. The right ventricle has to push harder. It thickens, then dilates and fails. Causes fall into five groups: pulmonary arterial hypertension, left heart disease, lung disease or low oxygen, blocked pulmonary arteries (including chronic clots), and mixed or unclear causes [r6].\n\nBreathlessness and fatigue on effort are the usual first complaints, so it is easily mistaken for deconditioning or asthma. Treatment depends entirely on the group, and specialist centres direct it.\n\nThe physiotherapist's role is to recognise warning signs, support safe activity and deliver supervised rehabilitation alongside specialist medical care.",

  epidemiology: {
    text: "Pulmonary hypertension linked to left heart or lung disease is far more common than pulmonary arterial hypertension, which is rare (clinical convention). Estimates of the incidence of pulmonary arterial hypertension vary widely, from 5 to 52 cases per million [r7].",
    riskFactors: {
      intrinsic: ["Heritable gene variants and congenital heart disease (non-modifiable) [r6]", "Connective tissue disease such as systemic sclerosis, portal hypertension, HIV [r6]", "Chronic haemolytic anaemias [r6]"],
      extrinsic: ["Methamphetamine or amphetamine use and some medicines such as dasatinib (modifiable) [r6]", "Past pulmonary embolism (chronic thromboembolic form) [r6]", "Left heart disease, chronic lung disease and untreated hypoxia (partly modifiable) [r6]"]
    }
  },

  mechanism: {
    summary: "Narrowing, remodelling or blockage of the lung vessels, or back-pressure from the left heart, raises pulmonary artery pressure. The right ventricle cannot raise output enough during effort.",
    sequence: [
      "Small pulmonary arteries narrow, remodel or are blocked, or pressure backs up from the left heart.",
      "Resistance and pressure in the pulmonary circulation rise.",
      "The right ventricle thickens to cope.",
      "During exertion it cannot increase blood flow enough.",
      "Breathlessness, fatigue, chest pain or fainting follow.",
      "Over time the right ventricle dilates and fails, with fluid retention."
    ],
    variants: [
      { name: "Group 1: pulmonary arterial hypertension", description: "Disease of the small pulmonary arteries [r6]." },
      { name: "Group 2: left heart disease", description: "Back-pressure from heart failure or valve disease [r6]." },
      { name: "Group 3: lung disease or hypoxia", description: "For example COPD or interstitial lung disease [r6]." },
      { name: "Group 4: pulmonary artery obstruction", description: "Mainly chronic thromboembolic disease; may be surgically treatable (classification [r6]; treatability is clinical convention)." },
      { name: "Group 5: unclear or multifactorial", description: "Includes some blood and systemic disorders [r6]." }
    ]
  },

  anatomy: {
    text: "The right ventricle pumps through the pulmonary trunk into the right and left pulmonary arteries, which divide into small arteries and capillaries around the alveoli. It is a thin-walled chamber built for a low-pressure circuit. It shares the septum with the left ventricle, so a dilated right side can impair left filling.",
    structures: [
      { name: "Small pulmonary arteries", role: "Main site of resistance in pulmonary arterial hypertension" },
      { name: "Right ventricle", role: "Pumps blood to the lungs; its failure drives symptoms and outcome" },
      { name: "Right atrium and tricuspid valve", role: "Receive venous return; stretch and leak when pressure rises" },
      { name: "Alveolar capillaries", role: "Gas exchange" },
      { name: "Interventricular septum", role: "Can bulge into the left ventricle" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In pulmonary arterial hypertension, small arteries show cell overgrowth and vasoconstriction, with more endothelin and less nitric oxide and prostacyclin [r7]. Medicines target these pathways.\n\nThe rising load makes the right ventricle hypertrophy and later dilate. Low cardiac output on effort can cause syncope, and arrhythmias are poorly tolerated. Skeletal and breathing muscles also lose strength and function (clinical convention).",
    structures: [
      { name: "Pulmonary arteries", effect: "Narrowed, remodelled or obstructed" },
      { name: "Right ventricle", effect: "Hypertrophy, dilation, failure" },
      { name: "Liver and legs", effect: "Venous congestion, oedema, ascites" }
    ],
    muscles: [
      { name: "Quadriceps and other limb muscles", effect: "Weakness and early fatigue" },
      { name: "Inspiratory muscles", effect: "Reduced strength in some people" }
    ],
    cellular: [
      { phase: "Endothelial dysfunction", timing: "Early", description: "Less vasodilator and more vasoconstrictor signalling [r7]." },
      { phase: "Remodelling", timing: "Progressive", description: "Smooth muscle and endothelial proliferation narrows the lumen [r7]." },
      { phase: "Right ventricular adaptation", timing: "Months to years", description: "Wall thickens to preserve output." },
      { phase: "Right ventricular failure", timing: "Late", description: "Chamber dilates; output falls and fluid accumulates." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Right heart failure, arrhythmia, syncope" },
      { system: "Respiratory", effect: "Breathlessness, sometimes low oxygen" },
      { system: "Musculoskeletal", effect: "Deconditioning and weakness" },
      { system: "Psychological", effect: "Anxiety, low mood, fear of exertion" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Usually a long-term condition. Phases describe a rehabilitation course in stable, treated people; chronic clot disease may be treated surgically.",
    healing: [
      { phase: "Specialist diagnosis and treatment", startDay: 0, endDay: 90, description: "Catheter study, classification, medicines and stabilisation." },
      { phase: "Supervised rehabilitation", startDay: 90, endDay: 180, description: "Studies lasted 3 to 25 weeks [r3]." },
      { phase: "Home maintenance and review", startDay: 180, endDay: 730, description: "Continued activity with specialist follow-up." }
    ],
    milestones: [
      { label: "Stable on therapy", day: 90, note: "Individual; decided by the specialist team" },
      { label: "Supervised programme started", day: 100 },
      { label: "Home programme established", day: 180 }
    ],
    returnToSport: "Competitive or strenuous sport is generally not advised; recreational activity is set with the specialist team (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: [
      "Breathlessness on exertion, fatigue, reduced walking distance [r1]",
      "Breathlessness on bending forward (bendopnoea) [r1]",
      "Chest pain or pressure, palpitations",
      "Light-headedness, fainting or near-fainting, especially on effort [r1]",
      "Ankle swelling, abdominal fullness"
    ],
    signs: [
      "Raised jugular venous pressure, peripheral oedema, ascites",
      "Loud pulmonary component of the second heart sound, right ventricular heave",
      "Low or falling oxygen saturation, cyanosis",
      "Fast or irregular pulse"
    ]
  },

  assessment: {
    subjective: [
      "Group, specialist centre, current functional class and recent change",
      "Syncope or presyncope, chest pain, palpitations, haemoptysis",
      "Medicines, including infusion pumps and their access site, anticoagulants, diuretics and oxygen prescription",
      "Daily weight trend, swelling, fluid restriction",
      "Activity level, goals, pregnancy possibility and contraception, air travel plans"
    ],
    observation: ["Work of breathing, colour, oedema", "Infusion line, dressing and pump working", "Posture and energy use during tasks"],
    palpation: ["Pulse rate and rhythm", "Pitting oedema and calf tenderness"],
    rangeOfMotion: ["Only as needed for function"],
    strength: ["Low-load quadriceps, grip and sit-to-stand testing without breath-holding"],
    neuro: ["Cognition and alertness; new neurological signs"],
    functional: ["6-minute walk with oximetry under a local protocol", "Activities of daily living and stairs"],
    specialTests: [
      {
        name: "Monitored 6-minute walk test",
        purpose: "Exercise capacity and desaturation; commonly used outcome [r3]",
        procedure: "Standard corridor walk with heart rate, oxygen saturation, blood pressure before and after, symptom ratings and emergency access; only when cleared by the treating team.",
        positive: "Reduced distance, fall in saturation or symptoms; stop early for presyncope or chest pain.",
        refs: ["r3"]
      },
      {
        name: "Right heart catheterisation (specialist)",
        purpose: "Confirms diagnosis and type",
        procedure: "Performed by the specialist team.",
        positive: "Mean pulmonary artery pressure above 20 mmHg. Pre-capillary: wedge pressure 15 mmHg or less and resistance above 2 Wood units. Isolated post-capillary: wedge above 15 mmHg with resistance 2 or less; combined: wedge above 15 with resistance above 2. These follow the 2022 ESC/ERS guidelines and the 2024 World Symposium [r1,r2]; the 2018 proposal of 3 Wood units is superseded [r6].",
        refs: ["r1", "r2", "r6"]
      }
    ],
    clinicalRules: [
      { name: "WHO functional class I–IV", description: "I no limitation; II slight limitation; III marked limitation with less than ordinary activity; IV symptoms at rest or syncope (clinical convention)." }
    ],
    outcomeMeasures: [
      { name: "6-minute walk distance", use: "Capacity [r3]" },
      { name: "Cardiopulmonary exercise test (peak oxygen uptake)", use: "Capacity in specialist centres [r3]" },
      { name: "SF-36 or a condition-specific quality of life scale", use: "Quality of life [r3]" },
      { name: "Borg breathlessness and RPE", use: "Session intensity" }
    ],
    imaging: [
      { modality: "Echocardiography", indication: "Screening and follow-up", findings: "Estimated pressure, right ventricle size and function" },
      { modality: "Ventilation/perfusion scan", indication: "To look for chronic thromboembolic disease (clinical convention)", findings: "Mismatched perfusion defects" },
      { modality: "ECG, chest CT, lung function, blood tests including natriuretic peptide", indication: "Cause and severity", findings: "Right heart strain, lung disease, associated conditions" }
    ]
  },

  differentials: [
    { name: "Left heart failure", id: "heart-failure", distinguishing: "Orthopnoea and left-sided findings; may also be the cause." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Acute breathlessness, pleuritic pain; emergency." },
    { name: "COPD", id: "copd", distinguishing: "Obstructive spirometry; pressure may rise secondarily." },
    { name: "Interstitial lung disease", id: "interstitial-lung-disease", distinguishing: "Crackles, restrictive pattern, CT changes." },
    { name: "Coronary disease", id: "stable-coronary-artery-disease", distinguishing: "Effort angina with coronary findings." },
    { name: "Long COVID or deconditioning", id: "long-covid", distinguishing: "Diagnosis of exclusion; no right heart signs." }
  ],
  redFlags: [
    "Fainting or near-fainting, especially on exertion: stop, lie the person down and call an ambulance or rapid response team.",
    "Infusion pump alarm, stopped pump, dislodged or blocked line: emergency. Call an ambulance and the specialist centre at once; follow the person's written plan [r4].",
    "New breathlessness at rest, rapidly rising weight or swelling, very low saturation or confusion: possible right heart failure; urgent medical care.",
    "Chest pain, new irregular or very fast pulse, or coughing blood: call an ambulance.",
    "Fever or redness at a central line: urgent review for line infection.",
    "Pregnancy or possible pregnancy: urgent specialist referral [r5]."
  ],

  management: {
    principles: "Specialist care directs treatment by group. Physiotherapy adds graded, supervised exercise for stable people already on appropriate therapy, with symptom and saturation monitoring. Avoid maximal effort, breath-holding and abrupt changes.",
    medical: [
      { name: "Disease-targeted medicines", description: "For pulmonary arterial hypertension, endothelin, nitric oxide and prostacyclin pathway drugs; some prostacyclins need a continuous intravenous or subcutaneous pump [r7].", evidence: "moderate", recommendation: "recommended", refs: ["r7"] },
      { name: "Treat the underlying cause", description: "Left heart or lung disease; surgery or balloon angioplasty assessment for chronic thromboembolic disease; anticoagulation where indicated (clinical convention; follow specialist guidance).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Long-term or overnight oxygen", description: "Prescribed for hypoxaemia. In one small crossover trial of people with exercise desaturation, overnight and daytime-rest oxygen at 3 L/min improved 6-minute walk distance by 18 m over placebo [r8].", evidence: "limited", recommendation: "consider", refs: ["r8"] },
      { name: "Diuretics, fluid and salt advice", description: "For right heart failure; set by the treating team (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Supervised exercise rehabilitation", description: "For stable, treated people, ideally with staff experienced in this condition (clinical convention). A statement concluded training improves capacity, muscle function and quality of life and appears safe [r9]. A multicentre trial found a 34 m walk gain over usual care [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r9", "r10"] },
      { name: "Low-load strength and breathing muscle training", description: "Light resistance with steady breathing and inspiratory muscle work as part of a monitored programme (clinical convention).", evidence: "limited", recommendation: "consider", refs: ["r9"] },
      { name: "Energy conservation and breathing strategies", description: "Pacing and rests to manage daily breathlessness (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Maximal, heavy or breath-hold exercise", description: "Avoid; it may provoke syncope (clinical convention; follow specialist advice).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Be active within agreed limits; breathlessness that is mild and settles is expected, fainting and chest pain are not.",
      "Never stop, disconnect or change a medicine pump, and carry the emergency plan and spare supplies.",
      "Avoid saunas, very hot spas, heavy lifting and straining.",
      "Discuss air travel, altitude, anaesthetics and contraception with the specialist team.",
      "Weigh yourself as advised and report rapid gain."
    ]
  },

  rehab: {
    overview: "Start only with specialist clearance in a stable person on optimised therapy. Begin low, monitor saturation, heart rate, blood pressure and symptoms, and progress slowly. Keep intensity submaximal (commonly RPE 11–13, clinical convention).",
    stages: [
      {
        name: "Screening and baseline",
        timeframe: "Weeks 0–1",
        goals: ["Confirm clearance and limits", "Baseline walk and strength", "Agree an emergency plan"],
        precautions: ["No testing with recent syncope or worsening heart failure", "Know saturation target and oxygen prescription"],
        exercises: [
          { name: "Relaxed breathing and pacing practice", dosage: "5 minutes, twice daily", cues: "No breath-holding", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Short monitored walk", dosage: "5–10 minutes with rests", cues: "Stop at dizziness or chest pain", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Supported sit-to-stand check", dosage: "3–5 slow repetitions", cues: "Breathe out as you rise; rest between", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Specialist clearance documented", "Stable observations at rest", "Understands stop signs"]
      },
      {
        name: "Supervised low-intensity training",
        timeframe: "Weeks 1–4",
        goals: ["Tolerate regular aerobic work", "Start light strength"],
        precautions: ["Warm up and cool down gradually", "Avoid head-down and sudden posture changes"],
        exercises: [
          { name: "Stationary cycle, low load", dosage: "Intervals of 1–3 minutes up to 20 minutes, 3–5 days a week", cues: "RPE 11–13", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Seated knee extension", dosage: "1–2 × 10–15, light", cues: "Exhale on effort", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Inspiratory muscle training", dosage: "Low load as set by the clinician", cues: "Stop if dizzy", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["No symptoms of concern for 2 weeks", "Saturation within agreed limits", "Recovers promptly after exercise"]
      },
      {
        name: "Progressive supervised training",
        timeframe: "Weeks 4–12",
        goals: ["Increase walking distance and daily function"],
        precautions: ["Progress duration before intensity", "Reassess after any medicine change"],
        exercises: [
          { name: "Treadmill or corridor walking", dosage: "15–30 minutes, 3–5 days a week", cues: "Able to speak in short sentences", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Sit-to-stand", dosage: "2 × 8–10, 2–3 days a week", cues: "Breathe throughout", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Light arm cycle", dosage: "5–10 minutes", cues: "Avoid if an infusion line would be pulled", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Improved walk distance or symptoms", "Independent with self-monitoring"]
      },
      {
        name: "Home maintenance",
        timeframe: "Ongoing",
        goals: ["Keep activity", "Recognise deterioration early"],
        precautions: ["Pause and seek review for new symptoms"],
        exercises: [
          { name: "Daily walking", dosage: "Most days, within agreed limits", cues: "Carry a phone and emergency plan", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Light home strength", dosage: "2 days a week", cues: "No straining", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Relaxed breathing and recovery", dosage: "5 minutes after activity", cues: "Settle before standing", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Stable at specialist review", "Knows warning signs and when to stop"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Specialist approval", "No recent syncope or right heart failure", "Activity remains submaximal"],
    tests: ["6-minute walk with monitoring", "Specialist exercise testing where used"]
  },
  prognosis: "Varies with group, right heart function and treatment. Modern therapy has improved survival in pulmonary arterial hypertension, but it remains serious [r7].",
  prevention: [
    "Manage left heart and lung disease and hypoxia",
    "Screen at-risk groups such as people with systemic sclerosis (specialist advice)",
    "Follow up persistent breathlessness after pulmonary embolism (clinical convention)"
  ],
  clinicalPearls: [
    "Exertional fainting is a danger sign, not poor fitness.",
    "A normal resting saturation does not exclude desaturation on effort.",
    "Check the pump and line before and after moving; do not use the line for anything else.",
    "Weight and ankle change can flag deterioration before walk distance does."
  ],
  related: ["heart-failure", "pulmonary-embolism", "copd", "interstitial-lung-disease", "congenital-heart-disease", "valvular-heart-disease"],

  safety: {
    beforeTreatment: [
      "Confirm specialist clearance, group, stable therapy and saturation target before exercise (clinical convention; follow local policy).",
      "Ask about syncope, presyncope, chest pain, palpitations and weight change since last session (clinical convention).",
      "Check any prostacyclin pump, line and battery and know the emergency plan; never stop or adjust it [r4].",
      "Ask about pregnancy possibility; refer urgently if possible pregnancy [r5].",
      "Check anticoagulation, falls risk, rest saturation, heart rate, rhythm and blood pressure (clinical convention; follow local policy)."
    ],
    stopCriteria: [
      "Syncope or presyncope: stop, lie the person down, call the rapid response team or an ambulance (clinical convention; follow local policy).",
      "Chest pain, new arrhythmia or unusual breathlessness: stop and obtain urgent medical review (clinical convention; follow local policy).",
      "Saturation below the prescribed or local limit, or a marked fall in blood pressure: stop, give prescribed oxygen and escalate (clinical convention; follow local policy).",
      "Pump alarm, leak or line dislodged: stop and treat as an emergency [r4]."
    ],
    precautions: [
      "Do not start exercise in unstable disease, recent syncope or decompensated right heart failure (clinical convention; follow specialist advice).",
      "Avoid maximal efforts, heavy lifting, Valsalva, saunas and hot pools (clinical convention).",
      "Use oxygen only as prescribed; do not change flow without authority (clinical convention; follow local policy).",
      "Pregnancy is advised against by consensus guidelines [r5]; outcomes are worse with moderate to severe disease [r11]. Some medicines for this condition can harm a fetus, so contraception is part of specialist care (clinical convention).",
      "Air travel and altitude lower the oxygen available: the person needs specialist advice beforehand and may need in-flight oxygen (clinical convention).",
      "Never flush, disconnect or give other drugs through an infusion line, and avoid blood pressure cuffs or traction that could interfere with it (clinical convention; follow local policy)."
    ]
  },

  references: [
    { id: "r1", citation: "Kovacs G, Bartolome S, Denton CP, et al. Definition, classification and diagnosis of pulmonary hypertension. Eur Respir J. 2024;64(4).", pmid: "39209475", doi: "10.1183/13993003.01324-2024", type: "consensus-statement", year: 2024 },
    { id: "r2", citation: "Humbert M, Kovacs G, Hoeper MM, et al. 2022 ESC/ERS Guidelines for the diagnosis and treatment of pulmonary hypertension. Eur Heart J. 2022;43(38):3618-731.", pmid: "36017548", doi: "10.1093/eurheartj/ehac237", type: "clinical-practice-guideline", year: 2022 },
    { id: "r3", citation: "Morris NR, Kermeen FD, Jones AW, et al. Exercise-based rehabilitation programmes for pulmonary hypertension. Cochrane Database Syst Rev. 2023;3(3):CD011285.", pmid: "36947725", doi: "10.1002/14651858.CD011285.pub3", type: "systematic-review", year: 2023 },
    { id: "r4", citation: "Kingman MS, Chin K. Safety recommendations for administering intravenous prostacyclins in the hospital. Crit Care Nurse. 2013;33(5):32-9.", pmid: "24085826", doi: "10.4037/ccn2013608", type: "narrative-review", year: 2013 },
    { id: "r5", citation: "Hemnes AR, Kiely DG, Cockrill BA, et al. Statement on pregnancy in pulmonary hypertension from the Pulmonary Vascular Research Institute. Pulm Circ. 2015;5(3):435-65.", pmid: "26401246", doi: "10.1086/682230", type: "consensus-statement", year: 2015 },
    { id: "r6", citation: "Simonneau G, Montani D, Celermajer DS, et al. Haemodynamic definitions and updated clinical classification of pulmonary hypertension. Eur Respir J. 2019;53(1).", pmid: "30545968", doi: "10.1183/13993003.01913-2018", type: "consensus-statement", year: 2019 },
    { id: "r7", citation: "Waxman AB, Zamanian RT. Pulmonary arterial hypertension: new insights into the optimal role of current and emerging prostacyclin therapies. Am J Cardiol. 2013;111(5 Suppl):1A-16A.", pmid: "23414683", doi: "10.1016/j.amjcard.2012.12.002", type: "narrative-review", year: 2013 },
    { id: "r8", citation: "Ulrich S, Saxer S, Hasler ED, et al. Effect of domiciliary oxygen therapy on exercise capacity and quality of life in patients with pulmonary arterial or chronic thromboembolic pulmonary hypertension: a randomised, placebo-controlled trial. Eur Respir J. 2019;54(2).", pmid: "31073087", doi: "10.1183/13993003.002762019", type: "rct", year: 2019 },
    { id: "r9", citation: "Grünig E, Eichstaedt C, Barberà JA, et al. ERS statement on exercise training and rehabilitation in patients with severe chronic pulmonary hypertension. Eur Respir J. 2019;53(2).", pmid: "30578391", doi: "10.1183/13993003.00332-2018", type: "consensus-statement", year: 2019 },
    { id: "r10", citation: "Grünig E, MacKenzie A, Peacock AJ, et al. Standardized exercise training is feasible, safe, and effective in pulmonary arterial and chronic thromboembolic pulmonary hypertension: results from a large European multicentre randomized controlled trial. Eur Heart J. 2021;42(23):2284-95.", pmid: "33232470", doi: "10.1093/eurheartj/ehaa696", type: "rct", year: 2021 },
    { id: "r11", citation: "Ma R, Gao H, Cui J, et al. Pregnancy feasibility in women with mild pulmonary arterial hypertension: a systematic review and meta-analysis. BMC Pregnancy Childbirth. 2023;23(1):427.", pmid: "37291508", doi: "10.1186/s12884-023-05752-w", type: "meta-analysis", year: 2023 }
  ],

  animation: {
    title: "Why effort brings breathlessness and faintness",
    phases: [
      {
        type: "moi", label: "On exertion", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "person", pose: "walk-heel-strike", root: { x: 40 } },
          { t: 1.5, actor: "person", pose: "walk-push-off", root: { x: 40 } },
          { t: 3, actor: "person", pose: "chest-clutch", root: { x: 25 } },
          { t: 5, actor: "person", pose: "sit-chest-clutch", root: { x: 0 } },
          { t: 7, actor: "person", pose: "sit-chest-clutch", root: { x: 0 } }
        ],
        props: [{ type: "chair" }],
        highlights: [{ t: [2.8, 7], at: "chest" }],
        captions: [
          { t: 0, text: "Walking asks the heart to push more blood through the lungs." },
          { t: 3, text: "Breathlessness and light-headedness force a stop." },
          { t: 5, text: "Sitting reduces demand; fainting needs urgent help." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Look at the lung arteries and right heart." }] },
      {
        type: "closeup", label: "Lung arteries", duration: 6, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "hide", target: "heart" },
          { t: 0, do: "hide", target: "bronchialTree" },
          { t: 0, do: "fade", target: "pulmonaryVeins", to: 0.05 },
          { t: 0, do: "camera", at: "saddle", zoom: 1.8, dur: 1 },
          { t: 0, do: "label", target: "pulmonaryArteries", at: "rightHilum", text: "Lung arteries" },
          { t: 1.8, do: "spasm", target: "pulmonaryArteries", amount: 1, dur: 2 },
          { t: 2.2, do: "label", target: "pulmonaryArteries", at: "rightHilum", text: "Branches narrow or block" },
          { t: 4, do: "pulse", target: "pulmonaryArteries" }
        ],
        captions: [
          { t: 0, text: "Blood from the right heart passes through these arteries." },
          { t: 2, text: "When they narrow or block, resistance and pressure rise." }
        ]
      },
      {
        type: "micro", label: "Small lung artery", duration: 8, tissue: "artery", variant: "pulmonary",
        stages: [{ t: 0, stage: "healthy" }, { t: 2.2, stage: "wall-thickening" }, { t: 5, stage: "narrowed" }],
        captions: [
          { t: 0, text: "A small lung artery normally has a thin wall and a wide channel." },
          { t: 2.2, text: "In some types, muscle and lining cells multiply and thicken the wall." },
          { t: 5, text: "The channel narrows, so it takes more pressure to push blood through." }
        ]
      },
      {
        type: "closeup", label: "Right heart", duration: 7, scene: "heart-chambers",
        actions: [
          { t: 0, do: "hide", target: "pacingLead" },
          { t: 0, do: "beat", target: "leftVentricleWall" },
          { t: 0, do: "camera", at: "rightVentricleCentre", zoom: 1.5, dur: 1 },
          { t: 0, do: "unhighlight", target: "rightVentricleWall", at: 0.9 },
          { t: 0, do: "label", target: "rightVentricleWall", at: "rightVentricleFreeWall", text: "Right ventricle" },
          { t: 1.5, do: "hypertrophy", target: "rightVentricleWall", amount: 1, dur: 2 },
          { t: 2, do: "label", target: "rightVentricleWall", at: "rightVentricleFreeWall", text: "Wall thickens" },
          { t: 4.5, do: "dilate", target: "rightVentricleWall", amount: 0.8, dur: 2 },
          { t: 5, do: "label", target: "rightVentricleWall", at: "rightVentricleCentre", text: "Chamber stretches" }
        ],
        captions: [
          { t: 0, text: "The right ventricle normally works at low pressure." },
          { t: 1.5, text: "It thickens to push against the higher load." },
          { t: 4.5, text: "Later it stretches and weakens." }
        ]
      },
      {
        type: "micro", label: "Muscle under load", duration: 6, tissue: "myocardium",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "hypertrophy" }, { t: 4, stage: "failing" }],
        captions: [
          { t: 0, text: "Healthy heart muscle fibres." },
          { t: 2, text: "Fibres enlarge under sustained pressure load." },
          { t: 4, text: "A failing ventricle cannot raise output on effort." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C4" }
};
