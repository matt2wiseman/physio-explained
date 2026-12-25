export default {
  id: "spinal-muscular-atrophy",
  name: "Spinal muscular atrophy",
  shortName: "Spinal muscular atrophy",
  aka: ["SMA", "SMN1-related muscular atrophy", "Werdnig–Hoffmann disease (type 1)", "Kugelberg–Welander disease (type 3)"],
  region: "nerve-muscle",
  tissues: ["spinal-cord", "nerve", "muscle"],
  onset: "gradual",
  mechanismType: ["genetic", "neurodegenerative"],
  populations: ["infants", "children", "adults, including people living longer because of new treatments"],
  sports: [],
  urgency: "urgent",
  summary: "Genetic loss of spinal motor neurones causes weakness and wasting; severe forms affect breathing and swallowing. Early SMN-raising treatment changes the course. Physiotherapy supports lungs, posture and function.",
  keyFacts: [
    { label: "Incidence", value: "About 1 in 11,000 live births [r1]" },
    { label: "Cause", value: "Loss of the SMN1 gene, so too little SMN protein and loss of alpha motor neurones [r2]" },
    { label: "Treatment", value: "SMN-raising medicines and gene therapy; earlier treatment does better [r3,r4]" },
    { label: "Main risk", value: "Weak breathing and cough muscles; respiratory failure in severe forms [r5]" },
    { label: "Exercise evidence", value: "Very low certainty in type 3; training was not shown to harm [r6]" }
  ],
  overview: "Spinal muscular atrophy (SMA) is a neurodegenerative disorder caused by variants in the *SMN1* gene. Too little survival motor neurone (SMN) protein leads to loss of alpha motor neurones, severe weakness and, in untreated severe forms, early death [r2]. Weakness is mainly proximal and axial [r7].\n\nThree treatments that raise SMN levels have regulatory approval in some countries and are changing the course of the disease, so older descriptions by type no longer predict every person's future [r2]. Early treatment, ideally before symptoms, gives the best results [r3,r4].\n\nPhysiotherapy covers breathing and cough, posture and spine, contracture, fatigue, equipment and participation, alongside medical treatment [r1,r8].",

  epidemiology: {
    text: "Incidence is about 1 in 11,000 live births [r1]. Inheritance is autosomal recessive [r9]. Survival and the spread of ages in clinics are changing because of new treatments [r2].",
    riskFactors: {
      intrinsic: ["Biallelic *SMN1* loss", "Fewer copies of the *SMN2* back-up gene are linked to more severe disease (commonly described association)"],
      extrinsic: ["Delay in diagnosis and treatment (modifiable through newborn screening) [r4]", "Respiratory infections, which can precipitate respiratory failure (commonly described)"]
    }
  },

  mechanism: {
    summary: "Without enough SMN protein, alpha motor neurones in the anterior horn of the spinal cord degenerate [r2]. The muscle fibres they supply lose their nerve and waste.",
    sequence: [
      "Variants in *SMN1* leave the body short of SMN protein [r2]",
      "Alpha motor neurones in the spinal cord and brainstem degenerate [r2]",
      "Muscle fibres lose their nerve supply and waste",
      "Proximal and trunk muscles weaken first and most [r7]",
      "Weak intercostals and cough lead to infections and night-time hypoventilation [r7,r5]",
      "Scoliosis, contractures and swallowing problems follow [r1]"
    ],
    variants: [
      { name: "Type 1", description: "Onset in early infancy; untreated, infants do not sit and many die or need permanent ventilation by 2 years [r10]." },
      { name: "Type 2", description: "Onset in infancy or early childhood; sits but does not walk independently (classic definition)." },
      { name: "Type 3", description: "Walks at some stage; onset after infancy (classic definition), ability to walk may be lost later." },
      { name: "Type 4", description: "Adult onset with mild, slowly progressive weakness (classic definition)." },
      { name: "Treated SMA", description: "New patterns of function are emerging; classify by current ability (sitter, walker) [r2]." }
    ]
  },

  anatomy: {
    text: "Lower motor neurones have their cell bodies in the anterior horn of the spinal cord and brainstem motor nuclei. Each axon leaves through the ventral root to supply many muscle fibres at neuromuscular junctions.",
    structures: [
      { name: "Anterior horn cells", role: "Final output of the nervous system to muscle" },
      { name: "Ventral roots and peripheral motor nerves", role: "Carry signals to muscle" },
      { name: "Proximal and axial muscles", role: "Head control, sitting, standing and walking" },
      { name: "Intercostals and diaphragm", role: "Breathing; intercostals are typically weaker than the diaphragm, giving a bell-shaped chest (commonly described)" },
      { name: "Bulbar muscles", role: "Swallowing and airway protection" }
    ]
  },

  pathophysiology: {
    tissueDamage: "SMN shortage leads to degeneration and loss of alpha motor neurones [r2]. Denervated fibres atrophy; surviving neurones may sprout to take over some fibres, which can delay weakness. Lost neurones are not replaced, which is one reason early treatment matters [r3,r4].",
    structures: [
      { name: "Anterior horn", effect: "Loss of motor neurones [r2]" },
      { name: "Muscle", effect: "Denervation atrophy and fatigability" },
      { name: "Spine and chest", effect: "Scoliosis and chest wall deformity [r11]" },
      { name: "Bone", effect: "Low bone density and fracture risk [r12,r13]" }
    ],
    muscles: [
      { name: "Hip and shoulder girdle", effect: "Proximal weakness [r7]" },
      { name: "Trunk and neck", effect: "Poor head control and sitting balance in severe forms [r7]" },
      { name: "Respiratory muscles", effect: "Weak cough, recurrent infection, nocturnal hypoventilation [r7]" },
      { name: "Tongue and bulbar muscles", effect: "Fasciculation, poor feeding and aspiration risk in severe forms (commonly described)" }
    ],
    cellular: [
      { phase: "SMN deficiency", timing: "From before birth", description: "Motor neurones are especially vulnerable [r2]" },
      { phase: "Motor neurone loss", timing: "Fastest early in severe forms", description: "Axons degenerate and fibres lose supply" },
      { phase: "Denervation and atrophy", timing: "Weeks to years", description: "Fibres shrink" },
      { phase: "Collateral sprouting", timing: "Months to years", description: "Surviving neurones reinnervate some fibres" }
    ],
    systems: [
      { system: "Respiratory", effect: "Impaired cough, infection, hypoventilation and, in severe cases, respiratory failure [r7]" },
      { system: "Musculoskeletal", effect: "Contractures, scoliosis, hip subluxation and fractures [r1,r13]" },
      { system: "Gastrointestinal and nutrition", effect: "Swallowing difficulty, reflux, constipation, under- or over-weight [r1]" },
      { system: "Psychosocial", effect: "Cognition is typically preserved (commonly described); participation and independence matter" }
    ]
  },

  grading: {
    system: "Clinical type by age of onset and best motor ability (classic types 1–4); care is also commonly planned by current ability: non-sitter, sitter or walker",
    grades: [
      { grade: "Non-sitter", description: "Cannot sit without support; respiratory care is central." },
      { grade: "Sitter", description: "Sits but does not walk; spine, arm function and breathing." },
      { grade: "Walker", description: "Walks; endurance, fatigue, contracture and falls." }
    ]
  },

  timeframes: {
    summary: "A lifelong condition whose course now depends heavily on treatment timing [r2]. Day numbers below show a typical order of care phases after diagnosis, not a prognosis.",
    healing: [
      { phase: "Diagnosis and treatment start", startDay: 0, endDay: 60, description: "Urgent genetic confirmation and treatment decisions; respiratory and feeding assessment." },
      { phase: "Early treatment response", startDay: 30, endDay: 450, description: "Motor function measured repeatedly." },
      { phase: "Long-term care", startDay: 450, endDay: 3650, description: "Review posture, lungs, bones and equipment; transition to adult services." }
    ],
    milestones: [
      { label: "Diagnosis", day: 0, note: "Treat as time-critical" },
      { label: "Nusinersen trial outcome point", day: 450, note: "Later-onset trial measured change at 15 months [r14]" },
      { label: "Regular multidisciplinary review", day: 180, note: "Common clinical convention: about 6-monthly" }
    ],
    returnToSport: "No return-to-sport pathway applies: the goals are participation at school, work and leisure, including adapted sport, with effort matched to fatigue."
  },

  clinicalPresentation: {
    symptoms: ["Delayed motor milestones or loss of skills", "Falls, trouble with stairs and getting up", "Fatigue and reduced endurance", "Weak cough, frequent chest infections, morning headache or poor sleep", "Feeding or swallowing difficulty"],
    signs: ["Symmetrical proximal weakness, legs more than arms", "Reduced or absent reflexes, normal sensation", "Tongue fasciculation and fine hand tremor", "Bell-shaped chest and paradoxical breathing in severe forms", "Scoliosis and contractures"]
  },

  assessment: {
    subjective: [
      "Age of onset, best ability ever achieved and recent change",
      "Current medicine, dose schedule, and last lumbar puncture or infusion",
      "Chest infections, cough strength, sleep, morning headache and ventilator use",
      "Swallowing, weight, pain, fractures and fatigue through the day",
      "Equipment, school or work, carer support and the person's own goals"
    ],
    observation: ["Breathing pattern, chest shape, voice and cry", "Posture and spinal curve in sitting", "Gait or floor rise where able"],
    palpation: ["Chest expansion, secretions", "Joint and hip discomfort; new swelling or deformity after handling"],
    rangeOfMotion: ["Hip, knee, ankle and elbow extension", "Neck and jaw range in severe forms", "Spine flexibility and pelvic obliquity"],
    strength: ["Hand-held dynamometry or manual muscle testing, recording fatigue", "Grip and pinch for device access"],
    neuro: ["Reflexes reduced or absent; sensation normal", "Tremor and fasciculation"],
    functional: ["Sitting, rolling, standing and walking ability", "6-minute walk test for walkers, noting slowing across the test", "Transfers and manual handling need"],
    specialTests: [
      { name: "CHOP INTEND", purpose: "Motor function in infants with weak SMA", procedure: "Standardised handling items scored by a trained assessor.", positive: "Score out of 64; track change [r10].", refs: ["r10"] },
      { name: "Hammersmith Functional Motor Scale – Expanded (HFMSE)", purpose: "Function in sitters and walkers", procedure: "Timed and observed motor items, scored 0–66.", positive: "A change of 3 or more points was treated as clinically meaningful.", refs: ["r14"] },
      { name: "Maximal inspiratory and expiratory pressures and peak cough flow", purpose: "Breathing and cough strength", procedure: "Mouthpiece or mask with a seated, rested patient.", positive: "Low or falling values prompt respiratory review and cough support. There are no well-validated SMA-specific cut-offs: thresholds such as peak cough flow below 270 L/min are borrowed from Duchenne and adult neuromuscular practice and do not suit young children (clinical convention).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "CHOP INTEND", use: "Infants" },
      { name: "HFMSE", use: "Sitters and walkers" },
      { name: "6-minute walk test", use: "Walkers' endurance (minimal detectable change 24 m) [r6]" },
      { name: "Upper limb module and patient-reported measures", use: "Arm function and daily life" }
    ],
    imaging: [
      { modality: "Genetic testing (*SMN1*, *SMN2* copy number)", indication: "Any floppy infant or unexplained proximal weakness", findings: "Confirms diagnosis and informs treatment" },
      { modality: "Spine and hip radiographs", indication: "Posture change, pain or monitoring [r1]", findings: "Scoliosis, hip subluxation, fracture" },
      { modality: "Sleep study with CO2 monitoring", indication: "Symptoms of hypoventilation or weak breathing [r5]", findings: "Night-time hypercapnia" },
      { modality: "Bone density (DXA)", indication: "Reduced weight-bearing or fractures [r12]", findings: "Low bone density" }
    ]
  },

  differentials: [
    { name: "Duchenne muscular dystrophy", id: "duchenne-muscular-dystrophy", distinguishing: "Very high creatine kinase, enlarged calves, boys; no fasciculation." },
    { name: "Guillain–Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Acute progression over days to weeks, often with sensory symptoms." },
    { name: "Myasthenia gravis", id: "myasthenia-gravis", distinguishing: "Fatigable ptosis and eye movement weakness." },
    { name: "Motor neurone disease", id: "motor-neurone-disease", distinguishing: "Adult onset with both upper and lower motor neurone signs and faster progression." },
    { name: "Cerebral palsy", id: "cerebral-palsy", distinguishing: "Brain-based, with upper motor neurone signs; non-progressive." }
  ],

  redFlags: [
    "Increased work of breathing, chest recession, blue lips, drowsiness or SpO2 falling: call an ambulance or activate the rapid response team (clinical convention; follow local policy)",
    "Cough too weak to clear secretions, or fever with a chest infection: urgent medical review and intensify airway clearance [r5]",
    "Choking, coughing with feeds, or weight loss: swallowing and nutrition review [r1]",
    "Pain, swelling or refusal to move a limb after handling or a fall: suspect fracture, do not mobilise until assessed [r13]",
    "After gene therapy: jaundice, vomiting, bruising or unusual drowsiness needs urgent medical review (liver injury and low platelets are known effects) [r10,r15,r18]",
    "In the first weeks after gene therapy: pallor, bruising, reduced urine, dark urine, swelling or unexpected drowsiness may be thrombotic microangiopathy, seen about 6–10 days after infusion: emergency [r19]"
  ],

  management: {
    principles: "Treat early and combine medicines with proactive multidisciplinary care [r2]. Plan by current ability rather than type label, prevent complications before they appear, and keep activity comfortable with rest [r1,r8]. Physiotherapy measures also help the team judge response to treatment.",
    medical: [
      { name: "Nusinersen (intrathecal antisense drug)", description: "Given by lumbar puncture. In infants more reached motor milestones and survived without permanent ventilation than with sham; in later-onset children motor scores improved versus sham [r3,r14]. Expect post-lumbar-puncture headache or back pain on some visits (clinical convention).", evidence: "strong", recommendation: "recommended", refs: ["r3", "r14", "r4"] },
      { name: "Onasemnogene abeparvovec (gene therapy)", description: "Single intravenous dose; single-arm trials showed survival and milestones well beyond natural history. Liver enzyme rise is common and needs monitoring and corticosteroid treatment [r10,r15,r18]; low platelets also occur [r18]. Thrombotic microangiopathy is rare but can be fatal [r19]. Weight and age eligibility differ by country.", evidence: "moderate", recommendation: "recommended", refs: ["r10", "r15", "r18", "r19"] },
      { name: "Risdiplam (oral splicing modifier)", description: "One of the approved SMN-raising treatments; eligibility and funding vary by country [r2].", evidence: "moderate", recommendation: "consider", refs: ["r2"] },
      { name: "Muscle-targeting therapy (apitegromab)", description: "A phase 3 trial in non-walking people on SMN therapy showed a small motor gain; check approval status locally [r16].", evidence: "limited", recommendation: "consider", refs: ["r16"] },
      { name: "Non-invasive ventilation and secretion clearance", description: "Starting before daytime hypercapnia or in acute respiratory failure is widely agreed; combine with effective secretion clearance [r5].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r5", "r8"] },
      { name: "Spinal surgery and orthoses", description: "Bracing may support sitting; surgery for progressive scoliosis [r1]. A small 8-week trial in type 1 reported less curve with a brace added to therapy [r11]. Surgery uses growth-friendly rods (often magnetically controlled) in growing children or posterior spinal fusion [r20]. Before surgery the team should plan how intrathecal treatment will be given afterwards; after surgery follow the surgeon's movement, transfer and imaging or magnet restrictions (clinical convention).", evidence: "very-limited", recommendation: "consider", refs: ["r1", "r11", "r20"] }
    ],
    physio: [
      { name: "Airway clearance and cough assistance", description: "Manual and mechanical insufflation-exsufflation, positioning, and coordination with ventilation [r5,r8].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r5", "r8"] },
      { name: "Posture, stretching, standing and seating", description: "Supported standing, range work, orthoses, seating and powered mobility matched to ability [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Aerobic and strength exercise (walkers)", description: "A 6-month home programme in 14 ambulant people did not clearly change walking distance; no serious study-related harm. Individualise and monitor fatigue [r6].", evidence: "very-limited", recommendation: "consider", refs: ["r6"] },
      { name: "Respiratory muscle training", description: "In a 4-month sham-controlled trial (25 completers) training was safe but the gain in inspiratory pressure was not significant [r17].", evidence: "limited", recommendation: "consider", refs: ["r17"] },
      { name: "Exercise to exhaustion", description: "Pushing to exhaustion or ignoring fatigue has no supporting evidence; avoid.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Treatment works best early: keep appointments and report change in skills",
      "Have a written sick-day and chest infection plan",
      "Use equipment to save energy for what matters",
      "Tell anaesthetists and dentists about breathing weakness"
    ]
  },

  rehab: {
    overview: "Progress by ability and safety, not by age or type. Effort is comfortable, with rests, and measures are repeated in the same way each visit (clinical convention). Dosages below are clinical conventions.",
    stages: [
      {
        name: "Hospital or chest infection",
        timeframe: "Days to weeks",
        goals: ["Clear secretions and support ventilation", "Protect skin, joints and bone", "Return to baseline function"],
        precautions: ["Follow ventilator and oxygen orders; oxygen without ventilatory support can hide hypoventilation (clinical convention; follow local policy)", "Confirm feeding and aspiration status before positioning head-down"],
        exercises: [
          { name: "Mechanical insufflation-exsufflation with manual assist", dosage: "Cycles until clear, repeated through the day as the respiratory team directs", cues: "Set pressures by order; watch comfort and colour" },
          { name: "Positioning and side-lying", dosage: "Change every 2 hours", cues: "Support trunk and head", figure: { pose: "bed-side", view: "lateral", props: ["hospital-bed"] } },
          { name: "Gentle passive range", dosage: "5 slow repetitions per joint, daily", cues: "Support limbs; never force" },
          { name: "Supported sitting", dosage: "Short bouts, building as tolerated", cues: "Watch breathing and SpO2", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Breathing support back to baseline", "Secretions manageable with usual routine", "Tolerates usual sitting time"]
      },
      {
        name: "Non-sitters: breathing and comfort",
        timeframe: "Ongoing",
        goals: ["Effective cough and comfortable breathing", "Head and trunk support", "Play, communication and interaction"],
        precautions: ["Fracture and hip care during handling", "Continuous monitoring as ordered"],
        exercises: [
          { name: "Daily airway clearance routine", dosage: "Once or twice daily, more when unwell", cues: "Carers competent" },
          { name: "Gravity-eliminated reaching and play", dosage: "Several short bouts daily", cues: "Arm supports or slings; stop before fatigue" },
          { name: "Stretching and splinting", dosage: "Daily; hold 30 s, 3 times", cues: "Check skin" }
        ],
        progressionCriteria: ["Gains in head control or arm movement reviewed with CHOP INTEND", "Ready to trial supported sitting or standing"]
      },
      {
        name: "Sitters: spine, arms and mobility",
        timeframe: "Ongoing",
        goals: ["Upright, symmetrical sitting", "Arm function and independent powered mobility", "Weight-bearing where safe"],
        precautions: ["Check hips and bone health before standing [r13]", "Review brace fit and breathing in the brace"],
        exercises: [
          { name: "Supported standing frame", dosage: "30–60 minutes, 3–5 days a week if tolerated", cues: "Build up slowly", figure: { pose: "tilt-stand", view: "lateral" } },
          { name: "Seated trunk control and reaching", dosage: "2 × 8, rests between", cues: "Easy effort", figure: { pose: "ex-task-reach", view: "lateral" } },
          { name: "Assisted arm cycling", dosage: "10–15 minutes, 2–3 days a week", cues: "Comfortable effort", figure: { pose: "ex-arm-cycle", view: "lateral" } },
          { name: "Deep breathing and breath stacking", dosage: "Daily as taught", cues: "Sit upright", figure: { pose: "ex-deep-breathing", view: "lateral" } }
        ],
        progressionCriteria: ["Stable or better HFMSE and arm measures", "No lasting fatigue next day"]
      },
      {
        name: "Walkers: endurance and safety",
        timeframe: "Ongoing",
        goals: ["Keep walking and endurance", "Prevent falls and contracture", "Participate in chosen activities"],
        precautions: ["Stop before marked fatigue or gait breakdown", "Screen fracture risk and falls [r13]"],
        exercises: [
          { name: "Stationary cycling", dosage: "10–20 minutes, 3 days a week at talk-test effort", cues: "Rest as needed", figure: { pose: "ex-static-cycle", view: "lateral" } },
          { name: "Low-to-moderate resistance work", dosage: "1–2 sets of 8–12 at comfortable effort, 2 days a week", cues: "Smooth and controlled", figure: { pose: "ex-sit-to-stand", view: "lateral" } },
          { name: "Balance practice", dosage: "5–10 minutes, most days, near support", cues: "Safety first", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Calf and hip flexor stretches", dosage: "3 × 30 s, 4–6 days a week", cues: "No pain", figure: { pose: "ex-prone-lie", view: "lateral" } }
        ],
        progressionCriteria: ["6-minute walk and falls stable", "Person can pace and recover by next day"]
      }
    ]
  },

  returnToSport: { criteria: ["Breathing, bone and fatigue status reviewed", "Activity adapted to current ability with agreed rest"], tests: [] },
  prognosis: "Untreated severe infantile SMA usually led to death or permanent ventilation by 2 years [r15]. Treated outcomes are much better: in an open-label study of 25 infants treated before symptoms with nusinersen, all were alive without permanent ventilation and 22 of 25 walked independently at interim follow-up [r4]. Those treated after symptoms usually keep some weakness, so long-term care remains essential [r2].",
  prevention: ["Genetic counselling and carrier testing [r2]", "Newborn screening to start treatment before symptoms [r4]", "Prevent complications: airway clearance, vaccination per local schedule, posture and bone care [r8]"],
  clinicalPearls: [
    "A floppy, alert infant with a bell chest and belly breathing needs urgent referral the same day",
    "Track fatigue within the session: the last minute of a walk test can tell more than the first",
    "Ask about lumbar puncture dates before hands-on work to the back",
    "A weak cough in a treated child still needs a sick-day plan",
    "Treatment labels do not predict function: assess the person in front of you [r2]"
  ],
  related: ["duchenne-muscular-dystrophy", "motor-neurone-disease", "guillain-barre-syndrome"],

  safety: {
    beforeTreatment: [
      "Check breathing effort, SpO2, secretions, ventilator settings and backup equipment (clinical convention; follow local policy)",
      "Check feeding time, swallow status and reflux risk before positioning (clinical convention; follow local policy)",
      "Ask about new pain, falls, fractures and hip or spine status [r13]",
      "Ask about recent lumbar puncture or gene therapy, liver and platelet monitoring and steroid course; while on the steroid course, know the sick-day and adrenal plan [r10,r18]",
      "After spinal surgery, read the operation note and movement restrictions, and check whether magnetically controlled rods are in place [r20]",
      "Know the person's ceiling of care and emergency plan"
    ],
    stopCriteria: [
      "SpO2 falling below the person's baseline, rising heart rate, sweating, recession or colour change: stop, clear the airway, resume ventilation and escalate (clinical convention; follow local policy)",
      "Coughing or choking with feeds or secretions that do not clear: stop and get help (clinical convention; follow local policy)",
      "New limb pain, swelling or deformity: stop; image before moving further (clinical convention; follow local policy)",
      "Marked fatigue or loss of movement quality: rest and reduce the next session"
    ],
    precautions: [
      "Do not give oxygen as a substitute for ventilation or cough support (clinical convention; follow local policy)",
      "Before cough assist, check for pneumothorax or recent barotrauma and haemodynamic instability (clinical convention; follow local policy)",
      "Handle gently: low bone density and fracture risk [r12,r13]",
      "Anaesthesia and sedation carry respiratory risk; succinylcholine is generally avoided in denervating disease (clinical convention; follow local policy)"
    ]
  },

  references: [
    { id: "r1", citation: "Mercuri E, Finkel RS, Muntoni F, et al. Diagnosis and management of spinal muscular atrophy: Part 1: recommendations for diagnosis, rehabilitation, orthopedic and nutritional care. Neuromuscul Disord. 2018;28(2):103-115.", pmid: "29290580", doi: "10.1016/j.nmd.2017.11.005", type: "clinical-practice-guideline", year: 2018 },
    { id: "r2", citation: "Mercuri E, Sumner CJ, Muntoni F, et al. Spinal muscular atrophy. Nat Rev Dis Primers. 2022;8(1):52.", pmid: "35927425", doi: "10.1038/s41572-022-00380-8", type: "narrative-review", year: 2022 },
    { id: "r3", citation: "Finkel RS, Mercuri E, Darras BT, et al. Nusinersen versus sham control in infantile-onset spinal muscular atrophy. N Engl J Med. 2017;377(18):1723-1732.", pmid: "29091570", doi: "10.1056/NEJMoa1702752", type: "rct", year: 2017 },
    { id: "r4", citation: "De Vivo DC, Bertini E, Swoboda KJ, et al. Nusinersen initiated in infants during the presymptomatic stage of spinal muscular atrophy: interim efficacy and safety results from the phase 2 NURTURE study. Neuromuscul Disord. 2019;29(11):842-856.", pmid: "31704158", doi: "10.1016/j.nmd.2019.09.007", type: "cohort", year: 2019 },
    { id: "r5", citation: "Fauroux B, Khirani S, Griffon L, et al. Non-invasive ventilation in children with neuromuscular disease. Front Pediatr. 2020;8:482.", pmid: "33330262", doi: "10.3389/fped.2020.00482", type: "narrative-review", year: 2020 },
    { id: "r6", citation: "Bartels B, Montes J, van der Pol WL, et al. Physical exercise training for type 3 spinal muscular atrophy. Cochrane Database Syst Rev. 2019;3(3):CD012120.", pmid: "30821348", doi: "10.1002/14651858.CD012120.pub2", type: "systematic-review", year: 2019 },
    { id: "r7", citation: "Kant-Smits K, Bartels B, Asselman FL, et al. The RESISTANT study (Respiratory Muscle Training in Patients with Spinal Muscular Atrophy): study protocol for a randomized controlled trial. BMC Neurol. 2023;23(1):118.", pmid: "36959618", doi: "10.1186/s12883-023-03136-3", type: "other", year: 2023 },
    { id: "r8", citation: "Finkel RS, Mercuri E, Meyer OH, et al. Diagnosis and management of spinal muscular atrophy: Part 2: pulmonary and acute care; medications, supplements and immunizations; other organ systems; and ethics. Neuromuscul Disord. 2018;28(3):197-207.", pmid: "29305137", doi: "10.1016/j.nmd.2017.11.004", type: "clinical-practice-guideline", year: 2018 },
    { id: "r9", citation: "Li C, Geng Y, Zhu X, et al. The prevalence of spinal muscular atrophy carrier in China: evidences from epidemiological surveys. Medicine (Baltimore). 2020;99(5):e18975.", pmid: "32000428", doi: "10.1097/MD.0000000000018975", type: "meta-analysis", year: 2020 },
    { id: "r10", citation: "Mendell JR, Al-Zaidy S, Shell R, et al. Single-dose gene-replacement therapy for spinal muscular atrophy. N Engl J Med. 2017;377(18):1713-1722.", pmid: "29091557", doi: "10.1056/NEJMoa1706198", type: "cohort", year: 2017 },
    { id: "r11", citation: "Dansuk E, Van Den Berg ANT, Ata G, et al. The effect of thoracolumbosacral orthosis on scoliosis progression and chest deformity in children with type 1 spinal muscular atrophy: a randomized controlled trial. PLoS One. 2025;20(9):e0323341.", pmid: "40953000", doi: "10.1371/journal.pone.0323341", type: "rct", year: 2025 },
    { id: "r12", citation: "Osman A, Wasserman H, Horn PS, et al. Bone mineral density changes in patients on drug therapy for spinal muscular atrophy. Neuromuscul Disord. 2025;48:105300.", pmid: "39970839", doi: "10.1016/j.nmd.2025.105300", type: "cohort", year: 2025 },
    { id: "r13", citation: "Opsomer M, Iterbeke L, Borghs H, et al. Fractures in hereditary neuromuscular disorders: frequency, risk factors, and implications. Eur J Neurol. 2025;32(3):e70099.", pmid: "40040345", doi: "10.1111/ene.70099", type: "cohort", year: 2025 },
    { id: "r14", citation: "Mercuri E, Darras BT, Chiriboga CA, et al. Nusinersen versus sham control in later-onset spinal muscular atrophy. N Engl J Med. 2018;378(7):625-635.", pmid: "29443664", doi: "10.1056/NEJMoa1710504", type: "rct", year: 2018 },
    { id: "r15", citation: "Day JW, Finkel RS, Chiriboga CA, et al. Onasemnogene abeparvovec gene therapy for symptomatic infantile-onset spinal muscular atrophy in patients with two copies of SMN2 (STR1VE): an open-label, single-arm, multicentre, phase 3 trial. Lancet Neurol. 2021;20(4):284-293.", pmid: "33743238", doi: "10.1016/S1474-4422(21)00001-6", type: "cohort", year: 2021 },
    { id: "r16", citation: "Crawford TO, Servais L, Mercuri E, et al. Safety and efficacy of apitegromab in nonambulatory type 2 or type 3 spinal muscular atrophy (SAPPHIRE): a phase 3, double-blind, randomised, placebo-controlled trial. Lancet Neurol. 2025;24(9):727-739.", pmid: "40818473", doi: "10.1016/S1474-4422(25)00225-X", type: "rct", year: 2025 },
    { id: "r17", citation: "Kant-Smits K, Bartels B, van Eijk RPA, et al. The RESISTANT study (respiratory muscle training in patients with spinal muscular atrophy): results of a randomized controlled trial. Physiotherapy. 2025;129:101842.", pmid: "41075717", doi: "10.1016/j.physio.2025.101842", type: "rct", year: 2025 },
    { id: "r18", citation: "McMillan HJ, Baranello G, Farrar MA, et al. Safety and efficacy of IV onasemnogene abeparvovec for pediatric patients with spinal muscular atrophy: the phase 3b SMART study. Neurology. 2025;104(2):e210268.", pmid: "39804575", doi: "10.1212/WNL.0000000000210268", type: "cohort", year: 2025 },
    { id: "r19", citation: "Camelo CG, Mendonça RH, Moreno CAM, et al. Thrombotic microangiopathy following gene therapy for 5q-spinal muscular atrophy. Gene Ther. 2025;32(6):594-598.", pmid: "40533496", doi: "10.1038/s41434-025-00545-6", type: "cohort", year: 2025 },
    { id: "r20", citation: "Gaume M, Denamur S, Aubertin G, et al. Growth-friendly technique or posterior spinal fusion with T-construct pelvic fixation in nonambulatory spinal muscular atrophy with severe scoliosis. J Pediatr Orthop. 2025;45(9):525-530.", pmid: "40391594", doi: "10.1097/BPO.0000000000003008", type: "cohort", year: 2025 }
  ],

  animation: {
    title: "How spinal muscular atrophy weakens muscle",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "child", kit: "child" }],
        props: [{ id: "chair", type: "chair" }],
        keyframes: [
          { t: 0, actor: "child", pose: "sit", root: { x: -40 } },
          { t: 2.2, actor: "child", pose: "sit-to-stand", root: { x: -30 } },
          { t: 3.8, actor: "child", pose: "stand", root: { x: -20 } },
          { t: 6.0, actor: "child", pose: "waddling-gait", root: { x: 30 } }
        ],
        highlights: [{ t: [1.0, 7], at: "pelvis" }, { t: [1.0, 7], at: "thighR" }],
        captions: [
          { t: 0, text: "A child with a milder form finds it hard to get up from a chair." },
          { t: 2.2, text: "Hip and thigh muscles near the trunk are weakest." },
          { t: 4.0, text: "Walking tires quickly and looks waddling. Severe forms start in early infancy." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "lowBack", captions: [{ t: 0, text: "Zooming into the spinal cord." }] },
      {
        type: "closeup", label: "Spinal cord", duration: 9, scene: "spinal-cord",
        actions: [
          { t: 0, do: "highlight", target: "anteriorHorn" },
          { t: 0.2, do: "camera", at: "cordCentre", zoom: 1.3, dur: 1.2 },
          { t: 0.4, do: "label", target: "anteriorHorn", at: "anteriorHornRight", text: "Motor neurones" },
          { t: 2.2, do: "label", target: "ventralRoot", at: "rootExit", text: "Motor root to muscle" },
          { t: 2.2, do: "fire", target: "ventralRoot" },
          { t: 4.4, do: "atrophy", target: "anteriorHorn", amount: 0.7, dur: 1.4 },
          { t: 4.6, do: "label", target: "anteriorHorn", at: "anteriorHornRight", text: "Too little SMN protein: cells are lost" },
          { t: 6.4, do: "reset", target: "ventralRoot" },
          { t: 6.5, do: "degenerate", target: "ventralRoot" },
          { t: 6.6, do: "label", target: "ventralRoot", at: "rootExit", text: "Fewer signals reach muscle" }
        ],
        captions: [
          { t: 0, text: "Motor neurones sit in the front of the spinal cord." },
          { t: 2.2, text: "Their axons leave through the ventral root to drive muscle." },
          { t: 4.4, text: "Without enough SMN protein these neurones degenerate." },
          { t: 6.4, text: "Muscles lose their nerve supply. Sensation is not affected." }
        ]
      },
      {
        type: "micro", label: "Nerve to muscle", duration: 10, tissue: "neuromuscular-junction",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.2, stage: "denervation" }, { t: 4.4, stage: "fibre-atrophy" }, { t: 6.4, stage: "reinnervation" }
        ],
        captions: [
          { t: 0, text: "Each motor axon supplies a group of muscle fibres." },
          { t: 2.2, text: "When the neurone dies, its fibres lose their supply." },
          { t: 4.4, text: "Those fibres shrink." },
          { t: 6.4, text: "Surviving neurones sprout and adopt some fibres." },
          { t: 8.2, text: "SMN-raising treatment protects remaining neurones; starting early matters most." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N11" }
};
