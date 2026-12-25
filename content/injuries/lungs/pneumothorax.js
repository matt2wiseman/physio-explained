export default {
  id: "pneumothorax",
  name: "Pneumothorax",
  shortName: "Pneumothorax",
  aka: ["pneumothorax", "collapsed lung", "PTX", "spontaneous pneumothorax", "traumatic pneumothorax", "tension pneumothorax", "punctured lung"],
  region: "lungs",
  tissues: ["lung"],
  onset: "acute",
  mechanismType: ["non-contact", "contact", "surgical"],
  populations: ["young, often tall and thin adults who smoke", "people with COPD or other lung disease", "people with chest trauma", "ventilated intensive care patients", "people after chest procedures or thoracic surgery"],
  sports: ["rugby", "cycling", "horse riding", "scuba diving"],
  urgency: "emergency",
  summary: "Air in the pleural space lets the lung collapse. Small stable cases may be watched; others need aspiration or a drain. Physiotherapists must not give positive pressure to an undrained pneumothorax.",
  keyFacts: [
    { label: "Emergency", value: "Tension pneumothorax: worsening breathlessness with a fast heart rate or falling SpO2 is an emergency call; do not wait for low blood pressure [r1]" },
    { label: "Imaging", value: "Ultrasound is more sensitive than a supine chest X-ray [r2]" },
    { label: "Treatment", value: "Watchful waiting, needle aspiration, ambulatory device, drain or surgery, chosen by symptoms and preference [r3]" },
    { label: "Recurrence", value: "About 32% after primary spontaneous pneumothorax, highest in the first year [r4]" },
    { label: "Physio safety", value: "No positive pressure, cough assist or manual hyperinflation with an undrained pneumothorax (clinical convention)" }
  ],
  overview: "A pneumothorax is air between the lung and the chest wall. The lung loses its attachment to the chest wall and falls towards the hilum. It may be **spontaneous** (primary, with no known lung disease, or secondary to disease such as COPD), **traumatic** or **iatrogenic** (after a procedure or ventilation).\n\nPhysiotherapists need to recognise it quickly, because new pneumothorax can appear during treatment, and some techniques can make it much worse. Management decisions are medical; physiotherapy helps with drains, mobility, recovery and safe return to activity.",

  epidemiology: {
    text: "Primary spontaneous pneumothorax affects otherwise healthy people, often young adults [r5]. It recurs in about 32% overall, with the highest risk in the first year; recurrence was higher in women and much lower in people who stopped smoking, although the studies varied widely [r4]. Pneumothorax also complicates critical illness: in a review of COVID-19, it occurred in 0.3% of hospital patients but 13–24% of those needing invasive ventilation [r6].",
    riskFactors: {
      intrinsic: ["Tall, thin build and young adult male sex for primary spontaneous pneumothorax (clinical convention)", "Underlying lung disease such as COPD, cystic fibrosis or interstitial disease", "Previous pneumothorax [r4]", "Family or connective tissue conditions"],
      extrinsic: ["Smoking (modifiable) [r4]", "Chest trauma, including rib fracture", "Central line insertion, pleural aspiration and lung biopsy", "Positive pressure ventilation [r6]", "Diving and large pressure changes"]
    }
  },

  mechanism: {
    summary: "A hole in the lung surface or chest wall lets air into the pleural space, and the lung's elastic recoil pulls it inwards. If the hole acts as a one-way valve, pressure builds with each breath and pushes the heart and great veins aside: tension pneumothorax.",
    sequence: [
      "A small bleb on the lung surface ruptures, or a rib, needle or pressure injures the pleura.",
      "Air enters the pleural space and the negative pressure that holds the lung open is lost.",
      "The lung partly or fully recoils towards the hilum.",
      "Sudden one-sided chest pain and breathlessness follow.",
      "Ventilation of that lung falls and oxygen levels may drop.",
      "If air keeps entering and cannot leave, pressure rises and venous return to the heart falls.",
      "Removing air, or slow natural absorption, lets the lung re-expand and the pleural leak seal."
    ],
    variants: [
      { name: "Primary spontaneous", description: "No known lung disease; often at rest, in young adults." },
      { name: "Secondary spontaneous", description: "Complicates lung disease; less reserve, so even a small one can cause serious breathlessness." },
      { name: "Traumatic and iatrogenic", description: "Rib fracture, penetrating wound, procedures or ventilation [r6]." },
      { name: "Tension", description: "A one-way valve raises pleural pressure and compromises breathing and circulation; an emergency [r7,r1]." }
    ]
  },

  anatomy: {
    text: "The visceral pleura covers the lung and the parietal pleura lines the chest wall; a thin fluid film and slightly negative pressure keep the two together. Air rises, so on an upright film it collects at the apex and, when the person lies flat, at the front of the chest.",
    structures: [
      { name: "Visceral pleura", role: "Lung surface; blebs here may rupture." },
      { name: "Parietal pleura", role: "Lines the chest wall; richly supplied with pain fibres." },
      { name: "Lung apex", role: "Common site of blebs and of visible air." },
      { name: "Mediastinum", role: "Holds the heart and great veins; shifts under tension." },
      { name: "Intercostal space", role: "Route for needle and drain, with vessels and nerve under each rib." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Once air enters, the pressure difference that keeps the lung expanded disappears and the lung collapses in proportion to the volume of air. Blood still flows through poorly ventilated lung, so oxygen levels can fall.\n\nIn tension pneumothorax the rising pressure flattens the diaphragm, shifts the mediastinum and compresses the great veins, reducing cardiac output. A review has urged rethinking how this is recognised and treated [r7].\n\nHow it looks depends on ventilation. In a systematic review of cohort studies and case reports, people breathing on their own had hypoxia less often and hypotension or cardiac arrest far less often than ventilated patients, in whom these often developed within minutes [r1]. Normal blood pressure therefore does not rule it out.",
    structures: [
      { name: "Lung", effect: "Partial or complete collapse; reduced vital capacity." },
      { name: "Pleura", effect: "Torn visceral pleura leaks air; may keep leaking (persistent air leak)." },
      { name: "Heart and great veins", effect: "Compressed under tension, with low blood pressure." },
      { name: "Chest wall", effect: "Subcutaneous emphysema may track into the soft tissues." }
    ],
    muscles: [
      { name: "Diaphragm", effect: "Flattened on the affected side when air is large, reducing its efficiency." },
      { name: "Intercostals", effect: "Guard around pain and the drain site." },
      { name: "Accessory muscles", effect: "Recruited when breathless." },
      { name: "Shoulder girdle", effect: "Held stiff on the drain or surgical side." }
    ],
    cellular: [
      { phase: "Leak", timing: "Minutes", description: "Air escapes through a ruptured bleb or injury; the pleura is irritated." },
      { phase: "Sealing", timing: "Days", description: "Fibrin and inflammatory cells close the defect." },
      { phase: "Reabsorption", timing: "Days to weeks", description: "Pleural capillaries take up the trapped gas and the lung re-expands." },
      { phase: "Healing", timing: "Weeks", description: "Repair of the pleural surface; blebs may remain, so recurrence is possible [r4]." }
    ],
    systems: [
      { system: "Respiratory", effect: "Restricted ventilation, hypoxaemia and faster breathing." },
      { system: "Cardiovascular", effect: "Tachycardia; low blood pressure under tension." },
      { system: "Nervous", effect: "Sharp pleuritic pain that limits deep breaths and cough." },
      { system: "Psychological", effect: "Fear of recurrence and of exertion." }
    ]
  },

  grading: {
    system: "Clinical classification by cause and physiological stability; size is measured on imaging using local definitions, which differ between guidelines (clinical convention)",
    grades: [
      { grade: "Minimally symptomatic, stable primary", description: "Little or no distress.", prognosis: "Conservative care is a guideline option [r3]" },
      { grade: "Symptomatic or secondary", description: "Breathless, or with underlying lung disease; usually needs air removed and observation (clinical convention)." },
      { grade: "Tension or unstable", description: "Haemodynamic compromise: immediate decompression by the medical team." }
    ]
  },

  timeframes: {
    summary: "The lung may re-expand immediately with a drain or over weeks with observation. In one trial almost all first primary cases had re-expanded by 8 weeks [r8].",
    healing: [
      { phase: "Acute", startDay: 0, endDay: 3, description: "Diagnosis, pain relief, observation or air removal." },
      { phase: "Re-expansion", startDay: 1, endDay: 56, description: "Lung re-expands; in a trial, 94% with conservative care and 99% with intervention had re-expanded by 8 weeks (complete cases) [r8]." },
      { phase: "Recurrence watch", startDay: 14, endDay: 365, description: "Risk of recurrence is highest in the first year [r4]." }
    ],
    milestones: [
      { label: "Walking", day: 1, note: "When stable and the team agrees (clinical convention)" },
      { label: "Light daily activity", day: 7, note: "Varies (clinical convention)" },
      { label: "Follow-up imaging showing re-expansion", day: 56, note: "Trial outcome window [r8]" },
      { label: "Gradual return to heavy exercise", day: 70, note: "Only after medical clearance (clinical convention)" }
    ],
    returnToSport: "Light activity early; heavy lifting and contact sport only after full re-expansion and medical clearance. Air travel waits until 7 days after full resolution on chest X-ray [r9], and scuba diving is generally advised against after spontaneous pneumothorax unless definitive surgery has been done (clinical convention; follow specialist advice)."
  },

  clinicalPresentation: {
    symptoms: ["Sudden one-sided pleuritic chest pain", "Breathlessness, more marked with lung disease", "Dry cough", "Sometimes surprisingly mild symptoms in young people"],
    signs: ["Reduced breath sounds on the affected side", "Hyper-resonant percussion", "Reduced chest expansion", "Raised respiratory and heart rate, falling SpO2", "Tension, breathing on own: increasing breathlessness, distress, fast heart and breathing rates; low blood pressure is much less common than on a ventilator [r1], and distended neck veins or tracheal shift may be late or absent (clinical convention)", "Tension on a ventilator: sudden fall in SpO2 and blood pressure, possible cardiac arrest [r1], often with rising airway pressure (clinical convention)", "Crackling under the skin (subcutaneous emphysema)"]
  },

  assessment: {
    subjective: [
      "Exact time and activity at onset, side and character of pain",
      "Previous pneumothorax and its treatment",
      "Smoking and vaping; lung disease; recent procedures or trauma",
      "Occupation and plans involving flying, diving or heavy work",
      "Current breathlessness at rest and on exertion"
    ],
    observation: ["Respiratory rate, effort, SpO2 and oxygen device", "Symmetry of chest movement", "Drain or ambulatory device: connections, output, swing and bubbling. Swing with breathing shows the tube is open; bubbling shows air still leaking; loss of swing may mean a kink, a blockage or a re-expanded lung (clinical convention)", "Neck veins, colour and alertness"],
    palpation: ["Reduced expansion on the affected side", "Tracheal position (late sign)", "Subcutaneous emphysema: note its edge and report spread"],
    rangeOfMotion: ["Shoulder flexion and abduction on the drain or surgical side", "Thoracic movement within pain limits"],
    strength: ["Sit-to-stand and transfer ability", "Cough effectiveness, without repeated forced manoeuvres while an air leak is under review"],
    neuro: [],
    functional: ["Walking distance with SpO2 and Borg score", "Stairs before discharge", "Six-minute walk test after full re-expansion"],
    specialTests: [
      { name: "Auscultation and percussion", purpose: "Detect a new pneumothorax at the bedside.", procedure: "Compare sides at apex, front and bases.", positive: "Quiet breath sounds with a resonant note on one side: stop and get urgent review.", refs: [] },
      { name: "Lung ultrasound (trained users)", purpose: "Rule pneumothorax in or out quickly.", procedure: "Look for pleural sliding and comet-tail artefacts at the front of the chest.", positive: "Absent sliding and comet tails; a lung point strongly supports the diagnosis.", sensitivity: "90.9% (95% CI 86.5–93.9)", specificity: "98.2% (95% CI 97.0–99.0)", refs: ["r2"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Borg CR10 breathlessness", use: "Guide activity and spot deterioration." },
      { name: "Pain numeric rating scale", use: "Check pain allows deep breathing." },
      { name: "Six-minute walk test", use: "Exercise capacity after re-expansion." },
      { name: "30-second sit-to-stand", use: "Function after longer admissions." }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "Usual first test.", findings: "Visible pleural line with no lung markings beyond; supine films miss many [r2,r10]." },
      { modality: "Ultrasound", indication: "Bedside and trauma assessment [r10].", findings: "In trauma, sensitivity was 91% against 47% for supine X-ray, with similar high specificity [r10]." },
      { modality: "CT chest", indication: "Unclear cases, complex lung disease or before surgery.", findings: "Small collections, blebs and lung disease." },
      { modality: "Arterial blood gas", indication: "Hypoxaemia or lung disease.", findings: "Low oxygen; carbon dioxide may rise in secondary cases." }
    ]
  },

  differentials: [
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Pleuritic pain and breathlessness with clot risk factors; breath sounds usually normal." },
    { name: "Acute coronary syndrome", id: "acute-coronary-syndrome", distinguishing: "Central pressure-like pain with ECG and troponin changes." },
    { name: "Pleural effusion", id: "pleural-effusion-empyema", distinguishing: "Dull rather than resonant to percussion." },
    { name: "Rib fracture", id: "rib-fracture", distinguishing: "Focal tenderness after trauma; may coexist with pneumothorax." },
    { name: "Large emphysematous bulla", id: "copd", distinguishing: "Known COPD; CT separates bulla from pneumothorax before any needle." },
    { name: "Lobar collapse", id: "atelectasis", distinguishing: "Dull, with structures pulled towards the affected side." }
  ],

  redFlags: [
    "Worsening breathlessness with chest pain, fast heart rate or falling SpO2, or on a ventilator a sudden fall in SpO2 or blood pressure with rising airway pressure: possible tension pneumothorax. Call a medical emergency at once; do not wait for an X-ray, low blood pressure or tracheal shift [r1].",
    "While waiting: stop treatment and any positive pressure you added, stay, sit them up if conscious and blood pressure allows, give high-flow oxygen (15 L/min non-rebreather mask) if life-threatening hypoxaemia is suspected [r11]. If a drain is in place, check for a clamp or kink and release it. Decompression is a medical procedure (clinical convention; follow local policy).",
    "New cough, breathlessness, frothy sputum or falling SpO2 soon after air is removed or a drain inserted: possible re-expansion pulmonary oedema (reported after ambulatory drainage [r5]); urgent medical review.",
    "New chest pain or desaturation during any treatment, especially with positive pressure: stop the pressure, give prescribed oxygen and get urgent review.",
    "New or increasing bubbling in a drain, swinging that stops with worsening symptoms, or spreading subcutaneous emphysema (urgent if face, neck or voice are affected): get medical staff promptly.",
    "Drain disconnected or dislodged: call for help at once, stay with the person and follow the local protocol (usually cover the insertion site if the drain is out, or reconnect to a sterile water-seal system if tubing has separated).",
    "Recurrence of symptoms at home: call an ambulance; do not drive or fly."
  ],

  management: {
    principles: "Management follows symptoms, stability, cause and the person's priorities, more than size alone. The 2024 European guideline supports several routes for primary spontaneous pneumothorax [r3]. Physiotherapy adds safe mobility, drain-side shoulder care, secretion clearance with low-pressure methods where needed, and clear advice about activity.",
    medical: [
      { name: "Conservative observation", description: "For minimally symptomatic, stable primary cases [r3]. In a trial of 316 people aged 14–50 with a first, one-sided, moderate-to-large primary pneumothorax, 85% of the conservative group needed no procedure; re-expansion at 8 weeks was noninferior in the main analysis, though sensitive to missing data [r8]. Needs clear return advice; not for secondary or unstable cases (clinical convention).", evidence: "moderate", recommendation: "consider", refs: ["r8", "r3"] },
      { name: "Needle aspiration", description: "The European guideline strongly recommends it over a chest tube as the first procedure for primary spontaneous pneumothorax [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Ambulatory valve device", description: "Shortened hospital stay (median 0 v 4 days), with more adverse events; all 14 serious adverse events were in the ambulatory group, including an enlarging pneumothorax and device problems [r5].", evidence: "moderate", recommendation: "consider", refs: ["r5", "r3"] },
      { name: "Chest drain", description: "For secondary, large symptomatic, traumatic, ventilated or unstable cases (clinical convention). The guideline made no recommendation about routine suction [r3].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Early surgery", description: "An option for people who prioritise preventing recurrence [r3]; pleural abrasion and pleurectomy had similar recurrence [r12].", evidence: "limited", recommendation: "consider", refs: ["r3", "r12"] },
      { name: "Oxygen", description: "Titrated to the prescribed target; higher flows are a medical decision [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r11"] }
    ],
    physio: [
      { name: "Screen before and during treatment", description: "Check imaging, drain and observations; stop for new pain or desaturation (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Early mobility with drain or device", description: "Walking and sitting out once stable, keeping the system upright and below the insertion site (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Shoulder and thoracic range", description: "Gentle active movement on the drain or surgical side (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Breathing exercises and gentle huff", description: "Relaxed deep breaths and supported huffing once the medical team agrees; avoid repeated forceful coughing with a fresh or persisting leak (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Positive pressure with an undrained pneumothorax: CPAP, NIV, IPPB, PEP, cough assist (insufflation–exsufflation), manual or ventilator hyperinflation", description: "Contraindicated: they can push more air into the pleural space and cause tension. With a drain in place, use only on a clear medical order, with the drain open and working (clinical convention). Also defer inspiratory muscle training and forced lung function tests until the team clears them.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Percussion or vibration near the drain or over fractured ribs", description: "Avoid (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Return at once, by ambulance if needed, for sudden pain or breathlessness.",
      "Stopping smoking lowers the chance of it happening again [r4].",
      "Do not fly until 7 days after a chest X-ray shows full resolution [r9]. Do not scuba dive unless a diving medicine or respiratory specialist clears you (clinical convention).",
      "Gentle walking is safe for most people once stable; ask before heavy lifting or contact sport."
    ]
  },

  rehab: {
    overview: "Progress by medical clearance, symptoms and imaging rather than days. All doses are clinical conventions. After thoracic surgery follow the surgeon's precautions.",
    stages: [
      {
        name: "Acute: observation or drain",
        timeframe: "Days 0–5",
        goals: ["Keep moving safely", "Maintain shoulder range", "Comfortable breathing"],
        precautions: ["No positive pressure with an undrained pneumothorax", "No clamping of the drain; keep it upright and below the chest (follow local policy)", "On wall suction, do not disconnect to walk without a medical order", "No heavy pushing, pulling or breath holding"],
        exercises: [
          { name: "Relaxed breathing", dosage: "5 slow breaths, hourly, without forcing", figure: { pose: "ex-pursed-lip" } },
          { name: "Sit out and short walks", dosage: "2–4 times a day, as tolerated at Borg 2–3", figure: { pose: "walk-heel-strike" } },
          { name: "Shoulder flexion within comfort", dosage: "8–10 reps, 3 times a day", figure: { pose: "ex-shoulder-flexion" } },
          { name: "Ankle pumps when in bed", dosage: "20 reps, hourly", figure: { pose: "ex-bed-ankle-pump" } }
        ],
        progressionCriteria: ["Stable or improving imaging", "Walking without desaturation or rising pain"]
      },
      {
        name: "Early recovery",
        timeframe: "Weeks 1–3",
        goals: ["Return to daily activities", "Full shoulder range"],
        precautions: ["Avoid heavy lifting, straining and contact sport until cleared (clinical convention)", "No flying until 7 days after full resolution on chest X-ray [r9]; no diving without specialist clearance"],
        exercises: [
          { name: "Walking", dosage: "20–30 minutes most days at Borg 3", figure: { pose: "walk-push-off" } },
          { name: "Sit-to-stand", dosage: "2 × 10, daily, breathing out on effort", figure: { pose: "ex-sit-to-stand" } },
          { name: "Thoracic mobility", dosage: "8–10 reps, twice a day", figure: { pose: "ex-thoracic-extension" } }
        ],
        progressionCriteria: ["Re-expansion confirmed or medical follow-up satisfactory", "Symptom-free daily activity"]
      },
      {
        name: "Return to full activity",
        timeframe: "Weeks 4–12",
        goals: ["Restore fitness and strength", "Return to work and sport"],
        precautions: ["Stop for chest pain or unexplained breathlessness", "Heavy lifting and contact sport only after medical clearance"],
        exercises: [
          { name: "Cycling or jogging intervals", dosage: "20–30 minutes, 3 days a week, building gradually", figure: { pose: "ex-static-cycle" } },
          { name: "Squats", dosage: "3 × 8–10 light to moderate load, breathing out on effort", figure: { pose: "ex-squat" } },
          { name: "Rows and presses", dosage: "2–3 × 10, light load first", figure: { pose: "ex-row" } }
        ],
        progressionCriteria: ["Symptom-free at sport-specific intensity", "Medical clearance for contact, lifting, flying or diving"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Full re-expansion on imaging", "No pain or unusual breathlessness with exertion", "Medical clearance", "Smoking cessation support offered if relevant"],
    tests: ["Graded exercise with SpO2 and symptom monitoring"]
  },
  prognosis: "Most first primary pneumothoraces re-expand [r8], but about a third recur, most often in the first year [r4]. Secondary pneumothorax carries more risk because lung reserve is small. Ventilated patients with pneumothorax are very unwell and outcomes can be poor [r6].",
  prevention: ["Stop smoking [r4]", "Surgery for people who prioritise prevention or have recurrence [r3]", "Lung-protective ventilation in critical care", "Specialist advice before diving or flying"],
  clinicalPearls: [
    "Before any positive pressure technique, ask: could there be an untreated pneumothorax?",
    "A supine chest film can miss it; ultrasound helps [r2].",
    "A ventilated patient who suddenly desaturates with rising pressures needs emergency review.",
    "A drain that stops swinging may mean a blocked tube or a re-expanded lung: report it, do not guess.",
    "Secondary pneumothorax in COPD can look like an exacerbation."
  ],
  related: ["pleural-effusion-empyema", "atelectasis", "copd", "rib-fracture", "cystic-fibrosis", "lung-cancer-thoracic-surgery"],

  safety: {
    beforeTreatment: [
      "Confirm from notes and imaging whether there is a pneumothorax and whether it is drained",
      "Drain check: connections, water seal, swing, bubbling, suction order",
      "Observations, SpO2 against the prescribed target (usually 92–96%, or 88–92% with a risk of hypercapnia) [r11]",
      "Secondary, traumatic or ventilated cases: less reserve, so confirm limits with the team first",
      "Pain control adequate for breathing and movement; medical orders on activity and suction"
    ],
    stopCriteria: [
      "Sudden or worsening breathlessness or chest pain: stop, sit the person up and call the medical emergency team (clinical convention; follow local policy)",
      "SpO2 below the prescribed target that does not recover with rest (clinical convention; follow local policy)",
      "Rising heart or breathing rate, falling blood pressure, new confusion or cyanosis: emergency call; do not wait for all signs [r1]",
      "New cough, frothy sputum or desaturation after drainage: stop and get urgent medical review (possible re-expansion oedema)",
      "New bubbling, spreading subcutaneous emphysema, or drain dislodged: stop and get nursing or medical help"
    ],
    precautions: [
      "Undrained pneumothorax is a contraindication to positive pressure: no IPPB, CPAP, NIV, positive expiratory pressure devices or manual hyperinflation (clinical convention; follow local policy)",
      "With a drain or air leak, positive pressure only on a documented medical decision",
      "Do not clamp a chest drain, especially a bubbling one; never raise the collection system above the chest; do not strip or milk the tubing (clinical convention; follow local policy)",
        "If you find a bubbling drain clamped, or the person is breathless with a clamped drain, open the clamp and call for help (clinical convention; follow local policy)",
      "Avoid manual techniques over the drain, wounds or fractured ribs"
    ]
  },

  references: [
    { id: "r1", citation: "Roberts DJ, Leigh-Smith S, Faris PD, et al. Clinical presentation of patients with tension pneumothorax: a systematic review. Ann Surg. 2015;261(6):1068-1078.", pmid: "25563887", doi: "10.1097/SLA.0000000000001073", type: "systematic-review", year: 2015 },
    { id: "r2", citation: "Alrajhi K, Woo MY, Vaillancourt C. Test characteristics of ultrasonography for the detection of pneumothorax: a systematic review and meta-analysis. Chest. 2012;141(3):703-708.", pmid: "21868468", doi: "10.1378/chest.11-0131", type: "meta-analysis", year: 2012 },
    { id: "r3", citation: "Walker S, Hallifax R, Ricciardi S, et al. Joint ERS/EACTS/ESTS clinical practice guidelines on adults with spontaneous pneumothorax. Eur Respir J. 2024;63(5).", pmid: "38806203", doi: "10.1183/13993003.00797-2023", type: "clinical-practice-guideline", year: 2024 },
    { id: "r4", citation: "Walker SP, Bibby AC, Halford P, et al. Recurrence rates in primary spontaneous pneumothorax: a systematic review and meta-analysis. Eur Respir J. 2018;52(3).", pmid: "30002105", doi: "10.1183/13993003.00864-2018", type: "meta-analysis", year: 2018 },
    { id: "r5", citation: "Hallifax RJ, McKeown E, Sivakumar P, et al. Ambulatory management of primary spontaneous pneumothorax: an open-label, randomised controlled trial. Lancet. 2020;396(10243):39-49.", pmid: "32622394", doi: "10.1016/S0140-6736(20)31043-6", type: "rct", year: 2020 },
    { id: "r6", citation: "Chong WH, Saha BK, Hu K, et al. The incidence, clinical characteristics, and outcomes of pneumothorax in hospitalized COVID-19 patients: a systematic review. Heart Lung. 2021;50(5):599-608.", pmid: "34087677", doi: "10.1016/j.hrtlng.2021.04.005", type: "systematic-review", year: 2021 },
    { id: "r7", citation: "Leigh-Smith S, Harris T. Tension pneumothorax: time for a re-think? Emerg Med J. 2005;22(1):8-16.", pmid: "15611534", doi: "10.1136/emj.2003.010421", type: "narrative-review", year: 2005 },
    { id: "r8", citation: "Brown SGA, Ball EL, Perrin K, et al. Conservative versus interventional treatment for spontaneous pneumothorax. N Engl J Med. 2020;382(5):405-415.", pmid: "31995686", doi: "10.1056/NEJMoa1910775", type: "rct", year: 2020 },
    { id: "r9", citation: "Coker RK, Armstrong A, Church AC, et al. BTS Clinical Statement on air travel for passengers with respiratory disease. Thorax. 2022;77(4):329-350.", pmid: "35228307", doi: "10.1136/thoraxjnl-2021-218110", type: "consensus-statement", year: 2022 },
    { id: "r10", citation: "Chan KK, Joo DA, McRae AD, et al. Chest ultrasonography versus supine chest radiography for diagnosis of pneumothorax in trauma patients in the emergency department. Cochrane Database Syst Rev. 2020;7(7):CD013031.", pmid: "32702777", doi: "10.1002/14651858.CD013031.pub2", type: "systematic-review", year: 2020 },
    { id: "r11", citation: "Barnett A, Beasley R, Buchan C, et al. Thoracic Society of Australia and New Zealand position statement on acute oxygen use in adults: 'Swimming between the flags'. Respirology. 2022;27(4):262-276.", pmid: "35178831", doi: "10.1111/resp.14218", type: "consensus-statement", year: 2022 },
    { id: "r12", citation: "Chang J, Ratnaraj V, Fu V, et al. Pleural abrasion versus apical pleurectomy for primary spontaneous pneumothorax: a systematic review and meta-analysis. J Cardiothorac Surg. 2023;18(1):105.", pmid: "37024894", doi: "10.1186/s13019-023-02207-3", type: "meta-analysis", year: 2023 }
  ],

  animation: {
    title: "How a lung collapses",
    phases: [
      {
        type: "moi", label: "Sudden onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 1.8, pose: "stand" },
          { t: 2.4, pose: "chest-clutch", ease: "in" },
          { t: 4, pose: "chest-clutch" },
          { t: 5.4, pose: "tripod-stand" }
        ],
        impacts: [{ t: 2.4, at: "chest" }],
        highlights: [{ t: [2.4, 6], at: "chest" }],
        captions: [
          { t: 0, text: "A young adult is standing quietly, with no warning." },
          { t: 2.2, text: "Sudden sharp pain on one side of the chest." },
          { t: 4.2, text: "Breathing becomes shallow and quick." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Into the gap between lung and chest wall." }] },
      {
        type: "closeup", label: "Air in the pleura", duration: 11, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "label", target: "rightPleuralSpace", at: "rightApex", text: "Pleural space" },
          { t: 1.5, do: "impact", at: "rightApex" },
          { t: 2, do: "air", target: "rightPleuralSpace", amount: 0.6, dur: 2 },
          { t: 2.4, do: "collapse", target: "rightUpperLobe", amount: 0.5, dur: 2 },
          { t: 2.4, do: "collapse", target: "rightMiddleLobe", amount: 0.45, dur: 2 },
          { t: 2.4, do: "collapse", target: "rightLowerLobe", amount: 0.4, dur: 2 },
          { t: 4.4, do: "label", target: "rightUpperLobe", text: "Collapsing lung" },
          { t: 6.4, do: "air", target: "rightPleuralSpace", amount: 1, dur: 1.4 },
          { t: 6.8, do: "move", target: "heart", dir: "right", amount: 0.5, dur: 1.4 },
          { t: 6.8, do: "label", target: "heart", text: "Pushed aside" },
          { t: 8.3, do: "unhighlight", target: "diaphragm", at: 0.05 },
          { t: 8.4, do: "label", target: "diaphragm", text: "Flattened" }
        ],
        captions: [
          { t: 0, text: "Negative pressure normally holds the lung against the chest wall." },
          { t: 1.5, text: "A weak spot on the lung surface gives way." },
          { t: 2.8, text: "Air fills the pleural space and the lung recoils inwards." },
          { t: 6.4, text: "If air keeps entering and cannot escape, pressure builds: tension." },
          { t: 8.4, text: "Blood return to the heart falls. This is an emergency." }
        ]
      },
      {
        type: "micro", label: "In the air sacs", duration: 8, tissue: "alveolus",
        stages: [ { t: 0, stage: "healthy" }, { t: 2, stage: "collapse" }, { t: 4.5, stage: "recruitment" }, { t: 6.2, stage: "recovery" } ],
        captions: [
          { t: 0, text: "Open air sacs take part in gas exchange." },
          { t: 2, text: "As the lung falls inwards, many sacs close." },
          { t: 4.5, text: "When the air is removed or absorbed, sacs re-open." },
          { t: 6.2, text: "The leak seals, but it can happen again." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C10" }
};
