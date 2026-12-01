// GOLD-STANDARD EXEMPLAR — written by QC. Every injury file should match this depth, tone and structure.
export default {
  id: "acl-rupture",
  name: "Anterior cruciate ligament (ACL) rupture",
  shortName: "ACL rupture",
  aka: ["ACL tear", "anterior cruciate ligament tear", "torn ACL", "cruciate ligament injury", "ACL injury", "ACL deficient knee"],
  region: "knee",
  tissues: ["ligament", "meniscus", "bone"],
  onset: "acute",
  mechanismType: ["non-contact", "contact"],
  populations: ["adolescent and young adult athletes", "female team-sport athletes", "pivoting-sport athletes", "skiers"],
  sports: ["soccer", "basketball", "netball", "handball", "australian football", "rugby", "skiing", "volleyball"],
  urgency: "urgent",
  summary: "A partial or complete tear of the ACL, usually from a non-contact deceleration, landing or cutting movement with the knee near extension and collapsing into valgus.",
  keyFacts: [
    { label: "Typical recovery", value: "Rehabilitation continues 9–12 months after reconstruction; the rehab-first pathway uses the same criteria-based approach" },
    { label: "Return to sport", value: "Not before 9 months post-reconstruction and only once criteria are met" },
    { label: "Key test", value: "Lachman (Sn 85%, Sp 94%); pivot shift (Sp 98%)" },
    { label: "Imaging", value: "MRI confirms and identifies associated meniscal, chondral and bone injuries" },
    { label: "Typical age", value: "Adolescents and young adults" },
    { label: "Mechanism", value: "~70% non-contact" }
  ],
  overview: "The anterior cruciate ligament (ACL) is the primary restraint to anterior translation of the tibia on the femur and a secondary restraint to internal rotation and valgus. Rupture is one of the most consequential injuries in pivoting sports: it causes immediate instability, a haemarthrosis and profound quadriceps inhibition, and it significantly increases the long-term risk of knee osteoarthritis [r19].\n\nMost ruptures are non-contact, occurring within milliseconds of foot strike as an athlete decelerates, lands or changes direction with the knee close to extension [r2,r3]. Management is either rehabilitation first (with reconstruction only if instability persists) or reconstruction plus rehabilitation; in young active adults the two pathways produce similar patient-reported outcomes at two years [r10,r11]. Whichever pathway is chosen, the physiotherapist leads a long, criteria-based rehabilitation that determines function, return to sport (RTS) and re-injury risk [r12,r14].",

  epidemiology: {
    text: "A meta-analysis of 58 studies found that 1 in 29 female athletes (3.5%) and 1 in 50 male athletes (2.0%) sustained an ACL injury over follow-up periods from one season to 25 years; the incidence rate in female athletes was about 1.7 times that of males (1.5 vs 0.9 per 10,000 athlete-exposures) [r1]. Roughly 70% of ruptures occur without contact with another player [r2]. Rupture is most common in adolescents and young adults, in sports requiring deceleration, landing and cutting.",
    riskFactors: {
      intrinsic: [
        "Female sex (higher incidence rate [r1]; neuromuscular, anatomical and hormonal contributions are proposed but were not tested in that review)",
        "Dynamic knee valgus and high knee abduction moment on landing (modifiable) [r4]",
        "Previous ACL injury or reconstruction, on either knee [r18]",
        "Young age (<25 years) at return to high-level sport [r18]",
        "Narrow intercondylar notch and increased posterior tibial slope",
        "Above-average hamstring flexibility (greater laxity in injured athletes than controls in one study) [r2]; generalised joint hypermobility is also proposed"
      ],
      extrinsic: [
        "Pivoting, cutting and jumping sports (soccer, basketball, netball, handball, football codes)",
        "High shoe–surface friction (e.g. studs on dry artificial turf)",
        "Competition (versus training) and fatigue late in matches",
        "Absence of a neuromuscular injury-prevention program [r20]"
      ]
    }
  },

  mechanism: {
    summary: "The classic non-contact ACL rupture happens about 40 ms after initial foot contact during a deceleration, side-step cut or one-leg landing. The knee is only slightly flexed (mean about 23° in one video series of female handball and basketball players) and collapses into valgus coupled with internal tibial rotation while ground-reaction forces peak at about three times body weight [r3]. A strong quadriceps contraction near extension adds anterior tibial shear, which the ACL must resist [r2].",
    sequence: [
      "The athlete decelerates sharply to land or change direction, planting the foot flat or heel-first ahead of the body.",
      "At initial contact the knee is near extension (about 23° flexion on average in one video series) and the trunk is upright or leaning over the stance leg.",
      "Within ~40 ms the knee collapses into valgus (≈12°) as the hip adducts and internally rotates — 'knee-in, toe-out' [r3,r5].",
      "The tibia rotates internally and is sheared forward by quadriceps pull and ground-reaction force (≈3 × body weight) [r3].",
      "The ACL is loaded beyond its failure strength and ruptures, usually in mid-substance or near its femoral attachment.",
      "The tibia subluxes anteriorly; the lateral femoral condyle impacts the posterolateral tibial plateau (bone bruise), then the tibia rotates externally as the knee reduces.",
      "The athlete feels a 'pop', the knee gives way, and a haemarthrosis develops over the next few hours."
    ],
    variants: [
      { name: "Contact (valgus blow)", description: "A direct blow to the lateral knee drives it into valgus. This often produces the combined ACL + MCL + meniscal injury." },
      { name: "Hyperextension", description: "Forced knee hyperextension (e.g. kicking air, awkward landing) can rupture the ACL and may be associated with a PCL or posterolateral corner injury." },
      { name: "Skiing 'phantom foot'", description: "The skier falls backward with hips below knees, and the tail of the ski acts as a lever that drives the tibia into internal rotation." },
      { name: "Boot-induced anterior drawer", description: "When landing a jump off balance, the rigid ski boot pushes the tibia forward." }
    ]
  },

  anatomy: {
    text: "The ACL runs from the posteromedial aspect of the lateral femoral condyle (inside the intercondylar notch) anteriorly and medially to the anterior intercondylar area of the tibia. It is intra-articular but extra-synovial, has a limited blood supply from the middle genicular artery, and is rich in mechanoreceptors that contribute to knee proprioception. It has two functional bundles. The anteromedial bundle is tight in flexion and the posterolateral bundle is tight near extension.",
    structures: [
      { name: "Anterior cruciate ligament", role: "Primary restraint to anterior tibial translation (~85% of resistance); secondary restraint to internal rotation and valgus; proprioceptive organ" },
      { name: "Menisci", role: "Load distribution and secondary anterior stability. The posterior horn of the medial meniscus becomes a key restraint in the ACL-deficient knee." },
      { name: "Medial collateral ligament", role: "Primary restraint to valgus; often injured together with the ACL" },
      { name: "Quadriceps", role: "Extends the knee. Near extension it pulls the tibia forward, which loads the ACL." },
      { name: "Hamstrings", role: "Flex the knee and pull the tibia backward. They act as the ACL's dynamic agonist." },
      { name: "Hip abductors and external rotators", role: "Control femoral adduction and internal rotation, the proximal driver of dynamic valgus" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Ligament collagen is loaded through a toe region (crimp straightening), a linear elastic region and then sequential fibril failure. In a rupture, the combined valgus, internal-rotation and anterior-shear load exceeds the ACL's capacity within milliseconds. Fibres fail at multiple levels, which leaves a 'mop-end' tear, usually in mid-substance or near the femoral footprint. The two stumps retract.\n\nUnlike extra-articular ligaments, the ruptured ACL does not bridge the gap. Synovial fluid dilutes the fibrin clot. Within weeks a synovial lining covers each stump, and myofibroblast-like cells within it may contribute to retraction [r6]. The result is persistent mechanical laxity. In about half of cases the subluxation event also bruises the subchondral bone of the lateral compartment, and it may tear a meniscus or damage articular cartilage, which starts the biological processes that lead to post-traumatic osteoarthritis [r19].",
    structures: [
      { name: "ACL", effect: "Partial (rare) or complete rupture; stumps retract and do not heal across the gap [r6]" },
      { name: "Lateral femoral condyle & posterolateral tibial plateau", effect: "Impaction 'kissing' bone bruise from anterior tibial subluxation; marker of the pivot event on MRI" },
      { name: "Menisci", effect: "Concomitant tears are common. Lateral tears occur more often acutely. Medial (posterior horn) tears accumulate with recurrent giving way." },
      { name: "Medial collateral ligament", effect: "Sprain in valgus-contact and combined mechanisms" },
      { name: "Articular cartilage", effect: "Chondral contusion and matrix damage at impact, an early step toward post-traumatic osteoarthritis [r19]" },
      { name: "Anterolateral capsule / ligament complex", effect: "May be injured with high-grade rotatory instability (large pivot shift)" }
    ],
    muscles: [
      { name: "Quadriceps", effect: "Arthrogenic muscle inhibition (AMI). Effusion, inflammation and loss of ligament afferents reduce voluntary activation. The result is lag, rapid atrophy and persistent weakness that can last years [r7]." },
      { name: "Hamstrings", effect: "Protective co-activation increases. They become the main dynamic restraint to anterior tibial translation in the ACL-deficient knee." },
      { name: "Gluteals and calf", effect: "Altered recruitment and disuse weakness. Proximal (hip) control deficits persist and contribute to re-injury risk." }
    ],
    cellular: [
      { phase: "Haemarthrosis & inflammation", timing: "0–3 weeks", description: "Torn vessels bleed into the joint, and platelets release growth factors and cytokines. Inflammatory cells infiltrate the ligament remnants [r6]." },
      { phase: "Epiligamentous repair", timing: "3–8 weeks", description: "A synovial layer containing α-smooth-muscle-actin cells forms over the stumps (resynovialisation) instead of a bridging scar [r6]." },
      { phase: "Proliferation & neovascularisation", timing: "8–20 weeks", description: "Cell density and blood vessels increase within the remnants, but tissue never bridges the femoral and tibial ends [r6]." },
      { phase: "Remodelling / graft ligamentisation", timing: "5 months to >1 year", description: "The remnants remodel or are resorbed. After reconstruction, the tendon graft undergoes necrosis, revascularisation and remodelling toward a ligament-like tissue ('ligamentisation'). The timeframe of this process in humans is uncertain [r13]." }
    ],
    systems: [
      { system: "Nervous system", effect: "Loss of ACL mechanoreceptor input and joint effusion alter spinal reflex excitability (AMI) [r7]. Chronic ACL deficiency changes brain activation patterns in sensorimotor areas. This supports treating ACL injury as a neurophysiological dysfunction as well as a mechanical one [r8]." },
      { system: "Immune / inflammatory", effect: "Haemarthrosis and synovitis raise intra-articular cytokines and degradative enzymes. These stress chondrocytes and initiate post-traumatic osteoarthritis pathways [r19]." },
      { system: "Musculoskeletal chain", effect: "Gait and landing adapt to avoid quadriceps load. Movement shifts toward the hip and ankle and to the uninjured limb. Limb-symmetry deficits persist long after pain resolves." },
      { system: "Psychological", effect: "Fear of re-injury, reduced confidence and threatened athletic identity are common. They predict failure to return to the pre-injury level of sport [r16,r17]." },
      { system: "Long-term joint health", effect: "About 50% of people develop radiographic knee osteoarthritis 10–20 years after an ACL or meniscal injury, whether or not they have surgery [r19]." }
    ]
  },

  grading: {
    system: "Anatomical sprain grade (with instrumented / clinical laxity)",
    grades: [
      { grade: "Grade I", description: "Microscopic fibre damage; no increase in anterior laxity; firm Lachman end-feel.", prognosis: "Rapid recovery with rehabilitation" },
      { grade: "Grade II (partial tear)", description: "Some fibres torn, sometimes one bundle. Laxity is increased but the end-feel stays firm. Partial tears may progress to complete with further instability.", prognosis: "Often managed conservatively; monitor for functional instability" },
      { grade: "Grade III (complete rupture)", description: "Complete loss of continuity. Laxity is increased with a soft or absent Lachman end-feel, and the pivot shift is positive.", prognosis: "Rehab-first or reconstruction pathway depending on instability, sport and patient goals" }
    ]
  },

  timeframes: {
    summary: "The native ACL does not heal across the gap. Recovery reflects resolution of effusion and AMI, restoration of strength and neuromuscular control, and (after reconstruction) graft incorporation. Time is necessary but never sufficient for progression.",
    healing: [
      { phase: "Inflammation & haemarthrosis", startDay: 0, endDay: 21, description: "Bleeding, effusion and inflammatory cell infiltrate; quadriceps inhibition is greatest" },
      { phase: "Epiligamentous repair", startDay: 21, endDay: 56, description: "Synovial covering forms over the stumps; no bridging" },
      { phase: "Proliferation", startDay: 56, endDay: 140, description: "Neovascularisation and increased cellularity of remnants (or early graft revascularisation after reconstruction)" },
      { phase: "Remodelling / ligamentisation", startDay: 140, endDay: 540, description: "Remnant or graft remodelling; graft maturation continues beyond 12 months" }
    ],
    milestones: [
      { label: "Full extension, quiet knee", day: 14, note: "Priority in the first 2 weeks after injury or surgery" },
      { label: "Normal gait without aids", day: 28 },
      { label: "Start running", day: 90, note: "Once criteria are met (e.g. no effusion, ~70–80% quadriceps symmetry)" },
      { label: "Change of direction / agility", day: 150 },
      { label: "Return to pivoting sport (earliest)", day: 270, note: "≥9 months post-reconstruction and criteria passed [r14]" }
    ],
    returnToSport: "9–12+ months after reconstruction; it is criteria-based rather than time-based. Re-injury risk falls by about 51% for each month RTS is delayed up to 9 months [r14]."
  },

  clinicalPresentation: {
    symptoms: [
      "Felt or heard a 'pop' at the moment of injury",
      "Immediate pain and inability to continue playing",
      "Rapid swelling within 2–12 hours (haemarthrosis)",
      "Episodes of the knee 'giving way' during pivoting once acute pain settles",
      "Difficulty fully straightening the knee in the early phase"
    ],
    signs: [
      "Moderate–large effusion (positive sweep or patellar tap)",
      "Loss of terminal extension and reduced flexion",
      "Quadriceps lag on straight-leg raise",
      "Increased anterior tibial translation with soft end-feel on Lachman",
      "Antalgic, stiff-knee gait with reduced knee flexion in loading response"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: non-contact deceleration, cutting or landing; a contact valgus blow; or hyperextension",
      "Audible 'pop', immediate inability to continue, and swelling within hours (suggests haemarthrosis)",
      "Locking (possible displaced meniscal tear) versus giving way (instability)",
      "Previous knee injuries on either side; family history of ACL injury",
      "Sport, level, position and season timing; work demands; patient goals and preference regarding surgery",
      "Psychological readiness and fear of re-injury"
    ],
    observation: ["Effusion and loss of quadriceps definition", "Gait pattern: reduced knee flexion and quadriceps-avoidance", "Inability to fully extend (consider mechanical block)"],
    palpation: ["Joint-line tenderness (associated meniscal injury)", "MCL tenderness (combined injury)", "Effusion grading with the stroke test"],
    rangeOfMotion: ["Measure extension including hyperextension relative to the other side", "Flexion often limited by effusion early", "A springy block to extension suggests a displaced meniscal fragment or a cyclops lesion post-operatively"],
    strength: ["Quadriceps lag and voluntary activation (straight-leg raise, superior patellar glide)", "Isometric or isokinetic quadriceps and hamstring limb symmetry index (LSI) once the knee is calm", "Hip abductor and external rotator strength"],
    neuro: [],
    functional: ["Single-leg squat and step-down quality (dynamic valgus)", "Hop test battery (single, triple, crossover, 6 m timed) once criteria are met", "Drop vertical jump or landing assessment for movement quality"],
    specialTests: [
      { name: "Lachman test", purpose: "Anterior tibial translation at 20–30° knee flexion", procedure: "Patient supine, knee in 20–30° flexion. Stabilise the femur with one hand and translate the proximal tibia anteriorly with the other.", positive: "Increased anterior translation compared with the other side and/or a soft or absent end-point.", sensitivity: "85% (95% CI 83–87)", specificity: "94% (95% CI 92–95)", refs: ["r9"] },
      { name: "Pivot shift test", purpose: "Anterolateral rotatory instability", procedure: "From knee extension, apply valgus and internal rotation to the tibia while flexing the knee.", positive: "The subluxed lateral tibial plateau reduces with a clunk at about 20–40° of flexion.", sensitivity: "24% (95% CI 21–27)", specificity: "98% (95% CI 96–99)", refs: ["r9"] },
      { name: "Anterior drawer test", purpose: "Anterior tibial translation at 90° flexion", procedure: "Patient supine with knee flexed to 90° and foot stabilised. Draw the tibia anteriorly.", positive: "Increased anterior translation compared with the other side.", sensitivity: "92% (chronic)", specificity: "91% (chronic); inaccurate in acute injury", refs: ["r9"] },
      { name: "Lever sign (Lelli test)", purpose: "ACL integrity when guarding limits other tests", procedure: "Patient supine. Place a fist under the proximal calf and press down on the distal quadriceps.", positive: "The heel fails to rise off the couch (the tibia is not lifted by an intact ACL).", refs: [] }
    ],
    clinicalRules: [{ name: "Ottawa knee rules", description: "Use to decide on radiographs to exclude fracture in acute knee trauma, e.g. a Segond avulsion fracture or tibial spine avulsion in adolescents." }],
    outcomeMeasures: [
      { name: "KOOS (Knee injury and Osteoarthritis Outcome Score)", use: "Pain, symptoms, ADL, sport and quality of life; primary outcome in the KANON trial [r10]" },
      { name: "IKDC Subjective Knee Form", use: "Knee-specific function across the rehab course" },
      { name: "ACL-RSI (Return to Sport after Injury) scale", use: "Psychological readiness to return to sport [r16]" },
      { name: "Tegner activity scale", use: "Activity level before and after injury" }
    ],
    imaging: [
      { modality: "Plain radiograph", indication: "When the Ottawa knee rules are positive or a fracture is suspected", findings: "Segond fracture (lateral capsular avulsion, highly specific for ACL rupture); tibial spine avulsion in adolescents" },
      { modality: "MRI", indication: "Confirm the diagnosis and stage associated injuries to guide management", findings: "Discontinuous ACL fibres; lateral compartment bone bruises; meniscal tears including ramp lesions; chondral injury; MCL/PLC injury" }
    ]
  },

  differentials: [
    { name: "Lateral patellar dislocation", id: "patellar-dislocation", distinguishing: "Also causes a pivot-and-haemarthrosis presentation. Look for medial patellar tenderness (MPFL), a positive apprehension test and an intact Lachman." },
    { name: "Meniscal tear", id: "meniscal-tear", distinguishing: "Twisting injury with joint-line tenderness and locking or catching. Swelling is often delayed over 24 h, and Lachman is negative if isolated." },
    { name: "MCL sprain", id: "mcl-sprain", distinguishing: "Valgus mechanism with medial pain and tenderness. Valgus stress laxity at 30°. Usually little effusion if isolated." },
    { name: "PCL injury", id: "pcl-injury", distinguishing: "Dashboard or fall on a flexed knee. Posterior sag and a positive posterior drawer. A false-positive anterior drawer can occur from the sagged position." },
    { name: "Tibial plateau fracture", id: "tibial-plateau-fracture", distinguishing: "Higher-energy or older patient, unable to weight-bear, positive Ottawa rules. Lipohaemarthrosis on imaging." },
    { name: "Posterolateral corner injury", id: "posterolateral-corner-injury", distinguishing: "Varus or hyperextension mechanism. Dial test positive and varus laxity at 30°. Often combined with a cruciate injury." }
  ],
  redFlags: [
    "Absent or reduced distal pulses, a cold foot or a gross deformity: suspect knee dislocation with popliteal artery injury. Refer to emergency immediately.",
    "A knee locked in flexion that cannot be extended: suspect a displaced bucket-handle meniscal tear. Arrange urgent orthopaedic review.",
    "Inability to perform a straight-leg raise against gravity with a palpable gap: suspect extensor mechanism rupture.",
    "Bony tenderness or inability to weight-bear 4 steps (Ottawa knee rules): arrange radiographs.",
    "After surgery, calf pain, swelling or breathlessness (DVT/PE), or fever with a hot, increasingly painful knee (septic arthritis): arrange urgent medical review."
  ],

  management: {
    principles: "Use shared decision-making between two evidence-based pathways [r11]. The first is rehabilitation first, with optional delayed reconstruction if functional instability persists. The second is early reconstruction followed by rehabilitation, ideally after a pre-operative phase that restores a quiet knee, full extension and quadriceps control. In young active adults, rehab-first and early reconstruction gave similar KOOS outcomes at two years, and about 60% of the rehab-first group avoided surgery [r10]. Reconstruction is generally favoured for people who want to return to high-level pivoting sport, who have recurrent giving way despite good rehabilitation, or who have a repairable meniscal tear. Every pathway needs a long, criteria-based rehabilitation program [r12].",
    medical: [
      { name: "ACL reconstruction (hamstring, patellar tendon or quadriceps tendon graft)", description: "Arthroscopic replacement of the ACL with an autograft (or allograft). Indicated for persistent functional instability, high-level pivoting sport, or repairable meniscal injury. Early surgery was not superior to rehab with optional delayed surgery at two years [r10].", evidence: "limited", recommendation: "consider", refs: ["r10", "r11"] },
      { name: "Analgesia and short-term anti-inflammatory medication", description: "Simple analgesia and short NSAID courses to control pain and effusion in the acute phase. They may help limit inflammation-driven AMI [r7].", evidence: "limited", recommendation: "consider", refs: ["r7"] },
      { name: "Aspiration of a tense haemarthrosis", description: "Performed by a doctor for a very tense, painful effusion that is limiting quadriceps activation. It reduces pain and inhibition.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Hinged knee brace", description: "Short-term use when a concomitant MCL injury or meniscal repair needs protection, per surgeon protocol. There is no routine benefit for an isolated ACL reconstruction.", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    physio: [
      { name: "Structured, criteria-based progressive exercise therapy", description: "Combined strength and neuromuscular training progressed by objective criteria rather than time, continued for 9–12 months after reconstruction or as first-line treatment [r11,r12].", evidence: "moderate", recommendation: "recommended", refs: ["r11", "r12"] },
      { name: "Pre-operative rehabilitation (prehabilitation)", description: "Restore full extension, resolve effusion and build quadriceps strength and normal gait before surgery. Pre-operative function predicts post-operative outcome [r12].", evidence: "moderate", recommendation: "recommended", refs: ["r12"] },
      { name: "Open and closed kinetic chain quadriceps strengthening", description: "Closed-chain from day 1. Open-chain knee extension is introduced within a restricted range and progressed to full range and heavy loading later, guided by criteria rather than the calendar alone (clinical convention; the guideline abstract names the topic without stating a conclusion).", evidence: "limited", recommendation: "recommended", refs: ["r12"] },
      { name: "Neuromuscular electrical stimulation (NMES) and strategies for AMI", description: "Use NMES alongside exercise. Cryotherapy and effusion control may help disinhibit the quadriceps early [r7]; the guideline reviewed electrostimulation without a conclusion in its abstract [r12].", evidence: "limited", recommendation: "consider", refs: ["r7", "r12"] },
      { name: "Cryotherapy", description: "Short-term relief of pain and effusion; may help overcome quadriceps inhibition early [r7]. Long-term benefit is unclear.", evidence: "limited", recommendation: "consider", refs: ["r7"] },
      { name: "Neuromuscular injury-prevention training", description: "Landing, cutting, balance and strength programs integrated into training, including after RTS (clinical convention). In athletes generally they roughly halve ACL injury risk [r20].", evidence: "strong", recommendation: "recommended", refs: ["r20"] },
      { name: "Psychological readiness and education", description: "Screen with the ACL-RSI and address fear of re-injury with graded exposure and goal setting. Frame RTS as a continuum [r15,r16].", evidence: "limited", recommendation: "recommended", refs: ["r15", "r16"] }
    ],
    education: [
      "The ACL does not heal back together, but many people regain a stable, functional knee with good rehabilitation, with or without surgery.",
      "Surgery is a choice, not an emergency. Both pathways can lead to good outcomes; the decision depends on your sport, your goals and whether your knee keeps giving way.",
      "Rehab after reconstruction takes at least 9 months. Returning earlier or before passing tests greatly increases the risk of another injury.",
      "Getting the knee fully straight and the quadriceps working in the first weeks is the most important early job.",
      "Long-term knee health depends on strength, staying active, healthy body weight and avoiding re-injury."
    ]
  },

  rehab: {
    overview: "Progression is criteria-based, following the KNGF guideline phases: a pre-operative or acute phase, then impairment-based, sport-specific and return-to-play phases [r12]. Each stage below gives typical post-reconstruction timeframes. For the rehab-first pathway use the same criteria, usually progressing faster through stages 1–2. A graft donor site, meniscal repair or concurrent ligament surgery may add restrictions. Always confirm the surgeon's protocol.",
    stages: [
      {
        name: "Calm the knee & restore extension",
        timeframe: "Weeks 0–2 (and pre-operative)",
        goals: ["Full passive extension equal to the other side", "Minimal effusion", "Active quadriceps contraction with no lag", "Normal gait with or without crutches"],
        precautions: ["Avoid prolonged pillow under the knee (flexion contracture)", "Respect meniscal-repair or graft restrictions", "Monitor for DVT and infection after surgery"],
        exercises: [
          { name: "Quadriceps sets with towel under heel", dosage: "10 × 10 s holds, 3–4 times daily", cues: "Push the back of the knee down and lift the heel slightly", figure: { pose: "ex-quad-set", view: "lateral", props: ["mat"] } },
          { name: "Heel slides", dosage: "2–3 × 15, twice daily", cues: "Slide slowly into flexion within comfort; return to full extension", figure: { pose: "ex-heel-slide", view: "lateral", props: ["mat"] } },
          { name: "Straight-leg raise", dosage: "3 × 10 once there is no lag", cues: "Lock the knee straight first, then lift", figure: { pose: "ex-straight-leg-raise", view: "lateral", props: ["mat"] } },
          { name: "Prone hangs / extension stretch", dosage: "3 × 2–5 min daily if extension is lacking", cues: "Let gravity straighten the knee" },
          { name: "Double-leg calf raise", dosage: "3 × 15", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "NMES-assisted quadriceps contraction", dosage: "10–15 contractions, daily", cues: "Contract voluntarily with the stimulation" }
        ],
        progressionCriteria: ["Full extension", "Effusion grade ≤ trace on stroke test", "Straight-leg raise without lag", "Pain ≤ 3/10 with daily activities"]
      },
      {
        name: "Strength & neuromuscular control",
        timeframe: "Weeks 2–12",
        goals: ["Restore quadriceps and hamstring strength", "Single-leg control without dynamic valgus", "Full knee range of motion", "Normal stair and squat mechanics"],
        precautions: ["Open-chain knee extension only within a protected range agreed with the surgeon, with the range progressed per protocol [r12]", "Increase load no faster than effusion allows (soreness rules)"],
        exercises: [
          { name: "Squat (to box, progressing depth and load)", dosage: "3–4 × 8–12, 3×/week", cues: "Knees over toes, weight through the whole foot", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Seated knee extension (restricted range)", dosage: "3 × 10–15, slow tempo", cues: "Move within the range the surgeon's protocol allows (for example 90° to 45°, a common protocol range; clinical convention) and stop; progress range over time", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Step-ups and step-downs", dosage: "3 × 10 each side", cues: "Keep the pelvis level and the knee tracking over the second toe", figure: { pose: "ex-step-down", view: "anterior", props: ["step"] } },
          { name: "Romanian deadlift / hamstring bridge", dosage: "3 × 8–10", cues: "Hinge at the hips with a long spine", figure: { pose: "ex-rdl", view: "lateral", props: ["dumbbell"] } },
          { name: "Single-leg balance with perturbations", dosage: "3 × 30–45 s", cues: "Soft knee, quiet trunk", figure: { pose: "ex-single-leg-balance", view: "anterior" } }
        ],
        progressionCriteria: ["Quadriceps LSI ≥ 70–80%", "No effusion after loading sessions", "Single-leg squat to 60° without valgus collapse", "Full, pain-free range of motion"]
      },
      {
        name: "Power, running & landing",
        timeframe: "Months 3–6",
        goals: ["Return to running", "Bilateral then unilateral landing control", "Develop rate of force development", "Begin linear agility"],
        precautions: ["Progress running volume gradually (walk–run program)", "Avoid uncontrolled pivoting and contact"],
        exercises: [
          { name: "Split squat and Bulgarian split squat (heavy)", dosage: "4 × 6–8", figure: { pose: "ex-split-squat", view: "lateral", props: ["dumbbell"] } },
          { name: "Single-leg squat", dosage: "3 × 8 each side", cues: "Hip back, knee over foot", figure: { pose: "ex-single-leg-squat", view: "anterior" } },
          { name: "Nordic hamstring lowering", dosage: "3 × 5–8, twice a week", figure: { pose: "ex-nordic", view: "lateral", props: ["mat"] } },
          { name: "Jump-squat and drop landing drills", dosage: "3–4 × 5, full recovery", cues: "Land quietly with hips and knees bent", figure: { pose: "ex-jump-squat", view: "lateral" } },
          { name: "Single-leg hop progressions (forward, lateral)", dosage: "3 × 5 each direction", cues: "Stick the landing for 2 s", figure: { pose: "ex-hop", view: "lateral" } }
        ],
        progressionCriteria: ["Quadriceps and hamstring LSI ≥ 80–90%", "Hop test LSI ≥ 80%", "Pain-free running for 20–30 min", "Good landing mechanics on video analysis"]
      },
      {
        name: "Return to sport & performance",
        timeframe: "Months 6–12+",
        goals: ["Sport-specific change of direction and reactive agility", "Graded return to training then competition", "Psychological readiness", "Ongoing injury-prevention program"],
        precautions: ["Avoid return to competitive pivoting sport before 9 months post-reconstruction (reinjury fell with each month of delay up to 9 months [r14])", "Monitor workload as training volume increases"],
        exercises: [
          { name: "Planned then unplanned cutting drills", dosage: "2–3 sessions/week, progressing speed and angle", cues: "Lower the centre of mass and keep the knee over the foot", figure: { pose: "cut-plant", view: "anterior" } },
          { name: "Reactive agility and decision-making drills", dosage: "Within team training", cues: "Respond to a ball or opponent cue" },
          { name: "Heavy strength maintenance (squat, split squat, hamstrings)", dosage: "2×/week, 3–5 × 3–6 heavy" },
          { name: "Neuromuscular warm-up (e.g. FIFA 11+ style)", dosage: "Before every session, indefinitely [r20]" }
        ],
        progressionCriteria: ["Quadriceps and hamstring LSI ≥ 90%", "Hop test battery LSI ≥ 90%", "Patient-reported knee function > 90% (e.g. KOS-ADL, global rating) [r14]", "ACL-RSI indicates psychological readiness [r16]", "Completion of full, unrestricted team training"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "At least 9 months since reconstruction [r14]",
      "Quadriceps strength limb symmetry ≥ 90% [r14]",
      "Hop test battery (single, triple, crossover, 6 m timed) ≥ 90% symmetry [r14]",
      "Self-reported knee function > 90% (KOS-ADL, global rating) [r14]",
      "Good movement quality during landing and cutting [r12]",
      "Psychological readiness (e.g. ACL-RSI) and a shared decision with the athlete, coach and surgeon [r15,r16]"
    ],
    tests: ["Isokinetic or hand-held dynamometry quadriceps/hamstring LSI", "Single, triple, crossover and 6 m timed hop tests", "Drop vertical jump / landing error scoring", "ACL-RSI questionnaire"]
  },
  prognosis: "After reconstruction, 81% of people return to some sport, but only 65% return to their pre-injury level and 55% return to competitive sport [r17]. Second ACL injuries (graft or contralateral) occur in about 15% overall and in about 23% of athletes under 25 who return to sport. Most of these occur early after return [r18]. Delaying return until 9 months and better quadriceps symmetry reduced knee reinjury; reinjury occurred in 38.2% of those who failed the RTS criteria versus 5.6% of those who passed, although that difference was borderline (p=0.075) [r14]. About half of people develop knee osteoarthritis within 10–20 years, and surgery does not appear to prevent this [r19].",
  prevention: [
    "Neuromuscular training programs (landing, cutting, balance, strength, plyometrics) reduce all ACL injuries by about 50% and non-contact ACL injuries in females by about 67% [r20].",
    "Coach landing with hip and knee flexion and avoidance of dynamic valgus ('knee over toe') [r3,r4].",
    "Integrate the program into regular warm-ups (≥2–3 times per week) and continue it through the season."
  ],
  clinicalPearls: [
    "A tense effusion within hours of a non-contact pivot or landing is an ACL rupture until proven otherwise. Examine with Lachman early, before guarding sets in.",
    "A negative pivot shift in the clinic does not exclude ACL rupture (sensitivity ~24%) because guarding stops the shift. A positive one almost confirms it [r9].",
    "Treat loss of extension as an emergency of rehab. A few degrees lost early is hard to win back and drives quadriceps weakness and patellofemoral pain.",
    "Quadriceps weakness is the hallmark deficit. Measure it objectively and repeatedly; 'looks strong' is not a test.",
    "Time is not a criterion. Use 9 months as the minimum and objective tests as the gate [r14].",
    "Ask about fear. A low ACL-RSI score is a common, modifiable reason athletes do not return [r16,r17]."
  ],
  related: ["mcl-sprain", "meniscal-tear", "pcl-injury", "patellar-dislocation", "posterolateral-corner-injury", "articular-cartilage-defect-knee"],

  references: [
    { id: "r1", citation: "Montalvo AM, Schneider DK, Yut L, et al. \"What's my risk of sustaining an ACL injury while playing sports?\" A systematic review with meta-analysis. Br J Sports Med. 2019;53(16):1003-12.", pmid: "29514822", doi: "10.1136/bjsports-2016-096274", type: "meta-analysis", year: 2019 },
    { id: "r2", citation: "Boden BP, Dean GS, Feagin JA, et al. Mechanisms of anterior cruciate ligament injury. Orthopedics. 2000;23(6):573-8.", pmid: "10875418", doi: "10.3928/0147-7447-20000601-15", type: "cross-sectional", year: 2000 },
    { id: "r3", citation: "Koga H, Nakamae A, Shima Y, et al. Mechanisms for noncontact anterior cruciate ligament injuries: knee joint kinematics in 10 injury situations from female team handball and basketball. Am J Sports Med. 2010;38(11):2218-25.", pmid: "20595545", doi: "10.1177/0363546510373570", type: "biomechanical", year: 2010 },
    { id: "r4", citation: "Hewett TE, Myer GD, Ford KR, et al. Biomechanical measures of neuromuscular control and valgus loading of the knee predict anterior cruciate ligament injury risk in female athletes: a prospective study. Am J Sports Med. 2005;33(4):492-501.", pmid: "15722287", doi: "10.1177/0363546504269591", type: "cohort", year: 2005 },
    { id: "r5", citation: "Kobayashi H, Kanamura T, Koshida S, et al. Mechanisms of the anterior cruciate ligament injury in sports activities: a twenty-year clinical research of 1,700 athletes. J Sports Sci Med. 2010;9(4):669-75.", pmid: "24149795", type: "cross-sectional", year: 2010 },
    { id: "r6", citation: "Murray MM, Martin SD, Martin TL, et al. Histological changes in the human anterior cruciate ligament after rupture. J Bone Joint Surg Am. 2000;82(10):1387-97.", pmid: "11057466", doi: "10.2106/00004623-200010000-00004", type: "basic-science", year: 2000 },
    { id: "r7", citation: "Rice DA, McNair PJ. Quadriceps arthrogenic muscle inhibition: neural mechanisms and treatment perspectives. Semin Arthritis Rheum. 2010;40(3):250-66.", pmid: "19954822", doi: "10.1016/j.semarthrit.2009.10.001", type: "narrative-review", year: 2010 },
    { id: "r8", citation: "Kapreli E, Athanasopoulos S, Gliatis J, et al. Anterior cruciate ligament deficiency causes brain plasticity: a functional MRI study. Am J Sports Med. 2009;37(12):2419-26.", pmid: "19940314", doi: "10.1177/0363546509343201", type: "case-control", year: 2009 },
    { id: "r9", citation: "Benjaminse A, Gokeler A, van der Schans CP. Clinical diagnosis of an anterior cruciate ligament rupture: a meta-analysis. J Orthop Sports Phys Ther. 2006;36(5):267-88.", pmid: "16715828", doi: "10.2519/jospt.2006.2011", type: "meta-analysis", year: 2006 },
    { id: "r10", citation: "Frobell RB, Roos EM, Roos HP, et al. A randomized trial of treatment for acute anterior cruciate ligament tears. N Engl J Med. 2010;363(4):331-42.", pmid: "20660401", doi: "10.1056/NEJMoa0907797", type: "rct", year: 2010 },
    { id: "r11", citation: "Filbay SR, Grindem H. Evidence-based recommendations for the management of anterior cruciate ligament (ACL) rupture. Best Pract Res Clin Rheumatol. 2019;33(1):33-47.", pmid: "31431274", doi: "10.1016/j.berh.2019.01.018", type: "narrative-review", year: 2019 },
    { id: "r12", citation: "van Melick N, van Cingel RE, Brooijmans F, et al. Evidence-based clinical practice update: practice guidelines for anterior cruciate ligament rehabilitation based on a systematic review and multidisciplinary consensus. Br J Sports Med. 2016;50(24):1506-15.", pmid: "27539507", doi: "10.1136/bjsports-2015-095898", type: "clinical-practice-guideline", year: 2016 },
    { id: "r13", citation: "Claes S, Verdonk P, Forsyth R, et al. The \"ligamentization\" process in anterior cruciate ligament reconstruction: what happens to the human graft? A systematic review of the literature. Am J Sports Med. 2011;39(11):2476-83.", pmid: "21515806", doi: "10.1177/0363546511402662", type: "systematic-review", year: 2011 },
    { id: "r14", citation: "Grindem H, Snyder-Mackler L, Moksnes H, et al. Simple decision rules can reduce reinjury risk by 84% after ACL reconstruction: the Delaware-Oslo ACL cohort study. Br J Sports Med. 2016;50(13):804-8.", pmid: "27162233", doi: "10.1136/bjsports-2016-096031", type: "cohort", year: 2016 },
    { id: "r15", citation: "Ardern CL, Glasgow P, Schneiders A, et al. 2016 Consensus statement on return to sport from the First World Congress in Sports Physical Therapy, Bern. Br J Sports Med. 2016;50(14):853-64.", pmid: "27226389", doi: "10.1136/bjsports-2016-096278", type: "consensus-statement", year: 2016 },
    { id: "r16", citation: "Webster KE, Feller JA, Lambros C. Development and preliminary validation of a scale to measure the psychological impact of returning to sport following anterior cruciate ligament reconstruction surgery. Phys Ther Sport. 2008;9(1):9-15.", pmid: "19083699", doi: "10.1016/j.ptsp.2007.09.003", type: "cohort", year: 2008 },
    { id: "r17", citation: "Ardern CL, Taylor NF, Feller JA, et al. Fifty-five per cent return to competitive sport following anterior cruciate ligament reconstruction surgery: an updated systematic review and meta-analysis including aspects of physical functioning and contextual factors. Br J Sports Med. 2014;48(21):1543-52.", pmid: "25157180", doi: "10.1136/bjsports-2013-093398", type: "meta-analysis", year: 2014 },
    { id: "r18", citation: "Wiggins AJ, Grandhi RK, Schneider DK, et al. Risk of secondary injury in younger athletes after anterior cruciate ligament reconstruction: a systematic review and meta-analysis. Am J Sports Med. 2016;44(7):1861-76.", pmid: "26772611", doi: "10.1177/0363546515621554", type: "meta-analysis", year: 2016 },
    { id: "r19", citation: "Lohmander LS, Englund PM, Dahl LL, et al. The long-term consequence of anterior cruciate ligament and meniscus injuries: osteoarthritis. Am J Sports Med. 2007;35(10):1756-69.", pmid: "17761605", doi: "10.1177/0363546507307396", type: "narrative-review", year: 2007 },
    { id: "r20", citation: "Webster KE, Hewett TE. Meta-analysis of meta-analyses of anterior cruciate ligament injury reduction training programs. J Orthop Res. 2018;36(10):2696-708.", pmid: "29737024", doi: "10.1002/jor.24043", type: "meta-analysis", year: 2018 }
  ],

  animation: {
    title: "How a non-contact ACL rupture happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "anterior", environment: "court",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-contact", root: { x: -90 } },
          { t: 1.3, pose: "cut-plant", root: { x: -10 } },
          { t: 2.2, pose: "valgus-collapse", joints: { kneeR: 14, hipR: -10, trunk: 10 }, root: { x: 0 }, ease: "in" },
          { t: 3.2, pose: "valgus-collapse", joints: { kneeR: 18, hipR: -12, trunk: 12 }, root: { x: 2 } },
          { t: 4.4, pose: "squat", joints: { kneeR: 20 }, root: { x: 8 } },
          { t: 5.6, pose: "fall-sideways", root: { x: 12 } }
        ],
        props: [{ id: "ball", type: "ball-basketball", attach: "handL" }],
        forces: [
          { t: [2.0, 3.6], at: "kneeR", dir: "medial", label: "Valgus collapse" },
          { t: [2.1, 3.6], at: "shinR", dir: "toward-viewer", label: "Anterior tibial shear" },
          { t: [1.9, 3.0], at: "footR", dir: "up", label: "Ground force ≈ 3 × body weight" }
        ],
        highlights: [{ t: [2.2, 6], at: "kneeR" }],
        impacts: [{ t: 2.5, at: "kneeR" }],
        slowmo: [{ t: [1.8, 3.0], rate: 0.3 }],
        captions: [
          { t: 0, text: "A basketball player decelerates hard to side-step off the right foot." },
          { t: 1.3, text: "The foot plants ahead of the body with the knee only slightly bent." },
          { t: 2.0, text: "Within ~40 ms the knee collapses into valgus as the tibia rotates internally." },
          { t: 3.0, text: "Quadriceps pull and ground force shear the tibia forward, and the ACL fails." },
          { t: 4.3, text: "A 'pop', the knee gives way, and the athlete goes down." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "kneeR",
        captions: [{ t: 0, text: "Zooming into the right knee, viewed from the front with the patella reflected." }]
      },
      {
        type: "closeup", label: "Inside the knee", duration: 10, scene: "knee-anterior",
        actions: [
          { t: 0, do: "highlight", target: "acl" },
          { t: 0.3, do: "label", target: "acl", text: "ACL: restrains anterior tibial translation" },
          { t: 1.0, do: "arrow", at: "lateralTibialPlateau", dir: "anterior", label: "Anterior tibial shear" },
          { t: 1.0, do: "arrow", at: "jointLineLateral", dir: "medial", label: "Valgus" },
          { t: 1.2, do: "stretch", target: "acl", amount: 0.35, dur: 1.4 },
          { t: 1.4, do: "stretch", target: "mcl", amount: 0.2, dur: 1.2 },
          { t: 2.7, do: "tear", target: "acl", grade: 3, at: 0.5 },
          { t: 2.7, do: "impact", at: "jointCentre" },
          { t: 3.2, do: "bruise", target: "femur", at: "lateralFemoralCondyle" },
          { t: 3.2, do: "bruise", target: "tibia", at: "posterolateralTibialPlateau" },
          { t: 3.6, do: "label", target: "femur", text: "Lateral compartment bone bruise" },
          { t: 4.4, do: "tear", target: "lateralMeniscus", pattern: "longitudinal", at: 0.75 },
          { t: 4.6, do: "label", target: "lateralMeniscus", text: "Associated meniscal tear (common)" },
          { t: 5.4, do: "bleed", target: "jointSpace" },
          { t: 5.6, do: "label", target: "jointSpace", text: "Haemarthrosis" },
          { t: 6.2, do: "swell", target: "capsule", amount: 0.5 },
          { t: 7.2, do: "camera", at: "aclTibialAttachment", zoom: 1.6, dur: 1 },
          { t: 9.0, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The ACL runs from the lateral femoral condyle, inside the notch, to the front of the tibial plateau." },
          { t: 1.1, text: "Valgus, internal rotation and anterior shear load the ACL beyond its capacity." },
          { t: 2.6, text: "Fibres fail in mid-substance: a complete (grade III) rupture with frayed, recoiling ends." },
          { t: 3.3, text: "As the tibia subluxes, the femur and tibia impact laterally, causing a 'kissing' bone bruise." },
          { t: 4.4, text: "Meniscal and MCL injuries often accompany the rupture." },
          { t: 5.4, text: "Torn vessels bleed into the joint, and a tense haemarthrosis develops within hours." },
          { t: 7.2, text: "Synovial fluid and a synovial cap over each stump stop the ends bridging, so the ACL does not heal by itself." }
        ]
      },
      {
        type: "micro", label: "Cellular response", duration: 10, tissue: "ligament", variant: "intra-articular",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "loaded" }, { t: 2.0, stage: "overload" }, { t: 3.0, stage: "failure" },
          { t: 4.0, stage: "haemorrhage" }, { t: 5.3, stage: "inflammation" }, { t: 6.8, stage: "proliferation" }, { t: 8.4, stage: "remodelling" }
        ],
        timeLabels: [{ t: 5.3, text: "Weeks 0–3" }, { t: 6.8, text: "Weeks 3–20" }, { t: 8.4, text: "Months 5+" }],
        captions: [
          { t: 0, text: "Healthy ligament: crimped type I collagen fibres aligned along the line of load." },
          { t: 1.0, text: "Under load the crimp straightens and the fibres stretch elastically." },
          { t: 2.0, text: "Beyond the elastic range, fibrils slide and begin to fail." },
          { t: 3.0, text: "Sequential fibre failure ends in complete rupture." },
          { t: 4.0, text: "Torn capillaries bleed. Synovial fluid dilutes the clot, so there is no scaffold to heal on." },
          { t: 5.3, text: "Inflammation: neutrophils, then macrophages, clear debris over the first ~3 weeks." },
          { t: 6.8, text: "Cells and new vessels proliferate, but a synovial layer caps each stump and no bridge forms." },
          { t: 8.4, text: "The stumps retract and remodel. Stability must come from muscle control or a reconstructed graft." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "QC" }
};
