export default {
  id: "spina-bifida",
  name: "Spina bifida",
  shortName: "Spina bifida",
  aka: ["myelomeningocele", "MMC", "spinal dysraphism", "meningomyelocele", "neural tube defect", "open spina bifida"],
  region: "spinal-cord",
  tissues: ["spinal-cord", "nerve", "bone"],
  onset: "gradual",
  mechanismType: ["genetic", "environmental"],
  populations: ["infants born with a neural tube defect", "children and adolescents", "adults with spina bifida"],
  sports: ["wheelchair basketball", "swimming", "adaptive sport"],
  urgency: "urgent",
  summary: "A neural tube defect present from early pregnancy. Myelomeningocele causes weakness, sensory loss and bladder and bowel problems below the lesion, often with hydrocephalus. Care is lifelong.",
  keyFacts: [
    { label: "Birth prevalence", value: "Lower with mandatory folic acid fortification: 33.86 versus 48.35 per 100,000 live births with voluntary fortification" },
    { label: "Key test", value: "Serial neurological and motor level examination; prenatal ultrasound usually detects it" },
    { label: "Imaging", value: "MRI of brain and spine; spine radiographs for suspected deformity" },
    { label: "Typical recovery", value: "A lifelong condition; mobility goals follow neurological level and change with age" },
    { label: "Emergency", value: "Headache, neck pain, vomiting or drowsiness with a shunt: treat as shunt failure until excluded" }
  ],
  overview: "Spina bifida is a failure of the neural tube to close early in pregnancy. In its most common severe form, myelomeningocele, the cord and meninges protrude through a gap in the back of the vertebrae [r1,r2]. Weakness, sensory loss and bladder and bowel dysfunction follow below the lesion, and most people also have a Chiari II malformation, with hydrocephalus common [r1,r3].\n\nMobility varies widely with neurological level. Some children walk without aids, others use orthoses, walking aids or wheelchairs, and needs change with growth and ageing [r4]. Physiotherapy helps people move and take part, protects skin, joints and bone, and watches for neurological change that needs urgent review [r4,r5].\n\nNew weakness, change in gait, bladder or bowel function, spasticity or back pain is not just part of spina bifida: it can mean tethered cord, syrinx or shunt failure [r5,r6]. Shunt failure can be acute (headache, neck pain, vomiting, sleepiness) or slow (recurring headache, changes in thinking or behaviour, lost skills), and can occur without a change on brain imaging, so a reassuring scan does not on its own rule it out [r6].",
  epidemiology: {
    text: "A meta-analysis found lower live-birth prevalence of spina bifida in regions with mandatory folic acid fortification (33.86 per 100,000) than voluntary fortification (48.35 per 100,000) [r7]. Rates are higher in some regions: a meta-analysis of eastern African studies estimated 20 per 10,000 births for spina bifida [r8].",
    riskFactors: {
      intrinsic: [
        "A previous pregnancy or family history affected by a neural tube defect (clinical convention)",
        "Some genetic and metabolic factors, including folate handling (clinical convention)"
      ],
      extrinsic: [
        "Low maternal folate around conception (modifiable): supplementation is associated with fewer neural tube defects [r9]",
        "No mandatory food fortification (modifiable at population level) [r7]",
        "Some antiseizure medicines, maternal diabetes, obesity and heat exposure in early pregnancy (clinical convention; review with a doctor)"
      ]
    }
  },
  mechanism: {
    summary: "The neural tube normally closes in the first month of pregnancy (developmental convention). If the lower part fails to close, the vertebral arches do not form over it and exposed neural tissue is damaged before and around birth.",
    sequence: [
      "The neural tube fails to close early in pregnancy.",
      "Vertebral arches stay open over the unclosed segment.",
      "Cord and meninges bulge out in myelomeningocele.",
      "Exposed nerve tissue is damaged, affecting movement and sensation below.",
      "Hindbrain herniation and disturbed fluid flow can cause hydrocephalus.",
      "The back is closed before or soon after birth, and care continues for life."
    ],
    variants: [
      { name: "Myelomeningocele", description: "Cord and meninges protrude; the form usually causing weakness and sensory loss. MOMS studied this group [r2]." },
      { name: "Meningocele", description: "Meninges protrude without cord; neurological deficit is often small (clinical convention)." },
      { name: "Spina bifida occulta and closed dysraphism", description: "Skin-covered defects; some cause no symptoms, others tether the cord and present later (clinical convention)." }
    ]
  },
  anatomy: {
    text: "Each vertebra normally forms a bony ring round the cord. Motor level, the lowest level with useful muscle strength, predicts which hip, knee and ankle muscles work and therefore what equipment a person may need [r4].",
    structures: [
      { name: "Posterior vertebral arches", role: "Protect the cord at the back" },
      { name: "Spinal cord and roots", role: "Carry motor, sensory and autonomic signals" },
      { name: "Hindbrain (cerebellum and brainstem)", role: "Can be pulled down in Chiari II, affecting breathing, swallowing and coordination" },
      { name: "Ventricles", role: "Hold cerebrospinal fluid; enlarge in hydrocephalus" },
      { name: "Bladder and bowel nerves", role: "Sacral roots controlling continence" }
    ]
  },
  pathophysiology: {
    tissueDamage: "The exposed cord segment does not develop normally and may suffer further injury during pregnancy. Deficits are usually fixed at the neural level but later problems arise from tethering of the cord, a syrinx, shunt failure, deformity and overuse [r4,r5].\n\nChiari II malformation is present in almost all people with myelomeningocele but is usually without symptoms [r3]. Hydrocephalus is common: in a United States inpatient database 77.5% of neonates having myelomeningocele repair had it documented [r1].",
    structures: [
      { name: "Lumbar and sacral cord", effect: "Flaccid or mixed weakness and sensory loss below the level" },
      { name: "Hips, knees, feet", effect: "Muscle imbalance leads to contracture, hip instability and foot deformity [r5]" },
      { name: "Spine", effect: "Scoliosis and kyphosis, more with more severe lesions [r5]" },
      { name: "Skin", effect: "Insensate skin is prone to pressure injury and burns [r4,r5]" }
    ],
    muscles: [
      { name: "Hip flexors and adductors", effect: "Often active without opposing extensors in mid-lumbar lesions, favouring contracture and hip subluxation [r5]" },
      { name: "Quadriceps", effect: "Strength strongly influences walking potential (clinical convention)" },
      { name: "Ankle muscles", effect: "Unopposed tibialis anterior in an L4 lesion tends to produce a calcaneus foot [r5]" },
      { name: "Upper limb and trunk", effect: "Carry high loads in crutch and wheelchair users [r4]" }
    ],
    cellular: [
      { phase: "Failed closure", timing: "Early pregnancy", description: "Neural folds do not fuse." },
      { phase: "Exposure injury", timing: "Rest of pregnancy", description: "Exposed tissue is damaged (a widely held explanation)." },
      { phase: "Closure and healing", timing: "Before or soon after birth", description: "Surgical closure protects against infection." },
      { phase: "Later secondary change", timing: "Growth and adulthood", description: "Tethering, deformity and overuse may add deficits." }
    ],
    systems: [
      { system: "Brain and cognition", effect: "Hydrocephalus and Chiari II can affect attention, planning, coordination and swallowing (clinical convention)" },
      { system: "Bladder, bowel and kidney", effect: "Neurogenic bladder needs long-term monitoring to protect kidneys [r10]" },
      { system: "Immune", effect: "Latex sensitisation is common: 20% on specific IgE, and latex allergy 6% in children [r11]" },
      { system: "Bone and weight", effect: "Low bone density with fracture risk, and obesity [r4,r5]" },
      { system: "Psychosocial", effect: "Mobility affects exploration, learning and participation [r4]" }
    ]
  },
  grading: {
    system: "Neurological (motor) level, used to set expectations (clinical convention)",
    grades: [
      { grade: "Thoracic", description: "No useful leg muscle strength", prognosis: "Usually wheelchair as main mobility" },
      { grade: "High lumbar (L1–L2)", description: "Hip flexors, weak or no knee extensors", prognosis: "Some walk with extensive bracing in childhood; wheelchair often later" },
      { grade: "Mid to low lumbar (L3–L5)", description: "Quadriceps, with variable hip abductors and ankle muscles", prognosis: "Many walk with orthoses and crutches" },
      { grade: "Sacral", description: "Most leg muscles, weak plantarflexors or intrinsics", prognosis: "Usually community walkers, often with foot orthoses" }
    ]
  },
  timeframes: {
    summary: "Spina bifida is lifelong, so these are life stages rather than healing phases. Guidelines organise care by age [r4].",
    healing: [
      { phase: "Infancy", startDay: 0, endDay: 365, description: "Closure, hydrocephalus surveillance, early development and prone play [r4]" },
      { phase: "Early childhood", startDay: 365, endDay: 2190, description: "Upright mobility, standing and first walking or wheeling [r4]" },
      { phase: "School age and adolescence", startDay: 2190, endDay: 6570, description: "Skill, self-care, growth-related deformity and self-management [r4]" },
      { phase: "Adulthood", startDay: 6570, endDay: 23725, description: "Maintain mobility, fitness and joints; prevent secondary conditions [r4]" }
    ],
    milestones: [
      { label: "Upright and weight bearing", day: 450, note: "Standing frame or device if not pulling to stand [r4]" },
      { label: "Independent ambulation assessed", day: 900, note: "Measured at 30 months in the MOMS trial [r12]" },
      { label: "Transition to adult care", day: 6570, note: "Plan early [r5]" }
    ],
    returnToSport: "Participation is the goal: adapted and mainstream sport, school, work and driving (follow local licensing rules), with equipment matched to the person."
  },
  clinicalPresentation: {
    symptoms: [
      "Leg weakness and reduced walking ability",
      "Loss of feeling below the lesion",
      "Bladder and bowel incontinence or retention",
      "Back pain or pain from overused joints, especially in adults",
      "Headache or drowsiness if a shunt fails"
    ],
    signs: [
      "Surgical scar or skin signs over the lower spine",
      "Flaccid or mixed weakness and sensory level",
      "Foot deformity, contractures, scoliosis or kyphosis",
      "Head enlargement or bulging fontanelle in infants with hydrocephalus"
    ]
  },
  assessment: {
    subjective: [
      "Lesion level, closure date, shunt or third ventriculostomy, later surgery (detethering, fusion, orthopaedic)",
      "Recent change in strength, gait, continence, spasticity, pain, headaches, swallowing or breathing",
      "Latex allergy or sensitisation, seizures, pressure injury and fracture history",
      "Usual mobility, orthoses, wheelchair, school or work, and the person's goals"
    ],
    observation: [
      "Posture, spinal curve and pelvic obliquity",
      "Skin of feet, sacrum, ischia and under orthoses",
      "Gait, wheelchair set-up and energy cost"
    ],
    palpation: [
      "Warmth or swelling in legs (possible fracture)",
      "Shunt tubing path tenderness or redness (report, do not manipulate)",
      "Tone and tendon tightness"
    ],
    rangeOfMotion: [
      "Hip flexion contracture (Thomas test), knee flexion and ankle range",
      "Rotational alignment of femur and tibia [r5]"
    ],
    strength: [
      "Manual muscle testing by myotome at each review to monitor change [r4]",
      "Upper limb and trunk strength"
    ],
    neuro: [
      "Sensory map for touch and pinprick",
      "Reflexes and tone, noting new spasticity"
    ],
    functional: [
      "Transfers, bed mobility and self-care",
      "Walking or wheeling distance and speed [r4]",
      "Standing balance and reaching"
    ],
    specialTests: [
      { name: "Serial motor level and muscle strength", purpose: "Detect tethering, syrinx or shunt problems", procedure: "Repeat the same myotome test and sensory map at each review and compare with baseline.", positive: "Any loss needs prompt neurosurgical review.", refs: ["r4"] },
      { name: "Six-minute walk test", purpose: "Walking endurance", procedure: "Walk for six minutes with the usual orthoses and aids; record distance and exertion.", positive: "Compare with the person's own earlier result.", refs: ["r13"] },
      { name: "Thomas test", purpose: "Hip flexion contracture", procedure: "Supine, hold the opposite hip fully flexed and observe the tested thigh.", positive: "The thigh cannot rest flat.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Hoffer ambulation classification", use: "Walking category [r4]" },
      { name: "Six-minute walk test", use: "Endurance [r13]" },
      { name: "Wheelchair Skills Test", use: "Safe wheeled mobility" },
      { name: "Paediatric Evaluation of Disability Inventory or WeeFIM", use: "Self-care and mobility in children" }
    ],
    imaging: [
      { modality: "Prenatal ultrasound and fetal MRI", indication: "Screening and planning closure", findings: "Spinal defect and Chiari II signs" },
      { modality: "MRI brain and spine", indication: "New neurological change", findings: "Hydrocephalus, tethering, syrinx" },
      { modality: "Spine radiographs", indication: "Suspected or progressive deformity, sitting or standing as able [r5]", findings: "Cobb angle and pelvic obliquity" },
      { modality: "Renal and bladder ultrasound, urodynamics", indication: "Routine urology surveillance", findings: "Upper tract protection" }
    ]
  },
  differentials: [
    { name: "Cerebral palsy", id: "cerebral-palsy", distinguishing: "Brain-based motor disorder with spasticity, normal spine and sensation." },
    { name: "Traumatic spinal cord injury", id: "spinal-cord-injury", distinguishing: "Acquired after trauma." },
    { name: "Spinal muscular atrophy", id: "spinal-muscular-atrophy", distinguishing: "Progressive weakness with intact sensation and no spinal defect." },
    { name: "Charcot–Marie–Tooth disease", id: "charcot-marie-tooth-disease", distinguishing: "Gradual distal weakness, family history, peripheral pattern." },
    { name: "Sacral agenesis or tethered cord without open defect", distinguishing: "Imaging shows absent sacrum or low conus." }
  ],
  redFlags: [
    "Acute shunt failure or infection (also possible after third ventriculostomy): headache, neck pain, vomiting, unusual sleepiness, altered alertness; in infants a bulging fontanelle, split sutures, fast head growth, irritability, poor feeding, downward-gazing (sunsetting) eyes or fluid leaking from a wound. Call an ambulance [r6]. Also new seizures or fever (clinical convention)",
    "Slow shunt failure: recurring headache or neck pain, falling school or work performance, behaviour change, lost milestones, or new orthopaedic or bladder decline: urgent neurosurgical review even if a scan looks unchanged [r6]",
    "Stridor, apnoea, silent or hoarse cry, choking, pooling secretions or new swallowing difficulty: possible Chiari II brainstem compression, sometimes from shunt failure; emergency care [r3,r6]",
    "Tethered cord: back pain, declining leg strength or feeling, gait decline, bladder or bowel change, new spasticity or progressing scoliosis or foot deformity. Syrinx: neck or back pain, or new sensory or strength change in the arms and hands. Urgent neurosurgical review [r5,r6]",
    "Warm, swollen or red leg, even without pain: exclude fracture, infection or thrombosis before loading",
    "Pressure injury, spreading redness or fever: same-day medical review",
    "Latex reaction (hives, wheeze, swelling, collapse): stop, give emergency care and call an ambulance",
    "Sudden high blood pressure with headache in a high lesion (autonomic dysreflexia, thought to be uncommon in spina bifida; clinical convention): stop, sit up, lower legs, loosen tight items, check bladder then bowel then skin, and get emergency help [r14]"
  ],
  management: {
    principles: "Lifelong multidisciplinary care built around the person and family: protect the brain, kidneys and skin, keep mobility that matches ability and preference, and teach self-management. Walking is one option among several; a wheelchair can widen participation [r4].",
    medical: [
      { name: "Prenatal or postnatal closure", description: "In the MOMS trial prenatal surgery reduced shunting and improved motor outcomes but raised risks of preterm birth and uterine dehiscence [r2]. Updated one-year shunt rates were 44% versus 84% [r15].", evidence: "moderate", recommendation: "consider", refs: ["r2", "r15"] },
      { name: "Hydrocephalus treatment", description: "A ventriculoperitoneal shunt is standard; endoscopic third ventriculostomy is an alternative, with pooled success of 48% alone and 75% with choroid plexus coagulation [r16]. Learn the person's usual symptoms of failure.", evidence: "moderate", recommendation: "recommended", refs: ["r16"] },
      { name: "Orthopaedic management", description: "Surgery for deformity is reserved for problems affecting function or skin; scoliosis surgery only for progressive curves after non-operative care and neurosurgical causes are excluded. Routine hip surveillance and surgery for dislocation are not recommended, except individual cases [r5].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r5"] },
      { name: "Urology, bowel and skin care", description: "Catheter and bowel programmes, surveillance and pressure injury prevention; the follow-up schedule cited was written for spinal cord injury and is borrowed here [r10].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r10"] }
    ],
    physio: [
      { name: "Early development and positioning", description: "Trunk control, prone play and family-centred routines [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Orthoses, walking aids and wheelchairs", description: "Matched to level and goals, with fit and skin checks [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Home treadmill training for ambulatory children", description: "A 34-child trial: 12 weeks, twice weekly, improved 6-minute walk, peak speed and peak oxygen uptake compared with usual care, a short-term effect [r13].", evidence: "limited", recommendation: "consider", refs: ["r13"] },
      { name: "Strength, range and fitness programmes", description: "Continue through adolescence and adulthood, with attention to shoulders, knees and weight [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Weight-bearing activity", description: "Daily weight bearing is encouraged for bone health in children [r4]; check for fracture, contracture and skin first.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Stretching as the only contracture treatment", description: "Stretch for up to seven months gave no clinically important gain in joint range in neurological conditions [r17]. Use it with positioning, activity, orthoses and orthopaedic review.", evidence: "strong", recommendation: "not-recommended", refs: ["r17"] }
    ],
    education: [
      "Check insensate skin every day and after activity",
      "Know shunt and tethered cord warning signs and keep a baseline note of strength",
      "Use latex-free products and tell every provider; some foods, such as banana, avocado and kiwi, can cross-react (clinical convention)",
      "Protect feet: shoes, water temperature, heaters and hot car seats",
      "Stay active and protect shoulders and knees for the long term"
    ]
  },
  safety: {
    beforeTreatment: [
      "Latex status checked; use latex-free gloves, bands, balls and equipment [r11]",
      "Shunt status and any headache, vomiting, drowsiness or behaviour change",
      "Change in strength, sensation, gait, continence or back pain since last visit",
      "Skin of insensate areas and under orthoses",
      "Recent fall, swelling or warmth in a limb; recent surgery and the surgeon's weight-bearing orders",
      "Catheter or continence plan and, in high lesions, usual blood pressure"
    ],
    stopCriteria: [
      "Headache, neck pain, vomiting, unusual sleepiness, visual change or seizure: stop and arrange emergency care [r6]",
      "New weakness, sensory change or new back pain during exercise: stop and refer urgently (clinical convention)",
      "Choking, stridor or breathing change: emergency response (clinical convention)",
      "Deformity, swelling or warmth after a knock or load: immobilise and X-ray before further weight bearing (clinical convention)",
      "Blistering or non-blanching redness from an orthosis or surface: remove the pressure and review (clinical convention)",
      "Hives, wheeze, swelling or faintness (possible latex reaction): stop, remove latex, call for emergency help (clinical convention)",
      "Sudden blood pressure rise with symptoms in a high lesion: sit up, loosen, check bladder, bowel and skin, and call for emergency help [r14]"
    ],
    precautions: [
      "Latex-free environment [r11]",
      "Avoid forceful passive movement or manipulation: fracture risk in osteoporotic, insensate limbs (clinical convention)",
      "No heat or ice on insensate skin",
      "Avoid direct pressure or vigorous manual work over the shunt tubing and the closure scar (clinical convention)",
      "Inversion, high-impact trampolining and heavy neck loading only after neurosurgical advice with Chiari II (clinical convention)",
      "Contraindicated without medical clearance: electrical stimulation with seizures uncontrolled or over broken skin; hydrotherapy with uncontrolled incontinence, open wounds or unmanaged seizures (clinical convention)",
      "After spinal fusion or orthopaedic surgery, follow the surgeon's restrictions"
    ]
  },
  rehab: {
    overview: "Goals follow life stage, level and preference, not a single endpoint. Progress when the skill is safe and useful, and re-check the neurological baseline whenever performance falls. Doses are typical clinical starting points.",
    stages: [
      {
        name: "Infant and toddler",
        timeframe: "Birth to about 3 years",
        goals: ["Head and trunk control", "Upright and early mobility", "Family confidence with skin and positioning"],
        precautions: ["Latex-free", "Watch for shunt signs"],
        exercises: [
          { name: "Prone and supported play", dosage: "Several short bouts daily", figure: { pose: "lie-prone", props: ["mat"] } },
          { name: "Supported sitting and reaching", dosage: "5–10 reaches each side, daily in play", figure: { pose: "ex-edge-sit-balance" } },
          { name: "Supported standing in a frame", dosage: "Build to 20–30 minutes daily, check skin after", figure: { pose: "tilt-stand" } }
        ],
        progressionCriteria: ["Holds trunk with light support", "Tolerates standing without skin marks"]
      },
      {
        name: "Childhood mobility skills",
        timeframe: "About 3–12 years",
        goals: ["Walking or wheeling to join family and school life", "Independence with orthoses and transfers"],
        precautions: ["Monitor neurology at each review", "Growth spurts can unmask tethering"],
        exercises: [
          { name: "Walking practice with orthoses and aids", dosage: "Daily short bouts totalling 20 minutes", figure: { pose: "frame-walk-r", props: ["walking-frame"] } },
          { name: "Treadmill walking", dosage: "Twice weekly, gradual speed and time progression [r13]", figure: { pose: "ex-treadmill-walk", props: ["treadmill"] } },
          { name: "Sit-to-stand", dosage: "3 × 5–10, several days a week", figure: { pose: "ex-sit-to-stand", props: ["chair"] } },
          { name: "Wheelchair skills", dosage: "15 minutes of games, several days a week", figure: { pose: "wheelchair-sit", props: ["wheelchair"] } }
        ],
        progressionCriteria: ["Manages chosen mobility in home and school", "Checks skin with help"]
      },
      {
        name: "Adolescence and transition",
        timeframe: "About 13–18 years",
        goals: ["Self-management", "Mobility choice that preserves energy and joints", "Sport and fitness"],
        precautions: ["Screen scoliosis, weight and knee stress [r5]"],
        exercises: [
          { name: "Upper limb and trunk strength", dosage: "3 × 8–12, 2 days a week", figure: { pose: "ex-row", props: ["resistance-band"] } },
          { name: "Arm cycling or swimming", dosage: "20–30 minutes, RPE 11–13, 2–3 days a week", figure: { pose: "ex-arm-cycle" } },
          { name: "Bridge or hip extension work", dosage: "3 × 10 within strength level", figure: { pose: "ex-bridge", props: ["mat"] } }
        ],
        progressionCriteria: ["Directs own care and equipment reviews", "Has an adult-service transition plan [r5]"]
      },
      {
        name: "Adult maintenance",
        timeframe: "18 years onwards",
        goals: ["Keep mobility and participation", "Prevent overuse and cardiometabolic disease"],
        precautions: ["Review any new decline", "Regular follow-up [r10]"],
        exercises: [
          { name: "Aerobic activity", dosage: "20–30 minutes moderate, 2–3 days a week", figure: { pose: "ex-arm-cycle" } },
          { name: "Shoulder balance strength", dosage: "3 × 12, 2–3 days a week", figure: { pose: "ex-shoulder-er-band", props: ["resistance-band"] } },
          { name: "Balance and transfer practice", dosage: "3 × 5 quality repetitions, weekly or more", figure: { pose: "bed-edge", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Stable function against own baseline", "Equipment in good repair"]
      }
    ]
  },
  returnToSport: {
    criteria: [
      "Neurologically stable with no untreated shunt or cord concerns",
      "Latex-free equipment and skin protection in place",
      "Sport-specific clearance after spinal or orthopaedic surgery and for contact with Chiari II or a shunt",
      "Bladder and hydration plan"
    ],
    tests: ["Six-minute walk or push", "Wheelchair Skills Test", "Sport-specific trial"]
  },
  prognosis: "In the MOMS full cohort, independent walking at 30 months was 44.8% after prenatal and 23.9% after postnatal repair; this applies to eligible trial participants [r12]. Many ambulatory children lose walking ability despite stable or improved motor function [r13]; mobility can also decline in adulthood (clinical convention). Orthopaedic, urological and neurosurgical follow-up is lifelong [r10].",
  prevention: [
    "Folic acid supplementation before conception and in early pregnancy [r9]",
    "Mandatory food fortification at population level [r7]",
    "Preconception review of medicines and diabetes",
    "Secondary prevention: skin, bone, kidney and latex precautions"
  ],
  clinicalPearls: [
    "Keep a dated muscle-strength and sensory map: change is what matters.",
    "A painless swollen leg may be a fracture.",
    "A headache in a person with a shunt is not a tension headache until shunt failure is excluded.",
    "Ask what the person wants to do, then choose walking, wheeling or both.",
    "Cognitive planning difficulties may look like poor adherence: simplify and write it down."
  ],
  related: ["spinal-cord-injury", "cerebral-palsy", "pressure-injury", "spinal-muscular-atrophy"],
  references: [
    { id: "r1", citation: "McCarthy DJ, Sheinberg DL, Luther E, et al. Myelomeningocele-associated hydrocephalus: nationwide analysis and systematic review. Neurosurg Focus. 2019;47(4):E5.", pmid: "31574479", doi: "10.3171/2019.7.FOCUS19469", type: "systematic-review", year: 2019 },
    { id: "r2", citation: "Adzick NS, Thom EA, Spong CY, et al. A randomized trial of prenatal versus postnatal repair of myelomeningocele. N Engl J Med. 2011;364(11):993-1004.", pmid: "21306277", doi: "10.1056/NEJMoa1014379", type: "rct", year: 2011 },
    { id: "r3", citation: "Talamonti G, Marcati E, Mastino L, et al. Surgical management of Chiari malformation type II. Childs Nerv Syst. 2020;36(8):1621-1634.", pmid: "32474814", doi: "10.1007/s00381-020-04675-7", type: "narrative-review", year: 2020 },
    { id: "r4", citation: "Wilson PE, Mukherjee S. Mobility guidelines for the care of people with spina bifida. J Pediatr Rehabil Med. 2020;13(4):621-627.", pmid: "33325411", doi: "10.3233/PRM-200744", type: "clinical-practice-guideline", year: 2020 },
    { id: "r5", citation: "Conklin MJ, Kishan S, Nanayakkara CB, et al. Orthopedic guidelines for the care of people with spina bifida. J Pediatr Rehabil Med. 2020;13(4):629-635.", pmid: "33252095", doi: "10.3233/PRM-200750", type: "clinical-practice-guideline", year: 2020 },
    { id: "r6", citation: "Blount JP, Bowman R, Dias MS, et al. Neurosurgery guidelines for the care of people with spina bifida. J Pediatr Rehabil Med. 2020;13(4):467-477.", pmid: "33325414", doi: "10.3233/PRM-200782", type: "clinical-practice-guideline", year: 2020 },
    { id: "r7", citation: "Atta CA, Fiest KM, Frolkis AD, et al. Global birth prevalence of spina bifida by folic acid fortification status: a systematic review and meta-analysis. Am J Public Health. 2016;106(1):e24-34.", pmid: "26562127", doi: "10.2105/AJPH.2015.302902", type: "meta-analysis", year: 2016 },
    { id: "r8", citation: "Ssentongo P, Heilbrunn ES, Ssentongo AE, et al. Birth prevalence of neural tube defects in eastern Africa: a systematic review and meta-analysis. BMC Neurol. 2022;22(1):202.", pmid: "35650541", doi: "10.1186/s12883-022-02697-z", type: "meta-analysis", year: 2022 },
    { id: "r9", citation: "Viswanathan M, Urrutia RP, Hudson KN, et al. Folic acid supplementation to prevent neural tube defects: updated evidence report and systematic review for the US Preventive Services Task Force. JAMA. 2023;330(5):460-466.", pmid: "37526714", doi: "10.1001/jama.2023.9864", type: "systematic-review", year: 2023 },
    { id: "r10", citation: "Eriks-Hoogland I, Müller L, Baumberger M, et al. Evidence based clinical practice guideline for follow-up care in persons with spinal cord injury. Front Rehabil Sci. 2024;5:1371556.", pmid: "39314837", doi: "10.3389/fresc.2024.1371556", type: "clinical-practice-guideline", year: 2024 },
    { id: "r11", citation: "Chung I, Manoj N, Ahmad K, et al. Latex sensitization and allergy in children with spinal dysraphism: a meta-analysis. J Spinal Cord Med. 2026:1-12.", pmid: "42831677", doi: "10.1080/10790268.2026.2703368", type: "meta-analysis", year: 2026 },
    { id: "r12", citation: "Farmer DL, Thom EA, Brock JW, et al. The Management of Myelomeningocele Study: full cohort 30-month pediatric outcomes. Am J Obstet Gynecol. 2018;218(2):256.e1-256.e13.", pmid: "29246577", doi: "10.1016/j.ajog.2017.12.001", type: "rct", year: 2018 },
    { id: "r13", citation: "de Groot JF, Takken T, van Brussel M, et al. Randomized controlled study of home-based treadmill training for ambulatory children with spina bifida. Neurorehabil Neural Repair. 2011;25(7):597-606.", pmid: "21415263", doi: "10.1177/1545968311400094", type: "rct", year: 2011 },
    { id: "r14", citation: "Balik V, Šulla I. Autonomic dysreflexia following spinal cord injury. Asian J Neurosurg. 2022;17(2):165-172.", pmid: "36120615", doi: "10.1055/s-0042-1751080", type: "systematic-review", year: 2022 },
    { id: "r15", citation: "Tulipan N, Wellons JC, Thom EA, et al. Prenatal surgery for myelomeningocele and the need for cerebrospinal fluid shunt placement. J Neurosurg Pediatr. 2015;16(6):613-20.", pmid: "26369371", doi: "10.3171/2015.7.PEDS15336", type: "rct", year: 2015 },
    { id: "r16", citation: "Omar AT, Espiritu AI, Spears J. Endoscopic third ventriculostomy with or without choroid plexus coagulation for myelomeningocele-associated hydrocephalus: systematic review and meta-analysis. J Neurosurg Pediatr. 2022;29(4):435-443.", pmid: "35061994", doi: "10.3171/2021.11.PEDS21505", type: "meta-analysis", year: 2022 },
    { id: "r17", citation: "Harvey LA, Katalinic OM, Herbert RD, et al. Stretch for the treatment and prevention of contractures. Cochrane Database Syst Rev. 2017;1(1):CD007455.", pmid: "28146605", doi: "10.1002/14651858.CD007455.pub3", type: "systematic-review", year: 2017 }
  ],
  animation: {
    title: "How spina bifida affects movement",
    phases: [
      {
        type: "moi", label: "Everyday walking", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "child" }],
        keyframes: [
          { t: 0, pose: "frame-walk-r", root: { x: -40 } },
          { t: 1.5, pose: "frame-walk-l", root: { x: -20 } },
          { t: 3, pose: "frame-walk-r", root: { x: 0 } },
          { t: 4.5, pose: "frame-walk-l", root: { x: 20 } },
          { t: 6, pose: "frame-walk-r", root: { x: 35 } }
        ],
        props: [{ id: "frame", type: "walking-frame" }],
        highlights: [{ t: [2, 6], at: "lowBack" }],
        captions: [
          { t: 0, text: "Spina bifida is present from birth; many children walk with aids and orthoses." },
          { t: 2.5, text: "The difference starts at the lower spine, before birth." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "lowBack", captions: [{ t: 0, text: "Into the lower spine." }] },
      {
        type: "closeup", label: "Open spine", duration: 9, scene: "spinal-cord",
        actions: [
          { t: 0, do: "fade", target: "disc", to: 0.15 },
          { t: 0, do: "fade", target: "whiteMatter", to: 0.35 },
          { t: 0, do: "highlight", target: "vertebra" },
          { t: 0.3, do: "camera", at: "posteriorArch", zoom: 1.3, dur: 1 },
          { t: 0.8, do: "label", target: "vertebra", at: "posteriorArch", text: "Arch normally closes the back" },
          { t: 2.6, do: "fade", target: "vertebra", to: 0.2 },
          { t: 2.6, do: "label", target: "vertebra", at: "posteriorArch", text: "Arch stays open" },
          { t: 2.8, do: "show", target: "dura" },
          { t: 2.8, do: "move", target: "dura", dir: "posterior", amount: 0.8 },
          { t: 3.2, do: "label", target: "dura", text: "Sac bulges out" },
          { t: 4.8, do: "degenerate", target: "corticospinalTract" },
          { t: 4.8, do: "degenerate", target: "dorsalColumns" },
          { t: 4.8, do: "label", target: "corticospinalTract", at: "corticospinalRight", text: "Movement signals affected" },
          { t: 6.6, do: "degenerate", target: "ventralRoot" }
        ],
        captions: [
          { t: 0, text: "Normally each vertebra forms a ring that protects the cord." },
          { t: 2.6, text: "In myelomeningocele the back of the ring stays open and a sac bulges out." },
          { t: 4.8, text: "The exposed cord develops abnormally, so movement and feeling are affected below." },
          { t: 6.8, text: "The level of the lesion guides which muscles work." }
        ]
      },
      {
        type: "micro", label: "Skin at risk", duration: 9, tissue: "skin",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "pressure" }, { t: 3.6, stage: "ischaemia" },
          { t: 5.4, stage: "necrosis" }, { t: 7.2, stage: "granulation" }
        ],
        captions: [
          { t: 0, text: "Healthy skin warns you to shift when pressure builds." },
          { t: 1.8, text: "Without sensation, pressure from an orthosis or seat goes unnoticed." },
          { t: 3.6, text: "Blood flow to the skin and deeper tissue is cut off." },
          { t: 5.4, text: "Tissue can die and a wound opens." },
          { t: 7.2, text: "Offloading lets it heal; daily skin checks help prevent it." }
        ]
      }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N9" }
};
