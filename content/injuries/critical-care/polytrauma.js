export default {
  id: "polytrauma",
  name: "Major trauma (polytrauma)",
  shortName: "Major trauma",
  aka: ["polytrauma", "multiple trauma", "multi-trauma", "major trauma", "multiply injured patient", "high-energy trauma"],
  region: "critical-care",
  tissues: ["multiple", "bone", "muscle"],
  onset: "acute",
  mechanismType: ["collision", "fall", "contact"],
  populations: ["young adults after road crashes", "older adults after falls", "workers after crush or fall injuries", "motorcyclists and cyclists", "people injured by violence or self-harm"],
  sports: ["motorcycling", "cycling", "horse riding", "skiing", "motor sport"],
  urgency: "emergency",
  summary: "Several significant injuries at once, often with shock or other physiological threat. Physiotherapy checks orders, watches for missed or new problems, protects breathing and mobilises early with the team.",
  keyFacts: [
    { label: "Definition", value: "Berlin definition: AIS 3 or more in at least two body regions plus one or more physiological derangements [r1]" },
    { label: "Return to work", value: "In one Victorian registry cohort, 51.6% returned early and stayed; 19.7% did not return over 4 years [r2]" },
    { label: "Key check", value: "Tertiary survey finds injuries missed at first assessment [r3]" },
    { label: "Typical recovery", value: "Months to years, set by the worst injuries, especially brain, spine, pelvis and limbs" },
    { label: "Imaging", value: "Trauma CT and plain films, repeated or added as new symptoms appear" }
  ],
  overview: "Call emergency services for any suspected major trauma. On the ward, treat any new breathlessness, confusion, severe or rising limb pain, or falling blood pressure as an emergency.\n\nPolytrauma means significant injuries in more than one body region with a risk to life. The international Berlin definition requires an Abbreviated Injury Scale score of 3 or more in two or more regions plus at least one of hypotension, low consciousness level, acidosis, coagulopathy or age 70 or more [r1]. Many trauma patients who need physiotherapy have serious injuries without meeting this strict definition.\n\nCare moves from resuscitation and damage control, through definitive surgery, to rehabilitation. Physiotherapy focuses on lungs, safe movement within restrictions, detecting new problems and planning recovery [r4].",

  epidemiology: {
    text: "The population is mixed. Road crashes and falls are common causes, with older people increasingly injured by low-height falls (clinical convention). Recovery of work is often slow or incomplete: in a population-based registry of 1086 working-age people, slightly more than half had early sustained return to work, and manual work, motor vehicle crashes, older age and compensation were linked with poorer patterns [r2].",
    riskFactors: {
      intrinsic: ["Older age (70 or more counts as a physiological risk factor in the Berlin definition [r1]) and frailty", "Alcohol or drug use (modifiable)", "Osteoporosis, anticoagulation and existing disease"],
      extrinsic: ["High-speed road crashes, motorcycles and pedestrian injuries", "Falls from height, work and farm injuries (modifiable with safety systems)", "Violence and deliberate self-harm"]
    }
  },

  mechanism: {
    summary: "High energy transfers to several body regions at once, or one event causes a chain of injuries. Bleeding, hypoxia and tissue damage then drive inflammation and organ stress.",
    sequence: [
      "A crash, fall or crush applies energy to the body.",
      "Bone, organ, vessel and soft-tissue injuries occur together.",
      "Blood loss, chest injury or brain injury threaten circulation and oxygen supply.",
      "The trauma team resuscitates and imaging identifies injuries.",
      "Urgent operations control bleeding and contamination and stabilise fractures.",
      "Inflammation, immobility and pain affect the lungs, muscle and clotting over days."
    ],
    variants: [
      { name: "Blunt trauma", description: "Road crashes and falls; injuries may be hidden with little external wound." },
      { name: "Penetrating trauma", description: "Stab or gunshot wounds; organ and vessel injury along the track." },
      { name: "Crush", description: "Muscle injury with risk of compartment syndrome, kidney injury and high potassium." },
      { name: "Blast", description: "Primary pressure injury to lungs, gut and ears, plus fragments and burns." }
    ]
  },

  anatomy: {
    text: "Injury can involve the brain and spine, chest wall and lungs, abdominal organs, pelvis, long bones, vessels, nerves and skin. Limb muscles sit in tight fascial compartments where swelling can cut off blood flow.",
    structures: [
      { name: "Cervical and thoracolumbar spine", role: "Protects the spinal cord and roots" },
      { name: "Chest wall and lungs", role: "Ventilation, cough and gas exchange" },
      { name: "Pelvis and long bones", role: "Weight transfer and protection of vessels; sites of major blood loss" },
      { name: "Liver and spleen", role: "Solid organs at risk of bleeding after blunt abdominal or chest trauma" },
      { name: "Fascial compartments", role: "Contain muscle, nerve and vessels in fixed spaces" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Each injury has its own damage, and together they create a systemic load: blood loss, inflammation, clotting changes and pain. Fractures and soft-tissue injury bleed and swell. In a closed fascial compartment rising pressure compresses capillaries, muscle and nerve become ischaemic, and delay in fasciotomy is the most important factor in poor outcomes [r5].\n\nFat from marrow can enter the circulation after long-bone fracture. Fat embolism syndrome is uncommon, but classically causes breathing failure, neurological change and a petechial rash about 24–72 hours after the injury, and can start earlier or later [r6].",
    structures: [
      { name: "Fractured bones", effect: "Pain, bleeding, instability and possible fat release [r6]" },
      { name: "Chest wall", effect: "Rib fractures reduce deep breathing and cough, leading to chest complications [r7]" },
      { name: "Limb compartments", effect: "Swelling can cut off perfusion [r5]" },
      { name: "Brain and spinal cord", effect: "May add weakness, sensory loss, cognitive change and autonomic problems" }
    ],
    muscles: [
      { name: "Injured and surrounding muscles", effect: "Bruising, guarding, inhibition and sometimes necrosis" },
      { name: "Whole-body muscle", effect: "Rapid wasting with critical illness and bed rest" },
      { name: "Breathing muscles", effect: "Splinted by pain, with weak cough" },
      { name: "Compartment muscles", effect: "Ischaemic muscle can scar and contract if pressure is not released" }
    ],
    cellular: [
      { phase: "Haemorrhage and shock", timing: "First hours", description: "Blood loss and tissue injury reduce oxygen delivery and disturb clotting." },
      { phase: "Systemic inflammation", timing: "Days 0–7", description: "Inflammatory mediators increase capillary leak and can stress several organs." },
      { phase: "Catabolism and repair", timing: "Days to weeks", description: "Muscle is broken down to supply repair while fracture callus and wounds form." },
      { phase: "Remodelling", timing: "Weeks to years", description: "Bone and soft tissue remodel; scars, stiffness and heterotopic bone can develop." }
    ],
    systems: [
      { system: "Respiratory", effect: "Atelectasis, pneumonia, contusion and possible ARDS" },
      { system: "Vascular and haematological", effect: "Bleeding early, then a high risk of venous thromboembolism [r8]" },
      { system: "Nervous", effect: "Pain, brain injury, spinal cord or peripheral nerve injury" },
      { system: "Renal and metabolic", effect: "Kidney injury from shock or muscle breakdown" },
      { system: "Psychological", effect: "Acute stress, depression, anxiety and post-traumatic stress disorder are common after serious injury (clinical convention)" }
    ]
  },

  grading: {
    system: "Injury Severity Score (ISS) and the Berlin polytrauma definition",
    grades: [
      { grade: "Abbreviated Injury Scale", description: "Each injury is scored 1 (minor) to 6 (unsurvivable); ISS combines the worst regions (clinical convention)." },
      { grade: "Berlin polytrauma", description: "AIS 3 or more in two or more regions plus one of: systolic blood pressure 90 mmHg or less, GCS 8 or less, base excess −6.0 or less, INR 1.4 or more or PTT 40 s or more, or age 70 or more [r1]." }
    ]
  },

  timeframes: {
    summary: "Phases overlap and vary with the injury pattern. Fracture union, brain recovery and return to roles set the long course.",
    healing: [
      { phase: "Resuscitation and damage control", startDay: 0, endDay: 3, description: "Life-saving care and stabilisation (typical range)" },
      { phase: "Acute hospital care", startDay: 2, endDay: 30, description: "Definitive surgery, lung care and early mobilisation" },
      { phase: "Tissue and bone healing", startDay: 14, endDay: 120, description: "Callus and soft-tissue repair; weight-bearing per surgical order" },
      { phase: "Rehabilitation and participation", startDay: 14, endDay: 730, description: "Strength, function, work and psychological recovery" }
    ],
    milestones: [
      { label: "Tertiary survey", day: 1, note: "Often within the first day, and again once awake (clinical convention)" },
      { label: "Sitting out and standing", day: 3, note: "When orders and physiology allow (varies)" },
      { label: "Inpatient rehabilitation", day: 21, note: "Depends on injuries and home situation" },
      { label: "Work review", day: 180, note: "Many need longer or modified work [r2]" }
    ],
    returnToSport: "Not before fracture, organ, brain and spine clearance from the treating team. Driving and work depend on injuries and local licensing rules. Return to work is often delayed [r2]."
  },

  clinicalPresentation: {
    symptoms: ["Pain at several sites", "Breathlessness or painful breathing", "Weakness, numbness or dizziness", "Fatigue, poor sleep, distress or flashbacks"],
    signs: ["Wounds, bruising, swelling, deformity or external fixator", "Chest drains, lines, tracheostomy or drains", "Restricted movement from pain or orders", "Altered consciousness, delirium or agitation"]
  },

  assessment: {
    subjective: [
      "Mechanism, time, loss of consciousness and injuries found so far",
      "Operations, fixation, orders: weight-bearing, range, spine, chest and abdomen",
      "Pain at rest and movement, and analgesia timing",
      "New symptoms since admission (possible missed injury)",
      "Pre-injury function, home, work, driving, smoking and anticoagulants"
    ],
    observation: ["Observation chart, oxygen, work of breathing and sputum", "Alertness, delirium and behaviour", "Swelling, colour and dressings of each limb", "Lines, drains, fixators, braces and collars"],
    palpation: ["Chest expansion and surgical emphysema", "Compartment tension, calf tenderness and distal pulses, temperature and capillary refill", "Tenderness at joints not yet imaged"],
    rangeOfMotion: ["Only within surgical orders; screen uninjured joints for stiffness and unrecognised injury"],
    strength: ["Myotomes and MRC grades in uninjured and injured limbs within orders", "Cough strength"],
    neuro: ["Sensation and power against the documented baseline", "Peripheral nerve checks near fractures and fixators", "GCS, pupils and cognition if head injury"],
    functional: ["Bed mobility, transfers and gait within weight-bearing order", "Stairs and self-care before discharge"],
    specialTests: [
      { name: "Tertiary survey (with the medical team)", purpose: "Find injuries missed initially", procedure: "Repeat head-to-toe examination and review all imaging after stabilisation and again once awake.", positive: "New pain, deformity, weakness or tenderness: stop, do not load, report.", refs: ["r3"] },
      { name: "Compartment check", purpose: "Detect acute compartment syndrome", procedure: "Ask about pain out of proportion, then gently stretch distal muscles and check sensation, power and tension.", positive: "Rising pain, pain on passive stretch or new numbness: urgent surgical call. Do not wait for absent pulses (clinical convention).", refs: [] }
    ],
    clinicalRules: [{ name: "Spinal clearance", description: "Keep spinal precautions until each spinal region is documented as cleared or a fracture management plan is written. An EAST guideline conditionally supports collar removal in obtunded blunt trauma adults after a negative high-quality cervical CT [r9]; it does not clear the thoracic or lumbar spine. The decision belongs to the medical team." }],
    outcomeMeasures: [
      { name: "Glasgow Outcome Scale Extended", use: "Global recovery" },
      { name: "Functional Independence Measure or ward mobility score", use: "Inpatient function" },
      { name: "EQ-5D-5L", use: "Health-related quality of life" },
      { name: "Return to work or study", use: "Participation [r2]" }
    ],
    imaging: [
      { modality: "Trauma CT and plain X-ray", indication: "Acute assessment and new symptoms", findings: "Fractures, organ injury, bleeding, spine injury" },
      { modality: "MRI", indication: "Suspected ligament, cord or brain injury not explained by CT", findings: "Soft-tissue, cord and diffuse axonal injury" },
      { modality: "Ultrasound or CT angiography", indication: "Suspected DVT, PE or vascular injury", findings: "Thrombus or vessel injury" }
    ]
  },

  differentials: [
    { name: "Acute compartment syndrome", id: "acute-compartment-syndrome", distinguishing: "Severe, rising pain and pain on passive stretch in a tense limb: surgical emergency." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, tachycardia or desaturation." },
    { name: "Traumatic brain injury", id: "traumatic-brain-injury", distinguishing: "Altered behaviour, memory or headache may be a missed brain injury." },
    { name: "Pneumothorax or haemothorax", id: "pneumothorax", distinguishing: "Reduced breath sounds, breathlessness and pain." },
    { name: "Sepsis", id: "sepsis", distinguishing: "Fever, tachycardia, confusion or low blood pressure days after injury." },
    { name: "Delirium", id: "delirium", distinguishing: "Fluctuating attention; look for hypoxia, infection, pain, withdrawal and fat embolism." }
  ],

  redFlags: [
    "Unexplained desaturation, confusion or petechial rash after long-bone or pelvic fracture: possible fat embolism, call the rapid response team [r6].",
    "Pain out of proportion, pain on passive stretch, numbness or a tense limb: call the surgical team immediately; do not elevate above heart level or keep exercising (clinical convention).",
    "Sudden breathlessness, chest pain, haemoptysis or collapse: emergency response. New calf or arm swelling: hold exercise of that limb and get same-day medical review for DVT.",
    "Falling blood pressure, rising heart rate, new faintness, abdominal, flank or shoulder-tip pain or falling haemoglobin: possible ongoing or delayed bleeding (including spleen or liver); lay the person down and call for emergency help.",
    "New limb weakness, numbness or bladder or bowel change: assume spinal injury, keep still and escalate.",
    "Any new painful or swollen joint: possible missed injury; stop loading and report [r3]."
  ],

  management: {
    principles: "Read the plan and the orders before every session. Coordinate analgesia, surgery, nursing and therapy, set shared goals with the person, and mobilise as early as injuries and physiology allow. Screen for new problems every time.",
    medical: [
      { name: "Damage control and definitive surgery", description: "Haemorrhage control, fracture stabilisation and wound care; fasciotomy if compartment syndrome [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Venous thromboembolism prophylaxis", description: "Mechanical and drug prophylaxis timed to bleeding risk, following protocols such as the Western Trauma Association algorithm [r8].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r8"] },
      { name: "Multimodal and regional analgesia for rib injury", description: "A review found epidural analgesia improved pain relief and lung function compared with intravenous opioids in people with three or more rib fractures [r7]; other regional blocks are also used [r10]. Surgical fixation helps selected flail chest [r7].", evidence: "moderate", recommendation: "consider", refs: ["r7", "r10"] },
      { name: "Tertiary survey", description: "Structured repeat examination reduced missed injuries in observational pooled data [r3].", evidence: "limited", recommendation: "recommended", refs: ["r3"] }
    ],
    physio: [
      { name: "Early mobilisation within orders", description: "In a trauma and burns ICU cohort, an early mobility programme had no reported related adverse events and fewer airway, lung and vascular complications after adjustment, though design limits causal inference [r11]. Use consensus safety checks for ventilated patients [r12].", evidence: "limited", recommendation: "recommended", refs: ["r11", "r12"] },
      { name: "Chest physiotherapy in blunt chest injury", description: "Deep breathing, secretion clearance and mobility as part of a protocol with analgesia. An early activation protocol was linked with 4.8 percentage points less pneumonia in isolated blunt chest injury [r13].", evidence: "limited", recommendation: "recommended", refs: ["r13", "r10"] },
      { name: "Coordinated multidisciplinary rehabilitation", description: "Observational studies show improvement, but no trials were found and many did not return to pre-injury activity [r4].", evidence: "very-limited", recommendation: "recommended", refs: ["r4"] },
      { name: "Early weight-bearing after fixation", description: "Only when the surgeon orders it. In isolated ankle fracture, early weight-bearing probably improved function slightly; multi-trauma was excluded from that review [r14].", evidence: "limited", recommendation: "consider", refs: ["r14"] },
      { name: "Passive forceful stretching of injured or unstable limbs", description: "Do not force movement near fractures, repairs or grafts.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Explain the injuries, the restrictions and why each matters.",
      "Say when to call for help: new pain, numbness, breathlessness or swelling.",
      "Recovery is usually long; goals are reviewed often.",
      "Distress after trauma is common and help is available."
    ]
  },

  rehab: {
    overview: "Criteria-based, constrained by surgical orders. Uninjured parts are trained early. All doses are a common clinical convention.",
    stages: [
      {
        name: "Acute ward or ICU", timeframe: "First days",
        goals: ["Protect lungs", "Sit out safely", "Maintain range and strength in uninjured areas"],
        precautions: ["Spine uncleared: log roll only as ordered", "Follow weight-bearing and range orders", "Monitor compartments and observations"],
        exercises: [
          { name: "Deep breathing and supported cough", dosage: "5 breaths and 1–2 coughs hourly while awake", cues: "Hold a pillow over sore areas", figure: { pose: "ex-splint-cough" } },
          { name: "Ankle pumps", dosage: "10 each hour if permitted", figure: { pose: "ex-bed-ankle-pump" } },
          { name: "Quadriceps sets", dosage: "10 × 5 s, 3 times a day if permitted", figure: { pose: "ex-quad-set" } },
          { name: "Edge-of-bed sitting", dosage: "Build from 5 to 15 minutes, with help", figure: { pose: "bed-edge" } }
        ],
        progressionCriteria: ["Stable observations and pain controlled", "Spine cleared or orders permit upright activity", "Tolerates sitting out"]
      },
      {
        name: "Mobilise and discharge planning", timeframe: "Acute ward, then inpatient rehab",
        goals: ["Transfer and walk within orders", "Manage self-care", "Plan home"],
        precautions: ["Weight-bearing status for every limb", "Upper limb injury may rule out crutches or frame"],
        exercises: [
          { name: "Transfers", dosage: "3–5 practices, 2 times a day", figure: { pose: "sit-to-stand" } },
          { name: "Gait with aid", dosage: "Short walks 2–4 times a day, RPE 3–4 out of 10", figure: { pose: "frame-walk-r", props: ["walking-frame"] } },
          { name: "Uninjured limb strength", dosage: "3 × 10, 3 days a week", figure: { pose: "ex-knee-extension" } },
          { name: "Shoulder range", dosage: "10 reps, 2 times a day if permitted", figure: { pose: "ex-pendulum" } }
        ],
        progressionCriteria: ["Safe transfers and gait with agreed aid", "Home plan and equipment ready", "Understands restrictions and warning signs"]
      },
      {
        name: "Outpatient strength and function", timeframe: "Weeks 6 onward as healing allows",
        goals: ["Progress load after surgical clearance", "Restore walking and daily roles"],
        precautions: ["Progress weight-bearing only with written clearance", "Watch for heterotopic ossification and new pain"],
        exercises: [
          { name: "Sit-to-stand and squat", dosage: "3 × 8–12, 2–3 times a week", figure: { pose: "ex-squat" } },
          { name: "Step-ups", dosage: "3 × 8 each leg", figure: { pose: "ex-step-up", props: ["step"] } },
          { name: "Cycling", dosage: "15–30 minutes, RPE 3–5", figure: { pose: "ex-static-cycle", props: ["static-cycle"] } },
          { name: "Balance", dosage: "3 × 30 s each leg, most days", figure: { pose: "ex-single-leg-balance" } }
        ],
        progressionCriteria: ["Fracture union and clearance", "Walks community distances", "Strength approaching the other side"]
      },
      {
        name: "Return to work, sport and life", timeframe: "Months to years",
        goals: ["Match tasks to real demands", "Self-manage"],
        precautions: ["Medical clearance for contact sport or heavy work"],
        exercises: [
          { name: "Loaded carries", dosage: "4 × 20–40 m, 2 times a week", figure: { pose: "ex-farmer-carry" } },
          { name: "Split squats or lunges", dosage: "3 × 8 each side", figure: { pose: "ex-split-squat" } },
          { name: "Work or sport task circuit", dosage: "20–40 minutes, 2–3 times a week" }
        ],
        progressionCriteria: ["Meets task demands without flare", "Psychological readiness reviewed"]
      }
    ]
  },

  returnToSport: { criteria: ["Surgical and medical clearance for every injury", "Strength, range and endurance meet task demands", "Cognition and mood suit driving or sport"], tests: ["Gait speed or 6-minute walk", "Limb strength comparison", "Task simulation"] },
  prognosis: "Depends on injury severity, age, brain and spinal injury, and social factors. Return to work is often delayed or lost [r2], and many people do not resume their previous level of activity [r4]. Pain and psychological distress can persist.",
  prevention: ["Road safety, seatbelts and helmets", "Falls prevention in older people", "Workplace fall and machinery safety", "Alcohol and drug harm reduction"],
  clinicalPearls: ["Check the latest order, not yesterday's handover.", "New pain during rehabilitation is a missed injury until proven otherwise [r3].", "A splinted chest needs analgesia timed before physiotherapy.", "Look at every limb: the fractured one hides problems in the quiet one."],
  related: ["acute-compartment-syndrome", "traumatic-brain-injury", "spinal-cord-injury", "rib-fracture", "post-intensive-care-syndrome", "icu-acquired-weakness"],

  safety: {
    beforeTreatment: [
      "Current orders for spine clearance, weight-bearing per limb, range limits, braces, chest and abdomen",
      "Observations, haemoglobin, oxygen need, and analgesia effect",
      "Tertiary survey done and any new symptoms since last session",
      "VTE prophylaxis status and any confirmed DVT or PE; drains, chest drain, lines and external fixator",
      "Neurovascular status and compartment tension of injured limbs"
    ],
    stopCriteria: [
      "SpO2 below the prescribed target or below 90%, marked rise in work of breathing, or haemoptysis: stop and escalate (clinical convention; follow local policy)",
      "New calf, thigh or arm swelling or pain suggesting DVT: stop exercising that limb until reviewed (follow local policy)",
      "Fall in blood pressure, new arrhythmia, faint or new bleeding, or chest drain output change: stop and call nurse or doctor (clinical convention)",
      "Disproportionate or rising limb pain, pain on passive stretch or new numbness: stop and call the surgical team at once",
      "New confusion, agitation, headache with vomiting or neurological change: stop and escalate",
      "New joint pain, deformity or inability to bear permitted weight"
    ],
    precautions: [
      "Uncleared spine: no unsupported sitting or rotation; maintain precautions until documented clearance",
      "Never exceed weight-bearing or range orders; ask if unclear",
      "Do not perform percussion or manual techniques over unstable ribs, flail segment or unstable fracture",
      "Pelvic and acetabular fractures, open abdomen and vascular repair need team-specific rules",
      "Do not remove traction, fixator, collar, brace or splint without authority",
      "Base of skull or facial fracture: no nasal suction, nasal airway or positive-pressure devices unless the medical team clears them (clinical convention)",
      "Head injury: check blood pressure and intracranial pressure limits and anticoagulant plan before positioning or coughing work (clinical convention)",
      "No positive-pressure lung techniques with an undrained pneumothorax; keep chest drains upright, below chest level and unclamped during mobility (clinical convention)"
    ]
  },

  references: [
    { id: "r1", citation: "Pape HC, Lefering R, Butcher N, et al. The definition of polytrauma revisited: an international consensus process and proposal of the new 'Berlin definition'. J Trauma Acute Care Surg. 2014;77(5):780-786.", pmid: "25494433", doi: "10.1097/TA.0000000000000453", type: "consensus-statement", year: 2014 },
    { id: "r2", citation: "Collie A, Simpson PM, Cameron PA, et al. Patterns and predictors of return to work after major trauma: a prospective, population-based registry study. Ann Surg. 2019;269(5):972-978.", pmid: "29342014", doi: "10.1097/SLA.0000000000002666", type: "cohort", year: 2019 },
    { id: "r3", citation: "Hajibandeh S, Hajibandeh S, Idehen N. Meta-analysis of the effect of tertiary survey on missed injury rate in trauma patients. Injury. 2015;46(12):2474-2482.", pmid: "26517956", doi: "10.1016/j.injury.2015.09.019", type: "meta-analysis", year: 2015 },
    { id: "r4", citation: "Khan F, Amatya B, Hoffman K. Systematic review of multidisciplinary rehabilitation in patients with multiple trauma. Br J Surg. 2012;99 Suppl 1:88-96.", pmid: "22441861", doi: "10.1002/bjs.7776", type: "systematic-review", year: 2012 },
    { id: "r5", citation: "Schmidt AH. Acute compartment syndrome. Injury. 2017;48 Suppl 1:S22-S25.", pmid: "28449851", doi: "10.1016/j.injury.2017.04.024", type: "narrative-review", year: 2017 },
    { id: "r6", citation: "Morales-Vidal SG. Neurologic complications of fat embolism syndrome. Curr Neurol Neurosci Rep. 2019;19(3):14.", pmid: "30788612", doi: "10.1007/s11910-019-0928-9", type: "narrative-review", year: 2019 },
    { id: "r7", citation: "Unsworth A, Curtis K, Asha SE. Treatments for blunt chest trauma and their impact on patient outcomes and health service delivery. Scand J Trauma Resusc Emerg Med. 2015;23:17.", pmid: "25887859", doi: "10.1186/s13049-015-0091-5", type: "narrative-review", year: 2015 },
    { id: "r8", citation: "Ley EJ, Brown CVR, Moore EE, et al. Updated guidelines to reduce venous thromboembolism in trauma patients: a Western Trauma Association critical decisions algorithm. J Trauma Acute Care Surg. 2020;89(5):971-981.", pmid: "32590563", doi: "10.1097/TA.0000000000002830", type: "clinical-practice-guideline", year: 2020 },
    { id: "r9", citation: "Patel MB, Humble SS, Cullinane DC, et al. Cervical spine collar clearance in the obtunded adult blunt trauma patient: a systematic review and practice management guideline from the Eastern Association for the Surgery of Trauma. J Trauma Acute Care Surg. 2015;78(2):430-441.", pmid: "25757133", doi: "10.1097/TA.0000000000000503", type: "clinical-practice-guideline", year: 2015 },
    { id: "r10", citation: "Kourouche S, Buckley T, Munroe B, et al. Development of a blunt chest injury care bundle: an integrative review. Injury. 2018;49(6):1008-1023.", pmid: "29655592", doi: "10.1016/j.injury.2018.03.037", type: "systematic-review", year: 2018 },
    { id: "r11", citation: "Clark DE, Lowman JD, Griffin RL, et al. Effectiveness of an early mobilization protocol in a trauma and burns intensive care unit: a retrospective cohort study. Phys Ther. 2013;93(2):186-196.", pmid: "22879442", doi: "10.2522/ptj.20110417", type: "cohort", year: 2013 },
    { id: "r12", citation: "Hodgson CL, Stiller K, Needham DM, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18(6):658.", pmid: "25475522", doi: "10.1186/s13054-014-0658-y", type: "consensus-statement", year: 2014 },
    { id: "r13", citation: "Curtis K, Asha SE, Unsworth A, et al. ChIP: an early activation protocol for isolated blunt chest injury improves outcomes, a retrospective cohort study. Australas Emerg Nurs J. 2016;19(3):127-132.", pmid: "27448460", doi: "10.1016/j.aenj.2016.06.002", type: "cohort", year: 2016 },
    { id: "r14", citation: "Lewis SR, Pritchard MW, Parker R, et al. Rehabilitation for ankle fractures in adults. Cochrane Database Syst Rev. 2024;9(9):CD005595.", pmid: "39312389", doi: "10.1002/14651858.CD005595.pub4", type: "systematic-review", year: 2024 }
  ],

  animation: {
    title: "How a high-energy injury harms the body",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "anterior", environment: "road",
        actors: [{ id: "patient", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 1.8, pose: "stand" },
          { t: 2.8, pose: "fall-sideways", ease: "in" },
          { t: 5.8, pose: "fall-sideways" }
        ],
        impacts: [{ t: 2.8, at: "thighR" }],
        highlights: [{ t: [3, 6], at: "thighR" }, { t: [3.6, 6], at: "chest" }],
        captions: [
          { t: 0, text: "A crash or fall can injure several body regions at once." },
          { t: 2.8, text: "Bleeding, broken bones and chest injury can all threaten life." },
          { t: 4.6, text: "Keep still and call for emergency help." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "thighR", captions: [{ t: 0, text: "One of the injured regions: the thigh." }] },
      {
        type: "closeup", label: "Broken femur", duration: 9, scene: "thigh-anterior",
        actions: [
          { t: 0, do: "fade", target: "rectusFemoris", to: 0.4, dur: 0.6 },
          { t: 0, do: "fade", target: "vastusLateralis", to: 0.5, dur: 0.6 },
          { t: 0, do: "fade", target: "vastusMedialis", to: 0.5, dur: 0.6 },
          { t: 0, do: "fade", target: "vastusIntermedius", to: 0.4, dur: 0.6 },
          { t: 0, do: "fade", target: "rfCentralTendon", to: 0, dur: 0.1 },
          { t: 0.2, do: "highlight", target: "femur" },
          { t: 0.4, do: "camera", at: "anterolateralThigh", zoom: 1.25, dur: 1 },
          { t: 1.2, do: "fracture", target: "femur", pattern: "comminuted", at: "femurShaftMid", displaced: true },
          { t: 1.6, do: "label", target: "femur", text: "Broken shaft" },
          { t: 1.6, do: "unhighlight", target: "femur" },
          { t: 2.8, do: "haematoma", target: "vastusLateralis", at: 0.6 },
          { t: 4.2, do: "swell", target: "vastusLateralis", amount: 0.6 },
          { t: 4.2, do: "swell", target: "vastusMedialis", amount: 0.6 },
          { t: 4.6, do: "label", target: "vastusLateralis", at: "anterolateralThigh", text: "Swelling and bleeding" }
        ],
        captions: [
          { t: 0, text: "The femur carries body weight from hip to knee." },
          { t: 1.2, text: "High energy can break it into several pieces." },
          { t: 2.8, text: "The break bleeds into the surrounding muscle." },
          { t: 4.6, text: "Watch for rising pain, numbness, breathlessness or confusion." }
        ]
      },
      {
        type: "micro", label: "Bone healing", duration: 9, tissue: "bone-fracture",
        stages: [
          { t: 0, stage: "fracture" }, { t: 1.4, stage: "haematoma" }, { t: 3, stage: "inflammation" },
          { t: 4.6, stage: "soft-callus" }, { t: 6.2, stage: "hard-callus" }, { t: 7.6, stage: "remodelling" }
        ],
        captions: [
          { t: 0, text: "The bone is broken across." },
          { t: 1.4, text: "A clot forms between the ends." },
          { t: 3, text: "Inflammatory cells arrive and clear debris." },
          { t: 4.6, text: "Soft callus bridges the gap." },
          { t: 6.2, text: "Hard bone replaces it, guided by surgical stability." },
          { t: 7.6, text: "Remodelling continues as load is safely restored." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H2" }
};
