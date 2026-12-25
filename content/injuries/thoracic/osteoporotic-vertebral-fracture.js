export default {
  id: "osteoporotic-vertebral-fracture",
  name: "Osteoporotic vertebral compression fracture",
  shortName: "Vertebral fragility fracture",
  aka: ["vertebral compression fracture", "wedge fracture", "spinal fragility fracture", "crush fracture", "OVF", "osteoporotic spine fracture"],
  region: "thoracic",
  tissues: ["bone", "disc"],
  onset: "acute-or-gradual",
  mechanismType: ["degenerative", "compression", "metabolic", "fall"],
  populations: ["older adults", "postmenopausal women", "people on long-term corticosteroids", "older men with osteoporosis"],
  sports: [],
  urgency: "urgent",
  summary: "Collapse of a weakened vertebral body, often after a minor strain or none. It causes back pain, height loss and kyphosis, and signals a high risk of further fracture.",
  keyFacts: [
    { label: "Common triggers", value: "Bending, lifting, coughing or a minor fall; sometimes no clear event" },
    { label: "Red flag check", value: "Exclude cancer (including myeloma), infection and cord compression first" },
    { label: "Imaging", value: "Lateral spine X-ray; MRI for age of fracture, neurology or suspected other cause" },
    { label: "Vertebroplasty", value: "No clinically important benefit over sham in Cochrane review" },
    { label: "Priority", value: "Osteoporosis treatment and falls prevention to stop the next fracture" }
  ],
  overview: "An osteoporotic vertebral compression fracture is a fragility fracture: the vertebral body collapses under loads a healthy bone would tolerate. Some cause severe acute pain; others are found by chance as height loss or increasing kyphosis. It is not a benign sign of ageing. A vertebral fracture in a person aged 65 or over should trigger secondary fracture prevention, including osteoporosis medicines and falls management, yet this treatment is often missed [r1].\n\nPhysiotherapy helps with pain, safe movement, balance, back extensor strength and confidence. Before treating, make sure the fracture is not caused by cancer, infection or another disease, and that there is no neurological compromise.",

  epidemiology: {
    text: "Vertebral fractures are among the most common osteoporotic fractures and are often missed because symptoms are mistaken for ordinary back pain (general clinical knowledge). Fracture likelihood among people with low back pain rises with older age, long-term corticosteroid use, significant trauma and contusion or abrasion [r2,r3]. Risk of a further fracture is highest in the early period after one [r1].",
    riskFactors: {
      intrinsic: ["Older age [r2,r3]", "Female sex [r4]", "Previous fragility fracture (modifiable risk through treatment)", "Chronic kidney disease, hyperparathyroidism and other secondary causes [r1]"],
      extrinsic: ["Long-term corticosteroid use [r2,r3] (modifiable where possible)", "Falls and poor balance (modifiable) [r1]", "Smoking and heavy alcohol use (modifiable) [r1]", "Low physical activity and low vitamin D or calcium intake (modifiable) [r1]"]
    }
  },

  mechanism: {
    summary: "Axial and flexion loading concentrates stress on the front of a weakened vertebral body. Bending forward, lifting, coughing or a small fall can be enough; the anterior column collapses into a wedge while the posterior wall usually stays intact.",
    sequence: [
      "Bone mass and microarchitecture decline over years.",
      "The person bends forward, lifts or lands on the buttocks.",
      "Load shifts to the front of the vertebral body.",
      "The trabeculae and front cortex buckle, giving a wedge-shaped collapse.",
      "Pain and muscle spasm follow, although some fractures cause little pain.",
      "A more kyphotic posture moves load forward and raises stress on neighbouring vertebrae."
    ],
    variants: [
      { name: "Wedge fracture", description: "Front height lost; the commonest pattern (general clinical knowledge)." },
      { name: "Biconcave or crush", description: "Central or whole-body collapse." },
      { name: "Posterior wall involvement (burst)", description: "Fragment may encroach on the canal; needs urgent spinal review." },
      { name: "Occult or silent fracture", description: "Found as height loss, kyphosis or incidentally on imaging." }
    ]
  },

  anatomy: {
    text: "Each vertebral body is mostly trabecular bone inside a thin cortex, which suits it to compression but makes it vulnerable when bone is lost. The discs share load, and the posterior elements and facet joints take more when the spine is extended. The thoracolumbar junction, where the stiffer thoracic spine meets the mobile lumbar spine, is a frequent site.",
    structures: [
      { name: "Vertebral body", role: "Carries most of the axial load" },
      { name: "Posterior vertebral wall", role: "Protects the canal; intact in typical wedge fractures" },
      { name: "Endplates and discs", role: "Transfer load between vertebrae" },
      { name: "Back extensors", role: "Resist forward bending and hold the trunk upright" },
      { name: "Spinal cord and cauda equina", role: "At risk if bone or tumour encroaches on the canal" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Osteoporosis thins and disconnects trabeculae, so the vertebra cannot absorb ordinary loads. The fracture compresses trabecular bone, usually more at the front, with bone marrow oedema visible on MRI. Healing is by bone repair in the compressed position, so lost height is not regained without a procedure.\n\nIncreasing kyphosis shifts the centre of mass forward, increases extensor demand and loads neighbouring vertebrae, which is one reason further fractures follow.",
    structures: [
      { name: "Vertebral body", effect: "Loss of height and wedging" },
      { name: "Endplate and disc", effect: "Disc change and altered load sharing" },
      { name: "Facet joints and ligaments", effect: "Pain from altered mechanics" },
      { name: "Canal and roots", effect: "Rarely compressed; if so, suspect burst fracture or another disease" },
      { name: "Ribs and abdomen", effect: "Marked kyphosis narrows space for breathing and digestion" }
    ],
    muscles: [
      { name: "Erector spinae and multifidus", effect: "Spasm early; fatigue and weakness later" },
      { name: "Abdominals", effect: "Altered length with kyphosis" },
      { name: "Hip and leg muscles", effect: "Wasting with reduced activity, raising falls risk" },
      { name: "Respiratory muscles", effect: "Reduced efficiency with a flexed thorax" }
    ],
    cellular: [
      { phase: "Fracture and haematoma", timing: "First days", description: "Trabeculae compress and bleed." },
      { phase: "Inflammatory", timing: "0–5 days", description: "Cells clear debris and signal repair; pain is highest." },
      { phase: "Repair", timing: "Weeks 1–12", description: "Woven bone forms; repair can be slow in poor bone." },
      { phase: "Remodelling", timing: "Months", description: "Bone consolidates in the deformed shape." }
    ],
    systems: [
      { system: "Endocrine and metabolic", effect: "Underlying bone loss needs assessment and treatment [r1]" },
      { system: "Musculoskeletal", effect: "Kyphosis, height loss, reduced extensor endurance" },
      { system: "Respiratory", effect: "Restricted chest expansion with severe deformity" },
      { system: "Nervous", effect: "Persistent pain and reduced balance" },
      { system: "Psychological", effect: "Fear of movement and falling, low mood, lost independence" }
    ]
  },

  grading: {
    system: "Genant semi-quantitative grading (radiographic height loss; conventional thresholds)",
    grades: [
      { grade: "Grade 1 (mild)", description: "About 20–25% loss of vertebral height (convention)" },
      { grade: "Grade 2 (moderate)", description: "About 25–40% loss (convention)" },
      { grade: "Grade 3 (severe)", description: "More than 40% loss (convention)" }
    ]
  },

  timeframes: {
    summary: "Acute pain usually settles over weeks, though some people have ongoing pain and disability. Bone healing is typically described over about 8–12 weeks (clinical convention).",
    healing: [
      { phase: "Acute pain and inflammation", startDay: 0, endDay: 14, description: "Pain, spasm and reduced mobility." },
      { phase: "Bone repair", startDay: 7, endDay: 90, description: "Fracture consolidates; loading is graded." },
      { phase: "Remodelling and reconditioning", startDay: 60, endDay: 365, description: "Strength, balance and posture training; secondary prevention." }
    ],
    milestones: [
      { label: "Sitting out and walking", day: 2, note: "As pain and medical clearance allow (clinical convention)" },
      { label: "Most daily tasks with spine-sparing technique", day: 42, note: "Variable (clinical convention)" },
      { label: "Progressive strength and balance programme", day: 84, note: "Then continued long term (clinical convention)" }
    ],
    returnToSport: "Return to usual activity and gentle sport over about 3–6 months, adapted for bone health and balance; avoid high-load flexion (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Sudden or gradual mid-back or low-back pain, worse standing, sitting or bending", "Pain easing on lying down", "Pain wrapping around the trunk at the fracture level", "Difficulty rolling and getting out of bed"],
    signs: ["Point tenderness or pain on gentle percussion over the spinous process", "Increased thoracic kyphosis and height loss", "Reduced distance between ribs and pelvis", "Guarded, limited movement, especially flexion"]
  },

  assessment: {
    subjective: [
      "Onset, trigger and pain behaviour, including night and rest pain",
      "History of cancer (including myeloma), weight loss, fever, infection, intravenous drug use or indwelling lines [r5]",
      "Previous fractures, corticosteroid use, bone density results and current osteoporosis treatment",
      "Falls in the past year, balance, vision and medicines",
      "Leg weakness, numbness, bladder or bowel change"
    ],
    observation: ["Posture, kyphosis, height loss", "Gait, walking aid and ability to move in bed", "Skin over prominent spine with brace use"],
    palpation: ["Gentle spinous process palpation to find the tender level", "Paraspinal spasm"],
    rangeOfMotion: ["Comfortable extension and rotation only; do not test loaded end-range flexion", "Hip and knee range for hip-hinge technique"],
    strength: ["Sit-to-stand (30 s or five-times)", "Back extensor endurance when pain allows"],
    neuro: ["Lower-limb dermatomes, myotomes and reflexes", "Plantar response; ask about saddle sensation"],
    functional: ["Bed mobility with log roll", "Timed Up and Go", "Walking speed and tandem stance", "Lifting and reaching technique"],
    specialTests: [
      { name: "Spinal percussion or palpation tenderness", purpose: "Localise a painful vertebra", procedure: "Gentle pressure or light percussion over spinous processes with the person side-lying or sitting supported; no thrust or forceful springing.", positive: "Sharp localised pain. A review reported that 'pain and tenderness' raised the likelihood of fracture in low back pain (LR+ 6.7); this was not a standardised percussion test [r4]. A negative test does not exclude fracture.", lrPositive: "6.7", refs: ["r4"] },
      { name: "Height and kyphosis check", purpose: "Track deformity and possible new fracture", procedure: "Measure standing height and occiput-to-wall distance.", positive: "New height loss or a gap from occiput to wall; refer for imaging (clinical convention).", refs: [] }
    ],
    clinicalRules: [
      { name: "Red flag combinations", description: "Older age, long-term corticosteroids, severe trauma and contusion or abrasion raise the chance of fracture; the chance is higher when several are present [r2]. Individual red flags are weak and many have false positives [r3]." }
    ],
    outcomeMeasures: [
      { name: "QUALEFFO-41", use: "Vertebral-fracture-specific quality of life" },
      { name: "Timed Up and Go", use: "Mobility and falls screen" },
      { name: "Numeric pain rating and Roland–Morris", use: "Pain and disability" }
    ],
    imaging: [
      { modality: "Standing lateral thoracic and lumbar X-ray", indication: "Suspected fracture", findings: "Vertebral height loss and wedging" },
      { modality: "MRI", indication: "Neurological signs, uncertain fracture age, or suspected tumour or infection", findings: "Marrow oedema in acute fracture; features of other disease; canal compromise" },
      { modality: "DXA", indication: "All people with a fragility fracture who are candidates for treatment", findings: "Bone density; guides treatment" },
      { modality: "Blood tests", indication: "To exclude secondary causes", findings: "Calcium, vitamin D, renal function, full blood count, serum protein electrophoresis for myeloma where indicated" }
    ]
  },

  differentials: [
    { name: "Spinal metastasis or myeloma", id: "metastatic-spinal-cord-compression", distinguishing: "Cancer history, night or unremitting pain, weight loss, anaemia or neurological change; history of cancer raises likelihood [r5]" },
    { name: "Vertebral osteomyelitis or discitis", distinguishing: "Fever, raised inflammatory markers or immunosuppression; injecting drug use, indwelling lines or infection elsewhere raise the likelihood of spinal epidural abscess [r5]" },
    { name: "Acute low back pain", id: "acute-low-back-pain", distinguishing: "No vertebral collapse on imaging; diagnosis only after excluding fracture in older people" },
    { name: "Aortic aneurysm or dissection", id: "aortic-aneurysm-dissection", distinguishing: "Tearing or pulsatile pain, haemodynamic change: an emergency" },
    { name: "Rib fracture", id: "rib-fracture", distinguishing: "Lateral or anterior chest wall point tenderness" },
    { name: "Lumbar spinal stenosis", id: "lumbar-spinal-stenosis", distinguishing: "Leg symptoms with walking, eased by sitting" }
  ],

  redFlags: [
    "New leg weakness, numbness, saddle anaesthesia or bladder or bowel change: emergency referral (possible cord or cauda equina compression)",
    "History of cancer, unexplained weight loss, unrelenting night pain: urgent medical review for metastasis or myeloma [r5]",
    "Fever or immunosuppression, or injecting drug use, an indwelling line or infection elsewhere [r5]: urgent review for spinal infection",
    "New severe pain or sudden height loss after the first fracture: possible further collapse; re-image",
    "Fracture from a significant fall or head strike: assess head and neck injury first"
  ],

  management: {
    principles: "Treat pain enough to keep moving, keep bed rest short, teach spine-sparing movement and progressively train strength and balance. Every fracture should start a secondary fracture prevention plan [r1]. A spine-sparing approach rather than blanket lifting limits is advised by expert consensus, with particular care after painful, multiple or kyphotic fractures [r6].",
    medical: [
      { name: "Analgesia", description: "Regular paracetamol, cautious short-term use of other analgesics; watch opioid sedation, constipation and falls risk in older people.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Osteoporosis pharmacotherapy", description: "Prescriber decision. A bisphosphonate (tablet or infusion) is the usual first choice [r1,r15]. A vertebral fracture within the last 2 years counts as very high risk in UK guidance: consider specialist referral, as some people, especially with several vertebral fractures, may need a bone-building (anabolic) medicine first [r15]. Adequate calcium and vitamin D.", evidence: "strong", recommendation: "recommended", refs: ["r1", "r15"] },
      { name: "Keeping denosumab on schedule", description: "Ask whether the person takes denosumab and when the last injection was. Stopping it causes rapid bone loss and, in some people, multiple vertebral fractures; a delayed or missed dose needs prompt prescriber review, and another antiresorptive is advised when it is stopped.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r7"] },
      { name: "Bracing", description: "Not needed routinely. A trial of 60 people with one-level fracture found no brace was not inferior to soft or rigid braces for disability.", evidence: "limited", recommendation: "consider", refs: ["r8"] },
      { name: "Vertebroplasty", description: "A Cochrane review of sham-controlled trials found no clinically important benefit for pain, disability or quality of life at one month. Serious adverse events (including cord compression and infection) have been reported, although whether the procedure raises their rate is uncertain. A later meta-analysis against non-surgical care (not sham) found more pain relief; unblinded comparisons tend to overstate benefit.", evidence: "strong", recommendation: "not-recommended", refs: ["r9", "r10"] },
      { name: "Kyphoplasty and surgery", description: "Kyphoplasty is considered for selected people with persisting severe pain. An open-label trial against non-surgical care (no sham) found better quality of life at one month, so placebo effects cannot be separated. Instability or neurological compromise needs urgent spinal surgical review.", evidence: "limited", recommendation: "consider", refs: ["r11"] }
    ],
    physio: [
      { name: "Multicomponent exercise (resistance, balance)", description: "Strong expert recommendation for older adults with vertebral fracture, although the recommendations are conditional and trial evidence is weak.", evidence: "limited", recommendation: "recommended", refs: ["r12", "r13"] },
      { name: "Back extensor endurance and posture training", description: "Daily extensor endurance and balance training is advised by consensus. A small non-randomised 1984 study reported fewer further wedge and compression fractures with extension than with flexion exercises.", evidence: "very-limited", recommendation: "recommended", refs: ["r6", "r14"] },
      { name: "Spine-sparing technique (hip hinge, log roll)", description: "Teach for bed, dressing, lifting and hobbies.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r6"] },
      { name: "Loaded, repeated or end-range spinal flexion (sit-ups, toe touches, heavy lifting with a rounded back)", description: "Avoid, especially after fracture; flexion exercise was linked with more further fractures in an early non-randomised study.", evidence: "very-limited", recommendation: "not-recommended", refs: ["r6", "r14"] },
      { name: "Spinal manipulation and high-velocity thrust", description: "Contraindicated with osteoporotic fracture (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Expecting exercise to prevent refracture or cure pain", description: "A Cochrane review found probably a small Timed Up and Go gain (not clinically important) and too little evidence on fractures, falls or harms.", evidence: "limited", recommendation: "consider", refs: ["r13"] }
    ],
    education: [
      "A fracture from a minor event usually means weak bone that can be treated: ask about bone medicine.",
      "Keep moving within comfort. Long bed rest weakens muscle and bone.",
      "Bend from the hips and knees and keep loads close; avoid rounding the back under load.",
      "Report new leg weakness, numbness, bladder or bowel changes or severe new pain straight away.",
      "If you have denosumab injections, do not stop or delay them without talking to your doctor [r7]."
    ]
  },

  rehab: {
    overview: "Start with pain control, safe transfers and walking, then add extensor endurance, strength and balance. Progress by pain and confidence. Never use loaded flexion. Programmes continue long term because the bone disease persists.",
    stages: [
      {
        name: "Settle pain and move safely",
        timeframe: "Weeks 0–2",
        goals: ["Independent log roll and sit-to-stand", "Walking with aid if needed", "Confirm medical work-up"],
        precautions: ["No spinal flexion under load, twisting with load or manipulation", "Stop for new neurological symptoms"],
        exercises: [
          { name: "Log roll and get up from bed", dosage: "Practise at every transfer", cues: "Roll shoulders and hips together", figure: { pose: "ex-bed-roll", view: "lateral" } },
          { name: "Diaphragmatic and lateral rib breathing", dosage: "5 slow breaths, 3–4 times a day", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Short walks", dosage: "Several 5–10 min bouts daily, progressing as tolerated (clinical convention)", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Seated scapular setting and chin tuck", dosage: "2 × 8, 5 s hold, daily", figure: { pose: "ex-chin-tuck", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Pain controlled for walking 10 minutes", "Safe transfers without flexion"]
      },
      {
        name: "Build extensors, legs and balance",
        timeframe: "Weeks 2–12",
        goals: ["Longer upright tolerance", "Better sit-to-stand and balance", "Confident spine-sparing daily tasks"],
        precautions: ["Keep extension in comfortable range", "Mild pain only, settling within 24 h"],
        exercises: [
          { name: "Wall slide with upright trunk", dosage: "2 × 8–10, daily", figure: { pose: "ex-wall-slide", view: "lateral", props: ["wall"] } },
          { name: "Band row", dosage: "2–3 × 8–12, 2–3 days a week", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Sit-to-stand with hip hinge", dosage: "2–3 × 8, 3 days a week", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Tandem and single-leg stance with support", dosage: "3–4 × 20–30 s each, daily", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Prone lying", dosage: "2–5 min daily if comfortable, pillow under abdomen", figure: { pose: "ex-prone-lie", view: "lateral", props: ["mat", "pillow"] } }
        ],
        progressionCriteria: ["Pain at rest low and stable", "Able to hold upright posture through daily tasks", "No new fracture symptoms"]
      },
      {
        name: "Progressive strength and power for bone and falls",
        timeframe: "3 months onwards",
        goals: ["Progressive resistance training", "Challenging balance", "Long-term habit"],
        precautions: ["After vertebral fracture, moderate intensity is preferred to vigorous; take particular care with pain, multiple fractures or marked kyphosis [r6]", "Supervise early loading (clinical convention)"],
        exercises: [
          { name: "Supported squat", dosage: "3 × 8–12, 2–3 days a week, moderate effort", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-up", dosage: "2–3 × 8 each side, 2–3 days a week", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Loaded carry, hips hinged to lift", dosage: "3–4 × 20 m, light to moderate", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } },
          { name: "Tandem walking", dosage: "3 × 10 steps, daily", figure: { pose: "ex-tandem-walk", view: "lateral" } }
        ],
        progressionCriteria: ["Independent programme with safe technique", "Timed Up and Go and sit-to-stand improved", "Bone and falls plan in place"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Pain manageable with daily and target activities", "Independent spine-sparing technique", "Balance adequate for the activity and environment", "Medical osteoporosis treatment addressed"],
    tests: ["Timed Up and Go", "Sit-to-stand", "Tandem stance"]
  },
  prognosis: "Pain often improves over weeks to months, but deformity persists and another fracture is a real risk, highest soon after the first [r1]. Prompt osteoporosis treatment and falls prevention matter more than any single exercise [r1].",
  prevention: ["Osteoporosis treatment after fragility fracture [r1]", "Falls risk assessment and balance and strength training [r1]", "Stop smoking and limit alcohol [r1]", "Review long-term corticosteroids and sedating medicines with the prescriber"],
  clinicalPearls: [
    "In an older person with new back pain after a small strain, think fracture before labelling it mechanical.",
    "A fracture found on a chest X-ray still needs a bone plan.",
    "Give a safe movement script rather than a list of bans.",
    "Persistent severe night pain is not typical: recheck for tumour or infection."
  ],
  related: ["rib-fracture", "frailty-falls", "acute-low-back-pain", "metastatic-spinal-cord-compression", "hip-fracture", "lumbar-spinal-stenosis"],

  safety: {
    beforeTreatment: [
      "Imaging report: fracture level, height loss, posterior wall involvement, any suspicion of tumour or infection",
      "Red flag screen and baseline lower-limb neurology",
      "Orders on activity, brace and precautions from the treating team",
      "Falls risk, blood pressure lying and standing if dizzy, sedating medicines",
      "Venous thromboembolism signs after reduced mobility"
    ],
    stopCriteria: [
      "New or worsening weakness, numbness, saddle anaesthesia or bladder or bowel change: stop, keep still and arrange emergency care (clinical convention; follow local policy)",
      "Sudden severe increase in back pain or a new snap during exercise: stop and refer for imaging (clinical convention)",
      "Chest pain, breathlessness, calf swelling or dizziness: stop and escalate (clinical convention; follow local policy)"
    ],
    precautions: [
      "No loaded or end-range spinal flexion, sit-ups or twisting with load [r6,r14]",
      "No spinal manipulation or forceful mobilisation at or near the fracture (clinical convention)",
      "Brace users: check skin and breathing; wean as pain allows (clinical convention)"
    ]
  },

  references: [
    { id: "r1", citation: "Conley RB, Adib G, Adler RA, et al. Secondary fracture prevention: consensus clinical recommendations from a multistakeholder coalition. J Bone Miner Res. 2020;35(1):36-52.", pmid: "31538675", doi: "10.1002/jbmr.3877", type: "consensus-statement", year: 2020 },
    { id: "r2", citation: "Downie A, Williams CM, Henschke N, et al. Red flags to screen for malignancy and fracture in patients with low back pain: systematic review. BMJ. 2013;347:f7095.", pmid: "24335669", doi: "10.1136/bmj.f7095", type: "systematic-review", year: 2013 },
    { id: "r3", citation: "Williams CM, Henschke N, Maher CG, et al. Red flags to screen for vertebral fracture in patients presenting with low-back pain. Cochrane Database Syst Rev. 2023;11(11):CD008643.", pmid: "38014846", doi: "10.1002/14651858.CD008643.pub3", type: "systematic-review", year: 2023 },
    { id: "r4", citation: "Henschke N, Maher CG, Refshauge KM. A systematic review identifies five \"red flags\" to screen for vertebral fracture in patients with low back pain. J Clin Epidemiol. 2008;61(2):110-118.", pmid: "18177783", doi: "10.1016/j.jclinepi.2007.04.013", type: "systematic-review", year: 2008 },
    { id: "r5", citation: "Galliker G, Scherer DE, Trippolini MA, et al. Low back pain in the emergency department: prevalence of serious spinal pathologies and diagnostic accuracy of red flags. Am J Med. 2020;133(1):60-72.e14.", pmid: "31278933", doi: "10.1016/j.amjmed.2019.06.005", type: "systematic-review", year: 2020 },
    { id: "r6", citation: "Giangregorio LM, McGill S, Wark JD, et al. Too Fit To Fracture: outcomes of a Delphi consensus process on physical activity and exercise recommendations for adults with osteoporosis with or without vertebral fractures. Osteoporos Int. 2015;26(3):891-910.", pmid: "25510579", doi: "10.1007/s00198-014-2881-4", type: "consensus-statement", year: 2015 },
    { id: "r7", citation: "Tsourdi E, Zillikens MC, Meier C, et al. Fracture risk and management of discontinuation of denosumab therapy: a systematic review and position statement by ECTS. J Clin Endocrinol Metab. 2020.", pmid: "33103722", doi: "10.1210/clinem/dgaa756", type: "consensus-statement", year: 2020 },
    { id: "r8", citation: "Kim HJ, Yi JM, Cho HG, et al. Comparative study of the treatment outcomes of osteoporotic compression fractures without neurologic injury using a rigid brace, a soft brace, and no brace: a prospective randomized controlled non-inferiority trial. J Bone Joint Surg Am. 2014;96(23):1959-66.", pmid: "25471910", doi: "10.2106/JBJS.N.00187", type: "rct", year: 2014 },
    { id: "r9", citation: "Buchbinder R, Johnston RV, Rischin KJ, et al. Percutaneous vertebroplasty for osteoporotic vertebral compression fracture. Cochrane Database Syst Rev. 2018;11(11):CD006349.", pmid: "30399208", doi: "10.1002/14651858.CD006349.pub4", type: "systematic-review", year: 2018 },
    { id: "r10", citation: "Wang T, Zhou J, Wang Y. Percutaneous vertebroplasty versus non-surgical controls for osteoporotic vertebral compression fractures: a systematic review and meta-analysis of pain, fracture, and safety outcomes. Ther Clin Risk Manag. 2026;22:646677.", pmid: "43034775", doi: "10.2147/TCRM.S646677", type: "meta-analysis", year: 2026 },
    { id: "r11", citation: "Wardlaw D, Cummings SR, Van Meirhaeghe J, et al. Efficacy and safety of balloon kyphoplasty compared with non-surgical care for vertebral compression fracture (FREE): a randomised controlled trial. Lancet. 2009;373(9668):1016-24.", pmid: "19246088", doi: "10.1016/S0140-6736(09)60010-6", type: "rct", year: 2009 },
    { id: "r12", citation: "Giangregorio LM, Papaioannou A, Macintyre NJ, et al. Too Fit To Fracture: exercise recommendations for individuals with osteoporosis or osteoporotic vertebral fracture. Osteoporos Int. 2014;25(3):821-35.", pmid: "24281053", doi: "10.1007/s00198-013-2523-2", type: "consensus-statement", year: 2014 },
    { id: "r13", citation: "Gibbs JC, MacIntyre NJ, Ponzano M, et al. Exercise for improving outcomes after osteoporotic vertebral fracture. Cochrane Database Syst Rev. 2019;7(7):CD008618.", pmid: "31273764", doi: "10.1002/14651858.CD008618.pub3", type: "systematic-review", year: 2019 },
    { id: "r14", citation: "Sinaki M, Mikkelsen BA. Postmenopausal spinal osteoporosis: flexion versus extension exercises. Arch Phys Med Rehabil. 1984;65(10):593-6.", pmid: "6487063", type: "cohort", year: 1984 },
    { id: "r15", citation: "Gregson CL, Armstrong DJ, Avgerinou C, et al. The 2024 UK clinical guideline for the prevention and treatment of osteoporosis. Arch Osteoporos. 2025;20(1):119.", pmid: "40921943", doi: "10.1007/s11657-025-01588-3", type: "clinical-practice-guideline", year: 2025 }
  ],

  animation: {
    title: "How a fragile vertebra collapses",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 1.8, pose: "lift-stoop" },
          { t: 3.2, pose: "lift-stoop", joints: { trunk: 75 } },
          { t: 4.6, pose: "stand", joints: { trunk: 25, neck: -10 } },
          { t: 6, pose: "stand", joints: { trunk: 25, neck: -10 } }
        ],
        impacts: [{ t: 3.2, at: "upperBack" }],
        highlights: [{ t: [3.2, 6], at: "upperBack" }],
        forces: [{ t: [2, 3.6], at: "upperBack", dir: "down", label: "Bending load" }],
        slowmo: [{ t: [2.6, 3.4], rate: 0.5 }],
        captions: [
          { t: 0, text: "An older person bends forward to lift something light." },
          { t: 2.6, text: "The front of a weakened vertebra takes the load and gives way." },
          { t: 4.6, text: "Pain follows, and the posture becomes more stooped." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.4, to: "upperBack", captions: [{ t: 0, text: "The middle of the back, cut down the midline and seen from the side. The front is on the right." }] },
      {
        type: "closeup", label: "Vertebra", duration: 12, scene: "thoracic-sagittal",
        actions: [
          { t: 0.3, do: "label", target: "vertebraT8", at: "t8Body", text: "T8: thin, weak spongy bone" },
          { t: 0.4, do: "camera", at: "t8Body", zoom: 1.2, dur: 1 },
          { t: 1.4, do: "arrow", at: "t8SuperiorEndplate", dir: "down", label: "Bending load", hold: 2.2 },
          { t: 2.8, do: "fracture", target: "vertebraT8", pattern: "vertebral-wedge", at: "t8Anterior", amount: 0.4, dur: 1.2 },
          { t: 2.8, do: "impact", at: "t8Anterior" },
          { t: 4, do: "label", target: "vertebraT8", at: "t8Anterior", text: "Front crushed: height lost" },
          { t: 5.6, do: "pain", at: "t8Anterior", hold: 1.6 },
          { t: 5.8, do: "label", target: "vertebraT8", at: "t8PosteriorWall", text: "Back wall keeps its height" },
          { t: 7.4, do: "pulse", target: "spinalCord" },
          { t: 7.5, do: "label", target: "spinalCord", at: "cordT8", text: "Spinal cord behind the body" },
          { t: 9.6, do: "reset", target: "vertebraT8", dur: 1.4 },
          { t: 9.8, do: "label", target: "vertebraT8", at: "t8Anterior", text: "Healed, still wedge-shaped" }
        ],
        captions: [
          { t: 0, text: "Osteoporosis leaves little spare strength inside the vertebra." },
          { t: 2.8, text: "The front collapses into a wedge and the spine above tilts forward." },
          { t: 5.5, text: "The area becomes very sore and the back muscles guard." },
          { t: 7.4, text: "New leg or bladder symptoms mean the canal may be involved: emergency." },
          { t: 9.6, text: "The bone heals over weeks, but the lost height does not come back." }
        ]
      },
      {
        type: "micro", label: "Bone repair", duration: 8, tissue: "bone-fracture",
        stages: [
          { t: 0, stage: "fracture" }, { t: 1.6, stage: "haematoma" }, { t: 3, stage: "inflammation" },
          { t: 4.4, stage: "soft-callus" }, { t: 6, stage: "hard-callus" }
        ],
        captions: [
          { t: 0, text: "Thin trabeculae are crushed together." },
          { t: 3, text: "Inflammation starts repair and pain is highest." },
          { t: 5.8, text: "Bone heals in its new shape: lost height stays." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C12" }
};
