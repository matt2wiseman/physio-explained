export default {
  id: "influenza-covid-19",
  name: "COVID-19 and influenza",
  shortName: "COVID-19 and flu",
  aka: ["COVID-19", "COVID", "coronavirus", "SARS-CoV-2 infection", "influenza", "flu", "viral pneumonia", "viral respiratory infection"],
  region: "lungs",
  tissues: ["lung", "airway", "immune"],
  onset: "acute",
  mechanismType: ["infective"],
  populations: ["all ages", "older adults", "people with heart, lung, kidney or metabolic disease", "people who are immunocompromised", "pregnant people", "residents of aged care homes"],
  sports: [],
  urgency: "urgent",
  summary: "Viral respiratory infections ranging from a short illness to pneumonia and critical illness. Physiotherapy adds safe positioning, mobility, selective airway care and recovery support.",
  keyFacts: [
    { label: "Typical recovery", value: "Most people with influenza recover within 1 week [r1]; severe COVID-19 or influenza can take months" },
    { label: "Key test", value: "Viral testing (rapid antigen or PCR); SpO2 and breathing rate show severity" },
    { label: "Severity", value: "Severe COVID-19 includes SpO2 below 90% on room air or respiratory rate above 30 [r2]" },
    { label: "Physio priority", value: "Airway clearance only if secretions are a problem; watch for exertional desaturation during mobility [r2]" },
    { label: "Heart risk", value: "Heart attack admissions were about six times higher in the week after confirmed influenza [r3]" }
  ],
  overview: "COVID-19 (caused by SARS-CoV-2) and influenza (influenza A and B viruses) are contagious respiratory infections. Many people have a short illness at home. Some develop viral or secondary bacterial pneumonia, acute respiratory distress syndrome (ARDS) or problems in other organs [r1].\n\nPhysiotherapists meet these conditions on wards, in intensive care and in rehabilitation. Infection control, oxygen monitoring and pacing shape every session. Ongoing symptoms after COVID-19 are covered on the long COVID page.",

  epidemiology: {
    text: "Seasonal influenza causes a substantial disease burden each year, and prevention rests mainly on annual vaccination [r1]. In a meta-analysis, obesity, cardiovascular disease and neuromuscular disease were linked with severe influenza outcomes on low-quality evidence, with very low-quality evidence for other factors [r4]. COVID-19 has caused repeated waves since 2020. In a large English cohort early in the pandemic, death was associated with older age, male sex, deprivation, diabetes, severe asthma and other conditions [r5]; absolute risk has since changed with immunity and treatment.",
    riskFactors: {
      intrinsic: ["Older age", "Heart, lung, kidney, liver, neurological or metabolic disease", "Immune suppression", "Pregnancy", "Obesity (modifiable in part)"],
      extrinsic: ["Not being up to date with vaccination (modifiable)", "Crowded or poorly ventilated spaces", "Close contact with an infected person", "Smoking (modifiable)"]
    }
  },

  mechanism: {
    summary: "Respiratory viruses spread in aerosols and larger droplets [r6]. The virus infects the lining of the airways and sometimes the alveoli, and triggers an immune response. Fever and aches come first; in severe disease, lung inflammation impairs gas exchange days later.",
    sequence: [
      "Virus is inhaled or carried to the nose, mouth or eyes.",
      "It infects airway lining cells and replicates.",
      "Innate immunity produces fever, muscle aches, fatigue and sore throat.",
      "In some people infection and inflammation reach the alveoli.",
      "Fluid and damaged cells impair oxygen transfer, sometimes with few early signs of breathlessness.",
      "Severe cases progress to ARDS, clotting, heart or kidney injury, or secondary bacterial pneumonia.",
      "Recovery follows over days to months, often with weakness after bed rest."
    ],
    variants: [
      { name: "Upper respiratory illness", description: "Cough, sore throat, fever and aches without low oxygen levels." },
      { name: "Viral pneumonia", description: "Lower respiratory involvement, often both lungs." },
      { name: "Secondary bacterial pneumonia", description: "A bacterial infection that follows the virus." },
      { name: "Critical illness", description: "Respiratory failure or ARDS, sepsis or multi-organ dysfunction." }
    ]
  },

  anatomy: {
    text: "Respiratory viruses enter through the nose and throat and travel down the bronchial tree. Gas exchange happens in the alveoli, where the air–blood barrier is thin and easily disturbed by inflammation. The heart, blood vessels, muscles and brain can also be affected.",
    structures: [
      { name: "Airway epithelium", role: "Barrier with cilia that move mucus out of the lungs." },
      { name: "Alveoli and capillaries", role: "Exchange oxygen and carbon dioxide." },
      { name: "Diaphragm and breathing muscles", role: "Generate breathing and cough." },
      { name: "Heart and blood vessels", role: "Deliver oxygenated blood; can be injured or prone to clotting." },
      { name: "Skeletal muscle", role: "Movement and protein store; affected by inflammation and inactivity." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Viral infection damages airway and alveolar lining cells. Inflammation makes capillaries leak, and fluid, cells and debris reduce gas exchange. Much COVID-19 lung involvement behaves as inflammation of the lung tissue rather than sputum-filled consolidation, which is why airway clearance is often not needed [r2].\n\nSevere disease may cause ARDS, with widespread stiff, flooded lungs and marked hypoxaemia.",
    structures: [
      { name: "Alveoli", effect: "Flooding, collapse and, in some people, later scarring." },
      { name: "Airways", effect: "Inflamed, irritable lining with cough." },
      { name: "Heart", effect: "Myocardial infarction [r3], myocarditis, pericarditis and heart failure can follow influenza [r7]." },
      { name: "Blood vessels", effect: "Inflammation and clotting tendency, notably in severe COVID-19." }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Aches; mild-to-severe myositis and rarely rhabdomyolysis with influenza [r7]; rapid wasting in critical illness." },
      { name: "Breathing muscles", effect: "Fatigue under high load; weakness after mechanical ventilation." },
      { name: "Trunk and postural muscles", effect: "Deconditioning with bed rest." }
    ],
    cellular: [
      { phase: "Viral replication", timing: "First days", description: "Virus multiplies in airway cells." },
      { phase: "Immune response", timing: "Days 1–7", description: "Interferons and cytokines cause fever and aches." },
      { phase: "Inflammatory lung injury", timing: "Often after several days in severe cases", description: "Leaky capillaries, immune cell influx and alveolar damage." },
      { phase: "Repair", timing: "Weeks to months", description: "Lining regrows and fluid clears; some people have residual changes." }
    ],
    systems: [
      { system: "Respiratory", effect: "Hypoxaemia, breathlessness, cough and possible ARDS." },
      { system: "Cardiovascular", effect: "Acute cardiac events, myocarditis, clots and autonomic disturbance [r3,r7,r8]." },
      { system: "Nervous", effect: "Delirium, encephalopathy and rarely Guillain–Barré syndrome [r7]." },
      { system: "Musculoskeletal", effect: "Myalgia, weakness and loss of function." },
      { system: "Kidney and metabolic", effect: "Acute kidney injury in severe illness; glucose disturbance." },
      { system: "Psychological", effect: "Anxiety, low mood and effects of isolation." }
    ]
  },

  grading: {
    system: "WHO COVID-19 severity categories for adults, as summarised in physiotherapy recommendations [r2]",
    grades: [
      { grade: "Non-severe", description: "Symptomatic without pneumonia or hypoxia (SpO2 90% or more on room air).", prognosis: "Usually managed at home" },
      { grade: "Severe", description: "Signs of pneumonia plus respiratory rate above 30, severe respiratory distress or SpO2 below 90% on room air.", prognosis: "Needs hospital care" },
      { grade: "Critical", description: "Needs life-sustaining treatment such as ventilation or vasopressors, for example ARDS or septic shock.", prognosis: "Intensive care; long recovery likely" }
    ]
  },

  timeframes: {
    summary: "Uncomplicated illness usually settles within days to two weeks. Severe disease has a much longer recovery measured in weeks to months.",
    healing: [
      { phase: "Acute illness", startDay: 0, endDay: 10, description: "Fever, aches, cough; possible deterioration in the first week or so." },
      { phase: "Early recovery", startDay: 7, endDay: 42, description: "Symptoms ease; gradual return to activity; rehabilitation after admission." },
      { phase: "Longer recovery", startDay: 42, endDay: 180, description: "Persisting fatigue or breathlessness should be reassessed." }
    ],
    milestones: [
      { label: "Influenza: most recover", day: 7, note: "[r1]" },
      { label: "Light daily activity", day: 10, note: "When fever has settled" },
      { label: "Return to work or study", day: 14, note: "Follow current public health and workplace advice" },
      { label: "Review if still symptomatic", day: 28, note: "Screen for long COVID or complications" }
    ],
    returnToSport: "For athletes after COVID-19: with no symptoms, about 3 days without training; with non-cardiopulmonary symptoms, resume once they resolve; with chest pain or tightness, breathlessness, palpitations or fainting, have ECG, troponin and echocardiogram before exercise [r8]. Then build up gradually. The same caution after influenza is a clinical convention."
  },

  clinicalPresentation: {
    symptoms: ["Sudden fever, chills and muscle aches (typical of influenza)", "Cough and sore throat", "Fatigue and headache", "Loss or change of smell or taste (more often COVID-19)", "Breathlessness", "Nausea or diarrhoea in some people"],
    signs: ["Fever and fast heart rate", "Raised respiratory rate", "Low SpO2, sometimes with little breathlessness [r2]", "Crackles if pneumonia is present", "Confusion in older or very unwell people"]
  },

  assessment: {
    subjective: [
      "Day of illness, test result, vaccination and antiviral treatment",
      "Breathlessness, cough, sputum, chest pain and palpitations",
      "Previous function, exercise tolerance and home support",
      "Heart, lung and clot history; anticoagulation",
      "Fatigue pattern, including worsening after exertion",
      "Mood, sleep and concerns"
    ],
    observation: ["Work of breathing, respiratory rate and positioning", "Oxygen device, flow or FiO2 and target range", "Delirium, lines and ventilator settings in ICU"],
    palpation: ["Chest expansion", "Palpable secretions", "Calf swelling or tenderness", "Muscle tenderness"],
    rangeOfMotion: ["Screen shoulders and ankles after ventilation or proning", "Trunk and neck movement for positioning"],
    strength: ["MRC sum score and grip strength after critical illness", "Sit-to-stand ability", "Cough strength"],
    neuro: ["Delirium screen", "Nerve injury screen after proning, especially shoulder and arm", "New weakness or sensory change"],
    functional: ["Bed mobility, transfers and walking with SpO2 and heart rate", "1-minute or 30-second sit-to-stand when stable", "Standing heart rate and blood pressure if dizzy"],
    specialTests: [
      { name: "Exertional oxygen check", purpose: "Detect desaturation that rest values miss.", procedure: "Monitor SpO2, heart rate and breathlessness during a short graded task and through recovery.", positive: "Fall below the target range or slow recovery [r2].", refs: ["r2"] },
      { name: "Chest auscultation", purpose: "Identify consolidation or secretions.", procedure: "Listen to all zones using infection-control precautions.", positive: "Crackles, reduced sounds or secretions; a clear chest does not exclude viral pneumonia.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "WHO Clinical Progression Scale", use: "Tracks illness course and level of care, mainly in research [r9]." },
      { name: "Borg CR10", use: "Breathlessness and effort." },
      { name: "30-second or 1-minute sit-to-stand", use: "Function and exertional response." },
      { name: "ICU Mobility Scale", use: "Mobility in critical care." },
      { name: "Fatigue and quality-of-life questionnaire", use: "Follow-up of recovery." }
    ],
    imaging: [
      { modality: "Viral test (rapid antigen or PCR)", indication: "Suspected infection, especially if it changes treatment or isolation [r10].", findings: "SARS-CoV-2 or influenza detected." },
      { modality: "Chest X-ray or CT", indication: "Hypoxaemia, deterioration or suspected complication.", findings: "Patchy or diffuse opacities, often both sides; consolidation suggests bacterial infection." },
      { modality: "Arterial blood gas and bloods", indication: "Moderate to severe illness.", findings: "Hypoxaemia, inflammatory markers, kidney and clotting changes." },
      { modality: "ECG and troponin", indication: "Chest pain, palpitations or unexplained deterioration.", findings: "Ischaemia, arrhythmia or myocardial injury." }
    ]
  },

  differentials: [
    { name: "Bacterial pneumonia", id: "pneumonia", distinguishing: "Focal consolidation and purulent sputum; may co-exist." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, pleuritic pain or unexplained rise in oxygen need." },
    { name: "Heart failure", id: "heart-failure", distinguishing: "Orthopnoea and oedema." },
    { name: "Myocarditis or pericarditis", id: "myocarditis-pericarditis", distinguishing: "Chest pain, palpitations or new exercise intolerance." },
    { name: "Asthma or COPD flare", id: "asthma", distinguishing: "Wheeze in a person with airway disease; may be triggered by the virus." }
  ],
  redFlags: [
    "SpO2 below the target or below 90% on room air, rising oxygen need or exhaustion: urgent medical review or call an ambulance [r2].",
    "Chest pain, new palpitations or fainting: possible cardiac event; call for emergency help [r1,r3].",
    "Sudden breathlessness, haemoptysis or a swollen calf: possible clot; escalate immediately.",
    "New confusion, stroke signs or ascending weakness: emergency assessment.",
    "Severe muscle pain with dark urine: possible rhabdomyolysis; stop exercise and seek medical review."
  ],

  management: {
    principles: "Protect patients and staff, treat hypoxaemia, and match physiotherapy to the problem present. Use lung-specific techniques when there is retained secretion or volume loss, not automatically. Start gentle activity early, monitor closely during and after, and do not push to exhaustion [r2].",
    medical: [
      { name: "Antiviral medicines", description: "Influenza antivirals are started as soon as possible, especially for high-risk or progressive illness [r1,r10]. COVID-19 antivirals depend on risk and local guidance; nirmatrelvir–ritonavir lowered hospitalisation or death in unvaccinated high-risk outpatients [r11] and interacts with many medicines.", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r10", "r11"] },
      { name: "Dexamethasone for COVID-19 needing oxygen", description: "Lowered 28-day mortality in hospitalised people on oxygen or ventilation, but not in those without respiratory support [r12]. Watch glucose and muscle strength.", evidence: "strong", recommendation: "recommended", refs: ["r12"] },
      { name: "Oxygen and respiratory support", description: "Titrated oxygen, high-flow nasal oxygen, non-invasive or invasive ventilation and, rarely, ECMO.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Vaccination", description: "Annual influenza vaccine is the main prevention [r1]; COVID-19 boosters follow national advice.", evidence: "strong", recommendation: "recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Awake prone positioning (COVID-19 on high-flow oxygen)", description: "Reduced intubation or death at 28 days (40% v 46%) in a meta-trial that enrolled 1126 adults; the mortality difference alone was not clear [r13].", evidence: "moderate", recommendation: "recommended", refs: ["r13"] },
      { name: "Prone positioning in ventilated severe ARDS (team)", description: "Sessions of at least 16 hours lowered 28-day mortality (16.0% v 32.8%) in a trial that predated COVID-19 [r14]. Physiotherapists help with turning, limb positioning and nerve and pressure care.", evidence: "strong", recommendation: "recommended", refs: ["r14"] },
      { name: "Graded mobilisation and rehabilitation", description: "Short bouts with rests, starting in bed for those with high oxygen needs, with monitoring during and after [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Airway clearance when there is retained secretion", description: "For people with consolidation, excess mucus or weak cough. Many techniques can generate aerosols; use airborne precautions [r2].", evidence: "expert-opinion", recommendation: "consider", refs: ["r2"] },
      { name: "Routine airway clearance for dry cough, incentive spirometry or sputum induction", description: "Not indicated: airway clearance is not needed without secretions, there is no evidence for incentive spirometry in COVID-19, and sputum induction should not be done in suspected or confirmed cases [r2].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r2"] },
      { name: "Screening before exercise in recovery", description: "Check for cardiac impairment, post-exertional symptom worsening, exertional desaturation and orthostatic intolerance [r2]. A supervised online exercise and psychological programme modestly improved quality of life in people with ongoing symptoms after hospital discharge [r15]; this does not justify fixed progression where post-exertional symptom worsening is present.", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r15"] }
    ],
    education: [
      "Rest while feverish, then return to activity in steps.",
      "Know the warning signs: worsening breathing, chest pain, fainting or confusion.",
      "If symptoms flare a day or so after activity, ease back and tell your physiotherapist.",
      "Stay home while infectious according to current advice, and keep vaccinations up to date."
    ]
  },

  rehab: {
    overview: "Progress by oxygen needs, vital signs and symptom response over the following day. Typical effort is light to moderate, about Borg 2–4 out of 10 (clinical convention). If activity causes delayed worsening, switch to pacing and see the long COVID page.",
    stages: [
      {
        name: "Acute hospital or ICU care",
        timeframe: "While unwell and on support",
        goals: ["Improve oxygenation", "Prevent complications", "Keep joints, muscles and cognition active"],
        precautions: ["Airborne, droplet and contact precautions", "Stay within prescribed oxygen targets", "Check lines and airway before turning"],
        exercises: [
          { name: "Awake prone or forward positioning", dosage: "As tolerated, repeated through the day; monitor SpO2", cues: "Support with pillows", figure: { pose: "bed-prone", props: ["hospital-bed"] } },
          { name: "Side-lying changes", dosage: "Every 2 hours when unable to move", figure: { pose: "bed-side", props: ["hospital-bed"] } },
          { name: "Relaxed breathing control", dosage: "A few minutes, often", cues: "Slow breaths out, shoulders soft", figure: { pose: "bed-semi", props: ["hospital-bed"] } },
          { name: "Ankle pumps and limb movement", dosage: "10 repetitions, several times daily", figure: { pose: "ex-bed-ankle-pump", props: ["hospital-bed"] } },
          { name: "Edge-of-bed sitting", dosage: "1–10 min as tolerated with assistance", figure: { pose: "bed-edge", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Oxygen need stable or falling", "Recovers quickly after position changes and sitting", "Haemodynamically stable"]
      },
      {
        name: "Ward rehabilitation",
        timeframe: "Days to weeks",
        goals: ["Transfers and walking", "Safe discharge"],
        precautions: ["Short bouts with rest; watch for later deterioration [r2]"],
        exercises: [
          { name: "Sit-to-stand", dosage: "1–3 sets of 3–8 with rests, 2 times daily", figure: { pose: "ex-sit-to-stand", props: ["chair"] } },
          { name: "Walking with aid", dosage: "1–5 min bouts, 3 times daily", figure: { pose: "frame-walk-r", props: ["walking-frame"] } },
          { name: "Marching on the spot", dosage: "2 × 20–60 s", figure: { pose: "ex-march" } },
          { name: "Deep breathing", dosage: "5 breaths, several times daily", figure: { pose: "ex-deep-breathing", props: ["chair"] } }
        ],
        progressionCriteria: ["Walks household distances with SpO2 in target", "Home plan and equipment in place"]
      },
      {
        name: "Home recovery",
        timeframe: "Weeks 1–8",
        goals: ["Return to daily roles", "Rebuild endurance"],
        precautions: ["Screen for post-exertional symptom worsening before increasing [r2]"],
        exercises: [
          { name: "Graded walking", dosage: "Start at an easy 5–10 min, increase only if no next-day setback", figure: { pose: "run-midstance" } },
          { name: "Leg strength", dosage: "2–3 sets of 8–12, 2–3 days a week", figure: { pose: "ex-squat" } },
          { name: "Step-ups", dosage: "1–3 sets of 8 each leg", figure: { pose: "ex-step-up", props: ["step"] } }
        ],
        progressionCriteria: ["Daily activities without setback", "Heart rate and breathlessness recover normally"]
      },
      {
        name: "Return to fitness, work and sport",
        timeframe: "Weeks 4 onwards",
        goals: ["Full activity"],
        precautions: ["Medical clearance after myocarditis, clot or critical illness", "Cardiopulmonary symptoms need cardiac tests before intense exercise [r8]"],
        exercises: [
          { name: "Aerobic training", dosage: "Build towards 150 min a week of moderate activity", figure: { pose: "ex-static-cycle", props: ["static-cycle"] } },
          { name: "Interval walking or cycling", dosage: "Short harder efforts with equal recovery, 2 days a week, if well tolerated", figure: { pose: "ex-treadmill-walk", props: ["treadmill"] } },
          { name: "Whole-body resistance", dosage: "2 days a week, 2–3 sets of 8–12", figure: { pose: "ex-lunge" } }
        ],
        progressionCriteria: ["Pre-illness capacity regained", "No cardiac or post-exertional symptoms"]
      }
    ]
  },

  returnToSport: {
    criteria: ["No fever without medicine", "Daily activity and light exercise without next-day worsening", "No chest pain, palpitations or fainting; if present, cardiac assessment first [r8]", "After myocarditis, cleared by cardiology (at least 1 month of restriction) [r16,r17]", "Medical clearance after severe, cardiac or clotting complications"],
    tests: ["Sit-to-stand or walk test with heart rate and SpO2 recovery"]
  },
  prognosis: "Most people with influenza recover within a week, but complications can be severe or fatal [r1]. Heart attack risk is raised in the week after laboratory-confirmed influenza [r3]. After severe COVID-19 or ARDS, weakness, breathlessness and reduced function can last months, and some people develop long COVID.",
  prevention: ["Annual influenza vaccination [r1]", "COVID-19 vaccination as advised", "Hand hygiene, masks and ventilation during outbreaks", "Staying away from others when unwell"],
  clinicalPearls: [
    "A comfortable-looking patient can still have a low SpO2: measure it.",
    "A dry cough with viral pneumonitis does not call for secretion clearance [r2].",
    "Watch during and after mobility; deterioration can be delayed [r2].",
    "After proning, check shoulders, hands and skin.",
    "Ask about delayed symptom flares before writing an exercise progression."
  ],
  related: ["pneumonia", "long-covid", "acute-respiratory-distress-syndrome", "icu-acquired-weakness", "myocarditis-pericarditis"],

  safety: {
    beforeTreatment: [
      "Infection status, required protective equipment and room",
      "Observations, oxygen support and trend, target SpO2 range",
      "Cardiac, clotting and kidney results; anticoagulation",
      "Lines, airway, delirium and goals of care"
    ],
    stopCriteria: [
      "SpO2 below the prescribed range with slow recovery (targets often 92–96%, or 88–92% with chronic hypercapnia [r2])",
      "Already below the target range before starting: do not begin, or limit to essential tasks such as a commode transfer, and tell the medical team [r2]",
      "Rapid rise in respiratory rate, severe breathlessness or exhaustion (clinical convention; follow local policy)",
      "Chest pain, new arrhythmia, marked blood pressure change or fainting (clinical convention; follow local policy)",
      "New confusion, stroke signs or a suspected clot: stop and call the medical or rapid response team (clinical convention; follow local policy)"
    ],
    precautions: [
      "Follow local airborne, droplet and contact precautions; for suspected or confirmed COVID-19 physiotherapy recommendations advise airborne and contact protection [r2]",
      "Treat cough-producing airway clearance, suctioning, inspiratory muscle training on a ventilator circuit, sputum induction and mobilisation that provokes coughing as possible aerosol sources [r2]",
      "No exercise training with suspected or confirmed myocarditis; guidance advises at least 1 month of restriction, then return guided by cardiology [r16,r17]",
      "Awake prone positioning is not for someone who cannot turn themselves, is haemodynamically unstable or needs urgent intubation; agree it with the medical team (clinical convention)",
      "Use single-patient equipment where possible [r2]",
      "Do not push people to fatigue or symptom flare [r2]",
      "Protect nerves, skin, airway and lines during proning"
    ]
  },

  references: [
    { id: "r1", citation: "Uyeki TM, Hui DS, Zambon M, et al. Influenza. Lancet. 2022;400(10353):693-706.", pmid: "36030813", doi: "10.1016/S0140-6736(22)00982-5", type: "narrative-review", year: 2022 },
    { id: "r2", citation: "Thomas P, Baldwin C, Beach L, et al. Physiotherapy management for COVID-19 in the acute hospital setting and beyond: an update to clinical practice recommendations. J Physiother. 2022;68(1):8-25.", pmid: "34953756", doi: "10.1016/j.jphys.2021.12.012", type: "clinical-practice-guideline", year: 2022 },
    { id: "r3", citation: "Kwong JC, Schwartz KL, Campitelli MA, et al. Acute myocardial infarction after laboratory-confirmed influenza infection. N Engl J Med. 2018;378(4):345-353.", pmid: "29365305", doi: "10.1056/NEJMoa1702090", type: "case-control", year: 2018 },
    { id: "r4", citation: "Mertz D, Kim TH, Johnstone J, et al. Populations at risk for severe or complicated influenza illness: systematic review and meta-analysis. BMJ. 2013;347:f5061.", pmid: "23974637", doi: "10.1136/bmj.f5061", type: "meta-analysis", year: 2013 },
    { id: "r5", citation: "Williamson EJ, Walker AJ, Bhaskaran K, et al. Factors associated with COVID-19-related death using OpenSAFELY. Nature. 2020;584(7821):430-436.", pmid: "32640463", doi: "10.1038/s41586-020-2521-4", type: "cohort", year: 2020 },
    { id: "r6", citation: "Wang CC, Prather KA, Sznitman J, et al. Airborne transmission of respiratory viruses. Science. 2021;373(6558):eabd9149.", pmid: "34446582", doi: "10.1126/science.abd9149", type: "narrative-review", year: 2021 },
    { id: "r7", citation: "Sellers SA, Hagan RS, Hayden FG, et al. The hidden burden of influenza: a review of the extra-pulmonary complications of influenza infection. Influenza Other Respir Viruses. 2017;11(5):372-393.", pmid: "28745014", doi: "10.1111/irv.12470", type: "narrative-review", year: 2017 },
    { id: "r8", citation: "Writing Committee, Gluckman TJ, Bhave NM, et al. 2022 ACC expert consensus decision pathway on cardiovascular sequelae of COVID-19 in adults: myocarditis and other myocardial involvement, post-acute sequelae of SARS-CoV-2 infection, and return to play. J Am Coll Cardiol. 2022;79(17):1717-1756.", pmid: "35307156", doi: "10.1016/j.jacc.2022.02.003", type: "consensus-statement", year: 2022 },
    { id: "r9", citation: "WHO Working Group on the Clinical Characterisation and Management of COVID-19 infection. A minimal common outcome measure set for COVID-19 clinical research. Lancet Infect Dis. 2020;20(8):e192-e197.", pmid: "32539990", doi: "10.1016/S1473-3099(20)30483-7", type: "consensus-statement", year: 2020 },
    { id: "r10", citation: "Uyeki TM, Bernstein HH, Bradley JS, et al. Clinical practice guidelines by the Infectious Diseases Society of America: 2018 update on diagnosis, treatment, chemoprophylaxis, and institutional outbreak management of seasonal influenza. Clin Infect Dis. 2019;68(6):e1-e47.", pmid: "30566567", doi: "10.1093/cid/ciy866", type: "clinical-practice-guideline", year: 2019 },
    { id: "r11", citation: "Hammond J, Leister-Tebbe H, Gardner A, et al. Oral nirmatrelvir for high-risk, nonhospitalized adults with Covid-19. N Engl J Med. 2022;386(15):1397-1408.", pmid: "35172054", doi: "10.1056/NEJMoa2118542", type: "rct", year: 2022 },
    { id: "r12", citation: "RECOVERY Collaborative Group, Horby P, Lim WS, et al. Dexamethasone in hospitalized patients with Covid-19. N Engl J Med. 2021;384(8):693-704.", pmid: "32678530", doi: "10.1056/NEJMoa2021436", type: "rct", year: 2021 },
    { id: "r13", citation: "Ehrmann S, Li J, Ibarra-Estrada M, et al. Awake prone positioning for COVID-19 acute hypoxaemic respiratory failure: a randomised, controlled, multinational, open-label meta-trial. Lancet Respir Med. 2021;9(12):1387-1395.", pmid: "34425070", doi: "10.1016/S2213-2600(21)00356-8", type: "rct", year: 2021 },
    { id: "r14", citation: "Guérin C, Reignier J, Richard JC, et al. Prone positioning in severe acute respiratory distress syndrome. N Engl J Med. 2013;368(23):2159-68.", pmid: "23688302", doi: "10.1056/NEJMoa1214103", type: "rct", year: 2013 },
    { id: "r15", citation: "McGregor G, Sandhu H, Bruce J, et al. Clinical effectiveness of an online supervised group physical and mental health rehabilitation programme for adults with post-covid-19 condition (REGAIN study): multicentre randomised controlled trial. BMJ. 2024;384:e076506.", pmid: "38325873", doi: "10.1136/bmj-2023-076506", type: "rct", year: 2024 },
    { id: "r16", citation: "Schulz-Menger J, Collini V, Gröschel J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J. 2025;46(40):3952-4041.", pmid: "40878297", doi: "10.1093/eurheartj/ehaf192", type: "clinical-practice-guideline", year: 2025 },
    { id: "r17", citation: "Hayat A, Tuiskunen Bäck A. New European Society of Cardiology guidelines covering the spectrum of myocarditis and pericardial disease [in Swedish]. Lakartidningen. 2026;123:25167.", pmid: "42026924", type: "narrative-review", year: 2026 }
  ],

  animation: {
    title: "How a respiratory virus affects the lungs",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6.5, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "head-hold" },
          { t: 1.8, pose: "cough" },
          { t: 3.0, pose: "tripod-sit" },
          { t: 4.2, pose: "cough" },
          { t: 6.0, pose: "tripod-sit" }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.6, 6.5], at: "chest" }],
        captions: [
          { t: 0, text: "Illness often starts quickly with fever, headache, aches and fatigue." },
          { t: 1.8, text: "A cough develops; the person is infectious to others." },
          { t: 3.8, text: "Most recover, but some become breathless or have low oxygen levels days later." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Into the airways and air sacs." }] },
      {
        type: "closeup", label: "Inside the lungs", duration: 10, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "breathe", target: "leftLowerLobe" },
          { t: 0.8, do: "inflame", target: "bronchialTree", amount: 0.6 },
          { t: 1.0, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Inflamed airways" },
          { t: 3.0, do: "oedema", target: "rightLowerLobe", amount: 0.7, dur: 1.5 },
          { t: 3.6, do: "oedema", target: "leftLowerLobe", amount: 0.7, dur: 1.5 },
          { t: 4.2, do: "label", target: "rightLowerLobe", at: "rightCostophrenicAngle", text: "Viral pneumonia" },
          { t: 6.2, do: "oedema", target: "rightUpperLobe", amount: 0.4, dur: 1.2 },
          { t: 6.7, do: "unhighlight", target: "diaphragm", at: 0.05 },
          { t: 6.8, do: "label", target: "diaphragm", text: "Works harder" },
          { t: 8.4, do: "highlight", target: "heart" },
          { t: 8.6, do: "label", target: "heart", text: "Can be affected" }
        ],
        captions: [
          { t: 0, text: "The virus first infects the lining of the nose, throat and airways." },
          { t: 3.0, text: "In severe illness the air sacs in both lungs fill with fluid." },
          { t: 6.2, text: "Widespread involvement lowers oxygen and stiffens the lungs." },
          { t: 8.4, text: "The heart, blood vessels and muscles can be affected too." }
        ]
      },
      {
        type: "micro", label: "In the air sacs", duration: 9, tissue: "alveolus",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.4, stage: "infection" }, { t: 3.0, stage: "oedema" },
          { t: 4.6, stage: "surfactant-loss" }, { t: 6.2, stage: "recruitment" }, { t: 7.6, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Healthy air sacs stay open and pass oxygen to the blood." },
          { t: 1.4, text: "Virus infects lining cells and immune cells respond." },
          { t: 3.0, text: "Capillaries leak and fluid thickens the air–blood barrier." },
          { t: 4.6, text: "Surfactant is disrupted and sacs tend to collapse." },
          { t: 6.2, text: "Oxygen support and positioning help recruit sacs while the body heals." },
          { t: 7.6, text: "Repair takes weeks, and strength often lags behind." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C9" }
};
