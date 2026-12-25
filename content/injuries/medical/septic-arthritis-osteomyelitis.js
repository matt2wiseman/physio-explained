export default {
  id: "septic-arthritis-osteomyelitis",
  name: "Septic arthritis and osteomyelitis",
  shortName: "Bone and joint infection",
  aka: ["septic arthritis", "osteomyelitis", "joint infection", "bone infection", "vertebral osteomyelitis", "discitis", "spondylodiscitis", "prosthetic joint infection", "PJI"],
  region: "medical",
  tissues: ["bone", "joint-capsule", "cartilage", "disc"],
  onset: "acute-or-gradual",
  mechanismType: ["infective", "surgical", "vascular"],
  populations: ["children", "older adults", "people with diabetes", "people with rheumatoid arthritis or immunosuppression", "people with joint replacements", "people who inject drugs"],
  sports: [],
  urgency: "emergency",
  summary: "Infection of a joint or bone. A hot, swollen, painful joint, or unexplained bone or back pain with fever, needs same-day medical assessment before any loading, exercise or injection.",
  keyFacts: [
    { label: "Priority", value: "Septic arthritis is a medical emergency with high morbidity and mortality [r1]" },
    { label: "Fever", value: "Absent in many: fever had a sensitivity of 57% in septic arthritis [r2]" },
    { label: "Key test", value: "Joint aspiration for cells, Gram stain and culture, ideally before antibiotics (clinical convention) [r1,r2]" },
    { label: "Imaging", value: "MRI is the usual test for suspected vertebral osteomyelitis (clinical convention); normal early radiographs do not exclude infection" },
    { label: "Antibiotics", value: "In selected adults with complex bone or joint infection, oral antibiotics were non-inferior to intravenous for the first 6 weeks, chosen by infection specialists [r3]" }
  ],
  overview: "**Septic arthritis** is infection inside a joint. **Osteomyelitis** is infection of bone, which may arise from nearby tissue (after trauma, surgery or a prosthesis), from poor blood supply (often a diabetic foot) or from the bloodstream [r4]. Vertebral osteomyelitis often involves the disc (discitis).\n\nBoth can destroy tissue quickly. A hot swollen joint is an emergency [r1]. Physiotherapists are often early contacts, so recognising infection and stopping treatment matters as much as later rehabilitation.\n\nLater, rehabilitation restores range, strength and walking within orthopaedic restrictions, while watching for relapse.",
  epidemiology: {
    text: "A review reports that septic arthritis in adults is becoming more frequent, with growing antibiotic resistance [r1]. Across 14 studies of 1008 people with pyogenic vertebral osteomyelitis, 62% were men, diabetes was the commonest underlying illness and the urinary tract the commonest source; *Staphylococcus aureus* was the commonest organism [r5].",
    riskFactors: {
      intrinsic: ["Older age, diabetes and rheumatoid arthritis [r2]", "HIV and other immunosuppression [r1,r2]", "Peripheral arterial disease and diabetic neuropathy"],
      extrinsic: ["Recent joint surgery, or a hip or knee prosthesis [r2]", "Skin infection [r2]", "Intravenous drug use, lines and recent bloodstream infection", "Open fracture or penetrating wound"]
    }
  },
  mechanism: {
    summary: "Bacteria reach a joint or bone through the bloodstream, from a neighbouring infection or by direct inoculation. The immune response and bacterial toxins damage cartilage and bone, and pus raises pressure.",
    sequence: [
      "Organisms enter via blood, wound, surgery or adjacent ulcer.",
      "They settle in synovium, bone or an implant surface.",
      "Inflammation, swelling and pus build up.",
      "Cartilage and bone are damaged; blood supply to bone can fail.",
      "Without control, dead bone, sinus tracts, sepsis or joint destruction may follow."
    ],
    variants: [
      { name: "Native joint septic arthritis", description: "Usually one hot, painful, swollen joint [r2]." },
      { name: "Osteomyelitis from contiguous spread", description: "After trauma, surgery or a prosthesis: the commonest group [r4]." },
      { name: "Vascular or diabetic foot osteomyelitis", description: "Infection under an ulcer with poor circulation [r4,r6]." },
      { name: "Haematogenous, including in children", description: "Seeded via the blood; may present with limp or refusal to bear weight; see paediatric guidelines [r7,r8]." },
      { name: "Vertebral osteomyelitis and discitis", description: "Back or neck pain, sometimes with fever or neurological signs [r9,r5]." },
      { name: "Prosthetic joint infection", description: "Early or late; diagnosis can be difficult [r10]." }
    ]
  },
  anatomy: {
    text: "A synovial joint has a lined capsule, fluid and cartilage without its own blood supply. Bone depends on its vessels; infection and pressure can cut these off. Vertebral endplates and discs sit next to the spinal canal.",
    structures: [
      { name: "Synovium and capsule", role: "Make joint fluid and contain it" },
      { name: "Articular cartilage", role: "Low-friction load-bearing surface" },
      { name: "Bone and periosteum", role: "Support and blood supply" },
      { name: "Vertebral body and disc", role: "Load bearing next to the spinal cord and nerve roots" },
      { name: "Growth plate (children)", role: "Longitudinal growth" },
      { name: "Implant surface", role: "Site where biofilm can form" }
    ]
  },
  pathophysiology: {
    tissueDamage: "In septic arthritis the organisms and the host response damage cartilage. Host immune factors and bacterial proteins and toxins are important determinants in animal models [r1].\n\nIn chronic osteomyelitis, bone can lose its blood supply and form dead fragments (sequestrum); surgery is needed for cure in addition to antibiotics, while acute osteomyelitis can respond to antibiotics alone [r4].",
    structures: [
      { name: "Cartilage", effect: "Loss of matrix and chondrocytes; lasting stiffness or arthritis" },
      { name: "Bone", effect: "Destruction, sequestrum and risk of pathological fracture or vertebral collapse [r4]" },
      { name: "Spinal canal", effect: "Epidural abscess can compress cord or roots" },
      { name: "Growth plate", effect: "Growth disturbance in children" }
    ],
    muscles: [
      { name: "Muscles around the joint", effect: "Pain-driven inhibition and guarding, then wasting with rest" },
      { name: "Paraspinal muscles", effect: "Spasm and reduced trunk movement in spinal infection" }
    ],
    cellular: [
      { phase: "Invasion", timing: "Hours to days", description: "Organisms colonise synovium or bone." },
      { phase: "Acute inflammation", timing: "Days", description: "Neutrophils and enzymes damage cartilage." },
      { phase: "Bone damage", timing: "Days to weeks", description: "Blood supply fails; dead bone can form [r4]." },
      { phase: "Repair or chronicity", timing: "Weeks to months", description: "Healing and remodelling, or persistence, especially with implants." }
    ],
    systems: [
      { system: "Immune and circulatory", effect: "Fever, raised inflammatory markers, sepsis" },
      { system: "Nervous", effect: "Neurological deficit from spinal infection [r5]" },
      { system: "Musculoskeletal", effect: "Deconditioning, contracture, falls" },
      { system: "Psychological", effect: "Long antibiotic courses, lines and fear of relapse" }
    ]
  },
  grading: null,
  timeframes: {
    summary: "Phases depend on organism, site, surgery and implants; the day ranges are a rehabilitation guide (clinical convention), not fixed healing times.",
    healing: [
      { phase: "Diagnose and control", startDay: 0, endDay: 14, description: "Sampling, antibiotics, drainage or surgery." },
      { phase: "Treatment and early mobility", startDay: 3, endDay: 42, description: "Antibiotics continue; protected movement." },
      { phase: "Restore strength", startDay: 28, endDay: 180, description: "Progressive loading as healing and restrictions allow." },
      { phase: "Surveillance", startDay: 90, endDay: 365, description: "Watch for relapse." }
    ],
    milestones: [
      { label: "Diagnostic sample taken", day: 0 },
      { label: "Out of bed with restrictions agreed", day: 3, note: "Clinical convention" },
      { label: "Treatment review", day: 42, note: "OVIVA compared IV and oral routes for the first 6 weeks; many people took antibiotics longer" },
      { label: "Outcome check", day: 365, note: "OVIVA assessed failure at 1 year" }
    ],
    returnToSport: "Return to work and sport is individual, often months, after infection is judged controlled and the team clears loading (clinical convention)."
  },
  clinicalPresentation: {
    symptoms: ["Joint pain (sensitivity 85% in septic arthritis) and swelling (78%) [r2]", "Fever is often absent: it was present in only 57% in septic arthritis, and sweats or rigors were less common still [r2]", "Back or neck pain and fever are the commonest presenting symptoms of vertebral infection [r5]", "Persistent wound discharge or new pain around a prosthesis"],
    signs: ["Hot, swollen, red joint held still; pain on any movement", "Refusal to bear weight (especially children)", "Spinal tenderness and guarded movement", "Ulcer that probes to bone in a diabetic foot", "Sinus tract"]
  },
  assessment: {
    subjective: [
      "Onset, fever, rigors, feeling unwell",
      "Recent surgery, injection, wound, line or infection; prosthesis",
      "Diabetes, rheumatoid arthritis, immunosuppression, injecting drug use",
      "Night or rest pain, weight loss, new weakness, numbness or bladder change"
    ],
    observation: ["Redness, swelling, position of comfort", "Wounds, sinus, ulcers, lines", "Unwell appearance: check observations or escalate", "Gait or refusal to bear weight"],
    palpation: ["Heat and effusion, gently", "Bony or spinous process tenderness; stop if severe", "Calf tenderness (DVT) in immobile people"],
    rangeOfMotion: ["Before exclusion, do not force range; note only comfortable movement", "After clearance, goniometry within restrictions"],
    strength: ["No resisted testing of an unexplained hot joint", "After clearance, submaximal testing and functional strength"],
    neuro: ["Myotomes, sensation, reflexes and bladder or bowel questions with any spinal infection"],
    functional: ["Bed mobility and transfers", "Walking distance and aid need", "Activities of daily living with a line or brace"],
    specialTests: [
      { name: "Joint aspiration (medical)", purpose: "Diagnose septic arthritis", procedure: "Doctor aspirates fluid for white cell count, differential, Gram stain, culture and crystals.", positive: "Higher white cell count raises likelihood: LR 7.7 above 50,000/µL and 28 above 100,000/µL; neutrophils ≥90% LR 3.4 [r2]", lrPositive: "7.7 (white cells >50,000/µL)", refs: ["r2"] },
      { name: "Probe-to-bone (diabetic foot)", purpose: "Suspect osteomyelitis under an ulcer", procedure: "A trained clinician gently probes the ulcer with a sterile blunt probe.", positive: "Bone felt. Interpret with tests and imaging (clinical convention).", refs: [] },
      { name: "Bone or disc biopsy (medical)", purpose: "Identify the organism", procedure: "Image-guided or open sampling.", positive: "Organism grown. In vertebral series biopsy was positive more often than blood culture (77% vs 58%) [r5].", refs: ["r5"] }
    ],
    clinicalRules: [{ name: "Hot joint rule", description: "A new hot, swollen joint is septic until aspiration and medical review say otherwise, even with known gout or rheumatoid arthritis (clinical convention) [r1]." }],
    outcomeMeasures: [
      { name: "Numeric pain rating", use: "Track pain; a rise after treatment needs review" },
      { name: "Timed Up and Go", use: "Mobility" },
      { name: "Joint-specific or spinal disability questionnaire", use: "Function after clearance" }
    ],
    imaging: [
      { modality: "Blood tests", indication: "All suspected cases", findings: "White cells, CRP, ESR, blood cultures; normal values do not exclude infection" },
      { modality: "Radiograph", indication: "Baseline; chronic disease", findings: "May be normal early (clinical convention); changes appear as bone or joint is damaged" },
      { modality: "MRI", indication: "Suspected osteomyelitis, spinal infection", findings: "Marrow oedema, abscess, disc involvement" },
      { modality: "Ultrasound", indication: "Effusion, guided aspiration", findings: "Fluid" }
    ]
  },
  differentials: [
    { name: "Crystal arthritis (gout, pseudogout)", distinguishing: "Crystals in fluid; can coexist with infection, so culture is still needed." },
    { name: "Inflammatory arthritis flare", distinguishing: "Multiple joints and known disease, but infection must still be excluded." },
    { name: "Fracture or haemarthrosis", distinguishing: "Trauma history, blood in aspirate or imaging." },
    { name: "Cellulitis or bursitis", distinguishing: "Skin or bursa-centred; joint movement is often less painful." },
    { name: "Non-infective back pain or vertebral fracture", distinguishing: "No fever or raised markers; persistent night pain or risk factors prompt imaging." },
    { name: "Bone tumour", distinguishing: "Progressive night pain, imaging and biopsy." }
  ],
  redFlags: [
    "Hot, swollen, painful joint: same-day emergency department referral; no loading, exercise or injection before infection is excluded [r1]. The joint should be aspirated before antibiotics if this can be done safely, so do not arrange antibiotics first; sepsis or instability means antibiotics are not delayed (a medical decision; clinical convention).",
    "A normal temperature, white cell count or CRP does not exclude bone or joint infection, especially in older or immunosuppressed people (clinical convention).",
    "Fever, rigors, confusion, low blood pressure or mottling: possible sepsis. Call an ambulance or activate the rapid response team.",
    "Back or neck pain with fever or new weakness, numbness, saddle change or bladder change: emergency (possible epidural abscess or cord compression) [r5].",
    "Pain, wound leak, redness or sinus around a joint replacement: urgent orthopaedic review.",
    "Child who limps, stops walking or will not use a limb, or a baby who will not move one, even without fever: same-day emergency assessment (clinical convention)."
  ],
  management: {
    principles: "Diagnose fast, sample before antibiotics where the person is stable, control the source, then rehabilitate. Loading limits come from the orthopaedic or spinal team, based on stability of bone, joint and implant.",
    medical: [
      { name: "Aspiration, cultures and antibiotics", description: "Guided by organism; length set by site and response [r1,r9].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r9"] },
      { name: "Drainage, washout or debridement", description: "For septic joints, abscess, dead bone or instability [r1,r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r4"] },
      { name: "Early switch to oral antibiotics in adults", description: "Non-inferior at 1 year in a UK trial of 1054 adults (failure 14.6% IV vs 13.2% oral), with fewer catheter complications. Oral drugs started within about a week of surgery or of starting antibiotics. Most native septic arthritis was not studied (only joints needing excision arthroplasty), and oral treatment does not suit every person or organism [r3].", evidence: "strong", recommendation: "consider", refs: ["r3"] },
      { name: "Prosthetic joint infection pathway", description: "Specialist diagnosis using a three-level definition [r10]; surgical options include debridement or revision.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r10"] },
      { name: "Paediatric guideline care", description: "Children need age-specific diagnosis and antibiotics [r7,r8].", evidence: "moderate", recommendation: "recommended", refs: ["r7", "r8"] }
    ],
    physio: [
      { name: "Early referral and stopping treatment", description: "Recognise infection and escalate the same day.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Gentle movement and mobility once cleared", description: "After source control and team agreement, move within comfort to limit stiffness and wasting. No good trials guide timing.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Progressive strength and gait retraining", description: "Graded to restrictions, pain, swelling and wound.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Spinal infection: brace use and careful mobilisation", description: "Follow spinal team instructions on stability; monitor neurology.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Injection, manipulation, deep heat or forceful loading before exclusion", description: "Can worsen or delay diagnosis.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "A hot swollen joint needs same-day care.",
      "Take the antibiotics for as long as prescribed, and report side effects such as rash, diarrhoea or tendon pain.",
      "Report returning pain, swelling, leak or fever promptly.",
      "Protect lines and wounds; keep moving within your limits."
    ]
  },
  rehab: {
    overview: "Rehabilitation starts only with infection being treated and restrictions written. Progress by wound, swelling, temperature, pain and inflammatory markers, not dates. Dosages are clinical conventions.",
    stages: [
      {
        name: "Acute: protect and monitor",
        timeframe: "While infection is being controlled",
        goals: ["Comfort and position", "Prevent clots and pressure injury", "Safe transfers"],
        precautions: ["No resisted loading of the infected joint", "Follow weight-bearing and spinal orders", "Infection control and line care"],
        exercises: [
          { name: "Ankle pumps", dosage: "10 an hour while awake", figure: { pose: "ex-bed-ankle-pump" } },
          { name: "Gentle quadriceps set", dosage: "Only if pain allows and cleared, 5–10 reps", figure: { pose: "ex-quad-set" } },
          { name: "Breathing", dosage: "5 slow breaths hourly", figure: { pose: "ex-deep-breathing" } }
        ],
        progressionCriteria: ["Source control and antibiotics under way, team clears movement", "Settling temperature, pain and swelling"]
      },
      {
        name: "Early mobility and range",
        timeframe: "Days to weeks",
        goals: ["Restore range", "Walk safely with aid"],
        precautions: ["Stop if pain, heat or swelling rise", "Protect wound, drain and intravenous line"],
        exercises: [
          { name: "Heel slides", dosage: "2 × 10, comfortable range", figure: { pose: "ex-heel-slide" } },
          { name: "Straight leg raise", dosage: "2 × 5–10 if allowed", figure: { pose: "ex-straight-leg-raise" } },
          { name: "Assisted walking", dosage: "Short, frequent walks within weight-bearing order", figure: { pose: "frame-walk-r" } }
        ],
        progressionCriteria: ["Wound dry, no new fever", "Range and walking improving"]
      },
      {
        name: "Strength and function",
        timeframe: "Weeks to months",
        goals: ["Strength, balance, endurance", "Independence"],
        precautions: ["Recheck restrictions at each review"],
        exercises: [
          { name: "Sit-to-stand", dosage: "3 × 8–12, 3 days a week", figure: { pose: "ex-sit-to-stand" } },
          { name: "Seated knee extension", dosage: "3 × 10–12, light to moderate load", figure: { pose: "ex-knee-extension" } },
          { name: "Stationary cycling", dosage: "10–30 min, moderate effort", figure: { pose: "ex-static-cycle", props: ["static-cycle"] } },
          { name: "Step-ups", dosage: "2–3 × 8 each leg", figure: { pose: "ex-step-up" } }
        ],
        progressionCriteria: ["No flare after loading", "Near-symmetrical range and strength for daily tasks"]
      },
      {
        name: "Return to activity and surveillance",
        timeframe: "Months",
        goals: ["Work, sport or community life", "Recognise relapse early"],
        precautions: ["Implant and spine limits set by surgeon"],
        exercises: [
          { name: "Loaded squat", dosage: "3 × 8–10", figure: { pose: "ex-squat" } },
          { name: "Single-leg balance", dosage: "3 × 30 s", figure: { pose: "ex-single-leg-balance" } },
          { name: "Brisk walking", dosage: "Build toward 30 min", figure: { pose: "walk-heel-strike" } }
        ],
        progressionCriteria: ["Medical team judges infection controlled", "Meets task-specific strength and endurance goals"]
      }
    ]
  },
  returnToSport: {
    criteria: ["Infection considered controlled by the treating team", "No swelling or fever after loading", "Imaging or surgical clearance where there was bone or spine damage"],
    tests: ["Strength comparison with the other side", "Task-specific functional test"]
  },
  prognosis: "Septic arthritis carries high morbidity and mortality, so speed matters [r1]. In a review of vertebral osteomyelitis (older studies) attributable mortality was 6%, and relapse and neurological deficit were each described in 32% [r5]. Relapse can be late: a 1-year antibiotic trial could not rule out later treatment failure [r3].",
  prevention: ["Good diabetic foot care and early ulcer treatment", "Treat skin and other infections promptly", "Aseptic technique for joint injections and lines; injection only after infection is excluded"],
  clinicalPearls: [
    "No fever does not rule it out [r2].",
    "A new rise in pain in a treated joint is a reason to reassess, not to push harder.",
    "Persisting back pain with diabetes [r5] or recent infection: think discitis.",
    "Known gout does not exclude a septic joint."
  ],
  related: ["type-2-diabetes", "chronic-kidney-disease"],
  safety: {
    beforeTreatment: [
      "Confirm diagnosis, source control and antibiotic plan; read weight-bearing, range, brace and spinal orders.",
      "Check temperature, heart rate, blood pressure and early warning score; inflammatory marker trend (clinical convention; follow local policy).",
      "Inspect wound, drain and intravenous line; check for DVT and, on anticoagulants, bleeding.",
      "Before spinal mobilisation, record neurological status.",
      "Before any loading, ask about fracture risk: bone destruction, collapse or implant loosening."
    ],
    stopCriteria: [
      "New fever, rigors, hypotension or confusion: stop and activate the rapid response or call an ambulance (clinical convention; follow local policy).",
      "New weakness, numbness, saddle or bladder change: stop, keep still and get emergency review [r5].",
      "Sudden bony pain, deformity or inability to bear weight: stop and do not load; possible fracture.",
      "Rising swelling, heat, wound leak or pain: stop and tell the medical team."
    ],
    precautions: [
      "No exercise, loading, manipulation or injection of a possibly infected joint before exclusion [r1].",
      "Follow local contact and standard infection control.",
      "Protect intravenous lines; no heavy upper-limb work on a PICC arm without local guidance.",
      "Watch for antibiotic side effects. Fluoroquinolones (often used orally [r3]) can cause tendinopathy and tendon rupture: stop loading a painful tendon and tell the prescriber the same day (clinical convention). New diarrhoea may be *Clostridioides difficile* infection: report it and use contact precautions."
    ]
  },
  references: [
    { id: "r1", citation: "Mathews CJ, Weston VC, Jones A, et al. Bacterial septic arthritis in adults. Lancet. 2010;375(9717):846-55.", pmid: "20206778", doi: "10.1016/S0140-6736(09)61595-6", type: "narrative-review", year: 2010 },
    { id: "r2", citation: "Margaretten ME, Kohlwes J, Moore D, et al. Does this adult patient have septic arthritis? JAMA. 2007;297(13):1478-88.", pmid: "17405973", doi: "10.1001/jama.297.13.1478", type: "systematic-review", year: 2007 },
    { id: "r3", citation: "Li HK, Rombach I, Zambellas R, et al. Oral versus Intravenous Antibiotics for Bone and Joint Infection. N Engl J Med. 2019;380(5):425-436.", pmid: "30699315", doi: "10.1056/NEJMoa1710926", type: "rct", year: 2019 },
    { id: "r4", citation: "Lew DP, Waldvogel FA. Osteomyelitis. Lancet. 2004;364(9431):369-79.", pmid: "15276398", doi: "10.1016/S0140-6736(04)16727-5", type: "narrative-review", year: 2004 },
    { id: "r5", citation: "Mylona E, Samarkos M, Kakalou E, et al. Pyogenic vertebral osteomyelitis: a systematic review of clinical characteristics. Semin Arthritis Rheum. 2009;39(1):10-7.", pmid: "18550153", doi: "10.1016/j.semarthrit.2008.03.002", type: "systematic-review", year: 2009 },
    { id: "r6", citation: "Senneville É, Albalawi Z, van Asten SA, et al. IWGDF/IDSA guidelines on the diagnosis and treatment of diabetes-related foot infections (IWGDF/IDSA 2023). Diabetes Metab Res Rev. 2024;40(3):e3687.", pmid: "37779323", doi: "10.1002/dmrr.3687", type: "clinical-practice-guideline", year: 2024 },
    { id: "r7", citation: "Woods CR, Bradley JS, Chatterjee A, et al. Clinical Practice Guideline by the Pediatric Infectious Diseases Society (PIDS) and the Infectious Diseases Society of America (IDSA): 2023 Guideline on Diagnosis and Management of Acute Bacterial Arthritis in Pediatrics. J Pediatric Infect Dis Soc. 2024;13(1):1-59.", pmid: "37941444", doi: "10.1093/jpids/piad089", type: "clinical-practice-guideline", year: 2024 },
    { id: "r8", citation: "Woods CR, Bradley JS, Chatterjee A, et al. Clinical Practice Guideline by the Pediatric Infectious Diseases Society and the Infectious Diseases Society of America: 2021 Guideline on Diagnosis and Management of Acute Hematogenous Osteomyelitis in Pediatrics. J Pediatric Infect Dis Soc. 2021;10(8):801-844.", pmid: "34350458", doi: "10.1093/jpids/piab027", type: "clinical-practice-guideline", year: 2021 },
    { id: "r9", citation: "Berbari EF, Kanj SS, Kowalski TJ, et al. 2015 Infectious Diseases Society of America (IDSA) Clinical Practice Guidelines for the Diagnosis and Treatment of Native Vertebral Osteomyelitis in Adults. Clin Infect Dis. 2015;61(6):e26-46.", pmid: "26229122", doi: "10.1093/cid/civ482", type: "clinical-practice-guideline", year: 2015 },
    { id: "r10", citation: "McNally M, Sousa R, Wouthuyzen-Bakker M, et al. The EBJIS definition of periprosthetic joint infection. Bone Joint J. 2021;103-B(1):18-25.", pmid: "33380199", doi: "10.1302/0301-620X.103B1.BJJ-2020-1381.R1", type: "consensus-statement", year: 2021 }
  ],
  animation: {
    title: "How a joint infection takes hold",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -30 } },
          { t: 1.8, pose: "stand", joints: { kneeR: 25, hipR: 15 } },
          { t: 3.6, pose: "sit-to-stand" },
          { t: 5.2, pose: "sit" }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.5, 6], at: "kneeR" }],
        captions: [
          { t: 0, text: "Over a day or two, one knee becomes painful and hard to walk on." },
          { t: 2.2, text: "It is hot and swollen, and held slightly bent." },
          { t: 4.2, text: "Any movement hurts. This needs same-day medical care." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.4, to: "kneeR", captions: [{ t: 0, text: "Looking inside the knee." }] },
      {
        type: "closeup", label: "Infected joint", duration: 8, scene: "knee-sagittal",
        actions: [
          { t: 0, do: "highlight", target: "jointSpace" },
          { t: 0.2, do: "camera", at: "trochlea", zoom: 1.4, dur: 1 },
          { t: 1, do: "inflame", target: "capsule", amount: 0.8 },
          { t: 2, do: "effuse", target: "jointSpace", amount: 0.9 },
          { t: 2.2, do: "effuse", target: "suprapatellarPouch", amount: 1 },
          { t: 2.4, do: "move", target: "patella", dir: "anterior", amount: 0.15 },
          { t: 2.6, do: "label", target: "jointSpace", at: "superiorPolePatella", text: "Infected fluid" },
          { t: 2.8, do: "pressure", target: "jointSpace", amount: 0.8 },
          { t: 4.8, do: "inflame", target: "femoralCartilage", amount: 0.8 },
          { t: 5.1, do: "label", target: "femoralCartilage", text: "Cartilage at risk" }
        ],
        captions: [
          { t: 0, text: "Bacteria reach the joint lining through blood or a wound." },
          { t: 2, text: "Fluid and pus collect and pressure rises." },
          { t: 4.8, text: "Cartilage can be damaged quickly, so drainage and antibiotics are urgent." }
        ]
      },
      {
        type: "micro", label: "Cartilage damage", duration: 8, tissue: "cartilage",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2, stage: "chondrocyte-death" }, { t: 4, stage: "matrix-loss" }, { t: 6, stage: "degeneration" }
        ],
        captions: [
          { t: 0, text: "Healthy cartilage is smooth and has no blood supply of its own." },
          { t: 2, text: "Infection and inflammation harm cartilage cells." },
          { t: 4, text: "Matrix is broken down." },
          { t: 6, text: "Delay can leave lasting damage. Early treatment aims to prevent this." }
        ]
      }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "H7" }
};
