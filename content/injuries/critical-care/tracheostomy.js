export default {
  id: "tracheostomy",
  name: "Tracheostomy",
  shortName: "Tracheostomy",
  aka: ["trache", "tracheostomy tube", "tracheotomy", "percutaneous tracheostomy", "decannulation", "laryngectomy comparison"],
  region: "critical-care",
  tissues: ["airway", "lung"],
  onset: "acute",
  mechanismType: ["surgical"],
  populations: ["people needing long ventilation in ICU", "upper airway obstruction or head and neck surgery", "weak cough or poor secretion clearance", "neurological conditions", "children with airway or ventilation needs"],
  sports: [],
  urgency: "urgent",
  summary: "A tube through the neck into the windpipe. Physiotherapy helps clear secretions, humidify, mobilise and progress to speaking and removal, with strict airway emergency awareness.",
  keyFacts: [
    { label: "Emergency", value: "Blocked or displaced tube: call for airway help at once and follow the tracheostomy emergency algorithm [r1]" },
    { label: "Know the airway", value: "A laryngectomy has no connection from mouth or nose to lungs; a tracheostomy usually does (anatomy)" },
    { label: "Cuff rule", value: "Never fit a speaking valve or cap while the cuff is inflated (clinical convention)" },
    { label: "Suction limits", value: "Adults: catheter under half the tube width, pressure under 200 mmHg, up to 15 seconds [r2]" },
    { label: "Timing", value: "Very early (within 4 days) tracheostomy did not reduce 30-day death compared with waiting beyond 10 days [r3]" }
  ],
  overview: "A tracheostomy is a surgically or percutaneously made opening into the trachea, held by a tube. It may bypass a blocked upper airway, support long ventilation, or help clear secretions.\n\nThe tube can block or move, which is a life-threatening emergency. Everyone caring for the person should know whether it is a tracheostomy or a laryngectomy, the tube type and size, cuff state and the emergency plan. National guidance gives a universal approach for first responders [r1].\n\nPhysiotherapy supports secretion clearance, lung volume, early movement, communication and the road to removing the tube, together with nursing, speech pathology, medical and respiratory colleagues. Team care is linked with shorter tube time [r4].",

  epidemiology: {
    text: "Tracheostomy is widely used in adult intensive care [r3]. Other reasons include head and neck cancer surgery, neurological disease and children with chronic airway or ventilation needs (clinical convention). Frequency varies greatly between units.",
    riskFactors: {
      intrinsic: ["Weak cough, reduced consciousness or neurological disease", "Upper airway obstruction or surgery", "Obesity or short neck, which make tube changes harder (clinical convention)", "Thick or copious secretions"],
      extrinsic: ["Long mechanical ventilation", "Poor humidification (modifiable)", "Loose ties, traction from ventilator tubing or poor handling (modifiable)", "No team or emergency plan at the bedside (modifiable)"]
    }
  },

  mechanism: {
    summary: "A tube is placed below the larynx so air bypasses the mouth, nose and, when the cuff is inflated, the vocal folds. This removes the natural warming and humidifying of the upper airway [r5].",
    sequence: [
      "A decision is made for airway protection, long ventilation or secretion clearance.",
      "A surgical or percutaneous stoma is made and a tube placed and secured.",
      "Air enters the trachea directly and needs humidification [r5].",
      "An inflated cuff seals the trachea for ventilation and limits airflow past the larynx.",
      "As the person recovers, the cuff is deflated, then a speaking valve or cap is tried.",
      "When ready, the tube is removed and the stoma closes."
    ],
    variants: [
      { name: "Surgical tracheostomy", description: "Open operation, often used for difficult neck anatomy or head and neck surgery." },
      { name: "Percutaneous dilatational tracheostomy", description: "Bedside technique in intensive care." },
      { name: "Cuffed, uncuffed, fenestrated and double-lumen tubes", description: "Choice depends on ventilation, aspiration risk, voice and secretions." },
      { name: "Laryngectomy (different operation)", description: "Larynx removed and trachea brought to the skin; the stoma is the only airway." }
    ]
  },

  anatomy: {
    text: "The stoma usually sits below the larynx in the front of the neck, over the second to fourth tracheal rings (clinical convention). Large vessels, the thyroid and the oesophagus lie close by.",
    structures: [
      { name: "Larynx and vocal folds", role: "Voice, cough closure and airway protection" },
      { name: "Trachea", role: "Carries air; lined by ciliated mucosa that moves mucus" },
      { name: "Oesophagus", role: "Lies behind; a very high cuff pressure can injure the wall between" },
      { name: "Thyroid and neck vessels", role: "Bleeding risk around the stoma" },
      { name: "Lungs and respiratory muscles", role: "Drive breathing and cough" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The tube irritates the airway and bypasses the upper airway filter and humidifier. Cold dry gas can harm the respiratory lining [r5], secretions thicken and may plug the tube. The cuff can injure the mucosa if overinflated. The tube also changes swallowing, smell and voice; in one review of hospital patients with new tracheostomies, 59% aspirated on at least one consistency and most aspiration was silent [r6].",
    structures: [
      { name: "Tracheal mucosa", effect: "Dryness, inflammation and injury from suction or cuff" },
      { name: "Larynx", effect: "Reduced airflow, sensation and protective reflexes" },
      { name: "Swallow", effect: "Aspiration risk, often silent [r6]" },
      { name: "Stoma", effect: "Bleeding, infection, pressure damage and granulation" }
    ],
    muscles: [
      { name: "Diaphragm and breathing muscles", effect: "Weak after critical illness and ventilation" },
      { name: "Cough muscles", effect: "Cough less effective when the glottis cannot close against the tube" },
      { name: "Swallow muscles", effect: "Deconditioned after disuse" },
      { name: "Limb muscles", effect: "Weakness limits mobility" }
    ],
    cellular: [
      { phase: "Early", timing: "First week", description: "Fresh tract; high risk of bleeding and false passage if the tube comes out." },
      { phase: "Tract maturing", timing: "About 1–2 weeks", description: "Stoma becomes more stable (clinical convention)." },
      { phase: "Weaning and recovery", timing: "Weeks to months", description: "Airflow through the larynx returns as cuff is deflated." }
    ],
    systems: [
      { system: "Respiratory", effect: "Secretion retention, atelectasis and pneumonia" },
      { system: "Communication", effect: "Loss of voice until airflow passes the vocal folds" },
      { system: "Swallow and nutrition", effect: "Aspiration and need for assessment [r6]" },
      { system: "Psychological", effect: "Fear, anxiety and distress at being unable to speak" }
    ]
  },

  grading: {
    system: "No severity grade; describe the airway and tube",
    grades: [
      { grade: "Airway type", description: "Tracheostomy (upper airway may be patent) or laryngectomy (no upper airway connection)." },
      { grade: "Tube", description: "Size, cuffed or uncuffed, inner cannula, fenestration, date inserted and date of last change." },
      { grade: "Support", description: "Ventilated, oxygen via mask to stoma or breathing room air through a valve or cap." },
      { grade: "Readiness to remove", description: "Secretions, cough, consciousness, swallow and tolerance of cap or valve." }
    ]
  },

  timeframes: {
    summary: "Time with a tube depends on the reason for it; many are temporary (typical ranges).",
    healing: [
      { phase: "Fresh stoma", startDay: 0, endDay: 7, description: "Highest risk if tube dislodges; first change by an experienced clinician" },
      { phase: "Maturing tract", startDay: 7, endDay: 21, description: "Routine changes become safer (clinical convention)" },
      { phase: "Weaning and decannulation", startDay: 7, endDay: 90, description: "Varies widely with recovery" },
      { phase: "Stoma closure", startDay: 0, endDay: 14, description: "After removal, usually days to two weeks (typical)" }
    ],
    milestones: [
      { label: "First tube change", day: 7, note: "Often around 7–10 days, per surgeon (clinical convention); initial change is addressed in consensus guidance [r7]" },
      { label: "Cuff deflation trials", day: 7, note: "When ventilation and secretions allow" },
      { label: "Decannulation", day: 30, note: "Highly variable" }
    ],
    returnToSport: "Return to activity depends on the underlying condition. With a long-term tube, avoid swimming and water near the stoma, contact sport and dusty places unless cleared (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Breathlessness, anxiety or a feeling of not getting air", "Unable to speak, or wet or weak voice", "Cough with secretions"],
    signs: ["Noisy or whistling breathing through the tube", "Suction catheter will not pass", "Low oxygen saturation or raised ventilator pressures", "Subcutaneous air, bleeding or tube sitting differently"]
  },

  assessment: {
    subjective: [
      "Reason for the tube, date inserted, surgical or percutaneous, date of last change",
      "Tracheostomy or laryngectomy; upper airway status",
      "Ventilator or oxygen settings, cuff state and pressure, suction frequency",
      "Secretions, swallow plan, communication method and weaning plan",
      "Emergency equipment and plan at bedside"
    ],
    observation: ["Work of breathing, colour, saturations and capnography where used", "Tube position, ties, stoma skin, bleeding", "Secretion colour, amount and thickness", "Humidification working"],
    palpation: ["Chest expansion and secretion fremitus", "Neck for crepitus or swelling"],
    rangeOfMotion: ["Gentle neck range only within surgical orders, supporting the tube", "Shoulder range after neck dissection"],
    strength: ["MRC sum score, grip, maximal inspiratory pressure where appropriate", "Cough peak flow"],
    neuro: ["Level of consciousness and ability to follow commands", "Swallow with speech pathology"],
    functional: ["Bed mobility, sitting and transfers with tube and circuit protected", "Walking tolerance", "Communication and self-care"],
    specialTests: [
      { name: "Bedside safety check", purpose: "Confirm a safe airway before treating", procedure: "Check airway type, tube size, cuff, inner tube, spare tubes, suction, oxygen and emergency signage.", positive: "Any missing item: fix before treatment [r1].", refs: ["r1"] },
      { name: "Suction catheter passage", purpose: "Check tube patency", procedure: "Pass an appropriately sized catheter through the tube.", positive: "Will not pass: possible blockage or displacement. Emergency [r1].", refs: ["r1"] },
      { name: "Decannulation readiness", purpose: "Judge readiness to remove the tube", procedure: "Team review of consciousness, cough, secretions, swallow and airway; one trial used suction frequency with high-flow oxygen instead of a 24-hour capping trial [r8].", positive: "Readiness criteria met; monitor afterwards.", refs: ["r8"] }
    ],
    clinicalRules: [{ name: "Suction need", description: "Suction when breath sounds, visible secretions or a sawtooth ventilator trace show need [r2], not by fixed clock alone." }],
    outcomeMeasures: [
      { name: "Days to phonation and decannulation", use: "Recovery milestones" },
      { name: "Cough peak flow and suction frequency", use: "Secretion clearance" },
      { name: "Functional Status Score for the ICU or ICU Mobility Scale", use: "Mobility" },
      { name: "Communication and quality-of-life measures", use: "Patient experience" }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "New desaturation, fever or after problems with the tube", findings: "Collapse, consolidation, pneumothorax or tube position" },
      { modality: "Endoscopy (bronchoscopy or nasendoscopy)", indication: "Suspected obstruction, granulation or before decannulation", findings: "Airway narrowing, vocal fold function" }
    ]
  },

  differentials: [
    { name: "Acute respiratory failure", id: "acute-respiratory-failure", distinguishing: "Lung cause of deterioration; tube patent and catheter passes." },
    { name: "Pneumonia", id: "pneumonia", distinguishing: "Fever, purulent secretions and new shadow." },
    { name: "Atelectasis", id: "atelectasis", distinguishing: "Reduced breath sounds and lobar collapse from mucus." },
    { name: "Pneumothorax", id: "pneumothorax", distinguishing: "Sudden breathlessness, reduced breath sounds, especially after insertion or change." },
    { name: "Upper airway obstruction from larynx", id: "inducible-laryngeal-obstruction", distinguishing: "Stridor with cuff deflated or on decannulation; needs endoscopy." }
  ],

  redFlags: [
    "Difficulty breathing, silent chest, cyanosis or catheter will not pass: call airway emergency help now and apply oxygen to face and stoma (only the stoma after laryngectomy) [r1].",
    "Tube out or displaced, especially in the first week: call for help immediately; do not blindly push a tube back into a fresh stoma (clinical convention; follow local algorithm).",
    "Bleeding from the tube or stoma, even a small amount that stops: urgent surgical review for possible vessel erosion.",
    "Air under the skin, neck or chest swelling, or sudden pain: stop and get urgent review.",
    "Speaking valve or cap on with distress: remove it at once and check cuff is fully deflated."
  ],

  management: {
    principles: "Airway safety first. Know the airway type, keep emergency equipment at the bedside, humidify, suction only when needed, and progress cuff deflation, voice and mobility as a team.",
    medical: [
      { name: "Emergency preparedness", description: "Bedhead sign and algorithm, spare tubes, suction and trained staff; national guidance covers tracheostomy and laryngectomy emergencies [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Multidisciplinary tracheostomy team", description: "Associated with shorter tracheostomy time and more speaking valve use; evidence quality low [r4,r9].", evidence: "limited", recommendation: "recommended", refs: ["r4", "r9"] },
      { name: "Timing of tracheostomy", description: "Within 4 days did not reduce mortality or other key outcomes compared with after day 10 [r3].", evidence: "moderate", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Decannulation by suction need", description: "Using suction frequency with continuous high-flow oxygen shortened time to removal compared with 24-hour capping trials in conscious weaned ICU adults [r8].", evidence: "moderate", recommendation: "consider", refs: ["r8"] }
    ],
    physio: [
      { name: "Suctioning when indicated", description: "Preoxygenate, avoid routine saline, use a catheter under half the tube width, pressure below 200 mmHg in adults, no longer than 15 seconds, and go deep only if shallow suction fails [r2].", evidence: "moderate", recommendation: "recommended", refs: ["r2"] },
      { name: "Humidification", description: "Heated humidifier or heat and moisture exchanger for every artificial airway; choose for the patient [r5].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r5"] },
      { name: "Early mobilisation", description: "Consensus found an endotracheal tube was not a contraindication to mobilising ventilated adults [r10]; applying this to a secured tracheostomy is clinical judgement. Screen cardiorespiratory stability and secure the airway and lines.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r10"] },
      { name: "Early cuff deflation and speaking valve", description: "A small trial restored voice about 11 days sooner with low adverse events [r11]; a review reported less aspiration with a valve [r12].", evidence: "limited", recommendation: "consider", refs: ["r11", "r12"] },
      { name: "Airway clearance, cough assistance and lung recruitment", description: "Positioning, manual techniques, assisted cough and breath stacking as ordered; follow contraindications.", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    education: [
      "Know whether it is a tracheostomy or laryngectomy and tell every carer.",
      "Keep the emergency plan and spare tube with you.",
      "Humidify and never cover the stoma with anything that stops air.",
      "Swallow only as the speech pathologist advises.",
      "Say when you feel short of breath, using your communication aid."
    ]
  },

  rehab: {
    overview: "Progress by airway safety, secretions, lung function and strength. Doses are clinical convention and follow medical orders.",
    stages: [
      {
        name: "Safety and secretion care", timeframe: "First days",
        goals: ["Maintain a patent airway", "Keep lungs clear"],
        precautions: ["Fresh stoma: support the tube", "Emergency kit at bedside"],
        exercises: [
          { name: "Positioning and deep breathing", dosage: "Change position about 2-hourly; 5 deep breaths hourly if able", figure: { pose: "ex-deep-breathing" } },
          { name: "Supported cough or huff", dosage: "2–3 cycles as needed", figure: { pose: "ex-huff" } },
          { name: "Ankle pumps and limb range", dosage: "10 each, several times a day", figure: { pose: "ex-bed-ankle-pump" } }
        ],
        progressionCriteria: ["Stable observations", "Secretions manageable"]
      },
      {
        name: "Early mobility", timeframe: "When stable",
        goals: ["Sit, stand and walk safely", "Protect airway and lines"],
        precautions: ["One person guards tube and circuit", "Portable oxygen and suction with you"],
        exercises: [
          { name: "Edge-of-bed sitting", dosage: "5–15 minutes, once or twice daily", figure: { pose: "ex-edge-sit-balance" } },
          { name: "Sit-to-stand", dosage: "2–3 × 5", figure: { pose: "ex-sit-to-stand" } },
          { name: "Assisted walking", dosage: "Short walks, 2–3 a day", figure: { pose: "frame-walk-r", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Tolerates sitting out and walking with stable saturation", "Team agrees to start cuff deflation"]
      },
      {
        name: "Weaning and voice", timeframe: "Cuff deflation onwards",
        goals: ["Use the upper airway", "Restore voice and swallow safely", "Build breathing strength"],
        precautions: ["Cuff fully deflated before any valve or cap", "Stop if distress, stridor or aspiration signs"],
        exercises: [
          { name: "Speaking valve practice", dosage: "Minutes at first, lengthened as tolerated", figure: { pose: "sit" } },
          { name: "Inspiratory muscle training if ordered", dosage: "Common convention: 5 sets of 6 breaths daily at a tolerable load", figure: { pose: "ex-imt" } },
          { name: "Graded walking and cycling", dosage: "10–20 minutes, most days", figure: { pose: "ex-static-cycle", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Tolerates valve or cap", "Effective cough", "Team decides readiness"]
      },
      {
        name: "After removal or home with tube", timeframe: "Weeks to months",
        goals: ["Stoma healing or safe self-care", "Return to daily life"],
        precautions: ["Watch for stridor or breathlessness after removal", "Keep water out of an open stoma"],
        exercises: [
          { name: "Walking programme", dosage: "20–30 minutes, 5 days a week", figure: { pose: "stand" } },
          { name: "Strength circuit", dosage: "2 × 10, 2–3 days a week", figure: { pose: "ex-squat" } },
          { name: "Daily breathing and huff", dosage: "As advised for secretions", figure: { pose: "ex-huff" } }
        ],
        progressionCriteria: ["Independent in care plan", "Knows when to call emergency services"]
      }
    ]
  },

  returnToSport: { criteria: ["Airway stable and team cleared", "Fitness meets the task", "Knows emergency plan"], tests: ["6-minute walk test", "Cough peak flow"] },
  prognosis: "Depends on the reason for the tube. Many are removed once the person can protect the airway and clear secretions. Some need it long term, and a few develop airway narrowing or swallowing problems (clinical convention).",
  prevention: ["Humidify", "Check cuff pressure regularly and keep it in the local range (commonly 20–30 cmH2O, convention)", "Secure the tube and support ventilator tubing", "Use a team plan and regular checks"],
  clinicalPearls: ["A valve with an inflated cuff means the person cannot breathe out: check before you fit it.", "Silent aspiration is common, so a quiet swallow is not proof of safety [r6].", "Ask first: tracheostomy or laryngectomy?", "If the suction catheter will not pass, treat as an emergency, not as a secretion problem."],
  related: ["mechanical-ventilation-weaning", "acute-respiratory-failure", "icu-acquired-weakness", "post-intensive-care-syndrome", "aspiration-pneumonia"],

  safety: {
    beforeTreatment: [
      "Confirm tracheostomy versus laryngectomy and check the bedhead sign and emergency algorithm [r1]",
      "Tube type, size, cuff state and pressure, inner tube, insertion date and whether the first change has happened",
      "Emergency kit at hand: spare tubes (same and smaller), suction, oxygen and help nearby (clinical convention)",
      "Observations, ventilator or oxygen settings, bleeding, recent tube problems",
      "Cuff and speaking valve orders, swallow and weaning plan, spinal or neck precautions"
    ],
    stopCriteria: [
      "Catheter will not pass, stridor, silent chest or sudden distress: stop and call an airway emergency [r1]",
      "Tube moved, bleeding or swelling around neck: stop and call for help",
      "SpO2 below the prescribed target or below 90%, or rising heart or breathing rate that does not settle (clinical convention; follow local policy)",
      "Distress with a speaking valve or cap: remove it and deflate the cuff",
      "During suction: bradycardia, significant desaturation or bleeding: withdraw and oxygenate (clinical convention)"
    ],
    precautions: [
      "Never fit a valve or cap with an inflated cuff (clinical convention)",
      "Suction only when indicated and within adult limits [r2]",
      "First tube change and replacing a fresh tube are for experienced staff [r7]",
      "Laryngectomy stoma is the only airway: oxygen and ventilation go to the stoma",
      "Protect the tube and circuit during turning and mobilising"
    ]
  },

  references: [
    { id: "r1", citation: "McGrath BA, Bates L, Atkinson D, Moore JA; National Tracheostomy Safety Project. Multidisciplinary guidelines for the management of tracheostomy and laryngectomy airway emergencies. Anaesthesia. 2012;67(9):1025-1041.", pmid: "22731935", doi: "10.1111/j.1365-2044.2012.07217.x", type: "clinical-practice-guideline", year: 2012 },
    { id: "r2", citation: "Blakeman TC, Scott JB, Yoder MA, et al. AARC Clinical Practice Guidelines: Artificial Airway Suctioning. Respir Care. 2022;67(2):258-271.", pmid: "35078900", doi: "10.4187/respcare.09548", type: "clinical-practice-guideline", year: 2022 },
    { id: "r3", citation: "Young D, Harrison DA, Cuthbertson BH, Rowan K; TracMan Collaborators. Effect of early vs late tracheostomy placement on survival in patients receiving mechanical ventilation: the TracMan randomized trial. JAMA. 2013;309(20):2121-2129.", pmid: "23695482", doi: "10.1001/jama.2013.5154", type: "rct", year: 2013 },
    { id: "r4", citation: "Speed L, Harding KE. Tracheostomy teams reduce total tracheostomy time and increase speaking valve use: a systematic review and meta-analysis. J Crit Care. 2013;28(2):216.e1-10.", pmid: "22951017", doi: "10.1016/j.jcrc.2012.05.005", type: "meta-analysis", year: 2013 },
    { id: "r5", citation: "Plotnikow GA, Accoce M, Navarro E, Tiribelli N. Humidification and heating of inhaled gas in patients with artificial airway. A narrative review. Rev Bras Ter Intensiva. 2018;30(1):86-97.", pmid: "29742220", doi: "10.5935/0103-507x.20180015", type: "narrative-review", year: 2018 },
    { id: "r6", citation: "Marvin S, Thibeault SL. Predictors of aspiration and silent aspiration in patients with new tracheostomy. Am J Speech Lang Pathol. 2021;30(6):2554-2560.", pmid: "34618595", doi: "10.1044/2021_AJSLP-20-00377", type: "cohort", year: 2021 },
    { id: "r7", citation: "Mitchell RB, Hussey HM, Setzen G, et al. Clinical consensus statement: tracheostomy care. Otolaryngol Head Neck Surg. 2013;148(1):6-20.", pmid: "22990518", doi: "10.1177/0194599812460376", type: "consensus-statement", year: 2013 },
    { id: "r8", citation: "Hernández Martínez G, Rodriguez ML, Vaquero MC, et al. High-flow oxygen with capping or suctioning for tracheostomy decannulation. N Engl J Med. 2020;383(11):1009-1017.", pmid: "32905673", doi: "10.1056/NEJMoa2010834", type: "rct", year: 2020 },
    { id: "r9", citation: "Ninan A, Grubb LM, Brenner MJ, Pandian V. Effectiveness of interprofessional tracheostomy teams: a systematic review. J Clin Nurs. 2023;32(19-20):6967-6986.", pmid: "37395139", doi: "10.1111/jocn.16815", type: "systematic-review", year: 2023 },
    { id: "r10", citation: "Hodgson CL, Stiller K, Needham DM, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18(6):658.", pmid: "25475522", doi: "10.1186/s13054-014-0658-y", type: "consensus-statement", year: 2014 },
    { id: "r11", citation: "Freeman-Sanderson AL, Togher L, Elkins MR, Phipps PR. Return of voice for ventilated tracheostomy patients in ICU: a randomized controlled trial of early-targeted intervention. Crit Care Med. 2016;44(6):1075-1081.", pmid: "26855430", doi: "10.1097/CCM.0000000000001610", type: "rct", year: 2016 },
    { id: "r12", citation: "O'Connor LR, Morris NR, Paratz J. Physiological and clinical outcomes associated with use of one-way speaking valves on tracheostomised patients: a systematic review. Heart Lung. 2019;48(4):356-364.", pmid: "30573194", doi: "10.1016/j.hrtlng.2018.11.006", type: "meta-analysis", year: 2019 }
  ],

  animation: {
    title: "How a tracheostomy tube can block",
    phases: [
      {
        type: "moi", label: "In ICU", duration: 6, view: "lateral", environment: "icu",
        actors: [{ id: "patient", kit: "patient" }],
        props: [{ type: "hospital-bed" }],
        keyframes: [
          { t: 0, pose: "bed-semi" },
          { t: 3, pose: "bed-semi" },
          { t: 5.8, pose: "bed-semi", joints: { neck: 10 } }
        ],
        highlights: [{ t: [1, 6], at: "neck" }],
        captions: [
          { t: 0, text: "A tube in the neck carries air straight into the windpipe." },
          { t: 2.6, text: "The nose no longer warms or moistens that air." },
          { t: 4.4, text: "Thick secretions can block the tube: call for help." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "neck", captions: [{ t: 0, text: "Look inside the neck." }] },
      {
        type: "closeup", label: "Airway", duration: 10, scene: "upper-airway",
        actions: [
          { t: 0, do: "label", target: "larynx", text: "Larynx" },
          { t: 0.4, do: "label", target: "trachea", text: "Trachea" },
          { t: 1.6, do: "insert", target: "tracheostomyTube" },
          { t: 4.4, do: "plug", target: "trachea", amount: 0.8 },
          { t: 7.4, do: "clear", target: "trachea" }
        ],
        captions: [
          { t: 0, text: "Normally air passes the mouth, throat and voice box." },
          { t: 1.6, text: "The tube enters below the voice box." },
          { t: 4.4, text: "Secretions can obstruct the airway." },
          { t: 7.4, text: "Suction and humidity help keep it clear." }
        ]
      },
      {
        type: "micro", label: "Airway lining", duration: 9, tissue: "airway-wall",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "mucus-hypersecretion" }, { t: 3.4, stage: "mucus-plug" },
          { t: 5.2, stage: "ciliary-loss" }, { t: 7, stage: "airway-clearance" }
        ],
        captions: [
          { t: 0, text: "Tiny hairs sweep mucus out of healthy airways." },
          { t: 1.6, text: "Irritation makes more, thicker mucus." },
          { t: 3.4, text: "Mucus can plug an airway." },
          { t: 5.2, text: "Dry gas can harm the lining and its hairs." },
          { t: 7, text: "Humidity, movement and suction help clear it." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H2" }
};
