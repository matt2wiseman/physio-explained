export default {
  id: "bronchiolitis",
  name: "Bronchiolitis",
  shortName: "Bronchiolitis",
  aka: ["acute viral bronchiolitis", "RSV bronchiolitis", "infant wheezy chest infection", "RSV infection"],
  region: "lungs",
  tissues: ["airway", "lung"],
  onset: "acute",
  mechanismType: ["infective"],
  populations: ["infants under 12 months, most commonly", "children up to about 2 years", "premature infants and those with heart or lung disease"],
  sports: [],
  urgency: "urgent",
  summary: "A viral infection of the small airways in infants, causing cough, wheeze or crackles and breathing difficulty. Care is mainly supportive; routine chest physiotherapy is not recommended.",
  keyFacts: [
    { label: "Main cause", value: "Respiratory syncytial virus (RSV) is the commonest cause of acute lower respiratory infection in young children [r1]" },
    { label: "Key test", value: "Clinical diagnosis from history and examination; routine tests are not usually needed (clinical convention)" },
    { label: "Physiotherapy", value: "Not used routinely [r6]: conventional and forced expiratory techniques give no benefit, and forced techniques can harm [r2]" },
    { label: "Prevention", value: "Infant nirsevimab and maternal RSV vaccination reduce RSV illness [r3,r4]" },
    { label: "Typical recovery", value: "Breathing improves over about a week; cough can last weeks (clinical convention)" }
  ],
  overview: "Bronchiolitis is a viral infection of the bronchioles in infants and young children, with RSV the commonest cause. In 2019 RSV caused an estimated 33.0 million acute lower respiratory infections and 3.6 million hospital admissions in children under five, and most RSV deaths occurred in low- and middle-income countries [r1].\n\nIt usually starts like a cold, then progresses to fast or laboured breathing, wheeze or crackles and poorer feeding. Most infants recover at home. Some need oxygen, feeding support or breathing support, and very young or vulnerable infants can have apnoea.\n\nFor physiotherapists the main message is restraint: routine chest physiotherapy does not help and some techniques cause harm [r2,r5]. The useful work is safe assessment, comfort and handling, family education and knowing when to escalate. Australasian and American guidelines cover its diagnosis and management [r6,r7].",

  epidemiology: {
    text: "In 2019, infants aged 0–6 months accounted for an estimated 1.4 million RSV-associated acute lower respiratory infection admissions worldwide [r1].",
    riskFactors: {
      intrinsic: ["Younger age: risk of severe illness rises the younger the infant [r6]", "Preterm birth, chronic lung disease, congenital heart disease, chronic neurological conditions, trisomy 21 or faltering growth [r6]; immunodeficiency (clinical convention)"],
      extrinsic: ["Tobacco smoke exposure before or after birth (modifiable) [r6]", "Crowding, childcare attendance and older siblings during the season (clinical convention)", "Less breastfeeding (modifiable where feasible) [r6]", "Economic disadvantage; Aboriginal, Torres Strait Islander and Māori infants also have higher rates of severe outcomes, reflecting inequity rather than ethnicity itself [r6]"]
    }
  },

  mechanism: {
    summary: "A respiratory virus spreads from the nose to the small airways. Inflammation, swelling, shed cells and mucus narrow tiny bronchioles, causing air trapping, patchy collapse and increased work of breathing.",
    sequence: [
      "Virus infects the nose and upper airway, causing a runny nose and mild cough.",
      "Over a few days it reaches the bronchioles.",
      "Airway lining cells die and swell, and mucus and debris plug the lumen.",
      "Air is trapped behind some plugs and other areas collapse.",
      "Breathing becomes fast, with recession and nasal flaring; feeding becomes harder.",
      "Tired or very young infants may pause breathing (apnoea).",
      "Airway lining regenerates and symptoms settle, although cough can persist."
    ],
    variants: [
      { name: "RSV bronchiolitis", description: "The most frequent form [r1]." },
      { name: "Other viruses", description: "Rhinovirus, metapneumovirus, parainfluenza and others, sometimes together." },
      { name: "Apnoea-predominant illness", description: "Pauses in breathing can be an early sign in very young or preterm infants." }
    ]
  },

  anatomy: {
    text: "Infant bronchioles are very narrow, so a small amount of swelling or mucus raises resistance a lot. The chest wall is compliant, ribs sit more horizontally, and collateral ventilation is poorly developed, so blocked areas collapse easily. Young infants rely heavily on nasal breathing, so a blocked nose matters.",
    structures: [
      { name: "Bronchioles", role: "Small conducting airways without cartilage support" },
      { name: "Alveoli", role: "Gas exchange; few collateral channels in infancy" },
      { name: "Nasal passages", role: "Main route of airflow in young infants" },
      { name: "Chest wall and diaphragm", role: "Compliant wall and diaphragm-driven breathing that fatigues" },
      { name: "Cilia and epithelium", role: "Clear mucus; damaged by infection" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Viral infection damages the bronchiolar lining, with inflammatory cell infiltration, oedema and sloughing of epithelial cells. Airway oedema and mucus plugging are the principal pathological features [r8]. Plugs cause hyperinflation or atelectasis, and mismatch of ventilation and perfusion lowers oxygen levels.\n\nBecause the problem is mainly inflammatory debris in very small airways rather than large-airway secretions, percussion or forceful squeezing does not remove it and can distress the infant [r2,r5].",
    structures: [
      { name: "Bronchioles", effect: "Narrowed or plugged, with air trapping" },
      { name: "Alveoli", effect: "Patchy collapse and hypoxaemia" },
      { name: "Nose", effect: "Blockage that limits feeding and breathing" }
    ],
    muscles: [
      { name: "Diaphragm", effect: "Works against hyperinflated lungs and can fatigue" },
      { name: "Intercostal and accessory muscles", effect: "Recession, head bobbing and tracheal tug show increased work" }
    ],
    cellular: [
      { phase: "Viral invasion", timing: "Days 1–3", description: "Upper airway infection." },
      { phase: "Lower airway inflammation", timing: "About days 3–5", description: "Oedema, necrotic epithelium and mucus plugging." },
      { phase: "Repair", timing: "Weeks", description: "Epithelium and cilia regenerate, so cough can linger." }
    ],
    systems: [
      { system: "Respiratory control", effect: "Apnoea in very young infants; apnoea predicts failure of non-invasive ventilation [r9]" },
      { system: "Feeding and fluid balance", effect: "Breathlessness limits sucking and can lead to dehydration" },
      { system: "Family", effect: "Significant worry; parents need clear advice on warning signs" },
      { system: "Long-term airways", effect: "Some children have later wheeze (association, causation uncertain)" }
    ]
  },

  grading: {
    system: "Clinical severity (mild, moderate, severe), as used on local pathways (convention)",
    grades: [
      { grade: "Mild", description: "Alert, minimal work of breathing, feeding adequately, normal oxygen saturation", prognosis: "Usually managed at home" },
      { grade: "Moderate", description: "Some irritability, moderate recession, reduced feeding or borderline saturation", prognosis: "Often observed or admitted" },
      { grade: "Severe", description: "Marked distress, apnoea, exhaustion, poor feeding or low saturation", prognosis: "Admission and possible high-dependency care" }
    ]
  },

  timeframes: {
    summary: "Illness usually worsens over the first few days, then improves; cough often persists (typical course, clinical convention). In one equivalence trial, median time to resolution of cough was 15 days [r10].",
    healing: [
      { phase: "Upper airway prodrome", startDay: 0, endDay: 3, description: "Runny nose, mild cough, low fever" },
      { phase: "Peak lower airway illness", startDay: 3, endDay: 5, description: "Highest work of breathing and feeding difficulty" },
      { phase: "Recovery", startDay: 5, endDay: 28, description: "Gradual improvement; lingering cough" }
    ],
    milestones: [
      { label: "Peak of illness", day: 4, note: "Typical, varies" },
      { label: "Feeding back towards normal", day: 7, note: "Typical" },
      { label: "Median cough resolution", day: 15, note: "BIDS trial [r10]" }
    ],
    returnToSport: "Return to childcare when feeding, breathing and fever have settled and local policy allows. Normal play resumes as energy returns."
  },

  clinicalPresentation: {
    symptoms: ["Runny nose, cough and sometimes fever", "Fast or noisy breathing", "Poor feeding and fewer wet nappies", "Irritability or unusual sleepiness"],
    signs: ["Tachypnoea and chest recession", "Widespread crackles and/or wheeze", "Nasal flaring, grunting, head bobbing", "Low SpO2", "Apnoea in young infants"]
  },

  assessment: {
    subjective: ["Day of illness, trend and age (corrected age if preterm)", "Feeding volume as a proportion of usual, and wet nappies", "Pauses in breathing, colour change, floppiness", "Birth history, heart or lung disease, immune status, smoke exposure", "Family capacity to observe and return"],
    observation: ["Count respiratory rate over a full minute, undisturbed", "Recession, flaring, grunting, head bobbing, colour and alertness", "Behaviour before, during and after any handling"],
    palpation: ["Gentle only: warmth and capillary refill; avoid compressing the chest", "Fontanelle and hydration with the medical team"],
    rangeOfMotion: ["Not routinely assessed in the acute illness; observe spontaneous movement and tone"],
    strength: ["Observe cry strength and suck; marked weakness or exhaustion needs escalation"],
    neuro: ["Alertness, tone and responsiveness; new lethargy is a warning sign"],
    functional: ["Feeding without desaturation or distress", "Tolerance of handling and settling"],
    specialTests: [
      { name: "Continuous or spot pulse oximetry", purpose: "Detect hypoxaemia", procedure: "Appropriate infant probe on foot or hand with a good trace, awake and asleep as ordered.", positive: "SpO2 persistently below 90% at 6 weeks or older, or below 92% under 6 weeks or with an underlying health condition [r6]. Continuous oximetry is not routine for non-hypoxaemic infants who are not at risk of apnoea [r6].", refs: ["r6"] }
    ],
    clinicalRules: [{ name: "Local bronchiolitis pathway", description: "Severity, admission and discharge criteria follow local or national guidance such as the Australasian guideline [r6]." }],
    outcomeMeasures: [
      { name: "Serial observations of breathing effort, rate, SpO2 and alertness", use: "Trend; formal severity scores are not routinely used to predict admission or length of stay [r6]" },
      { name: "Feeding volume and wet nappies", use: "Hydration and readiness for discharge" }
    ],
    imaging: [
      { modality: "Chest radiograph", indication: "Not routine; unexpected deterioration or an atypical course [r6]", findings: "Hyperinflation and patchy atelectasis" },
      { modality: "Viral testing", indication: "Not routine, including solely for cohorting [r6]", findings: "RSV or other virus" }
    ]
  },

  differentials: [
    { name: "Bacterial pneumonia", id: "pneumonia", distinguishing: "High fever, focal signs, unwell child" },
    { name: "Viral wheeze or asthma", id: "asthma", distinguishing: "Older age, recurrent episodes, bronchodilator response" },
    { name: "Heart failure from congenital heart disease", distinguishing: "Murmur, poor growth, sweating with feeds, liver enlargement" },
    { name: "Inhaled foreign body", distinguishing: "Sudden onset, choking history, unilateral signs" },
    { name: "Pertussis", distinguishing: "Paroxysms, vomiting, apnoea, incomplete immunisation" }
  ],
  redFlags: [
    "Apnoea, cyanosis or floppiness: call for emergency help (ambulance or paediatric rapid response) immediately",
    "Grunting, severe recession, exhaustion or falling responsiveness: escalate urgently",
    "Feeding under about half of usual, or wet nappies well down (under half of usual) [r6]: medical review the same day; no wet nappy for many hours is urgent (clinical convention)",
    "SpO2 persistently below 90% (6 weeks or older) or below 92% (under 6 weeks or with an underlying condition) [r6]: escalate",
    "Age under about 3 months, prematurity or heart, lung or neurological disease: lower threshold for hospital review [r6]"
  ],

  management: {
    principles: "Support breathing, oxygen and hydration while the virus runs its course, disturb the infant as little as practical, and give the family clear safety-net advice. Physiotherapy is not a routine treatment. Where a child has another reason for clearance, such as a neuromuscular disorder, decide individually with the paediatric team.",
    medical: [
      { name: "Supportive care: oxygen, fluids and feeding support", description: "Small frequent feeds, and nasogastric or intravenous fluids if the infant cannot stay hydrated. Nasal suction and saline are not routine: superficial suction if upper airway secretions cause distress or feeding difficulty, a trial of saline at feeds if intake is reduced, and no routine deep suction [r6].", evidence: "limited", recommendation: "recommended", refs: ["r6"] },
      { name: "Age-specific oxygen thresholds", description: "Consider oxygen when SpO2 is persistently below 90% at 6 weeks or older, or below 92% under 6 weeks or with an underlying health condition [r6]. A 90% target was equivalent to 94% in admitted infants aged 6 weeks to 12 months [r10]; do not apply 90% to younger or higher-risk infants.", evidence: "moderate", recommendation: "recommended", refs: ["r6", "r10"] },
      { name: "High-flow nasal cannula", description: "In infants needing oxygen outside ICU, escalation was less frequent (12% vs 23%), with no difference in length of stay [r11]. The Australasian guideline does not advise it first line: consider after low-flow oxygen fails or in severe disease [r6].", evidence: "moderate", recommendation: "consider", refs: ["r11", "r6"] },
      { name: "CPAP", description: "Lowers respiratory rate; effect on need for mechanical ventilation is uncertain [r12].", evidence: "limited", recommendation: "consider", refs: ["r12"] },
      { name: "Bronchodilators such as salbutamol, and adrenaline", description: "Bronchodilators do not improve saturation, admission or length of stay and have adverse effects [r13]. The Australasian guideline advises against salbutamol and adrenaline [r6].", evidence: "strong", recommendation: "not-recommended", refs: ["r13", "r6"] },
      { name: "Glucocorticoids", description: "No clinically relevant effect on admission or length of stay [r14]; the guideline advises against them, with specialist exceptions (SARS-CoV-2 co-infection, severe illness in ICU) [r6].", evidence: "moderate", recommendation: "not-recommended", refs: ["r14", "r6"] },
      { name: "Nebulised hypertonic saline", description: "May slightly shorten hospital stay, with low-certainty evidence [r8]. The Australasian guideline advises against routine use outside a trial [r6]; practice differs between countries.", evidence: "limited", recommendation: "not-recommended", refs: ["r8", "r6"] },
      { name: "Antibiotics", description: "Not routinely used for viral illness without evidence of bacterial infection [r6].", evidence: "moderate", recommendation: "not-recommended", refs: ["r6"] }
    ],
    physio: [
      { name: "Conventional chest physiotherapy (percussion, vibration, postural drainage)", description: "No effect on severity, oxygen need or length of stay [r2]. The Australasian guideline advises against routine chest physiotherapy [r6].", evidence: "strong", recommendation: "not-recommended", refs: ["r2", "r6"] },
      { name: "Forced expiratory techniques with assisted cough", description: "No effect on recovery, with harms: more vomiting and transient respiratory instability during treatment [r2,r5].", evidence: "strong", recommendation: "not-recommended", refs: ["r2", "r5"] },
      { name: "Slow expiratory techniques", description: "May give mild to moderate improvement in severity score (low certainty), without shorter stay in most trials [r2]. Not routine; only under local protocol.", evidence: "limited", recommendation: "not-recommended", refs: ["r2"] },
      { name: "Positioning, comfort and minimal handling", description: "Held upright or head-up when awake and watched; cluster care to protect rest. For sleep, flat on the back on a firm, non-inclined surface [r15].", evidence: "expert-opinion", recommendation: "consider", refs: ["r15"] },
      { name: "Parent education and safety-netting", description: "Teach feeding, breathing warning signs, smoke avoidance and safe sleep.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "Bronchiolitis is caused by a virus, so antibiotics do not help.",
      "Offer smaller feeds more often and watch wet nappies.",
      "Call emergency services if your baby pauses breathing, turns blue or grey, or is floppy.",
      "Keep your home and car smoke-free.",
      "Always put your baby to sleep on their back on a firm, flat surface, even when unwell; do not prop them on pillows or an incline [r15]."
    ]
  },

  rehab: {
    overview: "This is recovery support rather than rehabilitation. Progress depends on breathing, feeding and alertness. Stop any handling that increases work of breathing or desaturation.",
    stages: [
      {
        name: "Acute: protect breathing and rest",
        timeframe: "First days of illness or admission",
        goals: ["Stable breathing and oxygenation", "Adequate hydration", "Family understands warning signs"],
        precautions: ["No routine chest physiotherapy", "Observe before touching; no head-down positions"],
        exercises: [
          { name: "Cluster care", dosage: "Group observations and care, then allow rest", cues: "Watch monitor and breathing throughout" },
          { name: "Supervised upright holding when awake", dosage: "As comfortable, with monitoring", cues: "Keep the airway straight; avoid chin on chest" },
          { name: "Nasal clearing before feeds (nursing or parent, as trained)", dosage: "Superficial suction or saline only if secretions cause distress or feeding difficulty [r6]", cues: "No routine deep suction [r6]" }
        ],
        progressionCriteria: ["Work of breathing easing", "Saturation at target without escalating support"]
      },
      {
        name: "Recovering: feeding and normal activity",
        timeframe: "As support reduces",
        goals: ["Feeds close to usual", "Comfortable breathing off oxygen", "Return to usual sleep and interaction"],
        precautions: ["Pause activity with desaturation or distress"],
        exercises: [
          { name: "Small frequent feeds with pauses", dosage: "Per team plan", cues: "Pause if breathing gets fast or colour changes" },
          { name: "Cuddling, face-to-face talk and quiet play", dosage: "Short sessions as tolerated" },
          { name: "Gentle free movement on the back", dosage: "When awake and supervised", cues: "Let the infant move at their own pace" }
        ],
        progressionCriteria: ["Feeding adequately", "Observations stable without oxygen for the local observation period"]
      },
      {
        name: "Home and follow-up",
        timeframe: "After discharge",
        goals: ["Full recovery", "Prevent reinfection where possible", "Catch up any development if admission was long"],
        precautions: ["Return if breathing or feeding worsens"],
        exercises: [
          { name: "Supervised tummy time when well", dosage: "Short frequent periods while awake", cues: "Always on the back for sleep" },
          { name: "Floor play and reaching", dosage: "Daily, child-led" },
          { name: "Home safety-net check by parents", dosage: "Daily while symptomatic", cues: "Breathing, feeding, nappies, alertness" }
        ],
        progressionCriteria: ["Cough and breathing settled", "Growth and development on track, referring if not"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Breathing comfortably and feeding normally", "Fever settled and alert", "Local childcare exclusion rules met"],
    tests: []
  },

  prognosis: "Most infants recover fully. A small proportion, especially the very young or those with other conditions, need breathing support. Some have recurrent wheeze later.",
  prevention: ["Nirsevimab before the RSV season in eligible infants: 74.5% efficacy against medically attended RSV lower respiratory infection in healthy late-preterm and term infants [r3]; eligibility follows national programmes [r6]", "Maternal RSV prefusion F vaccination: 81.8% efficacy against severe illness in infants to 90 days [r4]", "Hand hygiene, keeping unwell contacts away, smoke-free homes and breastfeeding where possible"],
  clinicalPearls: [
    "Watch and count from across the cot before you touch.",
    "The best chest physiotherapy in routine bronchiolitis is usually none [r2].",
    "A quiet, tired infant can be more worrying than a noisy one.",
    "Ask about feeding as a fraction of normal; parents know this well.",
    "Corrected age and prematurity change the risk picture."
  ],
  related: ["pneumonia", "asthma", "preterm-lung-disease", "acute-respiratory-failure", "cystic-fibrosis"],

  safety: {
    beforeTreatment: [
      "Why physiotherapy was requested, and whether an indication other than routine bronchiolitis exists",
      "Age and corrected age, comorbidities, day of illness, history of apnoea",
      "Respiratory rate, work of breathing, SpO2, heart rate, support settings and trend",
      "Time of last feed (avoid handling straight after), hydration and nasogastric tube position as checked by nursing",
      "Infection control precautions: contact and droplet precautions, hand hygiene, cohorting"
    ],
    stopCriteria: [
      "Apnoea, bradycardia or colour change: stop, respond as trained in paediatric basic life support and call for emergency help",
      "Desaturation below the local target that does not recover promptly (clinical convention; follow local policy)",
      "Increasing recession, grunting, exhaustion or marked distress",
      "Vomiting, coughing with choking or risk of aspiration"
    ],
    precautions: [
      "No routine percussion, vibration, postural drainage, forced expiration or provoked cough [r2,r5]",
      "No head-down positioning (clinical convention)",
      "No routine deep nasal suction [r6]",
      "Supine for sleep on a flat, firm surface [r15]; prone or side positioning only for a clinical reason under continuous monitoring in hospital (clinical convention)",
      "Extra caution in preterm infants: rib fragility and reflux",
      "Minimise handling of very unwell infants"
    ]
  },

  references: [
    { id: "r1", citation: "Li Y, Wang X, Blau DM, et al. Global, regional, and national disease burden estimates of acute lower respiratory infections due to respiratory syncytial virus in children younger than 5 years in 2019: a systematic analysis. Lancet. 2022;399(10340):2047-2064.", pmid: "35598608", doi: "10.1016/S0140-6736(22)00478-0", type: "systematic-review", year: 2022 },
    { id: "r2", citation: "Roqué-Figuls M, Giné-Garriga M, Granados Rugeles C, et al. Chest physiotherapy for acute bronchiolitis in paediatric patients between 0 and 24 months old. Cochrane Database Syst Rev. 2023;4(4):CD004873.", pmid: "37010196", doi: "10.1002/14651858.CD004873.pub6", type: "systematic-review", year: 2023 },
    { id: "r3", citation: "Hammitt LL, Dagan R, Yuan Y, et al. Nirsevimab for Prevention of RSV in Healthy Late-Preterm and Term Infants. N Engl J Med. 2022;386(9):837-846.", pmid: "35235726", doi: "10.1056/NEJMoa2110275", type: "rct", year: 2022 },
    { id: "r4", citation: "Kampmann B, Madhi SA, Munjal I, et al. Bivalent Prefusion F Vaccine in Pregnancy to Prevent RSV Illness in Infants. N Engl J Med. 2023;388(16):1451-1464.", pmid: "37018474", doi: "10.1056/NEJMoa2216480", type: "rct", year: 2023 },
    { id: "r5", citation: "Gajdos V, Katsahian S, Beydon N, et al. Effectiveness of chest physiotherapy in infants hospitalized with acute bronchiolitis: a multicenter, randomized, controlled trial. PLoS Med. 2010;7(9):e1000345.", pmid: "20927359", doi: "10.1371/journal.pmed.1000345", type: "rct", year: 2010 },
    { id: "r6", citation: "Borland ML, Loveys K, Babl FE, et al. Australasian Bronchiolitis Guideline: 2025 Update. J Paediatr Child Health. 2025;61(8):1197-1215.", pmid: "40685806", doi: "10.1111/jpc.70144", type: "clinical-practice-guideline", year: 2025 },
    { id: "r7", citation: "Ralston SL, Lieberthal AS, Meissner HC, et al. Clinical practice guideline: the diagnosis, management, and prevention of bronchiolitis. Pediatrics. 2014;134(5):e1474-502.", pmid: "25349312", doi: "10.1542/peds.2014-2742", type: "clinical-practice-guideline", year: 2014 },
    { id: "r8", citation: "Zhang L, Mendoza-Sassi RA, Wainwright CE, et al. Nebulised hypertonic saline solution for acute bronchiolitis in infants. Cochrane Database Syst Rev. 2023;4(4):CD006458.", pmid: "37014057", doi: "10.1002/14651858.CD006458.pub5", type: "systematic-review", year: 2023 },
    { id: "r9", citation: "Combret Y, Prieur G, LE Roux P, et al. Non-invasive ventilation improves respiratory distress in children with acute viral bronchiolitis: a systematic review. Minerva Anestesiol. 2017;83(6):624-637.", pmid: "28192893", doi: "10.23736/S0375-9393.17.11708-6", type: "systematic-review", year: 2017 },
    { id: "r10", citation: "Cunningham S, Rodriguez A, Adams T, et al. Oxygen saturation targets in infants with bronchiolitis (BIDS): a double-blind, randomised, equivalence trial. Lancet. 2015;386(9998):1041-8.", pmid: "26382998", doi: "10.1016/S0140-6736(15)00163-4", type: "rct", year: 2015 },
    { id: "r11", citation: "Franklin D, Babl FE, Schlapbach LJ, et al. A Randomized Trial of High-Flow Oxygen Therapy in Infants with Bronchiolitis. N Engl J Med. 2018;378(12):1121-1131.", pmid: "29562151", doi: "10.1056/NEJMoa1714855", type: "rct", year: 2018 },
    { id: "r12", citation: "Jat KR, Dsouza JM, Mathew JL. Continuous positive airway pressure (CPAP) for acute bronchiolitis in children. Cochrane Database Syst Rev. 2022;4(4):CD010473.", pmid: "35377462", doi: "10.1002/14651858.CD010473.pub4", type: "systematic-review", year: 2022 },
    { id: "r13", citation: "Gadomski AM, Scribani MB. Bronchodilators for bronchiolitis. Cochrane Database Syst Rev. 2014;2014(6):CD001266.", pmid: "24937099", doi: "10.1002/14651858.CD001266.pub4", type: "meta-analysis", year: 2014 },
    { id: "r14", citation: "Fernandes RM, Bialy LM, Vandermeer B, et al. Glucocorticoids for acute viral bronchiolitis in infants and young children. Cochrane Database Syst Rev. 2013;2013(6):CD004878.", pmid: "23733383", doi: "10.1002/14651858.CD004878.pub4", type: "meta-analysis", year: 2013 },
    { id: "r15", citation: "Moon RY, Carlin RF, Hand I, et al. Sleep-Related Infant Deaths: Updated 2022 Recommendations for Reducing Infant Deaths in the Sleep Environment. Pediatrics. 2022;150(1):e2022057990.", pmid: "35726558", doi: "10.1542/peds.2022-057990", type: "clinical-practice-guideline", year: 2022 }
  ],
  animation: {
    title: "How bronchiolitis narrows an infant's airways",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "athlete", kit: "child" }],
        keyframes: [{ t: 0, pose: "bed-supine" }, { t: 2.5, pose: "bed-semi" }, { t: 5.5, pose: "bed-semi" }],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "mon", type: "monitor" }],
        highlights: [{ t: [1, 6], at: "chest" }],
        captions: [
          { t: 0, text: "It often begins like a cold, with a runny nose and cough." },
          { t: 2.2, text: "Breathing becomes fast and the chest pulls in; feeding gets harder." },
          { t: 4.4, text: "Monitoring watches oxygen levels and pauses in breathing." }
        ]
      },
      { type: "zoom", label: "To the lungs", duration: 1.4, to: "chest", captions: [{ t: 0, text: "Deep in the lungs, the smallest airways are inflamed." }] },
      {
        type: "closeup", label: "Small airways", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "hide", target: "heart" },
          { t: 0, do: "fade", target: "pulmonaryArteries", to: 0.1 },
          { t: 0, do: "fade", target: "pulmonaryVeins", to: 0.1 },
          { t: 0, do: "camera", at: "carina", zoom: 1.7, dur: 1 },
          { t: 0.2, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Bronchial tree" },
          { t: 1.0, do: "inflame", target: "bronchialTree" },
          { t: 3.0, do: "plug", target: "bronchialTree", at: "rightLowerBronchus", amount: 0.8 },
          { t: 3.2, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Swelling and mucus" },
          { t: 4.8, do: "camera", zoom: 1, dur: 1 },
          { t: 5.0, do: "collapse", target: "rightUpperLobe", amount: 0.3 },
          { t: 5.2, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "Patchy collapse" },
          { t: 7.2, do: "reset", target: "bronchialTree" },
          { t: 7.2, do: "recover", target: "rightUpperLobe" },
          { t: 7.4, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Lining heals" },
          { t: 7.4, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "Air returns" }
        ],
        captions: [
          { t: 0, text: "Infant airways are tiny, so a little swelling matters a lot." },
          { t: 1.0, text: "The virus inflames the lining." },
          { t: 3.0, text: "Debris and mucus plug the small airways." },
          { t: 5.0, text: "Some areas trap air while others collapse." },
          { t: 7.2, text: "The lining heals over days to weeks with supportive care." }
        ]
      },
      {
        type: "micro", label: "Airway lining", duration: 9, tissue: "airway-wall",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.4, stage: "trigger" }, { t: 2.8, stage: "inflammation" }, { t: 4.4, stage: "mucus-hypersecretion" }, { t: 6.0, stage: "mucus-plug" }, { t: 7.5, stage: "ciliary-loss" }],
        captions: [
          { t: 0, text: "Cilia normally sweep mucus out of the airway." },
          { t: 1.4, text: "A virus infects the lining cells." },
          { t: 2.8, text: "The wall swells with inflammatory cells." },
          { t: 4.4, text: "Mucus production increases." },
          { t: 6.0, text: "Mucus and shed cells block the narrow lumen." },
          { t: 7.5, text: "Damaged cilia need time to regrow, so cough can linger." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C11" }
};
