export default {
  id: "preterm-lung-disease",
  name: "Preterm lung disease (RDS and BPD)",
  shortName: "Preterm lung disease",
  aka: ["respiratory distress syndrome of the newborn", "hyaline membrane disease", "bronchopulmonary dysplasia", "chronic lung disease of prematurity"],
  region: "lungs",
  tissues: ["lung", "airway"],
  onset: "acute",
  mechanismType: ["environmental"],
  populations: ["preterm infants, especially very and extremely preterm", "infants and children with lasting lung disease after preterm birth"],
  sports: [],
  urgency: "emergency",
  summary: "Immature lungs short of surfactant collapse (RDS); injury and interrupted growth can lead to BPD. Neonatal care is lung-protective; physiotherapy is selective, gentle and developmental.",
  keyFacts: [
    { label: "How common", value: "An estimated 13.4 million babies were born preterm in 2020, 9.9% of births [r1]" },
    { label: "Core care", value: "Non-invasive support, early surfactant, caffeine and careful oxygen [r2]" },
    { label: "BPD grading", value: "Graded by the respiratory support needed at 36 weeks' postmenstrual age [r3]" },
    { label: "Chest physiotherapy", value: "Not routine; evidence is insufficient and there are safety concerns [r4,r5]" },
    { label: "Physio role", value: "Positioning, developmental care, parent coaching and follow-up of motor development" }
  ],
  overview: "Babies born early have small, immature lungs that make too little surfactant. Air sacs collapse at the end of each breath, causing respiratory distress syndrome (RDS). Modern care aims to support breathing while avoiding injury: non-invasive support from birth, early surfactant, caffeine and judicious oxygen [r2].\n\nSome infants, particularly the most immature, develop bronchopulmonary dysplasia (BPD): impaired lung growth with inflammation and injury, still needing respiratory support at 36 weeks' postmenstrual age [r3].\n\nThe physiotherapist works inside a neonatal team. The first rule is to do no harm: handling is minimal in unstable infants, routine chest physiotherapy is avoided, and most value comes from positioning, developmental support, parent coaching and follow-up.",

  epidemiology: {
    text: "About 9.9% of births worldwide were preterm in 2020, and about 15% of preterm births were before 32 weeks [r1]. RDS and BPD risk rise steeply as gestation falls.",
    riskFactors: {
      intrinsic: ["Lower gestational age and birth weight", "Male sex and intrauterine growth restriction (widely reported)", "Persistent ductus arteriosus and infection"],
      extrinsic: ["Lack of antenatal corticosteroids when preterm birth is threatened", "Prolonged invasive ventilation and high oxygen exposure", "Postnatal tobacco smoke and respiratory viruses (worsen established disease)"]
    }
  },

  mechanism: {
    summary: "Surfactant deficiency makes alveoli collapse; the work of reopening them, ventilation and oxygen injure the developing lung, and alveolar growth is disrupted.",
    sequence: [
      "Preterm birth occurs before the lungs have matured.",
      "Too little surfactant raises surface tension.",
      "Alveoli collapse at end-expiration, lowering oxygen levels and increasing work of breathing.",
      "Protein-rich fluid leaks into air spaces (hyaline membranes).",
      "Treatment with pressure and oxygen keeps the infant alive but can also injure immature tissue.",
      "Inflammation and arrested alveolar development can produce BPD."
    ],
    variants: [
      { name: "Respiratory distress syndrome", description: "Early illness of surfactant deficiency in the first days." },
      { name: "Bronchopulmonary dysplasia", description: "Longer-term lung disease defined at 36 weeks' postmenstrual age [r3]." },
      { name: "Apnoea of prematurity", description: "Immature breathing control; treated with caffeine [r6]." }
    ]
  },

  anatomy: {
    text: "Very preterm lungs are still forming gas-exchange units, the chest wall is soft and collapses inward, respiratory muscles fatigue readily and breathing control is immature. The germinal matrix in the brain is fragile in the first days, and preterm bone can be under-mineralised.",
    structures: [
      { name: "Alveoli and saccules", role: "Gas exchange surface, incomplete at birth" },
      { name: "Type II pneumocytes", role: "Make surfactant" },
      { name: "Chest wall and ribs", role: "Compliant; bone mineral may be low" },
      { name: "Diaphragm", role: "Main breathing muscle with limited reserve" },
      { name: "Germinal matrix", role: "Fragile brain vessels at risk of haemorrhage" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In RDS, low surfactant causes collapse, poor compliance, shunt and hypoxaemia. Repeated opening and closing, over-distension, oxygen and infection drive inflammation. In BPD, alveoli are fewer and larger, the pulmonary circulation is underdeveloped and airways can be reactive, with a risk of pulmonary hypertension.\n\nAir can escape from fragile alveoli (pneumothorax or interstitial emphysema). Lung-protective care aims to limit these injuries [r2].",
    structures: [
      { name: "Alveoli", effect: "Collapse early; simplified and fewer in BPD" },
      { name: "Small airways", effect: "Inflammation, secretions and reactivity" },
      { name: "Pulmonary vessels", effect: "Reduced growth and possible hypertension" }
    ],
    muscles: [
      { name: "Diaphragm", effect: "High load and fatigue" },
      { name: "Trunk and limb muscles", effect: "Low tone for age and limited antigravity control" }
    ],
    cellular: [
      { phase: "Surfactant deficiency", timing: "First days", description: "Collapse and protein leak." },
      { phase: "Inflammation and injury", timing: "First weeks", description: "Exposure to pressure, oxygen and infection." },
      { phase: "Disrupted development and repair", timing: "Months to years", description: "Lung growth continues but may not fully catch up." }
    ],
    systems: [
      { system: "Brain", effect: "Intraventricular haemorrhage and white matter injury; monitored with ultrasound" },
      { system: "Bone", effect: "Metabolic bone disease of prematurity raises fracture risk, including ribs [r7]" },
      { system: "Eyes and gut", effect: "Oxygen targets affect retinopathy and necrotising enterocolitis risk [r8]" },
      { system: "Development", effect: "Higher risk of motor and cognitive impairment [r9]" }
    ]
  },

  grading: {
    system: "BPD graded by support at 36 weeks' postmenstrual age in infants born before 32 weeks (Jensen 2019) [r3]; RDS severity judged by oxygen and pressure needs",
    grades: [
      { grade: "No BPD", description: "No respiratory support at 36 weeks' postmenstrual age [r3]", prognosis: "Death or serious respiratory morbidity 10% in that study [r3]" },
      { grade: "Grade 1", description: "Nasal cannula 2 L/min or less [r3]", prognosis: "Risk rises with each grade [r3]" },
      { grade: "Grade 2", description: "Nasal cannula over 2 L/min or non-invasive positive pressure [r3]", prognosis: "Intermediate to high risk" },
      { grade: "Grade 3", description: "Invasive mechanical ventilation [r3]", prognosis: "Death or serious respiratory morbidity 77% in that study [r3]" }
    ]
  },

  timeframes: {
    summary: "RDS typically peaks over the first 2–3 days (clinical convention); BPD is assessed at 36 weeks' postmenstrual age and can affect lungs into childhood.",
    healing: [
      { phase: "Acute RDS and transition", startDay: 0, endDay: 7, description: "Surfactant, support and close monitoring; highest brain haemorrhage risk in the first days" },
      { phase: "Stable growing infant", startDay: 7, endDay: 90, description: "Weaning support, feeding and growth; day range varies widely with gestation" },
      { phase: "After discharge", startDay: 90, endDay: 730, description: "Development and respiratory follow-up to about 2 years and beyond" }
    ],
    milestones: [
      { label: "Highest brain haemorrhage risk", day: 3, note: "First days of life (convention)" },
      { label: "BPD assessed", day: 70, note: "36 weeks' postmenstrual age; day depends on gestation" },
      { label: "Developmental review", day: 730, note: "Corrected age follow-up (convention)" }
    ],
    returnToSport: "Not applicable to infants. Later, children join play and sport according to symptoms and specialist advice."
  },

  clinicalPresentation: {
    symptoms: ["Breathing difficulty from birth or soon after", "Poor feeding tolerance", "Apnoea episodes", "Later: cough, wheeze, breathlessness with activity"],
    signs: ["Tachypnoea, grunting, recession, nasal flaring", "Cyanosis or rising oxygen need", "Apnoea and bradycardia", "Low or asymmetrical tone, or stiff extensor posturing"]
  },

  assessment: {
    subjective: ["Gestation at birth, corrected age and weight", "Respiratory course: surfactant, ventilation days, current support and FiO2", "Brain imaging, ductus, infection, feeding and bone health results", "Nursing view of tolerance to handling", "Parents' goals and confidence"],
    observation: ["Watch before touching: colour, SpO2, heart rate, breathing pattern, state and stress cues", "Posture, spontaneous movements and self-regulation", "Lines, tubes and skin integrity"],
    palpation: ["Only if needed, with warm hands and team agreement; avoid compression of the chest wall"],
    rangeOfMotion: ["Gentle observation of spontaneous movement; passive handling only if indicated and safe for bone health"],
    strength: ["Observe antigravity movement and head control appropriate to corrected age"],
    neuro: ["Tone, reflexes and quality of general movements by a trained assessor"],
    functional: ["State regulation, feeding coordination, positioning comfort", "Later: motor milestones by corrected age"],
    specialTests: [
      { name: "Pre-ductal or post-ductal pulse oximetry trend", purpose: "Detect instability before, during and after handling", procedure: "Continuous monitoring with a stable trace.", positive: "Values leaving the ordered range. The guideline target for preterm babies on oxygen in the acute phase is 90–94% with alarms at 89–95% [r2]; established BPD, pulmonary hypertension or older infants often have a different ordered range (clinical convention).", refs: ["r2"] }
    ],
    clinicalRules: [{ name: "European RDS guideline targets", description: "Oxygen saturation 90–94% and core temperature 36.5–37.5 °C in preterm babies with RDS [r2]." }],
    outcomeMeasures: [
      { name: "General Movements Assessment", use: "Early neurological screening by a certified assessor" },
      { name: "Hammersmith Infant Neurological Examination", use: "Neurological follow-up in infancy" },
      { name: "Bayley Scales of Infant and Toddler Development", use: "Motor and cognitive follow-up" }
    ],
    imaging: [
      { modality: "Chest radiograph", indication: "RDS severity, tube position, air leak or collapse", findings: "Fine granular opacity and air bronchograms in RDS; cystic or streaky change in BPD" },
      { modality: "Lung ultrasound", indication: "Where available, may inform surfactant need [r2]", findings: "Collapse, B-lines" },
      { modality: "Cranial ultrasound", indication: "Screening for intraventricular haemorrhage", findings: "Haemorrhage or white matter change" }
    ]
  },

  differentials: [
    { name: "Transient tachypnoea of the newborn", distinguishing: "Usually more mature infant, settles quickly" },
    { name: "Congenital pneumonia or sepsis", id: "pneumonia", distinguishing: "Infection risk factors, instability, cultures" },
    { name: "Pneumothorax", distinguishing: "Sudden deterioration, reduced air entry, transillumination or imaging" },
    { name: "Congenital heart disease or pulmonary hypertension", distinguishing: "Hypoxaemia out of proportion, echocardiogram" }
  ],
  redFlags: [
    "Apnoea, bradycardia or desaturation that does not recover promptly: call the neonatal team",
    "Sudden deterioration on support: consider displaced or blocked tube or pneumothorax; call for urgent help",
    "New unexplained pain, swelling or reduced limb movement: possible fracture, stop handling and report",
    "After discharge: blue or grey colour, pauses in breathing, floppiness or severe recession: call emergency services",
    "After discharge: poor feeding, fewer wet nappies, fever, unusual sleepiness, faster or harder breathing or a higher home oxygen need: same-day medical review (clinical convention)"
  ],

  management: {
    principles: "Protect the lungs and brain, keep the infant warm, stable and undisturbed, and support the family. Every physiotherapy contact is agreed with the bedside nurse, timed around care and sleep, and stopped at the first signs of instability.",
    medical: [
      { name: "Antenatal corticosteroids when preterm birth is threatened", description: "Given to the mother in an appropriate window [r2].", evidence: "strong", recommendation: "recommended", refs: ["r2"] },
      { name: "Non-invasive support (CPAP) from birth and early surfactant", description: "Lung-protective approach that avoids intubation where possible [r2].", evidence: "strong", recommendation: "recommended", refs: ["r2"] },
      { name: "Caffeine", description: "In very low birth weight infants treated for apnoea, improved survival without neurodevelopmental disability at 18–21 months [r6].", evidence: "strong", recommendation: "recommended", refs: ["r6"] },
      { name: "Oxygen saturation target of about 90–94%", description: "Guideline target [r2]. In infants under 28 weeks, a lower range (85–89%) had more deaths and necrotising enterocolitis but less treated retinopathy than 91–95% [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r8"] },
      { name: "Late systemic dexamethasone in selected infants", description: "Reduces BPD from 7 days of age in infants who cannot wean; a specialist decision balancing harms [r10,r11].", evidence: "moderate", recommendation: "consider", refs: ["r10", "r11"] },
      { name: "Early systemic dexamethasone", description: "Harms such as cerebral palsy outweigh benefit [r10].", evidence: "moderate", recommendation: "not-recommended", refs: ["r10"] }
    ],
    physio: [
      { name: "Routine chest physiotherapy in ventilated or extubating infants", description: "Evidence is insufficient: trials are small and safety data poor [r4,r5]. A case-control study associated destructive brain lesions with more treatments in extremely preterm infants [r12]; later data from the same and another unit did not confirm causation [r13,r14].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r4", "r5", "r12", "r13", "r14"] },
      { name: "Targeted airway clearance for significant collapse or secretions", description: "Only on a specific medical request by experienced neonatal staff, stable infant, no contraindications. No percussion or vibration in the first days or with fragile bone or IVH (convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Positioning and developmental care", description: "Flexed, midline, supported postures, changed with care; prone only with continuous monitoring, and move to supine, flat sleeping without positioning aids as soon as medically possible and well before discharge [r18]. Head midline has very low certainty evidence for haemorrhage outcomes [r15].", evidence: "very-limited", recommendation: "consider", refs: ["r15", "r18"] },
      { name: "Kangaroo (skin-to-skin) care", description: "Likely reduces mortality and infection in low birth weight or preterm infants, mostly from low and lower-middle income settings [r16].", evidence: "moderate", recommendation: "recommended", refs: ["r16"] },
      { name: "Early developmental intervention after discharge", description: "May improve motor and cognitive outcomes in infancy [r9].", evidence: "limited", recommendation: "recommended", refs: ["r9"] }
    ],
    education: [
      "Coach parents to read stress cues and pause.",
      "Always put your baby to sleep on their back on a firm, flat surface at home, even though prone may have been used on monitors in hospital [r18,r19].",
      "Keep home and car smoke-free and limit contact with people who are unwell; never allow smoking or flames near home oxygen.",
      "Ask your team about RSV protection before winter.",
      "Use corrected age when thinking about milestones."
    ]
  },

  rehab: {
    overview: "Progress is led by physiological stability and corrected age, not by calendar. Stop with any instability.",
    stages: [
      {
        name: "Unstable or very early neonatal intensive care",
        timeframe: "First days, especially the smallest infants",
        goals: ["Protect brain and lungs", "Support sleep and comfort", "Involve parents"],
        precautions: ["Minimal handling; no percussion or vibration", "No head-down position"],
        exercises: [
          { name: "Observation and advice on nesting", dosage: "At care times only", cues: "Do not wake for physiotherapy" },
          { name: "Head and trunk midline support", dosage: "As unit protocol", cues: "Move head and body as one" },
          { name: "Still containment hold by parent", dosage: "As tolerated", cues: "Warm hands, no stroking" }
        ],
        progressionCriteria: ["Stable heart rate, SpO2 and temperature with cares", "Neonatal team agrees more activity is appropriate"]
      },
      {
        name: "Stable, growing infant",
        timeframe: "Weeks",
        goals: ["Comfortable postures and self-regulation", "Support feeding and growth", "Parent confidence"],
        precautions: ["Stop with stress cues or desaturation", "Gentle handling because bones may be fragile", "Prone only on continuous monitoring; change to supine sleep once medically possible [r18]"],
        exercises: [
          { name: "Skin-to-skin care", dosage: "As long as tolerated, daily where possible", cues: "Keep the airway straight and visible" },
          { name: "Supported flexion and hands-to-midline", dosage: "Short sessions at care times" },
          { name: "Supported prone when awake and monitored", dosage: "Brief, as tolerated" }
        ],
        progressionCriteria: ["Tolerates handling and position changes", "Support weaning steadily"]
      },
      {
        name: "Preparing for home",
        timeframe: "Around term-corrected age",
        goals: ["Parents handle and position safely", "Follow-up arranged"],
        precautions: ["Model back sleeping on a flat surface well before discharge [r18]", "Back to sleep at home [r19]", "Oxygen tubing and monitor safety if used"],
        exercises: [
          { name: "Awake, supervised tummy time", dosage: "Short, frequent", cues: "Stop if distressed or colour changes" },
          { name: "Face-to-face visual and voice play", dosage: "Little and often" },
          { name: "Side-lying play with hands together", dosage: "A few minutes when awake and watched" }
        ],
        progressionCriteria: ["Safe home plan", "Stable on the home oxygen plan if needed"]
      },
      {
        name: "Infancy follow-up",
        timeframe: "First 2 years, corrected age",
        goals: ["Monitor motor development", "Build endurance through play", "Early referral for concerns"],
        precautions: ["Adjust activity during respiratory infections"],
        exercises: [
          { name: "Floor play, rolling and sitting practice", dosage: "Daily, child-led" },
          { name: "Active play building to crawling and walking", dosage: "Daily as tolerated", cues: "Watch breathing and rest" },
          { name: "Structured developmental programme", dosage: "Per service" }
        ],
        progressionCriteria: ["Milestones for corrected age, or referral to early intervention", "Respiratory health stable on specialist follow-up"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Specialist advice for children with ongoing oxygen need or pulmonary hypertension", "Asthma-like symptoms assessed and managed"],
    tests: []
  },

  prognosis: "Most preterm infants with RDS recover, especially at later gestations. BPD severity predicts later respiratory and developmental problems [r3]; many children improve with growth but some keep reduced lung function.",
  prevention: ["Preventing preterm birth and antenatal steroids when it threatens [r2]", "CPAP, early surfactant, caffeine and gentle ventilation [r2,r6]", "Smoke-free home and infection prevention after discharge"],
  clinicalPearls: [
    "If in doubt, do not handle; watch and return later.",
    "The monitor shows trouble late; read the baby's stress cues too.",
    "Fragile bones and brains make percussion a poor default.",
    "Correct for prematurity when judging milestones.",
    "Parents are the best long-term therapists."
  ],
  related: ["bronchiolitis", "pneumonia", "atelectasis", "cerebral-palsy"],

  safety: {
    beforeTreatment: [
      "Clear indication and agreement from the neonatal team and bedside nurse; check orders",
      "Gestation, corrected age, weight, cranial ultrasound, air leak, bone health and platelet or clotting results",
      "Support settings, tube position and security, lines including umbilical catheters, SpO2 range, temperature",
      "Time of last feed and recent sleep; hand hygiene and infection control"
    ],
    stopCriteria: [
      "Apnoea, bradycardia or desaturation: stop, settle the infant and alert nursing or medical staff",
      "Colour change, marked change in heart rate or blood pressure, or temperature falling below 36.5 °C [r2]",
      "Stress cues that do not settle, or increased work of breathing or oxygen need",
      "Any suspected tube or line displacement, bleeding, vomiting or new limb swelling"
    ],
    precautions: [
      "Absolute or strong relative contraindications to manual chest techniques (convention): recent or evolving IVH, extreme prematurity in the first days, untreated pneumothorax, pulmonary haemorrhage, low platelets, metabolic bone disease or rib fracture, pulmonary hypertension, instability",
      "Rib fractures have followed chest physiotherapy in young infants, very rarely [r17]; preterm bone can fracture with routine handling [r7]",
      "Suction only as needed, to a pre-measured depth not beyond the tube tip (convention)",
      "No head-down positioning; keep head and neck in line with the trunk"
    ]
  },

  references: [
    { id: "r1", citation: "Ohuma EO, Moller AB, Bradley E, et al. National, regional, and global estimates of preterm birth in 2020, with trends from 2010: a systematic analysis. Lancet. 2023;402(10409):1261-1271.", pmid: "37805217", doi: "10.1016/S0140-6736(23)00878-4", type: "systematic-review", year: 2023 },
    { id: "r2", citation: "Sweet DG, Carnielli VP, Greisen G, et al. European Consensus Guidelines on the Management of Respiratory Distress Syndrome: 2022 Update. Neonatology. 2023;120(1):3-23.", pmid: "36863329", doi: "10.1159/000528914", type: "clinical-practice-guideline", year: 2023 },
    { id: "r3", citation: "Jensen EA, Dysart K, Gantz MG, et al. The Diagnosis of Bronchopulmonary Dysplasia in Very Preterm Infants. An Evidence-based Approach. Am J Respir Crit Care Med. 2019;200(6):751-759.", pmid: "30995069", doi: "10.1164/rccm.201812-2348OC", type: "cohort", year: 2019 },
    { id: "r4", citation: "Hough JL, Flenady V, Johnston L, et al. Chest physiotherapy for reducing respiratory morbidity in infants requiring ventilatory support. Cochrane Database Syst Rev. 2008;2008(3):CD006445.", pmid: "18646156", doi: "10.1002/14651858.CD006445.pub2", type: "systematic-review", year: 2008 },
    { id: "r5", citation: "Flenady VJ, Gray PH. Chest physiotherapy for preventing morbidity in babies being extubated from mechanical ventilation. Cochrane Database Syst Rev. 2002;(2):CD000283.", pmid: "12076390", doi: "10.1002/14651858.CD000283", type: "systematic-review", year: 2002 },
    { id: "r6", citation: "Schmidt B, Roberts RS, Davis P, et al. Long-term effects of caffeine therapy for apnea of prematurity. N Engl J Med. 2007;357(19):1893-902.", pmid: "17989382", doi: "10.1056/NEJMoa073679", type: "rct", year: 2007 },
    { id: "r7", citation: "Saif SA, Maghoula M, Babiker A, et al. A multidisciplinary and a comprehensive approach to reducing fragility fractures in preterm infants. Curr Pediatr Rev. 2024;20(4):434-443.", pmid: "36545738", doi: "10.2174/1573396319666221221122013", type: "narrative-review", year: 2024 },
    { id: "r8", citation: "Askie LM, Darlow BA, Finer N, et al. Association Between Oxygen Saturation Targeting and Death or Disability in Extremely Preterm Infants in the Neonatal Oxygenation Prospective Meta-analysis Collaboration. JAMA. 2018;319(21):2190-2201.", pmid: "29872859", doi: "10.1001/jama.2018.5725", type: "meta-analysis", year: 2018 },
    { id: "r9", citation: "Orton J, Doyle LW, Tripathi T, et al. Early developmental intervention programmes provided post hospital discharge to prevent motor and cognitive impairment in preterm infants. Cochrane Database Syst Rev. 2024;2(2):CD005495.", pmid: "38348930", doi: "10.1002/14651858.CD005495.pub5", type: "systematic-review", year: 2024 },
    { id: "r10", citation: "van de Loo M, van Kaam A, Offringa M, et al. Corticosteroids for the prevention and treatment of bronchopulmonary dysplasia: an overview of systematic reviews. Cochrane Database Syst Rev. 2024;4(4):CD013271.", pmid: "38597338", doi: "10.1002/14651858.CD013271.pub2", type: "systematic-review", year: 2024 },
    { id: "r11", citation: "Doyle LW, Cheong JL, Hay S, et al. Late (>= 7 days) systemic postnatal corticosteroids for prevention of bronchopulmonary dysplasia in preterm infants. Cochrane Database Syst Rev. 2021;11(11):CD001145.", pmid: "34758507", doi: "10.1002/14651858.CD001145.pub5", type: "systematic-review", year: 2021 },
    { id: "r12", citation: "Harding JE, Miles FK, Becroft DM, et al. Chest physiotherapy may be associated with brain damage in extremely premature infants. J Pediatr. 1998;132(3 Pt 1):440-4.", pmid: "9544898", doi: "10.1016/s0022-3476(98)70017-4", type: "case-control", year: 1998 },
    { id: "r13", citation: "Knight DB, Bevan CJ, Harding JE, et al. Chest physiotherapy and porencephalic brain lesions in very preterm infants. J Paediatr Child Health. 2001;37(6):554-8.", pmid: "11903834", doi: "10.1046/j.1440-1754.2001.00706.x", type: "cohort", year: 2001 },
    { id: "r14", citation: "Beeby PJ, Henderson-Smart DJ, Lacey JL, et al. Short- and long-term neurological outcomes following neonatal chest physiotherapy. J Paediatr Child Health. 1998;34(1):60-2.", pmid: "9568944", doi: "10.1046/j.1440-1754.1998.00155.x", type: "cohort", year: 1998 },
    { id: "r15", citation: "Romantsik O, Calevo MG, Bruschettini M. Head midline position for preventing the occurrence or extension of germinal matrix-intraventricular haemorrhage in preterm infants. Cochrane Database Syst Rev. 2020;7(7):CD012362.", pmid: "32639053", doi: "10.1002/14651858.CD012362.pub3", type: "systematic-review", year: 2020 },
    { id: "r16", citation: "Olsson E, Thernström Blomqvist Y, Conde-Agudelo A, et al. Kangaroo mother care to reduce morbidity and mortality in low birthweight infants. Cochrane Database Syst Rev. 2026;11(11):CD002771.", pmid: "43039027", doi: "10.1002/14651858.CD002771.pub5", type: "systematic-review", year: 2026 },
    { id: "r17", citation: "Chalumeau M, Foix-L'Helias L, Scheinmann P, et al. Rib fractures after chest physiotherapy for bronchiolitis or pneumonia in infants. Pediatr Radiol. 2002;32(9):644-7.", pmid: "12195303", doi: "10.1007/s00247-002-0755-y", type: "other", year: 2002 },
    { id: "r18", citation: "Goodstein MH, Stewart DL, Keels EL, et al. Transition to a Safe Home Sleep Environment for the NICU Patient. Pediatrics. 2021;148(1):e2021052046.", pmid: "34155135", doi: "10.1542/peds.2021-052046", type: "clinical-practice-guideline", year: 2021 },
    { id: "r19", citation: "Moon RY, Carlin RF, Hand I, et al. Sleep-Related Infant Deaths: Updated 2022 Recommendations for Reducing Infant Deaths in the Sleep Environment. Pediatrics. 2022;150(1):e2022057990.", pmid: "35726558", doi: "10.1542/peds.2022-057990", type: "clinical-practice-guideline", year: 2022 }
  ],
  animation: {
    title: "Preterm lungs: collapse, support and slow development",
    phases: [
      {
        type: "moi", label: "Early birth", duration: 6, view: "lateral", environment: "icu",
        actors: [{ id: "athlete", kit: "child" }],
        keyframes: [{ t: 0, pose: "bed-supine" }, { t: 5.5, pose: "bed-supine" }],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "mon", type: "monitor" }, { id: "vent", type: "ventilator" }],
        highlights: [{ t: [1, 6], at: "chest" }],
        captions: [
          { t: 0, text: "A baby born early has lungs that are not yet ready." },
          { t: 2.2, text: "Breathing support and monitoring start straight away." },
          { t: 4.4, text: "Handling is kept gentle and to a minimum." }
        ]
      },
      { type: "zoom", label: "To the lungs", duration: 1.4, to: "chest", captions: [{ t: 0, text: "Inside, many air sacs struggle to stay open." }] },
      {
        type: "closeup", label: "Lungs", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0.5, do: "collapse", target: "rightLowerLobe", amount: 0.5 },
          { t: 0.5, do: "collapse", target: "leftLowerLobe", amount: 0.5 },
          { t: 0.7, do: "label", target: "rightLowerLobe", text: "Collapse" },
          { t: 3.0, do: "recover", target: "rightLowerLobe" },
          { t: 3.0, do: "recover", target: "leftLowerLobe" },
          { t: 3.2, do: "label", target: "rightLowerLobe", text: "Lung stays open" },
          { t: 3.2, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Surfactant and CPAP" },
          { t: 5.8, do: "fibrose", target: "rightUpperLobe" },
          { t: 5.8, do: "fibrose", target: "leftUpperLobe" },
          { t: 6.0, do: "label", target: "rightUpperLobe", at: "peripheralNodule", text: "BPD change" }
        ],
        captions: [
          { t: 0, text: "Without enough surfactant, air sacs collapse on breathing out." },
          { t: 3.0, text: "Surfactant and gentle pressure help the lung stay open." },
          { t: 5.8, text: "In some babies, injury and disrupted growth lead to BPD." }
        ]
      },
      {
        type: "micro", label: "Air sacs", duration: 9, tissue: "alveolus",
        stages: [{ t: 0, stage: "surfactant-loss" }, { t: 1.8, stage: "collapse" }, { t: 3.6, stage: "recruitment" }, { t: 5.8, stage: "recovery" }],
        captions: [
          { t: 0, text: "Surfactant lowers surface tension; preterm lungs lack it." },
          { t: 1.8, text: "Sacs collapse and oxygen cannot cross well." },
          { t: 3.6, text: "Surfactant and pressure support reopen them." },
          { t: 5.8, text: "Lungs keep growing, but injury can leave fewer, larger sacs." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C11" }
};
