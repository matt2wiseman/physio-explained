export default {
  id: "mechanical-ventilation-weaning",
  name: "Mechanical ventilation and weaning",
  shortName: "Ventilation & weaning",
  aka: ["invasive mechanical ventilation", "ventilator weaning", "liberation from mechanical ventilation", "extubation", "spontaneous breathing trial", "intubation and ventilation"],
  region: "critical-care",
  tissues: ["lung", "muscle"],
  onset: "acute",
  mechanismType: ["infective", "surgical", "immobility"],
  populations: ["adults with acute respiratory failure", "people with sepsis or major trauma", "people after major surgery", "people with chronic lung or neuromuscular disease"],
  sports: [],
  urgency: "emergency",
  summary: "A ventilator takes over some or all of breathing while the underlying illness is treated. Liberation means testing readiness daily, protecting the diaphragm, clearing secretions safely and rehabilitating early.",
  keyFacts: [
    { label: "Typical recovery", value: "In one multinational study, 57% of ventilated patients had a weaning process under 24 hours and 9% took a week or more" },
    { label: "Key test", value: "Spontaneous breathing trial (SBT)" },
    { label: "Imaging", value: "Chest X-ray for tube position and lung problems; lung and diaphragm ultrasound" },
    { label: "Diaphragm", value: "Thickness fell by more than 10% in 41% of ventilated adults, by about day 4" },
    { label: "Extubation", value: "Success depends on breathing, cough, secretions, airway swelling and alertness" }
  ],
  overview: "Invasive mechanical ventilation delivers gas under positive pressure through an endotracheal or tracheostomy tube. It buys time while pneumonia, sepsis, trauma, surgery or another cause is treated. It also has costs: the diaphragm can waste, secretions can pool, sedation and bed rest weaken the body, and pneumonia is a risk.\n\nWeaning, or liberation, is the whole process of removing support and then the tube. A spontaneous breathing trial is the main test of readiness [r1]. In a multinational study of 2729 patients, 57% of all patients weaned within 24 hours of the first separation attempt, 10% took more than 1 day but less than a week, 9% took a week or more, and 24% never started weaning; mortality rose from group to group [r2].\n\nPhysiotherapists help by optimising position and secretion clearance, contributing to readiness and cough assessment, training inspiratory muscles in selected patients and mobilising early within safety limits [r3,r4].",

  epidemiology: {
    text: "In the WIND study of 36 intensive care units, mortality was 6% in patients weaned within 24 hours, 17% in those taking up to a week and 29% in those taking a week or more; every extra day without success after the first separation attempt added risk [r2].",
    riskFactors: {
      intrinsic: ["Chronic lung disease, heart failure or neuromuscular disease", "Older age and frailty", "ICU-acquired weakness", "Obesity"],
      extrinsic: ["Deep or prolonged sedation (modifiable) [r5]", "Over-assistance or under-assistance from the ventilator, linked to changes in diaphragm thickness (modifiable) [r6]", "Retained secretions and ventilator-associated pneumonia", "Delirium and immobility (partly modifiable)"]
    }
  },

  mechanism: {
    summary: "Ventilation is started when the lungs cannot oxygenate or remove carbon dioxide, when the airway is unprotected or during major surgery. Weaning fails when the work of breathing exceeds what the respiratory muscles, heart and brain can sustain.",
    sequence: [
      "Respiratory failure, reduced consciousness or surgery leads to intubation.",
      "The ventilator supplies pressure and oxygen; sedation and sometimes paralysis are used.",
      "Lungs, sputum, muscles and brain change while support continues.",
      "When the cause is improving, sedation is reduced and readiness is screened daily [r5].",
      "A spontaneous breathing trial tests the patient on minimal support [r1].",
      "If it is passed and airway and cough are adequate, the tube is removed and the patient is watched closely."
    ],
    variants: [
      { name: "Short (simple) weaning", description: "Success within a day of the first attempt [r2]." },
      { name: "Difficult weaning", description: "More than 1 day and less than 1 week [r2]." },
      { name: "Prolonged weaning", description: "A week or more; may lead to tracheostomy and a specialised weaning plan [r2]." },
      { name: "Extubation failure", description: "Reintubation or rescue support after the tube is removed, for example from airway swelling, secretions or muscle fatigue." }
    ]
  },

  anatomy: {
    text: "Breathing is driven by the brainstem and carried out mainly by the diaphragm, helped by intercostal and accessory muscles. The abdominal muscles generate the cough. The endotracheal tube passes through the vocal folds, so the patient cannot speak and cannot cough normally until it is removed.",
    structures: [
      { name: "Diaphragm", role: "Main inspiratory muscle" },
      { name: "Abdominal muscles", role: "Forceful expiration and cough" },
      { name: "Airways and alveoli", role: "Conduct gas and exchange oxygen and carbon dioxide" },
      { name: "Larynx and vocal folds", role: "Protect the airway and produce voice" },
      { name: "Heart", role: "Must cope with the change from positive to spontaneous (negative) pressure breathing" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Unloading the diaphragm with too much support is associated with thinning, and very high effort with thickening; both were linked to longer ventilation. In one study, patients with diaphragm thickening fraction similar to resting breathing in the first days had the shortest ventilation [r6].\n\nPositive pressure can injure stiff or uneven lungs, the artificial airway bypasses normal filtering and cough, and sedation and immobility add limb weakness. Weaning failure reflects an imbalance between load (stiff lungs, secretions, fluid, high demand) and capacity (muscle strength, drive and heart function).",
    structures: [
      { name: "Diaphragm", effect: "Atrophy or injury, delaying liberation [r6]" },
      { name: "Lungs", effect: "Collapse, infection, fluid and ventilator-associated injury" },
      { name: "Larynx and pharynx", effect: "Swelling, stridor, voice change and dysphagia after extubation" }
    ],
    muscles: [
      { name: "Respiratory muscles", effect: "Weakness and reduced endurance, which may persist after successful weaning [r7]" },
      { name: "Limb muscles", effect: "Wasting and ICU-acquired weakness" }
    ],
    cellular: [
      { phase: "Early ventilation", timing: "First days", description: "Diaphragm thickness changes may already appear [r6]." },
      { phase: "Established critical illness", timing: "Days to weeks", description: "Muscle wasting, airway inflammation and secretion retention." },
      { phase: "Recovery", timing: "Weeks to months", description: "Respiratory muscles can remain weak after weaning and respond to training [r7]." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Positive pressure changes venous return and heart loading; removing it can provoke heart failure in susceptible people." },
      { system: "Neurological", effect: "Sedation, delirium and weakness reduce drive and cooperation." },
      { system: "Immune", effect: "The tube bypasses airway defences and raises infection risk." },
      { system: "Psychological", effect: "Fear, inability to speak, distressing memories." }
    ]
  },

  grading: {
    system: "WIND weaning classification (time from first separation attempt)",
    grades: [
      { grade: "Group 1", description: "Weaning process under 24 hours [r2].", prognosis: "Mortality 6% in the WIND cohort [r2]." },
      { grade: "Group 2", description: "Difficult: more than 1 day and less than 1 week [r2].", prognosis: "17% [r2]." },
      { grade: "Group 3", description: "Prolonged: 1 week or more [r2].", prognosis: "29% [r2]." }
    ]
  },

  timeframes: {
    summary: "Phases of illness and liberation; days vary greatly and are illustrative only.",
    healing: [
      { phase: "Full support and stabilisation", startDay: 0, endDay: 3, description: "Treat the cause, lung-protective settings, positioning, secretion care." },
      { phase: "Weaning", startDay: 1, endDay: 14, description: "Daily screening, awakening and breathing trials [r5]." },
      { phase: "Post-extubation", startDay: 2, endDay: 21, description: "Cough, oxygen, swallow, voice and mobility." },
      { phase: "Recovery", startDay: 14, endDay: 180, description: "Respiratory and limb muscle reconditioning." }
    ],
    milestones: [
      { label: "First readiness screen", day: 1, note: "Once the cause is improving" },
      { label: "Edge-of-bed sitting", day: 3, note: "When safety criteria allow; intubation alone is not a barrier" },
      { label: "Post-extubation swallow and cough check", day: 4, note: "Timing follows extubation (clinical convention)" }
    ],
    returnToSport: "Return to activity follows recovery from the underlying illness. Voice, swallow, breathlessness and strength should be reviewed before discharge and at follow-up; follow local driving rules."
  },

  clinicalPresentation: {
    symptoms: ["Breathlessness or air hunger as support is reduced", "Anxiety and inability to speak with the tube in place", "Sore throat, hoarse voice or coughing on drinking after extubation", "Fatigue and weakness"],
    signs: ["Rapid shallow breathing, accessory muscle use or paradoxical abdominal movement in a failing trial", "Falling SpO2, rising heart rate or blood pressure, sweating or agitation", "Secretions on auscultation or a sawtooth ventilator waveform [r8]", "Stridor after extubation"]
  },

  assessment: {
    subjective: [
      "Reason for ventilation, pre-illness lung, heart and exercise status",
      "Days ventilated, previous failed trials or extubations",
      "Secretion volume, colour and suction frequency (from nursing)",
      "If able to communicate: pain, breathlessness, fear and sleep"
    ],
    observation: ["Mode, FiO2, PEEP, set and patient respiratory rate, tidal volume, airway pressures", "Patient–ventilator synchrony and breathing pattern", "Tube type, size, depth and cuff; lines and drains", "Sedation score and delirium screen"],
    palpation: ["Chest expansion symmetry", "Palpable secretion fremitus", "Abdominal distension limiting diaphragm movement"],
    rangeOfMotion: ["Thoracic and shoulder range, neck position with the artificial airway"],
    strength: ["MRC sum score once cooperative", "Maximal inspiratory pressure where available", "Cough strength: volitional cough, or peak cough flow after extubation"],
    neuro: ["Arousal, ability to follow commands, swallow and gag reflexes as part of airway readiness"],
    functional: ["Highest level of mobility", "Sitting balance and sit to stand"],
    specialTests: [
      { name: "Spontaneous breathing trial", purpose: "Test readiness for extubation", procedure: "Run on minimal pressure support or a T-piece for about 30 minutes, ordered and monitored by the ICU team [r1].", positive: "Passed if tolerated without distress, desaturation or haemodynamic change. Commonly used failure signs are respiratory rate above 35/min, SpO2 below 90%, heart rate above 140/min or changed by more than 20%, systolic pressure above 180 or below 90 mm Hg, agitation, sweating, drowsiness or increased work of breathing (clinical convention; follow the unit protocol).", refs: ["r1", "r9"] },
      { name: "Rapid shallow breathing index (f/VT)", purpose: "Help predict weaning outcome; not a decision rule on its own", procedure: "Respiratory rate divided by tidal volume in litres during unsupported breathing.", positive: "Below about 105 breaths/min/L favours successful weaning and higher values favour failure (commonly quoted threshold). The accuracy figures are for predicting success.", sensitivity: "97%", specificity: "64%", refs: ["r10"] },
      { name: "Cuff leak test", purpose: "Screen for post-extubation stridor in high-risk patients", procedure: "Done by the medical or respiratory team: the cuff is deflated and the leak around the tube is assessed.", positive: "Little or no leak; guidelines advise steroids before extubation [r4].", refs: ["r4"] }
    ],
    clinicalRules: [
      { name: "Daily awakening plus breathing trial", description: "Sedation is interrupted, then a breathing trial follows if safe; the paired protocol gave more days breathing unaided than sedation per usual care plus a breathing trial [r5]." }
    ],
    outcomeMeasures: [
      { name: "Ventilator-free days", use: "Overall liberation outcome" },
      { name: "Maximal inspiratory pressure", use: "Track inspiratory strength during training [r11]" },
      { name: "Highest mobility level / ICU Mobility Scale", use: "Daily functional trend" }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "Tube position, new collapse, consolidation, effusion or pneumothorax", findings: "Guides positioning and physiotherapy; check the report before treating." },
      { modality: "Lung and diaphragm ultrasound", indication: "Aeration and diaphragm function where skills exist", findings: "Thickness and thickening fraction changes [r6]." },
      { modality: "Arterial blood gas", indication: "Before and during weaning and after extubation", findings: "Oxygenation, CO2 retention and acid–base status." }
    ]
  },

  differentials: [
    { name: "Pneumonia or new infection", id: "pneumonia", distinguishing: "Fever, purulent secretions, new shadowing; medical review." },
    { name: "Atelectasis or mucus plugging", id: "atelectasis", distinguishing: "Sudden desaturation with reduced breath sounds; often responds to positioning and clearance." },
    { name: "Pneumothorax", id: "pneumothorax", distinguishing: "Sudden deterioration, absent breath sounds, rising airway pressure; emergency." },
    { name: "Heart failure or fluid overload", id: "heart-failure", distinguishing: "Failure mainly when support is removed, frothy secretions, raised filling signs." },
    { name: "ICU-acquired weakness", id: "icu-acquired-weakness", distinguishing: "Symmetrical limb weakness with repeated failed trials." },
    { name: "Delirium or sedation effect", id: "delirium", distinguishing: "Fluctuating attention, poor cooperation, irregular drive." }
  ],
  redFlags: [
    "Tube dislodged, blocked or cuff leak with falling SpO2 or no capnography trace: call for emergency airway help immediately; never push a tube back.",
    "Sudden desaturation, high airway pressures, absent breath sounds or hypotension: possible pneumothorax or obstruction; emergency call.",
    "Stridor, increasing work of breathing or exhaustion after extubation: call the medical emergency or rapid response team.",
    "Haemoptysis, new arrhythmia or chest pain during treatment: stop and escalate."
  ],

  management: {
    principles: "Treat the cause, use the lowest support that protects the lungs without resting the diaphragm completely, keep sedation light, screen daily and pair awakening with breathing trials [r5]. Physiotherapy targets the specific problem (secretions, collapse, weakness, deconditioning); routine treatment of every ventilated patient is not needed.",
    medical: [
      { name: "Ventilator liberation protocol", description: "Recommended (conditionally) for adults ventilated more than 24 hours.", evidence: "moderate", recommendation: "recommended", refs: ["r4"] },
      { name: "Paired daily awakening and breathing trials", description: "Improved days breathing unaided, ICU and hospital stay and 1-year survival; self-extubation was more frequent.", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Shorter, less demanding breathing trial", description: "30 minutes on 8 cm H2O pressure support gave more successful extubations than 2 hours on a T-piece (82.3% versus 74.0%).", evidence: "moderate", recommendation: "consider", refs: ["r9"] },
      { name: "High-flow nasal oxygen after extubation", description: "Reduced reintubation in selected low-risk adults (4.9% versus 12.2%). Higher-risk patients need their own plan, often with non-invasive ventilation.", evidence: "moderate", recommendation: "consider", refs: ["r12"] },
      { name: "Cuff leak test and steroids if at risk of stridor", description: "Test high-risk patients and give systemic steroids at least 4 hours before extubation if it fails.", evidence: "limited", recommendation: "consider", refs: ["r4"] }
    ],
    physio: [
      { name: "Protocolised early mobilisation", description: "Guideline suggests protocolised rehabilitation aimed at early mobility; screen safety first.", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r4", "r13"] },
      { name: "Higher-dose early mobilisation as a routine target", description: "In the TEAM trial of ventilated adults, more daily mobilisation did not improve days alive and out of hospital and caused more adverse events that may have been due to it. Mobilise to tolerance; this does not support bed rest.", evidence: "moderate", recommendation: "not-recommended", refs: ["r17"] },
      { name: "Inspiratory muscle training", description: "Threshold loading for weak or difficult-to-wean cooperative and stable patients. Improved inspiratory pressure and weaning success in reviews; heterogeneity is high.", evidence: "limited", recommendation: "consider", refs: ["r11", "r14"] },
      { name: "Inspiratory muscle training after weaning", description: "After at least 7 days of ventilation, training improved strength and quality of life; a possible excess of in-hospital deaths could not be ruled out, so select and monitor patients.", evidence: "limited", recommendation: "consider", refs: ["r7"] },
      { name: "Manual or ventilator hyperinflation for secretions", description: "Manual hyperinflation may briefly improve compliance, oxygenation and clearance, with no clear effect on outcomes; it can lower cardiac output and change heart rate. Use for a specific problem, with a trained operator, after checking contraindications.", evidence: "limited", recommendation: "consider", refs: ["r15"] },
      { name: "Artificial airway suction", description: "When indicated (breath sounds, visible secretions, sawtooth waveform): preoxygenate, avoid routine saline, catheter under 50% of tube lumen in adults, suction pressure no more negative than −200 mm Hg and each pass no longer than 15 s.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r8"] },
      { name: "Routine chest physiotherapy to prevent ventilator-associated pneumonia", description: "A meta-analysis found no reduction in pneumonia, though hospital mortality was lower; trials were few and mixed. Do not apply it to everyone as pneumonia prevention.", evidence: "conflicting", recommendation: "not-recommended", refs: ["r16"] },
      { name: "Positioning (head-up, side lying, sitting)", description: "Aids lung expansion, secretion drainage and reduces aspiration risk. Prone positioning for severe ARDS is a team procedure.", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    education: [
      "You cannot speak with the breathing tube; we will agree a way to communicate.",
      "Breathing trials can feel hard; you will be watched and support can return at once.",
      "After the tube comes out, tell us about breathlessness, noisy breathing, coughing on drinks or voice change.",
      "Regaining strength takes time and practice."
    ]
  },

  rehab: {
    overview: "Move from protection to independent breathing and function. Screen before every session, coordinate with sedation breaks and trials, and avoid tiring the patient just before a breathing trial (clinical convention).",
    stages: [
      {
        name: "Ventilated and sedated", timeframe: "Early ICU phase",
        goals: ["Maintain lung aeration and airway clearance", "Protect joints"],
        precautions: ["Keep head-up position unless contraindicated (clinical convention)", "No disconnection without a trained team (clinical convention)"],
        exercises: [
          { name: "Positioning in side lying and semi-recumbency", dosage: "Turns about 2-hourly with nursing (clinical convention)", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Passive range of motion", dosage: "5–10 reps per joint daily (clinical convention)" },
          { name: "Secretion clearance when indicated", dosage: "Positioning, hyperinflation and suction as needed, not on a timetable (clinical convention)" }
        ],
        progressionCriteria: ["Able to open eyes and follow commands", "Safety screen passed [r3]"]
      },
      {
        name: "Waking and weaning", timeframe: "While on spontaneous modes",
        goals: ["Active movement and upright posture", "Improve inspiratory strength"],
        precautions: ["Stop if the trial or session causes distress, desaturation or instability (clinical convention; follow local policy)", "A second person manages the airway during mobility (clinical convention)"],
        exercises: [
          { name: "Edge-of-bed sitting and reaching", dosage: "5–15 min (clinical convention)", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit to stand and marching", dosage: "1–3 sets of 3–5 stands, then 20–60 s marching (clinical convention)", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Inspiratory threshold training", dosage: "For example 5 sets of 6 breaths once daily at a load the patient can complete (clinical convention)", cues: "Full breath out, sharp breath in", figure: { pose: "ex-imt", view: "lateral" } },
          { name: "In-bed or edge-of-bed arm exercise", dosage: "2 sets of 8–10 (clinical convention)", figure: { pose: "ex-scaption", view: "anterior" } }
        ],
        progressionCriteria: ["Passes breathing trial and team decides to extubate", "Cough adequate and secretions manageable"]
      },
      {
        name: "After extubation", timeframe: "First 24–72 hours and ward transfer",
        goals: ["Keep lungs clear and expanded", "Restore mobility"],
        precautions: ["Nil by mouth until swallow is checked where risk exists (clinical convention)", "Watch for stridor and fatigue"],
        exercises: [
          { name: "Deep breathing with 3-second hold", dosage: "5 breaths hourly while awake (clinical convention)", figure: { pose: "ex-deep-breathing", view: "lateral" } },
          { name: "Huff and supported cough", dosage: "2–3 huffs then cough, repeat as needed (clinical convention)", figure: { pose: "ex-huff", view: "lateral" } },
          { name: "Sit out of bed", dosage: "Increase time each day (clinical convention)", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Walking with aid", dosage: "Short bouts several times daily (clinical convention)", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Stable oxygen requirement and effective cough", "Safe transfers with planned assistance"]
      },
      {
        name: "Ward and home reconditioning", timeframe: "Weeks to months",
        goals: ["Endurance, strength and independence"],
        precautions: ["Follow heart or lung disease limits"],
        exercises: [
          { name: "Walking programme", dosage: "Build to 20–30 min, Borg 3–4 of 10 (clinical convention)", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Sit to stand", dosage: "2–3 sets of 8–12, 2–3 days a week (clinical convention)", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Continued inspiratory training if weak", dosage: "5 days a week for 2 weeks was used after weaning [r7]", figure: { pose: "ex-imt", view: "lateral" } }
        ],
        progressionCriteria: ["Function close to personal baseline or plateau reviewed", "Follow-up and pulmonary rehabilitation arranged if needed"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Breathing comfortably at rest and in daily tasks", "Voice and swallow reviewed if abnormal", "Strength and endurance sufficient for the task", "Medical clearance for the underlying illness"],
    tests: ["6-minute walk test", "MRC sum score", "Maximal inspiratory pressure"]
  },
  prognosis: "Most patients who start weaning finish quickly, but outcome worsens as weaning lengthens [r2]. Respiratory muscle weakness can persist after successful weaning [r7], and longer illness is associated with ICU-acquired weakness, delirium and later functional problems.",
  prevention: ["Avoid intubation where non-invasive support is safe and appropriate (medical decision)", "Light sedation and daily readiness checks [r5]", "Avoid both over- and under-assisting the diaphragm [r6]", "Early mobility within safety criteria [r3,r4]", "Head-up positioning and oral care as part of pneumonia prevention (local bundle)"],
  clinicalPearls: [
    "Look at the ventilator, the patient and the trend before touching anything.",
    "A rising airway pressure or a new sawtooth trace often means secretions, but exclude a kinked tube or pneumothorax.",
    "A strong cough matters as much as a passed trial.",
    "An endotracheal tube is not a contraindication to sitting out [r3]."
  ],
  related: ["icu-acquired-weakness", "acute-respiratory-failure", "acute-respiratory-distress-syndrome", "atelectasis", "delirium", "sepsis"],

  safety: {
    beforeTreatment: [
      "Orders, diagnosis, chest imaging and today's ventilator plan; speak with the nurse and doctor",
      "Tube or tracheostomy position, security and cuff; suction and manual resuscitation bag working; oxygen supply adequate [r3]",
      "For mobilisation: FiO2 below 0.6, SpO2 above 90% and respiratory rate below 30 are consensus safe values with no other contraindication [r3]",
      "Haemodynamics, rhythm and vasopressor trend; there is no consensus safe vasopressor dose [r3]",
      "PEEP level, ventilation mode, platelets and clotting before suction or manual techniques",
      "Chest drains, lines, recent surgery, rib or spinal injury, raised intracranial pressure, feeding paused if required by local policy",
      "Potassium, magnesium, phosphate and glucose (arrhythmia and weakness); no active mobilisation under neuromuscular blockade (clinical convention; follow local policy)",
      "Femoral venous, arterial or dialysis catheters are not in themselves a barrier; intra-aortic balloon pumps carried more risk [r18]"
    ],
    stopCriteria: [
      "SpO2 below the prescribed target (often 90%; lower for some people who retain carbon dioxide) and not recovering: stop, call the nurse or doctor and return to previous support as authorised (clinical convention; follow local policy)",
      "During a breathing trial, respiratory rate above 35/min, SpO2 below 90%, heart rate above 140/min or changed by more than 20%, systolic pressure above 180 or below 90 mm Hg, distress, drowsiness or rising work of breathing: tell the nurse or doctor at once so support is restored (clinical convention; follow the unit protocol)",
      "Marked rise in respiratory rate, distress, asynchrony, sweating or agitation: stop and return to previous support (clinical convention; follow local policy)",
      "Significant change in blood pressure, heart rate or new arrhythmia: stop and escalate (clinical convention; follow local policy)",
      "Tube or line displaced, unplanned extubation, loss of capnography trace, bleeding or suspected pneumothorax: emergency call (clinical convention; follow local policy)"
    ],
    precautions: [
      "Manual hyperinflation is usually avoided with undrained pneumothorax, bullae, recent lung resection or airway surgery, severe bronchospasm, high PEEP (often quoted as above 10 cm H2O) or lung-protective ventilation for ARDS, unexplained haemoptysis, acute pulmonary oedema, haemodynamic instability or raised intracranial pressure; limit peak pressure with a manometer, commonly to 40 cm H2O or less (clinical convention; follow local policy)",
      "Airway security during movement: check tube depth, securement and cuff before and after, support the ventilator tubing and give one person sole charge of the airway (clinical convention; follow local policy)",
      "Inspiratory muscle training: defer with instability, severe hypoxaemia, undrained pneumothorax, unstable rib or sternal injury (clinical convention; follow local policy)",
      "Brain injury: avoid head-down positions and prolonged suction that raise intracranial pressure (clinical convention)",
      "Spinal or surgical precautions take priority over mobility goals",
      "Aerosol-generating procedures need the local infection-control protective equipment"
    ]
  },

  references: [
    { id: "r1", citation: "Boles JM, Bion J, Connors A, et al. Weaning from mechanical ventilation. Eur Respir J. 2007;29(5):1033-1056.", pmid: "17470624", doi: "10.1183/09031936.00010206", type: "consensus-statement", year: 2007 },
    { id: "r2", citation: "Béduneau G, Pham T, Schortgen F, et al. Epidemiology of weaning outcome according to a new definition. The WIND study. Am J Respir Crit Care Med. 2017;195(6):772-783.", pmid: "27626706", doi: "10.1164/rccm.201602-0320OC", type: "cohort", year: 2017 },
    { id: "r3", citation: "Hodgson CL, Stiller K, Needham DM, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18(6):658.", pmid: "25475522", doi: "10.1186/s13054-014-0658-y", type: "consensus-statement", year: 2014 },
    { id: "r4", citation: "Girard TD, Alhazzani W, Kress JP, et al. An official American Thoracic Society/American College of Chest Physicians clinical practice guideline: liberation from mechanical ventilation in critically ill adults. Rehabilitation protocols, ventilator liberation protocols, and cuff leak tests. Am J Respir Crit Care Med. 2017;195(1):120-133.", pmid: "27762595", doi: "10.1164/rccm.201610-2075ST", type: "clinical-practice-guideline", year: 2017 },
    { id: "r5", citation: "Girard TD, Kress JP, Fuchs BD, et al. Efficacy and safety of a paired sedation and ventilator weaning protocol for mechanically ventilated patients in intensive care (Awakening and Breathing Controlled trial): a randomised controlled trial. Lancet. 2008;371(9607):126-134.", pmid: "18191684", doi: "10.1016/S0140-6736(08)60105-1", type: "rct", year: 2008 },
    { id: "r6", citation: "Goligher EC, Dres M, Fan E, et al. Mechanical ventilation-induced diaphragm atrophy strongly impacts clinical outcomes. Am J Respir Crit Care Med. 2018;197(2):204-213.", pmid: "28930478", doi: "10.1164/rccm.201703-0536OC", type: "cohort", year: 2018 },
    { id: "r7", citation: "Bissett BM, Leditschke IA, Neeman T, et al. Inspiratory muscle training to enhance recovery from mechanical ventilation: a randomised trial. Thorax. 2016;71(9):812-819.", pmid: "27257003", doi: "10.1136/thoraxjnl-2016-208279", type: "rct", year: 2016 },
    { id: "r8", citation: "Blakeman TC, Scott JB, Yoder MA, et al. AARC clinical practice guidelines: artificial airway suctioning. Respir Care. 2022;67(2):258-271.", pmid: "35078900", doi: "10.4187/respcare.09548", type: "clinical-practice-guideline", year: 2022 },
    { id: "r9", citation: "Subirà C, Hernández G, Vázquez A, et al. Effect of pressure support vs T-piece ventilation strategies during spontaneous breathing trials on successful extubation among patients receiving mechanical ventilation: a randomized clinical trial. JAMA. 2019;321(22):2175-2182.", pmid: "31184740", doi: "10.1001/jama.2019.7234", type: "rct", year: 2019 },
    { id: "r10", citation: "Yang KL, Tobin MJ. A prospective study of indexes predicting the outcome of trials of weaning from mechanical ventilation. N Engl J Med. 1991;324(21):1445-1450.", pmid: "2023603", doi: "10.1056/NEJM199105233242101", type: "diagnostic-accuracy", year: 1991 },
    { id: "r11", citation: "Vorona S, Sabatini U, Al-Maqbali S, et al. Inspiratory muscle rehabilitation in critically ill adults. A systematic review and meta-analysis. Ann Am Thorac Soc. 2018;15(6):735-744.", pmid: "29584447", doi: "10.1513/AnnalsATS.201712-961OC", type: "meta-analysis", year: 2018 },
    { id: "r12", citation: "Hernández G, Vaquero C, González P, et al. Effect of postextubation high-flow nasal cannula vs conventional oxygen therapy on reintubation in low-risk patients: a randomized clinical trial. JAMA. 2016;315(13):1354-1361.", pmid: "26975498", doi: "10.1001/jama.2016.2711", type: "rct", year: 2016 },
    { id: "r13", citation: "Schweickert WD, Pohlman MC, Pohlman AS, et al. Early physical and occupational therapy in mechanically ventilated, critically ill patients: a randomised controlled trial. Lancet. 2009;373(9678):1874-1882.", pmid: "19446324", doi: "10.1016/S0140-6736(09)60658-9", type: "rct", year: 2009 },
    { id: "r14", citation: "Elkins M, Dentice R. Inspiratory muscle training facilitates weaning from mechanical ventilation among patients in the intensive care unit: a systematic review. J Physiother. 2015;61(3):125-134.", pmid: "26092389", doi: "10.1016/j.jphys.2015.05.016", type: "systematic-review", year: 2015 },
    { id: "r15", citation: "Paulus F, Binnekade JM, Vroom MB, et al. Benefits and risks of manual hyperinflation in intubated and mechanically ventilated intensive care unit patients: a systematic review. Crit Care. 2012;16(4):R145.", pmid: "22863373", doi: "10.1186/cc11457", type: "systematic-review", year: 2012 },
    { id: "r16", citation: "Wang MY, Pan L, Hu XJ. Chest physiotherapy for the prevention of ventilator-associated pneumonia: a meta-analysis. Am J Infect Control. 2019;47(7):755-760.", pmid: "30642672", doi: "10.1016/j.ajic.2018.12.015", type: "meta-analysis", year: 2019 },
    { id: "r17", citation: "TEAM Study Investigators and the ANZICS Clinical Trials Group, Hodgson CL, Bailey M, et al. Early active mobilization during mechanical ventilation in the ICU. N Engl J Med. 2022;387(19):1747-1758.", pmid: "36286256", doi: "10.1056/NEJMoa2209083", type: "rct", year: 2022 },
    { id: "r18", citation: "Caceres-Parra AV, Martini S, Medeiros AR, et al. Femoral catheter-related adverse events during physical rehabilitation of patients with critical illness: a systematic review. Nurs Crit Care. 2026;31(2):e70397.", pmid: "41693357", doi: "10.1111/nicc.70397", type: "systematic-review", year: 2026 }
  ],

  animation: {
    title: "On the ventilator and coming off it",
    phases: [
      {
        type: "moi", label: "Ventilated", duration: 7, view: "lateral", environment: "icu",
        actors: [{ id: "patient", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "bed-semi" },
          { t: 3.5, pose: "bed-semi" },
          { t: 5.5, pose: "bed-edge" },
          { t: 6.8, pose: "bed-edge" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "vent", type: "ventilator" }, { id: "mon", type: "monitor" }],
        highlights: [{ t: [0.5, 3.5], at: "chest" }],
        captions: [
          { t: 0, text: "A tube in the windpipe connects the lungs to a ventilator that helps them breathe." },
          { t: 2.8, text: "As the illness settles, sedation is lightened and breathing is tested." },
          { t: 5, text: "Sitting up with the team can start even while the tube is still in." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Into the chest." }] },
      {
        type: "closeup", label: "Lungs & diaphragm", duration: 10, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "highlight", target: "trachea" },
          { t: 0.3, do: "label", target: "trachea", text: "Breathing tube in here" },
          { t: 0.5, do: "breathe", target: "leftUpperLobe" },
          { t: 2.2, do: "unhighlight", target: "trachea" },
          { t: 2.4, do: "highlight", target: "diaphragm" },
          { t: 2.5, do: "label", target: "diaphragm", at: "rightDome", text: "Diaphragm may waste" },
          { t: 4, do: "atrophy", target: "diaphragm", amount: 0.5, dur: 2 },
          { t: 5.8, do: "fade", target: "diaphragm", to: 0.35 },
          { t: 6, do: "highlight", target: "rightLowerLobe" },
          { t: 6.2, do: "plug", target: "bronchialTree", at: "rightLowerBronchus" },
          { t: 6.3, do: "label", target: "bronchialTree", at: "rightLowerBronchus", text: "Secretions collect" }
        ],
        captions: [
          { t: 0, text: "The ventilator pushes gas down the airway under pressure." },
          { t: 2.4, text: "When the machine does most of the work, the diaphragm can thin." },
          { t: 6, text: "Secretions can pool because the normal cough is lost." },
          { t: 8.2, text: "Position, clearance and graded breathing practice help the move off the machine." }
        ]
      },
      {
        type: "micro", label: "Muscle fibres", duration: 9, tissue: "muscle-wasting",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "catabolism" }, { t: 3.6, stage: "atrophy" },
          { t: 5.6, stage: "resistance-training" }, { t: 7.4, stage: "regrowth" }
        ],
        captions: [
          { t: 0, text: "The diaphragm is skeletal muscle and needs work to stay strong." },
          { t: 1.6, text: "Critical illness and rest from breathing shift it toward breakdown." },
          { t: 3.6, text: "Thinner fibres tire quickly when support is reduced." },
          { t: 5.6, text: "Loaded breathing practice can rebuild strength in selected patients." },
          { t: 7.4, text: "Recovery continues after the tube is out." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H1" }
};
