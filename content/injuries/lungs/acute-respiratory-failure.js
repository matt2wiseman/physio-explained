export default {
  id: "acute-respiratory-failure",
  name: "Acute respiratory failure",
  shortName: "Respiratory failure",
  aka: ["ARF", "type 1 respiratory failure", "type 2 respiratory failure", "hypoxaemic respiratory failure", "hypercapnic respiratory failure", "lung failure"],
  region: "lungs",
  tissues: ["lung"],
  onset: "acute",
  mechanismType: ["infective", "functional"],
  populations: ["people with chronic lung disease", "older adults", "people with pneumonia, sepsis or major trauma", "people after major surgery", "people with neuromuscular weakness or severe obesity"],
  sports: [],
  urgency: "emergency",
  summary: "The breathing system suddenly cannot keep oxygen up, clear carbon dioxide, or both. It is a medical emergency; physiotherapists help with positioning, breathing support, secretion clearance and early movement.",
  keyFacts: [
    { label: "Two patterns", value: "Type 1: low oxygen. Type 2: raised carbon dioxide, often with low oxygen (clinical convention)" },
    { label: "Oxygen targets", value: "SpO2 92–96% for most adults; 88–92% if at risk of carbon dioxide retention [r1]" },
    { label: "Severe ARDS", value: "Long prone sessions reduced 28-day mortality from 32.8% to 16.0% in one trial [r2]" },
    { label: "Physiotherapy", value: "Positioning, airway clearance when secretions are a problem, and graded mobilisation [r3]" },
    { label: "Emergency", value: "New or worsening breathlessness, drowsiness or rising oxygen need: call for urgent help" }
  ],
  overview: "Acute respiratory failure is not one disease. It is the point where an illness stops the lungs, chest wall, breathing muscles or brain's drive to breathe from doing their job. Common causes are pneumonia, fluid on the lungs, acute respiratory distress syndrome (ARDS), flare-ups of COPD or asthma, pulmonary embolism, chest injury, sedating drugs and muscle weakness.\n\nTreatment has two parts at once: support breathing and find and treat the cause. Physiotherapy is one part of a team response and never delays medical escalation.",
  epidemiology: {
    text: "Acute respiratory failure is a common reason for emergency admission and intensive care. Its frequency depends on the underlying cause and on how it is defined, so no single figure is given here.",
    riskFactors: {
      intrinsic: ["COPD, bronchiectasis, cystic fibrosis and other chronic lung disease", "Neuromuscular weakness or chest wall deformity", "Severe obesity or obesity hypoventilation", "Older age, frailty and heart disease", "Immunosuppression"],
      extrinsic: ["Pneumonia, sepsis, aspiration and viral infection", "Major surgery, especially upper abdominal and thoracic", "Chest trauma and inhalation injury", "Sedatives, opioids and alcohol", "Smoking"]
    }
  },
  mechanism: {
    summary: "Low oxygen usually comes from alveoli that are filled or collapsed, so blood passes without picking up oxygen. Raised carbon dioxide means too little air is being moved for what the body needs: the load is too high, the muscles too weak or the drive too low.",
    sequence: ["A trigger such as infection, fluid, injury or sedation", "Alveoli fill or collapse, airways narrow, or breathing effort falls", "Ventilation and blood flow become mismatched", "Oxygen falls, carbon dioxide may rise and blood becomes acidic", "Breathing effort rises until muscles tire", "Without support, confusion, exhaustion and cardiac arrest can follow"],
    variants: [
      { name: "Hypoxaemic (type 1)", description: "Pneumonia, pulmonary oedema, ARDS, pulmonary embolism, atelectasis." },
      { name: "Hypercapnic (type 2)", description: "COPD flare, severe asthma with fatigue, neuromuscular disease, obesity hypoventilation, sedation." },
      { name: "After surgery or extubation", description: "Atelectasis, pain, weak cough and reintubation risk." }
    ]
  },
  anatomy: {
    text: "Air passes through the airways to millions of alveoli, where a thin membrane separates gas from blood. The diaphragm and chest wall muscles move the air, controlled by the brainstem through the nerves to these muscles.",
    structures: [
      { name: "Alveoli and capillaries", role: "Exchange oxygen and carbon dioxide." },
      { name: "Airways", role: "Carry gas and clear mucus." },
      { name: "Diaphragm", role: "Main muscle of breathing." },
      { name: "Intercostal and accessory muscles", role: "Add effort when demand rises." },
      { name: "Pleura and chest wall", role: "Couple muscle movement to lung expansion." }
    ]
  },
  pathophysiology: {
    tissueDamage: "Damage depends on the cause. Infection fills alveoli with inflammatory fluid; heart failure floods them; ARDS adds widespread inflammation and leaky capillaries; collapse removes lung from use. The current global definition of ARDS includes people on high-flow nasal oxygen of at least 30 L/min and accepts ultrasound as well as X-ray or CT for bilateral changes [r4].",
    structures: [
      { name: "Alveoli", effect: "Fill with fluid or exudate, or collapse." },
      { name: "Airways", effect: "Narrow or plug with secretions." },
      { name: "Heart and circulation", effect: "Strain from low oxygen, high pressures in the lungs and sepsis." }
    ],
    muscles: [
      { name: "Diaphragm", effect: "Fatigues under high load; weakens during mechanical ventilation and critical illness." },
      { name: "Accessory muscles", effect: "Recruited early; visible use signals high effort." },
      { name: "Limb muscles", effect: "Lose strength quickly with bed rest and critical illness." }
    ],
    cellular: [
      { phase: "Acute injury", timing: "Hours to days", description: "Inflammation, fluid leak and loss of surfactant." },
      { phase: "Consolidation or collapse", timing: "Days", description: "Gas-free lung shunts blood." },
      { phase: "Resolution", timing: "Days to weeks", description: "Fluid and debris are cleared and alveoli reopen; some people develop scarring." }
    ],
    systems: [
      { system: "Nervous", effect: "Agitation, confusion or drowsiness; delirium is common in intensive care." },
      { system: "Cardiovascular", effect: "Fast pulse, arrhythmia or low blood pressure." },
      { system: "Musculoskeletal", effect: "Weakness and loss of function that can persist after discharge." }
    ]
  },
  grading: {
    system: "Gas exchange pattern, with ARDS oxygenation criteria where relevant",
    grades: [
      { grade: "Type 1", description: "PaO2 below 60 mmHg (8 kPa), the usual definition of hypoxaemia [r1], with normal or low PaCO2." },
      { grade: "Type 2", description: "PaCO2 above 45 mmHg (6 kPa), usually with low oxygen. With pH below 7.35 it is acute respiratory acidosis [r1]." },
      { grade: "ARDS", description: "Acute bilateral lung changes with PaO2:FiO2 of 300 or less, or SpO2:FiO2 of 315 or less when SpO2 is 97% or lower, plus the other criteria of the definition [r4]." }
    ]
  },
  timeframes: {
    summary: "Course varies widely with cause and severity. The phases below are a guide, not a healing clock.",
    healing: [
      { phase: "Resuscitation and support", startDay: 0, endDay: 3, description: "Oxygen or ventilatory support and treatment of the cause (clinical convention)." },
      { phase: "Stabilisation and weaning", startDay: 3, endDay: 14, description: "Support reduced as gas exchange improves; some people need much longer." },
      { phase: "Ward recovery", startDay: 7, endDay: 28, description: "Rebuild mobility, cough and self-care." },
      { phase: "Community recovery", startDay: 28, endDay: 365, description: "Fitness, strength and daily function; some limits can persist." }
    ],
    milestones: [
      { label: "First safety screen for mobilisation", day: 1, note: "Screen daily; start when criteria and the team agree (clinical convention)." },
      { label: "Off ventilatory support", day: 7, note: "Highly variable." },
      { label: "Follow-up review", day: 56, note: "Check breathlessness, strength, mood and function (clinical convention)." }
    ],
    returnToSport: "Return to sport or heavy work after medical review, with stable oxygen levels and rebuilt exercise tolerance. There is no fixed timeline."
  },
  clinicalPresentation: {
    symptoms: ["Sudden or worsening breathlessness", "Unable to speak in full sentences", "Cough, sputum, fever or chest pain depending on the cause", "Morning headache or drowsiness with carbon dioxide retention", "Anxiety, agitation or confusion"],
    signs: ["High respiratory rate or, ominously, a slowing one with fatigue", "Accessory muscle use, paradoxical abdominal movement", "Low SpO2, cyanosis", "Tachycardia, sweating, altered consciousness", "Crackles, wheeze, bronchial or absent breath sounds"]
  },
  assessment: {
    subjective: ["Only as much as breathing allows: ask short questions and use notes and family", "Onset and likely cause", "Usual breathing, mobility, home oxygen or ventilator", "Treatment limits and goals of care", "Pain, sputum, swallow problems and recent falls"],
    observation: ["Airway, breathing, circulation and consciousness first", "Respiratory rate, effort, pattern and speech", "Oxygen device, flow or FiO2, and SpO2 trend", "Lines, drains, ventilator settings and waveforms"],
    palpation: ["Chest expansion and symmetry", "Secretions felt over the chest wall", "Calf swelling or tenderness", "Surgical emphysema"],
    rangeOfMotion: ["Screen major joints in people who are sedated or immobile"],
    strength: ["Cough strength", "Medical Research Council sum score once awake and able to follow commands", "Grip strength"],
    neuro: ["Level of arousal and delirium screen", "New focal weakness needs urgent medical review"],
    functional: ["Bed mobility, sitting balance, sit-to-stand, walking", "Response to activity: SpO2, respiratory rate, heart rate, blood pressure"],
    specialTests: [
      { name: "Arterial blood gas", purpose: "Show oxygen, carbon dioxide and acid–base state", procedure: "Taken and interpreted by trained staff; record FiO2 at the time.", positive: "Low PaO2, or raised PaCO2 with low pH. pH below 7.35 with PaCO2 above 45 mmHg is acute respiratory acidosis [r1].", refs: ["r1"] },
      { name: "Pulse oximetry", purpose: "Continuous screen for low oxygen", procedure: "Check probe position, warmth and waveform.", positive: "Below the prescribed target. It does not measure carbon dioxide and can miss hypoxaemia [r1].", refs: ["r1"] },
      { name: "Auscultation and lung ultrasound", purpose: "Locate consolidation, fluid, collapse or air", procedure: "Compare sides and zones; ultrasound by a trained operator.", positive: "Findings that fit the clinical picture and imaging.", refs: [] }
    ],
    clinicalRules: [
      { name: "Oxygen escalation", description: "Senior clinician review if FiO2 0.40 or 6 L/min or more by simple face mask is needed to hold target; intensive care review at FiO2 0.50 or 8 L/min or more [r1]." },
      { name: "Mobilising a ventilated adult", description: "Consensus: FiO2 below 0.6 with SpO2 above 90% and respiratory rate below 30 is considered safe for in-bed and out-of-bed mobilisation if there are no other contraindications [r5]." }
    ],
    outcomeMeasures: [
      { name: "SpO2, FiO2 and respiratory rate", use: "Immediate response to treatment" },
      { name: "ICU Mobility Scale", use: "Highest level of mobility achieved" },
      { name: "MRC sum score", use: "Limb strength and ICU-acquired weakness" },
      { name: "Six-minute walk distance", use: "Exercise capacity after the acute stage" }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "All new respiratory failure", findings: "Consolidation, oedema, collapse, effusion or pneumothorax." },
      { modality: "Lung ultrasound", indication: "Bedside assessment", findings: "B-lines, consolidation, effusion, absent sliding." },
      { modality: "CT or CT pulmonary angiogram", indication: "Unclear cause or suspected embolism", findings: "Parenchymal disease or clot." }
    ]
  },
  differentials: [
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness with low oxygen and a relatively clear chest X-ray." },
    { name: "Acute pulmonary oedema", id: "acute-pulmonary-oedema", distinguishing: "Orthopnoea, crackles and cardiac history." },
    { name: "Pneumonia", id: "pneumonia", distinguishing: "Fever, productive cough and focal signs." },
    { name: "Pneumothorax", id: "pneumothorax", distinguishing: "Sudden pain, reduced breath sounds on one side." },
    { name: "Metabolic acidosis or anxiety-related overbreathing", distinguishing: "Fast breathing with normal oxygenation; blood gas separates them. Never assume anxiety first." }
  ],
  redFlags: ["Drowsiness, confusion or exhaustion: call the rapid response or emergency team now.", "Silent chest, slowing breathing or paradoxical movement.", "SpO2 below target despite oxygen, or rapidly rising oxygen need [r1].", "Chest pain, haemoptysis, new low blood pressure or arrhythmia.", "Sudden deterioration on a ventilator or non-invasive support: check the airway and circuit and summon help."],
  management: {
    principles: "Treat the cause, give oxygen to a prescribed target, escalate support early and avoid harm from immobility. Every physiotherapy session is planned with the nursing and medical team.",
    medical: [
      { name: "Titrated oxygen", description: "Oxygen is prescribed for low oxygen levels with a device, flow and SpO2 target: 92–96% for most, 88–92% if at risk of hypercapnia [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "High-flow nasal oxygen", description: "In hypoxaemic respiratory failure, guidelines conditionally favour it over conventional oxygen and over non-invasive ventilation. In COPD with hypercapnia, try non-invasive ventilation first [r6].", evidence: "moderate", recommendation: "consider", refs: ["r6"] },
      { name: "Non-invasive ventilation (NIV)", description: "Should be considered, or invasive ventilation, when there is acute respiratory acidosis [r1]; specific indications are set out in national and international guidelines [r7] [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r7", "r8"] },
      { name: "Invasive ventilation", description: "For respiratory arrest, an airway the person cannot protect, exhaustion, or worsening oxygenation or acidosis despite non-invasive support (clinical convention), within agreed goals of care. High-flow, NIV or awake proning must not delay it.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Prone positioning in severe ARDS", description: "Sessions of at least 16 hours in ventilated people with severe ARDS (PaO2:FiO2 below 150 on FiO2 at least 0.6 in the trial) lowered 28-day and 90-day mortality [r2]. Delivered by a trained team.", evidence: "moderate", recommendation: "recommended", refs: ["r2"] },
      { name: "Treat the cause", description: "Antimicrobials, diuretics, bronchodilators, steroids, anticoagulation or drainage as indicated.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Oxygen for breathlessness without hypoxaemia", description: "Not advised; aiming high in people at risk of hypercapnia can cause harm [r1].", evidence: "moderate", recommendation: "not-recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Positioning", description: "Upright or forward-lean sitting to reduce work of breathing; side lying with the better lung down for one-sided disease when the team agrees, but not with haemoptysis or lung abscess, where the affected side may need to be down (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Awake prone positioning", description: "In COVID-19 hypoxaemic failure on high-flow oxygen it reduced intubation or death by 28 days from 46% to 40%; mortality alone was not clearly changed. Applies to COVID-19 only [r9].", evidence: "moderate", recommendation: "consider", refs: ["r9"] },
      { name: "Airway clearance when secretions are a problem", description: "Breathing techniques, assisted cough, positioning, manual techniques or suction, chosen for the person. Evidence for routine multimodal respiratory physiotherapy in ventilated adults is conflicting [r3].", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Early progressive mobilisation", description: "Feasible and safe with screening and can improve function and shorten stay [r3]. With daily sedation breaks, early therapy raised independence at discharge from 35% to 59% [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r10"] },
      { name: "More intensive early mobilisation in ventilated adults", description: "Compared with usual care it did not increase days alive and out of hospital and was linked with more adverse events. Dose to tolerance rather than pushing more [r11].", evidence: "moderate", recommendation: "not-recommended", refs: ["r11"] },
      { name: "Routine chest physiotherapy for uncomplicated pneumonia", description: "Effects on mortality and cure are very uncertain; do not add it without a specific problem such as retained secretions [r12].", evidence: "limited", recommendation: "not-recommended", refs: ["r12"] },
      { name: "Support with NIV or high-flow", description: "Help with mask fit, position, coordination and mobilising on support, within the prescription (clinical convention; follow local policy).", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    education: ["Explain the equipment and how to ask for help when unable to talk.", "Slow the out-breath and rest in a supported forward-lean position.", "Do not change oxygen flow without a clinician.", "Weakness, poor sleep and low mood are common afterwards; tell your team.", "Know your action plan and when to call an ambulance."]
  },
  rehab: {
    overview: "Progress by response, not by date: screen, move a little, watch oxygen and effort, rest, repeat. Stages can move backwards if the illness worsens.",
    stages: [
      {
        name: "Critical or high-dependency care",
        timeframe: "While needing high support",
        goals: ["Protect lungs, skin and joints", "Clear secretions when needed", "Begin safe movement"],
        precautions: ["Screen with the safety criteria before every session [r5]", "Secure airway and lines; confirm oxygen supply exceeds expected use [r5]"],
        exercises: [
          { name: "Ankle pumps and assisted limb movement", dosage: "10 reps each, 1–3 times a day (clinical convention)", cues: "Gentle and within comfort", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Assisted rolling", dosage: "With position changes (clinical convention)", cues: "Log roll; watch lines", figure: { pose: "ex-bed-roll", view: "lateral", props: ["hospital-bed"] } },
          { name: "Edge-of-bed sitting", dosage: "2–10 min as tolerated (clinical convention)", cues: "Feet supported, breathe out slowly", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Stable oxygen and blood pressure during sitting", "Follows commands"]
      },
      {
        name: "Ward recovery",
        timeframe: "After step-down",
        goals: ["Sit out of bed", "Stand and walk", "Effective cough"],
        precautions: ["Check the current oxygen target and escalation plan"],
        exercises: [
          { name: "Sit-to-stand", dosage: "1–3 sets of 5–10, daily (clinical convention)", cues: "Breathe out as you rise", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Walking with a frame", dosage: "Short bouts, several times a day, breathlessness 3–4 of 10 (clinical convention)", cues: "Rest before you are exhausted", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Deep breathing and huff", dosage: "3–5 breaths then 1–2 huffs, repeat (clinical convention)", cues: "Support any wound with a pillow", figure: { pose: "ex-huff", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Walks with acceptable oxygen and breathlessness", "Safe for discharge destination"]
      },
      {
        name: "Community and pulmonary rehabilitation",
        timeframe: "After discharge",
        goals: ["Rebuild fitness and strength", "Return to usual roles", "Manage the underlying condition"],
        precautions: ["Refer back for new breathlessness, fever or falling oxygen levels"],
        exercises: [
          { name: "Cycling", dosage: "Build to 20–30 min, 3 days a week, RPE 3–4 of 10 (clinical convention)", cues: "Talk test", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Step-ups", dosage: "2 × 8–12, 2–3 days a week (clinical convention)", cues: "Use a rail", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Squat to chair", dosage: "2–3 × 8–12, 2 days a week (clinical convention)", cues: "Steady tempo", figure: { pose: "ex-squat", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Function close to baseline or personal goal", "Independent with a home exercise and action plan"]
      }
    ]
  },
  safety: {
    beforeTreatment: [
      "Read the chart: cause, goals of care, oxygen target, support settings and today's trend; speak with the nurse (clinical convention; follow local policy).",
      "Ventilated mobilisation: FiO2 below 0.6, SpO2 above 90% and respiratory rate below 30 are within the consensus safe range; also check cardiovascular, neurological and other criteria, and get senior advice when several sit at the limit [r5].",
      "Before positive pressure (NIV, CPAP, IPPB, mechanical cough assistance): exclude undrained pneumothorax, facial trauma or recent facial, upper airway or upper gut surgery, vomiting, inability to protect the airway, fixed upper airway obstruction and haemodynamic instability; also facial burns, bowel obstruction, reduced consciousness and copious secretions. A pneumothorax should normally be drained first. Respiratory arrest or a need for immediate intubation rules out a trial of NIV (clinical convention; follow local policy).",
      "Before manual or ventilator hyperinflation: avoid with undrained pneumothorax, unstable blood pressure, high PEEP or FiO2, raised intracranial pressure, severe bronchospasm, emphysematous bullae, bronchopleural fistula, haemoptysis or recent lung or upper airway surgery (clinical convention; follow local policy).",
      "Before manual chest techniques or head-down positioning: check rib or spinal fractures, severe osteoporosis, bronchospasm, unstable oxygenation or blood pressure, low platelets or anticoagulation, raised intracranial pressure, haemoptysis, recent surgery and reflux or aspiration risk (clinical convention; follow local policy).",
      "Before awake proning: the person must be alert, able to turn and able to call for help, without vomiting or haemodynamic instability, and with a clear plan for when to intubate (clinical convention; follow local policy).",
      "Before proning: screen for unstable spine, pelvis or face, open chest or abdomen, raised intracranial pressure, haemodynamic instability and pregnancy (clinical convention; follow local policy)."
    ],
    stopCriteria: [
      "SpO2 falls below the prescribed limit and does not recover with rest (clinical convention; follow local policy).",
      "Marked rise in respiratory rate or effort, exhaustion, or new drowsiness or agitation: stop, restore a supported upright position and escalate.",
      "Escalate at once for possible intubation: reduced consciousness, inability to protect the airway, exhaustion or slowing breathing, or oxygenation or acidosis worsening despite NIV or high-flow. Call the rapid response or intensive care team (clinical convention; follow local policy).",
      "Chest pain, new arrhythmia or large change in blood pressure or heart rate (clinical convention; follow local policy).",
      "Airway, line or drain dislodgement, or ventilator distress: stop and call for help."
    ],
    precautions: [
      "Do not suction through the nose with a suspected base of skull fracture or CSF leak, and do not suction with stridor or suspected epiglottitis. Take particular care with facial fracture, coagulopathy, nasal or upper airway surgery and bronchospasm. Suction can cause hypoxaemia and bradycardia: pre-oxygenate and monitor (clinical convention; follow local policy).",
      "Before exercise in any setting, check for untreated deep vein thrombosis or pulmonary embolism, unstable fractures, unstable heart disease and recent surgical limits (clinical convention; follow local policy).",
      "A rising dose of blood pressure medicine calls for caution; there is no agreed dose cut-off [r5].",
      "Follow infection control and aerosol precautions for coughing, NIV and high-flow (clinical convention; follow local policy)."
    ]
  },
  returnToSport: {
    criteria: ["Cause resolved or controlled", "Stable oxygen levels at rest and on exertion", "Strength and exercise tolerance rebuilt", "Medical clearance"],
    tests: ["Six-minute walk test", "Exercise oximetry", "Sit-to-stand test"]
  },
  prognosis: "Outlook depends on the cause, severity, age, frailty and other illness. Many people recover lung function but weakness, breathlessness, memory problems and low mood can last months after critical illness.",
  prevention: ["Vaccination and early treatment of chest infections.", "Stop smoking.", "Use prescribed long-term inhalers, oxygen or ventilation and keep an action plan.", "After surgery: pain control, sitting out, walking and breathing exercises (clinical convention)."],
  clinicalPearls: [
    "A normal SpO2 on high oxygen can hide a rising carbon dioxide.",
    "A tiring patient whose respiratory rate falls is not necessarily improving.",
    "Treat the trend, not one number.",
    "If in doubt, sit the person up and get help."
  ],
  related: ["pneumonia", "copd", "acute-respiratory-distress-syndrome", "acute-pulmonary-oedema", "atelectasis", "icu-acquired-weakness"],
  references: [
    { id: "r1", citation: "Barnett A, Beasley R, Buchan C, et al. Thoracic Society of Australia and New Zealand Position Statement on Acute Oxygen Use in Adults: 'Swimming between the flags'. Respirology. 2022;27(4):262-276.", pmid: "35178831", doi: "10.1111/resp.14218", type: "consensus-statement", year: 2022 },
    { id: "r2", citation: "Guérin C, Reignier J, Richard JC, et al. Prone positioning in severe acute respiratory distress syndrome. N Engl J Med. 2013;368(23):2159-68.", pmid: "23688302", doi: "10.1056/NEJMoa1214103", type: "rct", year: 2013 },
    { id: "r3", citation: "Stiller K. Physiotherapy in intensive care: an updated systematic review. Chest. 2013;144(3):825-847.", pmid: "23722822", doi: "10.1378/chest.12-2930", type: "systematic-review", year: 2013 },
    { id: "r4", citation: "Matthay MA, Arabi Y, Arroliga AC, et al. A New Global Definition of Acute Respiratory Distress Syndrome. Am J Respir Crit Care Med. 2024;209(1):37-47.", pmid: "37487152", doi: "10.1164/rccm.202303-0558WS", type: "consensus-statement", year: 2024 },
    { id: "r5", citation: "Hodgson CL, Stiller K, Needham DM, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18(6):658.", pmid: "25475522", doi: "10.1186/s13054-014-0658-y", type: "consensus-statement", year: 2014 },
    { id: "r6", citation: "Oczkowski S, Ergan B, Bos L, et al. ERS clinical practice guidelines: high-flow nasal cannula in acute respiratory failure. Eur Respir J. 2022;59(4).", pmid: "34649974", doi: "10.1183/13993003.01574-2021", type: "clinical-practice-guideline", year: 2022 },
    { id: "r7", citation: "Davidson AC, Banham S, Elliott M, et al. BTS/ICS guideline for the ventilatory management of acute hypercapnic respiratory failure in adults. Thorax. 2016;71 Suppl 2:ii1-35.", pmid: "26976648", doi: "10.1136/thoraxjnl-2015-208209", type: "clinical-practice-guideline", year: 2016 },
    { id: "r8", citation: "Rochwerg B, Brochard L, Elliott MW, et al. Official ERS/ATS clinical practice guidelines: noninvasive ventilation for acute respiratory failure. Eur Respir J. 2017;50(2):1602426.", pmid: "28860265", doi: "10.1183/13993003.02426-2016", type: "clinical-practice-guideline", year: 2017 },
    { id: "r9", citation: "Ehrmann S, Li J, Ibarra-Estrada M, et al. Awake prone positioning for COVID-19 acute hypoxaemic respiratory failure: a randomised, controlled, multinational, open-label meta-trial. Lancet Respir Med. 2021;9(12):1387-1395.", pmid: "34425070", doi: "10.1016/S2213-2600(21)00356-8", type: "rct", year: 2021 },
    { id: "r10", citation: "Schweickert WD, Pohlman MC, Pohlman AS, et al. Early physical and occupational therapy in mechanically ventilated, critically ill patients: a randomised controlled trial. Lancet. 2009;373(9678):1874-82.", pmid: "19446324", doi: "10.1016/S0140-6736(09)60658-9", type: "rct", year: 2009 },
    { id: "r11", citation: "TEAM Study Investigators, Hodgson CL, Bailey M, et al. Early Active Mobilization during Mechanical Ventilation in the ICU. N Engl J Med. 2022;387(19):1747-1758.", pmid: "36286256", doi: "10.1056/NEJMoa2209083", type: "rct", year: 2022 },
    { id: "r12", citation: "Chen X, Jiang J, Wang R, et al. Chest physiotherapy for pneumonia in adults. Cochrane Database Syst Rev. 2022;9(9):CD006338.", pmid: "36066373", doi: "10.1002/14651858.CD006338.pub4", type: "systematic-review", year: 2022 }
  ],
  animation: {
    title: "How acute respiratory failure develops",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "bed-supine" },
          { t: 2.5, pose: "bed-semi" },
          { t: 4.5, pose: "tripod-sit" },
          { t: 6, pose: "tripod-sit" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [1, 5], at: "chest" }],
        captions: [
          { t: 0, text: "A chest infection worsens and breathing speeds up." },
          { t: 2.5, text: "Lying flat becomes hard, so the person sits up." },
          { t: 4.5, text: "Leaning forward, unable to finish sentences: call for urgent help." }
        ]
      },
      { type: "zoom", label: "Zoom to lungs", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Gas exchange happens deep in the lungs." }] },
      {
        type: "closeup", label: "Lungs", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0.3, do: "contract", target: "diaphragm" },
          { t: 0.4, do: "unhighlight", target: "diaphragm", at: 0.05 },
          { t: 0.5, do: "label", target: "diaphragm", text: "Diaphragm" },
          { t: 2, do: "consolidate", target: "rightLowerLobe", amount: 0.9 },
          { t: 2.2, do: "label", target: "rightLowerLobe", at: "rightCostophrenicAngle", text: "Filled lung" },
          { t: 4.5, do: "oedema", target: "leftLowerLobe", amount: 0.6 },
          { t: 4.7, do: "label", target: "leftLowerLobe", at: "leftCostophrenicAngle", text: "Fluid" },
          { t: 6.5, do: "highlight", target: "diaphragm" }
        ],
        captions: [
          { t: 0, text: "The diaphragm draws air into both lungs." },
          { t: 2, text: "Infected areas fill and stop exchanging gas." },
          { t: 4.5, text: "Fluid can spread and make the lungs stiffer." },
          { t: 6.5, text: "Breathing muscles work harder and may tire." }
        ]
      },
      {
        type: "micro", label: "Alveoli", duration: 10, tissue: "alveolus",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.5, stage: "infection" }, { t: 3, stage: "exudate" }, { t: 4.5, stage: "collapse" }, { t: 6.5, stage: "recruitment" }, { t: 8.5, stage: "recovery" }],
        captions: [
          { t: 0, text: "Oxygen crosses a very thin wall into the blood." },
          { t: 1.5, text: "Infection brings inflammation into the air sacs." },
          { t: 3, text: "Fluid fills them and blood passes without collecting oxygen." },
          { t: 4.5, text: "Some air sacs collapse." },
          { t: 6.5, text: "Pressure support and positioning can help reopen lung." },
          { t: 8.5, text: "Treating the cause lets the lung recover." }
        ]
      }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "C6" }
};
