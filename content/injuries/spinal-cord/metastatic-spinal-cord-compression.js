export default {
  id: "metastatic-spinal-cord-compression",
  name: "Metastatic spinal cord compression",
  shortName: "MSCC",
  aka: ["MSCC", "malignant spinal cord compression", "metastatic epidural spinal cord compression", "MESCC"],
  region: "spinal-cord",
  tissues: ["spinal-cord", "bone", "nerve"],
  onset: "acute-or-gradual",
  mechanismType: ["neoplastic"],
  populations: ["people with cancer", "older adults", "oncology and palliative care inpatients"],
  sports: [],
  urgency: "emergency",
  summary: "Cancer in or around the spine squeezes the spinal cord. New back pain in a person with cancer, with or without weakness, is an emergency: same-day oncology referral and urgent MRI.",
  keyFacts: [
    { label: "Incidence", value: "Almost 5% of people with cancer" },
    { label: "Key test", value: "Whole-spine MRI, within 24 hours at the latest if there is back pain with neurological signs" },
    { label: "Imaging", value: "MRI first; CT for bone stability and surgical planning" },
    { label: "Typical recovery", value: "Depends on walking ability at treatment, cancer type and survival" },
    { label: "Emergency", value: "New weakness, numbness or bladder change in cancer: lie flat, do not walk, get emergency help" }
  ],
  overview: "Metastatic spinal cord compression happens when a tumour in a vertebra or the epidural space presses on the cord or cauda equina. It affects almost 5% of people with cancer, back pain is the most common symptom, and it is a medical emergency because delay can cause permanent paralysis [r1].\n\nWalking ability at diagnosis matters: outcomes are better when treatment starts before weakness appears, yet about half of people have lost the ability to walk before diagnosis [r2]. Physiotherapists often see people first, so must recognise it, protect the spine and refer at once. When MSCC with possible instability is suspected, keep the person flat with the spine in neutral until the treating team has assessed stability (common pathway practice; follow local policy). After definitive treatment, rehabilitation is shaped by spinal stability, neurology, prognosis and what matters to the person.",
  epidemiology: {
    text: "Estimates vary: a review gives almost 5% of people with cancer [r1]; another source gives 2.5 to 10% of people with cancer [r2]. It may be the first sign of cancer (clinical convention).",
    riskFactors: {
      intrinsic: [
        "Known cancer, especially breast, prostate, lung, kidney, thyroid or myeloma (clinical convention)",
        "Known spinal or bone metastases",
        "Previous spinal radiotherapy or spinal surgery for cancer"
      ],
      extrinsic: [
        "Delayed recognition and referral (modifiable) [r2]",
        "Falls or loading that can collapse a weakened vertebra (modifiable; clinical convention)"
      ]
    }
  },
  mechanism: {
    summary: "Metastasis weakens a vertebra or grows into the epidural space. Tumour or collapsed bone presses on the cord and its veins, causing swelling, then ischaemia and permanent injury.",
    sequence: [
      "Cancer cells spread to a vertebra through the blood.",
      "The tumour grows and weakens the bone.",
      "Tumour or collapsing bone enters the epidural space.",
      "Cord and roots are compressed; venous congestion and oedema follow.",
      "Ischaemia injures the cord; weakness, numbness and sphincter change develop.",
      "Without rapid decompression or radiotherapy, loss can become permanent."
    ],
    variants: [
      { name: "Tumour compression", description: "Soft tissue mass grows into the canal." },
      { name: "Bone retropulsion and instability", description: "Vertebral collapse pushes bone into the canal and may make the spine unstable." },
      { name: "Cauda equina compression", description: "Below the cord end: saddle numbness, bladder or bowel change, leg weakness." }
    ]
  },
  anatomy: {
    text: "The vertebral body and pedicles sit beside the epidural space and the cord. The thoracic canal is relatively narrow, so thoracic lesions are a common site (clinical convention).",
    structures: [
      { name: "Vertebral body", role: "Bears load; usual site of metastasis" },
      { name: "Epidural space", role: "Route by which tumour or bone reaches the cord" },
      { name: "Spinal cord and cauda equina", role: "Carry motor, sensory and autonomic signals" },
      { name: "Nerve roots", role: "Cause band-like or limb pain when compressed" }
    ]
  },
  pathophysiology: {
    tissueDamage: "Bone destruction threatens stability, while the mass and vertebral collapse squeeze the cord. Venous obstruction and oedema are followed by arterial ischaemia and axon loss (accepted mechanism). The duration and severity of neurological loss strongly affect recovery.",
    structures: [
      { name: "Vertebra", effect: "Lytic or mixed destruction, collapse and pain" },
      { name: "Cord", effect: "Motor, sensory and autonomic loss below the level" },
      { name: "Roots", effect: "Radicular pain, numbness and weakness" }
    ],
    muscles: [
      { name: "Lower limb muscles", effect: "Weakness, often symmetrical, progressing to paralysis if untreated" },
      { name: "Trunk muscles", effect: "Loss of postural control in thoracic and cervical lesions" },
      { name: "Respiratory muscles", effect: "Weak cough and breathing with high lesions" }
    ],
    cellular: [
      { phase: "Seeding and growth", timing: "Weeks to months", description: "Tumour cells destroy bone and form a mass." },
      { phase: "Venous congestion and oedema", timing: "Hours to days", description: "Cord swells as veins are blocked." },
      { phase: "Ischaemia", timing: "Hours to days", description: "Axons and neurons are lost; deficits may become permanent." }
    ],
    systems: [
      { system: "Bone and metabolism", effect: "Pathological fracture and hypercalcaemia (confusion, thirst, constipation)" },
      { system: "Blood and clotting", effect: "Raised venous thromboembolism risk; treatment may lower platelets and neutrophils" },
      { system: "Autonomic", effect: "Lesions at or above T6 can cause autonomic dysreflexia after the acute phase [r3]" },
      { system: "Skin and lungs", effect: "Pressure injury and chest infection with immobility" },
      { system: "Psychosocial", effect: "Fear, loss of independence and palliative care needs" }
    ]
  },
  grading: {
    system: "Spinal Instability Neoplastic Score (SINS) [r4]",
    grades: [
      { grade: "Stable (commonly 0–6)", description: "Scored from location, pain, lesion type, alignment, collapse and posterolateral involvement [r4]", prognosis: "Cut-offs are convention: confirm against the published score" },
      { grade: "Potentially unstable (commonly 7–12)", description: "Surgical or spinal opinion before loading", prognosis: "Restrict until a clinician decides" },
      { grade: "Unstable (commonly 13–18)", description: "Surgical referral", prognosis: "Spinal precautions until stabilised or otherwise directed" }
    ]
  },
  timeframes: {
    summary: "Timing is set by neurology, treatment and survival, not tissue healing alone. The day ranges are a general guide (clinical convention).",
    healing: [
      { phase: "Emergency diagnosis and treatment", startDay: 0, endDay: 3, description: "Urgent MRI, steroids if indicated, definitive surgery or radiotherapy" },
      { phase: "Early mobilisation", startDay: 1, endDay: 14, description: "Graded upright activity once stability is confirmed or agreed" },
      { phase: "Recovery and function", startDay: 14, endDay: 90, description: "Rehabilitation, discharge and follow-up, allowing for wound and radiotherapy effects" },
      { phase: "Ongoing support", startDay: 90, endDay: 365, description: "Maintenance, review for recurrence, palliative care as needed" }
    ],
    milestones: [
      { label: "MRI and specialist decision", day: 0, note: "Within 24 hours at the latest when neurology is present [r5]" },
      { label: "Stability decision documented", day: 1, note: "Needed before mobilising" },
      { label: "Ambulation reassessed", day: 56, note: "The SCORAD primary outcome was at 8 weeks [r6]" }
    ],
    returnToSport: "The goal is meaningful activity: transfers, walking or wheeling, self-care and time at home. Any sport or gym activity needs oncology and spinal clearance."
  },
  clinicalPresentation: {
    symptoms: [
      "New or worsening back or neck pain, often the first symptom [r1]",
      "Pain worse lying down, at night, coughing, straining or moving (clinical convention)",
      "Band-like chest or abdominal pain, or pain into a limb",
      "Heaviness, unsteadiness or weak legs",
      "Numbness, saddle sensory change, bladder or bowel disturbance"
    ],
    signs: [
      "Motor weakness or a sensory level",
      "Brisk reflexes and Babinski sign, or reduced reflexes in cauda equina or early cord shock",
      "Spinal percussion tenderness (examine gently; absence does not exclude)",
      "Urinary retention or reduced anal tone (late signs)"
    ]
  },
  assessment: {
    subjective: [
      "Cancer history, current treatment, known metastases and prognosis discussion",
      "Pain onset, pattern, mechanical features and response to lying or loading",
      "Weakness, sensory change, falls, bladder and bowel change with time of onset",
      "Anticoagulants, steroids, recent blood counts and calcium",
      "Goals, home situation and what the person wishes to do"
    ],
    observation: [
      "Posture, how the person moves, and signs of distress",
      "Skin, radiotherapy marks, wounds, calf swelling and breathing"
    ],
    palpation: ["Gentle only: no spinal pressure testing or mobilisation when metastasis is suspected"],
    rangeOfMotion: ["Do not test spinal range until stability is cleared", "Gentle limb range in supine"],
    strength: ["Lower and upper limb myotomes as pain allows, recorded with time", "Cough strength for high lesions"],
    neuro: ["Sensory level with light touch and pinprick, including saddle area", "Reflexes, tone and plantar responses", "Bladder scan when retention is possible"],
    functional: ["Bed mobility with spinal alignment", "Transfers and walking only when cleared", "Pain during function"],
    specialTests: [
      { name: "Neurological level examination", purpose: "Detect cord or cauda equina involvement and monitor change", procedure: "Test sensation from feet upwards to the level of change, myotomes, reflexes and plantar responses, and record the time.", positive: "Any new sensory level, weakness or sphincter change: treat as an emergency.", refs: ["r1"] },
      { name: "Gentle gait observation", purpose: "Document ambulation status", procedure: "Only if no new neurology and stability is cleared; observe aids and assistance needed.", positive: "Ataxia or buckling: stop, lie the person down and refer.", refs: [] }
    ],
    clinicalRules: [
      { name: "SINS", description: "Six-item score of location, pain, lesion type, alignment, collapse and posterolateral involvement to guide referral for instability [r4]." },
      { name: "Revised Tokuhashi score", description: "Six parameters scored to 15: 0 to 8 predicted under 6 months, 9 to 11 at least 6 months, 12 to 15 at least 1 year. Informs surgery, not physiotherapy alone [r7]." }
    ],
    outcomeMeasures: [
      { name: "Ambulatory status (4-point scale)", use: "Walking with or without aids and power [r6]" },
      { name: "Numeric pain rating scale", use: "Pain at rest and movement" },
      { name: "Karnofsky or ECOG performance status", use: "Function and prognosis" },
      { name: "30-second chair stand", use: "Lower limb function when cleared [r8]" }
    ],
    imaging: [
      { modality: "Whole-spine MRI", indication: "Suspected MSCC: as an emergency, and no later than 24 hours for back pain with neurological signs or symptoms (NICE recommendation as reported [r5]); follow the local MSCC pathway", findings: "Cord compression, other levels" },
      { modality: "CT", indication: "Bone destruction, stability and planning", findings: "Lytic or sclerotic change, collapse" },
      { modality: "Blood tests", indication: "Calcium, counts, renal function", findings: "Hypercalcaemia, cytopenia" }
    ]
  },
  differentials: [
    { name: "Osteoporotic vertebral fracture", id: "osteoporotic-vertebral-fracture", distinguishing: "Older age and low-energy injury; imaging must exclude cancer." },
    { name: "Cauda equina syndrome from disc", id: "cauda-equina-syndrome", distinguishing: "Disc herniation on MRI without tumour." },
    { name: "Degenerative cervical myelopathy", id: "degenerative-cervical-myelopathy", distinguishing: "Slow progression with degenerative compression." },
    { name: "Spinal infection or epidural abscess", distinguishing: "Fever, raised inflammatory markers, infection risk." },
    { name: "Transverse myelitis", id: "transverse-myelitis", distinguishing: "Inflammatory cord lesion without compression on MRI." },
    { name: "Guillain-Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Ascending weakness with lost reflexes, no sensory level." }
  ],
  redFlags: [
    "Person with cancer (or past cancer) with new or changing spinal pain: same-day referral to the MSCC or oncology service",
    "Any new weakness, numbness, sensory level, unsteadiness or bladder or bowel change: emergency; keep flat, do not walk them, call an ambulance (clinical convention)",
    "Sudden severe pain with movement or a fall: suspect fracture or instability, immobilise flat or in the position of comfort and get urgent review (clinical convention)",
    "High lesion with breathlessness, weak cough, shallow or paradoxical breathing or new drowsiness: possible respiratory failure, call the emergency team (clinical convention)",
    "Confusion, severe thirst or vomiting: possible hypercalcaemia, urgent medical review",
    "Calf swelling, chest pain or breathlessness: possible thrombosis or embolus, call for emergency help",
    "Fever in a person on chemotherapy: possible neutropenic sepsis, emergency",
    "Autonomic dysreflexia (lesion at or above T6): sudden high blood pressure, headache, flushing above the level: sit up and lower legs (if the spine is not cleared, tilt the whole bed head-up only if the team allows), loosen tight items, check bladder then bowel then skin, recheck blood pressure every 2–5 minutes and get emergency help; nitrates are contraindicated after recent PDE5 inhibitors [r3]"
  ],
  management: {
    principles: "Treat as an emergency, protect the cord and spine, and agree treatment on neurology, stability, cancer type, fitness, prognosis and the person's wishes. Until stability is confirmed, use flat bed rest with neutral spinal alignment and log-rolling if instability is suspected; then mobilise in steps as soon as the team agrees, because long bed rest also harms (common pathway practice). Physiotherapy never delays imaging or definitive treatment.",
    medical: [
      { name: "Dexamethasone", description: "Used to reduce oedema in MSCC with neurology. Recent studies generally suggest 12 to 32 mg daily, but no consensus [r9]. High-dose steroids raised serious adverse effects without clear extra benefit [r10]. Many local pathways start 16 mg daily: check the current national guideline and local protocol. Watch for high blood glucose, infection (fever may be masked), stomach bleeding, poor sleep, agitation or low mood, and proximal muscle weakness that affects standing. The prescriber tapers or stops it; it should not be stopped suddenly (clinical convention).", evidence: "limited", recommendation: "consider", refs: ["r9", "r10"] },
      { name: "Decompressive surgery plus radiotherapy", description: "In selected patients (101 randomised) 84% walked after surgery plus radiotherapy versus 57% with radiotherapy alone [r11]. Benefit most likely under 65 years, with a single level of compression and longer survival; evidence is low quality [r10].", evidence: "limited", recommendation: "recommended", refs: ["r11", "r10"] },
      { name: "Radiotherapy", description: "Main treatment for many. SCORAD did not show a single 8 Gy fraction non-inferior to 20 Gy in 5 fractions for ambulation at 8 weeks, although results were close [r6]; a Cochrane review favoured a single dose for poor prognosis with stable spines [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r6", "r10"] },
      { name: "Analgesia, bone-modifying drugs and palliative care", description: "Multimodal pain relief, bisphosphonate or denosumab where indicated, and early palliative care (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Screening and urgent referral", description: "Ask about cancer history and red flags; same-day escalation [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Graded mobilisation after stability decision", description: "Only after a documented decision that the spine is stable, or an agreed plan and accepted risk. Raise the head of the bed, then sit, then take weight, checking pain, strength, sensation and blood pressure at each step. If pain or neurology worsens, return to the last comfortable stable position and call the team. People not having surgery or radiotherapy can still be helped to move in line with their goals (common pathway practice).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Low-load spinal stabilisation exercise during radiotherapy", description: "In selected people with stable thoracic or lumbar metastases, supervised isometric exercise reduced pain and improved chair stands; only two small trials from one group, none cervical [r8].", evidence: "limited", recommendation: "consider", refs: ["r8"] },
      { name: "Respiratory, transfer, equipment and discharge planning", description: "Cough and breathing support, pressure care, hoist and wheelchair prescription, home adaptations.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Spinal manipulation, mobilisation or traction", description: "Contraindicated with spinal metastasis (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Know the emergency symptoms and the direct phone route for help",
      "If on dexamethasone, do not stop it yourself, and report thirst, fever or new weakness",
      "New or worse pain, weakness, numbness or bladder change means stop and call",
      "Move within agreed limits; log-roll if advised",
      "Plan goals together and include family"
    ]
  },
  safety: {
    beforeTreatment: [
      "Written spinal stability decision and movement or brace orders from the treating team; if none yet, treat as unstable and keep flat for assessment",
      "Steroid dose and glucose; fever may be masked",
      "Today's neurological baseline: sensation level, strength, bladder and bowel",
      "Pain at rest and with movement, and analgesia timing",
      "Blood counts, calcium and anticoagulation; signs of thrombosis",
      "Surgical wound, radiotherapy skin, other bone metastases (hips, femur, ribs, arms) and weight-bearing limits",
      "Goals of care, resuscitation status and, for high lesions, baseline blood pressure"
    ],
    stopCriteria: [
      "New or worse weakness, numbness, sensory level or bladder or bowel change: lie flat, stop and call the team urgently (clinical convention)",
      "New severe or mechanical spinal pain, or pain rising with sitting or standing: return to lying and escalate (clinical convention)",
      "Chest pain, breathlessness, calf swelling or oxygen saturation fall: call for emergency help (clinical convention)",
      "Dizziness, fainting or symptomatic blood pressure change: lie down (clinical convention)",
      "New limb pain on loading (possible impending fracture): stop weight bearing and arrange imaging (clinical convention)",
      "Sudden blood pressure rise with headache in a lesion at or above T6: follow autonomic dysreflexia emergency steps [r3]"
    ],
    precautions: [
      "No spinal manipulation, joint mobilisation, traction, high-velocity movement or manual pressure over involved levels (clinical convention)",
      "No mobilisation beyond the documented stability orders; log-roll and keep spinal alignment while unstable (clinical convention)",
      "Avoid heavy lifting, loaded spinal flexion or rotation, and maximal resistance (clinical convention)",
      "No heat, ultrasound or electrical stimulation over tumour or irradiated skin (clinical convention)",
      "No percussion or vibration over spine or ribs with metastases; adapt chest physiotherapy, and no abdominal thrust for assisted cough without medical clearance (clinical convention)",
      "Suspected thrombosis: no exercise, massage or compression devices on the limb until cleared (clinical convention)",
      "Keep weight off red or broken skin, use a pressure-relieving surface and reposition on schedule; support weak shoulders and do not pull on the arms (clinical convention)",
      "Modify or defer exercise with very low platelets, neutropenia, fever or hypercalcaemia, following local thresholds",
      "Protect other metastatic sites before transfers or resisted work"
    ]
  },
  rehab: {
    overview: "Rehabilitation is goal-led and proportionate to prognosis. Every step depends on stability clearance and unchanged neurology. Doses are conservative starting points, adjusted to fatigue and pain.",
    stages: [
      {
        name: "Protect and prepare",
        timeframe: "Diagnosis until stability decision",
        goals: ["No neurological deterioration", "Comfort, breathing, skin and circulation"],
        precautions: ["Flat or as ordered; log-roll", "No loading of spine"],
        exercises: [
          { name: "Ankle pumps", dosage: "10 every waking hour", figure: { pose: "ex-bed-ankle-pump", props: ["hospital-bed"] } },
          { name: "Breathing exercises", dosage: "5 slow deep breaths, hourly", figure: { pose: "ex-deep-breathing", props: ["hospital-bed"] } },
          { name: "Supported log-roll", dosage: "Every 2–4 hours with trained help", figure: { pose: "ex-bed-roll", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Stability and movement orders documented", "Neurology stable or improving"]
      },
      {
        name: "Upright and transfers",
        timeframe: "Once cleared",
        goals: ["Tolerate sitting", "Safe transfers"],
        precautions: ["Check neurology and blood pressure before and after", "Use brace if prescribed"],
        exercises: [
          { name: "Graded sitting on bed edge", dosage: "5 minutes, build as tolerated, 2–3 times daily", figure: { pose: "bed-edge", props: ["hospital-bed"] } },
          { name: "Seated balance and reach within spinal limits", dosage: "3 × 5 gentle reaches", figure: { pose: "ex-edge-sit-balance", props: ["hospital-bed"] } },
          { name: "Sit-to-stand with raised seat", dosage: "2 × 3–5 with assistance", figure: { pose: "ex-sit-to-stand", props: ["chair"] } }
        ],
        progressionCriteria: ["Sits 30 minutes without new symptoms", "Transfers safely with agreed help"]
      },
      {
        name: "Walking or wheeling",
        timeframe: "After transfers are safe",
        goals: ["Functional walking or wheelchair independence", "Manage fatigue"],
        precautions: ["Stop for new pain or weakness", "Falls plan"],
        exercises: [
          { name: "Walking with frame", dosage: "Short bouts to RPE 11–12, 2 times daily", figure: { pose: "frame-walk-r", props: ["walking-frame"] } },
          { name: "Wheelchair skills", dosage: "10–15 minutes daily", figure: { pose: "wheelchair-sit", props: ["wheelchair"] } },
          { name: "Gentle seated or standing march", dosage: "2 × 10 each leg", figure: { pose: "ex-march", props: ["chair"] } }
        ],
        progressionCriteria: ["Agreed mobility goal met", "Carer trained and equipment in place"]
      },
      {
        name: "Home and maintenance",
        timeframe: "Discharge onwards",
        goals: ["Participation at home", "Early recognition of recurrence"],
        precautions: ["Keep spinal limits", "Re-refer promptly for change"],
        exercises: [
          { name: "Home walk or wheel", dosage: "10–20 minutes most days as energy allows", figure: { pose: "walk-heel-strike" } },
          { name: "Supported sit-to-stand", dosage: "2 × 5, 2–3 days a week", figure: { pose: "ex-sit-to-stand", props: ["chair"] } },
          { name: "Gentle trunk bracing in lying", dosage: "5 × 5-second holds without pain, if cleared [r8]", figure: { pose: "bed-supine", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Stable symptoms on review", "Goals revisited with the person and team"]
      }
    ]
  },
  returnToSport: {
    criteria: [
      "Oncology and spinal team clearance",
      "Stable spine and neurology, with pain controlled",
      "Bone metastases elsewhere assessed for the planned loads"
    ],
    tests: ["Ambulatory status", "Pain with function", "30-second chair stand"]
  },
  prognosis: "Walking before treatment and fast treatment are linked to keeping it [r2,r10]. In the surgery trial, people walked for a median 122 days after surgery plus radiotherapy versus 13 days with radiotherapy alone [r11]. Survival is often limited: in SCORAD about half were alive at 12 weeks [r6]. Discuss goals honestly and involve palliative care.",
  prevention: [
    "Educate people with spinal metastases about warning symptoms and how to get urgent help",
    "Falls prevention and safe loading advice",
    "Secondary prevention of pressure injury, thrombosis and chest infection"
  ],
  clinicalPearls: [
    "Back pain in a person with cancer is MSCC until proven otherwise.",
    "Do not wait for weakness: once lost, walking may not return.",
    "Document a timed neurological baseline; change is the signal.",
    "Ask about the whole skeleton before loading a limb.",
    "Rehabilitation goals can be small and still matter a great deal."
  ],
  related: ["spinal-cord-injury", "cauda-equina-syndrome", "osteoporotic-vertebral-fracture", "cancer-related-fatigue"],
  references: [
    { id: "r1", citation: "Cole JS, Patchell RA. Metastatic epidural spinal cord compression. Lancet Neurol. 2008;7(5):459-66.", pmid: "18420159", doi: "10.1016/S1474-4422(08)70089-9", type: "narrative-review", year: 2008 },
    { id: "r2", citation: "Pérez-Romasanta LA, Arana E, Kovacs FM, et al. The management of metastatic spinal cord compression in routine clinical practice. Cancers (Basel). 2023;15(10):2821.", pmid: "37345158", doi: "10.3390/cancers15102821", type: "cross-sectional", year: 2023 },
    { id: "r3", citation: "Balik V, Šulla I. Autonomic dysreflexia following spinal cord injury. Asian J Neurosurg. 2022;17(2):165-172.", pmid: "36120615", doi: "10.1055/s-0042-1751080", type: "systematic-review", year: 2022 },
    { id: "r4", citation: "Fisher CG, DiPaola CP, Ryken TC, et al. A novel classification system for spinal instability in neoplastic disease: an evidence-based approach and expert consensus from the Spine Oncology Study Group. Spine (Phila Pa 1976). 2010;35(22):E1221-9.", pmid: "20562730", doi: "10.1097/BRS.0b013e3181e16ae2", type: "consensus-statement", year: 2010 },
    { id: "r5", citation: "Bachour ME, Rabbani RD, Hasan MR, et al. Spinal MRI in patients with suspected metastatic spinal cord compression: a quality improvement audit in a district general hospital in Kent, UK. Int J Environ Res Public Health. 2025;22(3):401.", pmid: "40238444", doi: "10.3390/ijerph22030401", type: "other", year: 2025 },
    { id: "r6", citation: "Hoskin PJ, Hopkins K, Misra V, et al. Effect of single-fraction vs multifraction radiotherapy on ambulatory status among patients with spinal canal compression from metastatic cancer: the SCORAD randomized clinical trial. JAMA. 2019;322(21):2084-2094.", pmid: "31794625", doi: "10.1001/jama.2019.17913", type: "rct", year: 2019 },
    { id: "r7", citation: "Tokuhashi Y, Matsuzaki H, Oda H, et al. A revised scoring system for preoperative evaluation of metastatic spine tumor prognosis. Spine (Phila Pa 1976). 2005;30(19):2186-91.", pmid: "16205345", doi: "10.1097/01.brs.0000180401.06919.a5", type: "cohort", year: 2005 },
    { id: "r8", citation: "Seo YG, Ha CM, Lee S, et al. Exercise-based rehabilitation during radiotherapy for spinal metastases: a systematic review focusing on spinal stability, anatomical location, safety, and clinical outcomes. J Clin Med. 2026;15(23):9372.", pmid: "43175323", doi: "10.3390/jcm15239372", type: "systematic-review", year: 2026 },
    { id: "r9", citation: "Botterbush KS, Patel MS, Srinivas AN, et al. The use of corticosteroid treatment protocols in compressive epidural spinal metastases: current practice and the need for consensus. Spine (Phila Pa 1976). 2026;51(17):E439-E452.", pmid: "42206376", doi: "10.1097/BRS.0000000000005755", type: "systematic-review", year: 2026 },
    { id: "r10", citation: "George R, Jeba J, Ramkumar G, et al. Interventions for the treatment of metastatic extradural spinal cord compression in adults. Cochrane Database Syst Rev. 2015;2015(9):CD006716.", pmid: "26337716", doi: "10.1002/14651858.CD006716.pub3", type: "systematic-review", year: 2015 },
    { id: "r11", citation: "Patchell RA, Tibbs PA, Regine WF, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet. 2005;366(9486):643-8.", pmid: "16112300", doi: "10.1016/S0140-6736(05)66954-1", type: "rct", year: 2005 }
  ],
  animation: {
    title: "How a spinal metastasis compresses the cord",
    phases: [
      {
        type: "moi", label: "Standing up hurts", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "sit" },
          { t: 2, pose: "sit-to-stand" },
          { t: 4, pose: "stand" },
          { t: 6, pose: "sit" }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.5, 6], at: "upperBack" }],
        captions: [
          { t: 0, text: "A person with a history of cancer notices new back pain." },
          { t: 2.5, text: "Pain that builds with movement needs same-day assessment." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "upperBack", captions: [{ t: 0, text: "Into the thoracic spine." }] },
      {
        type: "closeup", label: "Cord compression", duration: 9, scene: "spinal-cord",
        actions: [
          { t: 0, do: "highlight", target: "vertebra" },
          { t: 0.3, do: "camera", at: "epiduralAnterior", zoom: 1.4, dur: 1.2 },
          { t: 1.5, do: "fracture", target: "vertebra", at: "vertebralBody", pattern: "compression" },
          { t: 1.5, do: "label", target: "vertebra", at: "vertebralBody", text: "Weakened by tumour" },
          { t: 3.2, do: "lesion", target: "whiteMatter", at: "epiduralAnterior", type: "tumour", amount: 0.5 },
          { t: 3.2, do: "label", target: "epiduralSpace", at: "epiduralAnterior", text: "Mass in epidural space" },
          { t: 4.6, do: "compress", target: "corticospinalTract" },
          { t: 4.6, do: "label", target: "corticospinalTract", at: "corticospinalLeft", text: "Movement signals blocked" },
          { t: 6.2, do: "oedema", target: "whiteMatter" },
          { t: 7.4, do: "infarct", target: "greyMatter" }
        ],
        captions: [
          { t: 0, text: "Cancer spreads to a vertebra next to the spinal cord." },
          { t: 1.5, text: "The bone weakens and may collapse." },
          { t: 3.2, text: "Tumour and bone press into the epidural space." },
          { t: 4.6, text: "The cord is squeezed, causing weakness and numbness." },
          { t: 6.4, text: "Swelling and poor blood flow can cause permanent loss: this is an emergency." }
        ]
      },
      {
        type: "micro", label: "Tumour growth", duration: 9, tissue: "tumour",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "proliferation" }, { t: 3.6, stage: "angiogenesis" },
          { t: 5.4, stage: "invasion" }, { t: 7.2, stage: "treatment" }
        ],
        captions: [
          { t: 0, text: "Healthy cells divide in an orderly way." },
          { t: 1.8, text: "Metastatic cells multiply within the vertebra." },
          { t: 3.6, text: "New blood vessels feed the growing tumour." },
          { t: 5.4, text: "Tumour invades bone and the space around the cord." },
          { t: 7.2, text: "Steroids, surgery and radiotherapy aim to relieve pressure and control growth." }
        ]
      }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N9" }
};
