export default {
  id: "rib-fracture",
  name: "Rib fracture",
  shortName: "Rib fracture",
  aka: ["broken rib", "cracked rib", "fractured ribs", "flail chest", "blunt chest wall trauma", "chest wall injury"],
  region: "chest-abdomen",
  tissues: ["bone", "cartilage", "muscle"],
  onset: "acute",
  mechanismType: ["fall", "collision", "contact", "compression"],
  populations: ["older adults after a low-level fall", "people with osteoporosis", "road trauma patients", "contact and collision sport athletes"],
  sports: ["rugby", "australian football", "cycling", "equestrian", "martial arts"],
  urgency: "urgent",
  summary: "A break in one or more ribs, usually from a fall or blow to the chest. Pain limits deep breathing and coughing, and the main dangers are pneumonia, pneumothorax and haemothorax.",
  keyFacts: [
    { label: "Higher risk", value: "Age 65 or over, three or more fractures, pre-existing (especially cardiopulmonary) disease, or pneumonia" },
    { label: "Watch for", value: "Delayed haemothorax, which can appear up to 2 weeks after a minor injury" },
    { label: "Imaging", value: "Chest X-ray misses some fractures; CT in trauma; ultrasound is promising" },
    { label: "Typical recovery", value: "Pain often eases over several weeks; some people stay limited at 3 months" },
    { label: "Physio focus", value: "Analgesia-timed deep breathing, supported cough, early mobility" }
  ],
  overview: "Rib fractures are common after blunt chest trauma. The break itself usually heals without surgery. The harm comes from pain: shallow breathing and a weak cough allow secretions to collect and lung units to close, which can lead to pneumonia. Age 65 or over, three or more fractures, pre-existing disease and pneumonia are linked with a higher risk of death [r1].\n\nA **flail chest** (usually three or more adjacent ribs each broken in two or more places, leaving a segment that moves paradoxically) is a medical emergency (definition by convention). Pneumothorax and haemothorax can be present at the start or appear days later, even after a minor injury [r2,r3]. Physiotherapy works alongside pain management to keep the person breathing deeply, coughing and moving, while watching for deterioration.",

  epidemiology: {
    text: "Rib fractures are a frequent result of minor thoracic injury seen in emergency departments: in one prospective cohort of 482 people with minor thoracic injury, 30.5% had at least one rib fracture on radiographs [r4]. In a systematic review, mortality risk after blunt chest wall trauma rose with age 65 or over, three or more fractures, pre-existing conditions (especially cardiopulmonary) and pneumonia, although study quality was variable [r1].",
    riskFactors: {
      intrinsic: ["Older age [r1]", "Osteoporosis or other causes of weak bone, including metastatic disease", "Pre-existing lung or heart disease, which raises the risk of a poor outcome [r1]"],
      extrinsic: ["Falls, including from standing height in older people (modifiable)", "Road collisions", "Contact and collision sport", "Home hazards, alcohol and sedating medicines that increase falls (modifiable)"]
    }
  },

  mechanism: {
    summary: "A direct blow or fall loads the side of the chest, bending a rib inwards until it breaks, often near the point of impact or at the posterolateral angle. Front-to-back compression bends ribs outwards and tends to break them laterally. Severe violence can break several ribs in two places.",
    sequence: [
      "The person trips or is struck, and the side of the chest meets a hard object or the ground.",
      "The rib cage is compressed and each loaded rib bends beyond its capacity.",
      "One or more ribs crack, often mid-thorax; bone ends may displace.",
      "A sharp bone end or the force itself can injure pleura, lung or intercostal vessels.",
      "Sharp pain follows, worse with deep breaths, coughing and turning.",
      "Breathing becomes shallow and the cough weak, so secretions can collect."
    ],
    variants: [
      { name: "Low-level fall in an older person", description: "A small fall can fracture several weak ribs; the person may look deceptively well on the first day." },
      { name: "High-energy trauma", description: "Road collisions and falls from height, often with other injuries and sometimes a flail segment." },
      { name: "Cough or stress fracture", description: "Repetitive loading (rowing, golf, prolonged coughing) without one traumatic event; managed as a bone stress injury." },
      { name: "Costochondral or cartilage injury", description: "Injury at the front of the chest, often not visible on plain X-ray." }
    ]
  },

  anatomy: {
    text: "Twelve pairs of ribs join the thoracic vertebrae behind and, directly or through costal cartilage, the sternum in front. The intercostal muscles, with a neurovascular bundle running under each rib, move the rib cage, while the diaphragm supplies most of the quiet breathing effort. The parietal pleura lines the inside of the wall, so a displaced fragment can reach the lung.",
    structures: [
      { name: "Ribs 3–9", role: "Protect lungs and heart and form the bucket-handle movement of breathing" },
      { name: "Costal cartilages", role: "Flexible link between ribs and sternum" },
      { name: "Intercostal muscles", role: "Stiffen and move the rib cage during breathing and trunk movement" },
      { name: "Intercostal nerve and vessels", role: "Supply the wall; injury causes pain and bleeding" },
      { name: "Pleura and lung", role: "The low-pressure pleural space keeps the lung expanded against the wall" },
      { name: "Diaphragm", role: "Main muscle of inspiration" }
    ]
  },

  pathophysiology: {
    tissueDamage: "A rib fails in bending, usually as a simple crack or an oblique break; several breaks in neighbouring ribs can create a mobile segment. Healing follows the usual bone sequence of haematoma, inflammation, soft callus, hard callus and remodelling, under constant movement from breathing.\n\nThe clinical problem is the chain of events after the break. Pain reduces tidal volume and cough strength, basal lung units close (atelectasis), secretions are retained and infection can follow. Underlying lung contusion worsens gas exchange. Air (pneumothorax) or blood (haemothorax) in the pleural space can compress the lung, early or late [r2,r3].",
    structures: [
      { name: "Rib(s)", effect: "Fracture, displacement or a flail segment" },
      { name: "Lung", effect: "Contusion, atelectasis or, if punctured, pneumothorax" },
      { name: "Pleural space", effect: "Air or blood, which may accumulate after the first assessment" },
      { name: "Intercostal vessels and nerve", effect: "Bleeding and neuralgic pain" },
      { name: "Other organs", effect: "Liver, spleen or kidney injury with lower rib fractures; great vessel or spine injury in high-energy trauma" }
    ],
    muscles: [
      { name: "Intercostals and abdominals", effect: "Protective splinting that limits chest expansion and cough" },
      { name: "Diaphragm", effect: "Excursion reduced by pain" },
      { name: "Shoulder girdle and trunk", effect: "Guarding, reduced arm elevation and trunk rotation" },
      { name: "Lower limbs", effect: "Rapid deconditioning if the person stays in bed or chair" }
    ],
    cellular: [
      { phase: "Haematoma", timing: "First days", description: "Bleeding at the fracture forms a clot that seeds repair." },
      { phase: "Inflammatory", timing: "0–5 days", description: "Inflammatory cells clear debris and signal stem cells; pain is highest." },
      { phase: "Soft callus", timing: "About 1–3 weeks", description: "Cartilage and fibrous tissue bridge the gap." },
      { phase: "Hard callus and remodelling", timing: "About 3 weeks to months", description: "Woven bone forms and is remodelled along lines of load." }
    ],
    systems: [
      { system: "Respiratory", effect: "Lower lung volumes, weaker cough, retained secretions, pneumonia [r1]" },
      { system: "Nervous", effect: "Pain that drives guarding; opioid analgesia can cause sedation and respiratory depression" },
      { system: "Cardiovascular", effect: "Tachycardia from pain or bleeding; venous thromboembolism risk with immobility" },
      { system: "Musculoskeletal", effect: "Deconditioning and shoulder stiffness" },
      { system: "Psychological", effect: "Fear of coughing or moving, poor sleep, loss of confidence after a fall" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Bone healing takes weeks to months, with pain usually the limiting factor. Function can lag: in a cohort of people with minor thoracic injury (with and without fractures), 22.8% still had moderate or severe disability at 90 days [r4].",
    healing: [
      { phase: "Inflammation and haematoma", startDay: 0, endDay: 5, description: "Highest pain and the greatest risk of hypoventilation." },
      { phase: "Soft callus", startDay: 5, endDay: 21, description: "Fibrocartilage bridge; movement and coughing become easier." },
      { phase: "Hard callus", startDay: 21, endDay: 60, description: "Bony union develops." },
      { phase: "Remodelling", startDay: 60, endDay: 365, description: "Callus reshapes over months." }
    ],
    milestones: [
      { label: "Walking and sitting out of bed", day: 1, note: "As soon as safe and pain allows (clinical convention)" },
      { label: "Delayed haemothorax review window", day: 14, note: "Cases can present up to 2 weeks after injury [r2]" },
      { label: "Light activity and desk work", day: 21, note: "Guided by pain (clinical convention)" },
      { label: "Contact sport", day: 56, note: "Commonly after about 6–8 weeks and only when criteria are met (clinical convention)" }
    ],
    returnToSport: "Criteria-based: pain-free deep breathing, cough, running and sport drills; contact sport is often delayed about 6–8 weeks or longer (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Sharp, localised chest wall pain worse with breathing, coughing, laughing or turning", "Difficulty sleeping lying on the injured side", "Shortness of breath, or feeling unable to take a full breath", "Pain with arm elevation or trunk rotation"],
    signs: ["Point tenderness over one or more ribs", "Shallow, guarded breathing and weak cough", "Bruising or swelling over the chest wall", "Reduced chest expansion or breath sounds on the injured side", "Paradoxical movement with a flail segment"]
  },

  assessment: {
    subjective: [
      "Mechanism, time of injury and energy involved",
      "Breathlessness, cough, sputum, haemoptysis, fever and dizziness",
      "Age, lung or heart disease, smoking, anticoagulant use and osteoporosis or cancer history [r1]",
      "Pain at rest and on deep breath and cough; current analgesia and its side effects",
      "Previous mobility, home support and how the fall happened"
    ],
    observation: ["Respiratory rate, work of breathing, SpO2, heart rate, blood pressure, temperature", "Chest wall symmetry and paradoxical movement", "Seatbelt marks, bruising, wounds", "Level of alertness (hypoxaemia, carbon dioxide retention or opioid effect)"],
    palpation: ["Gentle chest expansion, side to side", "Point tenderness along the rib (avoid repeated firm springing)", "Crepitus of subcutaneous emphysema", "Upper abdomen for tenderness with lower rib injury"],
    rangeOfMotion: ["Comfortable trunk rotation and side flexion", "Shoulder flexion and abduction on the injured side", "Neck movement if the mechanism suggests spinal injury (clear the spine first)"],
    strength: ["Peak cough strength (effective or weak)", "Sit-to-stand and functional lower-limb strength, particularly in older people"],
    neuro: [],
    functional: ["Bed mobility and supported cough", "Sit-to-stand and walking distance with SpO2 and symptoms", "Stairs and self-care before discharge"],
    specialTests: [
      { name: "Incentive spirometry volume (tracked)", purpose: "Monitor inspiratory capacity and flag deterioration", procedure: "Record the best of several slow maximal inspirations at set times, with adequate analgesia.", positive: "Low or falling volume; poor performance is associated with longer stay, pulmonary complications and unplanned ICU admission in older adults [r5].", refs: ["r5"] },
      { name: "Cough effectiveness", purpose: "Judge secretion clearance ability", procedure: "Ask for a supported cough with the person sitting; listen for strength and secretions.", positive: "Weak, painful or suppressed cough with audible secretions.", refs: [] },
      { name: "Lung auscultation", purpose: "Screen for collapse, effusion, haemothorax or pneumothorax", procedure: "Compare sides from apex to base.", positive: "Reduced or absent breath sounds, crackles or bronchial breathing; refer for imaging.", refs: [] }
    ],
    clinicalRules: [
      { name: "Delayed haemothorax rule", description: "In a derivation and validation study of minor thoracic injury, points for age (over 70 = 2; 45–70 = 1), a fracture of ribs 3–9 (2) and three or more fractures (1) gave a high-risk group at a score of 4 or more; 30.8% of that group developed haemothorax and specificity was 90.7% [r2]." },
      { name: "STUMBL score", description: "A blunt chest wall trauma prognostic model for emergency department decisions; a multicentre feasibility trial found it usable, but its effect on outcomes is not yet proven [r6]." }
    ],
    outcomeMeasures: [
      { name: "Numeric pain rating (rest, deep breath, cough)", use: "Guides analgesia and exercise dosing" },
      { name: "Incentive spirometry volume", use: "Trend of inspiratory capacity" },
      { name: "SF-12", use: "Health-related function over the following weeks [r4]" }
    ],
    imaging: [
      { modality: "Chest X-ray (erect)", indication: "All significant blunt chest trauma", findings: "Fractures (some are missed), pneumothorax, haemothorax, lung contusion" },
      { modality: "CT chest", indication: "Major mechanism, multiple fractures, or suspected associated injury", findings: "Fracture pattern, displacement, flail segment, lung and organ injury" },
      { modality: "Lung and rib ultrasound", indication: "Point-of-care adjunct", findings: "May detect more fractures than X-ray, but studies are small and at risk of bias [r7]" }
    ]
  },

  differentials: [
    { name: "Intercostal muscle strain", id: "intercostal-muscle-strain", distinguishing: "Pain with resisted trunk movement and muscle palpation rather than point tenderness over bone" },
    { name: "Pneumothorax", id: "pneumothorax", distinguishing: "Sudden breathlessness, reduced breath sounds; can coexist" },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Pleuritic pain with tachycardia and hypoxaemia, especially after immobility" },
    { name: "Acute coronary syndrome", id: "acute-coronary-syndrome", distinguishing: "Pressure-like pain not reproduced by palpation; urgent ECG" },
    { name: "Osteoporotic vertebral fracture", id: "osteoporotic-vertebral-fracture", distinguishing: "Midline thoracic pain radiating around the chest" },
    { name: "Pathological fracture", distinguishing: "Trivial or no trauma, night pain, weight loss or cancer history" }
  ],

  redFlags: [
    "Severe or increasing breathlessness, tracheal shift, hypotension or absent breath sounds: possible tension pneumothorax; call an ambulance or the medical emergency team now",
    "Paradoxical chest movement (flail segment) or respiratory failure: emergency care",
    "New breathlessness, falling SpO2 or dizziness in the days after injury: possible delayed pneumothorax or haemothorax; same-day review and imaging [r2,r3]",
    "Fever, purulent sputum or new crackles: possible pneumonia; prompt medical review [r1]",
    "Abdominal or shoulder-tip pain, or blood in the urine, with lower rib injury: possible spleen, liver or kidney injury",
    "Haemoptysis, chest pain unrelated to movement, or a swollen calf: urgent review"
  ],

  management: {
    principles: "Stratify risk early (age, number of fractures, pre-existing disease) [r1], give enough analgesia to let the person breathe deeply, cough and walk, and monitor for deterioration. Most fractures are treated without surgery. Decide admission level on the whole picture, and discharge only with clear return advice because delayed haemothorax occurs [r2].",
    medical: [
      { name: "Multimodal analgesia", description: "Regular paracetamol and other non-opioid drugs where safe, with opioids as needed; timed before physiotherapy. In older people, NSAIDs need screening for kidney, stomach, heart and bleeding risk (including anticoagulants), and opioids need watching for sedation, falls and constipation (clinical convention). A guideline conditionally recommends multimodal analgesia, on very low-quality evidence.", evidence: "very-limited", recommendation: "recommended", refs: ["r8"] },
      { name: "Epidural analgesia", description: "An option for selected people with multiple fractures. One guideline conditionally recommends it; a later guideline for older adults could not recommend for or against and found no effect on pneumonia or mortality.", evidence: "conflicting", recommendation: "consider", refs: ["r8", "r5"] },
      { name: "Other regional blocks (paravertebral, erector spinae, serratus anterior, intercostal)", description: "Used by pain teams; a guideline could not recommend for or against them in older adults.", evidence: "very-limited", recommendation: "consider", refs: ["r5"] },
      { name: "Non-invasive positive pressure ventilation", description: "For suitable patients with chest wall injury and no risk of airway loss; conditionally recommended for older adults. Exclude or drain a pneumothorax first (clinical convention).", evidence: "limited", recommendation: "consider", refs: ["r5"] },
      { name: "Surgical stabilisation of rib fractures", description: "Considered for flail chest or severe displacement. Evidence is mixed: a non-flail trial showed less early pain, a randomised trial in severe non-clinical-flail injury showed longer stay and no quality-of-life gain, and in a flail chest trial surgery did not reduce pain or opioid use, although the same trial had earlier reported more ventilator-free days for patients who were already ventilated. A consensus paper sets out indications.", evidence: "conflicting", recommendation: "consider", refs: ["r9", "r10", "r11", "r12"] },
      { name: "Chest drain", description: "For significant pneumothorax or haemothorax; see the pneumothorax page for drain care.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Rib belts or tight strapping", description: "Restrict chest expansion and are generally avoided (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    physio: [
      { name: "Deep breathing with inspiratory holds and incentive spirometry", description: "Slow maximal inspirations, often hourly while awake (clinical convention). The older-adult guideline uses spirometry volumes to inform level of care; it does not prove spirometry prevents pneumonia.", evidence: "limited", recommendation: "recommended", refs: ["r5"] },
      { name: "Supported cough, huffing and active cycle of breathing", description: "Hold a folded towel or pillow firmly over the fracture while coughing; clear secretions when present.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Early mobilisation and graded walking", description: "Sit out of bed and walk from day one when stable; progress distance and stairs.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Shoulder, thoracic mobility and reconditioning", description: "Gentle range of motion early, progressing to loaded trunk and upper-limb strengthening as pain allows.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Falls assessment and bone health referral", description: "For older people after a low-energy fracture.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Percussion, vibrations or manual techniques over fractured ribs; thoracic manipulation", description: "Contraindicated over unstable or recent fractures (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Pain relief is there so you can breathe deeply, cough and walk. Tell us if it is not enough.",
      "With most rib fractures, coughing is safe and important; support the area with a pillow or towel while you cough.",
      "Do not strap or bind your chest: it limits breathing.",
      "Do your breathing exercises regularly and get up and walk often.",
      "Return urgently for new breathlessness, fever, coughing blood, dizziness or worsening pain, even weeks after the injury."
    ]
  },

  rehab: {
    overview: "Progress by symptoms and respiratory function, not the calendar. First protect breathing and mobility, then restore range and fitness, then load the trunk for work or sport. Higher-risk and older people need closer monitoring and may need inpatient care.",
    stages: [
      {
        name: "Protect the lungs",
        timeframe: "Days 0–7",
        goals: ["Effective deep breath and cough with tolerable pain", "Sit out of bed and walk", "Detect deterioration early"],
        precautions: ["No percussion or vibration over fractures", "No positive pressure devices until pneumothorax is excluded or drained", "Observe sedation and respiratory rate with opioids"],
        exercises: [
          { name: "Sustained maximal inspiration", dosage: "5–10 slow breaths with a 2–3 s hold, hourly while awake (clinical convention)", cues: "Low and wide into both sides", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Supported cough and huff", dosage: "2–3 huffs or coughs after each breathing set, as needed", cues: "Pillow firmly over the sore side", figure: { pose: "ex-splint-cough", view: "lateral", props: ["chair", "pillow"] } },
          { name: "Supported bed-to-chair and walking", dosage: "Walk 3 or more times a day, adding distance as tolerated", cues: "Roll to the uninjured side to get up", figure: { pose: "bed-edge", view: "lateral" } },
          { name: "Gentle active shoulder flexion", dosage: "1–2 × 5–10, several times a day within pain tolerance", figure: { pose: "ex-shoulder-flexion", view: "lateral" } }
        ],
        progressionCriteria: ["Effective cough, SpO2 and respiratory rate at baseline or target", "Walking independently or with usual aid", "Pain controlled enough for breathing exercises"]
      },
      {
        name: "Restore movement and activity",
        timeframe: "Weeks 1–3",
        goals: ["Comfortable daily activity", "Improving chest expansion and shoulder range", "Safe at home"],
        precautions: ["No heavy lifting or contact", "Re-screen for delayed haemothorax symptoms"],
        exercises: [
          { name: "Walking programme", dosage: "20–30 min most days, or several short bouts; moderate effort (talk test)", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2–3 × 8–10, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Thoracic extension and rotation in sitting", dosage: "2 × 8 slow repetitions, daily, pain up to mild", figure: { pose: "ex-thoracic-extension", view: "lateral", props: ["chair"] } },
          { name: "Wall slide", dosage: "2 × 10, daily", figure: { pose: "ex-wall-slide", view: "lateral", props: ["wall"] } }
        ],
        progressionCriteria: ["Full or near-full shoulder range", "Sleeping and self-care with little disruption", "No new respiratory symptoms"]
      },
      {
        name: "Reload and recondition",
        timeframe: "Weeks 3–8",
        goals: ["Return of aerobic fitness", "Pain-free trunk and upper-limb loading", "Return to work duties"],
        precautions: ["Sharp focal pain or a new click warrants review"],
        exercises: [
          { name: "Stationary cycling", dosage: "20–30 min, 3–5 days a week, Borg 12–14 (clinical convention)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Band row", dosage: "3 × 10–12, 3 days a week", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Dead bug", dosage: "3 × 6–8 per side, 3 days a week", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Loaded carry", dosage: "4 × 20–30 m, light to moderate load", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["No pain with maximal breath, cough and daily loading", "Sustained 30 min aerobic exercise", "Loaded trunk exercise without next-day flare"]
      },
      {
        name: "Return to sport or heavy work",
        timeframe: "Weeks 6–12",
        goals: ["Full training or manual duties", "Confidence with contact and falls"],
        precautions: ["Contact only after medical clearance and criteria are met"],
        exercises: [
          { name: "Press-up progression", dosage: "3 × 6–12, 2–3 days a week", figure: { pose: "ex-press-up", view: "lateral", props: ["mat"] } },
          { name: "Running intervals", dosage: "Progress from 5 × 1 min to continuous 20–30 min over 2–3 weeks", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Controlled contact and tackle drills", dosage: "Graded from padded to full contact over 1–2 weeks", figure: { pose: "tackle-high", view: "lateral" } }
        ],
        progressionCriteria: ["No tenderness that limits drills", "Full training without pain or breathlessness"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Pain-free maximal breathing, coughing and trunk rotation", "Full shoulder range and near-normal pushing and pulling strength", "Completed sport-specific and contact progression (clinical convention)", "Medical clearance if there was pneumothorax, haemothorax or surgery"],
    tests: ["Sport-specific running and agility without symptoms", "Press-up and loaded carry without pain"]
  },
  prognosis: "Most isolated fractures heal with non-surgical care, but recovery is not always quick: after minor thoracic injury, 22.8% still had severe or moderate disability on global physical health at 90 days, and limitation increased with delayed haemothorax and number of fractures [r4]. Delayed complications matter: in one study 2% developed a pneumothorax at 24–48 hours and 7.4% a haemothorax up to 14 days later, all of the latter with at least one fractured rib [r3]. Older age, three or more fractures, pre-existing disease and pneumonia carry higher mortality [r1].",
  prevention: ["Falls prevention: strength, balance and home hazard review for older people", "Bone health assessment and treatment after a low-energy fracture", "Protective equipment and safe tackle technique in sport", "Seatbelt use"],
  clinicalPearls: [
    "Judge the person, not the X-ray: an older adult with a few fractures can deteriorate after a calm first day.",
    "Time your session to peak analgesia and ask about pain on cough, not just at rest.",
    "A falling spirometry volume or new weak cough is an early warning worth escalating.",
    "Reassess breath sounds at every visit for the first 2 weeks."
  ],
  related: ["intercostal-muscle-strain", "pneumothorax", "osteoporotic-vertebral-fracture", "pneumonia", "frailty-falls", "polytrauma"],

  safety: {
    beforeTreatment: [
      "Read imaging reports: number and site of fractures, flail segment, pneumothorax, haemothorax, contusion, drain in place",
      "Observations: respiratory rate, SpO2 against the prescribed target, heart rate, blood pressure, temperature, sedation score",
      "Pain at rest and on cough; check analgesia has been given and whether an epidural or block is running (check leg strength and blood pressure before mobilising)",
      "Spine and other injuries cleared and mobility orders written after high-energy trauma",
      "Anticoagulant or antiplatelet use and venous thromboembolism prophylaxis status"
    ],
    stopCriteria: [
      "Sudden or worsening breathlessness, new chest pain or absent breath sounds: stop, sit the person up and call the medical emergency team (clinical convention; follow local policy)",
      "SpO2 below the prescribed target that does not recover with rest, or a rising oxygen requirement (clinical convention; follow local policy)",
      "Rising respiratory or heart rate, falling blood pressure, new confusion or drowsiness: escalate using the early warning score (clinical convention; follow local policy)",
      "Haemoptysis, a sudden change in chest wall movement, or spreading subcutaneous emphysema: stop and get urgent medical review"
    ],
    precautions: [
      "No percussion, vibrations or manipulation over fractured ribs; no manual hyperinflation without medical clearance (clinical convention; follow local policy)",
      "No rib belts, binders or tight strapping, which restrict breathing (clinical convention)",
      "Undrained pneumothorax: no positive pressure devices, including NIV, CPAP, IPPB and PEP (clinical convention; follow local policy)",
      "Avoid lifting or pulling on the arm of the injured side in transfers",
      "Chest drain: keep below chest level, do not clamp, check connections before and after moving (clinical convention; follow local policy)"
    ]
  },

  references: [
    { id: "r1", citation: "Battle CE, Hutchings H, Evans PA. Risk factors that predict mortality in patients with blunt chest wall trauma: a systematic review and meta-analysis. Injury. 2012;43(1):8-17.", pmid: "21256488", doi: "10.1016/j.injury.2011.01.004", type: "meta-analysis", year: 2012 },
    { id: "r2", citation: "Émond M, Guimont C, Chauny JM, et al. Clinical prediction rule for delayed hemothorax after minor thoracic injury: a multicentre derivation and validation study. CMAJ Open. 2017;5(2):E444-E453.", pmid: "28611156", doi: "10.9778/cmajo.20160096", type: "cohort", year: 2017 },
    { id: "r3", citation: "Misthos P, Kakaris S, Sepsas E, et al. A prospective analysis of occult pneumothorax, delayed pneumothorax and delayed hemothorax after minor blunt thoracic trauma. Eur J Cardiothorac Surg. 2004;25(5):859-64.", pmid: "15082295", doi: "10.1016/j.ejcts.2004.01.044", type: "cohort", year: 2004 },
    { id: "r4", citation: "Émond M, Sirois MJ, Guimont C, et al. Functional impact of a minor thoracic injury: an investigation of age, delayed hemothorax, and rib fracture effects. Ann Surg. 2015;262(6):1115-22.", pmid: "25243544", doi: "10.1097/SLA.0000000000000952", type: "cohort", year: 2015 },
    { id: "r5", citation: "Mukherjee K, Schubl SD, Tominaga G, et al. Non-surgical management and analgesia strategies for older adults with multiple rib fractures: a systematic review, meta-analysis, and joint practice management guideline from the Eastern Association for the Surgery of Trauma and the Chest Wall Injury Society. J Trauma Acute Care Surg. 2023;94(3):398-407.", pmid: "36730672", doi: "10.1097/TA.0000000000003830", type: "clinical-practice-guideline", year: 2023 },
    { id: "r6", citation: "Battle C, Hutchings HA, Driscoll T, et al. A multicentre randomised feasibility STUdy evaluating the impact of a prognostic model for Management of BLunt chest wall trauma patients: STUMBL Trial. BMJ Open. 2019;9(7):e029187.", pmid: "31350248", doi: "10.1136/bmjopen-2019-029187", type: "rct", year: 2019 },
    { id: "r7", citation: "Battle C, Hayward S, Eggert S, et al. Comparison of the use of lung ultrasound and chest radiography in the diagnosis of rib fractures: a systematic review. Emerg Med J. 2019;36(3):185-190.", pmid: "30470688", doi: "10.1136/emermed-2017-207416", type: "systematic-review", year: 2019 },
    { id: "r8", citation: "Galvagno SM, Smith CE, Varon AJ, et al. Pain management for blunt thoracic trauma: a joint practice management guideline from the Eastern Association for the Surgery of Trauma and Trauma Anesthesiology Society. J Trauma Acute Care Surg. 2016;81(5):936-951.", pmid: "27533913", doi: "10.1097/TA.0000000000001209", type: "clinical-practice-guideline", year: 2016 },
    { id: "r9", citation: "Pieracci FM, Leasia K, Bauman Z, et al. A multicenter, prospective, controlled clinical trial of surgical stabilization of rib fractures in patients with severe, nonflail fracture patterns (Chest Wall Injury Society NONFLAIL). J Trauma Acute Care Surg. 2020;88(2):249-257.", pmid: "31804414", doi: "10.1097/TA.0000000000002559", type: "cohort", year: 2020 },
    { id: "r10", citation: "Meyer DE, Harvin JA, Vincent L, et al. Randomized controlled trial of surgical rib fixation to nonoperative management in severe chest wall injury. Ann Surg. 2023;278(3):357-365.", pmid: "37317861", doi: "10.1097/SLA.0000000000005950", type: "rct", year: 2023 },
    { id: "r11", citation: "Dehghan N, McGraw-Heinrich J, Schemitsch C, et al. Operative treatment of flail chest injuries does not reduce pain or in-hospital opioid requirements: results from a multicenter randomized controlled trial. J Bone Joint Surg Am. 2025;107(9):928-935.", pmid: "40053576", doi: "10.2106/JBJS.24.01099", type: "rct", year: 2025 },
    { id: "r12", citation: "Sermonesi G, Bertelli R, Pieracci FM, et al. Surgical stabilization of rib fractures (SSRF): the WSES and CWIS position paper. World J Emerg Surg. 2024;19(1):33.", pmid: "39425134", doi: "10.1186/s13017-024-00559-2", type: "consensus-statement", year: 2024 }
  ],

  animation: {
    title: "How a rib fracture affects breathing",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "anterior", environment: "home",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 1.4, pose: "trip", ease: "in" },
          { t: 2.8, pose: "fall-sideways", ease: "in" },
          { t: 4.2, pose: "fall-sideways" },
          { t: 6, pose: "fall-sideways" }
        ],
        impacts: [{ t: 2.8, at: "chest" }],
        highlights: [{ t: [2.8, 6], at: "chest" }],
        forces: [{ t: [2.8, 4.2], at: "chest", dir: "up", label: "Impact on ribs" }],
        slowmo: [{ t: [2.2, 3.2], rate: 0.4 }],
        captions: [
          { t: 0, text: "An older adult trips at home." },
          { t: 2.6, text: "The side of the chest hits the ground and the ribs are compressed." },
          { t: 4.4, text: "Breathing and coughing now hurt." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.4, to: "chest", captions: [{ t: 0, text: "Looking at the chest wall from the side." }] },
      {
        type: "closeup", label: "Inside the chest", duration: 10, scene: "thorax-ribs",
        actions: [
          { t: 0, do: "pulse", target: "rib7", at: 0.82, dur: 0.2 },
          { t: 0, do: "label", target: "rib7", text: "Rib 7" },
          { t: 0.2, do: "camera", at: "rib7Lateral", zoom: 1.2, dur: 1 },
          { t: 1, do: "arrow", at: "rib7Lateral", dir: "medial", label: "Impact", hold: 2 },
          { t: 2, do: "fracture", target: "rib7", pattern: "oblique", at: "rib7Lateral" },
          { t: 2, do: "impact", at: "rib7Lateral" },
          { t: 3, do: "pain", at: "rib7Lateral", hold: 2.4 },
          { t: 4, do: "spasm", target: "intercostals" },
          { t: 4.2, do: "label", target: "intercostals", at: "rib7Lateral", text: "Guarding" },
          { t: 5.8, do: "fade", target: "intercostals", to: 0.3 },
          { t: 6, do: "bleed", target: "pleura" },
          { t: 6.2, do: "label", target: "intercostals", at: "rib7Lateral", text: "Possible blood or air" }
        ],
        captions: [
          { t: 0, text: "The ribs protect the lungs and move with every breath." },
          { t: 2, text: "The rib breaks and the bone ends can shift." },
          { t: 4, text: "Pain makes the muscles guard, so breaths become shallow." },
          { t: 6, text: "Blood or air can collect around the lung, sometimes days later." },
          { t: 8.5, text: "Most ribs heal without surgery." }
        ]
      },
      {
        type: "micro", label: "Bone healing", duration: 9, tissue: "bone-fracture",
        stages: [
          { t: 0, stage: "fracture" }, { t: 1.6, stage: "haematoma" }, { t: 3.2, stage: "inflammation" },
          { t: 4.8, stage: "soft-callus" }, { t: 6.4, stage: "hard-callus" }, { t: 7.8, stage: "remodelling" }
        ],
        captions: [
          { t: 0, text: "The break disrupts bone and its blood vessels." },
          { t: 1.6, text: "A clot forms and inflammatory cells arrive." },
          { t: 4.8, text: "Soft callus bridges the gap even as you breathe." },
          { t: 6.4, text: "Bone replaces it and remodels over months." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C12" }
};
