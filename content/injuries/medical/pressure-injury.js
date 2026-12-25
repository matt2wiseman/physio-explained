export default {
  id: "pressure-injury",
  name: "Pressure injury",
  shortName: "Pressure injury",
  aka: ["pressure ulcer", "pressure sore", "bedsore", "decubitus ulcer", "deep tissue pressure injury", "device-related pressure injury"],
  region: "medical",
  tissues: ["skin", "fat-pad", "muscle"],
  onset: "acute-or-gradual",
  mechanismType: ["immobility", "compression"],
  populations: ["people confined to bed or chair", "older adults", "intensive care patients", "people with spinal cord injury or reduced sensation", "people wearing medical devices"],
  sports: [],
  urgency: "urgent",
  summary: "Damage to skin and deeper tissue from sustained pressure and shear, usually over bone or under a device. Deep damage can start before skin breaks. Prevention means relieving load and checking skin often.",
  keyFacts: [
    { label: "Common sites", value: "Sacrum, heels and hips" },
    { label: "Cause", value: "Sustained deformation of tissue from pressure and shear" },
    { label: "First action", value: "Take load off the area and find out why it was loaded" },
    { label: "Repositioning interval", value: "No proven best interval: set it for the person and check the skin" },
    { label: "Refer urgently", value: "Spreading redness, fever, sepsis signs, exposed bone or rapid purple discolouration" }
  ],
  overview: "A **pressure injury** (pressure ulcer) is localised damage to skin and/or underlying tissue from pressure, or pressure combined with shear, usually over a bony prominence or under a device [r1][r2]. It can be intact skin or an open wound. Damage can start in deep tissue, especially muscle, before it shows on the surface [r2].\n\nPhysiotherapists matter because most people who develop these injuries cannot move enough to relieve load. Mobilising, positioning, seating, transfers without dragging and education are all part of care, alongside nursing, wound, dietetic and medical input. Without impaired mobility pressure injuries are unlikely, apart from device-related ones [r2].",

  epidemiology: {
    text: "In hospitalised adults, a meta-analysis estimated a prevalence of 12.8% and a hospital-acquired rate of 8.4%. Stage 1 and 2 were the most frequent, and the sacrum, heels and hips the most affected sites [r3].",
    riskFactors: {
      intrinsic: [
        "Reduced mobility or activity [r2]",
        "Reduced sensation, so discomfort does not prompt movement [r2]",
        "Poor perfusion, for example peripheral arterial disease or diabetes [r2]",
        "Older age, frailty and acute illness [r2]",
        "Previous full-thickness injury (scar concentrates stress) [r2]",
        "Malnutrition and low body weight"
      ],
      extrinsic: [
        "Sustained load from bed or chair surfaces (modifiable) [r2]",
        "Shear and friction from sliding or dragging (modifiable) [r2]",
        "Moisture, heat and incontinence affecting the microclimate (modifiable) [r2]",
        "Medical devices such as masks, tubing, collars, casts and splints (modifiable) [r2]",
        "Lying prone for long periods in intensive care [r4]"
      ]
    }
  },

  mechanism: {
    summary: "Body weight or a device squashes and shears soft tissue for too long. Cells are damaged by the deformation itself, then by swelling, then by loss of blood flow.",
    sequence: [
      "The person stays in one position, or a device presses on one spot.",
      "Soft tissue between bone and surface deforms; stress is highest next to the bone [r2].",
      "Very high strain damages cells within minutes, although visible signs may take hours [r2].",
      "Inflammation and oedema raise pressure inside the tissue [r2].",
      "Blood and lymph flow fall and ischaemia adds further damage; muscle is more vulnerable than skin [r2].",
      "Dead tissue breaks down and may open to the surface."
    ],
    variants: [
      { name: "Deep injury (bone outwards)", description: "Mainly pressure with shear over bone; can look like a purple or maroon bruise with intact skin [r2]." },
      { name: "Superficial injury", description: "Mainly shear and friction acting at the skin surface [r2]." },
      { name: "Device-related", description: "Takes the shape of the device; stage it as usual [r1]." },
      { name: "Mucosal membrane injury", description: "From devices on mucosa; skin staging does not apply [r1]." }
    ]
  },

  anatomy: {
    text: "Skin (epidermis and dermis) lies over fat, fascia and muscle, then bone. Where bone is close to the surface, such as the sacrum, heel, ischial tuberosity, greater trochanter and back of the head, the soft tissue has little room to spread load.",
    structures: [
      { name: "Epidermis and dermis", role: "Barrier and strength; affected by moisture, shear and age." },
      { name: "Subcutaneous fat", role: "Cushions and allows gliding." },
      { name: "Muscle", role: "Highly active tissue, early to suffer ischaemic damage." },
      { name: "Bony prominences", role: "Concentrate internal stress." },
      { name: "Capillaries and lymphatics", role: "Bring nutrients and clear waste; both are squeezed by load." },
      { name: "Sensory nerves", role: "Signal discomfort that normally prompts movement." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Sustained deformation is the trigger. Damage accumulates from three overlapping processes: direct cell deformation, inflammatory oedema, then ischaemia, with possible extra injury on reperfusion [r2]. In animal studies, ischaemic damage appeared first in skeletal muscle after 2 to 4 hours of sustained deformation; there is no single safe time or pressure for every person [r2].",
    structures: [
      { name: "Muscle", effect: "Cell death and necrosis beneath intact skin." },
      { name: "Fat", effect: "Necrosis and cavity or tunnel formation in deep injuries." },
      { name: "Skin", effect: "Redness, blistering, loss of the dermis or full-thickness loss." },
      { name: "Bone", effect: "Exposure and possible osteomyelitis in deep wounds." }
    ],
    muscles: [
      { name: "Gluteals and soft tissue over the sacrum and ischium", effect: "Deep damage that may be larger than the skin opening." }
    ],
    cellular: [
      { phase: "Deformation injury", timing: "Minutes at very high strain", description: "Cell membranes and cytoskeleton fail [r2]." },
      { phase: "Inflammation and oedema", timing: "Hours", description: "Swelling adds to tissue loading [r2]." },
      { phase: "Ischaemia and necrosis", timing: "Hours", description: "Lack of oxygen and nutrients, acid build-up, cell death [r2]." },
      { phase: "Repair", timing: "Weeks to months", description: "Granulation and epithelialisation; full-thickness wounds heal with scar." }
    ],
    systems: [
      { system: "Integumentary", effect: "Loss of barrier, pain, fluid and protein loss." },
      { system: "Immune", effect: "Local infection, cellulitis, osteomyelitis and sepsis." },
      { system: "Nutritional", effect: "Higher energy and protein needs during healing." },
      { system: "Musculoskeletal", effect: "Restricted positioning and sitting leads to deconditioning and contracture." },
      { system: "Psychosocial", effect: "Pain, odour, isolation and prolonged bed rest." }
    ]
  },

  grading: {
    system: "NPUAP/NPIAP pressure injury staging [r1]. Stage after cleaning the wound bed; injuries do not necessarily progress from 1 to 4 [r1]. By convention a healing wound is not reverse-staged. The 2019 international guideline (EPUAP, NPIAP, PPPIA) calls these categories or stages; a fourth edition has been released in parts from 2025, so check the current version [r15].",
    grades: [
      { grade: "Stage 1", description: "Intact skin with redness that does not blanch; in darker skin look for colour, temperature or firmness differences [r1]." },
      { grade: "Stage 2", description: "Partial-thickness loss with exposed dermis; pink or red moist base or a serum-filled blister [r1]." },
      { grade: "Stage 3", description: "Full-thickness skin loss with fat visible [r1]." },
      { grade: "Stage 4", description: "Full-thickness loss with exposed or palpable fascia, muscle, tendon, ligament, cartilage or bone [r1].", prognosis: "Slow healing and risk of bone infection." },
      { grade: "Unstageable", description: "Depth hidden by slough or eschar [r1]." },
      { grade: "Deep tissue pressure injury", description: "Persistent non-blanching deep red, maroon or purple area, or blood blister, with intact or broken skin [r1].", prognosis: "May evolve quickly or resolve without tissue loss [r1]." }
    ]
  },

  timeframes: {
    summary: "Healing depends on stage, size, perfusion, nutrition and, above all, whether load is removed. Ranges are broad clinical estimates, not guarantees.",
    healing: [
      { phase: "Off-loading and inflammation", startDay: 0, endDay: 7, description: "Remove load; watch for evolution of deep injuries (clinical estimate)." },
      { phase: "Proliferation", startDay: 7, endDay: 56, description: "Granulation and contraction in open wounds." },
      { phase: "Epithelialisation and remodelling", startDay: 56, endDay: 365, description: "Scar remains weaker than the original tissue; deep wounds may take many months." }
    ],
    milestones: [
      { label: "Load removed and care plan in place", day: 0 },
      { label: "Review healing progress", day: 14, note: "If not improving, re-check offloading, nutrition, infection and perfusion (clinical convention)." },
      { label: "Graded return to sitting after healing", day: 56, note: "Highly individual." }
    ],
    returnToSport: "Return to sitting and activity is graded by skin checks, not by date. Start with short sitting periods and increase only when the skin recovers."
  },

  clinicalPresentation: {
    symptoms: ["Pain, burning or tenderness over a pressure area (may be absent with sensory loss)", "Skin that feels warm, hard or boggy", "Odour or discharge", "Fever or feeling unwell if infected"],
    signs: ["Non-blanching redness or darker discolouration", "Blister or open wound", "Undermining or tunnelling", "Slough or black eschar", "Surrounding warmth, swelling or spreading redness"]
  },

  assessment: {
    subjective: [
      "How long in one position, on what surface, and any recent fall or long lie.",
      "Sensation, continence, nutrition and weight change.",
      "Previous injuries and what helped.",
      "Pain at rest, with movement and at dressing changes."
    ],
    observation: [
      "Head-to-toe skin check including sacrum, heels, ischia, hips, elbows, occiput, ears and under devices.",
      "In darker skin compare temperature, firmness and colour with surrounding tissue; redness may not show.",
      "Posture, sliding in bed or chair, and how transfers are done."
    ],
    palpation: ["Blanching with light finger pressure", "Warmth, induration and bogginess", "Tenderness", "Fluctuance suggesting a collection"],
    rangeOfMotion: ["Hip, knee and ankle range that limits positioning", "Contractures that force load onto one area"],
    strength: ["Ability to roll, bridge, push up and shift weight", "Upper-limb strength for transfers and pressure relief"],
    neuro: ["Light touch and pinprick over contact areas", "Cognition and ability to notice or act on discomfort"],
    functional: ["Bed mobility and transfers", "Sitting tolerance and posture", "Walking with aids", "Ability to perform own pressure relief and skin checks"],
    specialTests: [
      { name: "Blanch test", purpose: "Separate blanchable redness from early injury.", procedure: "Press gently on the red area and release.", positive: "Redness that does not blanch suggests at least stage 1 [r1]. Blanching is hard to see in darker skin, so a normal-looking result does not exclude injury: compare temperature, firmness, swelling, pain and colour with nearby skin.", refs: ["r1"] },
      { name: "Risk assessment scale (for example Braden)", purpose: "Structure risk screening.", procedure: "Score on admission and when condition changes.", positive: "A Braden score of 18 or less has been proposed as the cut-off; accuracy is moderate. The figures below are pooled across studies that used different cut-offs [r5].", sensitivity: "0.78", specificity: "0.72", refs: ["r5"] }
    ],
    clinicalRules: [
      { name: "Scale plus judgement", description: "It is not clear that using a risk tool lowers pressure injury rates compared with clinical judgement [r6]. Use the score to prompt action, never to replace a skin check." }
    ],
    outcomeMeasures: [
      { name: "Wound size and stage, PUSH tool", use: "Track healing." },
      { name: "Pain scale", use: "Comfort and dressing tolerance." },
      { name: "Sitting tolerance", use: "Function." }
    ],
    imaging: [
      { modality: "Bone biopsy (and MRI)", indication: "Suspected osteomyelitis beneath a deep wound, particularly if surgery is planned", findings: "Clinical signs, imaging and inflammatory markers are unreliable here; bone histology is the reference [r7][r8]." },
      { modality: "Ultrasound", indication: "Suspected collection or deep injury", findings: "Fluid or deep tissue change." },
      { modality: "Ankle-brachial index", indication: "Heel or leg wounds", findings: "Arterial insufficiency changes management." }
    ]
  },

  differentials: [
    { name: "Incontinence-associated or other moisture dermatitis", distinguishing: "Diffuse, irregular, in skin folds or perineum, not necessarily over bone." },
    { name: "Arterial ulcer", id: "peripheral-arterial-disease", distinguishing: "Cold foot, absent pulses, painful punched-out ulcer." },
    { name: "Venous ulcer", id: "chronic-venous-insufficiency", distinguishing: "Gaiter area with oedema and skin staining." },
    { name: "Diabetic foot ulcer", id: "diabetic-foot-disease", distinguishing: "Neuropathic plantar site; uses its own classification [r1]." },
    { name: "Skin tear or adhesive injury", distinguishing: "Shearing or removal of tape, with a flap." },
    { name: "Burn, bruise or skin malignancy", distinguishing: "History of heat or trauma, or a long-standing changing lesion." }
  ],

  redFlags: [
    "Fever or low temperature, new confusion, fast breathing or heart rate, low blood pressure, mottled skin or much less urine with a wound: possible sepsis; call an ambulance or the medical emergency team. Older or immunosuppressed people may have no fever.",
    "Spreading redness, warmth, swelling or pus: urgent medical and wound review.",
    "Exposed or palpable bone, or a deep wound that fails to heal: assess for osteomyelitis.",
    "Black, boggy or rapidly enlarging tissue, crepitus or severe pain out of proportion: possible necrotising infection; emergency surgical review.",
    "Purple or maroon area appearing quickly (in darker skin, a darker, warmer, cooler or firmer patch): unload it now and arrange same-day wound review, as deep injury may evolve."
  ],

  management: {
    principles: "Remove or redistribute load, protect the skin from shear and moisture, keep the person moving as much as safely possible, feed them adequately, treat infection and the underlying causes, and review often. No dressing or device compensates for continued pressure.",
    medical: [
      { name: "Wound care and debridement by a trained clinician", description: "Match dressings to the wound. Stable, dry, adherent eschar on a heel or ischaemic limb should not be softened or removed [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Nutrition assessment and supplements", description: "Energy, protein and micronutrient supplements may slightly increase healing (low certainty); no clear preventive effect [r9]. In malnourished people an enriched formula reduced wound area more than a control formula [r10]. In severe kidney disease the renal team or dietitian sets protein intake [r16]; in someone who has barely eaten or is severely malnourished, assess refeeding syndrome risk and monitor phosphate, potassium and magnesium before increasing intake [r17].", evidence: "limited", recommendation: "recommended", refs: ["r9", "r10", "r16", "r17"] },
      { name: "Infection and osteomyelitis management", description: "Antibiotics for sepsis or soft tissue infection. For bone beneath a pressure ulcer, a consensus review suggests avoiding routine antibiotics unless deep bone biopsy confirms osteomyelitis and surgical closure is planned, or there is sepsis or local soft tissue infection [r7].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r7"] },
      { name: "Surgical flap closure", description: "Selected deep wounds after nutrition, infection and pressure causes are addressed [r7].", evidence: "expert-opinion", recommendation: "consider", refs: ["r7"] },
      { name: "Negative pressure wound therapy", description: "Effect on healing is uncertain (very low certainty) [r11].", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Routine antibiotics for colonised wounds", description: "Not indicated without infection (clinical convention) [r7].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r7"] }
    ],
    physio: [
      { name: "Repositioning and early mobilisation", description: "Reduce time under load [r2]. Trials have not shown a best frequency (very low certainty) [r4], so individualise and check skin.", evidence: "limited", recommendation: "recommended", refs: ["r2", "r4"] },
      { name: "Pressure-redistributing surfaces", description: "Compared with foam, reactive or alternating-pressure air surfaces may reduce new injuries (low certainty) [r12]. Seating cushions and heel suspension are chosen clinically.", evidence: "limited", recommendation: "recommended", refs: ["r12"] },
      { name: "Positioning, transfer and seating technique", description: "Lift rather than drag, avoid lying on the injury, float heels, and fit the chair and posture to limit sliding.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Weight shifts in sitting", description: "In spinal cord injury clinics, short lifts of 15–30 seconds did not restore tissue oxygen; recovery took about 2 minutes on average, so sustained forward or side leans are often easier [r13].", evidence: "very-limited", recommendation: "recommended", refs: ["r13"] },
      { name: "Electrical stimulation for healing", description: "Probably increases healing (moderate certainty), but the review judged evidence insufficient for widespread use outside research; adverse events were reported [r14]. Specialist use with screening only.", evidence: "moderate", recommendation: "consider", refs: ["r14"] },
      { name: "Massage or rubbing over bony or red areas", description: "Can add shear to damaged tissue (clinical consensus).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Ring or doughnut cushions", description: "Concentrate load around the edge (clinical consensus).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Move or be moved regularly; report pain, numbness or new marks.",
      "Check skin daily, using a mirror or a carer. In darker skin, feel for warmth, coolness, hardness or swelling and look for darker or purple patches, not only redness.",
      "Do not rub or massage red or sore areas, and do not sit on a ring cushion.",
      "Lift, do not drag, when changing position.",
      "Keep skin clean and dry, and tell us about poor appetite.",
      "Seek help quickly for fever, odour, spreading redness or confusion."
    ]
  },

  rehab: {
    overview: "Keep the person as active as possible without loading the injury. Progress by skin response: check the area before and after each new position or activity.",
    stages: [
      {
        name: "Protect and move",
        timeframe: "While there is an open or evolving injury",
        goals: ["No load on the injury", "Maintain joint range, circulation and strength", "Prevent new injuries"],
        precautions: ["Do not load or shear the injured site", "Avoid bridging if it drags the sacrum or loads an injured heel", "Check other pressure areas each session"],
        exercises: [
          { name: "Assisted rolling", dosage: "As part of the repositioning schedule", cues: "Lift and turn; use slide sheets", figure: { pose: "ex-bed-roll", view: "lateral", props: ["hospital-bed"] } },
          { name: "Ankle pumps", dosage: "10 each hour while awake (convention)", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Upper-limb strengthening in a safe position", dosage: "2 × 8–12", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Wound stable or improving", "No new red areas", "Tolerates position changes"]
      },
      {
        name: "Return to sitting and standing",
        timeframe: "Once the team agrees sitting is safe",
        goals: ["Short sitting periods without skin change", "Independent or assisted transfers without drag"],
        precautions: ["Start with short sits and inspect skin within 30 minutes afterwards (convention)", "Use the prescribed cushion"],
        exercises: [
          { name: "Sit on the edge of the bed", dosage: "Short bouts, several times a day", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Seated weight shift", dosage: "Sustain about 2 minutes where possible, at regular intervals", figure: { pose: "ex-weight-shift", view: "anterior", props: ["wheelchair"] } },
          { name: "Sit-to-stand", dosage: "2 × 5", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Redness blanches and fades promptly after sitting", "Transfers safe"]
      },
      {
        name: "Recondition and prevent recurrence",
        timeframe: "After healing",
        goals: ["Regain strength and endurance lost in bed", "Self-managed skin checks and pressure relief"],
        precautions: ["Scar tissue tolerates load less well: build up slowly", "Recheck seating and mattress after any change"],
        exercises: [
          { name: "Walking or wheelchair endurance", dosage: "Daily, building gradually", figure: { pose: "ex-march", view: "lateral", props: ["walking-frame"] } },
          { name: "Lower- and upper-limb strength", dosage: "2 sessions a week, 2–3 × 8–12", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Grip and push-up support strength", dosage: "2–3 × 8", figure: { pose: "ex-grip", view: "lateral" } }
        ],
        progressionCriteria: ["Skin intact", "Person or carer can list warning signs and actions"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Skin healed and stable", "Sitting or lying tolerance built up with skin checks", "Equipment reviewed", "Person or carer independent in prevention"],
    tests: ["Skin inspection after timed sitting", "Transfer assessment", "Ability to do pressure relief"]
  },
  prognosis: "Many superficial injuries heal with offloading; stage 3 and 4 injuries can take months (clinical estimate). Recurrence over scar tissue is a particular risk [r2]. Infection, poor perfusion, malnutrition and continued loading delay healing.",
  prevention: ["Assess risk and skin on admission and with any change", "Reposition and mobilise to an individual plan [r4]", "Suitable support surfaces and cushions [r12]", "Manage moisture, friction and device fit [r2]", "Screen nutrition", "Protect heels and prone contact points"],
  clinicalPearls: [
    "The skin opening can be much smaller than the damage beneath.",
    "Check under every device, sock and dressing that can be lifted safely.",
    "A heel that is off the mattress cannot be pressed by it.",
    "Ask how someone got from bed to chair: the drag is often the cause.",
    "A new pressure injury is a prompt to look for a change in health."
  ],
  related: ["frailty-falls", "hospital-associated-deconditioning", "spinal-cord-injury", "septic-arthritis-osteomyelitis", "sepsis", "icu-acquired-weakness"],

  safety: {
    beforeTreatment: [
      "Check the skin and the wound care plan; know the stage, site and any positions or loads that are forbidden.",
      "Screen for infection, sepsis and suspected osteomyelitis; if present, refer (sepsis: emergency) before continuing.",
      "Check circulation and sensation, especially for heel and leg wounds; do not compress an ischaemic limb.",
      "Confirm analgesia, continence, nutrition status, delirium or cognition, and blood pressure before mobilising.",
      "Before electrical stimulation, exclude malignancy, untreated osteomyelitis, pacemaker or other implanted electronics, pregnancy near the field and suspected deep vein thrombosis (clinical convention; follow local policy)."
    ],
    stopCriteria: [
      "New or larger non-blanching area, blister, bleeding or wound breakdown: unload and review.",
      "Fever, rigors, new confusion, hypotension or spreading redness: stop and escalate urgently.",
      "Dizziness, faintness, chest pain or breathlessness on sitting or standing: lay the person flat or semi-reclined and seek help (clinical convention).",
      "Pain that rises sharply or autonomic dysreflexia signs (pounding headache, high blood pressure) in spinal cord injury: sit up, remove the trigger and get urgent help."
    ],
    precautions: [
      "Use slide sheets or hoists; never drag.",
      "Do not massage or rub red or bony areas, apply heat to the injury, or use ring or doughnut cushions.",
      "Respect spinal, fracture and surgical flap restrictions.",
      "Standard infection control for wounds."
    ]
  },

  references: [
    { id: "r1", citation: "Edsberg LE, Black JM, Goldberg M, et al. Revised National Pressure Ulcer Advisory Panel Pressure Injury Staging System. J Wound Ostomy Continence Nurs. 2016;43(6):585-597.", pmid: "27749790", doi: "10.1097/WON.0000000000000281", type: "consensus-statement", year: 2016 },
    { id: "r2", citation: "Gefen A, Brienza DM, Cuddigan J, et al. Our contemporary understanding of the aetiology of pressure ulcers/pressure injuries. Int Wound J. 2022;19(3):692-704.", pmid: "34382331", doi: "10.1111/iwj.13667", type: "narrative-review", year: 2022 },
    { id: "r3", citation: "Li Z, Lin F, Thalib L, et al. Global prevalence and incidence of pressure injuries in hospitalised adult patients: a systematic review and meta-analysis. Int J Nurs Stud. 2020;105:103546.", pmid: "32113142", doi: "10.1016/j.ijnurstu.2020.103546", type: "meta-analysis", year: 2020 },
    { id: "r4", citation: "Latimer SL, Chaboyer WP, Probst S, et al. Repositioning for pressure injury prevention in adults. Cochrane Database Syst Rev. 2026;6(6):CD009958.", pmid: "42240176", doi: "10.1002/14651858.CD009958.pub4", type: "systematic-review", year: 2026 },
    { id: "r5", citation: "Huang C, Ma Y, Wang C, et al. Predictive validity of the Braden scale for pressure injury risk assessment in adults: a systematic review and meta-analysis. Nurs Open. 2021;8(5):2194-2207.", pmid: "33630407", doi: "10.1002/nop2.792", type: "meta-analysis", year: 2021 },
    { id: "r6", citation: "Moore ZE, Patton D. Risk assessment tools for the prevention of pressure ulcers. Cochrane Database Syst Rev. 2019;1(1):CD006471.", pmid: "30702158", doi: "10.1002/14651858.CD006471.pub4", type: "systematic-review", year: 2019 },
    { id: "r7", citation: "Spellberg B, Aggrey G, Brennan MB, et al. Use of novel strategies to develop guidelines for management of pyogenic osteomyelitis in adults: a WikiGuidelines Group consensus statement. JAMA Netw Open. 2022;5(5):e2211321.", pmid: "35536578", doi: "10.1001/jamanetworkopen.2022.11321", type: "consensus-statement", year: 2022 },
    { id: "r8", citation: "Chicco M, Singh P, Beitverda Y, et al. Diagnosing pelvic osteomyelitis in patients with pressure ulcers: a systematic review comparing bone histology with alternative diagnostic modalities. J Bone Jt Infect. 2020;6(1):21-32.", pmid: "32983845", doi: "10.5194/jbji-6-21-2020", type: "systematic-review", year: 2020 },
    { id: "r9", citation: "Langer G, Wan CS, Fink A, et al. Nutritional interventions for preventing and treating pressure ulcers. Cochrane Database Syst Rev. 2024;2(2):CD003216.", pmid: "38345088", doi: "10.1002/14651858.CD003216.pub3", type: "systematic-review", year: 2024 },
    { id: "r10", citation: "Cereda E, Klersy C, Serioli M, et al. A nutritional formula enriched with arginine, zinc, and antioxidants for the healing of pressure ulcers: a randomized trial. Ann Intern Med. 2015;162(3):167-74.", pmid: "25643304", doi: "10.7326/M14-0696", type: "rct", year: 2015 },
    { id: "r11", citation: "Shi J, Gao Y, Tian J, et al. Negative pressure wound therapy for treating pressure ulcers. Cochrane Database Syst Rev. 2023;5(5):CD011334.", pmid: "37232410", doi: "10.1002/14651858.CD011334.pub3", type: "systematic-review", year: 2023 },
    { id: "r12", citation: "Shi C, Dumville JC, Cullum N, et al. Beds, overlays and mattresses for preventing and treating pressure ulcers: an overview of Cochrane Reviews and network meta-analysis. Cochrane Database Syst Rev. 2021;8(8):CD013761.", pmid: "34398473", doi: "10.1002/14651858.CD013761.pub2", type: "systematic-review", year: 2021 },
    { id: "r13", citation: "Coggrave MJ, Rose LS. A specialist seating assessment clinic: changing pressure relief practice. Spinal Cord. 2003;41(12):692-5.", pmid: "14639449", doi: "10.1038/sj.sc.3101527", type: "cohort", year: 2003 },
    { id: "r14", citation: "Arora M, Harvey LA, Glinsky JV, et al. Electrical stimulation for treating pressure ulcers. Cochrane Database Syst Rev. 2020;1(1):CD012196.", pmid: "31962369", doi: "10.1002/14651858.CD012196.pub2", type: "systematic-review", year: 2020 },
    { id: "r15", citation: "European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and treatment of pressure ulcers/injuries: clinical practice guideline. The international guideline. Haesler E, ed. EPUAP/NPIAP/PPPIA; 2019.", url: "https://internationalguideline.com", type: "clinical-practice-guideline", year: 2019 },
    { id: "r16", citation: "Bauer J, Biolo G, Cederholm T, et al. Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group. J Am Med Dir Assoc. 2013;14(8):542-59.", pmid: "23867520", doi: "10.1016/j.jamda.2013.05.021", type: "consensus-statement", year: 2013 },
    { id: "r17", citation: "da Silva JSV, Seres DS, Sabino K, et al. ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract. 2020;35(2):178-195.", pmid: "32115791", doi: "10.1002/ncp.10474", type: "consensus-statement", year: 2020 }
  ],

  animation: {
    title: "How a pressure injury develops",
    phases: [
      {
        type: "moi", label: "Immobility", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "person", pose: "bed-semi", root: { x: 0 } },
          { t: 3.5, actor: "person", pose: "bed-supine", root: { x: 0 } },
          { t: 7, actor: "person", pose: "bed-supine", root: { x: 0 } }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [3.5, 7], at: "pelvis" }],
        captions: [
          { t: 0, text: "An unwell person lies still in bed for long periods." },
          { t: 3.5, text: "Sliding down adds shear at the base of the spine." },
          { t: 5.5, text: "Weight stays on the sacrum and heels." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "pelvis", captions: [{ t: 0, text: "Looking beneath the skin over the sacrum." }] },
      {
        type: "closeup", label: "Deep damage", duration: 9, scene: "skin-layers",
        actions: [
          { t: 0, do: "camera", at: "dermisMid", zoom: 1.2, dur: 1 },
          { t: 0, do: "highlight", target: "bone" },
          { t: 0.3, do: "arrow", at: "surfaceCentre", dir: "down", label: "Pressure" },
          { t: 0.3, do: "label", target: "bone", at: "bonyProminence", text: "Bone" },
          { t: 1.8, do: "occlude", target: "capillaries", dur: 1.5 },
          { t: 1.8, do: "label", target: "capillaries", text: "Vessels squashed" },
          { t: 3.8, do: "inflame", target: "muscle", dur: 2 },
          { t: 3.8, do: "label", target: "muscle", at: "muscleBoneInterface", text: "Deep damage first" },
          { t: 6.2, do: "ulcerate", target: "epidermis", at: "surfaceCentre", amount: 0.8, dur: 2 },
          { t: 7.0, do: "label", target: "epidermis", at: "surfaceCentre", text: "Open wound" }
        ],
        captions: [
          { t: 0, text: "Soft tissue is squeezed between bone and the mattress." },
          { t: 1.8, text: "Cells are deformed and blood flow is blocked." },
          { t: 3.8, text: "Muscle next to the bone can be injured before the skin." },
          { t: 6.2, text: "Later the surface breaks down into a wound." }
        ]
      },
      {
        type: "micro", label: "Tissue changes", duration: 10, tissue: "skin",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.6, stage: "pressure" }, { t: 3.2, stage: "ischaemia" }, { t: 4.8, stage: "necrosis" }, { t: 6.4, stage: "granulation" }, { t: 8.2, stage: "epithelialisation" }],
        captions: [
          { t: 0, text: "Healthy skin with open capillaries." },
          { t: 1.6, text: "Sustained load deforms cells and causes swelling." },
          { t: 3.2, text: "Blood and lymph flow fail." },
          { t: 4.8, text: "Tissue dies if the load is not removed." },
          { t: 6.4, text: "With offloading, new tissue can fill the wound." },
          { t: 8.2, text: "The surface closes, leaving a weaker scar." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H5" }
};
