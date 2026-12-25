export default {
  id: "total-hip-replacement",
  name: "Total hip replacement",
  shortName: "Hip replacement",
  aka: ["THR", "total hip arthroplasty", "THA", "hip arthroplasty", "new hip", "hip prosthesis"],
  region: "surgery",
  tissues: ["bone", "cartilage", "joint-capsule", "muscle"],
  onset: "acute",
  mechanismType: ["surgical", "degenerative"],
  populations: ["older adults with hip osteoarthritis", "younger people with hip dysplasia, avascular necrosis or inflammatory arthritis", "some people with hip fracture"],
  sports: [],
  urgency: "routine",
  summary: "The worn hip joint is replaced with a cup, liner, head and stem. Physiotherapy gets the person walking early and safely, manages surgical precautions and rebuilds strength.",
  keyFacts: [
    { label: "Longevity", value: "Registry data: about 58% of hip replacements still in place at 25 years" },
    { label: "Posterior approach", value: "Trials in mainly first-time replacements do not support routine precautions; surgeon’s orders still govern" },
    { label: "First stand", value: "About 30% had orthostatic intolerance 4 hours after surgery in one study" },
    { label: "Return to sport", value: "Low and moderate impact sport often resumes by 7–12 months" },
    { label: "Red flags", value: "Calf swelling, breathlessness, fever or wound discharge, sudden pain with a shortened leg" }
  ],
  overview: "A total hip replacement swaps the arthritic femoral head and socket for a prosthesis. It is a highly successful operation for pain and function, with very good long-term results [r1].\n\nPhysiotherapists prepare people before surgery, mobilise them on the day of surgery or the next, follow the surgeon’s orders on movement limits, and progress strength and walking at home. Always follow the operation note: the surgical approach, fixation and any problems during surgery change the plan.",

  epidemiology: {
    text: "Hip replacement is common and mostly done for osteoarthritis in older adults. A review of national registry data found that 57.9% of hip replacements were still in place at 25 years, compared with 77.6% in case series, which are more likely to be biased [r2]. Infection affects a small minority of joint replacements but matters greatly [r3].",
    riskFactors: {
      intrinsic: [
        "Obesity, diabetes, smoking and immunosuppression raise infection and wound risk (commonly reported; clinical convention)",
        "Previous lumbar spinal fusion raises dislocation risk (relative risk about 2) [r15]",
        "Cognitive impairment, neuromuscular disease or a previous dislocation raise dislocation risk (clinical convention)",
        "Frailty and low strength before surgery slow recovery (modifiable)"
      ],
      extrinsic: [
        "Revision surgery, or surgery for fracture",
        "Surgical approach, implant position and component size (surgical factors)",
        "Falls, the commonest recorded cause of dislocation in one review [r4]"
      ]
    }
  },

  mechanism: {
    summary: "Osteoarthritis or other joint damage causes pain, stiffness and limp. Surgery removes the damaged head and socket surfaces and fixes a cup in the pelvis and a stem in the femur, through one of several approaches.",
    sequence: [
      "Cartilage wears away and pain, stiffness and limp increase despite non-surgical care.",
      "The person and surgeon agree on surgery.",
      "The joint is opened by a posterior, lateral or anterior approach.",
      "The femoral head is cut off and the socket is shaped.",
      "A cup and liner go into the pelvis and a stem and head into the femur, cemented or uncemented.",
      "The capsule and muscles are repaired, and walking starts soon after."
    ],
    variants: [
      { name: "Posterior approach", description: "Short external rotators and posterior capsule are divided and usually repaired." },
      { name: "Lateral or anterolateral approach", description: "Part of the abductor tendon is detached; protect abductor repair (clinical convention)." },
      { name: "Direct anterior approach", description: "Between muscles at the front; some surgeons limit combined extension and external rotation (clinical convention)." },
      { name: "Revision or fracture surgery", description: "May carry weight-bearing limits and higher dislocation risk." }
    ]
  },

  anatomy: {
    text: "The hip is a deep ball-and-socket joint. The abductors (gluteus medius and minimus) hold the pelvis level in single-leg stance, the short external rotators and posterior capsule resist posterior dislocation, and the sciatic nerve runs close behind.",
    structures: [
      { name: "Acetabulum", role: "Socket that receives the cup" },
      { name: "Femur", role: "Receives the stem; the neck is cut to remove the head" },
      { name: "Gluteus medius and minimus", role: "Keep the pelvis level when walking" },
      { name: "Posterior capsule and short external rotators", role: "Resist the head slipping backwards" },
      { name: "Sciatic and femoral nerves", role: "Supply the leg; both are at risk around the joint" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The operation causes a controlled wound through skin, fascia, muscle and capsule and cuts bone. Uncemented implants rely on bone growing onto the surface (osseointegration) over weeks to months; cemented implants are fixed immediately (general orthopaedic principles).\n\nProsthetic joint infection is caused by organisms that form biofilm on the implant; it may present early with wound signs or later with persistent pain [r3].",
    structures: [
      { name: "Joint capsule and muscles", effect: "Divided and repaired; heal over weeks" },
      { name: "Bone", effect: "Remodels around the implant; risk of fracture around the stem after a fall" },
      { name: "Nerves", effect: "Occasional sciatic or femoral nerve injury causing weakness or numbness" },
      { name: "Leg veins", effect: "Clot risk during and after admission [r9]" }
    ],
    muscles: [
      { name: "Hip abductors", effect: "Weak after surgery and often before it; lead to a Trendelenburg limp" },
      { name: "Quadriceps and hip extensors", effect: "Inhibition and loss of strength from pain and disuse" },
      { name: "Hip flexors", effect: "Stiffness and pain with active lifting early on" }
    ],
    cellular: [
      { phase: "Inflammation", timing: "Days 0–7", description: "Clot and inflammatory cells at the wound and bone surface." },
      { phase: "Woven bone and soft tissue repair", timing: "Weeks 1–6", description: "New bone forms on the implant surface; capsule and muscle heal." },
      { phase: "Remodelling and osseointegration", timing: "Weeks 6 to 12 months", description: "Bone and soft tissue gain strength." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Blood loss and orthostatic intolerance can limit the first stand [r10]." },
      { system: "Nervous", effect: "Spinal or regional anaesthesia may leave numbness or weakness for hours." },
      { system: "Psychological", effect: "Fear of dislocating the hip can limit movement, especially after restrictive advice." },
      { system: "Musculoskeletal chain", effect: "Leg length or offset changes can affect gait and back." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Many people walk with an aid the same or next day and manage daily life within weeks, with strength improving for months. Days are typical ranges that vary with age and health.",
    healing: [
      { phase: "Acute recovery", startDay: 0, endDay: 14, description: "Pain, swelling, wound healing, early walking" },
      { phase: "Soft tissue and early bone healing", startDay: 14, endDay: 90, description: "Strength, gait and daily tasks" },
      { phase: "Late remodelling", startDay: 90, endDay: 365, description: "Bone-implant bond and fitness improve" }
    ],
    milestones: [
      { label: "First walk with an aid", day: 0, note: "Same or next day when safe (clinical convention)" },
      { label: "Walking without aids", day: 42, note: "Often about 4–6 weeks; varies (clinical convention)" },
      { label: "Return to low-impact sport", day: 180, note: "Mean about 6 months in one review [r12]" }
    ],
    returnToSport: "Most people can return to preoperative low and moderate impact sports between 7 and 12 months, with 82% of those who played resuming sport at a mean of 6 months; discuss risks of high-impact sport [r12]. Driving is often allowed after several weeks (clinical convention): follow surgeon and local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Wound and thigh pain, stiffness", "Fatigue and poor sleep", "Dizziness on first standing", "Feeling that the leg is longer or weak"],
    signs: ["Antalgic or Trendelenburg gait", "Swelling and bruising of the thigh", "Reduced hip range and abductor strength", "Use of a frame or crutches"]
  },

  assessment: {
    subjective: [
      "Approach, fixation, weight-bearing order, precautions and any intraoperative problem",
      "Pre-operative mobility, falls, home setup, stairs and help",
      "Pain, nausea, dizziness, chest or calf symptoms",
      "Goals: walking, work, sport, care of others"
    ],
    observation: ["Dressing, drain and swelling", "Alertness and delirium", "Posture, leg length appearance and foot position", "Gait aid and pattern"],
    palpation: ["Calf warmth and tenderness", "Wound area warmth or tense swelling (avoid the wound itself)", "Distal pulses and foot temperature"],
    rangeOfMotion: ["Active hip flexion and abduction within comfort and any surgeon limits", "Knee and ankle range"],
    strength: ["Quadriceps set and active knee extension", "Ankle dorsiflexion and plantarflexion (sciatic nerve check)", "Hip abduction strength later in rehabilitation"],
    neuro: ["Sensation and power in both legs before first stand, especially after spinal anaesthetic or nerve block"],
    functional: ["Bed and chair transfers", "Walking distance with aid", "Stairs", "Timed up and go or 30-second sit-to-stand at follow-up"],
    specialTests: [
      {
        name: "Lying-to-standing observations",
        purpose: "Check readiness for the first stand",
        procedure: "Measure blood pressure and heart rate and ask about symptoms lying, sitting and standing.",
        positive: "A fall in pressure or dizziness, nausea or blurred vision; follow local thresholds.",
        refs: []
      },
      {
        name: "Trendelenburg observation",
        purpose: "Judge abductor control as walking recovers",
        procedure: "Observe the pelvis in single-leg stance with light support.",
        positive: "Pelvis drops on the unsupported side or the trunk leans over the operated hip.",
        refs: []
      }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "HOOS Joint Replacement or Oxford Hip Score", use: "Patient-reported pain and function" },
      { name: "Timed up and go", use: "Mobility and fall risk" },
      { name: "30-second sit-to-stand", use: "Lower limb strength" }
    ],
    imaging: [
      { modality: "Pelvis and hip X-ray", indication: "Routine check; sudden pain, leg deformity or a fall", findings: "Component position, dislocation, periprosthetic fracture" },
      { modality: "Blood tests and aspiration", indication: "Suspected infection (surgeon-led)", findings: "Raised inflammatory markers and organisms" },
      { modality: "Duplex ultrasound or CT pulmonary angiogram", indication: "Suspected VTE", findings: "Thrombus" }
    ]
  },

  differentials: [
    { name: "Deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "Calf or thigh swelling, warmth, tenderness." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, chest pain, collapse." },
    { name: "Prosthetic joint infection", distinguishing: "Wound discharge, fever, warmth, or persistent night and rest pain [r3]." },
    { name: "Dislocation", id: "traumatic-hip-dislocation", distinguishing: "Sudden severe pain, unable to weight bear, leg shortened and rotated." },
    { name: "Periprosthetic fracture", id: "hip-fracture", distinguishing: "Pain and inability to bear weight after a fall or twist." },
    { name: "Lumbar radicular pain", id: "lumbar-disc-herniation", distinguishing: "Pain below the knee with back symptoms." }
  ],

  redFlags: [
    "Sudden severe groin or hip pain, clunk, leg shortened or rotated, or cannot bear weight: do not move the person; call an ambulance or the medical team.",
    "Fever, spreading redness, wound discharge, wound edges opening or rising pain: contact the surgical team the same day; do not start new antibiotics first without advice.",
    "Swollen painful calf, sudden breathlessness, chest pain or haemoptysis: emergency assessment for VTE.",
    "New foot drop, numbness or a cold pale foot: tell the surgical team immediately, not at the next round; do not mobilise until reviewed. A nerve or vessel may be compressed.",
    "New thigh or groin pain on weight bearing, or sudden loss of the ability to weight bear, even without a fall: stop weight bearing and arrange same-day surgical review and X-ray for periprosthetic fracture (clinical convention).",
    "Fever with low blood pressure, fast pulse or new confusion: possible sepsis; emergency escalation (clinical convention).",
    "New or worsening leg weakness or numbness, severe back pain, or bladder or bowel change after a spinal or epidural: emergency anaesthetic review for spinal haematoma or abscess (clinical convention)."
  ],

  management: {
    principles: "Aim for early safe walking, simple clear advice and progressive strength. Base any movement limits on the surgeon's findings and current evidence, and do not add restrictions out of habit.",
    medical: [
      { name: "Venous thromboembolism prophylaxis", description: "Drug, dose and duration set by the surgeon. In an Australian trial of hip and knee replacement, symptomatic VTE (mostly below-knee DVT) was 3.45% with aspirin and 1.82% with enoxaparin over 90 days [r9]. Guidelines and surgeons differ: follow the prescription.", evidence: "moderate", recommendation: "recommended", refs: ["r9"] },
      { name: "Enhanced recovery pathway", description: "Multimodal analgesia, fluids and early mobilising; reduces length of stay, with little effect on complications.", evidence: "moderate", recommendation: "recommended", refs: ["r11"] },
      { name: "Infection management", description: "Prompt surgical assessment; treatment may include washout, implant exchange and antibiotics [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] }
    ],
    physio: [
      { name: "Early mobilisation and gait training", description: "Same or next day, weight bearing as the surgeon allows, with a frame or crutches and progression to a stick. Part of enhanced recovery [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r11"] },
      { name: "Routine posterior hip precautions", description: "In mainly primary (first-time) posterior replacements, meta-analyses and a 1,133-person randomised trial with capsular repair found no clear reduction in dislocation [r4,r5,r6]. This does not show that precautions are unnecessary after revision or fracture surgery, with spinal fusion [r15], cognitive impairment, neuromuscular disease or previous dislocation. Surgeon’s orders govern: never drop an ordered precaution without their agreement.", evidence: "limited", recommendation: "not-recommended", refs: ["r4", "r5", "r6"] },
      { name: "Falls prevention", description: "Falls caused the largest share (24%) of dislocations recorded in one review, so train balance, gait aid use and home safety.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Home or supervised exercise after discharge", description: "Progressive strength and walking. Trials found exercise programmes added no benefit on self-reported function over usual care [r8], so tailor supervision to need.", evidence: "moderate", recommendation: "consider", refs: ["r8"] },
      { name: "Preoperative exercise", description: "Trials for hip replacement are few and contradictory [r13], and one review found very low certainty of benefit [r8]. Education and fitness are still reasonable.", evidence: "very-limited", recommendation: "consider", refs: ["r8", "r13"] },
      { name: "Balance training in place of conventional training", description: "Not superior to conventional training overall in hip and knee replacement.", evidence: "limited", recommendation: "consider", refs: ["r14"] }
    ],
    education: [
      "Walk little and often, and increase gradually.",
      "Follow your surgeon's specific limits; ask if unsure.",
      "Watch for fever, wound leaking, calf swelling or breathlessness.",
      "Use your aid until you can walk without limping."
    ]
  },

  rehab: {
    overview: "Criteria-based progression from safe transfers to walking without a limp, then strength for life and sport. Dosages are common clinical conventions.",
    stages: [
      {
        name: "Before surgery",
        timeframe: "Weeks before",
        goals: ["Teach the first-day plan", "Practise aids and transfers", "Build strength within pain"],
        precautions: ["Screen heart, lung and skin problems", "Stop if joint pain flares"],
        exercises: [
          { name: "Sit-to-stand", dosage: "2 × 8–10, 3 days a week", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Static cycling", dosage: "10–20 minutes, moderate effort", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Standing hip abduction", dosage: "2 × 10 each side", figure: { pose: "ex-hip-abduction-standing", view: "lateral" } }
        ],
        progressionCriteria: ["Knows precautions and warning signs", "Safe with the walking aid"]
      },
      {
        name: "Hospital",
        timeframe: "Days 0–3",
        goals: ["First stand and walk safely", "Independent transfers", "Ready for home"],
        precautions: ["Check blood pressure, symptoms, leg power and sensation before standing", "Follow weight-bearing and approach orders", "First stand with help and a frame (clinical convention)", "Support the leg over the bed edge as needed"],
        exercises: [
          { name: "Ankle pumps", dosage: "10 each waking hour", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Quadriceps set", dosage: "10 × 5 s, several times a day", figure: { pose: "ex-quad-set", view: "lateral" } },
          { name: "Heel slide", dosage: "10, 3 times a day within comfort", figure: { pose: "ex-heel-slide", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "5–8 reps before walks", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Walking with a frame or crutches", dosage: "Short walks 3–4 times a day, lengthening" }
        ],
        progressionCriteria: ["Stable observations", "Gets in and out of bed and chair safely", "Walks household distances and manages stairs if needed"]
      },
      {
        name: "Early home recovery",
        timeframe: "Weeks 1–6",
        goals: ["Walk further with less aid", "Restore comfortable range", "Self-manage swelling and pain"],
        precautions: ["Stop for sharp pain, clunking or wound change", "Surgeon-specific movement limits", "After a lateral approach or trochanteric osteotomy, confirm when active or resisted abduction may start (clinical convention)"],
        exercises: [
          { name: "Walking", dosage: "Build to 20–30 minutes daily" },
          { name: "Standing hip abduction and extension", dosage: "2–3 × 10, daily", figure: { pose: "ex-hip-abduction-standing", view: "lateral" } },
          { name: "Bridge", dosage: "2 × 8–10, daily", figure: { pose: "ex-bridge", view: "lateral" } },
          { name: "Supported single-leg balance", dosage: "3 × 20 s each side", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Walks without an aid without limping, or agreed aid", "Pain settles by the next day", "Wound healed"]
      },
      {
        name: "Strength and function",
        timeframe: "Weeks 6–16",
        goals: ["Near-symmetrical hip and knee strength", "Stairs step over step", "Return to work and hobbies"],
        precautions: ["Introduce deeper loaded ranges gradually"],
        exercises: [
          { name: "Squat or leg press", dosage: "3 × 8–12, 2–3 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-ups", dosage: "3 × 8 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Clamshell or side-lying abduction with load", dosage: "3 × 8–12", figure: { pose: "ex-clamshell", view: "lateral" } },
          { name: "Cycling or swimming", dosage: "30 minutes, 3 or more days a week", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["No limp over 15–20 minutes", "Single-leg stance held with level pelvis", "Sport-specific tasks tolerated"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Surgeon clearance", "Good abductor control and no limp", "Activity tasks tolerated without pain or swelling next day", "Previous experience in the sport [r12]"],
    tests: ["Timed up and go", "30-second sit-to-stand", "Single-leg stance and step-down quality"]
  },

  prognosis: "Most people have large improvements in pain and function. Dislocation is uncommon, about 2% in one pooled posterior-approach review [r4] and 0.88% in one large trial [r6], and did not differ clearly between approaches in randomised trials [r7]. Implants can loosen or wear over years [r2].",
  prevention: ["Optimise weight, smoking and glucose before surgery", "Prevent falls [r4]", "Stay strong and active long term"],
  clinicalPearls: [
    "Read the operation note before the first session: approach and weight bearing change everything",
    "Fear of dislocation often limits more than the joint; explain the evidence in plain words",
    "A limp that persists is usually abductor weakness, but check for pain, length difference and infection",
    "Do the first stand in two stages: sit and wait, then stand"
  ],
  related: ["total-knee-replacement", "hip-fracture", "traumatic-hip-dislocation", "deep-vein-thrombosis", "pulmonary-embolism", "frailty-falls"],

  safety: {
    beforeTreatment: [
      "Operation note: approach, fixation, weight-bearing status, precautions, any fracture or instability",
      "Heart rate, blood pressure, temperature, saturation, haemoglobin and fluid status",
      "Anaesthetic type and nerve block or epidural; leg power and sensation",
      "Anticoagulation plan and calf or chest symptoms",
      "Drain, wound, catheter and infusions"
    ],
    stopCriteria: [
      "Dizziness, pallor, nausea, sweating or blurred vision on standing: sit or lie and recheck observations [r10]",
      "Marked blood pressure fall, chest pain, new irregular pulse or breathlessness: stop and call the nurse or rapid response team (clinical convention; follow local policy)",
      "Sudden severe hip pain, clunk, deformity or inability to bear weight: do not move or try to relocate the hip; call the team and keep nil by mouth until assessed (clinical convention)",
      "New calf or thigh pain or swelling: stop, do not massage or exercise the limb, and get it assessed before mobilising further (clinical convention)",
      "Knee buckling, or numb or weak leg from a block: do not walk until reassessed",
      "Heavy wound bleeding or discharge, or wound edges opening: cover and call the team"
    ],
    precautions: [
      "The surgeon’s written orders govern. Where none are recorded, or for a high-risk hip (revision, fracture, spinal fusion, cognitive impairment, previous dislocation), ask before the first session",
      "After a posterior approach, the classic limits are no hip flexion past 90°, no adduction past midline and no internal rotation [r6]",
      "Lateral approach: protect abductor repair; anterior approach: avoid forced extension with external rotation (clinical convention)",
      "Obey weight-bearing orders, especially after revision, fracture or intraoperative crack",
      "Femoral and fascia iliaca blocks can weaken the quadriceps and raise fall risk; check leg power before every first walk (clinical convention)",
      "Wound and infection control; no massage or heat over the fresh wound"
    ]
  },

  references: [
    { id: "r1", citation: "Learmonth ID, Young C, Rorabeck C. The operation of the century: total hip replacement. Lancet. 2007;370(9597):1508-1519.", pmid: "17964352", doi: "10.1016/S0140-6736(07)60457-7", type: "narrative-review", year: 2007 },
    { id: "r2", citation: "Evans JT, Evans JP, Walker RW, et al. How long does a hip replacement last? A systematic review and meta-analysis of case series and national registry reports with more than 15 years of follow-up. Lancet. 2019;393(10172):647-654.", pmid: "30782340", doi: "10.1016/S0140-6736(18)31665-9", type: "meta-analysis", year: 2019 },
    { id: "r3", citation: "Tande AJ, Patel R. Prosthetic joint infection. Clin Microbiol Rev. 2014;27(2):302-345.", pmid: "24696437", doi: "10.1128/CMR.00111-13", type: "narrative-review", year: 2014 },
    { id: "r4", citation: "Reimert J, Lockwood KJ, Hau R, et al. Are hip movement precautions effective in preventing prosthesis dislocation post hip arthroplasty using a posterior surgical approach? A systematic review and meta-analysis. Disabil Rehabil. 2022;44(12):2560-2566.", pmid: "33190554", doi: "10.1080/09638288.2020.1845404", type: "meta-analysis", year: 2022 },
    { id: "r5", citation: "Korfitsen CB, Mikkelsen LR, Mikkelsen ML, et al. Hip precautions after posterior-approach total hip arthroplasty among patients with primary hip osteoarthritis do not influence early recovery: a systematic review and meta-analysis of randomized and non-randomized studies with 8,835 patients. Acta Orthop. 2023;94:141-151.", pmid: "37039064", doi: "10.2340/17453674.2023.11958", type: "meta-analysis", year: 2023 },
    { id: "r6", citation: "Yadav AS, Potluri AS, Dandamudi S, et al. Do Hip Precautions Matter After Posterior Approach Total Hip Arthroplasty With Capsular Repair? A Randomized Control Trial. J Arthroplasty. 2026;41(9S1):S324-S328.", pmid: "42055222", doi: "10.1016/j.arth.2026.04.080", type: "rct", year: 2026 },
    { id: "r7", citation: "Ang JJM, Onggo JR, Stokes CM, et al. Comparing direct anterior approach versus posterior approach or lateral approach in total hip arthroplasty: a systematic review and meta-analysis. Eur J Orthop Surg Traumatol. 2023;33(7):2773-2792.", pmid: "37010580", doi: "10.1007/s00590-023-03528-8", type: "meta-analysis", year: 2023 },
    { id: "r8", citation: "Saueressig T, Owen PJ, Zebisch J, et al. Evaluation of Exercise Interventions and Outcomes After Hip Arthroplasty: A Systematic Review and Meta-analysis. JAMA Netw Open. 2021;4(2):e210254.", pmid: "33635329", doi: "10.1001/jamanetworkopen.2021.0254", type: "meta-analysis", year: 2021 },
    { id: "r9", citation: "CRISTAL Study Group, Sidhu VS, Kelly TL, et al. Effect of Aspirin vs Enoxaparin on Symptomatic Venous Thromboembolism in Patients Undergoing Hip or Knee Arthroplasty: The CRISTAL Randomized Trial. JAMA. 2022;328(8):719-727.", pmid: "35997730", doi: "10.1001/jama.2022.13416", type: "rct", year: 2022 },
    { id: "r10", citation: "Frandsen MN, Mehlsen J, Varnum C, et al. Feasibility of repeated early mobilization in orthostatic intolerance after total hip arthroplasty. Int J Orthop Trauma Nurs. 2025;57:101187.", pmid: "40319814", doi: "10.1016/j.ijotn.2025.101187", type: "cohort", year: 2025 },
    { id: "r11", citation: "Morrell AT, Layon DR, Scott MJ, et al. Enhanced Recovery After Primary Total Hip and Knee Arthroplasty: A Systematic Review. J Bone Joint Surg Am. 2021;103(20):1938-1947.", pmid: "34166275", doi: "10.2106/JBJS.20.02169", type: "systematic-review", year: 2021 },
    { id: "r12", citation: "Sowers CB, Carrero AC, Cyrus JW, et al. Return to Sports After Total Hip Arthroplasty: An Umbrella Review for Consensus Guidelines. Am J Sports Med. 2023;51(1):271-278.", pmid: "34668788", doi: "10.1177/03635465211045698", type: "systematic-review", year: 2023 },
    { id: "r13", citation: "Adebero T, Omana H, Somerville L, et al. Effectiveness of prehabilitation on outcomes following total knee and hip arthroplasty for osteoarthritis: a systematic review and meta-analysis of randomized controlled trials. Disabil Rehabil. 2024;46(24):5771-5790.", pmid: "38349251", doi: "10.1080/09638288.2024.2313128", type: "meta-analysis", year: 2024 },
    { id: "r14", citation: "Qu H, Zhen Q, Li H, et al. Effects of Balance and Proprioceptive Training on Rehabilitation After Total Knee and Total Hip Replacement: A Systematic Review and Meta-Analysis. J Aging Phys Act. 2026;34(1):82-90.", pmid: "40957586", doi: "10.1123/japa.2024-0390", type: "meta-analysis", year: 2026 },
    { id: "r15", citation: "An VVG, Phan K, Sivakumar BS, et al. Prior Lumbar Spinal Fusion is Associated With an Increased Risk of Dislocation and Revision in Total Hip Arthroplasty: A Meta-Analysis. J Arthroplasty. 2018;33(1):297-300.", pmid: "28974376", doi: "10.1016/j.arth.2017.08.040", type: "meta-analysis", year: 2018 }
  ],

  animation: {
    title: "A worn hip is replaced, then walking begins",
    phases: [
      {
        type: "moi", label: "Before and after", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -60 } },
          { t: 2.0, pose: "walk-push-off", root: { x: -20 } },
          { t: 4.0, pose: "stand", root: { x: 0 } },
          { t: 5.0, pose: "frame-walk-r", root: { x: 10 } },
          { t: 6.5, pose: "frame-walk-l", root: { x: 40 } }
        ],
        props: [{ id: "frame", type: "walking-frame" }],
        highlights: [{ t: [0, 7], at: "hipR" }],
        captions: [
          { t: 0, text: "Arthritis makes walking painful and the hip stiff." },
          { t: 4.0, text: "After surgery the person stands, with checks on blood pressure and leg strength." },
          { t: 5.0, text: "Walking with a frame starts the same or next day." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "hipR", captions: [{ t: 0, text: "Inside the hip the ball and socket are replaced." }] },
      {
        type: "closeup", label: "The new joint", duration: 10, scene: "hip-replacement",
        actions: [
          { t: 0, do: "degenerate", target: "acetabularCartilage" },
          { t: 0.2, do: "bruise", target: "femoralHead", at: "jointCentre" },
          { t: 0.4, do: "label", target: "acetabularCartilage", at: "jointCentre", text: "Worn joint surfaces" },
          { t: 2.0, do: "hide", target: "femoralHead" },
          { t: 2.0, do: "fade", target: "acetabularCartilage", to: 0 },
          { t: 2.2, do: "label", target: "acetabularCartilage", at: "neckCut", text: "Head removed" },
          { t: 3.0, do: "show", target: "cup" },
          { t: 3.0, do: "insert", target: "cup" },
          { t: 3.4, do: "label", target: "cup", text: "Cup in the pelvis" },
          { t: 3.8, do: "show", target: "liner" },
          { t: 3.8, do: "insert", target: "liner" },
          { t: 4.4, do: "fade", target: "femur", to: 0.35, dur: 0.8 },
          { t: 4.6, do: "show", target: "stem" },
          { t: 4.6, do: "insert", target: "stem" },
          { t: 5.0, do: "label", target: "stem", text: "Stem in the femur" },
          { t: 5.4, do: "show", target: "headImplant" },
          { t: 5.4, do: "insert", target: "headImplant" },
          { t: 6.2, do: "label", target: "headImplant", text: "New ball" },
          { t: 8.2, do: "highlight", target: "gluteusMedius" },
          { t: 8.4, do: "label", target: "gluteusMedius", at: "greaterTrochanter", text: "Strengthen abductors" }
        ],
        captions: [
          { t: 0, text: "Osteoarthritis has worn the joint surfaces." },
          { t: 2.0, text: "The surgeon removes the head and shapes the socket." },
          { t: 3.0, text: "A cup and liner, then a stem and head, form the new joint." },
          { t: 8.2, text: "Rehabilitation rebuilds the muscles that steady the pelvis." }
        ]
      },
      {
        type: "micro", label: "Bone and implant", duration: 9, tissue: "bone-implant",
        stages: [
          { t: 0, stage: "arthritic" }, { t: 1.8, stage: "implantation" }, { t: 3.6, stage: "clot-and-inflammation" }, { t: 5.6, stage: "woven-bone" }, { t: 7.4, stage: "osseointegration" }
        ],
        captions: [
          { t: 0, text: "Arthritic bone and cartilage are removed." },
          { t: 1.8, text: "The implant is pressed or cemented into place." },
          { t: 3.6, text: "Blood clot and inflammatory cells cover the surface." },
          { t: 5.6, text: "On uncemented surfaces, new bone grows towards the metal." },
          { t: 7.4, text: "Over months the bond matures while the person stays active." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H3" }
};
