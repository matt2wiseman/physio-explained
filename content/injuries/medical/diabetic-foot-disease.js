export default {
  id: "diabetic-foot-disease",
  name: "Diabetic foot disease",
  shortName: "Diabetic foot disease",
  aka: ["diabetes-related foot disease", "diabetic foot ulcer", "DFU", "diabetic foot infection", "Charcot foot", "Charcot neuro-osteoarthropathy"],
  region: "medical",
  tissues: ["skin", "nerve", "vascular", "bone"],
  onset: "acute-or-gradual",
  mechanismType: ["metabolic", "vascular", "infective", "compression"],
  populations: ["people with diabetes and loss of protective sensation", "people with diabetes and peripheral artery disease", "people with a previous foot ulcer or amputation", "people on dialysis"],
  sports: [],
  urgency: "urgent",
  summary: "Ulcers, infection and Charcot foot in people with diabetes, driven by lost sensation, deformity and poor blood supply. A hot swollen foot is Charcot or infection until excluded. Offload and refer early.",
  keyFacts: [
    { label: "How common", value: "About 18.6 million people worldwide have a diabetes-related foot ulcer each year" },
    { label: "Recurrence", value: "About 42% at 1 year and 65% at 5 years after healing" },
    { label: "Key test", value: "10 g (5.07) monofilament for loss of protective sensation, plus pulses and toe pressures" },
    { label: "Key treatment", value: "Offloading: a non-removable knee-high device first for plantar forefoot and midfoot ulcers, unless contraindicated" },
    { label: "Red flag", value: "Hot, red, swollen foot, spreading redness, fever or a black toe: same-day review" }
  ],
  overview: "Diabetes-related foot disease covers foot ulcers, infection, gangrene and Charcot neuro-osteoarthropathy (Charcot foot) in people with diabetes. About 18.6 million people worldwide have a foot ulcer each year, and ulcers come before 80% of leg amputations in people with diabetes [r1].\n\nThree things combine: loss of protective sensation, foot deformity with high pressure, and often peripheral artery disease (PAD) [r1]. Injury goes unnoticed, the person keeps walking on it, and healing is slow.\n\nCare is multidisciplinary (podiatry, medical, vascular, infectious diseases, orthotics, nursing, physiotherapy). The physiotherapist screens feet, protects the foot while keeping the rest of the person active, and teaches safe mobility with offloading [r2,r3].",

  epidemiology: {
    text: "Approximately 18.6 million people worldwide are affected by a diabetes-related foot ulcer each year. About 50–60% of ulcers become infected, and about 20% of moderate to severe infections lead to lower limb amputation. Five-year mortality after a foot ulcer is about 30%, and more than 70% after a major amputation [r1]. About half of people with diabetes and a foot ulcer have PAD [r4]. Charcot foot affects roughly 0.3% of people with diabetes [r1].",
    riskFactors: {
      intrinsic: ["Previous foot ulcer or amputation (strongest)", "Loss of protective sensation", "Peripheral artery disease", "Foot deformity, limited ankle dorsiflexion (equinus) and prominent metatarsal heads", "Kidney failure and dialysis", "Poor vision and reduced ability to reach or inspect the feet"],
      extrinsic: ["Ill-fitting footwear or walking barefoot (modifiable)", "Untreated callus, blisters and nail problems (modifiable)", "Heat sources such as heaters and hot water on an insensate foot (modifiable)", "Long walking bouts without checking the feet (modifiable)"]
    }
  },

  mechanism: {
    summary: "Repeated pressure and shear from walking act on a foot that cannot feel them. Callus builds, the tissue beneath bleeds and breaks down, and reduced arterial supply and infection stop it closing. In Charcot foot, often after minor injury, uncontrolled inflammation weakens bone and joints.",
    sequence: [
      "Sensory neuropathy removes protective pain.",
      "Motor neuropathy changes foot shape; autonomic neuropathy dries the skin.",
      "Pressure peaks under deformities and callus forms.",
      "Bleeding under the callus breaks through as an ulcer [r1].",
      "The person keeps walking because it does not hurt.",
      "PAD limits oxygen and antibiotic delivery, so healing stalls.",
      "Bacteria invade soft tissue and may reach bone."
    ],
    variants: [
      { name: "Constant low pressure", description: "Tight shoes cause pressure necrosis, often at the toes and foot borders [r1]." },
      { name: "Direct trauma", description: "A sharp object or stone in the shoe causes mechanical damage [r1]." },
      { name: "Thermal injury", description: "Burns from hot water, heaters or hot ground that are not felt." },
      { name: "Active Charcot foot", description: "Inflammation with bone and joint destruction in a neuropathic foot, often after minor or forgotten trauma; midfoot collapse (rocker-bottom) is a late sign [r5]." }
    ]
  },

  anatomy: {
    text: "The plantar skin, fat pads and metatarsal heads take body weight many times a day. Intrinsic foot muscles hold the toes and arch, the first metatarsophalangeal joint and ankle must dorsiflex for roll-off, and small dermal vessels and sensory endings protect the skin.",
    structures: [
      { name: "Plantar skin and fat pad", role: "Spreads load and resists shear" },
      { name: "Sensory nerve endings", role: "Warn of pressure, heat and injury" },
      { name: "Autonomic nerve fibres", role: "Control sweating and skin blood flow" },
      { name: "Intrinsic foot muscles", role: "Keep toes straight and support the arch" },
      { name: "Arteries of the leg and foot", role: "Supply oxygen needed to heal and fight infection" },
      { name: "Midfoot joints and ligaments", role: "Hold the arch; common Charcot site" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Neuropathy, deformity and high pressure lead to callus, bleeding beneath it and a full-thickness ulcer [r1]. Ischaemia from PAD limits repair [r4]. Infection spreads along tissue planes and can reach bone (osteomyelitis) [r6].\n\nCharcot foot is now regarded as an inflammatory syndrome: cytokines drive osteoclast activity (via the RANKL pathway) and, because pain is blunted, the person keeps loading the injured foot, so fractures, subluxation and collapse progress [r5].",
    structures: [
      { name: "Skin and subcutaneous tissue", effect: "Callus, blister, ulcer, maceration or necrosis" },
      { name: "Bone", effect: "Osteomyelitis under an ulcer; fracture and resorption in Charcot foot" },
      { name: "Joints", effect: "Subluxation and midfoot collapse in Charcot foot" },
      { name: "Arteries", effect: "Atherosclerosis and medial calcification, which can make ankle pressures falsely high [r1]" }
    ],
    muscles: [
      { name: "Intrinsic foot muscles", effect: "Weakness and wasting; clawed or hammer toes" },
      { name: "Gastrocnemius–soleus", effect: "Tightness or reduced dorsiflexion raises forefoot pressure [r1]" },
      { name: "Hip and knee extensors", effect: "Deconditioning when walking is restricted for offloading" }
    ],
    cellular: [
      { phase: "Injury without warning", timing: "Days", description: "Repeated load damages tissue beneath callus." },
      { phase: "Stalled inflammation", timing: "Weeks", description: "High glucose, ischaemia and bacteria keep the wound in a prolonged inflammatory state." },
      { phase: "Granulation and epithelialisation", timing: "Weeks to months", description: "Proceeds only if pressure is removed, blood supply is adequate and infection controlled." },
      { phase: "Fragile remodelled tissue", timing: "Months to years", description: "A healed site remains at high risk; think of it as remission, not cure." }
    ],
    systems: [
      { system: "Nervous", effect: "Sensory loss, motor weakness, autonomic dysfunction and poorer balance with falls risk" },
      { system: "Vascular", effect: "PAD and high cardiovascular risk" },
      { system: "Immune", effect: "Infection signs may be blunted even when infection is serious" },
      { system: "Renal", effect: "Kidney disease, especially dialysis, raises ulcer and amputation risk" },
      { system: "Psychological", effect: "Distress, social isolation and low adherence to offloading are common" }
    ]
  },

  grading: {
    system: "IWGDF foot-risk categories (screening); ulcers are further described by depth, ischaemia and infection (e.g. SINBAD or WIfI)",
    grades: [
      { grade: "0 (very low)", description: "No loss of protective sensation and no PAD; screen yearly [r1,r3]." },
      { grade: "1 (low)", description: "Loss of protective sensation or PAD; review every 6–12 months [r1]." },
      { grade: "2 (moderate)", description: "Two or more of loss of protective sensation, PAD and foot deformity; review every 3–6 months [r1]." },
      { grade: "3 (high)", description: "Previous ulcer or amputation, or end-stage kidney disease; review every 1–3 months [r1]." },
      { grade: "Active disease", description: "Ulcer, infection or Charcot foot: rapid referral to the multidisciplinary foot team [r1]." }
    ]
  },

  timeframes: {
    summary: "Only about 30–40% of ulcers are healed at 12 weeks, and recurrence is common [r1]. Phase days below are typical clinical ranges and vary widely with blood supply, infection and offloading.",
    healing: [
      { phase: "Assessment and stabilisation", startDay: 0, endDay: 14, description: "Offload, treat infection, check circulation." },
      { phase: "Wound healing", startDay: 7, endDay: 180, description: "Debridement, dressings and offloading until closed." },
      { phase: "Charcot immobilisation", startDay: 0, endDay: 365, description: "Casting until swelling settles and foot temperature is within 2°C of the other side [r5]; often many months." },
      { phase: "Remission and prevention", startDay: 90, endDay: 1825, description: "Protective footwear, checks and graded activity; lifelong." }
    ],
    milestones: [
      { label: "Offloading fitted", day: 1 },
      { label: "Healing progress reviewed", day: 28, note: "Little change in size should prompt reassessment (clinical convention)" },
      { label: "Many ulcers still open", day: 84, note: "About 30–40% healed by 12 weeks" },
      { label: "First-year recurrence window ends", day: 365 }
    ],
    returnToSport: "No fixed timeline. Weight-bearing activity is rebuilt gradually only after the ulcer has healed or the Charcot foot is inactive, in protective footwear, with daily foot checks."
  },

  clinicalPresentation: {
    symptoms: ["Often painless; numbness, tingling or burning", "Discharge, odour or stain on a sock", "Swelling or a shoe that no longer fits", "Fever, feeling unwell or rising glucose with infection"],
    signs: ["Callus with dark blood beneath, blister or ulcer", "Redness, warmth, induration or pus", "Unilateral hot swollen foot with intact skin (think Charcot)", "Cold, pale or dusky foot, absent pulses, black toe", "Claw toes, prominent metatarsal heads, rocker-bottom midfoot"]
  },

  assessment: {
    subjective: [
      "Diabetes duration, recent glucose, medicines (insulin or sulfonylureas cause hypoglycaemia).",
      "Previous ulcer, amputation, Charcot foot, revascularisation or dialysis.",
      "Who checks the feet, vision, footwear worn indoors and out, daily steps and occupation.",
      "Fever, rigors, malaise, rest pain, night pain and claudication.",
      "What offloading device was prescribed and how many hours it is actually worn."
    ],
    observation: ["Both feet including between toes, heels and nails", "Ulcer site, size, depth, discharge and surrounding colour", "Footwear wear pattern and inside of shoes", "Gait with and without the device; balance"],
    palpation: ["Skin temperature compared side to side", "Dorsalis pedis and posterior tibial pulses (palpable pulses do not exclude PAD)", "Capillary refill, oedema and calf tenderness"],
    rangeOfMotion: ["Ankle dorsiflexion with knee straight and bent (limit raises forefoot load) [r1]", "First metatarsophalangeal joint extension", "Hip and knee range for device clearance and transfers"],
    strength: ["Toe flexors and intrinsics (not on an ulcerated foot with resistance)", "Ankle dorsiflexors and plantarflexors", "Hip and knee strength for sit-to-stand and crutch or frame use"],
    neuro: ["10 g monofilament at three or more sites per foot [r1]", "128 Hz tuning fork or Ipswich touch test if no monofilament [r1]", "Proprioception and ankle reflexes"],
    functional: ["Sit-to-stand and transfers with restricted weight-bearing", "Walking with the device and aid, including stairs", "Falls risk and ability to inspect the soles (mirror or helper)"],
    specialTests: [
      { name: "Monofilament (5.07/10 g)", purpose: "Loss of protective sensation", procedure: "With eyes closed, press until the filament bends at at least three plantar sites; avoid callus and ulcer.", positive: "Site not felt", lrPositive: "Likelihood ratio for later ulceration 11–16", refs: ["r1"] },
      { name: "Probe-to-bone", purpose: "Osteomyelitis under an ulcer", procedure: "Performed by a trained wound clinician with a sterile blunt probe.", positive: "Hard, gritty bone felt", lrPositive: "About 14 when positive with plain radiograph changes and high pretest probability", refs: ["r1"] },
      { name: "Toe-brachial index", purpose: "PAD when arteries are calcified", procedure: "Toe and arm systolic pressures at rest.", positive: "Below 0.70 is consistent with PAD", refs: ["r1"] },
      { name: "Ankle-brachial index", purpose: "PAD screen", procedure: "Doppler ankle and arm pressures.", positive: "Below 0.90; a high or normal value can be falsely reassuring in diabetes", refs: ["r1"] },
      { name: "Temperature comparison", purpose: "Charcot activity or pre-ulcer inflammation", procedure: "Infrared thermometer at matching sites after shoes are off for a few minutes (clinical convention).", positive: "More than 2°C difference", refs: ["r1", "r5"] }
    ],
    clinicalRules: [
      { name: "Hot swollen foot rule", description: "A hot, red, swollen foot in neuropathy is Charcot foot or infection (also consider DVT, gout, fracture) until excluded: stop weight-bearing, immobilise and offload in a knee-high device while tests are done, and refer the same day. A normal X-ray does not exclude early Charcot foot [r5,r9]." },
      { name: "Urgent vascular referral", description: "With a foot ulcer, urgent vascular imaging and possible revascularisation if ankle pressure is under 50 mm Hg, ABI under 0.5, toe pressure under 30 mm Hg or TcPO2 under 25 mm Hg; also urgent if PAD comes with foot infection (IWGDF 2019 wording, adopted in Australia) [r13]." }
    ],
    outcomeMeasures: [
      { name: "Ulcer area and depth (photographed)", use: "Healing progress" },
      { name: "SINBAD or WIfI score", use: "Severity and communication" },
      { name: "Timed Up and Go and 30-second sit-to-stand", use: "Function and falls risk during offloading" },
      { name: "Daily steps and device wear time", use: "Load and adherence" }
    ],
    imaging: [
      { modality: "Plain radiograph (weight-bearing only if safe)", indication: "Ulcer with possible bone involvement, hot swollen foot", findings: "May be normal early in Charcot foot; later fracture, dislocation or erosion [r5]" },
      { modality: "MRI", indication: "Suspected Charcot or osteomyelitis with unclear films", findings: "Marrow oedema, abscess, early changes [r5]" },
      { modality: "Arterial duplex, CT or MR angiography", indication: "PAD with non-healing ulcer", findings: "Level and length of arterial disease for revascularisation [r4]" },
      { modality: "Bloods", indication: "Suspected infection", findings: "White cell count, CRP, ESR; a very high ESR supports osteomyelitis [r1]" }
    ]
  },

  differentials: [
    { name: "Cellulitis or deep infection", distinguishing: "Often a skin break; may have fever. Can coexist with Charcot foot." },
    { name: "Deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "Calf and whole-leg swelling; needs ultrasound." },
    { name: "Gout or other inflammatory arthritis", distinguishing: "Painful joint flare, history of gout; urate and joint aspiration." },
    { name: "Ischaemic ulcer from PAD without neuropathy", id: "peripheral-arterial-disease", distinguishing: "Painful, punched-out, pale base, toes and borders, absent pulses." },
    { name: "Venous ulcer", id: "chronic-venous-insufficiency", distinguishing: "Gaiter area above the medial ankle, oedema and pigmentation." },
    { name: "Painful neuropathy without foot lesion", id: "diabetic-peripheral-neuropathy", distinguishing: "Symmetrical symptoms, intact skin, normal temperature." }
  ],
  redFlags: [
    "Fever, rigors, confusion, low blood pressure or fast heart rate with a foot wound: possible sepsis; call an ambulance or rapid response now.",
    "Spreading redness, pus, foul odour, crepitus, bullae or necrosis: same-day emergency medical and surgical review.",
    "Hot swollen foot: stop weight-bearing, immobilise and refer the same day for Charcot foot or infection [r5,r9].",
    "Cold, pale, painful or newly blue or black foot or toe: emergency vascular review.",
    "New ulcer in a person on dialysis, with PAD or previous amputation: urgent foot-team referral."
  ],

  management: {
    principles: "Protect the foot, restore blood supply, control infection and keep the person moving safely. Refer any ulcer to a multidisciplinary foot service early [r1,r2]. Exercise prescription must respect the wound: load the rest of the body while the foot is offloaded. The IWGDF has a separate guideline for active Charcot foot [r9].",
    medical: [
      { name: "Multidisciplinary foot care with debridement", description: "Regular sharp debridement, moisture-appropriate dressings and coordinated care; multidisciplinary care is associated with fewer major amputations [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Antibiotics and surgery for infection", description: "Antimicrobial therapy and, when needed, surgery for soft tissue and bone infection [r6]. Antibiotics are not used for uninfected ulcers (clinical convention). Physio: watch for spreading signs.", evidence: "moderate", recommendation: "recommended", refs: ["r6"] },
      { name: "Revascularisation assessment", description: "Vascular team decides on endovascular or bypass surgery for ischaemic ulcers [r4].", evidence: "moderate", recommendation: "recommended", refs: ["r4"] },
      { name: "Surgical offloading", description: "Achilles lengthening, metatarsal head resection or toe tenotomy when device treatment fails or suits the lesion [r7].", evidence: "limited", recommendation: "consider", refs: ["r7"] },
      { name: "Adjuncts (e.g. negative pressure, hyperbaric or topical oxygen)", description: "Selected wounds only; hyperbaric results are conflicting [r1].", evidence: "conflicting", recommendation: "consider", refs: ["r1"] }
    ],
    physio: [
      { name: "Non-removable knee-high offloading", description: "First choice for neuropathic plantar forefoot or midfoot ulcers (cast or walker made non-removable), fitted by the foot team; physio teaches gait, stairs and falls safety [r7,r8]. Not for moderate or severe infection or ischaemia, mild infection with mild ischaemia, or high falls risk; a large deformity may not fit a prefabricated walker [r8].", evidence: "strong", recommendation: "recommended", refs: ["r7", "r8"] },
      { name: "Removable devices or footwear with felted foam", description: "Second and third choices when non-removable is contraindicated or not tolerated [r7]. Stress wearing it for every step, including at night and indoors.", evidence: "moderate", recommendation: "consider", refs: ["r7", "r8"] },
      { name: "Charcot offloading and immobilisation", description: "Knee-high cast, reduced weight-bearing with crutches, frame or wheelchair as directed [r5].", evidence: "limited", recommendation: "recommended", refs: ["r5"] },
      { name: "Foot–ankle exercise for people at risk without an ulcer", description: "8–12 weeks of foot and ankle mobility and strength. It likely improves joint range and neuropathy symptoms, but has not been shown to prevent ulcers [r10]; the IWGDF suggests considering it at low to moderate risk [r3].", evidence: "limited", recommendation: "consider", refs: ["r10", "r3"] },
      { name: "Graded weight-bearing activity for intact feet", description: "In neuropathy, an exercise and walking programme did not significantly raise ulcer rates [r11]. An increase of about 1000 steps a day is likely safe for low–moderate risk [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r11", "r3"] },
      { name: "Upper limb, trunk and seated aerobic exercise during offloading", description: "Arm ergometry, seated resistance and, if the device allows, static cycling approved by the team [r12].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r12"] },
      { name: "Walking programmes or aquatic exercise with an unhealed plantar ulcer", description: "Do not add walking load to an open plantar ulcer or active Charcot foot; avoid aquatic exercise with an unhealed plantar ulcer [r12].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r12"] },
      { name: "Foot self-care education and skin temperature checks", description: "Daily inspection, never barefoot, fitted footwear; temperature monitoring with walking less when a site is over 2°C warmer reduces ulcer risk [r1,r3].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r3"] }
    ],
    education: [
      "No pain does not mean no damage. Look at your feet every day.",
      "Wear your offloading device for every step, including short trips indoors.",
      "Hot, red or swollen foot, a new wound or feeling unwell: get seen the same day.",
      "Never walk barefoot or use heat packs, heaters or hot water on your feet.",
      "A healed ulcer is in remission: keep checks and protective footwear for life."
    ]
  },

  rehab: {
    overview: "Progress by the foot, not the calendar. Wound status, temperature, swelling and the foot team's orders decide how much weight goes through the foot. Screen glucose and symptoms before each session.",
    stages: [
      {
        name: "Active ulcer or Charcot: protect and stay strong",
        timeframe: "Until healed or Charcot inactive (weeks to months)",
        goals: ["Full offloading adherence", "Safe transfers and gait", "Limit deconditioning"],
        precautions: ["No foot resistance or weight-bearing exercise on the affected foot beyond orders", "No aquatic exercise with an open plantar ulcer", "Check glucose if on insulin or sulfonylurea"],
        exercises: [
          { name: "Sit-to-stand with offloading device", dosage: "2–3 × 5–8, daily, only if weight-bearing orders permit", cues: "Weight through the unaffected side", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Seated knee extension", dosage: "3 × 10 moderate effort, 2–3 days a week", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Seated arm cycling", dosage: "10–20 minutes at moderate effort, 3–5 days a week", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } },
          { name: "Seated band rows and presses", dosage: "2–3 × 10–15", figure: { pose: "ex-row", view: "lateral", props: ["chair", "resistance-band"] } }
        ],
        progressionCriteria: ["Ulcer healed or Charcot inactive as confirmed by the foot team", "No signs of infection", "Protective footwear or orthosis supplied"]
      },
      {
        name: "Newly healed or inactive: reintroduce load",
        timeframe: "First weeks after healing",
        goals: ["Gradual return to walking in protective footwear", "Daily self-inspection"],
        precautions: ["Inspect the feet before and after each session", "Reduce load for new redness, warmth, blister or swelling"],
        exercises: [
          { name: "Graded walking", dosage: "Short bouts, for example 5 minutes several times a day, adding slowly (clinical convention)" },
          { name: "Seated ankle range", dosage: "2 × 10 each direction daily", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: ["chair"] } },
          { name: "Supported weight shift and tandem stance", dosage: "3 × 30 s with rail", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Static cycling", dosage: "10–20 minutes, footwear on, moderate effort", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Skin intact for 2 or more weeks of loading (clinical convention)", "No rise in foot temperature above the other side"]
      },
      {
        name: "Remission: strength, balance and activity",
        timeframe: "Months onwards",
        goals: ["Meet activity guidelines as tolerated", "Reduce falls", "Prevent recurrence"],
        precautions: ["Choose low-impact modes", "Stop walking sessions if a hot spot or lesion appears"],
        exercises: [
          { name: "Foot–ankle mobility and strength programme", dosage: "Daily to 3 days a week for 8–12 weeks, then maintain", cues: "Toe spreading, short-foot, ankle range", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: ["chair"] } },
          { name: "Balance practice", dosage: "2–3 days a week with support near", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Resistance training, major muscle groups", dosage: "2–3 non-consecutive days, 1–3 sets of 10–15 reps [r12]", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Aerobic: cycle, swim (only with intact skin) or walk", dosage: "Build towards 150 minutes a week at moderate effort if safe [r12]" }
        ],
        progressionCriteria: ["Ongoing intact skin at reviews", "Independent daily checks or a helper who does them"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Ulcer healed or Charcot foot inactive, confirmed by the foot team", "Protective footwear fits and is worn", "Daily inspection established", "No untreated severe PAD"],
    tests: ["Foot inspection after a graded walk", "Temperature comparison", "Balance and sit-to-stand measures"]
  },
  prognosis: "About 30–40% of ulcers heal at 12 weeks and recurrence is about 42% at 1 year and 65% at 5 years [r1]. Outcomes are worse with ischaemia, deep infection, kidney failure and poor offloading adherence.",
  prevention: [
    "Annual foot screen for everyone with diabetes, more often at higher risk [r3].",
    "Therapeutic footwear with proven pressure relief to prevent plantar recurrence [r3].",
    "Treat callus, blisters and nail problems early (podiatry) [r3].",
    "Daily self-inspection, temperature monitoring for those at higher risk, no barefoot walking [r3]."
  ],
  clinicalPearls: [
    "Take both shoes and socks off: screening a diabetic foot through socks is not screening.",
    "A palpable pulse or normal ankle pressure does not rule out important PAD.",
    "Ask how many steps happen without the device; removable walkers are often left off.",
    "Fever may be absent in serious foot infection; unexplained high glucose is a clue.",
    "Crutches or a knee scooter load the other foot: check it too."
  ],
  related: ["type-2-diabetes", "diabetic-peripheral-neuropathy", "peripheral-arterial-disease", "lower-limb-amputation", "chronic-kidney-disease"],

  safety: {
    beforeTreatment: [
      "Read the foot team's orders: weight-bearing status, device, dressing and vascular results. Do not exercise an unassessed ulcer or hot foot.",
      "Screen for infection and sepsis: temperature, heart rate, blood pressure, confusion, spreading redness, odour.",
      "If on insulin or a sulfonylurea, check glucose and carry fast-acting carbohydrate [r12]; agree local pre-exercise glucose limits (clinical convention; follow local policy).",
      "With glucose above 13.9 mmol/L and moderate or high ketones, do not exercise; above 16.7 mmol/L without ketones, proceed with caution, hydrated and only if well [r12].",
      "Ask about retinopathy (unstable proliferative disease or recent laser are contraindications), autonomic neuropathy, chest symptoms and kidney disease [r12].",
      "Inspect the feet before and after, and check the device fits and does not rub."
    ],
    stopCriteria: [
      "Chest pain, unusual breathlessness, faintness or palpitations: stop and call for help (clinical convention).",
      "Signs of hypoglycaemia (sweating, shakiness, confusion) or glucose below 4 mmol/L: treat with fast-acting carbohydrate and recheck (clinical convention; follow local policy).",
      "New redness, warmth, swelling, blister, bleeding or discharge on either foot.",
      "Rigors, fever or confusion: escalate as possible sepsis."
    ],
    precautions: [
      "Hot swollen foot: no weight-bearing until Charcot foot and infection have been excluded.",
      "Non-removable offloading is unsuitable with moderate or severe infection or ischaemia, or high falls risk; tell the foot team if these appear [r8].",
      "Severe ischaemia, rest pain or gangrene: no walking programme or leg exercise load until vascular review (clinical convention).",
      "Wound care infection control: clean equipment, no shared footwear, cover wounds.",
      "Heat, ice and electrotherapy are contraindicated over insensate or ischaemic skin (clinical convention).",
      "Compression needs an arterial assessment first in anyone with possible PAD (clinical convention).",
      "Falls: casts and walkers raise limb length difference and imbalance; consider a lift on the other shoe.",
      "With unstable or severe retinopathy avoid vigorous, breath-holding and head-down activity [r12]."
    ]
  },

  references: [
    { id: "r1", citation: "Armstrong DG, Tan TW, Boulton AJM, et al. Diabetic Foot Ulcers: A Review. JAMA. 2023;330(1):62-75.", pmid: "37395769", doi: "10.1001/jama.2023.10578", type: "narrative-review", year: 2023 },
    { id: "r2", citation: "Schaper NC, van Netten JJ, Apelqvist J, et al. Practical guidelines on the prevention and management of diabetes-related foot disease (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3657.", pmid: "37243927", doi: "10.1002/dmrr.3657", type: "clinical-practice-guideline", year: 2024 },
    { id: "r3", citation: "Bus SA, Sacco ICN, Monteiro-Soares M, et al. Guidelines on the prevention of foot ulcers in persons with diabetes (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3651.", pmid: "37302121", doi: "10.1002/dmrr.3651", type: "clinical-practice-guideline", year: 2024 },
    { id: "r4", citation: "Fitridge R, Chuter V, Mills J, et al. The intersocietal IWGDF, ESVS, SVS guidelines on peripheral artery disease in people with diabetes and a foot ulcer. Diabetes Metab Res Rev. 2024;40(3):e3686.", pmid: "37726988", doi: "10.1002/dmrr.3686", type: "clinical-practice-guideline", year: 2024 },
    { id: "r5", citation: "Rogers LC, Frykberg RG, Armstrong DG, et al. The Charcot foot in diabetes. Diabetes Care. 2011;34(9):2123-9.", pmid: "21868781", doi: "10.2337/dc11-0844", type: "consensus-statement", year: 2011 },
    { id: "r6", citation: "Senneville É, Albalawi Z, van Asten SA, et al. IWGDF/IDSA guidelines on the diagnosis and treatment of diabetes-related foot infections (IWGDF/IDSA 2023). Diabetes Metab Res Rev. 2024;40(3):e3687.", pmid: "37779323", doi: "10.1002/dmrr.3687", type: "clinical-practice-guideline", year: 2024 },
    { id: "r7", citation: "Bus SA, Armstrong DG, Crews RT, et al. Guidelines on offloading foot ulcers in persons with diabetes (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3647.", pmid: "37226568", doi: "10.1002/dmrr.3647", type: "clinical-practice-guideline", year: 2024 },
    { id: "r8", citation: "Fernando ME, Horsley M, Jones S, et al. Australian guideline on offloading treatment for foot ulcers: part of the 2021 Australian evidence-based guidelines for diabetes-related foot disease. J Foot Ankle Res. 2022;15(1):31.", pmid: "35513821", doi: "10.1186/s13047-022-00538-3", type: "clinical-practice-guideline", year: 2022 },
    { id: "r9", citation: "Wukich DK, Schaper NC, Gooday C, et al. Guidelines on the diagnosis and treatment of active Charcot neuro-osteoarthropathy in persons with diabetes mellitus (IWGDF 2023). Diabetes Metab Res Rev. 2024;40(3):e3646.", pmid: "37218537", doi: "10.1002/dmrr.3646", type: "clinical-practice-guideline", year: 2024 },
    { id: "r10", citation: "van Netten JJ, Sacco ICN, Lavery L, et al. Clinical and biomechanical effectiveness of foot-ankle exercise programs and weight-bearing activity in people with diabetes and neuropathy: A systematic review and meta-analysis. Diabetes Metab Res Rev. 2024;40(3):e3649.", pmid: "37132203", doi: "10.1002/dmrr.3649", type: "systematic-review", year: 2024 },
    { id: "r11", citation: "Lemaster JW, Mueller MJ, Reiber GE, et al. Effect of weight-bearing activity on foot ulcer incidence in people with diabetic peripheral neuropathy: feet first randomized controlled trial. Phys Ther. 2008;88(11):1385-98.", pmid: "18801859", doi: "10.2522/ptj.20080019", type: "rct", year: 2008 },
    { id: "r12", citation: "Kanaley JA, Colberg SR, Corcoran MH, et al. Exercise/Physical Activity in Individuals with Type 2 Diabetes: A Consensus Statement from the American College of Sports Medicine. Med Sci Sports Exerc. 2022;54(2):353-368.", pmid: "35029593", doi: "10.1249/MSS.0000000000002800", type: "consensus-statement", year: 2022 },
    { id: "r13", citation: "Chuter V, Quigley F, Tosenovsky P, et al. Australian guideline on diagnosis and management of peripheral artery disease: part of the 2021 Australian evidence-based guidelines for diabetes-related foot disease. J Foot Ankle Res. 2022;15(1):51.", pmid: "35787293", doi: "10.1186/s13047-022-00550-7", type: "clinical-practice-guideline", year: 2022 }
  ],

  animation: {
    title: "How a diabetic foot ulcer forms",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, actor: "person", pose: "stand", root: { x: -50 } },
          { t: 1.5, actor: "person", pose: "walk-heel-strike", root: { x: -25 } },
          { t: 3, actor: "person", pose: "walk-push-off", root: { x: 0 } },
          { t: 4.5, actor: "person", pose: "walk-heel-strike", root: { x: 20 } },
          { t: 6, actor: "person", pose: "stand", root: { x: 30 } }
        ],
        highlights: [{ t: [3, 6], at: "footR" }],
        captions: [
          { t: 0, text: "A person with long-standing diabetes walks about as usual." },
          { t: 2.5, text: "A rubbing shoe presses on the forefoot, but they cannot feel it." },
          { t: 4.5, text: "Without pain there is no reason to stop or look." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "footR", captions: [{ t: 0, text: "Under the callus on the sole." }] },
      {
        type: "closeup", label: "Skin breakdown", duration: 9, scene: "skin-layers",
        actions: [
          { t: 0, do: "camera", at: "dermisMid", zoom: 1.25, dur: 1 },
          { t: 0, do: "label", target: "nerveEndings", at: "fatMid", text: "Warning signals are lost" },
          { t: 0, do: "highlight", target: "nerveEndings" },
          { t: 2.2, do: "fade", target: "nerveEndings", to: 0.35, dur: 1 },
          { t: 2.6, do: "arrow", at: "surfaceCentre", dir: "down", label: "Repeated pressure" },
          { t: 3.8, do: "ulcerate", target: "dermis", at: "surfaceCentre", amount: 0.6, dur: 2 },
          { t: 3.8, do: "unhighlight", target: "nerveEndings" },
          { t: 4.0, do: "label", target: "nerveEndings", at: "dermisMid", text: "Skin breaks down" },
          { t: 6.0, do: "label", target: "epidermis", at: "surfaceCentre", text: "Ulcer" },
          { t: 7.2, do: "inflame", target: "fat", amount: 0.7 },
          { t: 7.2, do: "label", target: "nerveEndings", at: "fatMid", text: "Infection spreads deeper" }
        ],
        captions: [
          { t: 0, text: "Damaged nerve endings no longer warn of injury." },
          { t: 2.6, text: "Pressure and shear injure tissue beneath the callus." },
          { t: 4.2, text: "The skin breaks down into an ulcer." },
          { t: 7.2, text: "Bacteria can then spread to deeper tissue and bone." }
        ]
      },
      {
        type: "micro", label: "Healing", duration: 9, tissue: "skin",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.3, stage: "pressure" }, { t: 2.7, stage: "ischaemia" }, { t: 4, stage: "infection" }, { t: 5.5, stage: "granulation" }, { t: 7.3, stage: "epithelialisation" }],
        captions: [
          { t: 0, text: "Healthy skin is fed by small blood vessels." },
          { t: 1.3, text: "Sustained load squeezes those vessels." },
          { t: 2.7, text: "Artery disease leaves even less oxygen for repair." },
          { t: 4, text: "Bacteria move into the open tissue." },
          { t: 5.5, text: "With offloading, blood supply and infection care, new tissue fills the wound." },
          { t: 7.3, text: "Skin closes over, but the site stays at high risk." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H6" }
};
