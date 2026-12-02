export default {
  id: "hip-labral-tear",
  name: "Acetabular labral tear",
  shortName: "Hip labral tear",
  aka: ["labral tear", "torn hip labrum", "acetabular labrum tear", "chondrolabral injury", "hip labral pathology", "labral detachment"],
  region: "hip-groin",
  tissues: ["labrum", "cartilage"],
  onset: "acute-or-gradual",
  mechanismType: ["overuse", "non-contact", "insidious"],
  populations: ["young and middle-aged active adults", "women with hip dysplasia or hypermobility", "athletes in pivoting, kicking and end-range sports", "dancers and martial artists"],
  sports: ["soccer", "australian football", "ice hockey", "golf", "dance", "martial arts", "running", "tennis"],
  urgency: "routine",
  summary: "Detachment or splitting of the fibrocartilaginous rim of the hip socket, usually anterosuperior, causing groin pain and clicking. Often secondary to FAI morphology or dysplasia and common without symptoms.",
  keyFacts: [
    { label: "Typical recovery", value: "At least 3 months of exercise-based care; 4–9 months after arthroscopic repair" },
    { label: "Key test", value: "FADIR: high sensitivity, poor specificity; a negative test helps rule out intra-articular pain" },
    { label: "Imaging", value: "3 T MRI or MR arthrography (Sn ≈0.80–0.89, Sp ≈0.69–0.77)" },
    { label: "Site", value: "Anterosuperior quadrant in about three-quarters of tears" },
    { label: "Caution", value: "Labral tears are seen on MRI in about half of people without hip pain" },
    { label: "Diagnostic delay", value: "Mean 21 months from symptom onset in one surgical series" }
  ],
  overview: "The acetabular labrum is a ring of fibrocartilage that deepens the hip socket, seals the joint and helps pressurise synovial fluid so the cartilage is protected under load [r2,r3]. Tears usually occur in the anterosuperior labrum, either as a detachment at the chondrolabral junction or as cleavage planes within its substance [r2]. In the International Hip-related Pain Research Network classification, symptomatic labral pathology without distinct bony morphology is one of three main causes of hip-related pain in young and middle-aged adults. Incidental labral tears on imaging must not be confused with this clinical condition [r1].\n\nLabral tears are very common in hips with FAI morphology or dysplasia [r7], and many follow repetitive end-range loading or, less often, a single twisting or traumatic event (clinical convention; 30% of one surgical series reported a low-energy injury [r5]). Labral tears are common on imaging in people without pain (54%) and somewhat more common in symptomatic people (62%) [r4], so diagnosis rests on the clinical picture. First-line care is education, load modification and progressive exercise for at least 3 months; arthroscopic repair or debridement is considered for persistent symptoms [r11].",

  epidemiology: {
    text: "A meta-analysis found labral tears on MRI, MRA or CT in 62% (95% CI 47–75%) of symptomatic and 54% (95% CI 41–66%) of asymptomatic individuals, highlighting a weak link between imaging and pain [r4]. In cadaveric hips of older adults, 96% had labral tears, 74% of them in the anterosuperior quadrant [r2]. Labral tears accompany 78.8% of dysplastic hips and 93.8% of hips with FAI in surgical series [r7]. In a series of arthroscopically confirmed tears, 71% of patients were female, mean age was 38 years, onset was insidious in 61% and associated with low-energy injury in 30%, and the mean time to diagnosis was 21 months [r5].",
    riskFactors: {
      intrinsic: [
        "FAI morphology (cam and/or pincer) [r7]",
        "Acetabular dysplasia and hip instability [r7]",
        "Generalised joint hypermobility and capsular laxity",
        "Reduced gluteal or iliopsoas force contribution, which increases anterior hip joint force (modifiable) [r8]",
        "Female sex and increasing age (degenerative tears) [r2,r5]"
      ],
      extrinsic: [
        "Sports with repeated pivoting, kicking or end-range hip flexion and rotation",
        "Activities that load the hip in end-range extension and external rotation (dance, sprinting, golf follow-through) (clinical convention; modelling shows anterior joint force rises with hip extension [r8])",
        "A single twisting fall, slip into the splits, or high-energy trauma such as hip subluxation [r5]"
      ]
    }
  },

  mechanism: {
    summary: "Most labral tears result from repetitive loading of the anterosuperior rim: in FAI the femoral head–neck junction shears or crushes the labrum in flexion and internal rotation; in dysplasia the labrum is overloaded as the femoral head translates toward the shallow rim (clinical convention; labral tears are highly prevalent in both [r7]). An acute tear typically occurs during a forceful twist or pivot on a loaded, flexed hip, a slip into hyperabduction, or end-range hip extension, which increases anterior joint force in a model [r8].",
    sequence: [
      "The athlete plants the right foot and pivots, so the pelvis and trunk rotate over a fixed, flexed and loaded femur.",
      "Axial load plus rotation drives the femoral head against the anterosuperior acetabular rim.",
      "Shear concentrates at the chondrolabral transition zone, where the labrum joins the articular cartilage [r2].",
      "The labrum detaches from the cartilage (or splits within its substance), and the joint seal is breached [r2,r3].",
      "Sharp groin pain, sometimes with a click or catch, follows; the athlete may continue but symptoms recur with pivoting and deep flexion.",
      "Loss of the seal lets cartilage consolidate faster under load, which may accelerate chondral damage over time [r3,r6]."
    ],
    variants: [
      { name: "Degenerative / FAI-related", description: "Gradual onset in a hip with cam or pincer morphology. Cam causes chondrolabral separation; pincer crushes and degenerates the labrum." },
      { name: "Dysplasia / instability", description: "Shallow socket; the labrum becomes hypertrophied and load-bearing and fails under repetitive overload. Often hypermobile women." },
      { name: "Acute low-energy twist", description: "A pivot, slip or awkward landing in sport; about 30% of surgical cases report this onset [r5]." },
      { name: "High-energy trauma", description: "Hip subluxation or dislocation (e.g. a fall or tackle onto a flexed hip) tears the posterior or anterior labrum, often with chondral and capsular injury." }
    ]
  },

  anatomy: {
    text: "The labrum is a triangular ring of fibrocartilage attached to the bony acetabular rim, continuous with the transverse acetabular ligament inferiorly. On its articular side it joins the hyaline cartilage through a narrow 1–2 mm transition zone; a projection of bone extends into its base via a zone of calcified cartilage [r2]. Blood supply enters from the capsular side, so the inner articular margin is relatively avascular. The labrum is innervated with free nerve endings and mechanoreceptors. Mechanically it deepens the socket and acts as a seal that pressurises the intra-articular fluid and slows cartilage consolidation [r3].",
    structures: [
      { name: "Acetabular labrum", role: "Deepens the socket, seals the joint, pressurises synovial fluid and contributes to stability and proprioception [r3]" },
      { name: "Chondrolabral junction", role: "Transition between labral fibrocartilage and articular hyaline cartilage; the commonest tear site [r2]" },
      { name: "Acetabular articular cartilage", role: "Load-bearing surface that is protected by the labral seal; often damaged alongside the labrum [r6]" },
      { name: "Hip capsule (iliofemoral ligament)", role: "Restrains extension and external rotation; laxity increases labral load" },
      { name: "Gluteal muscles", role: "Hip extensors; strong gluteal contribution reduces anterior joint force in extension [r8]" },
      { name: "Iliopsoas", role: "Hip flexor and anterior dynamic stabiliser; reduced force increases anterior joint force in flexion [r8]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Two histological tear types occur. In the first, the labrum detaches from the articular cartilage at the transition zone. In the second, one or more cleavage planes split the labral substance. Both show new microvessel formation within the tear [r2]. Tears occur at the articular, not capsular, margin [r6]. Because the articular side is poorly vascularised, tears there have little capacity to heal spontaneously.\n\nA torn labrum loses its sealing function. In cadaveric hips, removing the labrum reduced intra-articular fluid pressurisation and allowed the cartilage to consolidate about 21–22% faster under load [r3]. This is one explanation for the close association between labral and chondral damage: 73% of patients with labral fraying or tears had chondral change, supporting labral disruption and degenerative joint disease as part of one continuum [r6]. Pain arises from labral nerve endings, synovitis and associated cartilage and bone changes.",
    structures: [
      { name: "Anterosuperior labrum", effect: "Chondrolabral detachment or intrasubstance cleavage tear [r2]" },
      { name: "Acetabular articular cartilage", effect: "Chondral softening, delamination or defects adjacent to the tear in most surgical cases [r6]" },
      { name: "Joint seal and synovial fluid", effect: "Reduced fluid pressurisation and faster cartilage consolidation under load [r3]" },
      { name: "Synovium", effect: "Reactive synovitis and small effusion after flares" },
      { name: "Capsule", effect: "Laxity (dysplasia, hypermobility) or stiffness (FAI) alters labral load" }
    ],
    muscles: [
      { name: "Gluteus maximus and medius", effect: "Weakness or delayed recruitment increases anterior hip joint force during extension tasks [r8]" },
      { name: "Iliopsoas", effect: "Reduced force increases anterior joint force in flexion [r8]; it may also be guarded and tender, adding to anterior pain" },
      { name: "Hip adductors and deep rotators", effect: "Protective co-contraction and pain-related inhibition reduce dynamic control in single-leg tasks" }
    ],
    cellular: [
      { phase: "Acute disruption", timing: "0–3 days", description: "Fibrocartilage collagen bundles separate at the chondrolabral junction. Bleeding is limited to the vascularised capsular margin." },
      { phase: "Inflammation and synovitis", timing: "Days to weeks", description: "Matrix fragments and cytokines inflame the synovium and sensitise labral free nerve endings." },
      { phase: "Attempted repair", timing: "Weeks to months", description: "New microvessels grow into the tear [r2]. Peripheral (capsular-side) tears may form fibrovascular scar; articular-side tears usually do not bridge." },
      { phase: "Degeneration", timing: "Months to years", description: "Persisting instability of the torn fragment, mucoid change and calcification develop; adjacent cartilage softens and delaminates [r6]." }
    ],
    systems: [
      { system: "Nervous system", effect: "Labral nociceptors and mechanoreceptors are disrupted. Pain sensitisation and altered proprioception contribute to apprehension and reduced single-leg control." },
      { system: "Immune / inflammatory", effect: "Synovitis drives flares, night pain and stiffness after loading (night pain was reported by 71% in one series) [r5]." },
      { system: "Musculoskeletal chain", effect: "Avoidance of hip extension and rotation shifts load to the lumbar spine, sacroiliac joint and pubic symphysis; a Trendelenburg gait was seen in 38% [r5]." },
      { system: "Psychological", effect: "Long diagnostic delay and multiple providers (mean 3.3 before diagnosis) can generate frustration, fear and catastrophising [r5]." },
      { system: "Long-term joint health", effect: "Labral disruption and chondral change commonly coexist and may be early steps on the path to osteoarthritis [r6]." }
    ]
  },

  grading: {
    system: "Histological tear type (Seldes)",
    grades: [
      { grade: "Type 1 — chondrolabral detachment", description: "The labrum separates from the articular cartilage at the transition zone [r2].", prognosis: "Typical of cam-type FAI; may be repairable arthroscopically" },
      { grade: "Type 2 — intrasubstance cleavage", description: "One or more cleavage planes of variable depth within the labral substance [r2].", prognosis: "Typical of degenerative or pincer-related tears; often debrided rather than repaired" }
    ]
  },

  timeframes: {
    summary: "The articular side of the labrum has limited capacity to heal, so recovery reflects settling of synovitis and sensitisation and restoration of hip strength and control. Allow at least 3 months of exercise-based care before judging response [r11].",
    healing: [
      { phase: "Acute irritability and synovitis", startDay: 0, endDay: 21, description: "Pain on rotation and loading; reduce provocative positions" },
      { phase: "Capsular-side fibrovascular repair (limited)", startDay: 7, endDay: 84, description: "Peripheral tears may scar; articular-side tears usually persist" },
      { phase: "Capacity building", startDay: 21, endDay: 120, description: "Progressive hip and trunk strengthening and movement retraining" },
      { phase: "Post-repair labral healing (if operated)", startDay: 0, endDay: 180, description: "Repaired labrum heals back to the rim over about 3 months; follow the surgeon's protocol" }
    ],
    milestones: [
      { label: "Daily activities and sitting comfortable", day: 42 },
      { label: "Hip strength ≥80% of the other side", day: 90 },
      { label: "Return to running", day: 100, note: "Typical clinical range 10–16 weeks after repair" },
      { label: "Return to sport (non-surgical)", day: 120, note: "Typical clinical range 3–6 months" },
      { label: "Return to sport after repair", day: 180, note: "Typical clinical range 4–9 months, criteria-based" }
    ],
    returnToSport: "Non-surgical: often 3–6 months with load modification. After arthroscopic labral repair: typically 4–9 months. Progression is criteria-based."
  },

  clinicalPresentation: {
    symptoms: [
      "Groin or anterior hip pain (92% in one series), sometimes buttock, lateral hip or thigh pain [r5]",
      "Activity-related pain, especially with pivoting, deep flexion and prolonged sitting; night pain is common [r5]",
      "Clicking, catching, locking or a sense of giving way",
      "Stiffness and reduced tolerance of running, kicking or dance",
      "Insidious onset in most; a specific twisting event in some [r5]"
    ],
    signs: [
      "Positive FADIR (impingement) test reproducing familiar groin pain (95% in one series) [r5]",
      "Painful or apprehensive end-range flexion and internal rotation, or extension with external rotation",
      "Limp or positive Trendelenburg sign in some patients [r5]",
      "Reduced hip abductor and extensor strength",
      "Painful click on moving the hip from flexion–abduction–external rotation into extension (anterior tears)"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: insidious versus twist, slip, fall or tackle; sport and positions that provoke pain",
      "Mechanical symptoms: clicking, catching, locking, giving way, and the positions in which they occur",
      "Symptoms of instability or hypermobility (dysplasia) versus stiffness (FAI)",
      "Screen for serious pathology: constant, unremitting night or rest pain unrelated to activity (night pain with flares is common in labral tears), fever, weight loss, history of cancer, bone stress risk factors [r1]",
      "Previous diagnoses, treatments and providers (diagnosis is often delayed) [r5]",
      "Goals, expectations and views on surgery"
    ],
    observation: ["Gait: antalgic or Trendelenburg pattern in some [r5]", "Single-leg stance and squat: pelvic drop, femoral adduction", "Posture: anterior pelvic tilt and hip extension habits in standing"],
    palpation: ["Little focal tenderness; deep anterior hip pain is non-specific", "Palpate iliopsoas, adductor origin and greater trochanter to identify competing pain sources"],
    rangeOfMotion: [
      "Flexion and internal rotation at 90° flexion (restricted with FAI morphology)",
      "Extension and external rotation (painful or apprehensive with anterior tears or instability)",
      "Beighton score and hip external rotation range for hypermobility",
      "Lumbar screen"
    ],
    strength: [
      "Hand-held dynamometry of hip abduction, extension, flexion, adduction and rotation; express as limb symmetry",
      "Gluteal endurance (single-leg bridge to fatigue)",
      "Trunk endurance (side plank)"
    ],
    neuro: [],
    functional: ["Single-leg squat and step-down quality", "Y-balance or Star Excursion test", "Deep squat, lunge and sport-specific pivot reproduction"],
    specialTests: [
      { name: "FADIR (flexion–adduction–internal rotation) test", purpose: "Screen for intra-articular pain including labral tear", procedure: "Patient supine. Flex the hip to 90°, then passively adduct and internally rotate it.", positive: "Reproduction of familiar groin pain.", sensitivity: "Pooled 0.94 (95% CI 0.90–0.97) to 0.99 (95% CI 0.98–1.00) for FAI/labral tear", refs: ["r9"] },
      { name: "Flexion–internal rotation test", purpose: "Screen for intra-articular pain", procedure: "Patient supine. Flex the hip to 90° and apply internal rotation.", positive: "Reproduction of familiar groin pain.", sensitivity: "Pooled 0.96 (95% CI 0.81–0.99)", refs: ["r9"] },
      { name: "Anterior apprehension (hyperextension–external rotation) test", purpose: "Anterior instability or anterior labral pathology", procedure: "Patient supine at the end of the couch or side-lying. Extend and externally rotate the hip.", positive: "Apprehension or reproduction of anterior groin pain.", refs: [] },
      { name: "Resisted straight-leg raise (Stinchfield)", purpose: "Intra-articular loading through iliopsoas contraction", procedure: "Patient supine with the knee straight and the hip at 30° flexion. Resist hip flexion.", positive: "Reproduction of familiar groin pain.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "iHOT-33 (International Hip Outcome Tool)", use: "Hip-related quality of life in young active adults; primary outcome in FASHIoN [r12]" },
      { name: "HAGOS (Copenhagen Hip and Groin Outcome Score)", use: "Symptoms, function and sport participation in athletes" },
      { name: "HOS (Hip Outcome Score)", use: "ADL and sport function" },
      { name: "Hand-held dynamometry", use: "Objective hip strength monitoring [r11]" }
    ],
    imaging: [
      { modality: "Plain radiographs (AP pelvis and lateral femoral head–neck view)", indication: "First imaging to identify FAI morphology, dysplasia or osteoarthritis that underlie most tears [r1]", findings: "Cam/pincer morphology, low lateral centre-edge angle (dysplasia), joint-space narrowing" },
      { modality: "3 T MRI or MR arthrography", indication: "When the result will change management (e.g. surgical planning) or another diagnosis must be excluded", findings: "Contrast or fluid tracking into the chondrolabral junction. Pooled sensitivity/specificity: MRI 0.80/0.77, MRA 0.89/0.69; 3 T MRI approaches MRA sensitivity [r10]. Tears are common in pain-free hips [r4]." },
      { modality: "Image-guided intra-articular anaesthetic injection", indication: "To confirm that pain is intra-articular before surgery", findings: "Substantial short-term pain relief supports an intra-articular source" }
    ]
  },

  differentials: [
    { name: "FAI syndrome", id: "fai-syndrome", distinguishing: "Same symptoms plus cam or pincer morphology on radiographs and restricted flexion–internal rotation. Most labral tears coexist with FAI." },
    { name: "Iliopsoas-related groin pain", id: "iliopsoas-related-groin-pain", distinguishing: "Pain with resisted hip flexion and iliopsoas stretch, with tenderness below the inguinal ligament." },
    { name: "Snapping hip syndrome (internal)", id: "snapping-hip-syndrome", distinguishing: "Audible, often visible snap as the hip moves from flexion–abduction–external rotation to extension; reproducible and usually painless or mildly painful." },
    { name: "Adductor-related groin pain", id: "adductor-related-groin-pain", distinguishing: "Tenderness at the adductor longus origin and pain on resisted adduction." },
    { name: "Femoral neck stress fracture", id: "femoral-neck-stress-fracture", distinguishing: "Endurance or military training, pain on hopping and weight-bearing, night pain. MRI needed urgently." },
    { name: "Gluteal tendinopathy", id: "gluteal-tendinopathy", distinguishing: "Lateral hip pain with tenderness at the greater trochanter and pain on single-leg stance; FADIR typically negative." },
    { name: "Lumbar referred pain", id: "lumbar-disc-herniation", distinguishing: "Spinal movement reproduces symptoms; neural tension or neurological signs." }
  ],
  redFlags: [
    "Constant, unremitting night or rest pain unrelated to activity, unexplained weight loss or history of cancer: suspect neoplasm. Arrange urgent medical review.",
    "Groin pain with weight-bearing and hopping in a runner or recruit: exclude femoral neck stress fracture with urgent MRI before progressing load.",
    "Fever with a hot, highly irritable hip and inability to weight-bear: suspect septic arthritis. Refer to emergency.",
    "A truly locked hip that cannot be moved, or a hip that gave way with deformity after trauma: arrange urgent orthopaedic review.",
    "After arthroscopy, calf swelling, chest pain or breathlessness (VTE), wound infection or new numbness in the groin, thigh or foot (traction neuropraxia): arrange prompt medical review."
  ],

  management: {
    principles: "Confirm that the tear is the likely pain source using history, examination and imaging together, because labral tears are common in people without pain [r1,r4]. Address the underlying driver: FAI morphology, dysplasia or instability, and the loads that provoke symptoms. First-line care is education, activity modification and a progressive physiotherapist-led exercise program for at least 3 months, with physical activity maintained [r11]. Strengthening the gluteals and iliopsoas and avoiding sustained end-range hip extension may reduce anterior joint force [r8].\n\nArthroscopy (labral repair, refixation or debridement, plus treatment of FAI morphology) is considered when symptoms persist. In trials of FAI syndrome (not isolated labral tears), arthroscopy produced greater improvement in hip-related quality of life than physiotherapist-led care [r12,r14]. Where possible the labrum is repaired rather than resected to preserve the seal [r7,r13]. Rehabilitation after surgery is essential [r11].",
    medical: [
      { name: "Hip arthroscopy: labral repair or refixation", description: "Reattachment of the labrum to the rim with suture anchors, usually with correction of FAI morphology. Compared with debridement, repair gave better pain, mHHS and satisfaction in pooled mainly observational studies [r13], and better 10-year joint survival in one study [r7].", evidence: "limited", recommendation: "consider", refs: ["r7", "r13"] },
      { name: "Hip arthroscopy versus physiotherapist-led care (trials in FAI syndrome)", description: "In FASHIoN, arthroscopy improved iHOT-33 by 6.8 points more than personalised hip therapy at 12 months [r12]. In the Australian FASHIoN trial, iHOT-33 improved 14 points more after arthroscopy, but cartilage metabolism did not differ [r14].", evidence: "moderate", recommendation: "consider", refs: ["r12", "r14"] },
      { name: "Labral debridement (partial resection)", description: "Removal of unstable, irreparable labral tissue. Short-term outcomes are acceptable, but loss of the seal may compromise long-term joint health [r3,r7].", evidence: "limited", recommendation: "consider", refs: ["r3", "r7"] },
      { name: "Image-guided intra-articular injection", description: "Anaesthetic (± corticosteroid) used mainly diagnostically; therapeutic effect is usually short-lived.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Arthroscopy for an incidental tear or in established osteoarthritis", description: "Labral tears are common in pain-free hips [r4] and chondral change accompanies most tears [r6]; operating on an imaging finding without matching symptoms, or in a hip with established osteoarthritis, is not supported (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r4", "r6"] }
    ],
    physio: [
      { name: "Progressive exercise-based treatment for at least 3 months", description: "Individualised hip and trunk strengthening, neuromuscular control and functional retraining with education. Consensus recommends at least 3 months before judging response; the underlying review found strong evidence for physiotherapist-led treatment lacking [r11].", evidence: "limited", recommendation: "recommended", refs: ["r11"] },
      { name: "Gluteal and iliopsoas retraining with movement modification", description: "Train gluteal-led hip extension and iliopsoas-led flexion, and reduce habitual hip hyperextension in standing and gait, to lower anterior joint force [r8]. Based on modelling; clinical trials are lacking.", evidence: "very-limited", recommendation: "consider", refs: ["r8"] },
      { name: "Education and activity modification", description: "Explain that tears are common and not always painful [r4]; reduce provocative pivoting, end-range flexion–rotation and extension–external rotation loads while symptoms settle; keep active [r11].", evidence: "limited", recommendation: "recommended", refs: ["r4", "r11"] },
      { name: "Post-operative rehabilitation", description: "Staged, physiotherapist-led rehabilitation after labral repair, respecting surgeon restrictions on weight-bearing, flexion, external rotation and extension [r11].", evidence: "limited", recommendation: "recommended", refs: ["r11"] },
      { name: "Manual therapy", description: "May be used short term to ease pain and enable exercise. Not established as a stand-alone treatment [r11].", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Forced end-range stretching and repeated provocation of the click", description: "Repeatedly forcing the hip into painful end range or reproducing catching loads the torn labrum and usually aggravates synovitis.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Labral tears are very common, even in people with no hip pain. The scan is only one part of the picture.",
      "The torn edge does not usually knit back together, but most people can calm the hip and regain function by strengthening and changing how they load it.",
      "Avoid repeatedly pushing into the positions that click or catch while symptoms settle; keep moving within comfortable ranges.",
      "Give a structured exercise program at least 3 months. Surgery is an option to discuss if symptoms persist.",
      "If you have surgery, rehabilitation takes several months and protecting the repair early is important."
    ]
  },

  rehab: {
    overview: "Progression is criteria-based and guided by symptom response (pain ≤3/10 during exercise and settled within 24 hours; clinical convention). Early work avoids end-range positions that load the torn labrum (deep flexion with internal rotation for anterosuperior FAI-related tears; extension with external rotation for anterior tears or instability). Gluteal-led extension and iliopsoas-led flexion are emphasised to reduce anterior joint force [r8]. After labral repair, follow the surgeon's protocol: typically protected weight-bearing for 2–6 weeks, flexion limited to about 90°, and no forced extension or external rotation for 3–6 weeks (clinical convention; surgeon protocols vary).",
    stages: [
      {
        name: "Protect & settle",
        timeframe: "Weeks 0–4 (0–6 after repair)",
        goals: ["Reduce synovitis and pain", "Restore normal gait", "Activate gluteals, iliopsoas and deep rotators in mid-range", "Understand provocative positions"],
        precautions: ["Avoid pivoting on the affected leg and deep flexion with rotation", "Avoid hip extension beyond neutral and external rotation stretches after repair", "Observe weight-bearing restrictions after surgery"],
        exercises: [
          { name: "Isometric gluteal and abductor activation (supine or side-lying)", dosage: "5–10 × 10 s holds, 2–3×/day", cues: "Gentle effort; no groin pain" },
          { name: "Double-leg glute bridge (partial range)", dosage: "3 × 10–15, daily", cues: "Stop at neutral hip extension; feel the gluteals, not the back", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Side-lying clamshell", dosage: "3 × 12–15 each side", cues: "Small, controlled range; pelvis stacked", figure: { pose: "ex-clamshell", view: "lateral", props: ["mat"] } },
          { name: "Supine heel slide with iliopsoas activation", dosage: "2–3 × 10", cues: "Slide the heel up to about 70–90° hip flexion without groin pinch", figure: { pose: "ex-heel-slide", view: "lateral", props: ["mat"] } },
          { name: "Stationary cycling with a high seat", dosage: "10–20 min daily, no resistance initially", cues: "Saddle high so the hip stays below 90°" }
        ],
        progressionCriteria: ["Pain ≤3/10 with daily activity", "Normal gait without aids", "Able to perform exercises without next-day flare", "Surgeon clearance for full weight-bearing (if operated)"]
      },
      {
        name: "Strength & control",
        timeframe: "Weeks 4–12 (6–12 after repair)",
        goals: ["Build hip abductor, extensor, flexor and rotator strength", "Single-leg control without pelvic drop", "Restore functional range within comfort"],
        precautions: ["Introduce deeper flexion and rotation gradually", "No impact or pivoting yet after repair"],
        exercises: [
          { name: "Single-leg bridge", dosage: "3 × 8–12 each side", figure: { pose: "ex-single-leg-bridge", view: "lateral", props: ["mat"] } },
          { name: "Side plank", dosage: "3 × 20–45 s each side", figure: { pose: "ex-side-plank", view: "lateral", props: ["mat"] } },
          { name: "Box squat (graded depth)", dosage: "3 × 10–12, add load as tolerated", cues: "Depth limited to comfortable flexion", figure: { pose: "ex-squat", view: "lateral", props: ["box"] } },
          { name: "Step-up and step-down", dosage: "3 × 10 each side", cues: "Level pelvis; knee over foot", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Standing banded hip abduction", dosage: "3 × 12–15 each side", figure: { pose: "ex-hip-abduction-standing", view: "anterior", props: ["resistance-band"] } },
          { name: "Single-leg balance with perturbation", dosage: "3 × 30–45 s", cues: "Quiet pelvis, soft knee", figure: { pose: "ex-single-leg-balance", view: "anterior" } }
        ],
        progressionCriteria: ["Hip strength ≥80% limb symmetry", "Single-leg squat without pelvic drop or valgus", "Pain ≤3/10 during and after sessions", "Improving iHOT-33 or HAGOS"]
      },
      {
        name: "Load, power & running",
        timeframe: "Months 3–5",
        goals: ["Heavy strength and power", "Return to running and linear acceleration", "Tolerance of deeper flexion and rotation loads"],
        precautions: ["Progress running volume gradually", "Introduce pivoting and kicking in graded drills"],
        exercises: [
          { name: "Split squat progressing to Bulgarian split squat", dosage: "4 × 6–8 each side", figure: { pose: "ex-split-squat", view: "lateral", props: ["dumbbell"] } },
          { name: "Romanian deadlift", dosage: "4 × 6–8", figure: { pose: "ex-rdl", view: "lateral", props: ["barbell"] } },
          { name: "Copenhagen adduction (short to long lever)", dosage: "3 × 6–10 each side, 2–3×/week", figure: { pose: "ex-copenhagen", view: "lateral", props: ["bench"] } },
          { name: "Single-leg squat", dosage: "3 × 8 each side", figure: { pose: "ex-single-leg-squat", view: "anterior" } },
          { name: "Hop and landing progressions", dosage: "3 × 5–8, full recovery", figure: { pose: "ex-hop", view: "lateral" } }
        ],
        progressionCriteria: ["Hip strength ≥90% limb symmetry", "Pain-free running for 30 min", "Hop tests ≥90% symmetry", "No mechanical symptoms with sport-specific movements"]
      },
      {
        name: "Return to sport",
        timeframe: "Months 4–9",
        goals: ["Sport-specific pivoting, kicking, cutting or dance demands", "Graded return to training and competition", "Ongoing strength maintenance"],
        precautions: ["Monitor training load and flares", "Return to end-range sport positions (e.g. splits, deep goalkeeping) last"],
        exercises: [
          { name: "Change-of-direction and pivoting drills", dosage: "2–3×/week, progressing speed and angle", figure: { pose: "pivot", view: "anterior" } },
          { name: "Sport-specific end-range drills (kicking, dance, goalkeeping)", dosage: "Graded volume over 2–4 weeks" },
          { name: "Strength maintenance (split squat, RDL, Copenhagen, bridges)", dosage: "2×/week" }
        ],
        progressionCriteria: ["Full training completed without flare", "Strength and hop symmetry ≥90%", "Acceptable HAGOS sport scores and athlete confidence", "Surgeon clearance after repair"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Pain ≤2/10 during and after full training, settling within 24 h",
      "No locking or giving way during sport-specific tasks",
      "Hip strength ≥90% limb symmetry for abduction, adduction, flexion and extension",
      "Hop and change-of-direction test symmetry ≥90%",
      "Athlete confidence and acceptable patient-reported function",
      "After repair: surgeon clearance and protocol completed"
    ],
    tests: ["Hand-held dynamometry", "Single-leg squat and Y-balance", "Single, triple and side hop tests", "iHOT-33 and HAGOS"]
  },
  prognosis: "Many people improve with exercise-based care, but the torn articular labrum rarely heals. In surgical series 89% reported improvement at about 16 months after arthroscopy [r5]. In randomised trials of FAI syndrome (not isolated labral tears), arthroscopy gave modestly better patient-reported outcomes than physiotherapist-led care at 12 months [r12,r14]. Labral repair may preserve the joint better than resection: one study found 10-year survival of 78% after repair versus 46% after debridement [r7]. Labral and chondral damage commonly coexist and represent part of a degenerative continuum, so long-term osteoarthritis risk depends on hip morphology and cartilage status [r6].",
  prevention: [
    "No proven prevention exists. Maintaining hip strength, particularly gluteal and iliopsoas function, may reduce anterior joint loading [r8].",
    "Manage the volume of repeated end-range flexion–rotation and extension–external rotation in training, especially in hips with FAI morphology or dysplasia."
  ],
  clinicalPearls: [
    "A labral tear on MRI is common in pain-free hips (around 54%). Treat the patient, not the scan [r4].",
    "Tears are very common in hips with FAI morphology or dysplasia [r7]. Look for these and hypermobility on radiographs and examination, and treat the driver.",
    "Clicking is common in normal hips. A painful catch reproduced in a consistent position is more meaningful.",
    "Patients often see several clinicians before diagnosis. Take groin pain with mechanical symptoms in a young adult seriously [r5].",
    "Reduce anterior joint force: coach gluteal-led extension and limit habitual hip hyperextension in standing and gait [r8]. This rests on a biomechanical model only; clinical trials are lacking.",
    "Hypermobile patients with labral tears need stability and control work, not stretching."
  ],
  related: ["fai-syndrome", "snapping-hip-syndrome", "iliopsoas-related-groin-pain", "adductor-related-groin-pain", "traumatic-hip-dislocation", "gluteal-tendinopathy"],

  references: [
    { id: "r1", citation: "Reiman MP, Agricola R, Kemp JL, et al. Consensus recommendations on the classification, definition and diagnostic criteria of hip-related pain in young and middle-aged active adults from the International Hip-related Pain Research Network, Zurich 2018. Br J Sports Med. 2020;54(11):631-41.", pmid: "31959678", doi: "10.1136/bjsports-2019-101453", type: "consensus-statement", year: 2020 },
    { id: "r2", citation: "Seldes RM, Tan V, Hunt J, et al. Anatomy, histologic features, and vascularity of the adult acetabular labrum. Clin Orthop Relat Res. 2001;(382):232-40.", pmid: "11153993", doi: "10.1097/00003086-200101000-00031", type: "basic-science", year: 2001 },
    { id: "r3", citation: "Ferguson SJ, Bryant JT, Ganz R, et al. An in vitro investigation of the acetabular labral seal in hip joint mechanics. J Biomech. 2003;36(2):171-8.", pmid: "12547354", doi: "10.1016/s0021-9290(02)00365-2", type: "biomechanical", year: 2003 },
    { id: "r4", citation: "Heerey JJ, Kemp JL, Mosler AB, et al. What is the prevalence of imaging-defined intra-articular hip pathologies in people with and without pain? A systematic review and meta-analysis. Br J Sports Med. 2018;52(9):581-93.", pmid: "29540366", doi: "10.1136/bjsports-2017-098264", type: "meta-analysis", year: 2018 },
    { id: "r5", citation: "Burnett RSJ, Della Rocca GJ, Prather H, et al. Clinical presentation of patients with tears of the acetabular labrum. J Bone Joint Surg Am. 2006;88(7):1448-57.", pmid: "16818969", doi: "10.2106/JBJS.D.02806", type: "cohort", year: 2006 },
    { id: "r6", citation: "McCarthy JC, Noble PC, Schuck MR, et al. The Otto E. Aufranc Award: the role of labral lesions to development of early degenerative hip disease. Clin Orthop Relat Res. 2001;(393):25-37.", pmid: "11764355", doi: "10.1097/00003086-200112000-00004", type: "cross-sectional", year: 2001 },
    { id: "r7", citation: "Savoye-Laurens T, Verdier N, Wettstein M, et al. Labral tears in hip dysplasia and femoroacetabular impingement: a systematic review. Orthop Traumatol Surg Res. 2023;109(4):103539.", pmid: "36587762", doi: "10.1016/j.otsr.2022.103539", type: "systematic-review", year: 2023 },
    { id: "r8", citation: "Lewis CL, Sahrmann SA, Moran DW. Anterior hip joint force increases with hip extension, decreased gluteal force, or decreased iliopsoas force. J Biomech. 2007;40(16):3725-31.", pmid: "17707385", doi: "10.1016/j.jbiomech.2007.06.024", type: "biomechanical", year: 2007 },
    { id: "r9", citation: "Reiman MP, Goode AP, Cook CE, et al. Diagnostic accuracy of clinical tests for the diagnosis of hip femoroacetabular impingement/labral tear: a systematic review with meta-analysis. Br J Sports Med. 2015;49(12):811.", pmid: "25515771", doi: "10.1136/bjsports-2014-094302", type: "meta-analysis", year: 2015 },
    { id: "r10", citation: "Zhang P, Li C, Wang W, et al. 3.0 T MRI is more recommended to detect acetabular labral tears than MR arthrography: an updated meta-analysis of diagnostic accuracy. J Orthop Surg Res. 2022;17(1):126.", pmid: "35232459", doi: "10.1186/s13018-022-02981-1", type: "meta-analysis", year: 2022 },
    { id: "r11", citation: "Kemp JL, Risberg MA, Mosler A, et al. Physiotherapist-led treatment for young to middle-aged active adults with hip-related pain: consensus recommendations from the International Hip-related Pain Research Network, Zurich 2018. Br J Sports Med. 2020;54(9):504-11.", pmid: "31732651", doi: "10.1136/bjsports-2019-101458", type: "consensus-statement", year: 2020 },
    { id: "r12", citation: "Griffin DR, Dickenson EJ, Wall PDH, et al. Hip arthroscopy versus best conservative care for the treatment of femoroacetabular impingement syndrome (UK FASHIoN): a multicentre randomised controlled trial. Lancet. 2018;391(10136):2225-35.", pmid: "29893223", doi: "10.1016/S0140-6736(18)31202-9", type: "rct", year: 2018 },
    { id: "r13", citation: "Wu ZX, Ren WX, Ren YM, et al. Arthroscopic labral debridement versus labral repair for patients with femoroacetabular impingement: a meta-analysis. Medicine (Baltimore). 2020;99(19):e20141.", pmid: "32384496", doi: "10.1097/MD.0000000000020141", type: "meta-analysis", year: 2020 },
    { id: "r14", citation: "Hunter DJ, Eyles J, Murphy NJ, et al. Multi-centre randomised controlled trial comparing arthroscopic hip surgery to physiotherapist-led care for femoroacetabular impingement (FAI) syndrome on hip cartilage metabolism: the Australian FASHIoN trial. BMC Musculoskelet Disord. 2021;22(1):697.", pmid: "34399702", doi: "10.1186/s12891-021-04576-z", type: "rct", year: 2021 }
  ],

  animation: {
    title: "How a hip labral tear happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "anterior", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-contact", root: { x: -80 } },
          { t: 1.3, pose: "cut-plant", root: { x: -10 } },
          { t: 2.4, pose: "pivot", joints: { hipR: -10, trunk: -12 }, root: { x: 0, yaw: -25 }, ease: "in" },
          { t: 3.3, pose: "pivot", joints: { hipR: -12, trunk: -15 }, root: { x: 2, yaw: -40 } },
          { t: 4.6, pose: "stand", root: { x: 6, yaw: -10 } },
          { t: 5.8, pose: "stand", joints: { hipR: 4 }, root: { x: 6, yaw: 0 } }
        ],
        props: [{ id: "ball", type: "ball-soccer", keyframes: [{ t: 0, x: -40, y: 10 }, { t: 2.4, x: 30, y: 10 }, { t: 5.8, x: 120, y: 10 }] }],
        forces: [
          { t: [2.2, 3.8], at: "hipR", dir: "medial", label: "Twist on a loaded hip" }
        ],
        highlights: [{ t: [2.3, 6], at: "hipR" }],
        impacts: [{ t: 2.9, at: "hipR" }],
        slowmo: [{ t: [2.2, 3.5], rate: 0.35 }],
        captions: [
          { t: 0, text: "A footballer sprints, then plants the right foot to change direction." },
          { t: 1.3, text: "The right hip is flexed and loaded, with the foot fixed to the ground." },
          { t: 2.3, text: "The pelvis and trunk twist over the planted femur, driving the head against the front of the socket." },
          { t: 3.4, text: "Shear concentrates at the anterosuperior rim, where the labrum joins the cartilage." },
          { t: 4.6, text: "A sharp groin pain and a click. Pivoting and deep flexion now reproduce it." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "hipR",
        captions: [{ t: 0, text: "Zooming into the right hip from the front." }]
      },
      {
        type: "closeup", label: "Inside the hip", duration: 10, scene: "hip-anterior",
        actions: [
          { t: 0, do: "highlight", target: "labrum" },
          { t: 0.3, do: "label", target: "labrum", text: "Labrum: deepens and seals the socket" },
          { t: 1.3, do: "arrow", at: "headNeckJunction", dir: "superior", label: "Rotational shear" },
          { t: 1.6, do: "compress", target: "labrum", amount: 0.35 },
          { t: 2.6, do: "tear", target: "labrum", pattern: "detachment", at: 0.15 },
          { t: 2.6, do: "impact", at: "anterosuperiorLabrum" },
          { t: 3.0, do: "label", target: "labrum", text: "Chondrolabral detachment" },
          { t: 4.2, do: "pain", at: "anterosuperiorLabrum" },
          { t: 5.0, do: "inflame", target: "capsule", amount: 0.35 },
          { t: 5.2, do: "effuse", target: "jointSpace", amount: 0.3 },
          { t: 6.2, do: "lesion", target: "hipCartilage", at: 0.15, depth: "partial" },
          { t: 6.4, do: "label", target: "hipCartilage", text: "Adjacent cartilage softening" },
          { t: 7.4, do: "camera", at: "anterosuperiorLabrum", zoom: 1.7, dur: 1 },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The labrum is a fibrocartilage ring that deepens the socket and seals the joint fluid." },
          { t: 1.3, text: "Rotation under load drives the femoral head against the anterosuperior labrum." },
          { t: 2.6, text: "The labrum detaches from the cartilage at the chondrolabral junction." },
          { t: 4.2, text: "Its nerve endings fire, producing deep groin pain and a catching sensation." },
          { t: 5.0, text: "Synovitis and a small effusion follow." },
          { t: 6.2, text: "With the seal lost, cartilage beside the tear is loaded harder and starts to soften." },
          { t: 7.4, text: "The inner edge has little blood supply, so this tear rarely heals by itself." }
        ]
      },
      {
        type: "micro", label: "Fibrocartilage", duration: 8, tissue: "meniscus",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "loaded" }, { t: 3.0, stage: "tear" },
          { t: 4.6, stage: "red-zone-healing" }, { t: 6.4, stage: "white-zone-no-healing" }
        ],
        timeLabels: [{ t: 3.0, text: "Moment of injury" }, { t: 4.6, text: "Weeks–months" }, { t: 6.4, text: "Months+" }],
        captions: [
          { t: 0, text: "Like the meniscus, the labrum is fibrocartilage: collagen bundles running around the rim." },
          { t: 1.6, text: "Under rotational load, shear concentrates where the labrum meets the cartilage." },
          { t: 3.0, text: "Collagen bundles separate: a tear on the articular side." },
          { t: 4.6, text: "Near the capsule, vessels bring cells that can lay down scar." },
          { t: 6.4, text: "On the avascular articular side, the tear stays open, so strength and load control matter." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "LL1" }
};
