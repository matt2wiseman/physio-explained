export default {
  id: "tuberculosis",
  name: "Pulmonary tuberculosis",
  shortName: "Tuberculosis",
  aka: ["TB", "pulmonary TB", "post-tuberculosis lung disease"],
  region: "lungs",
  tissues: ["lung"],
  onset: "gradual",
  mechanismType: ["infective"],
  populations: ["people born in or returning from high-incidence countries", "Aboriginal and Torres Strait Islander people", "people with HIV or other immunosuppression", "household and close contacts of infectious cases"],
  sports: [],
  urgency: "urgent",
  summary: "An airborne bacterial lung infection, curable with months of combined antibiotics. Physiotherapy comes with airborne precautions, and helps with recovery and lasting lung damage.",
  keyFacts: [
    { label: "Spread", value: "Airborne; only active lung (or airway) disease is usually contagious" },
    { label: "Treatment", value: "Several antibiotics for months; stopping early risks relapse and resistance" },
    { label: "Infection control", value: "Airborne room and fit-tested P2/N95 respirator until the TB team lifts precautions" },
    { label: "After cure", value: "Many survivors have lasting lung function impairment" },
    { label: "Alarm", value: "Coughing up more than streaks of blood: emergency care" }
  ],
  overview: "Tuberculosis (TB) is caused by Mycobacterium tuberculosis. It can stay dormant (latent infection, not contagious) or become active disease with cough, fever, night sweats and weight loss. Only active pulmonary TB is contagious [r1].\n\nMost people are cured with a course of several antibiotics supervised by a TB service. Drug-resistant TB needs different regimens.\n\nPhysiotherapy has two roles: safe mobility and breathing care during illness, under airborne precautions, and rehabilitation for post-tuberculosis lung disease, the breathlessness and reduced fitness that can persist after cure.",

  epidemiology: {
    text: "TB is one of the leading causes of death worldwide [r2]. Australia has a low incidence, about 6 notifications per 100,000 people in 2019–2020, and its TB program is guided by a national strategic plan for elimination and equity [r3]; about 90% were in people born overseas, and Aboriginal and Torres Strait Islander people had rates about four times higher than Australian-born non-Indigenous people [r4].",
    riskFactors: {
      intrinsic: [
        "HIV or other immunosuppression, including TNF inhibitors and long-term corticosteroids (clinical convention)",
        "Diabetes (clinical convention)",
        "Very young or older age (clinical convention)",
        "Malnutrition (modifiable) (clinical convention)"
      ],
      extrinsic: [
        "Close or prolonged contact with infectious TB (clinical convention)",
        "Living or working in high-incidence, crowded or poorly ventilated places (clinical convention)",
        "Smoking and heavy alcohol use (modifiable) (clinical convention)",
        "Delayed diagnosis and treatment, which also increases spread (clinical convention)"
      ]
    }
  },

  mechanism: {
    summary: "A person with active lung TB releases tiny airborne particles by coughing, speaking or sneezing. Another person inhales them into the alveoli. The immune system often walls the bacteria off in granulomas; if it fails, or later weakens, the disease becomes active.",
    sequence: [
      "Infectious particles are breathed deep into the lung.",
      "Immune cells take up the bacteria, and granulomas can contain them [r1].",
      "Most infections stay contained as latent infection [r1].",
      "Reactivation or early progression causes inflammation and tissue death.",
      "Cavities may open into airways, and coughing spreads the bacteria.",
      "Healing leaves scarring, and sometimes bronchiectasis or lost lung volume."
    ],
    variants: [
      { name: "Latent infection", description: "No symptoms and not contagious; preventive treatment can be offered [r5]." },
      { name: "Active drug-susceptible TB", description: "Treated with first-line drugs [r6]." },
      { name: "Drug-resistant TB", description: "Rifampicin- or multidrug-resistant disease needs other regimens [r7]." },
      { name: "Extrapulmonary TB", description: "Pleura, lymph nodes, spine and other sites; spinal TB changes what loading is safe (clinical convention)." },
      { name: "Post-TB lung disease", description: "Lasting symptoms or impairment after treatment [r8]." }
    ]
  },

  anatomy: {
    text: "The upper lobes and the upper part of the lower lobes are common sites in adults (clinical convention). Airways carry air to the alveoli, the pleura lines the lungs and chest wall, and bronchial arteries supply the airway walls and can bleed heavily when damaged.",
    structures: [
      { name: "Upper lobes", role: "Common site of adult disease and cavities." },
      { name: "Alveoli", role: "Where inhaled bacteria first settle." },
      { name: "Hilar lymph nodes", role: "Drain the lung and can enlarge, especially in children." },
      { name: "Bronchial arteries", role: "Source of most significant haemoptysis." },
      { name: "Pleura", role: "May develop effusion." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Granulomas with central caseous (cheese-like) necrosis can liquefy and drain, leaving cavities. Healing by fibrosis can distort airways and shrink lobes. After cure, spirometry may show obstructive, restrictive or mixed patterns, or be normal despite symptoms [r8].",
    structures: [
      { name: "Lung tissue", effect: "Consolidation, cavitation and later fibrosis." },
      { name: "Airways", effect: "Narrowing or bronchiectasis after healing [r8]." },
      { name: "Blood vessels", effect: "Erosion can cause haemoptysis (clinical convention)." },
      { name: "Pleura", effect: "Effusion or thickening that limits expansion (clinical convention)." }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Wasting from weight loss, inflammation and inactivity (clinical convention)." },
      { name: "Respiratory muscles", effect: "Work harder with reduced lung volume or obstruction (clinical convention)." }
    ],
    cellular: [
      { phase: "Infection and containment", timing: "Weeks", description: "Granulomas contain the bacteria [r1]." },
      { phase: "Active disease", timing: "Months to years after infection", description: "Caseous necrosis and cavitation allow bacteria to multiply and spread (clinical convention)." },
      { phase: "Treatment and repair", timing: "Months", description: "Bacterial numbers fall; fibrosis replaces damaged tissue (clinical convention)." }
    ],
    systems: [
      { system: "General", effect: "Fever, night sweats, weight loss and fatigue [r1]." },
      { system: "Psychological", effect: "Mental health disorders were the most common TB-related disability in a meta-analysis (pooled about 23%) [r9]." },
      { system: "Musculoskeletal and sensory", effect: "Musculoskeletal, hearing and visual impairments are also reported [r9]." },
      { system: "Liver and nerves", effect: "Treatment can injure the liver [r10]; some drugs can affect nerves and vision (clinical convention)." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Drug treatment usually runs about 6 months for drug-susceptible TB; selected people can have a 4-month regimen [r11]. Lung recovery continues afterwards and some damage is permanent.",
    healing: [
      { phase: "Early intensive treatment", startDay: 0, endDay: 60, description: "Symptoms usually start to settle; precautions are reviewed by the TB team (clinical convention)." },
      { phase: "Continuation treatment", startDay: 60, endDay: 180, description: "Finish the course; monitor adherence and side effects (clinical convention)." },
      { phase: "After treatment", startDay: 180, endDay: 540, description: "Assess for post-TB lung disease and rehabilitate (clinical convention)." }
    ],
    milestones: [
      { label: "Precautions lifted when the TB team confirms not infectious", day: 30, note: "Needs sputum results and clinical improvement, not just days on treatment [r12]" },
      { label: "End of standard 6-month course", day: 180, note: "4 months for some regimens [r11]" },
      { label: "Post-treatment lung function and fitness check", day: 200 }
    ],
    returnToSport: "Exercise within your own room can start while unwell if medically stable. Group, gym or team sport waits until the TB service confirms you are no longer infectious, then builds gradually."
  },

  clinicalPresentation: {
    symptoms: ["Cough for more than 2–3 weeks, sometimes with blood", "Fever and night sweats", "Unintentional weight loss", "Fatigue and breathlessness", "Chest pain"],
    signs: ["Weight loss and wasting", "Crackles or reduced breath sounds", "Signs of pleural effusion", "Sometimes few chest signs despite disease"]
  },

  assessment: {
    subjective: [
      "Infectious status today and precautions in place (ask before entering)",
      "Cough, sputum, any blood, fever, weight and fatigue",
      "Drug regimen, adherence and side effects: nausea, jaundice, numbness, vision, hearing, joint or tendon pain",
      "HIV, diabetes, smoking, alcohol, nutrition",
      "Mood, stigma, isolation, work, housing and goals"
    ],
    observation: ["Respiratory rate, saturation, temperature", "Work of breathing and body condition", "Jaundice, rash, gait and balance"],
    palpation: ["Chest expansion", "Calf tenderness", "Spinal tenderness if back pain"],
    rangeOfMotion: ["Thoracic and shoulder range", "Painful joints or tendons on treatment"],
    strength: ["Sit-to-stand", "Grip and quadriceps strength"],
    neuro: ["Sensation and reflexes in feet if numbness", "Lower limb neurological screen if back pain (spinal TB)"],
    functional: ["Six-minute walk test with oximetry once infection control allows [r13]", "Sit-to-stand test in the room", "Daily activities"],
    specialTests: [
      { name: "Sputum molecular test (Xpert MTB/RIF Ultra)", purpose: "Diagnose TB and rifampicin resistance", procedure: "Sputum collected under airborne precautions by trained staff.", positive: "Summary sensitivity 90.7% and specificity 94.8% against culture for pulmonary TB [r14].", refs: ["r14"] },
      { name: "Sputum smear and culture", purpose: "Confirm, test susceptibility and track response", procedure: "Serial samples arranged by the TB service.", positive: "Mycobacterium tuberculosis grown.", refs: ["r6"] },
      { name: "Test for latent infection", purpose: "Identify infection without disease", procedure: "Tuberculin skin test or interferon-gamma release assay, after excluding active disease.", positive: "Positive result does not by itself show active TB.", refs: ["r5"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Six-minute or incremental shuttle walk", use: "Exercise capacity before and after rehabilitation [r13][r15]" },
      { name: "St George's Respiratory Questionnaire", use: "Quality of life [r15]" },
      { name: "mMRC dyspnoea scale", use: "Breathlessness in daily life" },
      { name: "Depression and anxiety screen", use: "Mood and need for referral" }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "Suspected active TB and follow-up", findings: "Upper zone opacity, cavitation, nodes or effusion." },
      { modality: "HRCT", indication: "Persistent symptoms after treatment [r8]", findings: "Cavities, fibrosis, bronchiectasis, volume loss [r8]." },
      { modality: "Spirometry and DLCO", indication: "After treatment, once safe [r8]", findings: "Obstructive, restrictive or mixed pattern." }
    ]
  },

  differentials: [
    { name: "Community-acquired pneumonia", id: "pneumonia", distinguishing: "Days rather than weeks of illness; responds to standard antibiotics." },
    { name: "Lung cancer", id: "lung-cancer-thoracic-surgery", distinguishing: "Weight loss and haemoptysis overlap; needs imaging and tissue diagnosis." },
    { name: "Bronchiectasis", id: "bronchiectasis", distinguishing: "Chronic daily sputum; may follow TB." },
    { name: "COPD", id: "copd", distinguishing: "Smoking history and persistent obstruction without fever." },
    { name: "Non-tuberculous mycobacterial or fungal infection", distinguishing: "Similar imaging; identified on culture." }
  ],
  redFlags: [
    "Coughing up more than streaks of blood, or any haemoptysis with breathlessness or faintness: call an ambulance and lie affected side down if known.",
    "Sudden chest pain and breathlessness: possible pneumothorax; emergency care.",
    "Jaundice, dark urine, persistent vomiting or abdominal pain on treatment: urgent medical review for liver injury [r10].",
    "Blurred vision or colour vision change, or new hearing loss: contact the TB doctor the same day.",
    "Back pain with leg weakness, numbness or bladder change: emergency assessment for spinal TB with cord compression.",
    "Unexplained cough over 2–3 weeks with sweats or weight loss: refer for TB testing before any airway treatment."
  ],

  management: {
    principles: "Diagnose early, isolate while infectious, treat with a full multidrug course under a specialist TB service, support adherence and nutrition, trace contacts, and rehabilitate lasting impairment. Physiotherapy never replaces drug treatment.",
    medical: [
      { name: "Standard multidrug therapy for drug-susceptible TB", description: "Rifampicin, isoniazid, pyrazinamide and ethambutol first, about 6 months in total [r11], with case management and supervision [r6].", evidence: "moderate", recommendation: "recommended", refs: ["r6", "r11"] },
      { name: "4-month rifapentine–moxifloxacin regimen", description: "Non-inferior to the 6-month regimen in selected adults and adolescents with drug-susceptible pulmonary TB [r11].", evidence: "moderate", recommendation: "consider", refs: ["r11"] },
      { name: "Short all-oral regimen (BPaLM) for rifampicin-resistant TB", description: "24 weeks gave fewer unfavourable outcomes and serious adverse events than older standard care [r7].", evidence: "moderate", recommendation: "recommended", refs: ["r7"] },
      { name: "Monitoring for drug toxicity", description: "Interrupt and modify therapy if ALT is over 3 times the upper limit with symptoms, or 5 times without [r10].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r10"] },
      { name: "Preventive treatment for latent infection", description: "Short rifamycin-based regimens are preferred [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] }
    ],
    physio: [
      { name: "Airborne infection control for every contact", description: "Use administrative, environmental and respiratory protection measures [r12], typically a negative-pressure single room, fit-tested P2/N95 and a mask on the patient outside it (clinical convention; follow local policy).", evidence: "expert-opinion", recommendation: "recommended", refs: ["r12"] },
      { name: "Early mobility and in-room exercise", description: "Limit deconditioning while isolated.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Pulmonary rehabilitation for post-TB lung disease", description: "Pooled 6-minute walk gain about 60 m, very low certainty [r15]; a review of randomised trials found the evidence very uncertain [r16].", evidence: "very-limited", recommendation: "consider", refs: ["r15", "r16"] },
      { name: "Airway clearance for post-TB bronchiectasis", description: "Only once non-infectious, when sputum is a problem and there is no recent haemoptysis.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Airway clearance, sputum induction or huffing in suspected or infectious TB without airborne precautions", description: "Cough-generating procedures spread infection (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Group or gym-based exercise while infectious", description: "Risks transmission to others (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "TB is curable when the whole course is taken, even after you feel better.",
      "Cover coughs and follow mask and isolation advice until your TB team says you can stop.",
      "Report yellow skin, vision changes, numbness or tendon pain promptly; do not stop tablets on your own.",
      "Rifampicin turns urine and tears orange and reduces the effect of many medicines, including some contraception.",
      "Stigma and isolation are common; ask for support and an interpreter if helpful."
    ]
  },

  rehab: {
    overview: "Stage by infectious status and symptoms, not the calendar. Start with short, frequent activity, keep breathlessness and leg effort about 3–5 on the 0–10 Borg scale (clinical convention), and progress as weight and energy return.",
    stages: [
      {
        name: "Infectious phase (in isolation)",
        timeframe: "Until precautions are lifted",
        goals: ["Keep moving", "Prevent deconditioning and clots", "Support mood"],
        precautions: ["Airborne precautions for every visit", "No vigorous exercise with fever, haemoptysis or low saturation", "No cough-provoking techniques or shared equipment without infection-control approval"],
        exercises: [
          { name: "Sit out of bed", dosage: "Several times a day", figure: { pose: "bed-side", view: "lateral", props: ["hospital-bed"] } },
          { name: "Marching on the spot", dosage: "1–3 min, 3 times a day", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2 × 5–10", cues: "Rest if breathless", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["TB team confirms precautions can end", "Afebrile and no active haemoptysis"]
      },
      {
        name: "Rebuild",
        timeframe: "During continuation treatment",
        goals: ["Restore walking and strength", "Regain weight and confidence"],
        precautions: ["Check for drug side effects each session", "On moxifloxacin or another fluoroquinolone, avoid heavy or plyometric tendon loading and stop with tendon pain (class risk [r17])"],
        exercises: [
          { name: "Walking", dosage: "10–30 min, most days", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Stationary cycling", dosage: "10–20 min, intervals if needed", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Band row", dosage: "2 × 8–12", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Tolerates 20–30 min of activity", "No new side effects or symptoms"]
      },
      {
        name: "Post-TB rehabilitation",
        timeframe: "After treatment, about 8 weeks or longer",
        goals: ["Improve exercise capacity and quality of life [r15]", "Manage breathlessness and sputum", "Return to work and sport"],
        precautions: ["Screen for hypoxaemia and pulmonary hypertension", "Recurrent symptoms need repeat TB testing before continuing"],
        exercises: [
          { name: "Treadmill walking", dosage: "20–30 min, 2–3 supervised sessions a week", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Step-ups", dosage: "2–3 × 8–12", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Squat", dosage: "2–3 × 8–12", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Thoracic extension", dosage: "10 slow repetitions", figure: { pose: "ex-thoracic-extension", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Improved walk distance or goals", "Independent maintenance plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Confirmed non-infectious by the TB service", "No fever or haemoptysis", "Saturation stable during activity", "No tendon pain, liver or neurological side effects limiting exercise"],
    tests: ["Six-minute walk test", "Sit-to-stand performance", "Sport-specific graded session"]
  },
  prognosis: "Drug-susceptible TB is usually cured with a complete course [r6][r11]. Outcomes are worse with resistance, HIV, delayed care or interrupted treatment (clinical convention). Over half of survivors may have impaired lung function after treatment [r18], and no treatment has been shown to reverse established fibrosis or bronchiectasis [r8].",
  prevention: ["Early testing and treatment of people with symptoms", "Contact tracing and treatment of latent infection [r5]", "BCG for selected infants and children [r1]", "Ventilation and respiratory protection in health care [r12]"],
  clinicalPearls: [
    "A chronic cough on your list may be undiagnosed TB: ask about sweats, weight loss and country of birth.",
    "Days on tablets do not prove someone is non-infectious; get explicit clearance.",
    "A surgical mask on staff is not respiratory protection against TB.",
    "New tendon, nerve or visual symptoms may be the drugs, not the exercise.",
    "Finishing antibiotics is not the end: ask about breathlessness and offer follow-up."
  ],
  related: ["bronchiectasis", "pneumonia", "copd", "pleural-effusion-empyema", "pneumothorax"],

  safety: {
    beforeTreatment: [
      "Confirm infectious status and precautions with the nurse or TB team; wear a fit-tested P2/N95 and do a fit check.",
      "Know the release criteria: US guidance ends isolation for confirmed TB only after at least 2 weeks of effective treatment, clinical improvement and three negative sputum smears taken 8–24 hours apart, one early morning [r12]. The TB service decides locally; drug-resistant TB usually needs longer.",
      "Check saturation, respiratory rate, temperature, heart rate and any haemoptysis.",
      "Review liver tests, vision, neuropathy, tendon pain and drug list (including QT-prolonging drugs).",
      "Check for spinal, pleural or other extrapulmonary TB that changes what is safe."
    ],
    stopCriteria: [
      "Any haemoptysis beyond streaks, or increasing blood: stop, position, call for emergency help.",
      "SpO2 below the prescribed target or below about 88–90% (clinical convention; follow local policy), or new severe breathlessness: stop and escalate.",
      "Chest pain, fainting, palpitations or sudden one-sided chest pain: stop and seek urgent medical review.",
      "New tendon pain or swelling, numbness, weakness or visual change: stop loading and tell the doctor the same day."
    ],
    precautions: [
      "Do not perform cough-generating or aerosol-generating techniques on infectious or suspected TB without approved airborne precautions.",
      "Do not use airway clearance with recent significant haemoptysis, untreated pneumothorax or unstable vital signs (clinical convention).",
      "Fluoroquinolones raise tendon injury risk, more so with older age and corticosteroids [r17].",
      "Do not load the spine in suspected or unstable spinal TB until cleared by the treating team.",
      "Drug effects (clinical convention): isoniazid and linezolid can cause neuropathy (check feet and balance); ethambutol and linezolid can affect vision; linezolid can lower blood counts; bedaquiline and moxifloxacin prolong the QT interval; pyrazinamide can cause joint pain; injectable aminoglycosides affect hearing and balance.",
      "Rifampicin and rifapentine lower the effect of many medicines, including some anticoagulants, so check clot prevention and pain relief with the pharmacist (clinical convention)."
    ]
  },

  references: [
    { id: "r1", citation: "Pai M, Behr MA, Dowdy D, et al. Tuberculosis. Nat Rev Dis Primers. 2016;2:16076.", pmid: "27784885", doi: "10.1038/nrdp.2016.76", type: "narrative-review", year: 2016 },
    { id: "r2", citation: "Motta I, Boeree M, Chesov D, et al. Recent advances in the treatment of tuberculosis. Clin Microbiol Infect. 2024;30(9):1107-1114.", pmid: "37482332", doi: "10.1016/j.cmi.2023.07.013", type: "narrative-review", year: 2024 },
    { id: "r3", citation: "National Tuberculosis Advisory Committee, Denholm J. The Strategic Plan for Tuberculosis Elimination and Equity in Australia 2026-2030. Commun Dis Intell (2018). 2026;50.", pmid: "42296955", doi: "10.33321/cdi.2026.50.039", type: "other", year: 2026 },
    { id: "r4", citation: "Thangarajah D, Waring J, Denholm J, et al. Tuberculosis notifications in Australia, 2019-2020. Commun Dis Intell (2018). 2026;50.", pmid: "42475724", doi: "10.33321/cdi.2026.50.045", type: "other", year: 2026 },
    { id: "r5", citation: "Sterling TR, Njie G, Zenner D, et al. Guidelines for the Treatment of Latent Tuberculosis Infection: Recommendations from the National Tuberculosis Controllers Association and CDC, 2020. MMWR Recomm Rep. 2020;69(1):1-11.", pmid: "32053584", doi: "10.15585/mmwr.rr6901a1", type: "clinical-practice-guideline", year: 2020 },
    { id: "r6", citation: "Nahid P, Dorman SE, Alipanah N, et al. Official American Thoracic Society/Centers for Disease Control and Prevention/Infectious Diseases Society of America Clinical Practice Guidelines: Treatment of Drug-Susceptible Tuberculosis. Clin Infect Dis. 2016;63(7):e147-e195.", pmid: "27516382", doi: "10.1093/cid/ciw376", type: "clinical-practice-guideline", year: 2016 },
    { id: "r7", citation: "Nyang'wa BT, Berry C, Kazounis E, et al. Short oral regimens for pulmonary rifampicin-resistant tuberculosis (TB-PRACTECAL): an open-label, randomised, controlled, phase 2B-3, multi-arm, multicentre, non-inferiority trial. Lancet Respir Med. 2024;12(2):117-128.", pmid: "37980911", doi: "10.1016/S2213-2600(23)00389-2", type: "rct", year: 2024 },
    { id: "r8", citation: "Choudhary SS, Dayalani AA, Aurangabadkar GM, et al. Detecting Residual Lung Damage After Tuberculosis Treatment: A Narrative Review of HRCT, Pulmonary Function Testing, and DLCO in Post-Tuberculosis Lung Disease. Trop Med Infect Dis. 2026;11(11).", pmid: "43083685", doi: "10.3390/tropicalmed11110318", type: "narrative-review", year: 2026 },
    { id: "r9", citation: "Alene KA, Wangdi K, Colquhoun S, et al. Tuberculosis related disability: a systematic review and meta-analysis. BMC Med. 2021;19(1):203.", pmid: "34496845", doi: "10.1186/s12916-021-02063-9", type: "meta-analysis", year: 2021 },
    { id: "r10", citation: "Saukkonen JJ, Cohn DL, Jasmer RM, et al. An official ATS statement: hepatotoxicity of antituberculosis therapy. Am J Respir Crit Care Med. 2006;174(8):935-52.", pmid: "17021358", doi: "10.1164/rccm.200510-1666ST", type: "consensus-statement", year: 2006 },
    { id: "r11", citation: "Dorman SE, Nahid P, Kurbatova EV, et al. Four-Month Rifapentine Regimens with or without Moxifloxacin for Tuberculosis. N Engl J Med. 2021;384(18):1705-1718.", pmid: "33951360", doi: "10.1056/NEJMoa2033400", type: "rct", year: 2021 },
    { id: "r12", citation: "Jensen PA, Lambert LA, Iademarco MF, et al. Guidelines for preventing the transmission of Mycobacterium tuberculosis in health-care settings, 2005. MMWR Recomm Rep. 2005;54(RR-17):1-141.", pmid: "16382216", type: "clinical-practice-guideline", year: 2005 },
    { id: "r13", citation: "Holland AE, Spruit MA, Troosters T, et al. An official European Respiratory Society/American Thoracic Society technical standard: field walking tests in chronic respiratory disease. Eur Respir J. 2014;44(6):1428-46.", pmid: "25359355", doi: "10.1183/09031936.00150314", type: "consensus-statement", year: 2014 },
    { id: "r14", citation: "Horne DJ, Zifodya JS, Shapiro AE, et al. Xpert MTB/RIF Ultra assay for pulmonary tuberculosis and rifampicin resistance in adults and adolescents. Cochrane Database Syst Rev. 2025;7(7):CD009593.", pmid: "40728034", doi: "10.1002/14651858.CD009593.pub6", type: "systematic-review", year: 2025 },
    { id: "r15", citation: "Gebremedhn AT, Bobosha K, Adane HT, et al. Effect of pulmonary rehabilitation on lung function and quality of life in pulmonary tuberculosis survivors with post-tuberculosis lung disease: a systematic review and meta-analysis. BMC Pulm Med. 2026;26(1).", pmid: "41913133", doi: "10.1186/s12890-026-04217-y", type: "meta-analysis", year: 2026 },
    { id: "r16", citation: "Piciorea MV, Andrei GM, Olteanu M, et al. Comparative Effectiveness of Rehabilitation Programs for Adults with Post-Tuberculosis Lung Disease: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. J Clin Med. 2026;15(21).", pmid: "43030541", doi: "10.3390/jcm15218397", type: "meta-analysis", year: 2026 },
    { id: "r17", citation: "Alves C, Mendes D, Marques FB. Fluoroquinolones and the risk of tendon injury: a systematic review and meta-analysis. Eur J Clin Pharmacol. 2019;75(10):1431-1443.", pmid: "31270563", doi: "10.1007/s00228-019-02713-1", type: "meta-analysis", year: 2019 },
    { id: "r18", citation: "Auld SC, Barczak AK, Bishai W, et al. Pathogenesis of Post-Tuberculosis Lung Disease: Defining Knowledge Gaps and Research Priorities at the Second International Post-Tuberculosis Symposium. Am J Respir Crit Care Med. 2024;210(8):979-993.", pmid: "39141569", doi: "10.1164/rccm.202402-0374SO", type: "consensus-statement", year: 2024 }
  ],

  animation: {
    title: "How tuberculosis damages the lung",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "p", kit: "patient" }],
        props: [{ id: "c", type: "chair" }],
        keyframes: [
          { t: 0, actor: "p", pose: "sit", root: { x: 0 } },
          { t: 1.2, actor: "p", pose: "sit", root: { x: 0 } },
          { t: 2.5, actor: "p", pose: "cough", root: { x: 0 } },
          { t: 4.2, actor: "p", pose: "cough", root: { x: 0 } },
          { t: 6, actor: "p", pose: "tripod-sit", root: { x: 0 } }
        ],
        highlights: [{ t: [2, 6], at: "chest" }],
        captions: [
          { t: 0, text: "A cough that lasts for weeks, with sweats and weight loss." },
          { t: 3, text: "Coughing releases airborne particles that others can breathe in." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "The infection usually settles in the lungs." }] },
      {
        type: "closeup", label: "In the lungs", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "camera", at: "rightApex", zoom: 1.6, dur: 1 },
          { t: 0.3, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "Right upper lobe" },
          { t: 1, do: "consolidate", target: "rightUpperLobe", at: "peripheralNodule", amount: 0.8, dur: 2 },
          { t: 2, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "Infected upper lobe" },
          { t: 3, do: "camera", at: "peripheralNodule", zoom: 2.2, dur: 1 },
          { t: 3.1, do: "cavitate", target: "rightUpperLobe", at: "peripheralNodule", amount: 0.8, dur: 1.4 },
          { t: 3.6, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "Cavity" },
          { t: 5.5, do: "recover", target: "rightUpperLobe", dur: 1.5 },
          { t: 5.7, do: "fibrose", target: "rightUpperLobe", amount: 0.3, dur: 2 },
          { t: 6, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "Smaller, scarred cavity" }
        ],
        captions: [
          { t: 0, text: "Adult disease often involves the upper lobes." },
          { t: 2, text: "Inflamed tissue fills with cells and debris, and cavities can form." },
          { t: 5.5, text: "Antibiotics cure the infection, but scarring can remain." }
        ]
      },
      {
        type: "micro", label: "Air sacs", duration: 8, tissue: "alveolus",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "infection" }, { t: 4, stage: "exudate" }, { t: 6, stage: "fibrosis" }],
        captions: [
          { t: 0, text: "Inhaled bacteria reach the tiny air sacs." },
          { t: 2, text: "Immune cells engulf them and try to wall them off." },
          { t: 5, text: "Damaged areas heal with scar tissue." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C8" }
};
