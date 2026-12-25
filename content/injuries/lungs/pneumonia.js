export default {
  id: "pneumonia",
  name: "Pneumonia (community- and hospital-acquired)",
  shortName: "Pneumonia",
  aka: ["pneumonia", "chest infection", "community-acquired pneumonia", "CAP", "hospital-acquired pneumonia", "HAP", "lower respiratory tract infection", "LRTI"],
  region: "lungs",
  tissues: ["lung", "airway", "immune"],
  onset: "acute",
  mechanismType: ["infective", "immobility"],
  populations: ["older adults", "children under 5", "people with chronic lung, heart, kidney or liver disease", "people who are immunocompromised", "hospital inpatients, especially after surgery or prolonged bed rest"],
  sports: [],
  urgency: "urgent",
  summary: "Infection of the alveoli and small airways. Antibiotics or antivirals treat the infection; physiotherapy focuses on mobility, function and, for selected people, airway clearance.",
  keyFacts: [
    { label: "Typical recovery", value: "Often longer than a month: in a cohort at low risk of death, most symptoms were still common at 30 days [r1]" },
    { label: "Key test", value: "Clinical picture plus chest imaging; no single history or examination finding can rule it in [r2]" },
    { label: "Imaging", value: "Chest X-ray as usual first test; lung ultrasound is an accurate adjunct [r3]" },
    { label: "Severity", value: "CURB-65 or the Pneumonia Severity Index, alongside clinical judgement [r4,r5]" },
    { label: "Physio priority", value: "Get people up and moving early; routine chest physiotherapy has very uncertain benefit [r6,r7]" }
  ],
  overview: "Pneumonia is a common acute respiratory infection that affects the alveoli and distal airways. It is broadly divided into community-acquired pneumonia (CAP) and hospital-acquired pneumonia (HAP), and bacteria, respiratory viruses and fungi can all cause it [r8]. HAP is conventionally defined as pneumonia that starts 48 hours or more after admission (clinical convention).\n\nPhysiotherapists meet pneumonia on general medical and surgical wards, in intensive care and in community rehabilitation. The infection is treated medically. The physiotherapy priorities are positioning, early mobility, maintaining strength and function, and airway clearance only where there is a real problem clearing secretions.",

  epidemiology: {
    text: "Pneumonia is a major cause of illness and death in all age groups worldwide and is more common in children under 5 and in older adults with chronic conditions. How the disease develops depends largely on the person's immune response, with features of the organism playing a smaller part [r8]. Hospitalisation for pneumonia is also linked with a higher later risk of cardiovascular disease [r9].",
    riskFactors: {
      intrinsic: ["Older age or early childhood [r8]", "Chronic lung, heart, kidney or liver disease and diabetes (modifiable in part through disease control)", "Immune suppression", "Swallowing impairment and reduced consciousness (aspiration risk)"],
      extrinsic: ["Smoking and heavy alcohol use (modifiable)", "Bed rest, sedation and poor oral care in hospital (modifiable)", "Upper abdominal or chest surgery", "Mechanical ventilation", "Exposure to influenza, SARS-CoV-2 and other respiratory viruses"]
    }
  },

  mechanism: {
    summary: "Microorganisms reach the lower respiratory tract, usually by micro-aspiration or inhalation, and overwhelm local defences. The inflammatory response fills alveoli with fluid and immune cells, which impairs gas exchange and causes fever, cough and breathlessness.",
    sequence: [
      "Organisms are inhaled or aspirated from the throat into the lower airways.",
      "Cough, mucociliary clearance and immune defences fail to clear them.",
      "Alveolar immune cells release cytokines and recruit neutrophils.",
      "Fluid and cells fill the alveoli, producing consolidation.",
      "Blood passing the filled alveoli is poorly oxygenated, causing hypoxaemia.",
      "Fever, breathlessness and fatigue reduce activity, and weakness follows.",
      "With treatment the exudate clears over days to weeks, and function often lags behind."
    ],
    variants: [
      { name: "Community-acquired pneumonia", description: "Develops outside hospital; common causes include Streptococcus pneumoniae, respiratory viruses and atypical organisms." },
      { name: "Hospital-acquired pneumonia", description: "Develops during admission, often with different and sometimes resistant organisms; it has its own management guidance [r10]." },
      { name: "Ventilator-associated pneumonia", description: "Develops in someone receiving mechanical ventilation through a tracheal tube [r10]." },
      { name: "Aspiration pneumonia", description: "Follows entry of colonised saliva, food or gastric contents into the lungs; see the separate page." }
    ]
  },

  anatomy: {
    text: "Air passes through the trachea and branching bronchi to hundreds of millions of alveoli, where a very thin wall separates air from capillary blood. The right lung has three lobes and the left two. Ciliated cells and mucus move particles up the airways, cough clears the larger airways, and alveolar macrophages defend the air sacs. The diaphragm and intercostals do the work of breathing.",
    structures: [
      { name: "Alveoli", role: "Exchange oxygen and carbon dioxide across a very thin membrane." },
      { name: "Bronchial tree and mucociliary escalator", role: "Conducts air and carries mucus and particles towards the throat." },
      { name: "Alveolar macrophages", role: "First-line immune cells in the air sacs." },
      { name: "Pleura", role: "Lines the lungs and chest wall; inflammation here causes pleuritic pain." },
      { name: "Diaphragm and intercostals", role: "Generate the pressure changes for breathing and cough." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Pneumonia is an infection of the alveoli and distal airways [r8]. Inflammation increases capillary permeability, so protein-rich fluid, neutrophils and red cells fill the air sacs. Filled and collapsed units receive blood but little air, which creates shunt and ventilation–perfusion mismatch.\n\nStiffer, heavier lung raises the work of breathing. Severe cases can progress to respiratory failure, sepsis, pleural effusion, empyema or acute respiratory distress syndrome.",
    structures: [
      { name: "Alveoli", effect: "Fill with exudate (consolidation) and may collapse." },
      { name: "Small airways", effect: "Narrowed by secretions and oedema; clearance is impaired." },
      { name: "Pleura", effect: "Inflammation causes pain on breathing; effusion or empyema may develop." },
      { name: "Heart and vessels", effect: "Added strain; later cardiovascular risk is raised [r9]." }
    ],
    muscles: [
      { name: "Diaphragm and accessory muscles", effect: "Work harder against stiffer lungs; may fatigue in severe illness." },
      { name: "Quadriceps and antigravity muscles", effect: "Lose size and strength quickly with bed rest and systemic inflammation." },
      { name: "Abdominal muscles", effect: "Weak or pain-inhibited cough reduces clearance." }
    ],
    cellular: [
      { phase: "Invasion", timing: "Before and at onset", description: "Organisms multiply in the airways and alveoli despite first-line defences." },
      { phase: "Acute inflammation", timing: "First few days", description: "Cytokine release, neutrophil recruitment and leaky capillaries fill alveoli." },
      { phase: "Consolidation and killing", timing: "Days", description: "Immune cells and antimicrobials reduce the organism load; exudate persists." },
      { phase: "Resolution", timing: "Weeks", description: "Macrophages clear debris, alveoli re-open and fluid is reabsorbed." }
    ],
    systems: [
      { system: "Respiratory", effect: "Hypoxaemia, higher respiratory rate and work of breathing." },
      { system: "Cardiovascular", effect: "Tachycardia and sepsis-related low blood pressure; raised later risk of heart attack and stroke [r9]." },
      { system: "Nervous", effect: "Confusion or delirium, especially in older people." },
      { system: "Musculoskeletal", effect: "Deconditioning, falls risk and loss of independence." },
      { system: "Metabolic and kidney", effect: "Fever, dehydration, catabolism, unstable glucose and possible acute kidney injury." }
    ]
  },

  grading: {
    system: "CURB-65 (one point each: confusion, urea >7 mmol/L, respiratory rate ≥30/min, systolic <90 or diastolic ≤60 mmHg, age ≥65) [r5]",
    grades: [
      { grade: "0–1", description: "Lower risk; home care is often considered.", prognosis: "30-day mortality 0.7% (score 0) and 3.2% (score 1) in the derivation study [r5]" },
      { grade: "2", description: "Intermediate risk; hospital assessment or admission.", prognosis: "30-day mortality 3% [r5]" },
      { grade: "3–5", description: "Higher risk; urgent hospital care and consideration of higher-level care.", prognosis: "30-day mortality 17%, 41.5% and 57% for scores 3, 4 and 5 [r5]" }
    ]
  },

  timeframes: {
    summary: "Fever and vital signs often settle over days with effective treatment, while cough, fatigue and fitness commonly take weeks to months to recover.",
    healing: [
      { phase: "Acute illness", startDay: 0, endDay: 7, description: "Fever, hypoxaemia and breathlessness; antimicrobial treatment and monitoring." },
      { phase: "Early recovery", startDay: 3, endDay: 30, description: "Clinical stability, discharge, gradual return of activity; symptoms still common." },
      { phase: "Late recovery", startDay: 30, endDay: 90, description: "Fatigue and breathlessness can persist; physical health continues to improve [r1]." }
    ],
    milestones: [
      { label: "Sitting out of bed", day: 1, note: "Aim within 24 hours of admission when safe [r7]" },
      { label: "Walking on the ward", day: 3, note: "Depends on stability" },
      { label: "Usual daily activities", day: 30, note: "Often later for older or frail people" },
      { label: "Review of persisting symptoms", day: 90, note: "Some symptoms still above pre-illness levels [r1]" }
    ],
    returnToSport: "Return to exercise and work gradually, over weeks, once fever has settled and breathing and heart rate respond normally to activity (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Cough, with or without sputum", "Fever, sweats or shivers", "Breathlessness", "Pleuritic chest pain", "Marked fatigue", "New confusion or a fall, sometimes the main sign in older people"],
    signs: ["Raised respiratory rate and heart rate", "Low oxygen saturation", "Crackles or bronchial breath sounds over the affected area", "Dullness to percussion", "Fever (may be absent in frail people)"]
  },

  assessment: {
    subjective: [
      "Onset and course of symptoms, sputum amount and colour, chest pain",
      "Ability to clear secretions and effect of pain on cough",
      "Pre-illness mobility, exercise tolerance, falls and home set-up",
      "Swallowing problems, coughing with food or drink",
      "Lung and heart history, smoking, immune status, vaccination",
      "What matters to the person for discharge"
    ],
    observation: ["Respiratory rate, breathing pattern and accessory muscle use", "Oxygen device, flow and SpO2 at rest and with activity", "Alertness, delirium, positioning, lines and drains", "Sputum appearance"],
    palpation: ["Reduced or asymmetrical chest expansion", "Palpable secretions (fremitus)", "Chest wall tenderness", "Calf tenderness or swelling (screen for deep vein thrombosis)"],
    rangeOfMotion: ["Thoracic expansion and trunk movement, noting pain", "Shoulder and lower limb range after bed rest"],
    strength: ["Functional strength: bed transfers and sit-to-stand", "Grip and quadriceps strength; MRC sum score if critically ill", "Cough strength (observation, peak cough flow if available)"],
    neuro: ["Orientation and attention; delirium screen"],
    functional: ["30-second sit-to-stand", "Gait distance, aid and assistance needed", "Exertional SpO2, heart rate and breathlessness (Borg)", "Walk test once stable"],
    specialTests: [
      { name: "Lung auscultation", purpose: "Locate consolidation and secretions and track change.", procedure: "Listen systematically front, back and sides, comparing left with right.", positive: "Crackles, bronchial breathing or reduced breath sounds. Findings alone cannot rule pneumonia in [r2].", refs: ["r2"] },
      { name: "Bedside lung ultrasound (trained users)", purpose: "Help detect consolidation and effusion.", procedure: "Scan anterior, lateral and posterior chest zones between the ribs.", positive: "Subpleural consolidation, air bronchograms or focal B-lines; a meta-analysis reported an area under the SROC curve of 0.93 [r3].", refs: ["r3"] },
      { name: "Vital signs with exertion", purpose: "Judge safety and readiness to progress or go home.", procedure: "Record SpO2, heart rate, respiratory rate and breathlessness before, during and after a set functional task.", positive: "Marked desaturation, excessive tachycardia or slow recovery.", refs: [] }
    ],
    clinicalRules: [
      { name: "CURB-65", description: "Severity score used with judgement to guide site of care [r5]." },
      { name: "ATS/IDSA severe CAP criteria", description: "Severe CAP is one major criterion or three or more minor criteria, used to judge need for intensive care [r4]." }
    ],
    outcomeMeasures: [
      { name: "Borg CR10 breathlessness", use: "Symptom-limited exercise prescription." },
      { name: "30-second sit-to-stand", use: "Leg strength and function over the admission." },
      { name: "Incremental shuttle walk or six-minute walk test", use: "Exercise capacity once stable; used in a pneumonia inpatient trial [r11]." },
      { name: "Glittre ADL test", use: "Performance of daily tasks; used in the same trial [r11]." },
      { name: "ICU Mobility Scale", use: "Highest mobility level in critical care." }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "Usual test to confirm suspected pneumonia; the 2019 guideline suggests no routine follow-up imaging for adults whose symptoms resolve within 5–7 days [r4].", findings: "New opacity or consolidation, sometimes with effusion." },
      { modality: "Lung ultrasound", indication: "Adjunct at the bedside [r3]; the 2025 ATS guideline accepts it as an alternative to X-ray where expertise exists [r12,r13].", findings: "Consolidation, air bronchograms, effusion." },
      { modality: "CT chest", indication: "Unclear diagnosis, complications or no improvement.", findings: "Extent of consolidation, abscess, empyema, other causes." },
      { modality: "Bloods, gases and microbiology", indication: "According to severity and local policy [r4].", findings: "Inflammatory markers, kidney function, urea, PaO2, organism identification." }
    ]
  },

  differentials: [
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, pleuritic pain or haemoptysis with clot risk factors; lungs may sound clear." },
    { name: "Acute heart failure", id: "heart-failure", distinguishing: "Orthopnoea, oedema, raised jugular venous pressure and bilateral signs." },
    { name: "COPD exacerbation", id: "copd", distinguishing: "Known COPD with wheeze and no new consolidation on imaging." },
    { name: "Atelectasis", id: "atelectasis", distinguishing: "Often after surgery or immobility; improves quickly with positioning and deep breathing." },
    { name: "Pleural effusion", id: "pleural-effusion-empyema", distinguishing: "Stony dull percussion and absent breath sounds at the base." },
    { name: "Influenza or COVID-19", id: "influenza-covid-19", distinguishing: "Viral testing, exposure history and systemic symptoms; can cause pneumonia." }
  ],
  redFlags: [
    "New confusion, falling blood pressure, mottled skin or very low urine output: possible sepsis; activate the rapid response team or call an ambulance.",
    "Rising oxygen need, SpO2 below the prescribed target, respiratory rate 30/min or more, exhaustion or a silent chest: urgent medical review.",
    "New chest pain, palpitations or collapse: consider cardiac event or pulmonary embolism and call for emergency help.",
    "Frank or repeated haemoptysis: stop and seek medical review.",
    "Fever that persists or returns despite treatment: possible empyema, abscess, resistant organism or another diagnosis.",
    "Persisting symptoms or weight loss weeks later, especially in smokers: medical follow-up to exclude other disease."
  ],

  management: {
    principles: "Treat the infection and support breathing while preventing the harm that comes from staying still. Match physiotherapy to the problem found: mobility and exercise for almost everyone who is stable, airway clearance for people who cannot clear secretions, and positioning and oxygen support with the medical and nursing team for those with hypoxaemia.",
    medical: [
      { name: "Severity assessment and site of care", description: "A validated rule with clinical judgement; the 2019 ATS/IDSA guideline prefers the Pneumonia Severity Index over CURB-65 [r4].", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r5"] },
      { name: "Antimicrobials", description: "Chosen by the medical team from setting, severity and local resistance. For adults with non-severe community-acquired pneumonia who reach clinical stability, the 2025 ATS guideline suggests fewer than 5 days (at least 3), and 5 or more days for severe disease [r12,r13]; hospital-acquired pneumonia has its own guidance [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r10", "r12", "r13"] },
      { name: "Oxygen and respiratory support", description: "Titrated to a prescribed target: the Australian and New Zealand position statement recommends SpO2 92–96% in most acutely ill adults and 88–92% where there is chronic respiratory disease with a risk of hypercapnia [r14]. High-flow nasal oxygen, non-invasive or invasive ventilation when needed. Check the target before mobilising.", evidence: "moderate", recommendation: "recommended", refs: ["r14"] },
      { name: "Systemic corticosteroids", description: "The 2025 ATS guideline suggests them for severe community-acquired pneumonia and advises against them in non-severe disease [r12,r13]; influenza is managed differently. Physiotherapy implication: check blood glucose and watch for muscle weakness (clinical convention).", evidence: "limited", recommendation: "consider", refs: ["r12", "r13"] },
      { name: "Vaccination and smoking cessation", description: "Pneumococcal, influenza and COVID-19 vaccines according to national schedules; support to stop smoking.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Early mobilisation", description: "Sit out of bed or walk for at least 20 minutes in the first 24 hours, then progress daily, when observations are stable. A group randomised trial found shorter stay (5.8 v 6.9 days) with no extra adverse events [r7]; a small meta-analysis also found shorter stay but no mortality effect [r15].", evidence: "moderate", recommendation: "recommended", refs: ["r15", "r7"] },
      { name: "Inpatient exercise rehabilitation", description: "Warm-up, limb strengthening and controlled-speed walking. In a trial of 49 inpatients this improved daily-task performance, walking distance, strength and breathlessness more than a respiratory physiotherapy regimen, without changing length of stay [r11].", evidence: "limited", recommendation: "recommended", refs: ["r11"] },
      { name: "Routine conventional chest physiotherapy", description: "Percussion, vibration and postural drainage for everyone with pneumonia. The Cochrane review found the evidence very uncertain, with little or no effect on mortality or cure [r6].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r6"] },
      { name: "Airway clearance for selected people", description: "Active cycle of breathing, positive expiratory pressure, huffing or assisted cough when secretions are retained or there is underlying lung disease or weak cough. One trial suggested positive expiratory pressure may shorten stay and fever, at very low certainty [r6].", evidence: "very-limited", recommendation: "consider", refs: ["r6"] },
      { name: "Positioning", description: "Upright sitting for lung volume; side-lying with the healthier lung down may improve oxygenation in one-sided disease, but not where there is a lung abscess or bleeding that could drain into the good lung (clinical convention). Monitor SpO2 when changing position.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Prevention of hospital-acquired pneumonia", description: "Mobility, oral care and swallow screening are the main themes in prevention studies, which vary widely in quality and method [r16]. Before major upper abdominal surgery, one 30-minute physiotherapy education and breathing session halved postoperative pulmonary complications [r17].", evidence: "limited", recommendation: "recommended", refs: ["r16", "r17"] },
      { name: "Education and discharge planning", description: "Expected slow recovery, activity plan, warning signs and follow-up.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "Tiredness and cough often last weeks; this is common and usually improves [r1].",
      "Short, frequent periods of activity are safer and more useful than long periods in bed.",
      "Finish medicines as prescribed and seek help if breathing, fever or confusion get worse.",
      "Ask about vaccines and stopping smoking to lower the risk of another episode."
    ]
  },

  rehab: {
    overview: "Progress by physiological stability and function, not by days. Use breathlessness of about 3–4 out of 10 on the Borg CR10 scale as a moderate target (clinical convention), with rests as needed.",
    stages: [
      {
        name: "Acute ward care",
        timeframe: "Typically days 0–3",
        goals: ["Maintain oxygenation", "Sit out of bed daily", "Clear secretions if present", "Prevent weakness, clots and delirium"],
        precautions: ["Keep SpO2 within the prescribed target", "Infection control for respiratory organisms", "Check lines, drains and falls risk"],
        exercises: [
          { name: "Upright positioning in bed", dosage: "Head of bed 30–45° or higher when resting; change position every 2 hours if immobile", cues: "Sit tall, avoid slumping down the bed", figure: { pose: "bed-semi", props: ["hospital-bed"] } },
          { name: "Deep breaths with a hold", dosage: "5 slow breaths, 3 s hold, every waking hour", cues: "Breathe into the lower ribs", figure: { pose: "ex-deep-breathing", props: ["chair"] } },
          { name: "Huff and cough", dosage: "2–3 huffs then cough, as needed when secretions are present", cues: "Support painful ribs with a pillow", figure: { pose: "ex-huff", props: ["chair"] } },
          { name: "Ankle pumps", dosage: "10–20 repetitions hourly while resting", figure: { pose: "ex-bed-ankle-pump", props: ["hospital-bed"] } },
          { name: "Sit out of bed", dosage: "At least 20 min in the first 24 hours, adding time and frequency daily [r7]", cues: "Assist as needed; watch SpO2 and dizziness", figure: { pose: "wheelchair-sit" } }
        ],
        progressionCriteria: ["Observations stable or improving for 24 hours", "Oxygen need not rising", "Tolerates sitting out without distress"]
      },
      {
        name: "Ward rehabilitation and discharge",
        timeframe: "Typically days 2–10",
        goals: ["Walk to pre-illness level or a safe discharge level", "Rebuild leg strength", "Safe plan for home"],
        precautions: ["Stop for chest pain, new confusion or marked desaturation"],
        exercises: [
          { name: "Sit-to-stand", dosage: "2–3 sets of 5–10, 2 times daily", cues: "Breathe out as you stand", figure: { pose: "ex-sit-to-stand", props: ["chair"] } },
          { name: "Corridor walking", dosage: "3 times daily, building towards 10–15 min, Borg 3–4/10", cues: "Use a frame or assistance if needed", figure: { pose: "frame-walk-r", props: ["walking-frame"] } },
          { name: "Marching on the spot", dosage: "2 × 30–60 s with rests", figure: { pose: "ex-march", props: [] } },
          { name: "Seated arm and leg strengthening", dosage: "1–3 sets of 8–12 with light weights or bands, daily", figure: { pose: "ex-arm-cycle", props: ["chair"] } }
        ],
        progressionCriteria: ["Transfers and walks safely for home", "Meets local clinical stability and discharge criteria", "Understands warning signs"]
      },
      {
        name: "Home and community recovery",
        timeframe: "About weeks 2–8",
        goals: ["Return to daily activities", "Build walking endurance", "Restore strength"],
        precautions: ["Ease off if fever returns or symptoms worsen", "Falls precautions for frail people"],
        exercises: [
          { name: "Walking programme", dosage: "Most days, start 5–10 min and add 2–5 min each week towards 30 min", cues: "Able to talk in short sentences", figure: { pose: "run-midstance" } },
          { name: "Sit-to-stand progression", dosage: "3 × 8–15, 3 days a week, lower seat or add weight", figure: { pose: "ex-sit-to-stand", props: ["chair"] } },
          { name: "Step-ups", dosage: "2–3 × 8–12 each leg, 2–3 days a week", figure: { pose: "ex-step-up", props: ["step"] } },
          { name: "Stationary cycling", dosage: "10–20 min, Borg 3–4/10, 3 days a week", figure: { pose: "ex-static-cycle", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Walks 20–30 minutes comfortably", "Daily tasks without next-day setback"]
      },
      {
        name: "Return to fitness and long-term health",
        timeframe: "Week 6 onwards",
        goals: ["Regain pre-illness fitness", "Reduce future risk"],
        precautions: ["Investigate breathlessness or exercise intolerance that does not improve"],
        exercises: [
          { name: "Aerobic training", dosage: "Build towards 150 min a week of moderate activity", figure: { pose: "ex-treadmill-walk", props: ["treadmill"] } },
          { name: "Whole-body resistance training", dosage: "2 days a week, 2–3 sets of 8–12", figure: { pose: "ex-squat" } },
          { name: "Balance training for older adults", dosage: "3 days a week, challenging but safe", figure: { pose: "ex-tandem-stand" } }
        ],
        progressionCriteria: ["Pre-illness function regained", "Has a long-term activity plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["No fever and no rising symptoms", "Normal resting observations for the person", "Daily activities tolerated without setback", "Heart rate and breathlessness recover normally after exercise", "Medical clearance after severe or complicated disease"],
    tests: ["Six-minute walk or shuttle walk compared with expected values", "30-second sit-to-stand"]
  },
  prognosis: "Many people recover well, but recovery often takes longer than a month: in adults judged at low risk of death, symptoms other than pleuritic pain were still common at 30 days and remained nearly twice pre-illness levels at 90 days [r1]. Mortality rises steeply with severity score [r5], and cardiovascular risk stays raised after a hospital admission, most in the first year [r9].",
  prevention: ["Vaccination according to national schedules", "Stopping smoking", "Daily mobility, oral care and swallow screening in hospital [r16]", "Preoperative education and breathing exercises before major upper abdominal surgery [r17]", "Hand hygiene and respiratory infection control"],
  clinicalPearls: [
    "A clear chest on one listen does not exclude pneumonia, and crackles do not prove it [r2].",
    "Ask what the problem is today: gas exchange, secretions, pain or weakness. Each needs a different plan.",
    "In an older person a fall or new confusion may be the first sign.",
    "Sitting out and walking are treatment, not something to wait for until the chest is clear.",
    "Give a realistic recovery timeline at discharge to prevent worry and inactivity [r1]."
  ],
  related: ["aspiration-pneumonia", "influenza-covid-19", "atelectasis", "sepsis", "pleural-effusion-empyema", "copd"],

  safety: {
    beforeTreatment: [
      "Observations and trend (early warning score), oxygen device and prescribed SpO2 target (usually 92–96%, or 88–92% with a risk of hypercapnia) [r14]; do not raise oxygen beyond the prescription without review",
      "Latest chest imaging, blood results and medical plan, including limits of care",
      "Cognition, delirium, falls risk, lines, drains and infection-control status",
      "Signs of deep vein thrombosis, pleural effusion or new cardiac symptoms"
    ],
    stopCriteria: [
      "SpO2 falls below the prescribed target or by 4% or more and does not recover with rest (clinical convention; follow local policy)",
      "Chest pain, new arrhythmia, dizziness or collapse: stop, sit or lie the person down and call for help",
      "Marked rise in respiratory rate or work of breathing, or breathlessness above 7/10 that does not settle (clinical convention; follow local policy)",
      "New confusion, low blood pressure or signs of sepsis: activate the rapid response team (clinical convention; follow local policy)"
    ],
    precautions: [
      "Use droplet, contact or airborne precautions as the organism and local policy require",
      "Avoid head-down positioning with breathlessness, reflux, aspiration risk or unstable heart or brain conditions",
      "Check for contraindications before manual techniques (rib fracture, osteoporosis, low platelets, anticoagulation)",
      "Cough-inducing and airway clearance techniques may generate aerosols"
    ]
  },

  references: [
    { id: "r1", citation: "Metlay JP, Fine MJ, Schulz R, et al. Measuring symptomatic and functional recovery in patients with community-acquired pneumonia. J Gen Intern Med. 1997;12(7):423-30.", pmid: "9229281", doi: "10.1046/j.1525-1497.1997.00074.x", type: "cohort", year: 1997 },
    { id: "r2", citation: "Metlay JP, Kapoor WN, Fine MJ. Does this patient have community-acquired pneumonia? Diagnosing pneumonia by history and physical examination. JAMA. 1997;278(17):1440-5.", pmid: "9356004", type: "narrative-review", year: 1997 },
    { id: "r3", citation: "Llamas-Álvarez AM, Tenza-Lozano EM, Latour-Pérez J. Accuracy of lung ultrasonography in the diagnosis of pneumonia in adults: systematic review and meta-analysis. Chest. 2017;151(2):374-382.", pmid: "27818332", doi: "10.1016/j.chest.2016.10.039", type: "meta-analysis", year: 2017 },
    { id: "r4", citation: "Metlay JP, Waterer GW, Long AC, et al. Diagnosis and treatment of adults with community-acquired pneumonia. An official clinical practice guideline of the American Thoracic Society and Infectious Diseases Society of America. Am J Respir Crit Care Med. 2019;200(7):e45-e67.", pmid: "31573350", doi: "10.1164/rccm.201908-1581ST", type: "clinical-practice-guideline", year: 2019 },
    { id: "r5", citation: "Lim WS, van der Eerden MM, Laing R, et al. Defining community acquired pneumonia severity on presentation to hospital: an international derivation and validation study. Thorax. 2003;58(5):377-82.", pmid: "12728155", doi: "10.1136/thorax.58.5.377", type: "cohort", year: 2003 },
    { id: "r6", citation: "Chen X, Jiang J, Wang R, et al. Chest physiotherapy for pneumonia in adults. Cochrane Database Syst Rev. 2022;9(9):CD006338.", pmid: "36066373", doi: "10.1002/14651858.CD006338.pub4", type: "systematic-review", year: 2022 },
    { id: "r7", citation: "Mundy LM, Leet TL, Darst K, et al. Early mobilization of patients hospitalized with community-acquired pneumonia. Chest. 2003;124(3):883-9.", pmid: "12970012", doi: "10.1378/chest.124.3.883", type: "rct", year: 2003 },
    { id: "r8", citation: "Torres A, Cilloniz C, Niederman MS, et al. Pneumonia. Nat Rev Dis Primers. 2021;7(1):25.", pmid: "33833230", doi: "10.1038/s41572-021-00259-0", type: "narrative-review", year: 2021 },
    { id: "r9", citation: "Corrales-Medina VF, Alvarez KN, Weissfeld LA, et al. Association between hospitalization for pneumonia and subsequent risk of cardiovascular disease. JAMA. 2015;313(3):264-74.", pmid: "25602997", doi: "10.1001/jama.2014.18229", type: "cohort", year: 2015 },
    { id: "r10", citation: "Kalil AC, Metersky ML, Klompas M, et al. Management of adults with hospital-acquired and ventilator-associated pneumonia: 2016 clinical practice guidelines by the Infectious Diseases Society of America and the American Thoracic Society. Clin Infect Dis. 2016;63(5):e61-e111.", pmid: "27418577", doi: "10.1093/cid/ciw353", type: "clinical-practice-guideline", year: 2016 },
    { id: "r11", citation: "José A, Dal Corso S. Inpatient rehabilitation improves functional capacity, peripheral muscle strength and quality of life in patients with community-acquired pneumonia: a randomised trial. J Physiother. 2016;62(2):96-102.", pmid: "26996093", doi: "10.1016/j.jphys.2016.02.014", type: "rct", year: 2016 },
    { id: "r12", citation: "Jones BE, Ramirez JA, Oren E, et al. Diagnosis and management of community-acquired pneumonia: an official American Thoracic Society clinical practice guideline. Am J Respir Crit Care Med. 2026;212(1):24-44.", pmid: "40679934", doi: "10.1164/rccm.202507-1692ST", type: "clinical-practice-guideline", year: 2026 },
    { id: "r13", citation: "Long B, Gottlieb M. 2025 guideline updates for community-acquired pneumonia diagnosis and management. Am J Emerg Med. 2026;107:16-20.", pmid: "42127879", doi: "10.1016/j.ajem.2026.05.020", type: "narrative-review", year: 2026 },
    { id: "r14", citation: "Barnett A, Beasley R, Buchan C, et al. Thoracic Society of Australia and New Zealand position statement on acute oxygen use in adults: 'Swimming between the flags'. Respirology. 2022;27(4):262-276.", pmid: "35178831", doi: "10.1111/resp.14218", type: "consensus-statement", year: 2022 },
    { id: "r15", citation: "Larsen T, Lee A, Brooks D, et al. Effect of early mobility as a physiotherapy treatment for pneumonia: a systematic review and meta-analysis. Physiother Can. 2019;71(1):82-89.", pmid: "30787503", doi: "10.3138/ptc.2017-51.ep", type: "systematic-review", year: 2019 },
    { id: "r16", citation: "Mitchell BG, Russo PL, Cheng AC, et al. Strategies to reduce non-ventilator-associated hospital-acquired pneumonia: a systematic review. Infect Dis Health. 2019;24(4):229-239.", pmid: "31279704", doi: "10.1016/j.idh.2019.06.002", type: "systematic-review", year: 2019 },
    { id: "r17", citation: "Boden I, Skinner EH, Browning L, et al. Preoperative physiotherapy for the prevention of respiratory complications after upper abdominal surgery: pragmatic, double blinded, multicentre randomised controlled trial. BMJ. 2018;360:j5916.", pmid: "29367198", doi: "10.1136/bmj.j5916", type: "rct", year: 2018 }
  ],

  animation: {
    title: "How pneumonia affects the lung",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "tripod-sit" },
          { t: 1.6, pose: "cough" },
          { t: 2.6, pose: "tripod-sit" },
          { t: 3.6, pose: "cough" },
          { t: 5.4, pose: "tripod-sit" }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.2, 6], at: "chest" }],
        captions: [
          { t: 0, text: "An older person becomes unwell over a day or two, tired and feverish." },
          { t: 1.6, text: "A new cough starts, often with sputum and sometimes chest pain on breathing." },
          { t: 3.8, text: "They sit forward, breathing faster, and do much less than usual." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Into the chest, where air meets blood." }] },
      {
        type: "closeup", label: "Inside the lungs", duration: 10, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "breathe", target: "leftLowerLobe" },
          { t: 0, do: "fade", target: "diaphragm", to: 0.3 },
          { t: 0, do: "fade", target: "rightMiddleLobe", to: 0.1 },
          { t: 0.5, do: "label", target: "bronchialTree", at: "leftLowerBronchus", text: "Airways" },
          { t: 1.8, do: "highlight", target: "rightLowerLobe" },
          { t: 2.2, do: "inflame", target: "rightLowerLobe", amount: 0.7, dur: 1.5 },
          { t: 3.8, do: "consolidate", target: "rightLowerLobe", amount: 0.8, dur: 2 },
          { t: 4.2, do: "label", target: "rightLowerLobe", at: "rightBase", text: "Consolidation" },
          { t: 6.6, do: "plug", target: "bronchialTree", at: "rightLowerBronchus", amount: 0.7 },
          { t: 6.8, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Secretions" },
          { t: 8.4, do: "camera", at: "rightBase", zoom: 1.3, dur: 1 }
        ],
        captions: [
          { t: 0, text: "Healthy lobes fill with air on each breath." },
          { t: 2.0, text: "Infection inflames part of a lung, here the right lower lobe." },
          { t: 4.0, text: "Air sacs fill with fluid and immune cells: this is consolidation." },
          { t: 6.6, text: "Secretions and a stiffer lung raise the work of breathing." },
          { t: 8.4, text: "Blood passing unventilated air sacs picks up little oxygen." }
        ]
      },
      {
        type: "micro", label: "In the air sacs", duration: 10, tissue: "alveolus",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "infection" }, { t: 3.4, stage: "exudate" },
          { t: 5.2, stage: "collapse" }, { t: 6.8, stage: "recruitment" }, { t: 8.4, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Oxygen crosses a very thin wall from air sac to blood." },
          { t: 1.6, text: "Organisms reach the air sacs and immune cells respond." },
          { t: 3.4, text: "Leaky capillaries let fluid and white cells fill the space." },
          { t: 5.2, text: "Filled or collapsed sacs take no part in gas exchange." },
          { t: 6.8, text: "Treatment, upright positions and movement help air return to open sacs." },
          { t: 8.4, text: "Debris is cleared over weeks; fitness often takes longer to return." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C9" }
};
