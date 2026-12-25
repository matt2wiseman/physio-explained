export default {
  id: "atelectasis",
  name: "Atelectasis and lobar collapse",
  shortName: "Atelectasis",
  aka: ["atelectasis", "lobar collapse", "lung collapse", "basal atelectasis", "segmental collapse", "postoperative atelectasis", "sputum plugging"],
  region: "lungs",
  tissues: ["lung", "airway"],
  onset: "acute-or-gradual",
  mechanismType: ["surgical", "immobility", "compression"],
  populations: ["people having general anaesthesia and surgery", "people in intensive care", "people on bed rest", "people with weak cough or neuromuscular disease", "young children"],
  sports: [],
  urgency: "urgent",
  summary: "Part of the lung loses its air and closes, often after anaesthesia, surgery or from a mucus plug. Upright positioning, mobility and, where secretions block the airway, clearance help it re-open.",
  keyFacts: [
    { label: "Anaesthesia", value: "Atelectasis appears in about 90% of anaesthetised patients [r1]" },
    { label: "Key test", value: "Clinical signs with imaging; auscultation alone misses much [r2]" },
    { label: "Imaging", value: "Chest X-ray; lung ultrasound is more sensitive in ventilated adults [r2]" },
    { label: "Prevention", value: "One preoperative physiotherapy session halved pulmonary complications after elective major open upper abdominal surgery [r3]" },
    { label: "Physio priority", value: "Sit up, get up, breathe deeply; clear secretions only when they are the problem" }
  ],
  overview: "Atelectasis means a region of lung with little or no air. It ranges from thin strips at the bases to collapse of a whole lobe. It is very common during and after general anaesthesia, mostly at the lung bases, and can persist for several days [r1].\n\nThe mechanism matters for treatment. A blocked airway (for example by a mucus plug) lets gas be absorbed beyond it; loss of muscle tone and lying flat reduce resting lung volume; pressure from outside (fluid, air, a large abdomen) squashes lung; and surfactant may be lost. Physiotherapy helps most where low lung volume or secretions are the cause. It cannot fix compression from a large effusion or pneumothorax.",

  epidemiology: {
    text: "About 90% of anaesthetised patients develop atelectasis, with 15–20% of the lung at its base regularly collapsed during uneventful anaesthesia [r1]. It is one of several postoperative pulmonary complications; in a Spanish surgical population, 5% developed at least one complication of any kind, and 30-day mortality was much higher in those who did [r4].",
    riskFactors: {
      intrinsic: ["Older age [r4]", "Low preoperative oxygen saturation or anaemia [r4]", "Recent respiratory infection [r4]", "Weak cough, neuromuscular disease, obesity or smoking"],
      extrinsic: ["Upper abdominal or chest surgery, long or emergency operations [r4]", "High inspired oxygen and anaesthetic-related loss of muscle tone [r1]", "Bed rest and slumped or flat positioning", "Pain or sedation limiting deep breaths", "Endotracheal suction and high oxygen on emergence [r1]"]
    }
  },

  mechanism: {
    summary: "Alveoli close when too little gas enters them or when gas is absorbed or pushed out. After surgery, anaesthesia lowers resting lung volume, airways close in dependent lung, and pain and lying still stop the deep breaths that would re-open it.",
    sequence: [
      "Anaesthesia or sedation reduces muscle tone and resting lung volume [r1].",
      "Small airways in the dependent lung close.",
      "Gas trapped behind closed or plugged airways is absorbed, faster with high oxygen concentrations [r1].",
      "Compression and surfactant loss add to the collapse [r1].",
      "Pain, sedation and lying flat prevent deep breaths and effective cough.",
      "Blood passing collapsed lung is poorly oxygenated.",
      "Upright posture, movement, deep breaths and clearing the airway let lung re-open."
    ],
    variants: [
      { name: "Resorptive (obstructive)", description: "Airway blocked by mucus, blood, a foreign body, tumour or a misplaced tube; gas beyond is absorbed." },
      { name: "Compressive", description: "Pressure from fluid, air, a large abdomen or heart, or anaesthetic effects on the diaphragm [r1]." },
      { name: "Surfactant-related", description: "Loss or dysfunction of surfactant lets alveoli close [r1]." },
      { name: "Lobar or whole-lung collapse", description: "A large airway blocked; sudden fall in oxygen is possible." }
    ]
  },

  anatomy: {
    text: "Each alveolus stays open because of the gas inside it, surfactant that lowers surface tension, the pull of neighbouring tissue and channels that allow collateral ventilation between units. The bases, lowest when sitting or behind when lying, are the most likely to close. The right middle lobe and left lower lobe are also common sites.",
    structures: [
      { name: "Alveoli", role: "Gas exchange units; close without enough gas or surfactant." },
      { name: "Small airways", role: "Narrowest in dependent lung and close first at low volumes." },
      { name: "Lobar and segmental bronchi", role: "A plug here collapses everything beyond it." },
      { name: "Diaphragm", role: "Main inspiratory muscle; anaesthesia and surgery reduce its movement." },
      { name: "Surfactant", role: "Lowers surface tension so alveoli stay open." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Atelectasis is mainly loss of aeration rather than tissue injury. Collapsed units are perfused but not ventilated, causing shunt and low oxygen levels, and lung compliance falls so breathing takes more effort.\n\nAtelectasis may be a focus for infection and may contribute to pulmonary complications [r1]. Large collapse pulls the diaphragm, fissures or mediastinum towards the affected side.",
    structures: [
      { name: "Alveoli", effect: "Lose gas and close; surfactant function may fall [r1]." },
      { name: "Airways", effect: "Close or fill with mucus." },
      { name: "Diaphragm", effect: "Sits higher and moves less after abdominal or chest surgery." },
      { name: "Mediastinum", effect: "Shifts towards a large collapse." }
    ],
    muscles: [
      { name: "Diaphragm", effect: "Reduced activity after anaesthesia and upper abdominal surgery." },
      { name: "Abdominals and intercostals", effect: "Pain and weakness reduce inspiratory volume and cough strength." },
      { name: "Accessory muscles", effect: "Used when work of breathing rises." },
      { name: "Antigravity limb muscles", effect: "Weaken with bed rest, delaying mobility." }
    ],
    cellular: [
      { phase: "Airway closure", timing: "Minutes, at induction", description: "Dependent airways close as resting volume falls [r1]." },
      { phase: "Gas absorption", timing: "Minutes to hours", description: "Trapped gas is taken up by blood, quickly with high oxygen [r1]." },
      { phase: "Persistence", timing: "Hours to several days", description: "Collapse may persist after surgery [r1]; secretions accumulate." },
      { phase: "Re-aeration or infection", timing: "Days", description: "Units re-open with deep breathing and clearance, or become infected." }
    ],
    systems: [
      { system: "Respiratory", effect: "Lower compliance and oxygenation, higher respiratory rate." },
      { system: "Cardiovascular", effect: "Tachycardia; local blood vessel constriction diverts some blood from closed lung." },
      { system: "Immune", effect: "Retained secretions can allow infection." },
      { system: "Nervous", effect: "Pain, sedatives and opioids suppress sighs and cough." }
    ]
  },

  grading: {
    system: "Described by extent and cause on imaging (clinical convention); no standard severity scale",
    grades: [
      { grade: "Subsegmental or basal", description: "Small plate-like areas, often without symptoms." },
      { grade: "Segmental", description: "A segment collapsed; may cause crackles or raised oxygen need." },
      { grade: "Lobar or lung", description: "Volume loss with structures pulled towards it; needs prompt attention and a cause." }
    ]
  },

  timeframes: {
    summary: "Small areas often re-open within days once the person is upright and moving; collapse from a plug can clear within hours once removed (clinical convention).",
    healing: [
      { phase: "Onset", startDay: 0, endDay: 1, description: "Forms during anaesthesia or with a plug." },
      { phase: "Highest risk period", startDay: 0, endDay: 4, description: "Persists for several days after surgery in some people [r1]." },
      { phase: "Recovery", startDay: 2, endDay: 14, description: "Aeration and oxygen levels return; infection, if present, takes longer." }
    ],
    milestones: [
      { label: "Sitting out of bed", day: 1, note: "When safe" },
      { label: "Walking", day: 1, note: "Early mobility is recommended after surgery [r5]" },
      { label: "Off supplemental oxygen", day: 3, note: "Varies widely (clinical convention)" },
      { label: "Usual activity", day: 30, note: "Depends on the operation or illness (clinical convention)" }
    ],
    returnToSport: "Return to exercise follows recovery from the underlying surgery or illness, once oxygen levels and breathlessness are normal with activity (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Often none when small", "Breathlessness", "Difficulty taking a deep breath", "Ineffective or painful cough"],
    signs: ["Reduced breath sounds or bronchial breathing over the area", "Fine or coarse crackles at the bases", "Dull percussion and reduced expansion", "Falling SpO2 and raised respiratory rate", "Low-grade fever may occur, but look for other causes"]
  },

  assessment: {
    subjective: [
      "Operation or illness, time since surgery, anaesthetic and analgesia",
      "Pain at rest and with deep breath or cough",
      "Lung disease, smoking, sleep apnoea, baseline mobility",
      "Sputum, choking, swallowing problems or recent vomiting"
    ],
    observation: ["Respiratory rate, pattern and accessory muscle use", "Posture: slumped or flat", "SpO2, oxygen device and flow or ventilator settings", "Wounds, drains, lines, epidural"],
    palpation: ["Reduced or asymmetrical expansion", "Palpable secretions", "Tracheal deviation towards a large collapse", "Calf tenderness or swelling"],
    rangeOfMotion: ["Trunk and shoulder movement limited by pain or incision"],
    strength: ["Cough strength; peak cough flow where neuromuscular weakness", "Sit-to-stand and bed mobility"],
    neuro: ["Level of consciousness and sedation", "Epidural: leg strength and sensation before standing"],
    functional: ["Transfer and walking assistance", "SpO2 and heart rate with position change and walking"],
    specialTests: [
      { name: "Auscultation", purpose: "Track air entry and secretions.", procedure: "Listen to all zones, including posterior bases, comparing sides.", positive: "Reduced or bronchial breath sounds, crackles. One study of ventilated adults found only 8% sensitivity for consolidation, so a clear chest does not exclude it [r2].", refs: ["r2"] },
      { name: "Lung ultrasound (trained users)", purpose: "Find collapse and watch re-aeration.", procedure: "Scan anterior, lateral and posterior zones.", positive: "Loss of aeration with tissue-like lung.", sensitivity: "92% for consolidation or collapse in ventilated adults", specificity: "92%", refs: ["r2"] }
    ],
    clinicalRules: [
      { name: "ARISCAT", description: "Preoperative index for pulmonary complication risk using oxygen saturation, recent infection, age, anaemia, surgical site, duration and urgency [r4]." }
    ],
    outcomeMeasures: [
      { name: "SpO2 and oxygen requirement", use: "Daily response." },
      { name: "ICU Mobility Scale", use: "Level of mobility in critical care." },
      { name: "Borg CR10", use: "Breathlessness during activity." },
      { name: "Pain numeric rating scale", use: "Check analgesia allows deep breathing." }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "New oxygen need or signs of collapse.", findings: "Opacity with volume loss: shifted fissure, hilum, diaphragm or trachea. Sensitivity for consolidation in ICU studies was low (53%) [r2]." },
      { modality: "Lung ultrasound", indication: "Bedside check and follow-up.", findings: "More sensitive than X-ray [r2]." },
      { modality: "CT or bronchoscopy", indication: "Unexplained or persistent lobar collapse.", findings: "Plug, foreign body or tumour." }
    ]
  },

  differentials: [
    { name: "Pneumonia", id: "pneumonia", distinguishing: "Fever, raised inflammatory markers, purulent sputum; consolidation without volume loss." },
    { name: "Pleural effusion", id: "pleural-effusion-empyema", distinguishing: "Stony dull percussion, fluid on ultrasound, structures pushed away." },
    { name: "Pneumothorax", id: "pneumothorax", distinguishing: "Resonant percussion and absent breath sounds." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden hypoxaemia and tachycardia with fairly clear lungs after surgery." },
    { name: "Pulmonary oedema", id: "acute-pulmonary-oedema", distinguishing: "Bilateral crackles, orthopnoea and fluid overload or heart disease." }
  ],

  redFlags: [
    "Sudden large fall in SpO2, especially in an intubated or tracheostomy patient: call for urgent medical help; check tube position, blockage and connections and consider pneumothorax before any hyperinflation. Give high-flow oxygen if life-threatening hypoxaemia is suspected [r7].",
    "Stridor, choking or suspected inhaled foreign body: airway emergency; do not use positive pressure or chest techniques to shift it (clinical convention; follow local choking protocol).",
    "Lobar collapse that does not resolve, or recurs, without surgery: needs investigation for obstruction such as tumour or foreign body.",
    "Sudden breathlessness with chest pain, low blood pressure or calf swelling: possible embolism or cardiac event; call the rapid response team.",
    "Rising temperature, purulent sputum and rising markers: possible pneumonia or sepsis; medical review."
  ],

  management: {
    principles: "Work out why the lung is closed. Low volume needs position, movement and deep breaths, sometimes with positive pressure. Plugging needs secretion clearance. Compression needs the fluid or air dealt with first. Pain relief makes all of it possible.",
    medical: [
      { name: "Analgesia", description: "Good pain control lets the person breathe deeply and move; analgesic techniques reduced postoperative complications in a large meta-analysis [r6].", evidence: "moderate", recommendation: "recommended", refs: ["r6"] },
      { name: "Lower inspired oxygen and protective ventilation during anaesthesia", description: "Both reduced postoperative pulmonary complications [r6]; high oxygen speeds absorption collapse [r1]. Ward oxygen is titrated to target [r7].", evidence: "strong", recommendation: "recommended", refs: ["r6", "r1", "r7"] },
      { name: "Postoperative CPAP", description: "Very low-quality evidence suggests less atelectasis, pneumonia and reintubation after major abdominal surgery [r8]. A later meta-analysis found no evidence that postoperative bilevel positive pressure reduced pulmonary complications (moderate certainty) [r6]. Contraindicated with an undrained pneumothorax (clinical convention).", evidence: "very-limited", recommendation: "consider", refs: ["r8", "r6"] },
      { name: "Bronchoscopy", description: "For lobar collapse from obstruction not responding to other measures (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    physio: [
      { name: "Preoperative education and breathing exercise training", description: "A single 30-minute session before elective major open upper abdominal surgery halved pulmonary complications (number needed to treat 7) [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Early mobility and upright positioning", description: "Recommended after surgery [r5]; upright posture raises resting lung volume. The meta-analysis found early mobilisation beneficial at subtype level but with insufficient cumulative evidence [r6].", evidence: "limited", recommendation: "recommended", refs: ["r5", "r6"] },
      { name: "Physiotherapy packages", description: "Perioperative physiotherapy overall reduced pulmonary complications (RR 0.55, moderate certainty) [r6].", evidence: "moderate", recommendation: "recommended", refs: ["r6"] },
      { name: "Routine hands-on chest physiotherapy for everyone after surgery, or for small basal changes in a mobile person", description: "Airway clearance is not recommended for routine postoperative care [r5]. In the preoperative education trial, everyone walked early and no extra respiratory physiotherapy was given after surgery [r3]. Sit up, mobilise and reassess before adding techniques (clinical convention).", evidence: "limited", recommendation: "not-recommended", refs: ["r5", "r3"] },
      { name: "Routine incentive spirometry after surgery", description: "Not recommended routinely [r5]. A Cochrane review of upper abdominal surgery found low-quality evidence of no benefit [r9]; a meta-analysis mainly relevant to lung resection reported fewer complications, with mixed study designs [r10].", evidence: "conflicting", recommendation: "not-recommended", refs: ["r5", "r9", "r10"] },
      { name: "Airway clearance for retained secretions", description: "Not recommended routinely after surgery, or when cough clears secretions [r5]. Use when plugging is causing the collapse (clinical convention).", evidence: "limited", recommendation: "consider", refs: ["r5"] },
      { name: "Manual or ventilator hyperinflation in intubated patients", description: "A narrative review favours manual hyperinflation with suction [r11]. Needs training and medical agreement; not with undrained pneumothorax or haemodynamic instability (clinical convention).", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Paediatric ventilated protocol", description: "A 30-infant trial of postural drainage, vibration and manual hyperinflation improved ultrasound aeration scores; the routine physiotherapy group also improved, and effects were reported within groups [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] }
    ],
    education: [
      "Parts of the lung can close after an operation; sitting up and walking help open them.",
      "Take pain relief so you can breathe deeply and cough; hold a pillow over the wound.",
      "Do your breathing exercises regularly while awake.",
      "Tell staff about new breathlessness, chest pain or feverishness."
    ]
  },

  rehab: {
    overview: "Progress from position and breathing to walking and fitness as observations allow. Doses are clinical conventions; surgical precautions override them.",
    stages: [
      {
        name: "Bed and chair",
        timeframe: "Day 0–2",
        goals: ["Raise lung volume", "Clear secretions", "First sit out"],
        precautions: ["Check blood pressure, sedation, epidural and surgical orders before standing"],
        exercises: [
          { name: "Upright positioning", dosage: "Head of bed up or sitting out, most of the waking day as tolerated", figure: { pose: "bed-semi" } },
          { name: "Deep breathing with 3-second hold", dosage: "5 breaths, hourly while awake", cues: "Slow breath to the lower ribs", figure: { pose: "ex-deep-breathing" } },
          { name: "Supported huff and cough", dosage: "2–3 efforts after each breathing set", cues: "Pillow over the wound", figure: { pose: "ex-splint-cough" } },
          { name: "Ankle pumps and bed mobility", dosage: "20 pumps hourly; rolling as needed", figure: { pose: "ex-bed-roll" } }
        ],
        progressionCriteria: ["Stable observations", "Sits out with tolerable pain"]
      },
      {
        name: "Ward mobility",
        timeframe: "Days 1–5",
        goals: ["Walk regularly", "Wean oxygen", "Independent transfers"],
        precautions: ["Stop for dizziness, desaturation or chest pain"],
        exercises: [
          { name: "Walking", dosage: "3–4 times a day, lengthening, at Borg 3–4", figure: { pose: "frame-walk-r" } },
          { name: "Sit-to-stand", dosage: "2 × 5–10, twice a day", figure: { pose: "ex-sit-to-stand" } },
          { name: "Marching on the spot", dosage: "3 × 30 seconds with rests", figure: { pose: "ex-march" } },
          { name: "Deep breathing while upright", dosage: "5–10 breaths, 4 times a day", figure: { pose: "ex-deep-breathing" } }
        ],
        progressionCriteria: ["Back to baseline mobility or a safe discharge level", "Oxygen weaned or at usual level"]
      },
      {
        name: "Home recovery",
        timeframe: "Weeks 1–6",
        goals: ["Restore fitness and strength"],
        precautions: ["Follow surgical lifting limits"],
        exercises: [
          { name: "Walking programme", dosage: "20–30 minutes most days at Borg 3–4", figure: { pose: "walk-heel-strike" } },
          { name: "Lower limb strength", dosage: "2–3 × 10, twice a week", figure: { pose: "ex-squat" } },
          { name: "Stairs", dosage: "1–3 flights daily as tolerated", figure: { pose: "ex-step-up" } }
        ],
        progressionCriteria: ["Usual daily activities", "Medical follow-up complete"]
      }
    ]
  },

  returnToSport: { criteria: ["Surgeon or physician clearance", "Normal oxygen levels at rest and exercise", "Wound healed"], tests: ["Six-minute walk test"] },
  prognosis: "Most small areas resolve with time, mobility and breathing. Atelectasis may contribute to pneumonia [r1]; people who develop postoperative pulmonary complications of any kind have much higher 30-day mortality [r4].",
  prevention: ["Preoperative physiotherapy education for major upper abdominal surgery [r3]", "Lung-protective ventilation and the lowest safe oxygen [r6]", "Effective analgesia [r6]", "Sitting out and walking early [r5]"],
  clinicalPearls: [
    "Ask why it collapsed before choosing a technique.",
    "Shift towards the dull side suggests collapse; away suggests fluid or air.",
    "Sitting up is the cheapest lung expansion there is.",
    "A clear chest does not exclude collapse in a ventilated patient [r2].",
    "A device left on the locker does nothing; routine spirometry is not the priority [r5]."
  ],
  related: ["pneumonia", "pleural-effusion-empyema", "pneumothorax", "acute-pulmonary-oedema", "lung-cancer-thoracic-surgery", "acute-respiratory-distress-syndrome"],

  safety: {
    beforeTreatment: [
      "Observations, SpO2 against prescribed target (usually 92–96%, or 88–92% with a risk of hypercapnia) [r7]",
      "Surgical and medical orders: positioning, weight bearing, spinal or sternal limits, anastomoses",
      "Imaging reviewed for pneumothorax or large effusion before any positive pressure",
      "Analgesia, sedation level, epidural sensation and motor function, drains and lines",
      "Platelets, anticoagulation, rib fractures and bone health before manual techniques"
    ],
    stopCriteria: [
      "SpO2 below the prescribed target that does not recover with rest (clinical convention; follow local policy)",
      "Marked fall or rise in blood pressure, new arrhythmia or chest pain: stop and call for help (clinical convention; follow local policy)",
      "New one-sided absent breath sounds, sudden breathlessness or frank haemoptysis: stop and get urgent medical review",
      "Dizziness, fainting, or wound or drain concern: return to safety and tell the nurse"
    ],
    precautions: [
      "No positive pressure or hyperinflation (including CPAP, NIV, IPPB, PEP and cough assist) with an undrained pneumothorax; recent lung, oesophageal, gastric or upper airway surgery needs surgical agreement (clinical convention)",
      "Before positive pressure also check for low blood pressure, lung bullae, haemoptysis, facial or base-of-skull injury, vomiting and reduced consciousness, and get a medical decision (clinical convention)",
      "Suction only when needed; avoid the nasal route with base-of-skull injury and take care with stridor, bleeding risk or recent upper airway or oesophageal surgery (clinical convention)",
      "Avoid head-down positions with raised intracranial pressure, reflux, aspiration risk or cardiac instability",
      "Avoid manual techniques over fractures, wounds or drains, and use caution with low platelets",
      "Follow infection control; coughing and positive pressure may generate aerosols"
    ]
  },

  references: [
    { id: "r1", citation: "Hedenstierna G, Edmark L. Mechanisms of atelectasis in the perioperative period. Best Pract Res Clin Anaesthesiol. 2010;24(2):157-69.", pmid: "20608554", doi: "10.1016/j.bpa.2009.12.002", type: "narrative-review", year: 2010 },
    { id: "r2", citation: "Hansell L, Milross M, Delaney A, et al. Lung ultrasound has greater accuracy than conventional respiratory assessment tools for the diagnosis of pleural effusion, lung consolidation and collapse: a systematic review. J Physiother. 2021;67(1):41-48.", pmid: "33353830", doi: "10.1016/j.jphys.2020.12.002", type: "meta-analysis", year: 2021 },
    { id: "r3", citation: "Boden I, Skinner EH, Browning L, et al. Preoperative physiotherapy for the prevention of respiratory complications after upper abdominal surgery: pragmatic, double blinded, multicentre randomised controlled trial. BMJ. 2018;360:j5916.", pmid: "29367198", doi: "10.1136/bmj.j5916", type: "rct", year: 2018 },
    { id: "r4", citation: "Canet J, Gallart L, Gomar C, et al. Prediction of postoperative pulmonary complications in a population-based surgical cohort. Anesthesiology. 2010;113(6):1338-50.", pmid: "21045639", doi: "10.1097/ALN.0b013e3181fc6e0a", type: "cohort", year: 2010 },
    { id: "r5", citation: "Strickland SL, Rubin BK, Drescher GS, et al. AARC clinical practice guideline: effectiveness of nonpharmacologic airway clearance therapies in hospitalized patients. Respir Care. 2013;58(12):2187-93.", pmid: "24222709", doi: "10.4187/respcare.02925", type: "clinical-practice-guideline", year: 2013 },
    { id: "r6", citation: "Huang C, Zhao X, Geng S, et al. Non-drug perioperative interventions to reduce postoperative pulmonary complications after abdominal surgery: systematic review and meta-analysis. BMJ. 2026;393:e089001.", pmid: "41956522", doi: "10.1136/bmj-2025-089001", type: "meta-analysis", year: 2026 },
    { id: "r7", citation: "Barnett A, Beasley R, Buchan C, et al. Thoracic Society of Australia and New Zealand position statement on acute oxygen use in adults: 'Swimming between the flags'. Respirology. 2022;27(4):262-276.", pmid: "35178831", doi: "10.1111/resp.14218", type: "consensus-statement", year: 2022 },
    { id: "r8", citation: "Ireland CJ, Chapman TM, Mathew SF, et al. Continuous positive airway pressure (CPAP) during the postoperative period for prevention of postoperative morbidity and mortality following major abdominal surgery. Cochrane Database Syst Rev. 2014;2014(8):CD008930.", pmid: "25081420", doi: "10.1002/14651858.CD008930.pub2", type: "systematic-review", year: 2014 },
    { id: "r9", citation: "do Nascimento Junior P, Módolo NS, Andrade S, et al. Incentive spirometry for prevention of postoperative pulmonary complications in upper abdominal surgery. Cochrane Database Syst Rev. 2014;2014(2):CD006058.", pmid: "24510642", doi: "10.1002/14651858.CD006058.pub3", type: "systematic-review", year: 2014 },
    { id: "r10", citation: "Chang PC, Chen PH, Chang TH, et al. Incentive spirometry is an effective strategy to improve the quality of postoperative care in patients. Asian J Surg. 2023;46(9):3397-3404.", pmid: "36437210", doi: "10.1016/j.asjsur.2022.11.030", type: "meta-analysis", year: 2023 },
    { id: "r11", citation: "Goñi-Viguria R, Yoldi-Arzoz E, Casajús-Sola L, et al. Respiratory physiotherapy in intensive care unit: bibliographic review. Enferm Intensiva (Engl Ed). 2018;29(4):168-181.", pmid: "29910086", doi: "10.1016/j.enfi.2018.03.003", type: "narrative-review", year: 2018 },
    { id: "r12", citation: "Camassuti PAS, Johnston C, de Carvalho WB, et al. Structured respiratory physiotherapy protocol for resolution of atelectasis in pediatric intensive care. Clinics (Sao Paulo). 2024;79:100494.", pmid: "39306956", doi: "10.1016/j.clinsp.2024.100494", type: "rct", year: 2024 }
  ],

  animation: {
    title: "How part of a lung collapses",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "bed-supine" },
          { t: 2.5, pose: "bed-supine" },
          { t: 4.2, pose: "bed-semi" },
          { t: 5.6, pose: "bed-semi" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [1, 6], at: "chest" }],
        captions: [
          { t: 0, text: "After an operation they lie flat, sore and sleepy." },
          { t: 2.2, text: "Breaths stay small and they avoid coughing." },
          { t: 4.2, text: "Oxygen levels drift down and the lung bases are quiet." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Into the lung bases." }] },
      {
        type: "closeup", label: "Lobe closes", duration: 11, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "breathe", target: "leftLowerLobe" },
          { t: 0.5, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Airways" },
          { t: 2, do: "plug", target: "bronchialTree", at: "rightLowerBronchus", amount: 0.8, dur: 1.2 },
          { t: 2.4, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Mucus plug" },
          { t: 3.6, do: "collapse", target: "rightLowerLobe", amount: 0.8, dur: 2.2 },
          { t: 5.8, do: "label", target: "rightLowerLobe", text: "Collapsed lobe" },
          { t: 7.6, do: "clear", target: "bronchialTree", at: "rightLowerBronchus", dur: 1.4 },
          { t: 7.8, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Airway cleared" },
          { t: 8.6, do: "recover", target: "rightLowerLobe", dur: 2 },
          { t: 9.2, do: "label", target: "rightLowerLobe", text: "Air returns" }
        ],
        captions: [
          { t: 0, text: "Healthy lung fills with each breath." },
          { t: 2, text: "Secretions block an airway in the lower lobe." },
          { t: 4, text: "Trapped gas is absorbed and the lobe shrinks." },
          { t: 7.6, text: "Sitting up, deep breaths and clearing the plug reopen the way." },
          { t: 9.4, text: "Air returns to the lobe." }
        ]
      },
      {
        type: "micro", label: "In the air sacs", duration: 9, tissue: "alveolus",
        stages: [ { t: 0, stage: "healthy" }, { t: 2, stage: "surfactant-loss" }, { t: 3.8, stage: "collapse" }, { t: 5.8, stage: "recruitment" }, { t: 7.4, stage: "recovery" } ],
        captions: [
          { t: 0, text: "Surfactant helps small air sacs stay open." },
          { t: 2, text: "Surfactant loss and low volume make closure easier." },
          { t: 3.8, text: "Closed sacs receive blood but no air." },
          { t: 5.8, text: "A deep, held breath and upright posture help them re-open." },
          { t: 7.4, text: "Gas exchange recovers as air returns." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C10" }
};
