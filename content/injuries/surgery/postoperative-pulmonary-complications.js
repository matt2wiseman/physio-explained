export default {
  id: "postoperative-pulmonary-complications",
  name: "Postoperative pulmonary complications",
  shortName: "Post-op lung complications",
  aka: ["PPCs", "postoperative pneumonia", "postoperative atelectasis", "chest infection after surgery", "lung collapse after surgery", "postoperative respiratory failure", "post-op chest"],
  region: "surgery",
  tissues: ["lung", "airway", "muscle"],
  onset: "acute",
  mechanismType: ["surgical", "immobility", "infective"],
  populations: ["people after upper abdominal or chest surgery", "older adults", "smokers and people with lung disease", "people having emergency or long operations"],
  sports: [],
  urgency: "urgent",
  summary: "Atelectasis, pneumonia and respiratory failure after surgery. Screen for risk, teach before the operation, get people upright and breathing early, and escalate deterioration quickly.",
  keyFacts: [
    { label: "How common", value: "11.7% of participants across 255 abdominal surgery trials" },
    { label: "Best physio evidence", value: "One preoperative education and breathing session halved risk after open upper abdominal surgery" },
    { label: "Key screen", value: "ARISCAT risk index: seven easily obtained factors" },
    { label: "Do not rely on", value: "Incentive spirometry: no clear evidence of benefit" },
    { label: "Deterioration", value: "Rising oxygen need or respiratory rate needs urgent medical review" }
  ],
  overview: "Postoperative pulmonary complications (PPCs) are a group of lung problems after surgery, including respiratory infection, respiratory failure, atelectasis, pleural effusion, pneumothorax, bronchospasm and aspiration. Perioperative research uses standard European definitions for these events [r1], but studies still define PPCs in different ways, which changes reported rates.\n\nPhysiotherapists screen risk, teach before surgery, get people moving, treat retained secretions and low lung volume, and recognise when someone needs more than physiotherapy.",

  epidemiology: {
    text: "In a population-based cohort of 2,464 surgical patients, 5% had at least one PPC, and 30-day mortality was 19.5% with a PPC against 0.5% without [r2]. Rates are higher after abdominal surgery: 11.7% across 255 trials [r3].",
    riskFactors: {
      intrinsic: [
        "Older age [r2]",
        "Low preoperative oxygen saturation or anaemia [r2]",
        "Respiratory infection in the previous month [r2]",
        "Smoking and lung disease (smoking is modifiable) [r4]"
      ],
      extrinsic: [
        "Upper abdominal or chest surgery [r2]",
        "Operation lasting 2 hours or more [r2]",
        "Emergency surgery [r2]",
        "Residual neuromuscular blockade, nasogastric tubes and poor pain control [r4]",
        "Prolonged bed rest (modifiable)"
      ]
    }
  },

  mechanism: {
    summary: "Anaesthesia, pain and lying still shrink lung volumes within minutes to hours. Collapsed, poorly cleared lung then allows secretions to collect and infection to take hold, or gas exchange to fail.",
    sequence: [
      "General anaesthesia and muscle relaxants reduce respiratory drive, muscle tone and lung volume [r4].",
      "Atelectasis forms in the dependent lung in most anaesthetised people [r5].",
      "After surgery, incision pain and sedation limit deep breaths and coughing.",
      "Lying flat or slumped keeps the bases compressed.",
      "Mucus clearance slows and secretions plug small airways.",
      "Infection, worsening collapse or respiratory failure may follow over the next few days."
    ],
    variants: [
      { name: "Atelectasis", description: "Collapsed lung units; common and often quiet, shown on imaging." },
      { name: "Pneumonia", description: "Infection with fever, sputum, raised inflammatory markers and new shadowing." },
      { name: "Aspiration", description: "Inhaled stomach contents or saliva, more likely with reduced consciousness or a nasogastric tube (clinical convention)." },
      { name: "Respiratory failure", description: "Low oxygen or rising carbon dioxide needing high-level support." },
      { name: "Effusion or pneumothorax", description: "Fluid or air around the lung, needing medical management." }
    ]
  },

  anatomy: {
    text: "The diaphragm and intercostal muscles expand the chest, and the lower lobes sit behind and below, where gravity and abdominal contents squeeze them in lying. Cilia move mucus up the airways to be coughed out, and cough needs a deep breath, a closed glottis and strong abdominal muscles.",
    structures: [
      { name: "Diaphragm", role: "Main inspiratory muscle; works less well after upper abdominal surgery" },
      { name: "Lower lobes", role: "Most prone to collapse in the dependent position" },
      { name: "Small airways and cilia", role: "Keep alveoli open and clear mucus" },
      { name: "Alveoli and surfactant", role: "Gas exchange; surfactant resists collapse" },
      { name: "Abdominal and chest wall muscles", role: "Generate cough flow" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Atelectasis is collapse of lung units, mainly in dependent regions. It reduces compliance, impairs oxygenation, raises pulmonary vascular resistance and can contribute to lung injury, and these effects persist after surgery [r5].\n\nVentilation and drive change from the moment of anaesthesia. Atelectasis develops in more than 75% of people given a neuromuscular blocking drug, and the respiratory system may take 6 weeks to return to its preoperative state after major surgery [r4].",
    structures: [
      { name: "Alveoli", effect: "Collapse, shunt and low oxygen levels [r5]" },
      { name: "Small airways", effect: "Mucus plugging and secretion retention" },
      { name: "Lung tissue", effect: "Infection and consolidation" },
      { name: "Pleura", effect: "Small effusions, rarely pneumothorax" }
    ],
    muscles: [
      { name: "Diaphragm", effect: "Reduced movement from pain and reflex inhibition" },
      { name: "Abdominals and intercostals", effect: "Weak, guarded cough" },
      { name: "Peripheral muscles", effect: "Weakness with bed rest reduces mobility and deep breathing" }
    ],
    cellular: [
      { phase: "Collapse", timing: "Minutes to hours", description: "Alveoli close as volume falls and gas is absorbed." },
      { phase: "Inflammation", timing: "Hours to days", description: "Surgery and injured lung recruit neutrophils and increase secretions." },
      { phase: "Infection or recovery", timing: "About days 2–5 and beyond", description: "Bacteria multiply in retained secretions, or re-expanded units recover." }
    ],
    systems: [
      { system: "Respiratory", effect: "Lower lung volumes, shunt and more work of breathing." },
      { system: "Cardiovascular", effect: "Hypoxaemia and sepsis raise heart rate and can trigger arrhythmia." },
      { system: "Nervous", effect: "Sedation and opioids blunt drive and cough; hypoxaemia can present as confusion." },
      { system: "Immune and metabolic", effect: "The stress response and poor nutrition reduce resistance to infection." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Atelectasis begins during anaesthesia and pneumonia usually shows in the first days; lung function takes weeks to recover. Days are typical clinical ranges.",
    healing: [
      { phase: "Collapse and low volumes", startDay: 0, endDay: 3, description: "Highest need for upright positioning, breathing and walking" },
      { phase: "Infection window", startDay: 2, endDay: 7, description: "Watch temperature, sputum, saturation and chest signs" },
      { phase: "Recovery of lung function", startDay: 3, endDay: 42, description: "Respiratory system may take about 6 weeks to return to baseline [r4]" }
    ],
    milestones: [
      { label: "Breathing exercises start", day: 0, note: "As soon as awake, if taught beforehand [r6]" },
      { label: "Walking", day: 1, note: "When stable (clinical convention)" },
      { label: "Trial outcome window", day: 14, note: "PPCs were assessed to day 14 in a key trial [r6]" }
    ],
    returnToSport: "Return to normal activity follows the operation and fitness, usually over weeks. After pneumonia, fatigue can last some weeks; build activity gradually (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Breathlessness or laboured breathing", "Cough, often painful or ineffective", "Fatigue, confusion or feeling unwell", "Sputum that is thicker or discoloured"],
    signs: ["Raised respiratory rate or heart rate", "Falling saturation or rising oxygen need", "Fever", "Reduced breath sounds, crackles or bronchial breathing at the bases", "Purulent sputum", "New shadowing on chest imaging"]
  },

  assessment: {
    subjective: [
      "Operation, anaesthetic details, pain and analgesia",
      "Smoking, lung disease, sleep apnoea, recent respiratory infection",
      "Usual mobility and exercise tolerance",
      "Breathlessness, sputum, chest pain, calf symptoms, swallowing or reflux"
    ],
    observation: ["Position in bed or chair, breathing pattern and accessory muscle use", "Oxygen device and flow, drains, lines, nasogastric tube", "Alertness and speech in sentences", "Trend of respiratory rate, saturation, temperature and blood pressure"],
    palpation: ["Chest expansion, comparing sides and lower ribs", "Palpable secretions or fremitus", "Calf swelling or tenderness"],
    rangeOfMotion: ["Trunk and shoulder movement that lets the person sit upright and expand the chest"],
    strength: ["Cough effectiveness with wound supported", "Sit-to-stand and general strength in frail people"],
    neuro: ["Level of consciousness and ability to protect the airway"],
    functional: ["Mobility level and distance walked today", "Saturation and breathlessness during mobilisation"],
    specialTests: [
      {
        name: "ARISCAT risk index",
        purpose: "Estimate PPC risk before surgery",
        procedure: "Score preoperative saturation, recent respiratory infection, age, anaemia, incision site, surgical duration and emergency status.",
        positive: "A higher score indicates higher risk; use the published weightings and local thresholds.",
        refs: ["r2"]
      },
      {
        name: "Melbourne Group Scale",
        purpose: "Identify a likely PPC with bedside and routine test criteria",
        procedure: "Review temperature, white cell count or antibiotics, imaging, sputum, cultures, saturation, medical diagnosis and unit stay each day.",
        positive: "Four or more of the eight criteria met on the same postoperative day [r6].",
        refs: ["r6"]
      }
    ],
    clinicalRules: [
      { name: "ARISCAT", description: "Seven-factor index developed and validated in a population-based cohort; the validation area under the curve was 88% [r2]. Recalibrate or check locally." }
    ],
    outcomeMeasures: [
      { name: "Respiratory rate, saturation and oxygen requirement", use: "Track response and deterioration" },
      { name: "Borg breathlessness scale", use: "Symptom change with activity" },
      { name: "Mobility scale or distance walked", use: "Daily progression" }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "New signs, hypoxaemia or fever", findings: "Basal atelectasis, consolidation, effusion, pneumothorax" },
      { modality: "Lung ultrasound", indication: "Bedside assessment where skilled operators are available", findings: "Consolidation, fluid or loss of aeration" },
      { modality: "Arterial blood gas", indication: "Rising oxygen need or drowsiness", findings: "Hypoxaemia or carbon dioxide retention" },
      { modality: "Sputum culture and bloods", indication: "Suspected infection", findings: "Organism and inflammatory markers" }
    ]
  },

  differentials: [
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, chest pain or collapse, often with a clear chest." },
    { name: "Fluid overload or heart failure", id: "heart-failure", distinguishing: "Orthopnoea, weight gain, bibasal crackles, raised jugular pressure." },
    { name: "Aspiration pneumonia", id: "aspiration-pneumonia", distinguishing: "Coughing with swallowing, reduced consciousness, vomiting." },
    { name: "Pneumothorax", id: "pneumothorax", distinguishing: "Sudden pain and breathlessness with reduced breath sounds on one side." },
    { name: "Sepsis from the abdomen or wound", id: "abdominal-surgery-recovery", distinguishing: "Abdominal pain, wound signs or anastomotic concern." },
    { name: "Acute coronary syndrome", id: "acute-coronary-syndrome", distinguishing: "Chest pressure, sweating, ECG and troponin changes." }
  ],

  redFlags: [
    "Saturation below the ordered target, rising oxygen need, very fast breathing or exhaustion: activate the rapid response team.",
    "New drowsiness or confusion, cyanosis or silent chest: urgent medical help.",
    "New or worsening leg weakness or numbness, or severe back pain, with or after an epidural: do not stand; emergency anaesthetic review (clinical convention).",
    "Sudden breathlessness with chest pain, haemoptysis, collapse or calf swelling: possible embolism; stop activity and call for help.",
    "Fever with hypotension or a new fast heart rate: possible sepsis; escalate at once."
  ],

  management: {
    principles: "Match treatment to the problem found: low volume needs upright positioning, movement and deep breathing; retained secretions need clearance and an effective cough; failing gas exchange needs medical escalation. Good pain relief makes all three possible.",
    medical: [
      { name: "Lung-protective ventilation and low inspired oxygen during anaesthesia", description: "Low FiO2 had high-certainty evidence and lung-protective ventilation moderate-certainty evidence for fewer PPCs in abdominal surgery.", evidence: "strong", recommendation: "recommended", refs: ["r3"] },
      { name: "Analgesia including epidural, and nutrition", description: "Both reduced PPCs with moderate certainty; epidurals can lower blood pressure.", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Non-invasive ventilation for established hypoxaemic failure", description: "In 293 ICU patients after abdominal surgery with hypoxaemic failure, it reduced reintubation within 7 days (33.1% vs 45.5%). Needs trained staff and surgical agreement after upper gastrointestinal surgery (clinical convention).", evidence: "moderate", recommendation: "recommended", refs: ["r12"] },
      { name: "Antibiotics and treatment of the cause", description: "Guided by cultures, imaging and local policy.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Preoperative education and breathing exercise training", description: "Single session before elective open upper abdominal surgery halved PPCs, with an absolute risk reduction of 15% (NNT 7) [r6]; pooled data from two trials gave 47% lower odds [r7]. It also reduced purulent sputum, oxygen therapy and antibiotic prescriptions [r8].", evidence: "strong", recommendation: "recommended", refs: ["r6", "r7", "r8"] },
      { name: "Preoperative inspiratory muscle training", description: "Threshold training over days to weeks before cardiac or major abdominal surgery reduced atelectasis (RR 0.53) and pneumonia (RR 0.45), with blinding and publication bias concerns.", evidence: "moderate", recommendation: "consider", refs: ["r9"] },
      { name: "Early mobilisation", description: "Three abdominal surgery trials showed fewer PPCs (moderate certainty), though the dose is unclear.", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Deep breathing, huffing and supported cough", description: "For atelectasis and retained secretions; pooled breathing exercise trials showed benefit with low certainty.", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Education and nursing bundle", description: "A before-after programme of education, incentive spirometry, coughing and deep breathing, oral care, getting out of bed and head-up positioning was followed by less pneumonia (2.6% to 1.6%).", evidence: "limited", recommendation: "consider", refs: ["r11"] },
      { name: "Incentive spirometry alone", description: "No statistically significant benefit over no treatment or other physiotherapy, with low-quality evidence.", evidence: "limited", recommendation: "not-recommended", refs: ["r10"] },
      { name: "Routine CPAP for everyone", description: "A trial of 4,793 people aged 50 or over after elective open major abdominal surgery found prophylactic CPAP did not reduce pneumonia, reintubation or death at 30 days (8.1% vs 8.2%) [r13]; pooled trials agree [r3]. Keep positive pressure for treating a clear problem, after checking contraindications and with surgical agreement after upper gastrointestinal surgery.", evidence: "moderate", recommendation: "not-recommended", refs: ["r13", "r3"] }
    ],
    education: [
      "Breathe deeply and cough as soon as you wake, even if it is sore.",
      "Sit up and get out of bed with help as often as you are able.",
      "Stopping smoking before surgery lowers risk.",
      "Tell staff if you feel more breathless, hot or confused."
    ]
  },

  rehab: {
    overview: "Screen and teach before surgery, then progress each day on observations, work of breathing and mobility. The aim is prevention; treatment intensity rises for a chest that is deteriorating, with early escalation. Dosages are clinical conventions.",
    stages: [
      {
        name: "Preoperative preparation",
        timeframe: "Within about 6 weeks before surgery",
        goals: ["Identify high risk", "Teach breathing and early walking", "Support smoking cessation"],
        precautions: ["Screen for unstable heart or lung disease before training"],
        exercises: [
          { name: "Deep breathing with breath hold", dosage: "Practise sets of 5; start after waking (clinical convention)", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Supported huff and cough", dosage: "2–3 cycles", figure: { pose: "ex-splint-cough", view: "lateral", props: ["chair", "pillow"] } },
          { name: "Inspiratory muscle training (higher risk)", dosage: "Threshold device, load set from strength testing, daily for at least 2 weeks (clinical convention)", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } },
          { name: "Walking or cycling", dosage: "20–30 minutes, moderate effort, most days", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Can demonstrate technique without prompting", "Knows to start on waking"]
      },
      {
        name: "Acute postoperative prevention and treatment",
        timeframe: "Days 0–3",
        goals: ["Restore lung volume", "Clear secretions", "Get upright and walking"],
        precautions: ["Check observations, analgesia, orthostatic tolerance, drains and lines", "Follow surgical restrictions on positive pressure and head-down tipping"],
        exercises: [
          { name: "Upright positioning", dosage: "Sit upright in bed or chair; change positions about every 2 hours while in bed (clinical convention)", cues: "Head of bed up, not slumped" },
          { name: "Deep breaths with 3 s hold, then huff and supported cough", dosage: "5 breaths, 2 huffs, every waking hour", figure: { pose: "ex-huff", view: "lateral", props: ["chair"] } },
          { name: "Sit on edge of bed", dosage: "With observations, before standing", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Walking", dosage: "Short walks several times a day, monitored by saturation and breathlessness" }
        ],
        progressionCriteria: ["Saturation at target with stable or falling oxygen need", "Clears secretions with an effective cough", "Walks with minimal help"]
      },
      {
        name: "Ward recovery",
        timeframe: "Days 3–14",
        goals: ["Wean oxygen", "Increase walking", "Prepare for discharge"],
        precautions: ["Stop and reassess for new chest signs or fever"],
        exercises: [
          { name: "Walking", dosage: "3–4 times daily, rating 3–5 of 10 breathlessness, progressed" },
          { name: "Sit-to-stand", dosage: "2–3 × 8, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Stairs or step-ups", dosage: "As needed for home", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Breathing exercises while secretions remain", dosage: "Several times daily", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Stable observations on room air or home oxygen plan", "Independent mobility for home", "Knows warning signs"]
      },
      {
        name: "Home and fitness",
        timeframe: "Weeks 2 onwards",
        goals: ["Return to usual fitness", "Keep off tobacco", "Recognise relapse"],
        precautions: ["Follow surgical lifting and wound advice"],
        exercises: [
          { name: "Walking", dosage: "Build to 30 minutes daily", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Marching on the spot (poor weather)", dosage: "2 × 1–2 minutes", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Strength exercises", dosage: "1–3 × 8–12, 2 days a week when cleared", figure: { pose: "ex-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Exercise tolerance close to before surgery", "No ongoing respiratory symptoms"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Symptoms and oxygen levels back to the person's baseline", "Surgeon clearance for heavier effort", "Gradual activity tolerated without setbacks"],
    tests: ["Six-minute walk test"]
  },

  prognosis: "Many cases of atelectasis resolve with breathing, movement and good analgesia. Pneumonia and respiratory failure prolong stay and are associated with much higher mortality [r2]. Lung function can take weeks to recover [r4].",
  prevention: [
    "Preoperative physiotherapy for high-risk and upper abdominal surgery [r6]",
    "Stop smoking and treat anaemia and infections before surgery [r4]",
    "Lung-protective anaesthesia and good analgesia [r3]",
    "Early mobilisation and oral care [r3,r11]"
  ],
  clinicalPearls: [
    "A clear chest on auscultation does not exclude atelectasis; watch the oxygen and respiratory rate trends",
    "Confusion in an older person may be the first sign of hypoxaemia or pneumonia",
    "Weak cough with a sore wound often improves once analgesia is timed to the session",
    "If mobility alone solves the problem, spend time on walking rather than on devices"
  ],
  related: ["abdominal-surgery-recovery", "pneumonia", "aspiration-pneumonia", "acute-respiratory-failure", "pulmonary-embolism", "cardiac-surgery"],

  safety: {
    beforeTreatment: [
      "Observation chart trend, oxygen order, early warning score and recent medical review",
      "Chest imaging, blood gases, haemoglobin and INR or anticoagulation where available",
      "Operation note: surgical restrictions, epidural, drains, chest tubes and nasogastric tube",
      "Recent upper gastrointestinal, oesophageal or lung surgery, undrained pneumothorax or haemodynamic instability before any positive pressure or manual technique",
      "Pain, nausea and time since last meal or feed"
    ],
    stopCriteria: [
      "Saturation below the ordered target despite oxygen, or a rising respiratory rate and exhaustion: stop and call the rapid response team (clinical convention; follow local policy)",
      "In people at risk of carbon dioxide retention, use the prescribed lower saturation target (often 88–92%) and escalate new drowsiness (clinical convention; follow local policy)",
      "New hypotension, chest pain, new irregular or very fast pulse, or a fall in consciousness (clinical convention; follow local policy)",
      "Fresh blood in sputum, sudden pleuritic pain or one-sided breath sounds",
      "Dizziness or faintness on sitting or standing: return to lying or sitting and recheck"
    ],
    precautions: [
      "Do not use positive pressure (CPAP, IPPB, mask PEP) with an undrained pneumothorax, significant haemodynamic instability or recent oesophageal or gastric surgery without surgical approval (clinical convention; follow local policy)",
      "Also get medical clearance before positive pressure with reduced consciousness or an unprotected airway, vomiting, ileus or bowel obstruction, or recent facial, skull base or upper airway surgery (clinical convention)",
      "No nasal or pharyngeal suction after oesophageal, gastric or upper airway surgery without surgical approval; take care with anticoagulation and low platelets (clinical convention)",
      "No percussion or vibration over fresh wounds or unstable ribs (clinical convention)",
      "Avoid head-down postural drainage after recent abdominal or chest surgery, with raised intracranial pressure or reflux risk (clinical convention)",
      "Keep chest drains below the chest and do not clamp them",
      "Check leg power and blood pressure before standing with an epidural",
      "Infection control, with airborne precautions for possible transmissible pathogens"
    ]
  },

  references: [
    { id: "r1", citation: "Jammer I, Wickboldt N, Sander M, et al. Standards for definitions and use of outcome measures for clinical effectiveness research in perioperative medicine: European Perioperative Clinical Outcome (EPCO) definitions: a statement from the ESA-ESICM joint taskforce on perioperative outcome measures. Eur J Anaesthesiol. 2015;32(2):88-105.", pmid: "25058504", doi: "10.1097/EJA.0000000000000118", type: "consensus-statement", year: 2015 },
    { id: "r2", citation: "Canet J, Gallart L, Gomar C, et al. Prediction of postoperative pulmonary complications in a population-based surgical cohort. Anesthesiology. 2010;113(6):1338-1350.", pmid: "21045639", doi: "10.1097/ALN.0b013e3181fc6e0a", type: "cohort", year: 2010 },
    { id: "r3", citation: "Huang C, Zhao X, Geng S, et al. Non-drug perioperative interventions to reduce postoperative pulmonary complications after abdominal surgery: systematic review and meta-analysis. BMJ. 2026;393:e089001.", pmid: "41956522", doi: "10.1136/bmj-2025-089001", type: "meta-analysis", year: 2026 },
    { id: "r4", citation: "Miskovic A, Lumb AB. Postoperative pulmonary complications. Br J Anaesth. 2017;118(3):317-334.", pmid: "28186222", doi: "10.1093/bja/aex002", type: "narrative-review", year: 2017 },
    { id: "r5", citation: "Duggan M, Kavanagh BP. Pulmonary atelectasis: a pathogenic perioperative entity. Anesthesiology. 2005;102(4):838-854.", pmid: "15791115", doi: "10.1097/00000542-200504000-00021", type: "narrative-review", year: 2005 },
    { id: "r6", citation: "Boden I, Skinner EH, Browning L, et al. Preoperative physiotherapy for the prevention of respiratory complications after upper abdominal surgery: pragmatic, double blinded, multicentre randomised controlled trial. BMJ. 2018;360:j5916.", pmid: "29367198", doi: "10.1136/bmj.j5916", type: "rct", year: 2018 },
    { id: "r7", citation: "Boden I, Reeve J, Jernås A, et al. Preoperative physiotherapy prevents postoperative pulmonary complications after major abdominal surgery: a meta-analysis of individual patient data. J Physiother. 2024;70(3):216-223.", pmid: "38472053", doi: "10.1016/j.jphys.2024.02.012", type: "meta-analysis", year: 2024 },
    { id: "r8", citation: "Boden I, Reeve J, Robertson IK, et al. Effects of preoperative physiotherapy on signs and symptoms of pulmonary collapse and infection after major abdominal surgery: secondary analysis of the LIPPSMAck-POP multicentre randomised controlled trial. Perioper Med (Lond). 2021;10(1):36.", pmid: "34689825", doi: "10.1186/s13741-021-00206-3", type: "rct", year: 2021 },
    { id: "r9", citation: "Katsura M, Kuriyama A, Takeshima T, et al. Preoperative inspiratory muscle training for postoperative pulmonary complications in adults undergoing cardiac and major abdominal surgery. Cochrane Database Syst Rev. 2015;2015(10):CD010356.", pmid: "26436600", doi: "10.1002/14651858.CD010356.pub2", type: "systematic-review", year: 2015 },
    { id: "r10", citation: "do Nascimento Junior P, Módolo NS, Andrade S, et al. Incentive spirometry for prevention of postoperative pulmonary complications in upper abdominal surgery. Cochrane Database Syst Rev. 2014;2014(2):CD006058.", pmid: "24510642", doi: "10.1002/14651858.CD006058.pub3", type: "systematic-review", year: 2014 },
    { id: "r11", citation: "Cassidy MR, Rosenkranz P, McCabe K, et al. I COUGH: reducing postoperative pulmonary complications with a multidisciplinary patient care program. JAMA Surg. 2013;148(8):740-745.", pmid: "23740240", doi: "10.1001/jamasurg.2013.358", type: "cohort", year: 2013 },
    { id: "r12", citation: "Jaber S, Lescot T, Futier E, et al. Effect of Noninvasive Ventilation on Tracheal Reintubation Among Patients With Hypoxemic Respiratory Failure Following Abdominal Surgery: A Randomized Clinical Trial. JAMA. 2016;315(13):1345-1353.", pmid: "26975890", doi: "10.1001/jama.2016.2706", type: "rct", year: 2016 },
    { id: "r13", citation: "PRISM trial group. Postoperative continuous positive airway pressure to prevent pneumonia, re-intubation, and death after major abdominal surgery (PRISM): a multicentre, open-label, randomised, phase 3 trial. Lancet Respir Med. 2021;9(11):1221-1230.", pmid: "34153272", doi: "10.1016/S2213-2600(21)00089-8", type: "rct", year: 2021 }
  ],

  animation: {
    title: "How the lungs get into trouble after surgery",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "bed-supine", root: { x: 0 } },
          { t: 3.0, pose: "bed-supine", root: { x: 0 } },
          { t: 5.0, pose: "bed-semi", root: { x: 0 } },
          { t: 6.5, pose: "bed-semi", root: { x: 0 } }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "mon", type: "monitor" }],
        highlights: [{ t: [1.5, 7], at: "chest" }],
        captions: [
          { t: 0, text: "After surgery the person lies flat, sore and sleepy." },
          { t: 2.5, text: "Breaths are small and coughing hurts, so secretions stay put." },
          { t: 5.0, text: "Sitting up is the first step to opening the lung bases." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "The bases of the lungs are squeezed first." }] },
      {
        type: "closeup", label: "Inside the chest", duration: 10, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "highlight", target: "diaphragm" },
          { t: 0.4, do: "label", target: "diaphragm", at: "rightDome", text: "Moves less" },
          { t: 2.0, do: "collapse", target: "rightLowerLobe", amount: 0.6 },
          { t: 2.0, do: "collapse", target: "leftLowerLobe", amount: 0.5 },
          { t: 2.4, do: "label", target: "rightLowerLobe", text: "Atelectasis" },
          { t: 4.2, do: "plug", target: "bronchialTree", at: "rightLowerBronchus" },
          { t: 4.4, do: "label", target: "bronchialTree", text: "Mucus plug" },
          { t: 6.0, do: "consolidate", target: "rightLowerLobe", amount: 0.7 },
          { t: 6.2, do: "label", target: "rightLowerLobe", text: "Infection" },
          { t: 8.0, do: "clear", target: "bronchialTree" },
          { t: 8.2, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Mucus cleared" },
          { t: 8.3, do: "reset", target: "rightLowerLobe" },
          { t: 8.3, do: "reset", target: "leftLowerLobe" },
          { t: 8.5, do: "label", target: "rightLowerLobe", text: "Re-expanded" }
        ],
        captions: [
          { t: 0, text: "Anaesthesia and pain reduce the pull of the diaphragm." },
          { t: 2.0, text: "Lower lobe units collapse and stop exchanging gas." },
          { t: 4.2, text: "Secretions plug small airways." },
          { t: 6.0, text: "Retained secretions can become pneumonia." },
          { t: 8.0, text: "Deep breaths, upright posture, walking and a supported cough help reverse it." }
        ]
      },
      {
        type: "micro", label: "Alveoli", duration: 9, tissue: "alveolus",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.5, stage: "collapse" }, { t: 5.0, stage: "recruitment" }, { t: 7.0, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Open alveoli exchange oxygen and carbon dioxide." },
          { t: 2.5, text: "Small breaths let them close, and blood passes without picking up oxygen." },
          { t: 5.0, text: "Bigger breaths and upright movement reopen units." },
          { t: 7.0, text: "Gas exchange recovers over days." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H3" }
};
