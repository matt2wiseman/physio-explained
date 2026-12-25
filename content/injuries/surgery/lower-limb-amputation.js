export default {
  id: "lower-limb-amputation",
  name: "Lower limb amputation",
  shortName: "Leg amputation",
  aka: ["limb loss", "below-knee amputation", "above-knee amputation", "transtibial amputation", "transfemoral amputation", "BKA", "AKA", "residual limb"],
  region: "surgery",
  tissues: ["multiple", "bone", "muscle", "nerve", "vascular", "skin"],
  onset: "acute-or-gradual",
  mechanismType: ["surgical", "vascular", "metabolic", "infective", "neoplastic"],
  populations: ["older adults with peripheral arterial disease", "people with diabetes-related foot disease", "people with kidney failure", "younger people after trauma or tumour"],
  sports: [],
  urgency: "urgent",
  summary: "Surgical removal of part of the leg. Physiotherapy protects the wound and the remaining foot, prevents contracture and falls, and builds mobility with or without a prosthesis.",
  keyFacts: [
    { label: "Commonest causes", value: "Poor blood supply and diabetes-related foot disease in older adults; trauma and tumour in younger people" },
    { label: "Phantom limb pain", value: "Pooled prevalence about 64% of people with amputations" },
    { label: "Falls", value: "Higher risk at every stage: surgical ward, rehabilitation and home" },
    { label: "Key measure", value: "Amputee Mobility Predictor, with or without a prosthesis" },
    { label: "Red flags", value: "Wound breakdown or infection, fall onto the stump, a painful, pale or ulcerated remaining foot, chest pain or breathlessness" }
  ],
  overview: "Lower limb amputation removes a toe, part of the foot, the leg below the knee (transtibial), through the knee, or above the knee (transfemoral). The higher the level, the fewer joints remain to drive and control a prosthesis. Many people who have an amputation for vascular disease or diabetes also have heart, kidney, eye and nerve disease, so the rehabilitation is as much about the whole person as the limb.\n\nPhysiotherapy starts before surgery where possible and continues across the ward, inpatient rehabilitation, prosthetic training and lifelong follow-up. Guidelines from the US Departments of Veterans Affairs and Defense support education for patients and carers, consideration of rigid or semi-rigid dressings, and lifetime care with annual team review [r1]. An updated 2024 version of that guideline has since been released [r2]. Not everyone will walk with a prosthesis; wheelchair mobility and independence are valid goals.",

  epidemiology: {
    text: "Phantom limb pain is common: a meta-analysis estimated a pooled prevalence of 64% across people with amputations, with high variation between studies [r3]. Persistent pre-operative pain, a more proximal amputation, stump pain, lower limb amputation and phantom sensations were identified as risk factors [r3]. In a single-surgeon series of 102 people with diabetes who had a transtibial amputation, wound infection or dehiscence occurred in 31, and 30 people died during follow-up [r4]. Those figures describe one high-risk group and should not be applied to trauma or tumour amputations.",
    riskFactors: {
      intrinsic: [
        "Peripheral arterial disease and diabetes with neuropathy (partly modifiable through glucose, blood pressure, lipid and foot care)",
        "Kidney failure on dialysis: in one diabetic series it was associated with higher death and lower walking rates after transtibial amputation [r4]",
        "Previous foot ulcer or minor amputation",
        "Older age and frailty, which limit prosthetic potential"
      ],
      extrinsic: [
        "Smoking (modifiable)",
        "Poorly fitting footwear and delayed care of a foot wound (modifiable)",
        "High-energy trauma, for example road or workplace injury"
      ]
    }
  },

  mechanism: {
    summary: "Most amputations follow tissue that cannot survive: blocked arteries, spreading infection or both, often on a background of diabetes-related neuropathy. Trauma, tumour and congenital difference account for others.",
    sequence: [
      "Neuropathy or poor circulation allows a small foot injury to go unnoticed or fail to heal.",
      "An ulcer deepens and may become infected, or an artery blocks and tissue turns ischaemic.",
      "Revascularisation, debridement and antibiotics are tried where they are feasible.",
      "Tissue that cannot be saved, or sepsis that threatens life, leads to a decision to amputate.",
      "The surgeon chooses the level that will heal, shapes the bone, manages the nerves and covers the end with muscle and skin.",
      "The wound heals over weeks, swelling settles and the limb is shaped for possible prosthetic fitting."
    ],
    variants: [
      { name: "Dysvascular or diabetes-related", description: "The commonest route in older adults; the other leg is usually diseased too." },
      { name: "Traumatic", description: "Crush, blast or road injury; often younger people, with other injuries to manage." },
      { name: "Tumour or congenital", description: "Planned surgery for bone or soft tissue tumour, or for a limb difference." }
    ]
  },

  anatomy: {
    text: "In a transtibial amputation the tibia and fibula are divided below the knee and a muscle flap, often from the calf, is brought forward over the bone end. The knee is preserved, so the quadriceps and hamstrings still control the limb. A transfemoral amputation cuts through the thigh muscles; reattaching the adductors and other muscles to bone helps keep the femur aligned. Cut nerves can form sensitive neuromas.",
    structures: [
      { name: "Tibia and fibula", role: "Bone levers; the bone ends are bevelled to reduce pressure on skin" },
      { name: "Posterior muscle flap", role: "Pads the bone end in a common transtibial technique" },
      { name: "Quadriceps and hamstrings", role: "Control the knee of a below-knee limb" },
      { name: "Hip extensors and abductors", role: "Power walking and keep the pelvis level, especially after above-knee amputation" },
      { name: "Tibial and common peroneal nerves", role: "Divided; their ends can become painful neuromas" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The surgical wound has to heal in tissue that may already have poor blood supply, neuropathy or infection. Ischaemic edges, haematoma, infection or a fall onto the limb can break it down, sometimes forcing revision to a higher level. In one diabetic transtibial series, wound healing complications led to transfemoral amputation in 4 of the 31 affected people [r4].\n\nMuscle that has been detached loses length-tension and bulk. Positions of comfort (hip and knee flexed) quickly shorten soft tissue into a contracture that makes prosthetic fitting and standing harder, although fitting is still possible in some people with severe contracture [r5].",
    structures: [
      { name: "Skin and wound", effect: "Delayed healing, dehiscence, infection, blisters from swelling or dressings" },
      { name: "Bone end", effect: "Pressure pain under thin skin; later bony overgrowth, mainly in children" },
      { name: "Nerve ends", effect: "Neuroma pain, alongside phantom sensation and phantom pain" },
      { name: "Remaining foot", effect: "Takes all the load while hopping or transferring; higher ulcer risk" }
    ],
    muscles: [
      { name: "Hip flexors and hamstrings", effect: "Shorten with sitting and pillow positioning, giving hip or knee flexion contracture" },
      { name: "Hip extensors and abductors", effect: "Weaken quickly; needed for gait and transfers" },
      { name: "Arms and trunk", effect: "Must take body weight for transfers and aids" },
      { name: "Contralateral leg", effect: "Often weak from illness and bed rest before surgery" }
    ],
    cellular: [
      { phase: "Inflammation", timing: "Days 0–7", description: "Clot, oedema and inflammatory cells at the wound; swelling is greatest." },
      { phase: "Repair", timing: "Weeks 1–6", description: "Granulation tissue and epithelium close the wound; slower with ischaemia, diabetes or infection." },
      { phase: "Remodelling and limb maturation", timing: "Weeks 6 to 12+ months", description: "Scar gains strength while limb volume continues to shrink, so socket fit changes." }
    ],
    systems: [
      { system: "Nervous", effect: "Changes in peripheral nerves, spinal cord and brain contribute to phantom sensation and pain." },
      { system: "Cardiovascular and respiratory", effect: "Coexisting heart and artery disease limit exercise; prosthetic walking costs more energy, especially above the knee." },
      { system: "Endocrine and renal", effect: "Diabetes and dialysis affect healing, glucose during exercise and limb volume from day to day." },
      { system: "Psychological", effect: "Grief, altered body image, depression and anxiety are common and affect participation." },
      { system: "Musculoskeletal chain", effect: "Back, hip and remaining-knee overload can develop with asymmetrical gait." }
    ]
  },

  grading: {
    system: "Medicare Functional Classification Levels (K-levels) for prosthetic potential (descriptions are a clinical convention; funding schemes differ between countries)",
    grades: [
      { grade: "K0", description: "Cannot or does not have the potential to walk or transfer safely with a prosthesis.", prognosis: "Wheelchair-based goals" },
      { grade: "K1", description: "Transfers or walks on level surfaces at a fixed pace; household walker." },
      { grade: "K2", description: "Manages low barriers such as kerbs and stairs; limited community walker." },
      { grade: "K3", description: "Walks at variable pace and over most barriers; community walker." },
      { grade: "K4", description: "Exceeds basic walking demands, for example sport or a child's activity." }
    ]
  },

  timeframes: {
    summary: "Phases overlap and vary widely with cause, level, wound healing and health. The day ranges are typical clinical guides, not targets.",
    healing: [
      { phase: "Acute post-operative", startDay: 0, endDay: 14, description: "Pain control, wound care, swelling, safe transfers and positioning" },
      { phase: "Wound healing and pre-prosthetic", startDay: 7, endDay: 90, description: "Shaping the limb, strength, single-leg or wheelchair mobility" },
      { phase: "Prosthetic training", startDay: 42, endDay: 365, description: "For suitable people: fitting, gait training and socket changes" },
      { phase: "Lifelong follow-up", startDay: 365, endDay: 730, description: "Limb, socket, remaining foot, fitness and participation" }
    ],
    milestones: [
      { label: "Out of bed and transferring", day: 2, note: "When medically stable (clinical convention)" },
      { label: "Wound healed", day: 42, note: "Often longer with vascular disease (clinical convention)" },
      { label: "First prosthesis", day: 90, note: "Very variable; needs healed wound and stable swelling (clinical convention)" },
      { label: "Annual team review", day: 365, note: "Guideline-supported lifetime care [r1]" }
    ],
    returnToSport: "Goals are individual: safe transfers, household or community walking, work, driving (follow local licensing rules) and sport. Running and sport are realistic for some, mainly fitter people, often with a task-specific prosthesis."
  },

  clinicalPresentation: {
    symptoms: ["Wound pain and residual limb pain", "Phantom sensations or phantom pain, such as cramping, burning or a twisted foot", "Fatigue and breathlessness with effort", "Loss of balance and fear of falling", "Low mood or worry"],
    signs: ["Swollen, bulbous or bruised residual limb early on", "Reduced hip or knee extension", "Weakness of hip extensors, abductors and arms", "Poor sitting or standing balance", "Fragile skin or ulcer risk on the remaining foot"]
  },

  assessment: {
    subjective: [
      "Cause, level, date and surgical notes; weight-bearing orders and any revision",
      "Pre-operative mobility, falls, home layout, stairs and support",
      "Residual limb pain versus phantom pain versus phantom sensation: site, quality, triggers and sleep",
      "Diabetes, heart, kidney and lung history, dialysis days, medicines (anticoagulants, analgesics that cause drowsiness)",
      "Mood, goals and expectations about a prosthesis"
    ],
    observation: ["Dressing or rigid cast, drainage, odour and redness", "Limb shape and swelling", "Skin and pressure areas, including heel of the remaining foot and sacrum", "Sitting posture and resting position of hip and knee"],
    palpation: ["Warmth, tenderness and tense swelling around (not on) a healing wound", "Limb circumference at marked levels once dressings allow", "Pulses, temperature and capillary refill of the remaining foot", "Calf of the remaining leg"],
    rangeOfMotion: ["Hip extension (Thomas test position or prone if safe) on both sides", "Knee extension of a below-knee limb, measured and recorded serially", "Hip abduction and shoulder range"],
    strength: ["Hip extensors and abductors both sides", "Knee extensors", "Shoulder depressors, triceps and grip for transfers and aids"],
    neuro: ["Protective sensation of the remaining foot (for example 10 g monofilament)", "Sensation of the residual limb and tender neuroma points"],
    functional: ["Bed mobility and transfers", "Sitting and single-leg standing balance", "Wheelchair skills", "Hopping distance with a frame only where safe for the remaining leg and the heart", "Prosthetic gait, stairs and getting up from the floor when fitted"],
    specialTests: [
      { name: "Amputee Mobility Predictor (AMP)", purpose: "Judge current and potential walking ability", procedure: "A short performance battery of sitting, transfer, balance and gait items, scored with a prosthesis (AMPPRO) or without (AMPnoPRO).", positive: "Lower scores indicate poorer ambulatory potential. Reliability was high and scores separated Medicare functional levels in the validation study [r6].", refs: ["r6"] },
      { name: "Contracture measurement", purpose: "Detect loss of hip or knee extension early", procedure: "Goniometry of hip extension and knee extension in a consistent position, repeated at least weekly.", positive: "Any loss of extension from baseline or from the other side (clinical convention).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Amputee Mobility Predictor", use: "Mobility potential and progress [r6]" },
      { name: "2-minute walk test", use: "Walking capacity with a prosthesis [r7]" },
      { name: "Timed up and go", use: "Mobility and falls screening" },
      { name: "Locomotor Capabilities Index", use: "Self-reported prosthetic mobility [r7]" },
      { name: "Activities-specific Balance Confidence scale", use: "Balance confidence [r7]" }
    ],
    imaging: [
      { modality: "Plain radiograph", indication: "After a fall onto the limb, or unexplained bony pain", findings: "Fracture, bony spur or signs of bone infection" },
      { modality: "Ultrasound", indication: "Suspected fluid collection, or deep vein thrombosis", findings: "Haematoma, abscess or thrombus" },
      { modality: "Vascular studies", indication: "Poor healing or a threatened remaining limb", findings: "Arterial narrowing or occlusion" }
    ]
  },

  differentials: [
    { name: "Deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "New swelling, warmth or pain in either thigh or calf; not the usual post-operative swelling." },
    { name: "Peripheral arterial disease of the remaining leg", id: "peripheral-arterial-disease", distinguishing: "Calf pain on effort or at rest, cool pale foot, weak pulses." },
    { name: "Diabetes-related foot disease", id: "diabetic-foot-disease", distinguishing: "Painless ulcer, callus or redness on the remaining foot." },
    { name: "Peripheral nerve injury or neuroma", id: "peripheral-nerve-injury", distinguishing: "Sharp, localised pain reproduced by tapping one spot, not a vague phantom feeling." },
    { name: "Complex regional pain syndrome", id: "complex-regional-pain-syndrome", distinguishing: "Disproportionate pain with colour, temperature, sweat and swelling changes in the residual limb." },
    { name: "Lumbar radicular pain", id: "lumbar-disc-herniation", distinguishing: "Phantom-like leg pain that changes with spinal loading, with neurological signs." }
  ],
  redFlags: [
    "Spreading redness, pus, foul odour, black edges, gaping wound or fever: same-day surgical review",
    "Rising residual limb pain, or skin that turns pale, dusky, purple, mottled or cold: possible ischaemia; stop compression and call the surgical team urgently",
    "Under a rigid dressing or cast: new or rising pain, fever, odour, staining, or a dressing that has slipped needs same-day removal and wound inspection by the team",
    "Fall onto the residual limb, with new bleeding, wound opening, sudden swelling or severe pain: stop, cover the wound, call the surgical team",
    "Head strike in a fall, especially on anticoagulant or antiplatelet medicine: urgent medical assessment",
    "Cold, pale, painful or newly ulcerated remaining foot: urgent vascular or foot team review; a suddenly white, cold, numb foot is an emergency",
    "Chest pain, sudden breathlessness, collapse or coughing blood: call an ambulance or the rapid response team",
    "New calf or thigh swelling and pain: same-day medical review for deep vein thrombosis",
    "Confusion, rigors, low blood pressure or fast heart rate: screen for sepsis and escalate immediately",
    "Thoughts of self-harm: do not leave the person unsupported; escalate the same day"
  ],

  management: {
    principles: "Work as a team with the surgeon, rehabilitation physician, nursing, prosthetist, occupational therapist, podiatrist, psychologist and peer supporters. Plan around the person's goals and health, not only the level of amputation. Protect the wound and the remaining foot while keeping the person moving. Decide about a prosthesis through repeated assessment, and treat a wheelchair as a mobility tool, not a failure.",
    medical: [
      { name: "Wound care and dressings (soft, or rigid and semi-rigid)", description: "Guidelines advise considering rigid or semi-rigid dressings [r1]. A Cochrane review of 9 trials in transtibial amputation found the evidence very uncertain for healing, adverse events and walking; it suggests clinicians weigh fall protection against skin risk [r8].", evidence: "very-limited", recommendation: "consider", refs: ["r1", "r8"] },
      { name: "Pain management", description: "Multimodal analgesia planned before surgery and reviewed often; medicines for neuropathic pain may be used. Watch for drowsiness and dizziness before mobilising.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Vascular, diabetes and infection care", description: "Glucose, blood pressure and lipid control, antithrombotic therapy, antibiotics and smoking cessation support.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Psychological care and peer support", description: "Screen mood and offer psychology and peer visitors.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Prosthetic prescription", description: "Socket, suspension, knee and foot matched to ability. Guidelines address microprocessor knees for suitable people with above-knee amputation [r1].", evidence: "moderate", recommendation: "consider", refs: ["r1"] }
    ],
    physio: [
      { name: "Patient and carer education", description: "Positioning, skin and foot checks, falls, pain and what to expect with a prosthesis [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Positioning and range of motion", description: "Keep the knee straight when resting (limb board when sitting), avoid pillows under the knee or between the thighs, and lie prone if tolerated to stretch the hip. Do not use prone if lying flat causes breathlessness or the team has ruled it out (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Early mobility and transfers", description: "Sit out and transfer when medically stable; wheelchair and hopping practice matched to the remaining foot and heart.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Compression for limb shaping", description: "Elastic shrinker sock or figure-of-eight bandage once the team approves; avoid circular turns that constrict (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Targeted gait, balance and strength exercise", description: "In a meta-analysis of 15 trials, specific exercise programmes improved walking speed and 2-minute walk distance more than traditional prosthetic training; balance findings were inconsistent [r7].", evidence: "moderate", recommendation: "recommended", refs: ["r7"] },
      { name: "Mirror therapy or virtual reality for phantom pain", description: "Mirror therapy reduced phantom pain within 1 month in a meta-analysis, with no evidence of a long-term effect [r9]. Another pooled analysis of before-and-after change found similar reductions with mirror therapy and virtual reality [r10].", evidence: "limited", recommendation: "consider", refs: ["r9", "r10"] },
      { name: "Graded motor imagery for phantom pain", description: "Left/right limb recognition, then imagined movements, then mirror movements. Two small trials in upper and lower limb amputation found less phantom pain than with routine or current care [r11,r12]. Stop or step back a stage if it flares pain or distress (clinical convention).", evidence: "limited", recommendation: "consider", refs: ["r11", "r12"] },
      { name: "Relying on passive modalities alone", description: "Passive treatments without graded activity, education and skin care do not build the capacity needed to transfer or walk.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Check the residual limb and the remaining foot every day, using a mirror or a helper.",
      "Keep the knee straight and spend time with the hip extended; comfort positions can cause contracture.",
      "Phantom pain is real and common. Tell the team; there are several things to try.",
      "Night-time trips to the toilet are a high-risk moment: lights on, wheelchair ready, brakes on.",
      "Not using a prosthesis can be the right choice. Independence is the goal."
    ]
  },

  rehab: {
    overview: "Progress by wound status, medical stability, pain and demonstrated safety, not by the calendar. Dosages below are clinical conventions; adjust to heart and lung disease using perceived exertion (about 11–13 out of 20 to start) and the talk test.",
    stages: [
      {
        name: "Acute ward care",
        timeframe: "Days 0–14",
        goals: ["Protect the wound", "Prevent contracture, chest and clot complications", "Safe transfers and wheelchair use"],
        precautions: ["No weight through the residual limb unless the surgeon orders it", "Check glucose, blood pressure and pain first", "Use a transfer belt and two staff if balance is unknown (clinical convention)"],
        exercises: [
          { name: "Breathing and ankle pumps (remaining leg)", dosage: "10 breaths and 10–20 pumps, hourly when awake", figure: { pose: "ex-bed-ankle-pump", view: "lateral" } },
          { name: "Quadriceps sets on the residual limb", dosage: "10 × 5 s, 3–4 times daily", cues: "Below-knee limb only: press the back of the knee down, once the surgeon allows it", figure: { pose: "ex-quad-set", view: "lateral" } },
          { name: "Bed mobility and bridging on the sound leg", dosage: "2 × 8, twice daily", cues: "Push through the elbows and remaining foot; protect its heel and skip the leg if the foot is ulcerated", figure: { pose: "ex-bed-bridge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sitting balance on the edge of the bed", dosage: "3–5 min, building up", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Medically stable and wound intact", "Transfers with no more than one assistant", "Sits unsupported safely"]
      },
      {
        name: "Pre-prosthetic rehabilitation",
        timeframe: "Weeks 2–8 or until healed",
        goals: ["Full hip and knee extension", "Shape and de-sensitise the limb", "Strength and fitness for walking or wheelchair"],
        precautions: ["Stop compression if it causes pain, colour change or skin marks that do not fade", "Limit hopping if the remaining foot has neuropathy, ulcer or deformity, or with cardiac symptoms"],
        exercises: [
          { name: "Hip extension over a towel roll", dosage: "3 × 10, 3–5 s hold, daily", cues: "Roll under the thigh, clear of the wound and limb end; keep the pelvis flat. Start when the surgeon allows", figure: { pose: "ex-residual-limb-extension", view: "lateral", props: ["mat"] } },
          { name: "Prone lying", dosage: "10–20 min, once or twice daily if tolerated", cues: "Turn the head either way; pillow under the chest if needed", figure: { pose: "ex-prone-lie", view: "lateral" } },
          { name: "Side-lying hip abduction and extension", dosage: "3 × 10 each side, 3 times a week", figure: { pose: "ex-clamshell", view: "lateral", props: ["mat"] } },
          { name: "Arm cycling", dosage: "10–20 min, 3–5 days a week at RPE 11–13", figure: { pose: "ex-arm-cycle", view: "lateral" } },
          { name: "Desensitisation and scar care", dosage: "Gentle tapping, touch and massage of healed skin, several times daily" }
        ],
        progressionCriteria: ["Wound healed and cleared by the surgeon", "Hip and knee extension adequate for a socket", "Stable limb volume and tolerable pain", "Team agrees prosthetic goals"]
      },
      {
        name: "Prosthetic gait training",
        timeframe: "From fitting, typically over months",
        goals: ["Don and doff correctly", "Build wear time without skin damage", "Walk, turn and manage obstacles"],
        precautions: ["Check the limb after each early wear session", "Do not walk on broken skin unless the team approves", "Re-check socket fit as the limb shrinks and after dialysis"],
        exercises: [
          { name: "Weight shift in parallel bars", dosage: "3 × 10 each direction", cues: "Hip over the foot, trunk upright", figure: { pose: "ex-weight-shift", view: "anterior", props: ["parallel-bars"] } },
          { name: "Sit-to-stand", dosage: "3 × 5–10", cues: "Share load across both legs", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Stepping over obstacles", dosage: "3 × 5 each leg", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Treadmill or overground walking", dosage: "Intervals building to 20–30 min, RPE 11–13", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } }
        ],
        progressionCriteria: ["Wears the prosthesis for daily tasks without skin breakdown", "Safe on level ground with the chosen aid", "Manages the home entry and toilet"]
      },
      {
        name: "Community and lifelong",
        timeframe: "Months onwards",
        goals: ["Community mobility and participation", "Fitness and cardiovascular risk reduction", "Falls recovery and prevention"],
        precautions: ["Seek review for any skin break, new pain or poor socket fit"],
        exercises: [
          { name: "Single-leg balance on the prosthesis", dosage: "3 × 20–30 s, with a rail", figure: { pose: "ex-single-leg-balance", view: "anterior" } },
          { name: "Progressive strength training", dosage: "2 or more days a week, 8–12 reps", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Aerobic activity of choice", dosage: "Build towards 150 min a week of moderate activity as health allows", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Floor transfer practice", dosage: "2–3 supervised repetitions until confident" }
        ],
        progressionCriteria: ["Personal goals met", "Independent skin, foot and socket checks", "Knows how to get back to review"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Healed, resilient skin with good socket fit (clinical convention)", "Cardiac and vascular clearance where relevant", "Safe balance, falls recovery and task-specific skills", "Remaining foot checked and protected"],
    tests: ["Amputee Mobility Predictor", "Walk tests", "Task-specific trial under supervision"]
  },
  prognosis: "Outcome depends on the cause, level, age, health and support. In a diabetic transtibial series, 64 of 102 people were walking with a prosthesis at final follow-up; calculated 5-year survival was 68.8% in those who walked and 30.1% in those who could not, and dialysis was linked to worse results [r4]. This association does not show that walking itself prolongs life. In the same series, contralateral foot problems occurred in 33 of 97 people and 10 had a transtibial amputation of the other leg [r4].",
  prevention: [
    "Screen feet at least annually in diabetes for loss of protective sensation and arterial disease, more often at higher risk [r13]",
    "Teach daily foot care and not walking without suitable protection; treat pre-ulcer lesions; therapeutic footwear for moderate to high risk [r13]",
    "Stop smoking and manage glucose, blood pressure and lipids",
    "Falls prevention at every stage of recovery [r14]"
  ],
  clinicalPearls: [
    "The remaining foot is now the most important limb to protect: inspect its heel and toes at every visit.",
    "A pillow under the knee feels kind and causes contracture.",
    "People fall because the absent leg feels present on waking; plan for the night.",
    "Separate residual limb pain, phantom pain and phantom sensation: each points to different action.",
    "Falls risk is raised at every stage, so re-assess whenever the setting or equipment changes [r14]."
  ],
  related: ["diabetic-foot-disease", "peripheral-arterial-disease", "type-2-diabetes", "frailty-falls", "pressure-injury", "polytrauma"],

  safety: {
    beforeTreatment: [
      "Surgical orders: level, weight-bearing, dressing or cast, drains, when compression may start",
      "Heart history and current symptoms: transfers, hopping and prosthetic walking are a high load; beta-blockers blunt heart rate, so use perceived exertion",
      "Observations, oxygen needs, blood glucose, haemoglobin, infection markers, dialysis timing and anticoagulation",
      "Pain, sedation, nerve block or epidural, and sensation and power of the remaining leg before standing",
      "Skin of the sacrum and remaining heel; wound drainage; symptoms of clot or chest problems"
    ],
    stopCriteria: [
      "Chest pain, new breathlessness, syncope or new arrhythmia: stop and activate emergency response (clinical convention; follow local policy)",
      "New wound bleeding, gaping or a sudden increase in drainage: cover and call the surgical team (clinical convention; follow local policy)",
      "Residual limb turning dusky, mottled or cold, or pain rising sharply: remove compression and call the surgical team (clinical convention; follow local policy)",
      "Dizziness, pallor or a marked fall in blood pressure on sitting or standing; SpO2 below the prescribed target (clinical convention; follow local policy)",
      "Symptoms of low blood glucose: stop, check and treat by local protocol",
      "Fall or near-fall with limb impact: assess before moving on and report it"
    ],
    precautions: [
      "Falls precautions at all times; risk is raised on the ward, in rehabilitation and at home [r14]",
      "No weight bearing through a new residual limb without a surgical order; do not pull on it during transfers",
      "Protect the remaining foot: footwear for every stand and pivot, pressure relief for the heel in bed",
      "Infection control for open wounds",
      "Dialysis fistula: find the side first; no blood pressure cuff or constriction on that arm, and check with the renal team before loading it through crutches or frames (clinical convention)"
    ]
  },

  references: [
    { id: "r1", citation: "Webster JB, Crunkhorn A, Sall J, et al. Clinical practice guidelines for the rehabilitation of lower limb amputation: an update from the Department of Veterans Affairs and Department of Defense. Am J Phys Med Rehabil. 2019;98(9):820-829.", pmid: "31419214", doi: "10.1097/PHM.0000000000001213", type: "clinical-practice-guideline", year: 2019 },
    { id: "r2", citation: "Speckman RA, Carroll MK, Crunkhorn A, et al. Clinician's guide to the 2024 VA/DoD clinical practice guideline for the rehabilitation of individuals with lower limb amputation. Am J Phys Med Rehabil. 2026;105(7):637-648.", pmid: "42308375", doi: "10.1097/PHM.0000000000002995", type: "clinical-practice-guideline", year: 2026 },
    { id: "r3", citation: "Limakatso K, Bedwell GJ, Madden VJ, et al. The prevalence and risk factors for phantom limb pain in people with amputations: a systematic review and meta-analysis. PLoS One. 2020;15(10):e0240431.", pmid: "33052924", doi: "10.1371/journal.pone.0240431", type: "meta-analysis", year: 2020 },
    { id: "r4", citation: "Wukich DK, Ahn J, Raspovic KM, et al. Comparison of transtibial amputations in diabetic patients with and without end-stage renal disease. Foot Ankle Int. 2017;38(4):388-396.", pmid: "28103735", doi: "10.1177/1071100716688073", type: "cohort", year: 2017 },
    { id: "r5", citation: "Poonsiri J, Dijkstra PU, Geertzen JHB. Fitting transtibial and transfemoral prostheses in persons with a severe flexion contracture: problems and solutions - a systematic review. Disabil Rehabil. 2022;44(15):3749-3759.", pmid: "33683989", doi: "10.1080/09638288.2021.1893393", type: "systematic-review", year: 2022 },
    { id: "r6", citation: "Gailey RS, Roach KE, Applegate EB, et al. The amputee mobility predictor: an instrument to assess determinants of the lower-limb amputee's ability to ambulate. Arch Phys Med Rehabil. 2002;83(5):613-627.", pmid: "11994800", doi: "10.1053/apmr.2002.32309", type: "diagnostic-accuracy", year: 2002 },
    { id: "r7", citation: "Abou L, Fliflet A, Zhao L, et al. The effectiveness of exercise interventions to improve gait and balance in individuals with lower limb amputations: a systematic review and meta-analysis. Clin Rehabil. 2022;36(7):857-872.", pmid: "35254152", doi: "10.1177/02692155221086204", type: "meta-analysis", year: 2022 },
    { id: "r8", citation: "Kwah LK, Webb MT, Goh L, et al. Rigid dressings versus soft dressings for transtibial amputations. Cochrane Database Syst Rev. 2019;6(6):CD012427.", pmid: "31204792", doi: "10.1002/14651858.CD012427.pub2", type: "systematic-review", year: 2019 },
    { id: "r9", citation: "Xie HM, Zhang KX, Wang S, et al. Effectiveness of mirror therapy for phantom limb pain: a systematic review and meta-analysis. Arch Phys Med Rehabil. 2022;103(5):988-997.", pmid: "34461084", doi: "10.1016/j.apmr.2021.07.810", type: "meta-analysis", year: 2022 },
    { id: "r10", citation: "Rajendram C, Ken-Dror G, Han T, et al. Efficacy of mirror therapy and virtual reality therapy in alleviating phantom limb pain: a meta-analysis and systematic review. BMJ Mil Health. 2022;168(2):173-177.", pmid: "35042760", doi: "10.1136/bmjmilitary-2021-002018", type: "meta-analysis", year: 2022 },
    { id: "r11", citation: "Limakatso K, Madden VJ, Manie S, et al. The effectiveness of graded motor imagery for reducing phantom limb pain in amputees: a randomised controlled trial. Physiotherapy. 2020;109:65-74.", pmid: "31992445", doi: "10.1016/j.physio.2019.06.009", type: "rct", year: 2020 },
    { id: "r12", citation: "Rierola-Fochs S, Terradas-Monllor M, Grau-Carrión S, et al. Graded motor imagery (GRAMI protocol) for phantom limb pain: a randomised clinical trial of home-based intervention. Eur J Pain. 2026;30(1):e70167.", pmid: "41255083", doi: "10.1002/ejp.70167", type: "rct", year: 2026 },
    { id: "r13", citation: "Bus SA, Sacco ICN, Monteiro-Soares M, et al. Guidelines on the prevention of foot ulcers in persons with diabetes (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3651.", pmid: "37302121", doi: "10.1002/dmrr.3651", type: "clinical-practice-guideline", year: 2024 },
    { id: "r14", citation: "Steinberg N, Gottlieb A, Siev-Ner I, et al. Fall incidence and associated risk factors among people with a lower limb amputation during various stages of recovery - a systematic review. Disabil Rehabil. 2019;41(15):1778-1787.", pmid: "29540083", doi: "10.1080/09638288.2018.1449258", type: "systematic-review", year: 2019 }
  ],

  animation: {
    title: "Life after a below-knee amputation",
    phases: [
      {
        type: "moi", label: "Early days", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "patient", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "frame-walk-r" }, // never seen: it parks the frame past the foot of the bed until it is needed
          { t: 0, pose: "bed-semi" },
          { t: 2.4, pose: "bed-semi" },
          { t: 4.2, pose: "bed-edge" },
          { t: 6.2, pose: "amputee-stand", joints: { shoulderR: 25, shoulderL: 25, elbowR: 35, elbowL: 35 } }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "frame", type: "walking-frame" }],
        highlights: [{ t: [0.5, 7], at: "shinR" }],
        captions: [
          { t: 0, text: "After a right below-knee amputation, the wound is dressed and protected." },
          { t: 2.4, text: "Sitting out early helps the chest, circulation and confidence once medically stable." },
          { t: 5.0, text: "Standing on one leg with a frame needs care: falls can reopen the wound." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "kneeR", captions: [{ t: 0, text: "Zooming into the leg below the right knee." }] },
      {
        type: "closeup", label: "The residual limb", duration: 11, scene: "residual-limb",
        actions: [
          { t: 0, do: "show", target: "distalLeg", dur: 0.1 },
          { t: 0, do: "hide", target: "prosthesis", dur: 0.1 },
          { t: 0.6, do: "occlude", target: "poplitealArtery", at: 0.7 },
          { t: 0.6, do: "label", target: "poplitealArtery", text: "Poor blood supply" },
          { t: 2.6, do: "hide", target: "distalLeg", dur: 1 },
          { t: 2.6, do: "reset", target: "poplitealArtery", dur: 1 },
          { t: 3.0, do: "camera", at: "nerveEnd", zoom: 1.35, dur: 1 },
          { t: 3.4, do: "label", target: "poplitealArtery", at: "distalEnd", text: "Muscle flap covers bone" },
          { t: 4.7, do: "fade", target: "skin", to: 0.6, dur: 0.1 },
          { t: 4.8, do: "swell", target: "skin", amount: 0.6 },
          { t: 4.8, do: "label", target: "poplitealArtery", at: "sutureLine", text: "Swelling and healing wound" },
          { t: 6.0, do: "fade", target: "skin", to: 0.25 },
          { t: 6.2, do: "irritate", target: "tibialNerve" },
          { t: 6.2, do: "pain", at: "nerveEnd", hold: 1.4 },
          { t: 6.2, do: "label", target: "tibialNerve", at: "nerveEnd", text: "Cut nerve end" },
          { t: 7.8, do: "spasm", target: "hamstrings" },
          { t: 7.8, do: "label", target: "tibialNerve", at: "popliteal", text: "Knee flexion tightness" },
          { t: 9.2, do: "reset", target: "skin" },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 },
          { t: 9.4, do: "show", target: "prosthesis", dur: 1 },
          { t: 9.6, do: "label", target: "poplitealArtery", at: "distalEnd", text: "Prosthesis, if suitable" }
        ],
        captions: [
          { t: 0, text: "Blocked arteries, often with diabetes, can leave tissue unable to survive." },
          { t: 2.6, text: "The lower leg is removed and muscle and skin are closed over the bone ends." },
          { t: 4.8, text: "Early swelling settles over weeks, with compression once the team approves." },
          { t: 6.2, text: "Cut nerves can cause tender spots, and many people feel phantom pain." },
          { t: 7.8, text: "A bent resting knee tightens quickly, so keep it straight." },
          { t: 9.4, text: "Once healed and assessed, some people are fitted with a prosthesis." }
        ]
      },
      {
        type: "micro", label: "Wound healing", duration: 9, tissue: "skin",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.2, stage: "ischaemia" }, { t: 2.4, stage: "necrosis" }, { t: 3.8, stage: "inflammation" },
          { t: 5.2, stage: "granulation" }, { t: 6.6, stage: "epithelialisation" }, { t: 7.8, stage: "scar" }
        ],
        captions: [
          { t: 0, text: "Healthy skin depends on a steady supply of blood and on protective sensation." },
          { t: 1.2, text: "Starved of blood, cells run short of oxygen." },
          { t: 2.4, text: "Dead tissue cannot heal and invites infection." },
          { t: 3.8, text: "After surgery, inflammation clears debris at the new wound." },
          { t: 5.2, text: "New vessels and connective tissue fill the gap; poor circulation slows this." },
          { t: 6.6, text: "Skin cells cover the surface." },
          { t: 7.8, text: "The scar strengthens slowly; loading and massage are graded." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H4" }
};
