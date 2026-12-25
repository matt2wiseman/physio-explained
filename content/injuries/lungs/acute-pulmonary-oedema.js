export default {
  id: "acute-pulmonary-oedema",
  name: "Acute pulmonary oedema",
  shortName: "Acute pulmonary oedema",
  aka: ["acute pulmonary oedema", "APO", "pulmonary edema", "flash pulmonary oedema", "cardiogenic pulmonary oedema", "fluid on the lungs"],
  region: "lungs",
  tissues: ["lung", "heart"],
  onset: "acute",
  mechanismType: ["vascular", "metabolic"],
  populations: ["older adults with heart failure", "people with coronary or valve disease", "people with high blood pressure", "people with kidney failure or fluid overload", "critically ill people (non-cardiogenic)"],
  sports: [],
  urgency: "emergency",
  summary: "Fluid floods the air sacs, usually because the left heart cannot keep up. It is a medical emergency: sit the person up and call for help. Physiotherapy comes after stabilisation.",
  keyFacts: [
    { label: "Emergency", value: "Sudden severe breathlessness, unable to lie flat: call for help immediately" },
    { label: "Imaging", value: "B-lines on lung ultrasound are accurate for cardiogenic oedema in acute breathlessness [r1]" },
    { label: "Treatment", value: "Non-invasive positive pressure probably reduces intubation [r2]" },
    { label: "Physio role", value: "Not an airway clearance problem: position upright, call the team, rehabilitate later" },
    { label: "Recovery", value: "Older people hospitalised with heart failure gain physical function from progressive rehabilitation [r3]" }
  ],
  overview: "Acute pulmonary oedema is the rapid build-up of fluid in the lung tissue and air spaces. The commonest form is **cardiogenic**: raised pressure in the left heart backs up into the lung capillaries. **Non-cardiogenic** oedema comes from leaky capillaries, as in acute respiratory distress syndrome, or from other causes such as sudden airway obstruction.\n\nA physiotherapist may be the first person in the room when it starts, during exercise, after lying flat or during a fluid-loading illness. Recognising it and calling for help matters most. It should not be mistaken for a chest infection that needs percussion or suction.",

  epidemiology: {
    text: "Acute pulmonary oedema is one of the ways acute heart failure presents. In a large UK trial of people with cardiogenic pulmonary oedema, mean age was about 78 years, 57% were women and about one in ten died within 7 days, showing how frail and sick this group often is [r6].",
    riskFactors: {
      intrinsic: ["Previous heart failure (the strongest history clue) [r7]", "Coronary artery, valve or heart muscle disease", "Hypertension and diabetes (modifiable through control)", "Chronic kidney disease", "Atrial fibrillation (on ECG it also raises the likelihood that breathlessness is heart failure [r7])"],
      extrinsic: ["Missed medicines, dialysis or diuretics (modifiable)", "Large salt or fluid loads, including intravenous fluid", "Acute coronary event, arrhythmia or severe infection", "Anti-inflammatory drugs and some other medicines", "Airway obstruction, near-drowning or high altitude (non-cardiogenic)"]
    }
  },

  mechanism: {
    summary: "Fluid leaves capillaries faster than lymphatics can remove it. In heart failure, high left atrial pressure raises capillary pressure; in non-cardiogenic oedema, the capillary barrier itself is damaged [r4].",
    sequence: [
      "A trigger raises left heart pressure or damages the capillary barrier.",
      "Pressure rises in the pulmonary veins and capillaries.",
      "Fluid collects first in the lung interstitium, stiffening the lung.",
      "Lying flat returns more blood to the chest and worsens breathlessness.",
      "Fluid spills into alveoli and washes out surfactant.",
      "Oxygen transfer falls; breathing and heart rate rise, adding to heart strain.",
      "Treatment lowers pressure and supports breathing, and fluid is reabsorbed."
    ],
    variants: [
      { name: "Cardiogenic, with high blood pressure", description: "Sudden onset with fluid shifting into the lungs; often called flash pulmonary oedema." },
      { name: "Cardiogenic, decompensated heart failure", description: "Builds over days with weight gain and ankle swelling." },
      { name: "Fluid overload and kidney failure", description: "Excess circulating volume, for example missed dialysis." },
      { name: "Non-cardiogenic", description: "Capillary leak (see the ARDS page), airway obstruction, high altitude or neurological injury." }
    ]
  },

  anatomy: {
    text: "Blood leaves the right ventricle through the pulmonary arteries, passes capillaries wrapped around the alveoli and returns through the pulmonary veins to the left atrium. A thin barrier of capillary lining and alveolar cells separates blood from air. Lymphatics remove the small amount of fluid that normally leaks.",
    structures: [
      { name: "Left ventricle and left atrium", role: "Receive blood from the lungs and pump it to the body; high filling pressure backs up into the lungs." },
      { name: "Pulmonary capillaries", role: "Gas exchange vessels whose pressure drives fluid out." },
      { name: "Alveolar–capillary barrier", role: "Keeps fluid out of the air sacs." },
      { name: "Lymphatics", role: "Drain interstitial fluid." },
      { name: "Diaphragm", role: "Works harder against stiff, wet lungs." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Water first thickens the interstitium and airway walls, then floods alveoli, which lose surfactant and collapse. Gravity makes this worst at the bases. The lung becomes stiff, airways narrow (sometimes with wheeze) and blood passes unventilated units.\n\nStress hormones raise heart rate and blood pressure, which increases the heart's workload and can worsen the oedema.",
    structures: [
      { name: "Alveoli", effect: "Fill with fluid; gas exchange falls." },
      { name: "Small airways", effect: "Narrowed by wall oedema and froth." },
      { name: "Heart", effect: "Raised filling pressure; may have ischaemia, valve failure or arrhythmia." },
      { name: "Pleura", effect: "Effusions often accompany heart failure." }
    ],
    muscles: [
      { name: "Diaphragm and accessory muscles", effect: "High load with falling oxygen supply; may tire, needing ventilatory support." },
      { name: "Cardiac muscle", effect: "Higher oxygen demand with tachycardia." },
      { name: "Skeletal muscles", effect: "Heart failure is linked with weak, fatigable limb muscles, worsened by bed rest." }
    ],
    cellular: [
      { phase: "Pressure or barrier failure", timing: "Minutes to hours", description: "Fluid and, with barrier injury, protein leave the capillaries [r4]." },
      { phase: "Interstitial then alveolar flooding", timing: "Minutes to hours", description: "Lymphatic clearance is overwhelmed; surfactant is diluted." },
      { phase: "Clearance", timing: "Hours to days", description: "Pressure falls and epithelial cells pump salt and water out of the air spaces." },
      { phase: "Recovery", timing: "Days", description: "Gas exchange normalises; the underlying heart or kidney problem remains." }
    ],
    systems: [
      { system: "Respiratory", effect: "Hypoxaemia, rapid breathing, sometimes carbon dioxide retention and acidosis." },
      { system: "Cardiovascular", effect: "Tachycardia, high or low blood pressure; low pressure suggests cardiogenic shock." },
      { system: "Kidney", effect: "Poor perfusion and diuretics affect kidney function and electrolytes." },
      { system: "Nervous and psychological", effect: "Panic, air hunger, confusion with hypoxia; fear of recurrence." }
    ]
  },

  grading: {
    system: "Killip classification (used for heart failure in acute coronary syndromes; clinical convention)",
    grades: [
      { grade: "I", description: "No clinical heart failure." },
      { grade: "II", description: "Crackles in the lower lungs or a third heart sound." },
      { grade: "III", description: "Acute pulmonary oedema." },
      { grade: "IV", description: "Cardiogenic shock." }
    ]
  },

  timeframes: {
    summary: "Breathing often improves within hours of treatment; recovery of function and safe exercise take weeks to months, depending on the cause (clinical convention).",
    healing: [
      { phase: "Emergency", startDay: 0, endDay: 1, description: "Oxygen, pressure support, medicines, treat the trigger." },
      { phase: "Decongestion", startDay: 0, endDay: 7, description: "Fluid removal, monitoring, start gentle mobility once stable." },
      { phase: "Recovery and rehabilitation", startDay: 5, endDay: 90, description: "Progressive activity and heart failure rehabilitation [r3]." }
    ],
    milestones: [
      { label: "Sitting out of bed", day: 1, note: "When haemodynamically stable and the team agrees" },
      { label: "Walking on the ward", day: 3, note: "Varies widely" },
      { label: "Starts outpatient rehabilitation", day: 30, note: "A common aim (clinical convention)" },
      { label: "Review of function", day: 90, note: "Trial outcome time point [r3]" }
    ],
    returnToSport: "Return to exercise, work and driving follows medical clearance and the underlying cause (follow local licensing rules)."
  },

  clinicalPresentation: {
    symptoms: ["Sudden or rapidly worsening breathlessness", "Breathlessness lying flat (orthopnoea)", "Waking at night gasping (paroxysmal nocturnal dyspnoea) [r7]", "Cough, sometimes pink frothy sputum", "Anxiety, a feeling of drowning", "Chest pain if ischaemia is the trigger"],
    signs: ["Sits upright, unable to speak in full sentences", "Raised respiratory and heart rate, low SpO2", "Basal or widespread crackles, sometimes wheeze", "Third heart sound [r7], raised jugular venous pressure", "Cool, clammy skin; ankle or sacral oedema"]
  },

  assessment: {
    subjective: [
      "In an emergency, keep questions short and call for help first",
      "Later: previous heart failure, orthopnoea, night breathlessness, weight gain",
      "Medicines taken or missed, fluid and salt intake, dialysis",
      "Usual exercise tolerance, falls and home support"
    ],
    observation: ["Position, work of breathing, speech and colour", "SpO2, respiratory rate, heart rate, blood pressure", "Jugular venous pressure and peripheral oedema", "Lines, infusions, urine output and fluid chart"],
    palpation: ["Pitting oedema at ankles and sacrum", "Peripheral temperature and capillary refill", "Pulse rhythm"],
    rangeOfMotion: ["Defer until stable; then general mobility needed for function"],
    strength: ["Sit-to-stand and transfer ability after stabilisation", "Grip and quadriceps strength"],
    neuro: ["Alertness and confusion (hypoxia or hypercapnia)"],
    functional: ["Short Physical Performance Battery", "Gait distance with SpO2, heart rate and Borg score", "Six-minute walk test once stable"],
    specialTests: [
      { name: "Lung ultrasound for B-lines (trained users)", purpose: "Support the diagnosis in acute breathlessness.", procedure: "Scan several anterior and lateral zones on both sides.", positive: "Multiple B-lines in both lungs.", sensitivity: "94.1% (95% CI 81.3–98.3)", specificity: "92.4% (95% CI 84.2–96.4)", refs: ["r1"] },
      { name: "Third heart sound", purpose: "Raise the likelihood of heart failure as the cause.", procedure: "Auscultate with the bell at the apex.", positive: "Gallop rhythm.", lrPositive: "11 (95% CI 4.9–25.0)", refs: ["r7"] },
      { name: "Lung crackles", purpose: "Bedside screen; change tracked over time.", procedure: "Listen from bases upwards.", positive: "Fine inspiratory crackles; their absence only modestly lowers the probability of heart failure.", lrNegative: "0.51 (95% CI 0.37–0.70)", refs: ["r7"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Short Physical Performance Battery", use: "Physical frailty and change with rehabilitation [r3]." },
      { name: "Borg RPE and breathlessness", use: "Dose activity." },
      { name: "Six-minute walk test", use: "Exercise capacity." },
      { name: "NYHA class", use: "Symptom burden in heart failure." }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "Acute breathlessness.", findings: "Venous congestion strongly favours heart failure (LR+ 12) [r7]; enlarged heart, effusions." },
      { modality: "ECG and troponin", indication: "All acute cases.", findings: "Ischaemia or arrhythmia; atrial fibrillation raises the likelihood of heart failure [r7]." },
      { modality: "BNP or NT-proBNP", indication: "Unclear cause.", findings: "A low BNP makes heart failure much less likely (under 100 pg/mL: LR- 0.11) [r7]." },
      { modality: "Echocardiogram and blood gases", indication: "Cause and severity.", findings: "Pump or valve function; hypoxaemia, acidosis." }
    ]
  },

  differentials: [
    { name: "Acute respiratory distress syndrome", id: "acute-respiratory-distress-syndrome", distinguishing: "Capillary leak after sepsis, aspiration or trauma, without raised heart pressures as the main cause." },
    { name: "Pneumonia", id: "pneumonia", distinguishing: "Fever, purulent sputum and focal signs; can coexist." },
    { name: "COPD exacerbation", id: "copd", distinguishing: "Known COPD, wheeze and hyperinflation; no B-line pattern." },
    { name: "Asthma", id: "asthma", distinguishing: "Variable wheeze in a younger person; new wheeze in an older person may be cardiac." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness with relatively clear lungs." },
    { name: "Atelectasis", id: "atelectasis", distinguishing: "Localised signs after surgery or immobility." }
  ],

  redFlags: [
    "Sudden severe breathlessness, orthopnoea or frothy sputum: stop, sit upright, call an ambulance or the medical emergency team and stay with the person.",
    "While waiting: give high-flow oxygen (15 L/min non-rebreather mask) if life-threatening hypoxaemia is suspected, then titrate to target [r8]. If they become unresponsive and are not breathing normally, lay them flat and start CPR (clinical convention; follow local protocol).",
    "Chest pain, new irregular pulse, fainting or low blood pressure: possible heart attack, arrhythmia or shock; emergency call.",
    "Drowsiness, exhaustion, cyanosis or falling breathing effort despite distress: impending respiratory failure.",
    "Rapid weight gain, new orthopnoea or swelling in someone with heart failure: same-day medical review."
  ],

  management: {
    principles: "This is a medical emergency managed by the medical and nursing team: upright position, oxygen for hypoxaemia, non-invasive pressure support, medicines to reduce fluid and heart load, and treatment of the cause. For current medical recommendations see the European Society of Cardiology heart failure guideline [r5] and local protocol. Physiotherapy returns to mobility and rehabilitation once the person is stable.",
    medical: [
      { name: "Titrated oxygen", description: "Given for hypoxaemia to a prescribed target, not routinely [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r8"] },
      { name: "CPAP or bilevel non-invasive ventilation", description: "A Cochrane review found it probably reduces intubation and may reduce hospital mortality (low-quality evidence) [r2]. The large 3CPO trial found faster relief but no difference in 7-day mortality against oxygen [r6]. Contraindications include undrained pneumothorax; caution with low blood pressure, cardiogenic shock, vomiting, reduced consciousness or facial injury (clinical convention).", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r6"] },
      { name: "Diuretics, vasodilators and cause-specific treatment", description: "Chosen by the medical team. Physiotherapy implication: postural dizziness, urgency to void, electrolyte changes.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Intubation, inotropes or mechanical support", description: "For failure of non-invasive support or shock (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    physio: [
      { name: "Upright positioning and calling for help", description: "Sit up with legs down if blood pressure allows; stay with the person (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Assisting with CPAP or NIV", description: "In services where physiotherapists set up positive pressure, on a medical order with monitoring [r2].", evidence: "moderate", recommendation: "consider", refs: ["r2"] },
      { name: "Airway clearance, percussion, vibration, postural drainage, manual hyperinflation, cough assist or suction to remove oedema fluid", description: "Not helpful and potentially harmful: the fluid comes from the circulation, and manoeuvres and lying flat can worsen distress. Suction only to protect the airway. Incentive spirometry, PEP or exercise are not a substitute for medical treatment or CPAP (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Early progressive rehabilitation after stabilisation", description: "In older people hospitalised with heart failure, a strength, balance, mobility and endurance programme continued for 36 outpatient sessions improved physical function but did not significantly reduce rehospitalisation [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Exercise training in stable heart failure", description: "In outpatients with reduced ejection fraction, reductions in death or hospitalisation were not significant in the primary analysis and modest after adjustment; other adverse events were similar between groups [r9].", evidence: "moderate", recommendation: "recommended", refs: ["r9"] },
      { name: "Education in self-monitoring", description: "Daily weights, symptom action plan and pacing (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "Sudden breathlessness is an emergency: sit up and call an ambulance.",
      "Weigh yourself each morning if advised and report rapid gain.",
      "Take heart medicines as prescribed and ask before using anti-inflammatory drugs.",
      "Once stable and cleared, supervised exercise is generally safe; the main trial was in heart failure with reduced ejection fraction [r9]."
    ]
  },

  rehab: {
    overview: "Start only after medical stabilisation and agreement. Progress by symptoms and observations. Doses are clinical conventions; beta-blockers blunt heart rate, so use perceived exertion.",
    stages: [
      {
        name: "Ward: stabilised",
        timeframe: "Days 1–3",
        goals: ["Sit out and transfer safely", "Prevent deconditioning"],
        precautions: ["No lying flat if it provokes breathlessness", "Check blood pressure sitting and standing after diuretics"],
        exercises: [
          { name: "Relaxed breathing sitting upright", dosage: "5 slow breaths as needed", figure: { pose: "ex-pursed-lip" } },
          { name: "Ankle pumps and leg exercises", dosage: "10–20 reps, 3 times a day", figure: { pose: "ex-bed-ankle-pump" } },
          { name: "Sit out and short walk", dosage: "2–3 times a day at Borg RPE 9–11 (6–20 scale)", figure: { pose: "frame-walk-r" } }
        ],
        progressionCriteria: ["Stable observations on usual or reducing oxygen", "No new symptoms with transfers"]
      },
      {
        name: "Early rehabilitation",
        timeframe: "Days 3 to week 4",
        goals: ["Restore mobility, balance and strength"],
        precautions: ["Stop for symptoms; monitor weight trend"],
        exercises: [
          { name: "Walking intervals", dosage: "3–10 minutes, 1–3 times a day at RPE 11–13", figure: { pose: "walk-heel-strike" } },
          { name: "Sit-to-stand", dosage: "2 × 5–10, daily, breathing out on rising", figure: { pose: "ex-sit-to-stand" } },
          { name: "Supported balance", dosage: "3 × 20–30 seconds, daily", figure: { pose: "ex-tandem-stand" } },
          { name: "Step-ups", dosage: "1–2 × 8, 3 times a week", figure: { pose: "ex-step-up" } }
        ],
        progressionCriteria: ["Walks 10 minutes comfortably", "Safe transfers and home mobility"]
      },
      {
        name: "Outpatient and long term",
        timeframe: "Week 4 onwards",
        goals: ["Build endurance and self-management"],
        precautions: ["Medical clearance; hold exercise if weight rises rapidly or symptoms worsen"],
        exercises: [
          { name: "Aerobic training", dosage: "20–40 minutes, 3–5 days a week at RPE 11–14", figure: { pose: "ex-static-cycle" } },
          { name: "Resistance training", dosage: "2–3 × 10–15 light to moderate, 2 days a week, no breath holding", figure: { pose: "ex-row" } },
          { name: "Lower limb strength", dosage: "2 × 10–15, 2 days a week", figure: { pose: "ex-squat" } }
        ],
        progressionCriteria: ["Meets personal activity goals", "Recognises warning signs and has an action plan"]
      }
    ]
  },

  returnToSport: { criteria: ["Medical clearance for the underlying heart or kidney condition", "Stable weight and symptoms", "Normal heart rate and breathing recovery for the person"], tests: ["Six-minute walk test", "Short Physical Performance Battery"] },
  prognosis: "Outlook depends on the cause, age and other illness. In the 3CPO trial roughly one in ten people died within 7 days [r6]. Older people with acute decompensated heart failure are often frail, and many return to hospital [r3].",
  prevention: ["Heart failure medicines and follow-up", "Blood pressure control", "Daily weight monitoring and action plan", "Careful intravenous fluid in people with heart or kidney disease"],
  clinicalPearls: [
    "Breathless when lying flat is a warning, so do not tip the head down.",
    "New wheeze in an older person with heart disease may be oedema.",
    "Crackles that do not clear with coughing and come with orthopnoea are not a secretion problem.",
    "Check the order and blood pressure before any positive pressure."
  ],
  related: ["heart-failure", "acute-respiratory-distress-syndrome", "acute-coronary-syndrome", "pleural-effusion-empyema", "atelectasis", "copd"],

  safety: {
    beforeTreatment: [
      "Confirm the person is medically stable and the treating team agrees to mobilise",
      "Observations, rhythm, blood pressure (including standing), SpO2 against prescribed target (usually 92–96%, or 88–92% with a risk of hypercapnia) [r8]",
      "ECG and troponin results, fluid balance, weight, potassium and kidney function",
      "Infusions, lines, urinary catheter, oxygen or NIV settings and limits of care"
    ],
    stopCriteria: [
      "Breathlessness rising, new orthopnoea or new crackles: stop, sit upright and call for help (clinical convention; follow local policy)",
      "SpO2 below the prescribed target that does not recover with rest (clinical convention; follow local policy)",
      "Chest pain, new arrhythmia, faintness or a marked fall or rise in blood pressure: emergency call (clinical convention; follow local policy)",
      "New confusion, grey or clammy skin, or exhaustion: medical emergency"
    ],
    precautions: [
      "Do not lay flat or tip head down (except to start CPR in cardiac arrest)",
      "Do not take off or adjust CPAP or NIV for mobility or exercise without agreement from the treating team (clinical convention)",
      "Positive pressure only on a medical order; contraindicated with undrained pneumothorax, caution with hypotension, vomiting or reduced consciousness (clinical convention)",
      "Do not exercise during acute decompensation, unstable angina or uncontrolled arrhythmia (clinical convention)",
      "Allow for beta-blockers blunting heart rate and diuretic-related dizziness"
    ]
  },

  references: [
    { id: "r1", citation: "Al Deeb M, Barbic S, Featherstone R, et al. Point-of-care ultrasonography for the diagnosis of acute cardiogenic pulmonary edema in patients presenting with acute dyspnea: a systematic review and meta-analysis. Acad Emerg Med. 2014;21(8):843-52.", pmid: "25176151", doi: "10.1111/acem.12435", type: "meta-analysis", year: 2014 },
    { id: "r2", citation: "Berbenetz N, Wang Y, Brown J, et al. Non-invasive positive pressure ventilation (CPAP or bilevel NPPV) for cardiogenic pulmonary oedema. Cochrane Database Syst Rev. 2019;4(4):CD005351.", pmid: "30950507", doi: "10.1002/14651858.CD005351.pub4", type: "systematic-review", year: 2019 },
    { id: "r3", citation: "Kitzman DW, Whellan DJ, Duncan P, et al. Physical rehabilitation for older patients hospitalized for heart failure. N Engl J Med. 2021;385(3):203-216.", pmid: "33999544", doi: "10.1056/NEJMoa2026141", type: "rct", year: 2021 },
    { id: "r4", citation: "Ware LB, Matthay MA. Clinical practice. Acute pulmonary edema. N Engl J Med. 2005;353(26):2788-96.", pmid: "16382065", doi: "10.1056/NEJMcp052699", type: "narrative-review", year: 2005 },
    { id: "r5", citation: "McDonagh TA, Metra M, Adamo M, et al. 2021 ESC Guidelines for the diagnosis and treatment of acute and chronic heart failure. Eur Heart J. 2021;42(36):3599-3726.", pmid: "34447992", doi: "10.1093/eurheartj/ehab368", type: "clinical-practice-guideline", year: 2021 },
    { id: "r6", citation: "Gray A, Goodacre S, Newby DE, et al. Noninvasive ventilation in acute cardiogenic pulmonary edema. N Engl J Med. 2008;359(2):142-51.", pmid: "18614781", doi: "10.1056/NEJMoa0707992", type: "rct", year: 2008 },
    { id: "r7", citation: "Wang CS, FitzGerald JM, Schulzer M, et al. Does this dyspneic patient in the emergency department have congestive heart failure? JAMA. 2005;294(15):1944-56.", pmid: "16234501", doi: "10.1001/jama.294.15.1944", type: "systematic-review", year: 2005 },
    { id: "r8", citation: "Barnett A, Beasley R, Buchan C, et al. Thoracic Society of Australia and New Zealand position statement on acute oxygen use in adults: 'Swimming between the flags'. Respirology. 2022;27(4):262-276.", pmid: "35178831", doi: "10.1111/resp.14218", type: "consensus-statement", year: 2022 },
    { id: "r9", citation: "O'Connor CM, Whellan DJ, Lee KL, et al. Efficacy and safety of exercise training in patients with chronic heart failure: HF-ACTION randomized controlled trial. JAMA. 2009;301(14):1439-50.", pmid: "19351941", doi: "10.1001/jama.2009.454", type: "rct", year: 2009 }
  ],

  animation: {
    title: "How fluid floods the lungs",
    phases: [
      {
        type: "moi", label: "Night-time onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "bed-supine" },
          { t: 1.6, pose: "bed-supine" },
          { t: 2.8, pose: "bed-semi" },
          { t: 4.2, pose: "bed-edge" },
          { t: 5.6, pose: "bed-edge" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [1.2, 6], at: "chest" }],
        captions: [
          { t: 0, text: "An older person with heart disease lies down to sleep." },
          { t: 2, text: "They wake gasping and cannot breathe lying flat." },
          { t: 4.2, text: "They sit up on the edge of the bed: call an ambulance." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Into the heart and lungs." }] },
      {
        type: "closeup", label: "Backing up", duration: 11, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "breathe", target: "leftUpperLobe" },
          { t: 0.4, do: "label", target: "heart", text: "Left heart struggles" },
          { t: 2, do: "highlight", target: "pulmonaryVeins" },
          { t: 2.4, do: "dilate", target: "pulmonaryVeins", amount: 0.7, dur: 1.6 },
          { t: 3, do: "label", target: "pulmonaryVeins", at: "leftHilum", text: "Pressure backs up" },
          { t: 4.6, do: "oedema", target: "rightLowerLobe", amount: 0.8, dur: 2 },
          { t: 4.6, do: "oedema", target: "leftLowerLobe", amount: 0.8, dur: 2 },
          { t: 6.2, do: "label", target: "rightLowerLobe", at: "rightCostophrenicAngle", text: "Fluid-filled bases" },
          { t: 7.6, do: "oedema", target: "rightMiddleLobe", amount: 0.5, dur: 1.6 },
          { t: 7.6, do: "oedema", target: "leftUpperLobe", amount: 0.5, dur: 1.6 },
          { t: 7.6, do: "oedema", target: "rightUpperLobe", amount: 0.5, dur: 1.6 },
          { t: 8.9, do: "unhighlight", target: "diaphragm", at: 0.05 },
          { t: 9, do: "label", target: "diaphragm", text: "Works harder" }
        ],
        captions: [
          { t: 0, text: "Blood returns from the lungs to the left side of the heart." },
          { t: 2.2, text: "If the left heart cannot keep up, pressure rises in the lung vessels." },
          { t: 4.6, text: "Fluid leaks into the lung, first and most at the bases." },
          { t: 7.6, text: "As flooding spreads, oxygen transfer falls." }
        ]
      },
      {
        type: "micro", label: "In the air sacs", duration: 8, tissue: "alveolus",
        stages: [ { t: 0, stage: "healthy" }, { t: 1.8, stage: "oedema" }, { t: 4.6, stage: "recruitment" }, { t: 6.2, stage: "recovery" } ],
        captions: [
          { t: 0, text: "A thin barrier keeps blood fluid out of the air sacs." },
          { t: 1.8, text: "High pressure pushes water through into the air space." },
          { t: 4.6, text: "Positive pressure and medical treatment help sacs re-open." },
          { t: 6.2, text: "Fluid is cleared; the heart problem still needs care." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C10" }
};
