export default {
  id: "bronchiectasis",
  name: "Bronchiectasis",
  shortName: "Bronchiectasis",
  aka: ["non-cystic fibrosis bronchiectasis", "non-CF bronchiectasis", "chronic suppurative lung disease", "widened airways", "dilated bronchi"],
  region: "lungs",
  tissues: ["airway", "lung"],
  onset: "gradual",
  mechanismType: ["infective", "genetic", "autoimmune", "insidious"],
  populations: ["older adults", "women more often than men in UK data", "First Nations children and adults in Australia and New Zealand", "people with previous severe lung infection, immune deficiency, ciliary disorders or inflammatory disease"],
  sports: [],
  urgency: "routine",
  summary: "Permanently widened airways that clear mucus poorly, causing daily cough and sputum and repeated chest infections. Airway clearance and exercise are core treatment.",
  keyFacts: [
    { label: "Course", value: "Long-term, with daily symptoms and flare-ups (exacerbations)" },
    { label: "Key test", value: "Chest CT showing dilated airways, with compatible symptoms" },
    { label: "Core physio", value: "Airway clearance for most adults; pulmonary rehabilitation if exercise capacity is reduced" },
    { label: "Prevalence", value: "About 566 per 100,000 women and 486 per 100,000 men in the UK (2013)" },
    { label: "Ward safety", value: "Check for haemoptysis and infection-control status before airway clearance" }
  ],
  overview: "Bronchiectasis is a chronic lung condition in which some bronchi are permanently widened. It has many underlying causes, including infection, immune deficiency, autoimmune disease, allergy and genetic conditions, and exacerbations and daily symptoms have the largest impact on patients [r1]. The usual features in adults are chronic cough, sputum and repeated exacerbations, and a chest CT scan confirms the diagnosis [r2].\n\nThe disease is often described as a vicious vortex: infection, inflammation, poor mucociliary clearance and lung damage each feed the others [r3,r4]. In about 30–40% of people no cause is found [r3].\n\nPhysiotherapists teach and review airway clearance, run pulmonary rehabilitation, and see people on wards during exacerbations. Both are strong recommendations in the 2025 European Respiratory Society (ERS) guideline: airway clearance for most adults, and rehabilitation for those with impaired exercise capacity [r1].",

  epidemiology: {
    text: "Bronchiectasis is more common than many clinicians expect. In a UK primary care cohort, point prevalence in 2013 was 566.1 per 100,000 women and 485.5 per 100,000 men, having risen each year since 2004, and age-adjusted mortality was more than twice that of the general population [r5]. In Australia and New Zealand, First Nations people and Pacific Islanders have more severe disease and worse outcomes, and Australian First Nations people with bronchiectasis die more than 20 years earlier than other Australians with the condition [r2].",
    riskFactors: {
      intrinsic: [
        "Immune deficiency and primary ciliary dyskinesia [r2]",
        "Connective tissue disease (such as rheumatoid arthritis) and inflammatory bowel disease [r2]",
        "Other airway disease: asthma, COPD and allergic bronchopulmonary aspergillosis [r2]",
        "Recurrent aspiration or reflux (partly modifiable) [r2]"
      ],
      extrinsic: [
        "Previous severe or repeated lower respiratory infection, including tuberculosis (clinical convention)",
        "Tobacco smoke, vaping and second-hand smoke, which should be eliminated (modifiable) [r2]",
        "Air pollution and biomass smoke (modifiable) [r2]",
        "Inhaled foreign body [r2]"
      ]
    }
  },

  mechanism: {
    summary: "An insult such as severe infection, immune or ciliary defect, or inflammatory disease damages the bronchial wall. The widened airway pools mucus, which becomes infected, and the inflammation that follows damages the wall further [r3,r4]. Onset is usually gradual, with a productive cough that has been present for years.",
    sequence: [
      "An underlying problem or a severe infection injures the airway wall or impairs its defences.",
      "Damaged cilia and widened airways let mucus pool.",
      "Bacteria grow in the retained mucus, and some become long-term colonisers.",
      "Neutrophils arrive and release proteases that damage more airway wall [r4].",
      "Daily cough and sputum develop, with flare-ups that need antibiotics.",
      "Repeated cycles spread damage and reduce exercise capacity and quality of life."
    ],
    variants: [
      { name: "Localised", description: "One lobe or segment, for example after pneumonia or an inhaled foreign body (clinical convention)." },
      { name: "Diffuse", description: "Several lobes, more often with immune, ciliary or systemic causes (clinical convention)." },
      { name: "With chronic Pseudomonas aeruginosa infection", description: "Linked to greater risk of hospital admission [r6]; long-term inhaled antibiotics are used in those at high risk of exacerbations [r1]." },
      { name: "Exacerbation", description: "More cough, thicker or more purulent sputum, breathlessness, fatigue, sometimes fever or haemoptysis, usually needing antibiotics (clinical convention)." }
    ]
  },

  anatomy: {
    text: "The trachea divides into main, lobar and segmental bronchi and then into small bronchioles. Cartilage, smooth muscle and elastic tissue support the bronchial walls. The lining carries ciliated cells and goblet cells: mucus traps particles, and beating cilia move it up to the throat, helped by cough. Lower lobe segments drain against gravity when a person is upright.",
    structures: [
      { name: "Bronchi and bronchioles", role: "Conduct air and keep a stable calibre through the breathing cycle." },
      { name: "Mucociliary lining", role: "Traps and carries microbes and debris out of the lung." },
      { name: "Airway wall cartilage and elastic tissue", role: "Stop airways from stretching or collapsing." },
      { name: "Alveoli beyond the airway", role: "Exchange gas; may be under-ventilated behind mucus." },
      { name: "Diaphragm and abdominal wall", role: "Drive inspiration and generate expiratory flow for huff and cough." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Four processes reinforce each other: airway infection, chronic inflammation, mucociliary dysfunction and structural lung damage [r3]. Delayed death and excess necrosis of neutrophils keep inflammation going, and their serine proteases, such as neutrophil elastase, upset the protease and antiprotease balance and contribute to disease progression [r4].\n\nThe wall loses support and dilates. Mucus sits in the dilated segments, airflow obstruction or restriction may develop, and ventilation becomes uneven. Larger blood vessels around damaged airways can bleed, causing haemoptysis (clinical convention).",
    structures: [
      { name: "Bronchial walls", effect: "Weakened, thickened and permanently widened." },
      { name: "Cilia and mucus layer", effect: "Poor clearance with sputum retention [r3]." },
      { name: "Small airways", effect: "Plugging and obstruction beyond the dilated segments (clinical convention)." },
      { name: "Bronchial arteries", effect: "Enlarge with chronic inflammation and may bleed (clinical convention)." }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Reduced power and endurance with inactivity; identified as a treatable trait [r7]." },
      { name: "Inspiratory muscles", effect: "May be weak; a recognised treatable trait [r7]." },
      { name: "Trunk and pelvic floor", effect: "Repeated coughing loads the abdominal wall and pelvic floor; stress urinary incontinence is a recognised comorbidity [r2]." }
    ],
    cellular: [
      { phase: "Initial injury", timing: "Childhood or any age", description: "Infection, immune or ciliary defect or inflammatory disease damages the airway." },
      { phase: "Neutrophil inflammation", timing: "Persistent", description: "Neutrophils release serine proteases that injure the wall and impair clearance [r4]." },
      { phase: "Chronic infection", timing: "Months to years", description: "Bacteria persist in retained mucus and sustain the vicious vortex [r3]." },
      { phase: "Exacerbation", timing: "Days to weeks", description: "A surge in infection or inflammation increases sputum and symptoms and adds damage (clinical convention)." }
    ],
    systems: [
      { system: "Musculoskeletal", effect: "Deconditioning, muscle weakness and fatigue [r7]; chest wall and back pain from coughing (clinical convention)." },
      { system: "Immune", effect: "Sustained neutrophilic inflammation [r4]." },
      { system: "Cardiovascular", effect: "Cardiovascular disease is more common; advanced disease can cause pulmonary hypertension [r2]." },
      { system: "Psychological", effect: "Anxiety and depression are recognised comorbidities [r2]; cough can cause embarrassment and social avoidance (clinical convention)." },
      { system: "Nutrition and sinuses", effect: "Low body mass index and rhinosinusitis are common treatable comorbidities [r2]." }
    ]
  },

  grading: {
    system: "Bronchiectasis Severity Index (BSI), a validated risk score [r6]",
    grades: [
      { grade: "Inputs", description: "Age, body mass index, FEV1, previous admission, exacerbation frequency, breathlessness, Pseudomonas or other chronic infection and number of lobes involved feed the score [r6]." },
      { grade: "Low risk", description: "Lowest score band (usually 0–4 points; standard BSI bands)." },
      { grade: "Intermediate risk", description: "Middle band (usually 5–8 points)." },
      { grade: "High risk", description: "Highest band (usually 9 points or more).", prognosis: "Higher bands have more exacerbations and worse quality of life; the index predicts admission and mortality [r6]." }
    ]
  },

  timeframes: {
    summary: "Bronchiectasis is lifelong in most adults, so tissue healing timeframes do not apply. The phases show a typical exacerbation followed by a rehabilitation course.",
    healing: [
      { phase: "Exacerbation treatment", startDay: 0, endDay: 14, description: "Antibiotics, commonly a 14-day course [r2], with more frequent airway clearance." },
      { phase: "Recovery", startDay: 7, endDay: 42, description: "Sputum and energy move back towards the person's usual level; activity is rebuilt." },
      { phase: "Pulmonary rehabilitation", startDay: 21, endDay: 77, description: "Supervised exercise, often about 8 weeks (clinical convention)." },
      { phase: "Self-management", startDay: 77, endDay: 365, description: "Ongoing daily clearance and activity, with periodic physiotherapy review." }
    ],
    milestones: [
      { label: "Airway clearance started or reviewed", day: 1 },
      { label: "Exacerbation antibiotic course ends", day: 14, note: "Usual length [r2]" },
      { label: "Start pulmonary rehabilitation when recovered", day: 21, note: "Timing varies (clinical convention)" },
      { label: "Airway clearance review", day: 180, note: "About twice a year [r2]" }
    ],
    returnToSport: "People can usually keep working and exercising. Ease back after an exacerbation as symptoms settle; no fixed timeline applies."
  },

  clinicalPresentation: {
    symptoms: ["Chronic productive cough, often daily", "Repeated chest infections needing antibiotics", "Breathlessness and reduced exercise tolerance", "Fatigue", "Haemoptysis in some people", "Chest pain or discomfort, sinus symptoms or urine leakage with coughing"],
    signs: ["Coarse crackles, often over the lower zones", "Wheeze or reduced breath sounds", "Sputum that is mucoid to purulent", "Finger clubbing in some people", "Low body weight in advanced disease"]
  },

  assessment: {
    subjective: [
      "Sputum volume, colour and thickness on a usual day, and how it has changed",
      "Exacerbations, antibiotic courses and admissions in the past 12 months",
      "Current airway clearance: technique, frequency, time taken and what gets in the way",
      "Haemoptysis, chest pain, reflux, sinus symptoms and urine leakage",
      "Inhaled medicines and their order, device cleaning, and sputum culture history",
      "Activity level, work, mood, fatigue and personal goals"
    ],
    observation: ["Respiratory rate, work of breathing, oxygen device and saturation", "Cough strength and effectiveness", "Sputum pot: volume, colour, blood", "Posture and body condition"],
    palpation: ["Chest expansion, symmetry and palpable secretions", "Tenderness over ribs or thoracic spine after prolonged coughing"],
    rangeOfMotion: ["Thoracic extension and rotation", "Shoulder elevation"],
    strength: ["Quadriceps and grip strength, sit-to-stand [r7]", "Inspiratory and expiratory mouth pressures if weakness is suspected", "Pelvic floor screening questions (refer to a pelvic health physiotherapist)"],
    neuro: [],
    functional: ["Six-minute walk test or incremental shuttle walk test with saturation and breathlessness [r8]", "Observation of the person doing their own airway clearance routine"],
    specialTests: [
      { name: "Chest CT", purpose: "Confirm bronchiectasis and show which lobes are affected", procedure: "Multidetector CT with high-resolution reconstruction [r2].", positive: "Dilated bronchi with compatible symptoms [r2].", refs: ["r2"] },
      { name: "Sputum culture", purpose: "Guide antibiotics and infection control", procedure: "Expectorated or induced sample, including mycobacterial culture at least yearly [r2].", positive: "Pathogens such as Pseudomonas aeruginosa or non-tuberculous mycobacteria.", refs: ["r2"] },
      { name: "Six-minute or shuttle walk test", purpose: "Exercise capacity and response to rehabilitation", procedure: "Follow the ERS/ATS technical standard, with two tests for the 6MWT and incremental shuttle walk [r8].", positive: "No single cut-off; compare with the person's own baseline.", refs: ["r8"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Quality of Life – Bronchiectasis (QoL-B) respiratory symptoms score", use: "Daily symptom burden; lower scores predict more exacerbations [r9]" },
      { name: "Leicester Cough Questionnaire", use: "Effect of cough on daily life; used in airway clearance trials [r10]" },
      { name: "St George's Respiratory Questionnaire", use: "Health-related quality of life" },
      { name: "Sputum volume or weight diary", use: "Simple check of clearance and change over time" }
    ],
    imaging: [
      { modality: "CT chest", indication: "Diagnosis and extent [r2]", findings: "Airway dilatation, wall thickening, mucus plugging." },
      { modality: "Chest X-ray", indication: "Acute deterioration", findings: "Consolidation, collapse or pneumothorax; may look near normal in mild disease (clinical convention)." },
      { modality: "Spirometry and oximetry", indication: "Baseline and at least annual review in adults [r2]", findings: "Obstructive, restrictive or normal pattern; low saturation in advanced disease." },
      { modality: "Bloods and sweat test", indication: "Looking for a cause [r2]", findings: "Immunoglobulin deficiency, aspergillus sensitisation, features of cystic fibrosis." }
    ]
  },

  differentials: [
    { name: "Cystic fibrosis", id: "cystic-fibrosis", distinguishing: "Early onset, pancreatic or bowel symptoms, male infertility; sweat chloride and CFTR testing [r2]." },
    { name: "COPD", id: "copd", distinguishing: "Smoking or exposure history with persistent airflow obstruction; the two can coexist [r2]." },
    { name: "Asthma", id: "asthma", distinguishing: "Variable wheeze and reversible obstruction, usually less sputum; may coexist [r2]." },
    { name: "Pneumonia", id: "pneumonia", distinguishing: "Acute illness with new consolidation and fever." },
    { name: "Pulmonary tuberculosis", id: "tuberculosis", distinguishing: "Weeks of cough with night sweats, weight loss or exposure; needs sputum testing and isolation." },
    { name: "Interstitial lung disease", id: "interstitial-lung-disease", distinguishing: "Dry cough, fine crackles and restriction rather than daily sputum." },
    { name: "Lung cancer", id: "lung-cancer-thoracic-surgery", distinguishing: "New haemoptysis or weight loss needs investigation." }
  ],
  redFlags: [
    "Large-volume or repeated fresh haemoptysis, or any bleeding that affects breathing or blood pressure: stop airway clearance, exercise and nebulised saline, keep the person sitting or lying with the bleeding side down if known, give prescribed oxygen and call an ambulance or the rapid response team. A cystic fibrosis consensus defines massive haemoptysis as more than 240 mL in 24 hours, but do not wait for that volume [r11].",
    "Severe breathlessness, falling saturation, confusion or drowsiness: activate the rapid response team or call an ambulance.",
    "Sudden pleuritic pain with breathlessness: consider pneumothorax or pulmonary embolism and arrange emergency assessment.",
    "Fever with systemic illness or failure to respond to oral antibiotics: urgent medical review, as intravenous treatment may be needed [r2].",
    "Unexplained weight loss, night sweats or decline despite treatment: refer for review, including testing for non-tuberculous mycobacteria [r2]."
  ],

  management: {
    principles: "Break the cycle of infection, inflammation and retained mucus, and treat the cause and comorbidities where possible [r1,r2]. Each person needs an individual airway clearance routine, a written exacerbation plan, vaccination, regular activity and review by a team with bronchiectasis expertise [r2].",
    medical: [
      { name: "Antibiotics for exacerbations", description: "Guided by sputum culture; TSANZ advises 14-day courses, intravenous if severe or not responding [r2].", evidence: "moderate", recommendation: "recommended", refs: ["r2"] },
      { name: "Long-term macrolide antibiotics", description: "Strong ERS recommendation for people at high risk of exacerbations [r1]. TSANZ advises specialist advice, an ECG for the QT interval, excluding non-tuberculous mycobacteria and warning about hearing effects first [r2].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r2"] },
      { name: "Long-term inhaled antibiotics", description: "For chronic Pseudomonas infection with high exacerbation risk [r1]. Can cause airway tightening, so timing relative to clearance matters (clinical convention).", evidence: "strong", recommendation: "consider", refs: ["r1"] },
      { name: "Eradication of newly found Pseudomonas", description: "Offered when first detected [r2]; ERS gives a conditional recommendation [r1].", evidence: "limited", recommendation: "consider", refs: ["r1", "r2"] },
      { name: "Brensocatib", description: "An anti-inflammatory tablet. In a phase 3 trial it lowered the annual exacerbation rate compared with placebo (rate ratio 0.79 and 0.81 for two doses) [r12]. Availability varies between countries.", evidence: "moderate", recommendation: "consider", refs: ["r12"] },
      { name: "Mucoactive agents (hypertonic saline, mannitol, carbocisteine)", description: "Not for routine use; a trial in selected people may be reasonable [r1,r2]. A 288-person UK trial found no significant reduction in exacerbations with hypertonic saline or carbocisteine [r13]. Give a bronchodilator first if airways are hyper-responsive [r2]. Supervise a test dose of hypertonic saline or mannitol before home use, checking spirometry, saturation and wheeze (clinical convention).", evidence: "conflicting", recommendation: "consider", refs: ["r1", "r2", "r13"] },
      { name: "Dornase alfa (recombinant human DNase)", description: "Contraindicated in non-CF bronchiectasis [r2]; a trial found more exacerbations and greater FEV1 decline than placebo [r14].", evidence: "moderate", recommendation: "not-recommended", refs: ["r2", "r14"] },
      { name: "Routine inhaled or oral corticosteroids", description: "Not advised unless there is asthma or eosinophilic inflammation [r1,r2].", evidence: "moderate", recommendation: "not-recommended", refs: ["r1", "r2"] },
      { name: "Vaccination and surgery", description: "Vaccinate to national schedules; surgery is only for selected focal disease after expert team review [r2].", evidence: "expert-opinion", recommendation: "consider", refs: ["r2"] }
    ],
    physio: [
      { name: "Individualised airway clearance", description: "Active cycle of breathing, autogenic drainage, positive expiratory pressure (PEP) or oscillating PEP, with positioning as tolerated. Strong ERS recommendation for most adults [r1]. Trials show more sputum during or after treatment, less cough impact, fewer exacerbations and better quality of life [r15], although a 2015 Cochrane review of small trials rated the evidence low [r16].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r15", "r16"] },
      { name: "Regular oscillating PEP routine", description: "In a 20-person crossover trial, twice-daily physiotherapy for 3 months improved cough-related quality of life and walking distance compared with none [r10].", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Choosing between devices and techniques", description: "PEP therapy showed broadly similar effects to other techniques [r17], so choose what the person will keep doing.", evidence: "limited", recommendation: "consider", refs: ["r17"] },
      { name: "Pulmonary rehabilitation and exercise training", description: "Strong ERS recommendation when exercise capacity is impaired [r1], and Australian and New Zealand guidelines also advise offering it [r18]; exercise training improves walking capacity and quality of life in the short term, with low-certainty evidence, and benefits may not last [r19].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r19", "r18"] },
      { name: "Education and self-management", description: "Sputum monitoring, clearance routine, device cleaning and an action plan. Trial evidence for self-management programmes is insufficient, but guidelines support it [r20].", evidence: "limited", recommendation: "recommended", refs: ["r20"] },
      { name: "Inspiratory muscle training", description: "An option when inspiratory weakness is measured [r7]; not a substitute for whole-body exercise.", evidence: "limited", recommendation: "consider", refs: ["r7"] },
      { name: "Routine percussion or head-down drainage for everyone", description: "Not needed for most; head-down positions are poorly tolerated with reflux or severe breathlessness. Use only with a clear reason (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Clearing mucus regularly is part of treatment, even on good days.",
      "Know your usual sputum colour and amount, and act early when they change.",
      "Staying active helps your lungs, fitness and mood.",
      "Clean and dry your devices and nebulisers as instructed to lower infection risk.",
      "Coughing with bladder leakage is common and treatable; please mention it."
    ]
  },

  rehab: {
    overview: "Start with a clearance routine the person can manage, then build fitness. Progress by symptoms, saturation and function. Exercise at moderate breathlessness and fatigue (about 3–5 on the 0–10 Borg scale; clinical convention), and do airway clearance before exercise if sputum limits it.",
    stages: [
      {
        name: "Exacerbation or hospital care",
        timeframe: "Days 0–14 (typical)",
        goals: ["Clear sputum without exhausting the person", "Maintain mobility", "Plan the home routine"],
        precautions: ["Check for haemoptysis, chest pain and pneumothorax first", "Infection-control precautions for coughing and sputum", "Give any prescribed bronchodilator beforehand"],
        exercises: [
          { name: "Active cycle of breathing", dosage: "10–20 min, 1–3 times a day (clinical convention)", cues: "Relaxed breaths, deep breaths with a hold, then huffs", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Huff and cough", dosage: "1–2 huffs per cycle, stop when two cycles are dry (clinical convention)", cues: "Open mouth and throat, as if misting a mirror", figure: { pose: "ex-huff", view: "lateral", props: ["chair"] } },
          { name: "Side-lying drainage position", dosage: "5–10 min per affected side if tolerated", cues: "Affected side uppermost; stay flat or propped, not head-down", figure: { pose: "bed-side", view: "lateral", props: ["hospital-bed"] } },
          { name: "Walking", dosage: "Little and often, 3 or more times a day", cues: "Let movement help loosen sputum", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Observations stable and sputum settling", "Can perform the clearance routine with minimal help", "Walking near the usual level"]
      },
      {
        name: "Establish the home routine",
        timeframe: "Weeks 1–4",
        goals: ["Agree a technique and frequency", "Baseline walk test and questionnaires", "Learn when to step up treatment"],
        precautions: ["Pause PEP devices and seek advice if there is haemoptysis, pneumothorax or recent thoracic or facial surgery (clinical convention)"],
        exercises: [
          { name: "Oscillating PEP with huffing", dosage: "About 10 breaths then 1–2 huffs, repeated for 10–20 min, once or twice daily (clinical convention)", cues: "Steady, slightly active breath out", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } },
          { name: "Active cycle of breathing", dosage: "As above; add on flare-up days", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Brisk walking", dosage: "10–20 min most days", cues: "Talk in short phrases", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2 × 10, daily", cues: "Breathe out as you stand", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Demonstrates the routine correctly", "Keeps a sputum and symptom record", "Stable for exercise"]
      },
      {
        name: "Pulmonary rehabilitation",
        timeframe: "About 8 weeks",
        goals: ["Improve walking capacity and strength", "Build confidence exercising with a cough", "Plan maintenance"],
        precautions: ["Separate or space participants by sputum organisms according to local infection-control policy", "Hold during fever or acute exacerbation and restart at a lower level"],
        exercises: [
          { name: "Treadmill walking", dosage: "20–30 min, 2 supervised sessions a week plus home sessions (clinical convention)", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Stationary cycling", dosage: "15–30 min, intervals if needed", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Squats", dosage: "2–3 × 8–12 at a moderately hard effort", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-ups", dosage: "2–3 × 10 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Band row", dosage: "2–3 × 10–12", cues: "Open the chest", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Walk test or goals improved", "Has a community or home exercise plan", "Knows the exacerbation plan"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Keep clearance and activity going", "Catch exacerbations early", "Review technique regularly"],
        precautions: ["Seek review for new haemoptysis"],
        exercises: [
          { name: "Daily clearance routine", dosage: "Once daily or as agreed; more during flare-ups", figure: { pose: "ex-huff", view: "lateral", props: ["chair"] } },
          { name: "Aerobic activity of choice", dosage: "Aim for about 150 min a week as able (general activity guidance)", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Home strength circuit", dosage: "2 days a week", figure: { pose: "ex-split-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Technique reviewed about twice a year [r2]", "Re-refer to rehabilitation after decline or a severe exacerbation"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Fever settled and exacerbation treated", "No recent significant haemoptysis (clear with the doctor)", "Saturation and breathlessness acceptable for the planned activity"],
    tests: ["Six-minute or shuttle walk test", "Borg breathlessness during the target activity"]
  },
  prognosis: "The course varies widely. Older age, low lung function, low body mass index, previous admission and frequent exacerbations predict higher mortality, and Pseudomonas infection and more extensive disease predict admission [r6]. Frequent symptoms also predict future exacerbations [r9]. Population mortality is higher than average [r5].",
  prevention: ["Timely vaccination to national schedules [r2]", "Early, adequate treatment of childhood and adult chest infections (clinical convention)", "Avoid tobacco smoke, vaping and air pollutants [r2]", "Regular airway clearance and exercise to limit exacerbations [r15]"],
  clinicalPearls: [
    "Watch the person do their routine; small technique faults are common.",
    "Ask about urine leakage and reflux before prescribing head-down positions or strenuous huffing.",
    "Order of treatment usually runs bronchodilator, mucoactive, airway clearance, then inhaled antibiotic (clinical convention).",
    "Symptoms matter even without frequent exacerbations: they predict future flare-ups [r9].",
    "Dornase alfa helps in cystic fibrosis but harms in other bronchiectasis [r14]."
  ],
  related: ["cystic-fibrosis", "copd", "asthma", "pneumonia", "tuberculosis"],

  safety: {
    beforeTreatment: [
      "Check observations, saturation, oxygen prescription and early warning score.",
      "Ask about haemoptysis since the last session (amount, colour), chest pain and new breathlessness.",
      "Check chest imaging for pneumothorax, rib fracture, large effusion or lobar collapse.",
      "Check sputum organisms and isolation requirements, and give prescribed bronchodilator or oxygen.",
      "Ask about recent surgery (chest, head, face, eyes, upper gastrointestinal), reflux, last meal and pregnancy."
    ],
    stopCriteria: [
      "Fresh blood that is more than light streaking: stop airway clearance and inform medical staff urgently (clinical convention; follow local policy).",
      "SpO2 falling below the prescribed target or a sustained drop of about 4% or more that does not recover with rest (clinical convention; follow local policy).",
      "New chest pain, sudden breathlessness, marked wheeze, dizziness or new irregular pulse: stop and get medical review.",
      "Confusion, drowsiness or exhaustion: stop and activate the rapid response team."
    ],
    precautions: [
      "Do not use positive expiratory pressure (PEP) devices or other positive pressure with an untreated pneumothorax (extrapolated from cystic fibrosis consensus [r11]); after haemoptysis, restart airway clearance only with medical agreement (clinical convention; follow local policy).",
      "Hypertonic saline, mannitol and inhaled antibiotics can cause bronchospasm: give the prescribed bronchodilator first, supervise the first dose, and stop for chest tightness, wheeze or falling saturation (clinical convention) [r2].",
      "Fluoroquinolones such as ciprofloxacin raise the risk of tendon injury, more so with older age and corticosteroids: reduce heavy and plyometric loading and stop with tendon pain [r21]. With aminoglycosides, ask about hearing, dizziness and balance (clinical convention).",
      "Check for reflux, recent meals and low bone density before positioning or manual techniques (clinical convention).",
      "Avoid head-down drainage with significant haemoptysis, reflux or aspiration risk, raised intracranial pressure, uncontrolled hypertension, recent oesophageal or head surgery, or severe breathlessness (clinical convention).",
      "Use manual chest techniques cautiously with osteoporosis, rib fracture, bone metastases, low platelets or anticoagulation (clinical convention).",
      "Treat coughing and nebulisers as aerosol-generating: apply local infection-control precautions and avoid cross-infection between patients."
    ]
  },

  references: [
    { id: "r1", citation: "Chalmers JD, Haworth CS, Flume P, et al. European Respiratory Society clinical practice guideline for the management of adult bronchiectasis. Eur Respir J. 2025;66(6).", pmid: "41016738", doi: "10.1183/13993003.01126-2025", type: "clinical-practice-guideline", year: 2025 },
    { id: "r2", citation: "Chang AB, Bell SC, Byrnes CA, et al. Thoracic Society of Australia and New Zealand (TSANZ) position statement on chronic suppurative lung disease and bronchiectasis in children, adolescents and adults in Australia and New Zealand. Respirology. 2023;28(4):339-349.", pmid: "36863703", doi: "10.1111/resp.14479", type: "consensus-statement", year: 2023 },
    { id: "r3", citation: "Perea L, Faner R, Chalmers JD, et al. Pathophysiology and genomics of bronchiectasis. Eur Respir Rev. 2024;33(173).", pmid: "38960613", doi: "10.1183/16000617.0055-2024", type: "narrative-review", year: 2024 },
    { id: "r4", citation: "Chalmers JD, Metersky M, Aliberti S, et al. Neutrophilic inflammation in bronchiectasis. Eur Respir Rev. 2025;34(176).", pmid: "40174958", doi: "10.1183/16000617.0179-2024", type: "narrative-review", year: 2025 },
    { id: "r5", citation: "Quint JK, Millett ER, Joshi M, et al. Changes in the incidence, prevalence and mortality of bronchiectasis in the UK from 2004 to 2013: a population-based cohort study. Eur Respir J. 2016;47(1):186-93.", pmid: "26541539", doi: "10.1183/13993003.01033-2015", type: "cohort", year: 2016 },
    { id: "r6", citation: "Chalmers JD, Goeminne P, Aliberti S, et al. The bronchiectasis severity index. An international derivation and validation study. Am J Respir Crit Care Med. 2014;189(5):576-85.", pmid: "24328736", doi: "10.1164/rccm.201309-1575OC", type: "cohort", year: 2014 },
    { id: "r7", citation: "Watson KE, Lee AL, Dwyer TJ, et al. Applying the treatable traits approach in bronchiectasis-A scoping review of traits, measurements and treatments implemented by allied health professionals and nurses. Respir Med. 2024;222:107503.", pmid: "38141863", doi: "10.1016/j.rmed.2023.107503", type: "narrative-review", year: 2024 },
    { id: "r8", citation: "Holland AE, Spruit MA, Troosters T, et al. An official European Respiratory Society/American Thoracic Society technical standard: field walking tests in chronic respiratory disease. Eur Respir J. 2014;44(6):1428-46.", pmid: "25359355", doi: "10.1183/09031936.00150314", type: "consensus-statement", year: 2014 },
    { id: "r9", citation: "Sibila O, Stobo J, Perea L, et al. Symptoms, risk of future exacerbations, and response to long-term macrolide treatment in bronchiectasis: an observational study. Lancet Respir Med. 2025;13(10):911-920.", pmid: "40885209", doi: "10.1016/S2213-2600(25)00160-2", type: "cohort", year: 2025 },
    { id: "r10", citation: "Murray MP, Pentland JL, Hill AT. A randomised crossover trial of chest physiotherapy in non-cystic fibrosis bronchiectasis. Eur Respir J. 2009;34(5):1086-92.", pmid: "19541717", doi: "10.1183/09031936.00055509", type: "rct", year: 2009 },
    { id: "r11", citation: "Flume PA, Mogayzel PJ, Robinson KA, et al. Cystic fibrosis pulmonary guidelines: pulmonary complications: hemoptysis and pneumothorax. Am J Respir Crit Care Med. 2010;182(3):298-306.", pmid: "20675678", doi: "10.1164/rccm.201002-0157OC", type: "clinical-practice-guideline", year: 2010 },
    { id: "r12", citation: "Chalmers JD, Burgel PR, Daley CL, et al. Phase 3 Trial of the DPP-1 Inhibitor Brensocatib in Bronchiectasis. N Engl J Med. 2025;392(16):1569-1581.", pmid: "40267423", doi: "10.1056/NEJMoa2411664", type: "rct", year: 2025 },
    { id: "r13", citation: "Bradley JM, O'Neill B, McAuley DF, et al. Hypertonic Saline or Carbocisteine in Bronchiectasis. N Engl J Med. 2025;393(16):1565-1577.", pmid: "41020514", doi: "10.1056/NEJMoa2510095", type: "rct", year: 2025 },
    { id: "r14", citation: "O'Donnell AE, Barker AF, Ilowite JS, et al. Treatment of idiopathic bronchiectasis with aerosolized recombinant human DNase I. rhDNase Study Group. Chest. 1998;113(5):1329-34.", pmid: "9596315", doi: "10.1378/chest.113.5.1329", type: "rct", year: 1998 },
    { id: "r15", citation: "Herrero-Cortina B, Lee AL, Oliveira A, et al. European Respiratory Society statement on airway clearance techniques in adults with bronchiectasis. Eur Respir J. 2023;62(1).", pmid: "37142337", doi: "10.1183/13993003.02053-2022", type: "consensus-statement", year: 2023 },
    { id: "r16", citation: "Lee AL, Burge AT, Holland AE. Airway clearance techniques for bronchiectasis. Cochrane Database Syst Rev. 2015;2015(11):CD008351.", pmid: "26591003", doi: "10.1002/14651858.CD008351.pub3", type: "systematic-review", year: 2015 },
    { id: "r17", citation: "Lee AL, Burge AT, Holland AE. Positive expiratory pressure therapy versus other airway clearance techniques for bronchiectasis. Cochrane Database Syst Rev. 2017;9(9):CD011699.", pmid: "28952156", doi: "10.1002/14651858.CD011699.pub2", type: "systematic-review", year: 2017 },
    { id: "r18", citation: "Alison JA, McKeough ZJ, Johnston K, et al. Australian and New Zealand Pulmonary Rehabilitation Guidelines. Respirology. 2017;22(4):800-819.", pmid: "28339144", doi: "10.1111/resp.13025", type: "clinical-practice-guideline", year: 2017 },
    { id: "r19", citation: "Lee AL, Gordon CS, Osadnik CR. Exercise training for bronchiectasis. Cochrane Database Syst Rev. 2021;4(4):CD013110.", pmid: "33822364", doi: "10.1002/14651858.CD013110.pub2", type: "meta-analysis", year: 2021 },
    { id: "r20", citation: "Kelly C, Grundy S, Lynes D, et al. Self-management for bronchiectasis. Cochrane Database Syst Rev. 2018;2(2):CD012528.", pmid: "29411860", doi: "10.1002/14651858.CD012528.pub2", type: "systematic-review", year: 2018 },
    { id: "r21", citation: "Alves C, Mendes D, Marques FB. Fluoroquinolones and the risk of tendon injury: a systematic review and meta-analysis. Eur J Clin Pharmacol. 2019;75(10):1431-1443.", pmid: "31270563", doi: "10.1007/s00228-019-02713-1", type: "meta-analysis", year: 2019 }
  ],

  animation: {
    title: "How bronchiectasis keeps itself going",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "p", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "p", pose: "sit", root: { x: 0 } },
          { t: 1.5, actor: "p", pose: "sit", root: { x: 0 } },
          { t: 2.8, actor: "p", pose: "cough", root: { x: 0 } },
          { t: 4, actor: "p", pose: "cough", root: { x: 0 } },
          { t: 6, actor: "p", pose: "tripod-sit", root: { x: 0 } }
        ],
        props: [{ id: "c", type: "chair" }],
        highlights: [{ t: [2.5, 6], at: "chest" }],
        captions: [
          { t: 0, text: "A wet cough on most days, often for years, is the usual story." },
          { t: 3, text: "Chest infections keep coming back and energy drops." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Look at the airways deep in the lungs." }] },
      {
        type: "closeup", label: "In the lungs", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "hide", target: "heart" },
          { t: 0, do: "fade", target: "pulmonaryArteries", to: 0.1 },
          { t: 0, do: "fade", target: "pulmonaryVeins", to: 0.1 },
          { t: 0, do: "camera", at: "carina", zoom: 1.7, dur: 1 },
          { t: 0.3, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Airways" },
          { t: 1.2, do: "widen", target: "bronchialTree", amount: 0.8 },
          { t: 2.5, do: "plug", target: "bronchialTree", at: "rightLowerBronchus", amount: 0.9 },
          { t: 2.8, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Wide airways holding mucus" },
          { t: 4, do: "inflame", target: "bronchialTree", amount: 0.6 },
          { t: 6.5, do: "clear", target: "bronchialTree", at: "rightLowerBronchus" },
          { t: 6.8, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Clearance moves mucus up" }
        ],
        captions: [
          { t: 0, text: "Some airways become permanently wider than they should be." },
          { t: 2.5, text: "Mucus pools in them, becomes infected and inflames the wall." },
          { t: 6.5, text: "Daily airway clearance helps move the mucus out." }
        ]
      },
      {
        type: "micro", label: "Airway wall", duration: 9, tissue: "airway-wall",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.3, stage: "trigger" }, { t: 2.6, stage: "inflammation" }, { t: 3.9, stage: "mucus-hypersecretion" },
          { t: 5.2, stage: "ciliary-loss" }, { t: 6.5, stage: "dilatation" }, { t: 7.8, stage: "airway-clearance" }
        ],
        captions: [
          { t: 0, text: "Cilia normally sweep mucus and microbes up and out." },
          { t: 1.3, text: "Infection or a defence problem starts inflammation." },
          { t: 3.9, text: "Mucus builds up and cilia are damaged." },
          { t: 6.5, text: "The weakened wall widens, and the cycle continues." },
          { t: 7.8, text: "Clearance removes mucus; the widening itself usually remains in adults." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C8" }
};
