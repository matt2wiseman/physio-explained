export default {
  id: "cystic-fibrosis",
  name: "Cystic fibrosis",
  shortName: "Cystic fibrosis",
  aka: ["CF", "mucoviscidosis", "CFTR-related lung disease", "CF lung disease", "65 roses"],
  region: "lungs",
  tissues: ["lung", "airway", "multiple"],
  onset: "gradual",
  mechanismType: ["genetic", "infective"],
  populations: ["infants identified by newborn screening", "children and adolescents", "adults living with CF", "people not eligible for, or without access to, modulator medicines"],
  sports: [],
  urgency: "routine",
  summary: "An inherited condition causing thick mucus in the lungs and gut. Airway clearance, exercise and modulator medicines sit at the centre of lifelong team care.",
  keyFacts: [
    { label: "Cause", value: "Inherited (autosomal recessive) faults in the CFTR gene" },
    { label: "Course", value: "Lifelong, multi-organ; outlook has improved with CFTR modulators" },
    { label: "Core physio", value: "Airway clearance, inhalation therapy advice, exercise and posture or continence care" },
    { label: "Key test", value: "Sweat chloride and CFTR genetic testing, often after newborn screening" },
    { label: "Safety", value: "Strict infection control: people with CF should not mix closely with each other" }
  ],
  overview: "Cystic fibrosis (CF) is a genetic disease caused by mutations in CFTR, a gene for an ion channel that moves salt and water across the linings of the airways and other organs. It affects many organs, but most illness and death are due to mucus-obstructed lung disease [r1].\n\nThick, dehydrated airway mucus is hard to clear, which leads to chronic infection, inflammation and exacerbations [r2]. Newborn screening and the triple combination CFTR modulator (elexacaftor, tezacaftor and ivacaftor) have changed the outlook for many, but some people are not eligible or cannot access it [r1].\n\nPhysiotherapists work with people with CF from infancy to adulthood: airway clearance, inhaled therapy technique, exercise and physical activity, posture, musculoskeletal pain and continence.",

  epidemiology: {
    text: "CF is a rare disease [r1]. Triple combination modulator therapy is effective for up to 90% of genetically eligible people, while those who are ineligible or lack access still have high unmet need [r1]. Cancer is more common in people with CF than in the general population, so screening is part of adult care [r3].",
    riskFactors: {
      intrinsic: [
        "Two disease-causing CFTR variants, one inherited from each parent (not modifiable) [r1]",
        "Phe508del, the most common variant: nearly 90% of patients carry at least one copy [r4]"
      ],
      extrinsic: [
        "Airway infection with organisms spread between people with CF (modifiable through infection control) [r5]",
        "Tobacco, vaping and other recreational inhalations, which should be strictly avoided (modifiable) [r6]",
        "Low physical activity and poor nutrition, which worsen health (modifiable) [r6,r7]"
      ]
    }
  },

  mechanism: {
    summary: "A faulty or missing CFTR channel leaves the airway surface short of fluid, so mucus is thick and cilia cannot move it [r2]. Infection and inflammation follow and damage the airways over years, while other organs, including the pancreas, gut and sweat glands, are also affected.",
    sequence: [
      "Two faulty copies of the CFTR gene reduce chloride and water movement across linings [r1].",
      "The airway surface becomes dehydrated and mucociliary clearance slows [r2].",
      "Thick mucus plugs small airways.",
      "Bacteria establish long-term infection, and intense inflammation follows [r2].",
      "Exacerbations cause sharp worsening; repeated damage leads to bronchiectasis.",
      "Pancreatic, gut, liver, bone and sinus problems add to the load."
    ],
    variants: [
      { name: "On highly effective modulator therapy", description: "Better respiratory symptom scores and fewer exacerbations [r4]; care is still needed." },
      { name: "Without an effective modulator", description: "Ongoing sputum, infections and progression; full airway treatment remains essential [r1]." },
      { name: "Advanced lung disease", description: "Low lung function, oxygen or ventilatory support, and possible lung transplant assessment [r3]." },
      { name: "Pulmonary exacerbation", description: "More cough and sputum, fatigue, weight loss or falling lung function, needing antibiotics (clinical convention)." }
    ]
  },

  anatomy: {
    text: "The conducting airways are lined by a thin layer of fluid in which cilia beat beneath a mucus blanket. CFTR channels in the lining cells help set the amount of salt and water in that layer. The pancreas, intestine, liver ducts, sweat glands and reproductive tract use the same channel. The chest wall and diaphragm drive breathing and cough.",
    structures: [
      { name: "Airway surface liquid and cilia", role: "Carry mucus and microbes out of the lung." },
      { name: "Small airways", role: "Distribute air to the alveoli; the first to plug." },
      { name: "Pancreas", role: "Supplies digestive enzymes and insulin." },
      { name: "Sweat glands", role: "Reclaim salt; in CF, sweat is salty." },
      { name: "Thoracic spine and rib cage", role: "Allow chest expansion and effective cough." },
      { name: "Pelvic floor", role: "Resists the pressure of repeated coughing." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Dehydrated airway surface liquid impairs mucociliary clearance, so people have difficulty clearing pathogens and develop chronic infection and inflammation [r2]. Mucus plugging, wall destruction and bronchiectasis follow, often marked in the upper lobes (clinical convention).\n\nComplications of advanced airway damage include haemoptysis, from enlarged bronchial arteries, and pneumothorax; both are commonly reported in CF [r2].",
    structures: [
      { name: "Airways", effect: "Plugged, infected, inflamed and eventually permanently dilated." },
      { name: "Bronchial arteries", effect: "Can bleed, causing haemoptysis [r2]." },
      { name: "Lung surface", effect: "Air can leak into the pleural space, causing pneumothorax [r2]." },
      { name: "Pancreas and gut", effect: "Poor digestion, CF-related diabetes and bowel obstruction [r3,r7]." },
      { name: "Liver, bones and kidneys", effect: "Liver disease, bone disease and kidney stones need specialist input [r3]." }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Reduced strength and exercise capacity with illness, poor nutrition and inactivity (clinical convention)." },
      { name: "Trunk and postural muscles", effect: "Increased kyphosis and back or chest pain can develop with chronic cough and low bone density (clinical convention)." },
      { name: "Pelvic floor", effect: "Coughing can cause urinary leakage in children and adults, often not mentioned unless asked (clinical convention)." },
      { name: "Respiratory muscles", effect: "Work harder as obstruction and hyperinflation increase (clinical convention)." }
    ],
    cellular: [
      { phase: "CFTR defect", timing: "From before birth", description: "Ion and fluid transport across epithelium is disrupted [r1]." },
      { phase: "Mucus stasis", timing: "Early childhood onwards", description: "Dehydrated mucus is not cleared [r2]." },
      { phase: "Infection and inflammation", timing: "Chronic", description: "Persistent bacteria and neutrophil-rich inflammation damage airway walls." },
      { phase: "Structural damage", timing: "Years", description: "Bronchiectasis, fibrosis and vessel enlargement (clinical convention)." }
    ],
    systems: [
      { system: "Digestive and endocrine", effect: "Malabsorption and CF-related diabetes affect energy and exercise safety [r3,r7]." },
      { system: "Musculoskeletal", effect: "Low bone density, fractures, joint pain and posture changes [r3]." },
      { system: "Renal and hepatic", effect: "Kidney stones, renal problems and liver disease [r3]." },
      { system: "Psychological", effect: "Treatment burden, anxiety and low mood; psychology support is part of CF care [r3]." },
      { system: "Thermoregulation", effect: "Salty sweat raises the risk of salt depletion in heat and long exercise (clinical convention)." }
    ]
  },

  grading: {
    system: "Lung disease severity by FEV1 % predicted (commonly used bands; clinical convention)",
    grades: [
      { grade: "Mild", description: "FEV1 about 70% predicted or more." },
      { grade: "Moderate", description: "FEV1 about 40–69% predicted." },
      { grade: "Severe", description: "FEV1 below about 40% predicted.", prognosis: "Closer monitoring; transplant discussion may be appropriate." }
    ]
  },

  timeframes: {
    summary: "CF is lifelong, so healing timeframes do not apply. The phases below show a typical pulmonary exacerbation and the return to the usual routine.",
    healing: [
      { phase: "Exacerbation treatment", startDay: 0, endDay: 14, description: "Antibiotics, more frequent airway clearance, nutrition and gentle exercise (duration is a clinical convention)." },
      { phase: "Recovery of function", startDay: 10, endDay: 42, description: "Rebuild exercise tolerance and return to school, study or work." },
      { phase: "Maintenance", startDay: 28, endDay: 365, description: "Daily routine with regular clinic review." }
    ],
    milestones: [
      { label: "Airway clearance stepped up", day: 1 },
      { label: "Exercise resumed at an adjusted level", day: 3, note: "When safe (clinical convention)" },
      { label: "End-of-treatment lung function and walk or exercise check", day: 14 },
      { label: "Annual review", day: 365, note: "Includes exercise testing where available" }
    ],
    returnToSport: "Most people with CF can take part in sport and physical activity, which is encouraged [r6]. Pause or modify during exacerbations, haemoptysis or pneumothorax."
  },

  clinicalPresentation: {
    symptoms: ["Cough, often productive", "Repeated chest infections", "Breathlessness and reduced exercise tolerance", "Sinus symptoms", "Greasy stools, poor weight gain or abdominal pain", "Fatigue"],
    signs: ["Crackles or wheeze", "Finger clubbing", "Low body weight or slow growth", "Hyperinflated chest", "May have few signs on effective modulator therapy"]
  },

  assessment: {
    subjective: [
      "Sputum amount, colour and ease of clearance compared with usual",
      "Current routine: airway clearance, inhaled medicines and their order, exercise, time taken and adherence",
      "Haemoptysis, chest pain, pneumothorax history",
      "Diabetes, blood glucose plan, bone health, liver disease, sinus and reflux symptoms",
      "Urine leakage, musculoskeletal pain and pregnancy",
      "Modulator use, organisms grown, transplant status and personal goals"
    ],
    observation: ["Respiratory rate, work of breathing, saturation and oxygen use", "Cough quality and sputum", "Posture, thoracic kyphosis and body condition", "Lines such as a PICC or implanted port, feeding tubes"],
    palpation: ["Chest expansion and palpable secretions", "Rib and thoracic spine tenderness", "Ankle oedema in advanced disease"],
    rangeOfMotion: ["Thoracic extension and rotation", "Shoulder and hamstring range"],
    strength: ["Quadriceps and grip strength, sit-to-stand", "Trunk and pelvic floor screen", "Respiratory muscle pressures if concerned"],
    neuro: [],
    functional: ["Cardiopulmonary exercise test (Godfrey cycle protocol) with oximetry where possible [r8]", "Field walk or step test when formal testing is unavailable (clinical convention)", "Balance and jumping tasks for bone and function screening (clinical convention)"],
    specialTests: [
      { name: "Godfrey cycle ergometer test", purpose: "Exercise capacity, desaturation and safe exercise prescription", procedure: "Incremental cycle test with oxygen saturation and ventilatory gas exchange, in people aged 10 years and older [r8].", positive: "No pass mark; report peak oxygen uptake and maximal work rate, and note desaturation [r8].", refs: ["r8"] },
      { name: "Spirometry (FEV1)", purpose: "Track lung disease and detect exacerbations", procedure: "Forced expiration with device and infection control per CF clinic policy.", positive: "A fall from the person's recent best (clinical convention).", refs: [] },
      { name: "Sweat chloride and CFTR testing", purpose: "Confirm diagnosis (medical)", procedure: "Performed by accredited laboratories.", positive: "Raised sweat chloride with compatible genetics or features (clinical convention).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Cystic Fibrosis Questionnaire-Revised (CFQ-R)", use: "Health-related quality of life, including a respiratory domain [r4]" },
      { name: "Peak oxygen uptake or maximal work rate", use: "Exercise capacity [r8]" },
      { name: "Sputum diary and Borg breathlessness", use: "Day-to-day response" }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "Acute change, suspected pneumothorax or collapse", findings: "Hyperinflation, bronchiectasis, new collapse or air leak." },
      { modality: "CT chest", indication: "Extent of structural disease, specialist decision", findings: "Bronchiectasis and mucus plugging." },
      { modality: "Sputum or throat swab culture", indication: "Routine and during exacerbations [r3]", findings: "Organisms that guide antibiotics and segregation." },
      { modality: "Glucose tolerance testing, bone density and liver tests", indication: "Scheduled screening [r3]", findings: "CF-related diabetes, low bone density, liver disease." }
    ]
  },

  differentials: [
    { name: "Non-CF bronchiectasis", id: "bronchiectasis", distinguishing: "Normal sweat chloride and CFTR testing; other causes such as immune or ciliary disorders." },
    { name: "Asthma", id: "asthma", distinguishing: "Variable reversible wheeze without pancreatic features; can coexist." },
    { name: "Primary ciliary dyskinesia", distinguishing: "Neonatal breathing problems, chronic ear and sinus disease, sometimes mirrored organs." },
    { name: "Immune deficiency", distinguishing: "Recurrent serious infections at several sites, low immunoglobulins." },
    { name: "Coeliac disease", distinguishing: "Poor growth and bowel symptoms without chronic lung infection." }
  ],
  redFlags: [
    "Coughing up more than streaks of blood: stop the session and contact the CF team at once. Large or ongoing bleeding (massive haemoptysis is defined as more than 240 mL in 24 hours) is an emergency: stop all airway clearance, hypertonic saline and non-invasive ventilation, keep the bleeding side down if known and call an ambulance or the rapid response team [r2].",
    "Sudden chest pain or breathlessness: possible pneumothorax; stop the session and all positive-pressure devices (PEP, intrapulmonary percussive ventilation, non-invasive ventilation) and arrange emergency assessment [r2].",
    "Severe breathlessness, falling saturation, drowsiness or confusion: activate the rapid response team or call an ambulance.",
    "Severe abdominal pain, vomiting or no bowel motions: possible intestinal obstruction, urgent medical review.",
    "Shaky, sweaty or confused during exercise in someone with diabetes: treat hypoglycaemia per their plan and get help."
  ],

  management: {
    principles: "Care is delivered by a specialist multidisciplinary CF team and built around the person's priorities [r6]. It combines modulator therapy where eligible, airway treatments, nutrition, activity and surveillance for complications [r3,r6]. With modulators, treatments may be adjusted, but only with the CF team.",
    medical: [
      { name: "CFTR modulator therapy (elexacaftor, tezacaftor, ivacaftor)", description: "For eligible genotypes. In people aged 12+ with one Phe508del and a minimal-function variant, FEV1 % predicted was 13.8 points higher than placebo at 4 weeks and exacerbations 63% lower over 24 weeks [r4]. Monitor for adverse effects [r6].", evidence: "strong", recommendation: "recommended", refs: ["r4", "r6"] },
      { name: "Dornase alfa", description: "Inhaled mucolytic; improves lung function and probably reduces exacerbations compared with placebo [r9].", evidence: "moderate", recommendation: "recommended", refs: ["r9"] },
      { name: "Nebulised hypertonic saline", description: "Regular use has very uncertain effects on lung function; it appears a useful adjunct to physiotherapy during exacerbations in adults [r10]. Give a bronchodilator first and supervise a test dose with spirometry, saturation and symptoms before home use (clinical convention).", evidence: "very-limited", recommendation: "consider", refs: ["r10"] },
      { name: "Stopping mucoactives in people on triple therapy", description: "In people with well-preserved lung function, 6 weeks without hypertonic saline or dornase alfa did not cause a meaningful difference in lung function, although more people who stopped had an adverse event [r11]; longer-term effects are unknown. This trial did not test stopping airway clearance.", evidence: "limited", recommendation: "consider", refs: ["r11"] },
      { name: "Antibiotics, nutrition and complication care", description: "Treat infection and exacerbations; enzyme and vitamin replacement, high-energy nutrition as needed and diabetes care [r3,r7].", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r7"] },
      { name: "Lung transplant assessment", description: "For selected people with advanced disease [r3].", evidence: "expert-opinion", recommendation: "consider", refs: ["r3"] }
    ],
    physio: [
      { name: "Individualised airway clearance", description: "Techniques raise mucus transport in the short term; long-term effects are unproven and most data predate modulators [r12].", evidence: "limited", recommendation: "recommended", refs: ["r12"] },
      { name: "Choice of technique, including active cycle of breathing", description: "No technique is clearly superior; active cycle of breathing is comparable with others, so match to preference and age [r13].", evidence: "very-limited", recommendation: "consider", refs: ["r13"] },
      { name: "PEP mask as a primary technique", description: "In a 1-year trial, PEP led to fewer exacerbations than high-frequency chest wall oscillation [r14]. Do not use with a pneumothorax [r2].", evidence: "limited", recommendation: "consider", refs: ["r14"] },
      { name: "High-frequency chest wall oscillation as the main technique", description: "Not supported as the primary method by that trial [r14].", evidence: "limited", recommendation: "not-recommended", refs: ["r14"] },
      { name: "Exercise training and physical activity", description: "Programmes of six months or longer likely improve exercise capacity, with little or no effect on lung function or quality of life; adverse events appear rare [r15]. Exercise does not automatically replace airway clearance (clinical convention).", evidence: "moderate", recommendation: "recommended", refs: ["r15", "r6"] },
      { name: "Posture, musculoskeletal and continence care", description: "Thoracic mobility, strength, pain management and pelvic floor training.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Head-down postural drainage as routine", description: "Generally avoided, particularly in infants and anyone with reflux, haemoptysis or breathlessness (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Stay well away from other people with CF (commonly at least 2 metres; follow your clinic's rule), and never share devices [r5].",
      "Do not stop or change inhaled treatments or airway clearance without talking to your CF team.",
      "Activity is good for you: choose things you enjoy.",
      "Replace fluid and salt in hot weather and long exercise, as your team advises.",
      "Report blood in sputum or sudden chest pain straight away."
    ]
  },

  rehab: {
    overview: "Keep a sustainable daily routine and scale it up during exacerbations. Exercise intensity is set from testing where possible, otherwise by moderate to hard effort (Borg about 4–6 of 10; clinical convention). Check saturation and, with diabetes, glucose. With insulin, check glucose before and after exercise, carry fast-acting carbohydrate and watch for low glucose for some hours afterwards (clinical convention).",
    stages: [
      {
        name: "Hospital care for an exacerbation",
        timeframe: "Days 0–14 (typical)",
        goals: ["Clear secretions effectively", "Keep fitness and muscle", "Support sleep, nutrition and mood"],
        precautions: ["One person with CF per room or gym space, with equipment cleaned and local CF infection policy", "Screen for haemoptysis and pneumothorax before each session", "Time sessions away from feeds or meals"],
        exercises: [
          { name: "Active cycle of breathing", dosage: "20–30 min, 2–3 times a day (clinical convention)", cues: "Alternate breathing control, deep breaths and huffs", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "PEP or oscillating PEP with huff", dosage: "About 10 breaths, then huff, repeated for the session", cues: "Steady breaths out, not forced", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } },
          { name: "Stationary cycling in the room", dosage: "15–30 min daily as tolerated", cues: "Use oxygen if prescribed", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sit-to-stand and step-ups", dosage: "2–3 × 10", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Symptoms, saturation and fever improving", "Exercise tolerance returning towards baseline", "Home routine agreed"]
      },
      {
        name: "Re-establish the home routine",
        timeframe: "Weeks 2–6",
        goals: ["Fit airway care into daily life", "Return to school, study or work", "Rebuild aerobic fitness"],
        precautions: ["Review bleeding and pneumothorax history before adding heavy lifting"],
        exercises: [
          { name: "Daily airway clearance", dosage: "Once or twice daily as agreed", figure: { pose: "ex-huff", view: "lateral", props: ["chair"] } },
          { name: "Jogging, cycling or swimming", dosage: "20–30 min, 3 or more days a week", cues: "Pool hygiene per CF advice", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Squats", dosage: "2–3 × 10", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Thoracic extension over a roll", dosage: "10 slow reps daily", figure: { pose: "ex-thoracic-extension", view: "lateral", props: ["foam-roller"] } }
        ],
        progressionCriteria: ["Routine completed most days", "Exercise tolerated without prolonged recovery or desaturation"]
      },
      {
        name: "Long-term fitness and health",
        timeframe: "Ongoing, with annual review",
        goals: ["Keep high activity levels", "Protect bones and posture", "Adapt the routine as treatment and life change"],
        precautions: ["Adjust for pregnancy, diabetes, liver disease with a large spleen, or low bone density"],
        exercises: [
          { name: "Aerobic activity of choice", dosage: "Children aim for about 60 min a day; adults about 150 min a week or more (general activity guidance)", figure: { pose: "run-toe-off", view: "lateral" } },
          { name: "Resistance training", dosage: "2–3 days a week, 8–12 reps", figure: { pose: "ex-rdl", view: "lateral", props: ["dumbbell"] } },
          { name: "Jumping for bone loading", dosage: "Short sets on most days, if bone health allows", figure: { pose: "ex-jump-squat", view: "lateral" } },
          { name: "Pelvic floor training", dosage: "Daily, as taught by a pelvic health physiotherapist", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Exercise capacity maintained on annual testing [r8]", "Goals reviewed with the CF team"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Exacerbation settled", "No current haemoptysis; pneumothorax cleared by the CF doctor", "Saturation acceptable during the planned activity", "Glucose plan in place if diabetic"],
    tests: ["Exercise test with oximetry", "Field walk or step test"]
  },
  prognosis: "Highly effective modulator therapy has improved the outlook, but lung disease still drives most illness and death, and people without access or eligibility remain at higher risk [r1]. Extrapulmonary problems persist and need long-term care [r3].",
  prevention: ["Segregate people with CF and follow infection control to prevent cross-infection [r5]", "Avoid all recreational inhalations, including e-cigarettes [r6]", "Keep physically active [r6]", "Maintain nutrition [r7]"],
  clinicalPearls: [
    "Ask about leakage and pain directly; they shape which airway technique will be done.",
    "Feeling well on a modulator can hide falling fitness: test it.",
    "Check glucose plans before hard or long sessions in CF-related diabetes.",
    "Use one set of equipment per person and clean it between uses.",
    "Negotiate the daily burden: a shorter routine that happens beats a perfect one that does not."
  ],
  related: ["bronchiectasis", "asthma", "pneumonia", "copd"],

  safety: {
    beforeTreatment: [
      "Check organisms, isolation requirements and that no other person with CF shares the space [r5].",
      "Check observations, saturation, oxygen prescription and latest lung function.",
      "Ask about haemoptysis, chest pain, pneumothorax history and new breathlessness [r2].",
      "Check blood glucose and the diabetes plan (insulin raises the risk of hypoglycaemia with exercise), last feed or meal, and reflux (clinical convention).",
      "Check lines or ports, recent surgery, bone density, fractures, liver disease, spleen size and pregnancy."
    ],
    stopCriteria: [
      "Haemoptysis beyond light streaking: stop and inform the CF doctor immediately (clinical convention; follow local policy). Consensus advises that scant bleeding need not stop airway clearance, massive bleeding stops it, and amounts between are decided individually [r2].",
      "Sudden chest pain, breathlessness or one-sided reduced breath sounds: stop, give prescribed oxygen and arrange urgent assessment for pneumothorax.",
      "SpO2 below the prescribed target or below about 90% during exercise without an agreed plan (clinical convention; follow local policy).",
      "Hypoglycaemia symptoms, dizziness, chest pain or new irregular pulse: stop and treat or escalate."
    ],
    precautions: [
      "Massive haemoptysis: no airway clearance, hypertonic saline or non-invasive ventilation. Pneumothorax: no PEP, intrapulmonary percussive ventilation or non-invasive ventilation. Restart, and resume spirometry, lifting or air travel, only when the CF doctor agrees [r2].",
      "Cross-infection: see one person with CF at a time, never pair them in a gym or group, use contact precautions, clean equipment and do not share devices [r5] (details by local policy).",
      "Hypertonic saline, mannitol and inhaled antibiotics can cause bronchospasm: give the bronchodilator first and stop for chest tightness, wheeze or falling saturation (clinical convention).",
      "Fluoroquinolones such as ciprofloxacin raise the risk of tendon injury, more so with older age and corticosteroids: reduce heavy and plyometric loading and stop with tendon pain [r16]. With aminoglycosides, ask about hearing, dizziness and balance (clinical convention).",
      "Do not use head-down drainage with reflux, haemoptysis or severe breathlessness (clinical convention).",
      "Use manual techniques cautiously with low bone density, rib fracture, implanted ports or low platelets (clinical convention).",
      "Avoid contact sport with an enlarged spleen or after some surgery until cleared (clinical convention)."
    ]
  },

  references: [
    { id: "r1", citation: "Mall MA, Burgel PR, Castellani C, et al. Cystic fibrosis. Nat Rev Dis Primers. 2024;10(1):53.", pmid: "39117676", doi: "10.1038/s41572-024-00538-6", type: "narrative-review", year: 2024 },
    { id: "r2", citation: "Flume PA, Mogayzel PJ, Robinson KA, et al. Cystic fibrosis pulmonary guidelines: pulmonary complications: hemoptysis and pneumothorax. Am J Respir Crit Care Med. 2010;182(3):298-306.", pmid: "20675678", doi: "10.1164/rccm.201002-0157OC", type: "clinical-practice-guideline", year: 2010 },
    { id: "r3", citation: "Burgel PR, Southern KW, Addy C, et al. Standards for the care of people with cystic fibrosis (CF); recognising and addressing CF health issues. J Cyst Fibros. 2024;23(2):187-202.", pmid: "38233247", doi: "10.1016/j.jcf.2024.01.005", type: "consensus-statement", year: 2024 },
    { id: "r4", citation: "Middleton PG, Mall MA, Dřevínek P, et al. Elexacaftor-Tezacaftor-Ivacaftor for Cystic Fibrosis with a Single Phe508del Allele. N Engl J Med. 2019;381(19):1809-1819.", pmid: "31697873", doi: "10.1056/NEJMoa1908639", type: "rct", year: 2019 },
    { id: "r5", citation: "Saiman L, Siegel JD, LiPuma JJ, et al. Infection prevention and control guideline for cystic fibrosis: 2013 update. Infect Control Hosp Epidemiol. 2014;35 Suppl 1:S1-S67.", pmid: "25025126", doi: "10.1086/676882", type: "clinical-practice-guideline", year: 2014 },
    { id: "r6", citation: "Southern KW, Addy C, Bell SC, et al. Standards for the care of people with cystic fibrosis; establishing and maintaining health. J Cyst Fibros. 2024;23(1):12-28.", pmid: "38129255", doi: "10.1016/j.jcf.2023.12.002", type: "consensus-statement", year: 2024 },
    { id: "r7", citation: "Wilschanski M, Munck A, Carrion E, et al. ESPEN-ESPGHAN-ECFS guideline on nutrition care for cystic fibrosis. Clin Nutr. 2024;43(2):413-445.", pmid: "38169175", doi: "10.1016/j.clnu.2023.12.017", type: "clinical-practice-guideline", year: 2024 },
    { id: "r8", citation: "Hebestreit H, Arets HG, Aurora P, et al. Statement on Exercise Testing in Cystic Fibrosis. Respiration. 2015;90(4):332-351.", pmid: "26352941", doi: "10.1159/000439057", type: "consensus-statement", year: 2015 },
    { id: "r9", citation: "Yang C, Montgomery M. Dornase alfa for cystic fibrosis. Cochrane Database Syst Rev. 2021;3(3):CD001127.", pmid: "33735508", doi: "10.1002/14651858.CD001127.pub5", type: "meta-analysis", year: 2021 },
    { id: "r10", citation: "Wark P, McDonald VM, Smith S. Nebulised hypertonic saline for cystic fibrosis. Cochrane Database Syst Rev. 2023;6(6):CD001506.", pmid: "37319354", doi: "10.1002/14651858.CD001506.pub5", type: "systematic-review", year: 2023 },
    { id: "r11", citation: "Mayer-Hamblett N, Ratjen F, Russell R, et al. Discontinuation versus continuation of hypertonic saline or dornase alfa in modulator treated people with cystic fibrosis (SIMPLIFY): results from two parallel, multicentre, open-label, randomised, controlled, non-inferiority trials. Lancet Respir Med. 2023;11(4):329-340.", pmid: "36343646", doi: "10.1016/S2213-2600(22)00434-9", type: "rct", year: 2023 },
    { id: "r12", citation: "Warnock L, Gates A. Airway clearance techniques compared to no airway clearance techniques for cystic fibrosis. Cochrane Database Syst Rev. 2023;4(4):CD001401.", pmid: "37042825", doi: "10.1002/14651858.CD001401.pub4", type: "systematic-review", year: 2023 },
    { id: "r13", citation: "Wilson LM, Saldanha IJ, Robinson KA. Active cycle of breathing technique for cystic fibrosis. Cochrane Database Syst Rev. 2023;2(2):CD007862.", pmid: "36727723", doi: "10.1002/14651858.CD007862.pub5", type: "systematic-review", year: 2023 },
    { id: "r14", citation: "McIlwaine MP, Alarie N, Davidson GF, et al. Long-term multicentre randomised controlled study of high frequency chest wall oscillation versus positive expiratory pressure mask in cystic fibrosis. Thorax. 2013;68(8):746-51.", pmid: "23407019", doi: "10.1136/thoraxjnl-2012-202915", type: "rct", year: 2013 },
    { id: "r15", citation: "Radtke T, Smith S, Nevitt SJ, et al. Physical activity and exercise training in cystic fibrosis. Cochrane Database Syst Rev. 2022;8(8):CD002768.", pmid: "35943025", doi: "10.1002/14651858.CD002768.pub5", type: "meta-analysis", year: 2022 },
    { id: "r16", citation: "Alves C, Mendes D, Marques FB. Fluoroquinolones and the risk of tendon injury: a systematic review and meta-analysis. Eur J Clin Pharmacol. 2019;75(10):1431-1443.", pmid: "31270563", doi: "10.1007/s00228-019-02713-1", type: "meta-analysis", year: 2019 }
  ],

  animation: {
    title: "How mucus builds up in cystic fibrosis",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "p", kit: "child" }],
        keyframes: [
          { t: 0, actor: "p", pose: "walk-heel-strike", root: { x: 40 } },
          { t: 1, actor: "p", pose: "walk-push-off", root: { x: 40 } },
          { t: 2.2, actor: "p", pose: "tripod-stand", root: { x: 25 } },
          { t: 3.8, actor: "p", pose: "cough", root: { x: 0 } },
          { t: 6, actor: "p", pose: "cough", root: { x: 0 } }
        ],
        props: [{ id: "c", type: "chair" }],
        highlights: [{ t: [3, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Cystic fibrosis is present from birth, often found by newborn screening." },
          { t: 3, text: "Thick mucus can bring a lingering cough and repeated chest infections." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Look at the airways inside the lungs." }] },
      {
        type: "closeup", label: "In the lungs", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "hide", target: "heart" },
          { t: 0, do: "fade", target: "pulmonaryArteries", to: 0.1 },
          { t: 0, do: "fade", target: "pulmonaryVeins", to: 0.1 },
          { t: 0, do: "camera", at: "carina", zoom: 1.7, dur: 1 },
          { t: 0.8, do: "plug", target: "bronchialTree", at: "rightLowerBronchus", amount: 0.9 },
          { t: 1, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Thick mucus" },
          { t: 2.5, do: "inflame", target: "bronchialTree", amount: 0.6 },
          { t: 2.8, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Plugged, inflamed airways" },
          { t: 4, do: "widen", target: "bronchialTree", amount: 0.6 },
          { t: 6.5, do: "clear", target: "bronchialTree", at: "rightLowerBronchus" },
          { t: 6.8, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Breathing and huffing help clear" }
        ],
        captions: [
          { t: 0, text: "Too little water on the airway surface leaves mucus thick." },
          { t: 2.5, text: "Trapped bacteria cause infection and inflammation that damage the walls." },
          { t: 6.5, text: "Airway clearance and medicines help move the mucus." }
        ]
      },
      {
        type: "micro", label: "Airway wall", duration: 9, tissue: "airway-wall",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.4, stage: "inflammation" }, { t: 2.8, stage: "mucus-hypersecretion" }, { t: 4.2, stage: "mucus-plug" },
          { t: 5.6, stage: "dilatation" }, { t: 7.2, stage: "airway-clearance" }
        ],
        captions: [
          { t: 0, text: "Healthy cilia move a thin, well-hydrated mucus layer." },
          { t: 1.4, text: "Sticky mucus and infection drive inflammation." },
          { t: 4.2, text: "Plugs block small airways." },
          { t: 5.6, text: "Over years the walls weaken and widen." },
          { t: 7.2, text: "Daily clearance reduces the mucus load; it does not cure the gene fault." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C8" }
};
