export default {
  id: "copd",
  name: "Chronic obstructive pulmonary disease (COPD)",
  shortName: "COPD",
  aka: ["COPD", "chronic obstructive lung disease", "emphysema", "chronic bronchitis", "COPD exacerbation", "smoker's lung"],
  region: "lungs",
  tissues: ["lung", "airway", "muscle"],
  onset: "gradual",
  mechanismType: ["environmental", "degenerative", "genetic"],
  populations: ["middle-aged and older adults", "current and former smokers", "people exposed to biomass smoke, dust or fumes", "people with low birth weight or childhood lung infections"],
  sports: [],
  urgency: "routine",
  summary: "Persistent, often progressive airflow obstruction from airway and alveolar damage, causing breathlessness, cough and flare-ups. Pulmonary rehabilitation is a core treatment.",
  keyFacts: [
    { label: "Course", value: "Long-term and often progressive, with flare-ups (exacerbations); treatable at every stage" },
    { label: "Key test", value: "Post-bronchodilator spirometry: FEV1/FVC below 0.7" },
    { label: "Core physio", value: "Pulmonary rehabilitation (strong recommendation, stable and after admission)" },
    { label: "Prevalence", value: "Global prevalence about 10% of people aged 30–79 (2019 estimate)" },
    { label: "Main cause", value: "Tobacco smoke, plus biomass, occupational and developmental factors" },
    { label: "Ward safety", value: "Titrate oxygen to the prescribed target; avoid uncontrolled high flow" }
  ],
  overview: "Chronic obstructive pulmonary disease (COPD) is a heterogeneous lung condition with chronic breathlessness, cough, sputum or exacerbations, caused by abnormalities of the airways (bronchitis, bronchiolitis) and/or alveoli (emphysema) that produce persistent, often progressive airflow obstruction [r1]. It is diagnosed with spirometry: a post-bronchodilator FEV1/FVC ratio below 0.7 in the right clinical context [r1].\n\nIt is common. A modelling study estimated that 10.3% of people aged 30–79 years worldwide had COPD in 2019 (391.9 million people) using the fixed-ratio definition [r2]. COPD reaches beyond the lungs: limb muscle dysfunction is a key systemic consequence that reduces exercise tolerance and quality of life [r3].\n\nPhysiotherapists work with people with COPD in the community (pulmonary rehabilitation), on wards during exacerbations (breathlessness, airway clearance, mobility) and over the long term (self-management and staying active). Smoking cessation, inhaled medicines and vaccination sit alongside this work [r1,r4].",

  epidemiology: {
    text: "Using the GOLD fixed-ratio definition, global prevalence in adults aged 30–79 years was estimated at 10.3% (95% CI 8.2–12.8) in 2019, and about 80% of those affected lived in low- and middle-income countries [r2]. Globally the strongest associations were current smoking (OR 3.2), ever smoking (OR 2.3), body mass index under 18.5 (OR 2.2) and male sex (OR 2.1), with smaller associations for biomass smoke and occupational dust or smoke [r2]. Fewer than half of heavy smokers develop COPD, so genes, lung development, infections and other exposures also matter [r1].",
    riskFactors: {
      intrinsic: [
        "Poor lung development in early life, and childhood respiratory infections [r1]",
        "Genetic susceptibility, including alpha-1 antitrypsin deficiency (clinical convention)",
        "Older age (cumulative exposure) and male sex in global pooled data [r2]",
        "Asthma and airway hyper-responsiveness (clinical convention)"
      ],
      extrinsic: [
        "Cigarette smoking, the key environmental factor (modifiable) [r1,r2]",
        "Biomass smoke from indoor cooking and heating (modifiable) [r2]",
        "Occupational dust or smoke (modifiable) [r2]",
        "Air pollution and recurrent respiratory infections, including tuberculosis and HIV in many regions [r1]"
      ]
    }
  },

  mechanism: {
    summary: "Years of inhaled irritants, on top of genetic and developmental susceptibility, damage the airways and alveoli [r1]. Small airways narrow and fill with mucus, alveolar walls break down and lose elastic recoil, and air becomes trapped on expiration. Breathlessness usually builds so slowly that people cut down activity before they seek help (clinical convention).",
    sequence: [
      "Repeated exposure to smoke, fumes or dust irritates the airway lining over many years.",
      "Chronic inflammation thickens airway walls, increases mucus and impairs mucus clearance.",
      "Alveolar walls are destroyed in emphysema, reducing gas-exchange surface and elastic recoil.",
      "Air cannot fully leave on expiration, so the chest hyperinflates and the diaphragm is flattened, especially during exercise.",
      "Breathlessness leads to less activity, and limb muscles lose size and endurance, which makes activity harder still.",
      "Exacerbations, often set off by infection or pollution, cause sharp worsening and can speed decline."
    ],
    variants: [
      { name: "Chronic bronchitis / airway-predominant", description: "Cough and sputum with airway inflammation and small-airway narrowing are prominent (clinical convention)." },
      { name: "Emphysema-predominant", description: "Alveolar destruction, hyperinflation and breathlessness on exertion are prominent, often with less sputum (clinical convention)." },
      { name: "Exacerbation", description: "Dyspnoea and/or cough and sputum that worsen over 14 days or less, sometimes with faster breathing or heart rate, often driven by infection or pollution [r1]." },
      { name: "COPD with asthma features", description: "Some people have both; they should be treated as having asthma as well [r1]." }
    ]
  },

  anatomy: {
    text: "Air passes through the trachea and branching bronchi to small bronchioles and alveoli, where oxygen and carbon dioxide cross a thin wall to the capillaries. Elastic tissue in the lung provides recoil for quiet expiration and holds the small airways open. The diaphragm is the main inspiratory muscle and works best when it is domed, with help from the intercostals. Cilia and mucus clear inhaled particles.",
    structures: [
      { name: "Small airways (bronchioles)", role: "Carry air to the alveoli; held open by surrounding elastic tissue." },
      { name: "Alveoli", role: "Gas-exchange surface and source of elastic recoil." },
      { name: "Mucociliary lining", role: "Traps and moves particles and microbes out of the lung." },
      { name: "Diaphragm", role: "Main muscle of inspiration; loses mechanical advantage when flattened." },
      { name: "Pulmonary capillaries", role: "Exchange gases; low oxygen constricts them and loads the right heart." },
      { name: "Quadriceps and other limb muscles", role: "Endurance and strength for walking, stairs and daily tasks." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Airway abnormalities (bronchitis, bronchiolitis) and alveolar destruction (emphysema) combine in different proportions to cause persistent airflow obstruction [r1]. Inflammation thickens and remodels small airways, goblet cells produce more mucus and cilia work poorly. Destroyed alveolar walls reduce recoil, so airways collapse early on expiration.\n\nThe result is air trapping, a higher work of breathing and mismatched ventilation and blood flow, with low oxygen and, in some people, carbon dioxide retention. Skeletal muscle is affected too: structural changes in limb muscles contribute to exercise intolerance and predict poorer outcomes [r3].",
    structures: [
      { name: "Small airways", effect: "Narrowed by inflammation, remodelling and mucus." },
      { name: "Alveoli", effect: "Walls destroyed, forming large poorly exchanging airspaces." },
      { name: "Diaphragm", effect: "Flattened by hyperinflation and works at a disadvantage." },
      { name: "Pulmonary circulation", effect: "Hypoxic vasoconstriction can lead to pulmonary hypertension and right heart strain." }
    ],
    muscles: [
      { name: "Quadriceps and lower-limb muscles", effect: "Weakness, wasting and reduced oxidative endurance are common and clinically important [r3]." },
      { name: "Inspiratory muscles", effect: "Loaded by hyperinflation and may be weak." },
      { name: "Accessory neck and shoulder muscles", effect: "Recruited at rest or on light effort when breathing work is high." }
    ],
    cellular: [
      { phase: "Irritant exposure", timing: "Years", description: "Smoke and particles injure the airway and alveolar epithelium and recruit inflammatory cells." },
      { phase: "Chronic inflammation", timing: "Years", description: "Neutrophils, macrophages and lymphocytes release proteases and oxidants that damage elastic tissue." },
      { phase: "Remodelling and destruction", timing: "Progressive", description: "Airway walls thicken, mucus glands enlarge, cilia are lost and alveolar walls break down." },
      { phase: "Exacerbation", timing: "Days to weeks", description: "Infection or pollution increases inflammation, mucus and airflow obstruction [r1]." }
    ],
    systems: [
      { system: "Musculoskeletal", effect: "Limb muscle dysfunction, deconditioning and osteoporosis risk (higher with repeated oral corticosteroids) [r1,r3]." },
      { system: "Cardiovascular", effect: "Cardiovascular disease commonly coexists; heart failure and pulmonary embolism can mimic an exacerbation [r1]." },
      { system: "Nervous", effect: "Anxiety and fear of breathlessness amplify the sensation and reduce activity." },
      { system: "Psychological", effect: "Low mood, anxiety and social withdrawal are common and affect participation." },
      { system: "Sleep", effect: "Coexisting sleep apnoea means more overnight desaturation and hypercapnia [r1]." }
    ]
  },

  grading: {
    system: "GOLD spirometric grades of airflow obstruction (post-bronchodilator FEV1 % predicted), used alongside symptom and exacerbation groups (A, B, E)",
    grades: [
      { grade: "GOLD 1 (mild)", description: "FEV1 80% predicted or more (standard GOLD band)." },
      { grade: "GOLD 2 (moderate)", description: "FEV1 50–79% predicted (standard GOLD band)." },
      { grade: "GOLD 3 (severe)", description: "FEV1 30–49% predicted (standard GOLD band)." },
      { grade: "GOLD 4 (very severe)", description: "FEV1 below 30% predicted (standard GOLD band)." },
      { grade: "ABE groups", description: "Groups people by symptoms (mMRC or CAT) and exacerbation history; groups B and E should be recommended for formal pulmonary rehabilitation [r1]." }
    ]
  },

  timeframes: {
    summary: "COPD is lifelong. Healing timeframes do not apply; the phases below describe recovery from an exacerbation followed by a rehabilitation course (typical, not fixed).",
    healing: [
      { phase: "Acute exacerbation", startDay: 0, endDay: 10, description: "Medical treatment, breathlessness control, airway clearance if needed, early gentle mobility." },
      { phase: "Early recovery", startDay: 7, endDay: 42, description: "Walking and function are rebuilt; refer to pulmonary rehabilitation soon after discharge." },
      { phase: "Pulmonary rehabilitation course", startDay: 14, endDay: 98, description: "Supervised exercise and education, often 8–12 weeks [r5]." },
      { phase: "Maintenance", startDay: 84, endDay: 365, description: "Ongoing activity and exercise, because gains fade without it [r6]." }
    ],
    milestones: [
      { label: "Out of bed and walking with help", day: 1, note: "As observations allow" },
      { label: "Start pulmonary rehabilitation", day: 21, note: "Timing varies by service (clinical convention)" },
      { label: "End-of-programme reassessment", day: 80 },
      { label: "Maintenance review", day: 180 }
    ],
    returnToSport: "Return to usual activity, work and hobbies is paced by breathlessness, oxygen needs and fitness rather than by dates. Gains from rehabilitation often fade within 3–6 months if exercise stops [r6]."
  },

  clinicalPresentation: {
    symptoms: ["Breathlessness on exertion that progresses over years", "Chronic cough, with or without sputum", "Recurrent chest infections or flare-ups", "Fatigue and reduced exercise tolerance", "Chest tightness or wheeze"],
    signs: ["Prolonged expiration, pursed-lip breathing", "Hyperinflated or barrel-shaped chest", "Forward-leaning posture with arm support (tripod)", "Accessory muscle use", "Reduced breath sounds, wheeze or crackles", "Muscle wasting; in advanced disease, cyanosis or ankle oedema"]
  },

  assessment: {
    subjective: [
      "Breathlessness grade (mMRC), symptom burden (CAT) and what activities it limits",
      "Exacerbations and admissions in the past year, and the usual sputum amount and colour",
      "Smoking and exposure history; readiness to quit",
      "Inhalers, oxygen prescription, spacer use and inhaler technique",
      "Falls, continence, sleep, mood, weight change and comorbidities (heart disease, osteoporosis, diabetes)",
      "Goals: the tasks the person wants to get back to"
    ],
    observation: ["Respiratory rate, work of breathing, posture and speech length", "Accessory muscle use and paradoxical abdominal or lower-rib movement", "Sputum pots, oxygen device and flow rate, lines on the ward", "Gait and need for an aid"],
    palpation: ["Chest expansion (often reduced)", "Secretions felt as vibration over the chest wall", "Calf swelling or tenderness (screen for DVT during admission)", "Ankle oedema"],
    rangeOfMotion: ["Thoracic extension and rotation", "Shoulder flexion, which may be limited and provoke breathlessness"],
    strength: ["Quadriceps strength (dynamometry or 1RM estimate) [r3]", "Sit-to-stand performance", "Maximal inspiratory pressure if inspiratory weakness is suspected [r7]"],
    neuro: [],
    functional: ["Six-minute walk test or incremental and endurance shuttle walk tests, with oxygen saturation and breathlessness scores [r8]", "Sit-to-stand and daily task observation", "Balance screen in older or frail people"],
    specialTests: [
      { name: "Post-bronchodilator spirometry", purpose: "Confirm airflow obstruction and grade it", procedure: "Forced expiratory manoeuvre before and after bronchodilator, performed by trained staff.", positive: "FEV1/FVC below 0.7 after bronchodilator; borderline values are repeated [r1].", refs: ["r1"] },
      { name: "Six-minute walk test (6MWT)", purpose: "Exercise capacity, desaturation and change over time", procedure: "Walk as far as possible in 6 minutes on a flat course using standardised instructions; do two tests [r8].", positive: "No single cut-off; compare with the person's own baseline and monitor SpO2 and breathlessness.", refs: ["r8"] },
      { name: "Incremental or endurance shuttle walk test", purpose: "Set and track walking intensity", procedure: "Walk a set course at a pace set by audio signals, following the technical standard [r8].", positive: "Level or time reached; used to prescribe and compare.", refs: ["r8"] }
    ],
    clinicalRules: [
      { name: "Rome proposal for exacerbation severity", description: "Grades an exacerbation as mild, moderate or severe using breathlessness (0–10), respiratory rate, heart rate, oxygen saturation and, where available, C-reactive protein, with blood gases when ventilatory support may be needed [r1]." }
    ],
    outcomeMeasures: [
      { name: "mMRC dyspnoea scale", use: "How much breathlessness limits daily activity" },
      { name: "COPD Assessment Test (CAT)", use: "Symptom and health impact" },
      { name: "Chronic Respiratory Questionnaire / St George's Respiratory Questionnaire", use: "Health-related quality of life before and after rehabilitation [r5]" },
      { name: "Borg breathlessness and fatigue (0–10)", use: "Exercise intensity and response" }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "Exclude other causes and look for complications during an exacerbation", findings: "Hyperinflation and flattened diaphragm may show; a normal film does not exclude COPD [r1]." },
      { modality: "CT chest", indication: "Emphysema distribution, bronchiectasis, nodules, or surgical planning", findings: "Emphysema, airway wall thickening or coexisting disease." },
      { modality: "Arterial blood gas", indication: "Severe exacerbation or suspected ventilatory failure [r1]", findings: "Low oxygen, raised carbon dioxide or acidosis." },
      { modality: "ECG, echocardiogram and bloods", indication: "Breathlessness out of proportion, suspected heart disease or infection", findings: "Arrhythmia, ventricular dysfunction, raised inflammatory markers, polycythaemia." }
    ]
  },

  differentials: [
    { name: "Asthma", id: "asthma", distinguishing: "Variable symptoms and airflow limitation, often from a younger age, with atopy and reversibility. The two can coexist." },
    { name: "Heart failure", id: "heart-failure", distinguishing: "Orthopnoea, oedema and raised natriuretic peptide; can mimic or provoke an exacerbation [r1]." },
    { name: "Bronchiectasis", id: "bronchiectasis", distinguishing: "Large daily sputum volume and recurrent infection; CT confirms dilated airways." },
    { name: "Interstitial lung disease", id: "interstitial-lung-disease", distinguishing: "Fine inspiratory crackles and a restrictive pattern on lung function." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, pleuritic pain or leg swelling, especially when the usual exacerbation features are absent [r1]." },
    { name: "Pneumonia", id: "pneumonia", distinguishing: "Fever and new consolidation on imaging [r1]." },
    { name: "Lung cancer", id: "lung-cancer-thoracic-surgery", distinguishing: "Weight loss, haemoptysis or a new persistent cough in a smoker." }
  ],
  redFlags: [
    "Severe or rapidly worsening breathlessness at rest, confusion, drowsiness, cyanosis or falling oxygen saturation: activate the rapid response team or call an ambulance [r1].",
    "Drowsiness, confusion or headache in someone on oxygen may signal carbon dioxide retention: call for urgent medical review (blood gas) and check the oxygen prescription and flow; do not abruptly stop the oxygen [r15].",
    "Sudden pleuritic chest pain with breathlessness: consider pneumothorax or pulmonary embolism and arrange emergency assessment.",
    "Chest pain, new irregular pulse or syncope: stop exercise and arrange urgent cardiac assessment.",
    "Haemoptysis, unexplained weight loss or night sweats: refer for medical review."
  ],

  management: {
    principles: "Aim to reduce symptoms and exacerbations and keep people active. Care combines smoking cessation, vaccination, correct inhaled therapy, pulmonary rehabilitation, self-management with a written action plan, and treatment of comorbidities [r1,r4]. Match the programme to the person's symptoms, exacerbation risk, frailty and goals, and offer centre-based rehabilitation or telerehabilitation [r9].",
    medical: [
      { name: "Smoking cessation support", description: "Offer counselling and medicines to everyone who smokes [r1,r4].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r4"] },
      { name: "Inhaled long-acting bronchodilators, with inhaled corticosteroid for selected people", description: "Choice depends on symptoms, exacerbations and blood eosinophils [r1]. Physiotherapists check inhaler technique and timing around exercise.", evidence: "strong", recommendation: "recommended", refs: ["r1"] },
      { name: "Vaccination", description: "Influenza, pneumococcal, COVID-19, pertussis and zoster according to local guidance [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Controlled oxygen in an exacerbation", description: "Titrate to the prescribed saturation target, usually 88–92% in a COPD exacerbation [r1,r15]; give oxygen if SpO2 is below 88% [r15] and check blood gases for carbon dioxide retention and acidosis in severe exacerbations [r1]. In a prehospital cluster trial, titrated oxygen lowered mortality compared with high-flow oxygen [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r10", "r15"] },
      { name: "Non-invasive ventilation", description: "First-choice ventilatory support for acute hypercapnic respiratory failure; lowers intubation, length of stay and mortality [r1]. Australasian guidance says to consider it (or invasive ventilation) when arterial pH is below 7.35 and PaCO2 above 45 mmHg, with intensive monitoring if pH is below 7.26 [r15].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r15"] },
      { name: "Antibiotics and short courses of oral corticosteroids for exacerbations", description: "Used when indicated; watch for muscle weakness, raised glucose and bone loss with repeated steroid courses [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Lung volume reduction or transplantation", description: "For selected people with advanced disease despite optimal care [r1].", evidence: "moderate", recommendation: "consider", refs: ["r1"] }
    ],
    physio: [
      { name: "Pulmonary rehabilitation (stable COPD and after an exacerbation)", description: "Supervised endurance and resistance training plus education. Strong recommendation in both groups [r9]; it improves breathlessness, fatigue, walking distance and quality of life [r5]. After an exacerbation it improves quality of life and 6MWD and probably reduces readmission [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r5", "r9", "r11"] },
      { name: "Lower-limb strength and endurance training", description: "Exercise training is the most potent treatment for limb muscle dysfunction [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Airway clearance techniques", description: "For people with trouble clearing sputum (active cycle of breathing, positive expiratory pressure, huffing). Safe, with small benefits, from low-quality trials [r12]; not routine for everyone.", evidence: "limited", recommendation: "consider", refs: ["r12"] },
      { name: "Inspiratory muscle training", description: "Improves inspiratory muscle strength [r7,r13]; adding it to pulmonary rehabilitation did not improve walking distance in a meta-analysis of older adults [r7].", evidence: "limited", recommendation: "consider", refs: ["r7", "r13"] },
      { name: "Breathlessness strategies", description: "Pursed-lip breathing, positions that support the arms, pacing and a hand-held fan.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Self-management education and action plan", description: "Recognising exacerbations, when to seek help, inhaler technique and activity planning [r4].", evidence: "moderate", recommendation: "recommended", refs: ["r4"] },
      { name: "Progressive exercise training started early in an acute admission", description: "In a trial of people admitted with chronic respiratory disease (mostly COPD), a six-week progressive programme begun within 48 hours of admission did not reduce readmission, and 12-month mortality was higher in that group [r14]. Keep ward care to mobility, function and breathlessness support; progress training after the acute phase.", evidence: "moderate", recommendation: "not-recommended", refs: ["r14"] }
    ],
    education: [
      "Feeling breathless during exercise is expected and, within your agreed limits, is not damaging your lungs.",
      "Stopping smoking is the most important thing you can do to protect your lungs.",
      "Staying active matters: keep exercising after your rehabilitation course ends, or the gains fade.",
      "Know your usual symptoms and follow your action plan early when they change.",
      "Use your inhalers correctly and ask someone to check your technique regularly."
    ]
  },

  rehab: {
    overview: "Progress by symptoms, observations and function. Exercise at moderate breathlessness (about 3–5 on the 0–10 Borg scale) and use intervals if continuous walking is too hard (clinical convention). Pulmonary rehabilitation normally includes both endurance and resistance work [r5,r9].",
    stages: [
      {
        name: "Ward care during an exacerbation",
        timeframe: "Days 0–7 (typical)",
        goals: ["Ease breathlessness", "Clear secretions if present", "Keep moving and prevent deconditioning", "Plan discharge and refer to pulmonary rehabilitation"],
        precautions: ["Check observations, oxygen prescription and target first", "No progressive exercise training in the acute phase [r14]", "Screen for DVT, PE and heart failure"],
        exercises: [
          { name: "Supported forward-lean positioning", dosage: "As needed", cues: "Rest forearms on thighs or a table; relax shoulders", figure: { pose: "tripod-sit", view: "lateral", props: ["chair"] } },
          { name: "Pursed-lip breathing", dosage: "Several breaths during and after effort", cues: "In through the nose, out slowly through pursed lips", figure: { pose: "ex-pursed-lip", view: "lateral" } },
          { name: "Huff and cough", dosage: "2–3 huffs per cycle, only if sputum present", cues: "Huff from a medium breath, then rest", figure: { pose: "ex-huff", view: "lateral", props: ["chair"] } },
          { name: "Sit-to-stand", dosage: "1–2 × 5, several times a day", cues: "Breathe out as you stand", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Short walks with aid as needed", dosage: "Little and often, to tolerance", cues: "Rest before you are exhausted", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Observations and oxygen requirement stable or improving", "Walks to the toilet and around the ward safely", "Knows the discharge and action plan"]
      },
      {
        name: "Early pulmonary rehabilitation",
        timeframe: "Weeks 1–4 of the course",
        goals: ["Baseline walk test, strength and questionnaires", "Learn to exercise safely with breathlessness", "Build a walking and strength habit"],
        precautions: ["Monitor SpO2 and use prescribed exercise oxygen", "Review comorbidities and falls risk"],
        exercises: [
          { name: "Treadmill or corridor walking", dosage: "10–20 min total, intervals allowed, 2 supervised sessions a week plus home walking", cues: "Aim for moderate breathlessness", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Stationary cycling", dosage: "10–20 min, intervals allowed", cues: "Steady cadence; relax the grip", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Seated knee extension", dosage: "2 × 8–12 at a moderately hard load", cues: "Breathe out on the lift", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Step-ups", dosage: "2 × 8–10 each leg", cues: "Use a rail if needed", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } }
        ],
        progressionCriteria: ["Completes sessions with observations within agreed limits", "Recovers breathlessness to baseline within a few minutes", "Can use pacing and breathing strategies unprompted"]
      },
      {
        name: "Build strength and endurance",
        timeframe: "Weeks 4–12 of the course",
        goals: ["Increase walking distance and leg strength", "Improve confidence with stairs and daily tasks", "Plan maintenance"],
        precautions: ["Ease back during an exacerbation and restart gently"],
        exercises: [
          { name: "Continuous walking", dosage: "20–30 min, progressing time before speed", cues: "Keep a talking-in-short-phrases effort", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand with weight", dosage: "3 × 8–12", cues: "Control the lowering", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair", "dumbbell"] } },
          { name: "Row with band", dosage: "3 × 10–12", cues: "Sit tall; breathe out as you pull", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Arm cycling or light overhead press", dosage: "5–10 min or 2 × 10", cues: "Pause if breathlessness climbs quickly", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } },
          { name: "Inspiratory muscle training (if inspiratory weakness)", dosage: "About 30 breaths twice daily against a threshold load (clinical convention)", cues: "Fast breath in, slow relaxed breath out", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Walk test and questionnaires improved or goals met", "Has a written home and community exercise plan", "Knows the action plan"]
      },
      {
        name: "Long-term maintenance",
        timeframe: "After the course, ongoing",
        goals: ["Keep gains", "Stay socially and physically active", "Manage flare-ups early"],
        precautions: ["Restart at a lower level after an exacerbation"],
        exercises: [
          { name: "Daily walking", dosage: "Accumulate about 30 min on most days as tolerated", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Home strength circuit", dosage: "2 days a week, 2–3 sets", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Balance practice", dosage: "Most days, near a support", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Activity maintained at 3–6 month review", "Re-refer to rehabilitation after a significant exacerbation or decline"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Symptoms stable for usual activity", "SpO2 and heart rate response acceptable for the planned activity (with oxygen if prescribed)", "Knows when to stop and what to do", "Medical clearance for flying, diving or high altitude where relevant"],
    tests: ["Six-minute or shuttle walk test", "Sit-to-stand performance", "Borg breathlessness during the target task"]
  },
  prognosis: "COPD is often progressive, but treatment, stopping smoking and activity change symptoms and risk [r1]. Exacerbations worsen health status and prognosis; long-term outlook after admission for an exacerbation is poor, with reported five-year mortality of about 50% [r1]. Older age, low body mass index, comorbidities and previous admissions are linked to worse outcomes [r1].",
  prevention: ["Never start, or stop, smoking; avoid second-hand and biomass smoke [r2]", "Reduce occupational dust and fume exposure [r2]", "Vaccination to reduce infective exacerbations [r1]", "Stay active and complete pulmonary rehabilitation after an exacerbation [r9]"],
  clinicalPearls: [
    "Ask about the previous 12 months of flare-ups: it shapes the action plan and the urgency of referral.",
    "Check inhaler technique and timing before blaming fitness for breathlessness.",
    "Quadriceps weakness is a treatable target even when lung function cannot change.",
    "New breathlessness without more cough or sputum should prompt a search for heart failure, PE or pneumonia.",
    "Book the rehabilitation referral before discharge."
  ],
  related: ["asthma", "bronchiectasis", "interstitial-lung-disease", "breathing-pattern-disorder", "heart-failure", "acute-respiratory-failure"],

  safety: {
    beforeTreatment: [
      "Read the latest observations, early warning score, oxygen prescription with target range (usually 88–92% in an exacerbation [r1,r15]) and any blood gas.",
      "Check for chest pain, new arrhythmia, DVT or PE signs, pneumothorax and recent results (chest X-ray, ECG).",
      "Ask about drowsiness, confusion, headache and ability to speak in sentences.",
      "Have the reliever inhaler or nebuliser available and confirm lines, NIV settings and infection-control needs.",
      "In anyone at risk of carbon dioxide retention, drive nebulisers with air, not oxygen, or use an inhaler and spacer, keeping nasal oxygen on as prescribed [r15]."
    ],
    stopCriteria: [
      "SpO2 below the exercise limit set for this person: stop, sit, use prescribed oxygen and tell the treating team. Limits vary: 80% is often used to stop walk tests and 85–88% for training (clinical convention; follow local policy).",
      "On the ward, SpO2 persistently below the prescribed target at rest: do not start or continue the session and ask for medical review (clinical convention; follow local policy).",
      "Chest pain, new irregular pulse, dizziness, pallor or cold sweat: stop and seek urgent medical review.",
      "Breathlessness that does not settle with rest and breathing strategies, confusion or drowsiness: activate the rapid response team or call an ambulance."
    ],
    precautions: [
      "Never raise oxygen above the prescription for someone at risk of carbon dioxide retention without medical direction.",
      "If oxygen has caused carbon dioxide retention, do not take it off abruptly, because saturation can fall sharply; titrate back to the 88–92% target [r15].",
      "Pulse oximetry is less accurate than blood gas analysis and may overestimate oxygenation in people with darker skin [r1].",
      "Do not remove or adjust non-invasive ventilation for treatment unless agreed with nursing or medical staff (clinical convention).",
      "Infection-control precautions for airway clearance, which is aerosol-generating (follow local policy).",
      "Avoid head-down postural drainage in breathless people, or those with reflux, raised intracranial pressure or recent surgery.",
      "Take care with positive-pressure devices if there is an undrained pneumothorax or recent haemoptysis."
    ]
  },

  references: [
    { id: "r1", citation: "Agustí A, Celli BR, Criner GJ, et al. Global Initiative for Chronic Obstructive Lung Disease 2023 Report: GOLD Executive Summary. Am J Respir Crit Care Med. 2023;207(7):819-837.", pmid: "36856433", doi: "10.1164/rccm.202301-0106PP", type: "consensus-statement", year: 2023 },
    { id: "r2", citation: "Adeloye D, Song P, Zhu Y, et al. Global, regional, and national prevalence of, and risk factors for, chronic obstructive pulmonary disease (COPD) in 2019: a systematic review and modelling analysis. Lancet Respir Med. 2022;10(5):447-458.", pmid: "35279265", doi: "10.1016/S2213-2600(21)00511-7", type: "systematic-review", year: 2022 },
    { id: "r3", citation: "Maltais F, Decramer M, Casaburi R, et al. An official American Thoracic Society/European Respiratory Society statement: update on limb muscle dysfunction in chronic obstructive pulmonary disease. Am J Respir Crit Care Med. 2014;189(9):e15-62.", pmid: "24787074", doi: "10.1164/rccm.201402-0373ST", type: "consensus-statement", year: 2014 },
    { id: "r4", citation: "Dabscheck E, George J, Hermann K, et al. COPD-X Australian guidelines for the diagnosis and management of chronic obstructive pulmonary disease: 2022 update. Med J Aust. 2022;217(8):415-423.", pmid: "36116098", doi: "10.5694/mja2.51708", type: "clinical-practice-guideline", year: 2022 },
    { id: "r5", citation: "McCarthy B, Casey D, Devane D, et al. Pulmonary rehabilitation for chronic obstructive pulmonary disease. Cochrane Database Syst Rev. 2015;2015(2):CD003793.", pmid: "25705944", doi: "10.1002/14651858.CD003793.pub3", type: "meta-analysis", year: 2015 },
    { id: "r6", citation: "Moy ML. Maintenance Pulmonary Rehabilitation: An Update and Future Directions. Respir Care. 2024;69(6):724-739.", pmid: "38744473", doi: "10.4187/respcare.11609", type: "narrative-review", year: 2024 },
    { id: "r7", citation: "Xie J, Zhu Y, Wang Y, et al. Effects of pulmonary rehabilitation combined with inspiratory muscle training on lung function and exercise capacity in older patients with COPD: a systematic review and meta-analysis. Front Med (Lausanne). 2025;12:1621375.", pmid: "40703265", doi: "10.3389/fmed.2025.1621375", type: "meta-analysis", year: 2025 },
    { id: "r8", citation: "Holland AE, Spruit MA, Troosters T, et al. An official European Respiratory Society/American Thoracic Society technical standard: field walking tests in chronic respiratory disease. Eur Respir J. 2014;44(6):1428-46.", pmid: "25359355", doi: "10.1183/09031936.00150314", type: "consensus-statement", year: 2014 },
    { id: "r9", citation: "Rochester CL, Alison JA, Carlin B, et al. Pulmonary Rehabilitation for Adults with Chronic Respiratory Disease: An Official American Thoracic Society Clinical Practice Guideline. Am J Respir Crit Care Med. 2023;208(4):e7-e26.", pmid: "37581410", doi: "10.1164/rccm.202306-1066ST", type: "clinical-practice-guideline", year: 2023 },
    { id: "r10", citation: "Austin MA, Wills KE, Blizzard L, et al. Effect of high flow oxygen on mortality in chronic obstructive pulmonary disease patients in prehospital setting: randomised controlled trial. BMJ. 2010;341:c5462.", pmid: "20959284", doi: "10.1136/bmj.c5462", type: "rct", year: 2010 },
    { id: "r11", citation: "Weber M, Gimeno-Santos E, Wuyts M, et al. Pulmonary rehabilitation following exacerbations of chronic obstructive pulmonary disease. Cochrane Database Syst Rev. 2026;11(11):CD005305.", pmid: "43042775", doi: "10.1002/14651858.CD005305.pub5", type: "meta-analysis", year: 2026 },
    { id: "r12", citation: "Osadnik CR, McDonald CF, Jones AP, et al. Airway clearance techniques for chronic obstructive pulmonary disease. Cochrane Database Syst Rev. 2012;2012(3):CD008328.", pmid: "22419331", doi: "10.1002/14651858.CD008328.pub2", type: "meta-analysis", year: 2012 },
    { id: "r13", citation: "Beaumont M, Forget P, Couturaud F, et al. Effects of inspiratory muscle training in COPD patients: A systematic review and meta-analysis. Clin Respir J. 2018;12(7):2178-2188.", pmid: "29665262", doi: "10.1111/crj.12905", type: "meta-analysis", year: 2018 },
    { id: "r14", citation: "Greening NJ, Williams JE, Hussain SF, et al. An early rehabilitation intervention to enhance recovery during hospital admission for an exacerbation of chronic respiratory disease: randomised controlled trial. BMJ. 2014;349:g4315.", pmid: "25004917", doi: "10.1136/bmj.g4315", type: "rct", year: 2014 },
    { id: "r15", citation: "Beasley R, Chien J, Douglas J, et al. Thoracic Society of Australia and New Zealand oxygen guidelines for acute oxygen use in adults: 'Swimming between the flags'. Respirology. 2015;20(8):1182-91.", pmid: "26486092", doi: "10.1111/resp.12620", type: "clinical-practice-guideline", year: 2015 }
  ],

  animation: {
    title: "How COPD traps air",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "p", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "p", pose: "walk-heel-strike", root: { x: -90 } },
          { t: 1.4, actor: "p", pose: "walk-push-off", root: { x: -50 } },
          { t: 2.8, actor: "p", pose: "stand", root: { x: -30 } },
          { t: 4, actor: "p", pose: "tripod-stand", root: { x: -30 } },
          { t: 6, actor: "p", pose: "tripod-stand", root: { x: -30 } }
        ],
        highlights: [{ t: [2.8, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Breathlessness creeps up over years, first noticed on walking or stairs." },
          { t: 3, text: "Stopping to lean on the thighs helps the breathing muscles work." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Look inside the chest at the airways, air sacs and diaphragm." }] },
      {
        type: "closeup", label: "In the lungs", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "hide", target: "heart" },
          { t: 0, do: "fade", target: "pulmonaryArteries", to: 0.1 },
          { t: 0, do: "fade", target: "pulmonaryVeins", to: 0.1 },
          { t: 0, do: "camera", at: "carina", zoom: 1.7, dur: 1 },
          { t: 0.3, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Airways" },
          { t: 1.2, do: "constrict", target: "bronchialTree", amount: 0.8, dur: 1.2 },
          { t: 2.2, do: "plug", target: "bronchialTree", at: "rightLowerBronchus", amount: 0.8 },
          { t: 2.4, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Narrowed, mucus-filled" },
          { t: 3.6, do: "camera", zoom: 1, dur: 1 },
          { t: 3.8, do: "dilate", target: "rightUpperLobe", amount: 0.5 },
          { t: 3.8, do: "dilate", target: "leftUpperLobe", amount: 0.5 },
          { t: 4.2, do: "label", target: "leftUpperLobe", text: "Damaged, overinflated airspaces" },
          { t: 5.8, do: "move", target: "diaphragm", dir: "down", amount: 0.45, dur: 1.2 },
          { t: 6.2, do: "label", target: "diaphragm", text: "Flattened diaphragm" }
        ],
        captions: [
          { t: 0, text: "Airways become inflamed, narrowed and clogged with mucus." },
          { t: 3.8, text: "Alveolar walls break down, so the lung loses its spring and air is trapped." },
          { t: 6, text: "The trapped air pushes the diaphragm flat, so each breath costs more effort." }
        ]
      },
      {
        type: "micro", label: "Airway wall", duration: 9, tissue: "airway-wall",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.3, stage: "trigger" }, { t: 2.8, stage: "inflammation" }, { t: 4.3, stage: "mucus-hypersecretion" },
          { t: 5.8, stage: "ciliary-loss" }, { t: 7.3, stage: "remodelling" }
        ],
        captions: [
          { t: 0, text: "Cilia normally sweep a thin layer of mucus out of the airway." },
          { t: 1.3, text: "Smoke and other irritants inflame the lining." },
          { t: 4.3, text: "Extra mucus builds up as cilia are damaged." },
          { t: 7.3, text: "Walls thicken. Rehabilitation trains the muscles and fitness that can still improve." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C7" }
};
