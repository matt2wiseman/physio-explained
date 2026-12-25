export default {
  id: "tibia-fibula-shaft-fracture",
  name: "Tibial and fibular shaft fracture",
  shortName: "Tib–fib shaft fracture",
  aka: ["broken shin", "broken leg", "tib-fib fracture", "tibial diaphyseal fracture", "tibial shaft fracture", "open tibial fracture"],
  region: "lower-leg",
  tissues: ["bone", "muscle", "nerve", "vascular"],
  onset: "acute",
  mechanismType: ["contact", "collision", "fall", "non-contact"],
  populations: ["young adult men in sport and road trauma", "adolescents", "older adults after falls", "people who smoke (slower healing)"],
  sports: ["soccer", "rugby", "australian football", "skiing", "motorcycling", "cycling"],
  urgency: "emergency",
  summary: "A break through the middle of the tibia, often with the fibula, from a blow, twist or high-energy crash. Watch for open wounds, vessel and nerve injury and compartment syndrome.",
  keyFacts: [
    { label: "Emergency watch", value: "Acute compartment syndrome: pain out of proportion and on passive stretch" },
    { label: "Compartment syndrome", value: "11.5% of 1388 tibial shaft fractures in one series; youth the strongest predictor" },
    { label: "Usual treatment", value: "Intramedullary nail for unstable fractures; cast or brace for selected stable ones" },
    { label: "Recovery", value: "Union over months; function below pre-injury at 1 year on average after nailing" },
    { label: "Weight bearing", value: "Follow the surgeon's written order; early loading after nailing may be safe in suitable fractures" }
  ],
  overview: "Tibial shaft fracture is a common long-bone fracture and often involves the fibula. Much of the tibia lies just under the skin, so open fractures occur. The leg's tight fascial compartments make **acute compartment syndrome** an emergency that can develop in the hours after injury or surgery [r1].\n\nMost unstable fractures are fixed with an intramedullary nail; stable, low-energy ones may be treated in a cast or functional brace. Physiotherapy starts early with transfers, gait and joint movement inside the weight-bearing and immobilisation orders, and continues through strength, gait and return to work or sport. Every contact includes checking the circulation, nerves and calf.",

  epidemiology: {
    text: "Among 1388 adults and adolescents with acute tibial diaphyseal fracture, mean age was 39 and 69% were male [r1]. Smoking is associated with more delayed union and non-union, although not every study reached statistical significance [r2].",
    riskFactors: {
      intrinsic: ["Younger age raises the risk of compartment syndrome [r1]", "Osteoporosis in older people", "Smoking slows union (modifiable) [r2]", "Diabetes, vascular disease and poor nutrition impair healing"],
      extrinsic: ["Contact sport and tackles", "Road and motorcycle collisions", "Falls", "Occupation: blue-collar work was linked with compartment syndrome in one series [r1]"]
    }
  },

  mechanism: {
    summary: "A direct blow, such as a studs-up tackle or a bumper, causes transverse, wedge or comminuted fractures with soft-tissue damage. Twisting on a fixed foot causes spiral or oblique fractures, often with the fibula broken at a different level.",
    sequence: [
      "The foot is planted or the leg is struck.",
      "A bending or twisting force exceeds the strength of the shaft.",
      "The tibia breaks; the fibula often fractures too.",
      "Bone ends and energy damage muscle, periosteum and sometimes skin.",
      "Bleeding and swelling raise pressure inside the fascial compartments.",
      "Pain, deformity and inability to bear weight follow."
    ],
    variants: [
      { name: "Direct blow (tackle or bumper)", description: "Transverse, wedge or comminuted; higher soft-tissue injury." },
      { name: "Torsion", description: "Spiral fracture from twisting on a fixed foot (skiing, sport)." },
      { name: "High-energy open fracture", description: "Skin breached; orthopaedic and plastic surgery care together." },
      { name: "Paediatric toddler's fracture", description: "Subtle spiral fracture after a minor twist in a young child." },
      { name: "Stress fracture", description: "Gradual overuse; see the tibial stress fracture page." }
    ]
  },

  anatomy: {
    text: "The tibia carries most of the body's load; the fibula contributes to ankle stability and muscle attachment. The interosseous membrane links them. Four fascial compartments (anterior, lateral, superficial posterior and deep posterior) contain the muscles, the peroneal and tibial nerves and the arteries. The anteromedial tibia has thin soft-tissue cover and a relatively poor blood supply in the distal third.",
    structures: [
      { name: "Tibia", role: "Main weight-bearing bone" },
      { name: "Fibula", role: "Ankle mortise and muscle attachment" },
      { name: "Fascial compartments", role: "Contain muscles, nerves and vessels in tight spaces" },
      { name: "Deep and superficial peroneal nerves", role: "Ankle dorsiflexion, eversion and dorsal foot sensation" },
      { name: "Anterior and posterior tibial arteries", role: "Supply the leg and foot" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The fracture disrupts the bone and its periosteal and medullary blood supply. The soft-tissue envelope is injured at the same time and strongly influences healing and infection.\n\nIn compartment syndrome, bleeding and oedema raise pressure inside an unyielding fascia until capillary flow falls and muscle and nerve become ischaemic. Fat and marrow can also enter the circulation from long-bone fractures; only a few people develop fat embolism syndrome (breathlessness, confusion and petechial rash) [r3].",
    structures: [
      { name: "Tibia and fibula", effect: "Displaced or comminuted fracture" },
      { name: "Skin and soft tissue", effect: "Open wound, degloving, swelling" },
      { name: "Compartments", effect: "Rising pressure and ischaemia" },
      { name: "Nerves and arteries", effect: "Stretch, laceration or compression" },
      { name: "Knee and ankle", effect: "Associated ligament, plateau or ankle injury" }
    ],
    muscles: [
      { name: "Anterior compartment", effect: "Most often affected by pressure; dorsiflexion weakness" },
      { name: "Calf", effect: "Rapid wasting and stiffness" },
      { name: "Quadriceps", effect: "Inhibition, particularly after nailing through the knee" },
      { name: "Intrinsic foot and hip muscles", effect: "Weakness with offloading" }
    ],
    cellular: [
      { phase: "Haematoma and inflammation", timing: "0–5 days", description: "Clot and inflammatory signals recruit repair cells." },
      { phase: "Soft callus", timing: "1–3 weeks or more", description: "Cartilage and fibrous tissue bridge the gap." },
      { phase: "Hard callus", timing: "Weeks to months", description: "Woven bone forms; micromovement from loading helps." },
      { phase: "Remodelling", timing: "Months to years", description: "Bone adapts to load." }
    ],
    systems: [
      { system: "Vascular", effect: "Venous thromboembolism with immobility [r4]; compartment ischaemia" },
      { system: "Respiratory and neurological", effect: "Fat embolism syndrome [r3]" },
      { system: "Immune", effect: "Infection risk after open fracture" },
      { system: "Nervous", effect: "Peroneal nerve injury; persisting pain" },
      { system: "Psychological", effect: "Fear of re-injury, loss of work and sport" }
    ]
  },

  grading: {
    system: "Gustilo–Anderson classification of open fractures (graded by the surgical team at debridement)",
    grades: [
      { grade: "I", description: "Clean wound under about 1 cm (usual description of the original system) [r5]" },
      { grade: "II", description: "Larger wound without extensive soft-tissue damage (usual description of the original system) [r5]" },
      { grade: "IIIA–C", description: "Severe or high-energy injury, whatever the wound size: A adequate soft-tissue cover; B extensive soft-tissue loss with periosteal stripping and bone exposure; C arterial injury needing repair [r6]", prognosis: "In a small 1976–1979 series, wound sepsis was 4% in IIIA, 52% in IIIB and 42% in IIIC [r6]" }
    ]
  },

  timeframes: {
    summary: "Union commonly takes about 4–6 months, longer with open or comminuted fractures or smoking (clinical convention; smoking evidence [r2]). Function often lags: after nailing, patients had not returned to baseline on average at 1 year [r7].",
    healing: [
      { phase: "Inflammation and swelling", startDay: 0, endDay: 14, description: "Highest risk of compartment syndrome early; protect the limb." },
      { phase: "Callus formation", startDay: 14, endDay: 90, description: "Progressive loading within orders." },
      { phase: "Union and consolidation", startDay: 90, endDay: 180, description: "Radiographic and clinical union assessed." },
      { phase: "Remodelling and reconditioning", startDay: 180, endDay: 540, description: "Strength, running and sport." }
    ],
    milestones: [
      { label: "Out of bed with aids", day: 1, note: "After surgery if stable (clinical convention)" },
      { label: "Off crutches", day: 70, note: "Highly variable with fixation and pain (clinical convention)" },
      { label: "Running", day: 180, note: "After union (clinical convention)" },
      { label: "Contact sport", day: 270, note: "Around 6–12 months (clinical convention)" }
    ],
    returnToSport: "Often 6–12 months, based on union, strength and function rather than time (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Severe leg pain and inability to bear weight", "Numbness or tingling in the foot", "Increasing pain despite analgesia and elevation (warning sign)", "Knee pain kneeling after nailing"],
    signs: ["Deformity, swelling, bruising", "Open wound or tented skin", "Tense compartments", "Pain on passive toe or ankle stretch", "Changed pulses, colour, temperature, sensation or movement"]
  },

  assessment: {
    subjective: [
      "Mechanism and energy, time of injury and surgery",
      "Pain level, its trend and response to analgesia and positioning",
      "Numbness, tingling, weakness",
      "Smoking, diabetes, vascular disease, anticoagulants",
      "Home layout, stairs, work, driving and sport goals"
    ],
    observation: ["Alignment, swelling, wound and dressings", "Colour and capillary refill of toes", "Cast, brace or external fixator and pin sites", "Breathing, confusion or petechial rash"],
    palpation: ["Compartment tension (compare sides)", "Dorsalis pedis and posterior tibial pulses", "Calf tenderness and warmth (DVT)", "Warmth around wound or pin sites"],
    rangeOfMotion: ["Knee flexion and extension", "Ankle dorsiflexion and plantarflexion", "Toes, especially great toe extension"],
    strength: ["Toe and ankle dorsiflexion, plantarflexion, eversion (when permitted)", "Quadriceps set and straight-leg raise"],
    neuro: ["Sensation: first web space (deep peroneal), dorsum (superficial peroneal), sole (tibial)", "Great toe and ankle movement, repeated and compared with earlier checks"],
    functional: ["Bed mobility and transfers", "Crutch or frame gait with the ordered weight-bearing status, stairs", "Later: gait speed, single-leg stance, sit-to-stand, hopping"],
    specialTests: [
      { name: "Passive stretch test", purpose: "Screen for acute compartment syndrome", procedure: "Gently move toes and ankle to stretch the muscles of each compartment and watch pain.", positive: "Pain out of proportion on stretch. Clinical findings have low sensitivity (13–19%) so absence does not rule it out entirely when risk is high [r8].", sensitivity: "13–19% for clinical findings (limited data)", specificity: "97–98% (same review)", refs: ["r8"] },
      { name: "Compartment pressure monitoring", purpose: "Objective diagnosis (medical procedure)", procedure: "Continuous intracompartmental pressure with the diastolic-minus-compartment (delta) pressure calculated.", positive: "Delta pressure under 30 mmHg was used as the fasciotomy threshold [r9].", sensitivity: "94% (estimated)", specificity: "98% (estimated)", refs: ["r9", "r10"] },
      { name: "Neurovascular check", purpose: "Detect evolving injury", procedure: "Pulses, refill, sensation and movement, compared with baseline and the other leg.", positive: "Any new change; escalate immediately (clinical convention).", refs: [] }
    ],
    clinicalRules: [
      { name: "Compartment syndrome is a clinical emergency", description: "Do not wait for loss of pulses, which is a late or absent sign (clinical convention). Continuous monitoring should be considered for those at risk [r10]." }
    ],
    outcomeMeasures: [
      { name: "Lower Extremity Functional Scale", use: "Self-reported function" },
      { name: "SF-36 or SMFA", use: "General and musculoskeletal function [r7]" },
      { name: "Gait speed and Timed Up and Go", use: "Mobility" },
      { name: "Single-leg heel raise count", use: "Calf capacity" }
    ],
    imaging: [
      { modality: "X-ray (two views, knee and ankle included)", indication: "All suspected fractures", findings: "Pattern, level, displacement" },
      { modality: "CT", indication: "Extension toward the joints or delayed union", findings: "Articular involvement, union" },
      { modality: "CT angiography or Doppler", indication: "Abnormal pulses or vascular concern", findings: "Arterial injury" },
      { modality: "Duplex ultrasound", indication: "Suspected deep vein thrombosis", findings: "Thrombus" }
    ]
  },

  differentials: [
    { name: "Acute compartment syndrome", id: "acute-compartment-syndrome", distinguishing: "Complication to screen for, not an alternative: disproportionate pain and pain on stretch" },
    { name: "Tibial stress fracture", id: "tibial-stress-fracture", distinguishing: "Gradual onset, load-related, able to walk" },
    { name: "Ankle fracture", id: "ankle-fracture", distinguishing: "Tenderness at the malleoli; check the proximal fibula too (Maisonneuve)" },
    { name: "Tibial plateau fracture", id: "tibial-plateau-fracture", distinguishing: "Knee effusion and joint line pain" },
    { name: "Deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "Calf swelling and tenderness without new deformity" },
    { name: "Common peroneal nerve injury", id: "common-peroneal-nerve-injury", distinguishing: "Foot drop with fibular head injury" }
  ],

  redFlags: [
    "Pain out of proportion, rising analgesia need, pain on passive stretch or tense leg: possible compartment syndrome; call the surgical team immediately, loosen dressings or cast and keep the limb at heart level (clinical convention; follow local policy)",
    "Open wound or bone visible: emergency care, sterile cover, intravenous antibiotics as soon as possible (ideally within 1 hour of injury), tetanus cover and orthoplastic surgery [r11]",
    "Cold, pale or pulseless foot, or new numbness or weakness: emergency vascular and surgical review",
    "Sudden breathlessness, chest pain, confusion or petechiae: possible fat or pulmonary embolism; call an emergency team [r3]",
    "Calf pain and swelling: assess for deep vein thrombosis [r4]",
    "Fever, spreading redness or wound discharge: possible infection, especially after open fracture or pin sites",
    "Persisting pain and no progress on imaging at months: review for delayed union or non-union",
    "Young child with a shin fracture and a history that does not fit, or who is not yet walking: follow child-protection procedures (clinical convention)"
  ],

  management: {
    principles: "Assess the whole person first, then circulation, nerves and soft tissue. Treat compartment syndrome and open injury as emergencies. Choose fixation by fracture pattern and soft tissue. Mobilise early within orders, progress load as healing and symptoms allow, and support smoking cessation.",
    medical: [
      { name: "Fasciotomy for acute compartment syndrome", description: "Emergency decompression; a delta pressure under 30 mmHg has been used as a threshold.", evidence: "moderate", recommendation: "recommended", refs: ["r9", "r10"] },
      { name: "Orthoplastic care for open fractures", description: "Intravenous antibiotics as early as possible, debridement, stabilisation and soft-tissue cover. In a retrospective study of type III open tibial fractures, antibiotics given more than 66 minutes after injury and wound cover after more than 5 days were each linked with deep infection. In one centre, deep infection in grade IIIB/C fractures was lower when care met the British BOAST 4 standard.", evidence: "limited", recommendation: "recommended", refs: ["r11", "r12"] },
      { name: "Intramedullary nailing", description: "Common fixation for unstable shaft fractures. Reamed and unreamed nails gave similar function at 1 year in a large trial.", evidence: "moderate", recommendation: "recommended", refs: ["r7"] },
      { name: "Choice of nail entry point", description: "Suprapatellar and infrapatellar approaches showed no clear overall superiority; anterior knee pain was 29% and 39% (not significance-tested).", evidence: "limited", recommendation: "consider", refs: ["r13"] },
      { name: "Cast or functional brace", description: "For selected closed, stable, well-aligned fractures with close X-ray follow-up.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Low molecular weight heparin during lower-limb immobilisation", description: "Reduced deep vein thrombosis in outpatients with casts or braces; decision weighs bleeding risk.", evidence: "moderate", recommendation: "consider", refs: ["r4"] },
      { name: "Smoking cessation support", description: "Smoking is linked with delayed union and non-union.", evidence: "limited", recommendation: "recommended", refs: ["r2"] }
    ],
    physio: [
      { name: "Early weight bearing after nailing when the surgeon permits", description: "A meta-analysis found shorter union time and fewer complications with weight bearing before 6 weeks, but data were limited and high-risk patients were not studied.", evidence: "limited", recommendation: "consider", refs: ["r14"] },
      { name: "Transfers, gait training and stairs with aids", description: "Teach the ordered weight-bearing status with feedback, for example bathroom scales.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Early knee, ankle and toe movement", description: "Within surgical limits to reduce stiffness and aid circulation.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Progressive strength, gait and balance training", description: "Quadriceps, calf, hip and foot, then running and jumping after union.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Massage, compression wraps or heat over a painful tense leg in the acute phase", description: "Contraindicated if compartment syndrome or DVT is possible (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Severe or growing pain that medicine does not settle is urgent: tell staff or call an ambulance.",
      "Follow your weight-bearing instructions exactly and ask if unsure.",
      "Stopping smoking helps the bone heal.",
      "Recovery commonly takes many months; progress is judged by healing and function."
    ]
  },

  rehab: {
    overview: "Progress by union on imaging, surgeon orders, pain and swelling, and function. Protect the limb first, restore movement and gait, then strength and impact. External fixators, plates, casts and open wounds each change the limits.",
    stages: [
      {
        name: "Protect and mobilise",
        timeframe: "Weeks 0–2",
        goals: ["Safe transfers and gait", "Monitor neurovascular status", "Knee and ankle movement as allowed"],
        precautions: ["Obey the weight-bearing order", "No exercise if compartment syndrome is suspected", "Do not push ankle stretch against severe pain"],
        exercises: [
          { name: "Quadriceps set", dosage: "10 × 5 s, several times a day", figure: { pose: "ex-quad-set", view: "lateral", props: ["mat"] } },
          { name: "Heel slide", dosage: "2 × 10, 3–4 times a day", figure: { pose: "ex-heel-slide", view: "lateral", props: ["mat"] } },
          { name: "Ankle pumps and toe movement", dosage: "10–20 each waking hour, if not immobilised", figure: { pose: "ex-bed-ankle-pump", view: "lateral" } },
          { name: "Crutch or frame walking", dosage: "Short frequent walks, within the ordered load", figure: { pose: "frame-walk-r", view: "lateral", props: ["crutches"] } }
        ],
        progressionCriteria: ["Independent safe mobility including stairs if needed", "Stable neurovascular checks and wound"]
      },
      {
        name: "Restore range and gait",
        timeframe: "Weeks 2–10",
        goals: ["Full knee extension and improving flexion", "Ankle dorsiflexion", "Progress to normal gait"],
        precautions: ["Increase load only with surgeon approval and tolerable pain and swelling"],
        exercises: [
          { name: "Straight-leg raise", dosage: "3 × 10, daily", figure: { pose: "ex-straight-leg-raise", view: "lateral", props: ["mat"] } },
          { name: "Seated calf raise", dosage: "3 × 15, 3–5 days a week", figure: { pose: "ex-seated-calf-raise", view: "lateral", props: ["chair"] } },
          { name: "Static cycling", dosage: "10–20 min, 3–5 days a week, light to moderate", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Weight shifts", dosage: "3 × 10 each direction, within load order", figure: { pose: "ex-weight-shift", view: "lateral" } }
        ],
        progressionCriteria: ["Walking without limp with or without one aid", "Imaging shows callus", "Swelling settles overnight"]
      },
      {
        name: "Strengthen",
        timeframe: "Months 2–6",
        goals: ["Near-symmetrical strength", "Single-leg control", "Work capacity"],
        precautions: ["Impact only after union is confirmed", "Persistent focal pain needs review"],
        exercises: [
          { name: "Single-leg calf raise", dosage: "3 × 8–15, 3 days a week", figure: { pose: "ex-single-leg-calf-raise", view: "lateral" } },
          { name: "Step-up", dosage: "3 × 8–12, 2–3 days a week", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Split squat", dosage: "3 × 8–10, 2–3 days a week", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Single-leg balance", dosage: "3 × 30 s, daily", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Union on imaging", "Single-leg heel raise and quadriceps about 80% of other side (clinical convention)", "Walking 30 min without pain flare"]
      },
      {
        name: "Return to running and sport",
        timeframe: "Months 6–12",
        goals: ["Running and jumping tolerance", "Sport-specific skills", "Confidence in contact"],
        precautions: ["Surgeon clearance before contact; hardware may affect kneeling"],
        exercises: [
          { name: "Walk–run intervals", dosage: "3 days a week, progressing over 4–6 weeks", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Hopping", dosage: "2–3 × 10–20 contacts, build gradually", figure: { pose: "ex-hop", view: "lateral" } },
          { name: "Jump squat", dosage: "3 × 5–8, soft landings", figure: { pose: "ex-jump-squat", view: "lateral" } },
          { name: "Cutting and contact drills", dosage: "Graded to full speed", figure: { pose: "cut-plant", view: "lateral" } }
        ],
        progressionCriteria: ["Hop tests at least 90% of the other side (clinical convention)", "Full training without pain or swelling"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Clinical and radiographic union", "Strength and hop symmetry about 90% (clinical convention)", "Full training completed", "Psychological readiness", "Surgeon clearance"],
    tests: ["Single and triple hop", "Single-leg heel raise count", "Sport-specific agility"]
  },
  prognosis: "Most fractures unite, but recovery is long: in a large nailing trial, function remained below pre-injury levels at 1 year, and open fractures did worse than closed [r7]. Smoking is linked with slower healing [r2]. Anterior knee pain after nailing is common [r13].",
  prevention: ["Shin pads and enforcement of tackling rules", "Road and motorcycle safety and protective clothing", "Ski binding adjustment by a trained technician", "Falls prevention and bone health in older people"],
  clinicalPearls: [
    "Pain that rises after the fracture is splinted or fixed is compartment syndrome until proven otherwise.",
    "Palpable pulses do not exclude compartment syndrome.",
    "Check great toe extension and first web space sensation every time.",
    "Ask about kneeling and knee pain after nailing."
  ],
  related: ["acute-compartment-syndrome", "tibial-stress-fracture", "ankle-fracture", "tibial-plateau-fracture", "common-peroneal-nerve-injury", "deep-vein-thrombosis"],

  safety: {
    beforeTreatment: [
      "Read the operative note and written weight-bearing, range and immobilisation orders",
      "Neurovascular observations and compare with the previous record; pain score and analgesia use",
      "Compartments, wound or dressing, cast fit, external fixator pins",
      "VTE prophylaxis and calf signs; observations including SpO2, temperature and level of consciousness",
      "Nerve block, epidural, patient-controlled analgesia or reduced consciousness: these can hide compartment syndrome, so check the compartment plan with the surgical team (clinical convention)",
      "Haemoglobin and blood pressure after surgery or other injuries"
    ],
    stopCriteria: [
      "Pain out of proportion, on passive stretch, or new numbness or weakness: stop and call the surgical team urgently; keep the limb at heart level (do not elevate above it) and ask nursing or medical staff to release circumferential dressings or split the cast down to the skin without delay (clinical convention; follow local policy)",
      "Cold, pale or blue foot or lost pulse: stop and call an emergency team (clinical convention; follow local policy)",
      "Sudden breathlessness, falling SpO2, chest pain or confusion: stop, call the medical emergency team [r3]",
      "New calf swelling: stop loading and arrange assessment for DVT (clinical convention)",
      "Bleeding, wound breakdown, sudden deformity or a new snap: stop and get surgical review"
    ],
    precautions: [
      "Do not exceed the ordered weight-bearing status (clinical convention; follow local policy)",
      "No massage, heat or tight bandaging over a swollen painful leg until compartment syndrome and DVT are excluded",
      "Protect open wounds, flaps and pin sites with infection control; no dependent positioning of a fresh flap without surgical approval"
    ]
  },

  references: [
    { id: "r1", citation: "McQueen MM, Duckworth AD, Aitken SA, et al. Predictors of compartment syndrome after tibial fracture. J Orthop Trauma. 2015;29(10):451-5.", pmid: "25882967", doi: "10.1097/BOT.0000000000000347", type: "cohort", year: 2015 },
    { id: "r2", citation: "Mahajan A, Kumar N, Gupta B. Delayed tibial shaft fracture healing associated with smoking: a systematic review and meta-analysis of observational studies conducted worldwide. Int J Environ Res Public Health. 2021;18(19):10228.", pmid: "34639529", doi: "10.3390/ijerph181910228", type: "meta-analysis", year: 2021 },
    { id: "r3", citation: "Richards RR. Fat embolism syndrome. Can J Surg. 1997;40(5):334-9.", pmid: "9336522", type: "narrative-review", year: 1997 },
    { id: "r4", citation: "Zee AA, van Lieshout K, van der Heide M, et al. Low molecular weight heparin for prevention of venous thromboembolism in patients with lower-limb immobilization. Cochrane Database Syst Rev. 2017;8(8):CD006681.", pmid: "28780771", doi: "10.1002/14651858.CD006681.pub4", type: "systematic-review", year: 2017 },
    { id: "r5", citation: "Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453-8.", pmid: "773941", type: "cohort", year: 1976 },
    { id: "r6", citation: "Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742-6.", pmid: "6471139", doi: "10.1097/00005373-198408000-00009", type: "cohort", year: 1984 },
    { id: "r7", citation: "Lin CA, Swiontkowski M, Bhandari M, et al. Reaming does not affect functional outcomes after open and closed tibial shaft fractures: the results of a randomized controlled trial. J Orthop Trauma. 2016;30(3):142-8.", pmid: "26618662", doi: "10.1097/BOT.0000000000000497", type: "rct", year: 2016 },
    { id: "r8", citation: "Ulmer T. The clinical diagnosis of compartment syndrome of the lower leg: are clinical findings predictive of the disorder? J Orthop Trauma. 2002;16(8):572-7.", pmid: "12352566", doi: "10.1097/00005131-200209000-00006", type: "systematic-review", year: 2002 },
    { id: "r9", citation: "McQueen MM, Court-Brown CM. Compartment monitoring in tibial fractures. The pressure threshold for decompression. J Bone Joint Surg Br. 1996;78(1):99-104.", pmid: "8898137", type: "cohort", year: 1996 },
    { id: "r10", citation: "McQueen MM, Duckworth AD, Aitken SA, et al. The estimated sensitivity and specificity of compartment pressure monitoring for acute compartment syndrome. J Bone Joint Surg Am. 2013;95(8):673-7.", pmid: "23595064", doi: "10.2106/JBJS.K.01731", type: "diagnostic-accuracy", year: 2013 },
    { id: "r11", citation: "Lack WD, Karunakar MA, Angerame MR, et al. Type III open tibia fractures: immediate antibiotic prophylaxis minimizes infection. J Orthop Trauma. 2015;29(1):1-6.", pmid: "25526095", doi: "10.1097/BOT.0000000000000262", type: "cohort", year: 2015 },
    { id: "r12", citation: "D'Cunha EM, Penn-Barwell JG, McMaster J, et al. Orthoplastic treatment of open lower-limb fractures improves outcomes: a 12-year review. Plast Reconstr Surg. 2023;151(2):308e-314e.", pmid: "36696332", doi: "10.1097/PRS.0000000000009861", type: "cohort", year: 2023 },
    { id: "r13", citation: "Bleeker NJ, Reininga IHF, van de Wall BJM, et al. Difference in pain, complication rates, and clinical outcomes after suprapatellar versus infrapatellar nailing for tibia fractures? A systematic review of 1447 patients. J Orthop Trauma. 2021;35(8):391-400.", pmid: "34267147", doi: "10.1097/BOT.0000000000002043", type: "systematic-review", year: 2021 },
    { id: "r14", citation: "Bhanushali A, Kovoor JG, Stretton B, et al. Outcomes of early versus delayed weight-bearing with intramedullary nailing of tibial shaft fractures: a systematic review and meta-analysis. Eur J Trauma Emerg Surg. 2022;48(5):3521-3527.", pmid: "35238986", doi: "10.1007/s00068-022-01919-w", type: "meta-analysis", year: 2022 }
  ],

  animation: {
    title: "How a shin fracture happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "lateral", environment: "pitch",
        actors: [
          { id: "athlete", kit: "athlete" },
          { id: "opponent", kit: "opponent", facing: "left" }
        ],
        keyframes: [
          { t: 0, actor: "athlete", pose: "run-midstance", root: { x: -60 } },
          { t: 1.6, actor: "athlete", pose: "cut-plant", root: { x: -10 } },
          { t: 2.8, actor: "athlete", pose: "cut-plant", root: { x: 0 } },
          { t: 4.2, actor: "athlete", pose: "fall-backward", root: { x: -10 } },
          { t: 6, actor: "athlete", pose: "fall-backward", root: { x: -10 } },
          { t: 0, actor: "opponent", pose: "run-contact", root: { x: 130 } },
          { t: 1.8, actor: "opponent", pose: "kick-backswing", root: { x: 95 } },
          { t: 2.8, actor: "opponent", pose: "kick-contact", root: { x: 80 } },
          { t: 4.2, actor: "opponent", pose: "stand", root: { x: 135 } },
          { t: 6, actor: "opponent", pose: "stand", root: { x: 135 } }
        ],
        forces: [{ t: [2.4, 3.6], at: "shinR", dir: "backward", label: "Direct blow" }],
        impacts: [{ t: 2.8, at: "shinR" }],
        highlights: [{ t: [2.8, 6], at: "shinR" }],
        slowmo: [{ t: [2.3, 3.2], rate: 0.35 }],
        captions: [
          { t: 0, text: "A player plants the right foot as an opponent comes in." },
          { t: 2.6, text: "A blow to the planted shin bends the tibia until it breaks." },
          { t: 4.2, text: "The player cannot bear weight: splint and call an ambulance." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.4, to: "shinR", captions: [{ t: 0, text: "Looking at the right shin from the front." }] },
      {
        type: "closeup", label: "Inside the leg", duration: 11, scene: "lower-leg-anterior",
        actions: [
          { t: 0, do: "camera", at: "midShaftTibia", zoom: 1.35, dur: 1 },
          { t: 0, do: "label", target: "tibia", text: "Tibia" },
          { t: 1, do: "arrow", at: "midShaftTibia", dir: "medial", label: "Blow", hold: 2.4 },
          { t: 2, do: "fracture", target: "tibia", pattern: "transverse", at: "midShaftTibia", displaced: true },
          { t: 2, do: "impact", at: "midShaftTibia" },
          { t: 2.4, do: "fracture", target: "fibula", pattern: "oblique", at: "midShaftFibula", displaced: false },
          { t: 4.5, do: "pressure", target: "anteriorCompartment", amount: 0.8 },
          { t: 4.7, do: "label", target: "anteriorCompartment", text: "Pressure rising" },
          { t: 6.5, do: "compress", target: "anteriorTibialArtery", at: 0.5 },
          { t: 6.5, do: "irritate", target: "deepPeronealNerve" },
          { t: 7, do: "label", target: "deepPeronealNerve", text: "Nerve irritated" },
          { t: 8.5, do: "pain", at: "midShaftTibia" }
        ],
        captions: [
          { t: 0, text: "The shin bones sit among muscles packed in tight compartments." },
          { t: 2, text: "The tibia breaks, and the fibula often breaks too." },
          { t: 4.5, text: "Bleeding and swelling raise pressure in a closed compartment." },
          { t: 6.5, text: "Nerve and muscle suffer: severe pain on stretch is an emergency." }
        ]
      },
      {
        type: "micro", label: "Bone healing", duration: 9, tissue: "bone-fracture",
        stages: [
          { t: 0, stage: "fracture" }, { t: 1.6, stage: "haematoma" }, { t: 3.2, stage: "inflammation" },
          { t: 4.8, stage: "soft-callus" }, { t: 6.4, stage: "hard-callus" }, { t: 7.8, stage: "remodelling" }
        ],
        captions: [
          { t: 0, text: "The break tears bone and its blood supply." },
          { t: 3.2, text: "Inflammation brings repair cells." },
          { t: 4.8, text: "Callus bridges the gap; suitable loading helps it mature." },
          { t: 7.8, text: "Remodelling continues for months." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C12" }
};
