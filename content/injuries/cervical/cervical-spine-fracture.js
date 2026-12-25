export default {
  id: "cervical-spine-fracture",
  name: "Cervical spine fracture",
  shortName: "C-spine fracture",
  aka: ["broken neck", "neck fracture", "c-spine fracture", "odontoid fracture", "dens peg fracture", "cervical vertebral fracture", "hangman fracture"],
  region: "cervical",
  tissues: ["bone", "ligament", "spinal-cord"],
  onset: "acute",
  mechanismType: ["fall", "collision", "contact", "compression"],
  populations: ["older adults after a low fall", "road trauma patients", "divers and collision-sport athletes", "people with stiff (ankylosed) or osteoporotic spines"],
  sports: ["diving", "rugby", "australian football", "equestrian", "cycling", "skiing", "gymnastics"],
  urgency: "emergency",
  summary: "A break of one or more neck vertebrae, often from a fall or road crash. Any suspected case needs spinal motion restriction and emergency assessment because the spinal cord and vertebral arteries are at risk.",
  keyFacts: [
    { label: "Emergency", value: "Suspected neck fracture: keep still, restrict motion, call an ambulance" },
    { label: "Clearance rule", value: "Canadian C-spine rule 99.4% sensitive in alert, stable adults in one cohort" },
    { label: "Imaging", value: "CT first; MRI for cord, disc or ligament; CT angiography if vascular injury possible" },
    { label: "Common in older adults", value: "Odontoid (C2 peg) fracture after a low fall" },
    { label: "Physio", value: "Only within the surgeon's written stability and immobilisation orders" }
  ],
  overview: "Cervical spine fractures range from stable chips of bone to unstable injuries that can damage the spinal cord. In alert, stable adults after trauma, the Canadian C-spine rule helps decide who needs imaging and was more accurate than the NEXUS criteria [r1,r2]. Anyone who does not meet clearance criteria is treated as injured until imaging and a responsible clinician say otherwise.\n\nManagement is collar, halo or surgery depending on fracture type, stability, neurology and patient fitness. Physiotherapy follows the written orders: protect the spine, prevent pneumonia, pressure injury and deconditioning, monitor neurology, and later restore movement and strength.",

  epidemiology: {
    text: "Two main groups are seen: younger people after high-energy trauma and older people after low-level falls. In one series of 112 patients aged 75 and over with isolated odontoid peg fractures, 88.4% followed a fall from under 6 feet and 22.3% died during treatment [r3].",
    riskFactors: {
      intrinsic: ["Older age and frailty [r3]", "Osteoporosis", "Ankylosing spondylitis or diffuse idiopathic skeletal hyperostosis (stiff spine that breaks more easily)", "Impaired balance or vision"],
      extrinsic: ["Falls (modifiable) [r3]", "Road collisions", "Diving into shallow water (modifiable)", "Collision and high-velocity sport; scrum and tackle technique (modifiable)"]
    }
  },

  mechanism: {
    summary: "Force to the head is transmitted into the neck. Axial loading with slight flexion causes burst fractures, flexion with rotation causes dislocations and facet fractures, and hyperextension in a face-first fall can fracture C2 or injure the cord in a narrowed canal.",
    sequence: [
      "The head hits the ground, water or an object, or the trunk decelerates and the head keeps moving.",
      "The neck is forced into flexion, extension, rotation or compression.",
      "Load exceeds bone or ligament strength, often at C2 or C5–C7.",
      "Fragments or a slipped vertebra may narrow the canal or foramen.",
      "Vertebral arteries running through the transverse processes can be injured.",
      "Neck pain, spasm and sometimes neurological loss follow."
    ],
    variants: [
      { name: "Odontoid (dens) fracture", description: "Often an older person's forward fall; the neck extends as the face strikes." },
      { name: "Atlas (Jefferson) and axis (hangman) fractures", description: "Axial load or hyperextension with traction on the upper neck." },
      { name: "Subaxial compression, burst and flexion-teardrop", description: "Axial loading, for example a dive or spear tackle." },
      { name: "Facet fracture-dislocation", description: "Flexion with distraction or rotation; unstable with nerve or cord risk." },
      { name: "Central cord injury without major fracture", description: "Hyperextension in a stenotic neck, often older adults." }
    ]
  },

  anatomy: {
    text: "Seven cervical vertebrae protect the cord and support the head. The atlas and axis are specialised for nodding and rotation, held by the transverse ligament around the dens. Below C2, discs, facet joints and the posterior ligaments give stability. The vertebral arteries usually pass through the transverse foramina of C6 to C1.",
    structures: [
      { name: "Atlas (C1) and axis (C2)", role: "Head rotation and nodding" },
      { name: "Dens and transverse ligament", role: "Control C1–C2 movement and protect the cord" },
      { name: "Subaxial vertebral bodies", role: "Load bearing" },
      { name: "Facet joints and posterior ligament complex", role: "Resist flexion, translation and rotation" },
      { name: "Spinal cord and nerve roots", role: "Motor, sensory and autonomic function, including breathing (C3–C5)" },
      { name: "Vertebral arteries", role: "Supply the brainstem and cerebellum" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Bone fails in compression, tension, shear or rotation. Stability depends on what else is torn: as a general principle, a compression fracture with intact ligaments may be stable, while failure of the posterior tension band or translation between vertebrae is usually unstable. These morphology patterns form the basis of the AOSpine classification [r4].\n\nSecondary injury matters: ongoing movement, swelling, low blood pressure and low oxygen can worsen cord damage. Vertebral or carotid artery injury can cause stroke; cervical spine fracture was one of the strongest predictors of blunt cerebrovascular injury in a universal-screening study [r5].",
    structures: [
      { name: "Vertebrae", effect: "Fracture, comminution or facet disruption" },
      { name: "Discs and ligaments", effect: "Rupture producing instability" },
      { name: "Spinal cord and roots", effect: "Compression, contusion or transection" },
      { name: "Vertebral arteries", effect: "Dissection or occlusion with stroke risk [r5]" },
      { name: "Oesophagus, airway and head", effect: "Prevertebral swelling, dysphagia; associated head injury" }
    ],
    muscles: [
      { name: "Deep neck flexors and extensors", effect: "Inhibition and wasting during immobilisation" },
      { name: "Superficial neck and scapular muscles", effect: "Protective spasm, then stiffness" },
      { name: "Respiratory muscles", effect: "Weakness with C3–C5 cord injury" },
      { name: "Limbs", effect: "Weakness or spasticity if the cord is injured" }
    ],
    cellular: [
      { phase: "Haematoma and inflammation", timing: "0–7 days", description: "Bleeding and swelling; cord oedema can evolve in the first days." },
      { phase: "Repair", timing: "Weeks 1–8", description: "Callus forms; ligament heals with scar." },
      { phase: "Remodelling", timing: "Months", description: "Bone consolidates; some fractures form a fibrous union, especially in older people [r3]." }
    ],
    systems: [
      { system: "Nervous", effect: "Cord or root injury, autonomic disturbance" },
      { system: "Cardiovascular", effect: "Neurogenic shock with high cord injury; vertebral artery injury" },
      { system: "Respiratory", effect: "Reduced cough, pneumonia, aspiration" },
      { system: "Skin and digestive", effect: "Pressure injury and dysphagia with immobilisation [r6]" },
      { system: "Psychological", effect: "Fear, poor sleep, distress" }
    ]
  },

  grading: {
    system: "AOSpine subaxial cervical spine injury classification (C3–C7)",
    grades: [
      { grade: "Type A", description: "Compression injuries [r4]" },
      { grade: "Type B", description: "Tension band injuries [r4]" },
      { grade: "Type C", description: "Translational injuries; facet injuries, neurology and patient modifiers are recorded separately [r4]" }
    ]
  },

  timeframes: {
    summary: "Immobilisation usually lasts about 6–12 weeks or longer, set by the treating surgeon with imaging (clinical convention). Older patients may end in a stable fibrous union [r3,r7].",
    healing: [
      { phase: "Acute protection", startDay: 0, endDay: 14, description: "Stabilise, monitor neurology and lungs." },
      { phase: "Bone and soft tissue repair", startDay: 14, endDay: 84, description: "Collar or halo wear, surveillance imaging." },
      { phase: "Weaning and rehabilitation", startDay: 84, endDay: 180, description: "Restore range, strength and function once cleared." },
      { phase: "Remodelling", startDay: 180, endDay: 365, description: "Return to higher loads." }
    ],
    milestones: [
      { label: "Mobilise out of bed", day: 2, note: "Only once stability is confirmed and orders written (clinical convention)" },
      { label: "Review imaging and orthosis", day: 42, note: "Surgeon-led (clinical convention)" },
      { label: "Orthosis weaning", day: 84, note: "If healing adequate (clinical convention)" },
      { label: "Return to sport decision", day: 270, note: "Specialist clearance (clinical convention)" }
    ],
    returnToSport: "Specialist clearance after union, full pain-free range and normal neurology; some injuries, especially after fusion or cord injury, preclude collision sport (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Neck pain after trauma, often midline", "Headache or occipital pain", "Arm or leg numbness, tingling or weakness", "Difficulty swallowing or voice change", "Older people may report little pain after a small fall"],
    signs: ["Midline cervical tenderness", "Muscle spasm and unwillingness to move", "Neurological deficit", "Head or face bruising", "Holding the head with the hands"]
  },

  assessment: {
    subjective: [
      "Mechanism: height, speed, diving, head strike",
      "Neurological symptoms since the event, even if resolved",
      "Age, stiff spine disease, osteoporosis, anticoagulants",
      "Swallowing, voice, breathing and dizziness",
      "Baseline function, living situation and falls history"
    ],
    observation: ["Head position, bruising, breathing pattern", "Orthosis fit and skin, or halo pin sites", "Mental state and alertness"],
    palpation: ["Midline tenderness only within clearance protocol", "Surgical wound if operated"],
    rangeOfMotion: ["Do not test active neck movement before clearance", "After clearance for movement, measure rotation, flexion and extension within orders", "Shoulder range within limits"],
    strength: ["Upper and lower limb myotomes (MRC scale) at every session in the acute phase", "Grip and sit-to-stand"],
    neuro: ["Dermatomes, reflexes, plantar response", "Neurological level with the ISNCSCI if cord injury is suspected", "Cranial nerve screen if head or artery injury is possible"],
    functional: ["Log roll and bed mobility", "Sitting balance, transfers and gait with the orthosis", "Self-care, eating and drinking"],
    specialTests: [
      { name: "Canadian C-spine rule", purpose: "Decide whether an alert, stable trauma patient needs imaging", procedure: "For adults with blunt head or neck trauma, GCS 15 and stable vital signs, applied by a clinician trained and authorised to do so. 1: age 65 or over, dangerous mechanism or limb paraesthesiae mandates imaging. 2: range is tested only if a low-risk factor is present (simple rear-end collision, sitting in the emergency department, walking at any time since injury, delayed onset of neck pain, or no midline tenderness). 3: the person actively rotates 45 degrees left and right [r8].", positive: "Any high-risk factor, no low-risk factor, or inability to rotate: image.", sensitivity: "99.4% (one cohort); 90–100% across studies", specificity: "45.1% (one cohort); 1–77% across studies", refs: ["r8", "r1", "r2"] },
      { name: "NEXUS low-risk criteria", purpose: "Alternative clearance rule", procedure: "No imaging only if all five apply: no midline cervical tenderness, no focal neurological deficit, normal alertness, no intoxication and no painful distracting injury [r9].", positive: "Any criterion present: image.", sensitivity: "90.7% (one cohort); 83–100% across studies", specificity: "36.8% (one cohort); 2–46% across studies", refs: ["r9", "r1", "r2"] }
    ],
    clinicalRules: [
      { name: "Canadian C-spine rule", description: "Applies to alert, stable trauma patients. It does not apply if the person is not alert, is unstable or has known vertebral disease (rule conditions by convention); such patients are imaged and managed by protocol [r1]." },
      { name: "Who clears the spine", description: "A medical officer or other clinician authorised by local policy, using the rule, imaging and neurology, and documenting the result. A physiotherapist does not assume clearance from a normal film report or from the person feeling well (clinical convention; follow local policy)." },
      { name: "Stiff (ankylosed) spine", description: "Ankylosing spondylitis or DISH: treat new neck pain after even minor trauma as an unstable fracture until CT excludes it. Plain films can miss these fractures and neurology can worsen despite a rigid collar [r10]." },
      { name: "Vascular screening", description: "Cervical spine fracture is a strong predictor of blunt cerebrovascular injury, so CT angiography is often added; screening criteria miss some cases [r5]." }
    ],
    outcomeMeasures: [
      { name: "Neck Disability Index", use: "Neck-related disability" },
      { name: "ISNCSCI motor and sensory scores", use: "Neurological status after cord injury" },
      { name: "Timed Up and Go", use: "Mobility and falls risk" }
    ],
    imaging: [
      { modality: "CT cervical spine", indication: "First-line when imaging is indicated in trauma (clinical convention)", findings: "Fracture pattern, alignment, canal compromise" },
      { modality: "MRI", indication: "Neurological deficit, suspected ligament or disc injury, or unexplained symptoms", findings: "Cord, ligament and disc injury, haematoma" },
      { modality: "CT angiography neck", indication: "Fracture involving high-risk features or symptoms of vascular injury [r5]", findings: "Vertebral or carotid injury" },
      { modality: "Upright or follow-up radiographs/CT", indication: "Monitoring alignment in orthosis", findings: "Displacement or union" }
    ]
  },

  differentials: [
    { name: "Whiplash-associated disorder", id: "whiplash-associated-disorder", distinguishing: "Only after fracture is excluded by rule or imaging" },
    { name: "Acute wry neck", id: "acute-wry-neck", distinguishing: "No trauma, sudden positional stiffness" },
    { name: "Cervical radiculopathy", id: "cervical-radiculopathy", distinguishing: "Arm pain in a dermatome without trauma" },
    { name: "Spinal cord injury without fracture", id: "spinal-cord-injury", distinguishing: "Neurology with normal CT: needs MRI" },
    { name: "Concussion or brain injury", id: "concussion", distinguishing: "Frequently coexists; neck is not cleared if alertness is impaired" },
    { name: "Vertebral artery injury or stroke", id: "ischaemic-stroke", distinguishing: "Dizziness, diplopia, dysarthria, ataxia" }
  ],

  redFlags: [
    "New or worsening weakness, numbness, bladder or bowel change: immobilise and call the medical emergency team",
    "Breathing difficulty, weak cough or rising oxygen need: emergency (possible high cord injury or swelling)",
    "Sudden dizziness, double vision, slurred speech, ataxia or facial droop: possible vertebral artery stroke [r5]; emergency stroke call",
    "Difficulty swallowing, coughing on food or wet voice: stop oral intake and refer to speech pathology",
    "Low blood pressure with slow heart rate after injury: possible neurogenic shock"
  ],

  management: {
    principles: "Restrict motion until cleared; then immobilise or operate according to stability, neurology and fitness. Coordinated trauma, spine, nursing, speech pathology, occupational therapy and physiotherapy care. In older people, weigh union against the harms of rigid immobilisation and surgery.",
    medical: [
      { name: "Spinal motion restriction", description: "Out-of-hospital and emergency handling per a joint trauma, emergency and ambulance position statement and local protocol. With an ankylosed or kyphotic spine, support the neck in the person's usual alignment rather than forcing it flat or straight (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: ["r11"] },
      { name: "Rigid or semi-rigid collar", description: "For stable or selected fractures. Prolonged hard collar wear causes pressure ulcers (pooled prevalence 7%), dysphagia and raised intracranial pressure, on low-quality evidence.", evidence: "limited", recommendation: "consider", refs: ["r6"] },
      { name: "Soft collar for selected older odontoid fractures", description: "A small retrospective group had union similar to hard collar; not proven.", evidence: "very-limited", recommendation: "consider", refs: ["r3"] },
      { name: "Halo-vest orthosis", description: "For selected unstable upper cervical fractures. Complications are common in older people (55% in one series of 75, including pulmonary problems); a smaller later series reported lower morbidity.", evidence: "conflicting", recommendation: "consider", refs: ["r12", "r13"] },
      { name: "Surgery for type II odontoid fracture in older adults", description: "Higher fusion than non-operative care but more complications; lower mortality in observational pooling may reflect selection. A second meta-analysis found fewer serious complications, and lower mortality at 3 years, without surgery. After anterior screw fixation, pneumonia and failed swallowing needing gastrostomy were common in patients over 75 in a small series.", evidence: "conflicting", recommendation: "consider", refs: ["r7", "r14", "r15"] },
      { name: "Surgical stabilisation and decompression", description: "For unstable injuries or neurological compromise.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Chest physiotherapy and positioning", description: "Deep breathing, assisted cough and early sitting when stable; assisted cough modified for cord injury.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Early mobilisation in the prescribed orthosis", description: "Sit and walk when cleared, to limit deconditioning, pneumonia and pressure injury.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Neurological monitoring at every contact", description: "Record baseline and recheck before and after sessions.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Graded range, deep neck flexor and scapular strengthening after clearance", description: "Start only when union or surgical stability allows.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Manual therapy, traction, manipulation or testing movement before clearance", description: "Contraindicated with known or suspected fracture or instability (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Keep the collar or halo on as ordered; do not adjust it yourself.",
      "Report new weakness, numbness, dizziness, trouble speaking or swallowing immediately.",
      "Check your skin daily under the collar and at chin, back of head and collarbones, with help.",
      "Do not drive while in a collar or halo; follow local licensing rules."
    ]
  },

  rehab: {
    overview: "Progress only with the surgeon's clearance at each step; imaging and neurology override time. Goals move from protecting the cord and lungs, to function in the orthosis, to restoring movement, strength and confidence. Cord injury follows a spinal cord injury program.",
    stages: [
      {
        name: "Acute protection",
        timeframe: "Days 0–14",
        goals: ["Clear chest and safe transfers", "Stable neurology and skin", "Safe swallow screened"],
        precautions: ["Log roll with enough staff", "No neck movement outside orders", "Do not lift or pull on a halo frame"],
        exercises: [
          { name: "Deep breathing and supported cough", dosage: "5 breaths hourly while awake (clinical convention)", figure: { pose: "ex-deep-breathing", view: "lateral" } },
          { name: "Ankle pumps and leg exercises in bed", dosage: "10 each hour while awake", figure: { pose: "ex-bed-ankle-pump", view: "lateral" } },
          { name: "Log roll to sit on edge of bed", dosage: "Each transfer, with assistance as needed", figure: { pose: "bed-edge", view: "lateral" } },
          { name: "Gentle hand and arm function", dosage: "10 repetitions, 3–4 times a day, within shoulder limits", figure: { pose: "ex-grip", view: "lateral" } }
        ],
        progressionCriteria: ["Neurology unchanged or improving", "Haemodynamically stable and mobility orders written"]
      },
      {
        name: "Mobility in the orthosis",
        timeframe: "Weeks 2–12",
        goals: ["Independent walking and self-care", "Maintain fitness", "Prevent falls"],
        precautions: ["Orthosis on as prescribed", "No heavy lifting or contact", "Watch for swallowing and skin problems"],
        exercises: [
          { name: "Walking programme", dosage: "Daily, building to 30 min (clinical convention)", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2–3 × 8, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supported balance", dosage: "3 × 30 s each stance, daily", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Stationary cycling, upright, neck neutral", dosage: "10–20 min, 3 days a week, light effort", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Surgeon clearance to wean", "Imaging shows acceptable stability", "No new neurology"]
      },
      {
        name: "Restore neck movement and control",
        timeframe: "Weeks 8–16, after clearance",
        goals: ["Comfortable functional range", "Deep neck flexor and extensor endurance", "Scapular strength"],
        precautions: ["Fusion or fibrous union may limit range; do not force end range", "Stop if neurological symptoms appear"],
        exercises: [
          { name: "Chin tuck (craniocervical flexion)", dosage: "10 × 5 s, daily, pain up to mild", figure: { pose: "ex-chin-tuck", view: "lateral", props: ["chair"] } },
          { name: "Submaximal neck isometrics", dosage: "5 × 5 s each direction, 3 days a week, starting at about 30% effort (clinical convention)", figure: { pose: "ex-neck-isometric", view: "lateral", props: ["chair"] } },
          { name: "Band row", dosage: "3 × 10–12, 2–3 days a week", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Prone Y raise", dosage: "2–3 × 8, 2–3 days a week", figure: { pose: "ex-prone-y", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Range adequate for daily tasks and driving rules", "Pain-free isometrics at moderate effort"]
      },
      {
        name: "Return to work and sport",
        timeframe: "4–12 months",
        goals: ["Job or sport specific loading", "Confidence", "Falls prevention in older people"],
        precautions: ["Collision sport only with specialist clearance"],
        exercises: [
          { name: "Progressive neck and shoulder loading", dosage: "3 × 8–12, 2–3 days a week", figure: { pose: "ex-overhead-press", view: "lateral", props: ["dumbbell"] } },
          { name: "Running intervals", dosage: "Build from walk–run to 20–30 min", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Loaded carry", dosage: "4 × 20–30 m", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["Full pain-free required range", "Normal neurology", "Specialist clearance"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Union or stable fusion confirmed on imaging", "Full or functional pain-free neck range", "Normal neurological examination", "Neck strength symmetrical and adequate for sport", "Written specialist clearance (clinical convention)"],
    tests: ["Isometric neck strength by dynamometry", "Sport-specific drills without symptoms"]
  },
  prognosis: "Outcome depends mainly on neurological injury, age and frailty. Older patients with odontoid fractures have high mortality (22.3% during treatment in one series of people aged 75 and over) and often heal by fibrous rather than bony union [r3]; non-operative treatment was followed by later surgery for failure in under 5% in one meta-analysis [r7].",
  prevention: ["Falls prevention for older adults (strength, balance, vision, home hazards)", "Feet-first entry and depth checks before diving", "Safe tackle and scrum technique and law enforcement", "Seatbelts and correctly adjusted head restraints", "Bone health assessment after a fragility fracture"],
  clinicalPearls: [
    "In an older person with a face or forehead injury from a fall, look for a C2 fracture.",
    "A normal limb screen does not exclude an unstable fracture.",
    "Ask about swallowing every session in collared patients.",
    "Know who has authorised movement, and at what level, before you touch the neck."
  ],
  related: ["spinal-cord-injury", "whiplash-associated-disorder", "cervical-radiculopathy", "concussion", "traumatic-brain-injury", "frailty-falls"],

  safety: {
    beforeTreatment: [
      "Written spine clearance or stability status, permitted movement and orthosis wear orders",
      "Baseline neurology recorded and compared with the last entry",
      "Observations: SpO2, respiratory rate, blood pressure (including postural), heart rate",
      "Swallow status, venous thromboembolism prophylaxis, lines and drains",
      "Orthosis fit, skin, or halo pins tight with no discharge; halo wrench available on the vest (clinical convention)"
    ],
    stopCriteria: [
      "New or worse limb weakness, numbness or bladder or bowel change: stop, keep the neck still and call the medical emergency team (clinical convention; follow local policy)",
      "Dizziness with double vision, slurred speech, ataxia or facial droop: stop and call a stroke or emergency team (clinical convention; follow local policy) [r5]",
      "Breathing difficulty, desaturation, or marked fall in blood pressure or slow pulse: stop and escalate (clinical convention; follow local policy)",
      "Chest pain, sudden breathlessness or a hot, swollen calf: possible venous thromboembolism; stop and get urgent medical review (clinical convention)",
      "Cord injury at T6 or above with pounding headache, flushing, sweating or a rise in blood pressure: possible autonomic dysreflexia; sit the person up, loosen clothing, look for a trigger such as a blocked catheter and call for emergency help (clinical convention; follow local policy)",
      "Loose or displaced halo pin, collar slipping or broken: keep still and call the spinal team (clinical convention; follow local policy)",
      "Severe increase in neck pain or a new click or sense of movement: stop and request imaging review"
    ],
    precautions: [
      "No neck movement, resisted testing, traction or manipulation until cleared (clinical convention; follow local policy)",
      "Never use a halo frame as a handle for moving or rolling (clinical convention)",
      "Halo vest: know how to open the front for chest compressions, and expect altered balance and a restricted view when walking (clinical convention; follow local policy)",
      "Collar hygiene and pad changes need a trained second person holding the head (clinical convention; follow local policy)",
      "Head injury: collars can raise intracranial pressure, so check the plan [r16]"
    ]
  },

  references: [
    { id: "r1", citation: "Stiell IG, Clement CM, McKnight RD, et al. The Canadian C-spine rule versus the NEXUS low-risk criteria in patients with trauma. N Engl J Med. 2003;349(26):2510-8.", pmid: "14695411", doi: "10.1056/NEJMoa031375", type: "cohort", year: 2003 },
    { id: "r2", citation: "Michaleff ZA, Maher CG, Verhagen AP, et al. Accuracy of the Canadian C-spine rule and NEXUS to screen for clinically important cervical spine injury in patients following blunt trauma: a systematic review. CMAJ. 2012;184(16):E867-76.", pmid: "23048086", doi: "10.1503/cmaj.120675", type: "systematic-review", year: 2012 },
    { id: "r3", citation: "Haruna M, Strickland S, Salem O, et al. C2 odontoid peg fractures in patients aged 75 and above: single centre experience of 112 patients managed non-surgically. Br J Neurosurg. 2026;40(4):636-644.", pmid: "41273113", doi: "10.1080/02688697.2025.2587221", type: "cohort", year: 2026 },
    { id: "r4", citation: "Vaccaro AR, Koerner JD, Radcliff KE, et al. AOSpine subaxial cervical spine injury classification system. Eur Spine J. 2016;25(7):2173-84.", pmid: "25716661", doi: "10.1007/s00586-015-3831-3", type: "consensus-statement", year: 2016 },
    { id: "r5", citation: "Leichtle SW, Banerjee D, Schrader R, et al. Blunt cerebrovascular injury: the case for universal screening. J Trauma Acute Care Surg. 2020;89(5):880-886.", pmid: "32520898", doi: "10.1097/TA.0000000000002824", type: "cohort", year: 2020 },
    { id: "r6", citation: "Brannigan JFM, Dohle E, Critchley GR, et al. Adverse events relating to prolonged hard collar immobilisation: a systematic review and meta-analysis. Global Spine J. 2022;12(8):1968-1978.", pmid: "35333123", doi: "10.1177/21925682221087194", type: "systematic-review", year: 2022 },
    { id: "r7", citation: "Avila MJ, Farber SH, Rabah NM, et al. Nonoperative versus operative management of type II odontoid fracture in older adults: a systematic review and meta-analysis. J Neurosurg Spine. 2024;40(1):45-53.", pmid: "37877937", doi: "10.3171/2023.6.SPINE22920", type: "meta-analysis", year: 2024 },
    { id: "r8", citation: "Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841-8.", pmid: "11597285", doi: "10.1001/jama.286.15.1841", type: "cohort", year: 2001 },
    { id: "r9", citation: "Hoffman JR, Mower WR, Wolfson AB, et al. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma. N Engl J Med. 2000;343(2):94-9.", pmid: "10891516", doi: "10.1056/NEJM200007133430203", type: "cohort", year: 2000 },
    { id: "r10", citation: "Gilard V, Curey S, Derrey S, et al. Cervical spine fractures in patients with ankylosing spondylitis: importance of early management. Neurochirurgie. 2014;60(5):239-43.", pmid: "25245919", doi: "10.1016/j.neuchi.2014.06.008", type: "cohort", year: 2014 },
    { id: "r11", citation: "Fischer PE, Perina DG, Delbridge TR, et al. Spinal motion restriction in the trauma patient - a joint position statement. Prehosp Emerg Care. 2018;22(6):659-661.", pmid: "30091939", doi: "10.1080/10903127.2018.1481476", type: "consensus-statement", year: 2018 },
    { id: "r12", citation: "Taitsman LA, Altman DT, Hecht AC, et al. Complications of cervical halo-vest orthoses in elderly patients. Orthopedics. 2008;31(5):446.", pmid: "19292320", doi: "10.3928/01477447-20080501-35", type: "cohort", year: 2008 },
    { id: "r13", citation: "Yang PT, Goheer HE, Cady-McCrea CI, et al. Clinical outcomes of elderly patients treated with halo vest immobilization. J Craniovertebr Junction Spine. 2025;16(1):96-100.", pmid: "40292163", doi: "10.4103/jcvjs.jcvjs_201_24", type: "cohort", year: 2025 },
    { id: "r14", citation: "Awad G, Boutros M, Mjahed GA, et al. Operative versus nonoperative management of type II odontoid fractures in the elderly: a systematic review and meta-analysis of comparative studies. Clin Neurol Neurosurg. 2025;258:109165.", pmid: "40975023", doi: "10.1016/j.clineuro.2025.109165", type: "meta-analysis", year: 2025 },
    { id: "r15", citation: "Vasudevan K, Grossberg JA, Spader HS, et al. Age increases the risk of immediate postoperative dysphagia and pneumonia after odontoid screw fixation. Clin Neurol Neurosurg. 2014;126:185-9.", pmid: "25278016", doi: "10.1016/j.clineuro.2014.09.006", type: "cohort", year: 2014 },
    { id: "r16", citation: "Núñez-Patiño RA, Rubiano AM, Godoy DA. Impact of cervical collars on intracranial pressure values in traumatic brain injury: a systematic review and meta-analysis of prospective studies. Neurocrit Care. 2020;32(2):469-477.", pmid: "31190321", doi: "10.1007/s12028-019-00760-1", type: "meta-analysis", year: 2020 }
  ],

  animation: {
    title: "How a neck fracture happens in a fall",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: -40 } },
          { t: 1.4, pose: "trip", root: { x: -10 }, ease: "in" },
          { t: 2.8, pose: "foosh", joints: { neck: -30 }, root: { x: 20 }, ease: "in" },
          { t: 4.4, pose: "lie-prone", joints: { neck: -35 }, root: { x: 20 } },
          { t: 6, pose: "lie-prone", joints: { neck: -35 }, root: { x: 20 } }
        ],
        impacts: [{ t: 3.2, at: "head" }],
        highlights: [{ t: [3.2, 6], at: "neck" }],
        forces: [{ t: [3, 4.4], at: "head", dir: "backward", label: "Forced extension" }],
        slowmo: [{ t: [2.6, 3.4], rate: 0.4 }],
        captions: [
          { t: 0, text: "An older adult trips on the way across the room." },
          { t: 2.8, text: "The face strikes first and the neck is forced backwards." },
          { t: 4.4, text: "Keep the neck still and call an ambulance." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.4, to: "neck", captions: [{ t: 0, text: "Looking at the neck from the side." }] },
      {
        type: "closeup", label: "Upper neck", duration: 10, scene: "cervical-sagittal",
        actions: [
          { t: 0, do: "camera", at: "c1c2", zoom: 1.7, dur: 1 },
          { t: 0, do: "fade", target: "atlas", to: 0.3 },
          { t: 0.4, do: "label", target: "axis", at: "c1c2", text: "C2 (axis) and dens" },
          { t: 1.5, do: "arrow", at: "c1c2", dir: "posterior", label: "Extension force", hold: 2 },
          { t: 2.8, do: "fracture", target: "axis", pattern: "transverse", at: "c1c2", displaced: false },
          { t: 2.8, do: "impact", at: "c1c2" },
          { t: 4, do: "pulse", target: "spinalCord", at: 0.1 },
          { t: 4.2, do: "label", target: "spinalCord", text: "Spinal cord at risk" },
          { t: 6, do: "highlight", target: "vertebralArtery" },
          { t: 6.2, do: "label", target: "vertebralArtery", text: "Vertebral artery" },
          { t: 8, do: "pain", at: "c1c2" }
        ],
        captions: [
          { t: 0, text: "The dens is the peg of C2 around which C1 turns." },
          { t: 2.8, text: "A break at its base can let the upper neck move abnormally." },
          { t: 4, text: "Movement or swelling can harm the spinal cord." },
          { t: 6, text: "The vertebral arteries may be injured, so vessels are checked." }
        ]
      },
      {
        type: "micro", label: "Bone healing", duration: 8, tissue: "bone-fracture",
        stages: [
          { t: 0, stage: "fracture" }, { t: 1.6, stage: "haematoma" }, { t: 3.2, stage: "inflammation" },
          { t: 4.8, stage: "soft-callus" }, { t: 6.2, stage: "hard-callus" }
        ],
        captions: [
          { t: 0, text: "The fracture interrupts bone and its blood supply." },
          { t: 3.2, text: "Repair begins while the neck is held still." },
          { t: 6.2, text: "Some older people heal with fibrous tissue instead of bone." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C12" }
};
