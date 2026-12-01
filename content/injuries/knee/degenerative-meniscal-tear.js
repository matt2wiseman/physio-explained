export default {
  id: "degenerative-meniscal-tear",
  name: "Degenerative meniscal tear",
  shortName: "Degenerative meniscal tear",
  aka: ["degenerative meniscus lesion", "DML", "horizontal cleavage tear", "non-traumatic meniscal tear", "attritional meniscal tear", "worn cartilage in the knee"],
  region: "knee",
  tissues: ["meniscus", "cartilage"],
  onset: "gradual",
  mechanismType: ["degenerative", "insidious"],
  populations: ["adults over 35 years", "middle-aged and older adults", "people with early knee osteoarthritis", "workers who kneel and squat"],
  sports: [],
  urgency: "routine",
  summary: "A slowly developing meniscal lesion, usually a horizontal cleavage of the medial posterior horn in people over 35, often an early feature of osteoarthritis. Exercise therapy is first-line, not arthroscopy.",
  keyFacts: [
    { label: "First-line care", value: "Supervised exercise therapy and education for about 12 weeks" },
    { label: "Arthroscopy", value: "Partial meniscectomy is no better than sham surgery or exercise; not first-line" },
    { label: "Imaging", value: "Weight-bearing radiographs if needed; MRI is usually not indicated first-line" },
    { label: "Prevalence", value: "Present on MRI in 19–56% of people aged 50–90; most are asymptomatic" },
    { label: "Peak age", value: "Over 35 years; most common from 50 onwards" },
    { label: "Typical recovery", value: "Gradual improvement over months; trial follow-up to 2 years" }
  ],
  overview: "A degenerative meniscal lesion develops slowly, without significant trauma, in a person older than 35 years; it typically involves a horizontal cleavage of the meniscus, most commonly in the body or posterior horn of the medial meniscus [r1]. Meniscal tears are a common incidental finding on MRI in middle-aged and older adults and frequently do not cause symptoms [r2]. In this age group meniscal damage is better viewed as a feature of early knee osteoarthritis than as an isolated injury [r3].\n\nHigh-quality trials have changed practice. Arthroscopic partial meniscectomy (APM) was no better than sham surgery, including for patients with catching or locking [r4,r5], and was not superior to supervised exercise therapy [r6,r7]. The ESSKA consensus states that APM should not be offered as first-line treatment [r1], and a BMJ Rapid Recommendation advises against arthroscopy for degenerative knee disease [r8]. The physiotherapist therefore leads first-line care: education, progressive exercise therapy and load management.",

  epidemiology: {
    text: "In a population-based MRI study of 991 adults aged 50–90 years, the prevalence of a meniscal tear or destruction ranged from 19% in women aged 50–59 to 56% in men aged 70–90, and 61% of people with a tear had no knee pain, aching or stiffness in the previous month [r2]. Among people with radiographic osteoarthritis, tears were equally common with and without symptoms (63% vs 60%) [r2]. A meta-analysis found strong evidence that age over 60, male sex, work-related kneeling and squatting, and climbing more than 30 flights of stairs a day are risk factors for degenerative tears [r9].",
    riskFactors: {
      intrinsic: [
        "Age over 60 years [r9]",
        "Male sex [r9]",
        "Radiographic knee osteoarthritis and cartilage loss [r2,r3]",
        "Higher body mass and varus alignment, which concentrate load on the medial compartment (body mass is modifiable)",
        "Quadriceps weakness (modifiable)"
      ],
      extrinsic: [
        "Occupational kneeling and squatting [r9]",
        "Climbing more than 30 flights of stairs a day [r9]",
        "Repeated deep loaded flexion (e.g. gardening, tiling, plumbing)"
      ]
    }
  },

  mechanism: {
    summary: "There is no significant injury. With age and cumulative compressive load, the meniscal matrix loses its organisation and strength, so a trivial movement such as rising from a squat with a small twist is enough to complete a tear. Shear stress within the wedge produces a horizontal cleavage, most often in the posterior horn of the medial meniscus, where compressive load in flexion is greatest [r1,r10].",
    sequence: [
      "Years of compressive load, especially in deep flexion, act on a meniscus whose matrix is ageing.",
      "Proteoglycan and water content change, collagen bundles become disorganised and cells decline, reducing the tissue's capacity.",
      "Shear stress between the femoral and tibial surfaces of the wedge starts an intrasubstance horizontal split in the posterior horn.",
      "An everyday movement (rising from a squat, kneeling or turning) completes the cleavage, sometimes with a felt twinge.",
      "Pain develops gradually at the medial joint line, often with intermittent swelling from synovitis.",
      "The meniscus may extrude from the joint margin and lose its load-sharing function, increasing cartilage stress and progressing osteoarthritis [r3]."
    ],
    variants: [
      { name: "Posterior medial root tear", description: "A low-energy radial tear at the posterior root (often a 'pop' while squatting) abolishes hoop function, causes extrusion and accelerates medial compartment degeneration." },
      { name: "Asymptomatic incidental tear", description: "Most degenerative tears found on MRI cause no symptoms; the patient's pain may come from osteoarthritis, synovitis or another source [r2]." },
      { name: "Parameniscal cyst", description: "Synovial fluid tracks through a horizontal cleavage to form a cyst at the joint line, more often laterally." }
    ]
  },

  anatomy: {
    text: "The menisci are wedge-shaped fibrocartilages whose circumferential type I collagen bundles convert compressive load into hoop stress, sharing load across the tibiofemoral joint and protecting the articular cartilage [r10]. Only the peripheral 10–25% is vascularised, so the inner tissue relies on diffusion from synovial fluid. With ageing the matrix changes in composition and cellularity, which reduces its mechanical properties [r10]. The medial meniscus is anchored to the capsule and deep MCL and its posterior horn carries most load in flexion, which explains why degenerative tears cluster there. The anterior and posterior horns and the peripheral rim are innervated; the inner tissue is not.",
    structures: [
      { name: "Medial meniscus posterior horn", role: "Main load-bearing segment in flexion; commonest site of degenerative tears" },
      { name: "Meniscal roots", role: "Anchor the horns so hoop stress can develop; root failure functionally removes the meniscus" },
      { name: "Articular cartilage", role: "Shares load with the meniscus; degenerates alongside it in osteoarthritis [r3]" },
      { name: "Synovium and capsule", role: "Richly innervated; synovitis and effusion are major pain sources in degenerative knees" },
      { name: "Quadriceps", role: "Primary shock absorber and target of exercise therapy" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Degenerative meniscal lesions reflect a mismatch between cumulative load and declining tissue capacity rather than a single overload. The ageing matrix loses its organised collagen network, develops mucoid change and fissures, and becomes less able to resist shear. Horizontal cleavages begin within the substance of the wedge and extend to a free edge; flap, complex and radial components may follow [r1,r10].\n\nMeniscal damage, cartilage loss, bone marrow lesions and synovitis frequently coexist. Damaged menisci tend to extrude and transmit less load, so meniscal pathology is both a consequence and a driver of osteoarthritis: the risk of osteoarthritis rises sharply once the meniscus is damaged [r3]. Because tears are so common in asymptomatic knees, a tear seen on MRI is not necessarily the cause of a patient's pain [r2].",
    structures: [
      { name: "Medial meniscus", effect: "Horizontal cleavage, fraying and maceration of the posterior horn; may extrude beyond the tibial margin" },
      { name: "Articular cartilage", effect: "Coexisting thinning and fibrillation in the same compartment (early osteoarthritis) [r3]" },
      { name: "Subchondral bone", effect: "Bone marrow lesions under overloaded cartilage contribute to pain" },
      { name: "Synovium", effect: "Effusion-synovitis is common; in a trial cohort with meniscal tear and osteoarthritis, 52% had medium or large effusion-synovitis on MRI [r11]" },
      { name: "Meniscal roots", effect: "Posterior root tears cause extrusion and rapid compartment overload" }
    ],
    muscles: [
      { name: "Quadriceps", effect: "Weakness and arthrogenic muscle inhibition from effusion and pain; strength improves with exercise therapy [r6]; effusion and pain also inhibit quadriceps activation [r12]" },
      { name: "Hip abductors", effect: "Weakness increases knee adduction moment and medial compartment load" },
      { name: "Hamstrings and calf", effect: "Guarding and reduced use; contribute to stiffness and altered gait" }
    ],
    cellular: [
      { phase: "Matrix ageing", timing: "Years", description: "Fewer and less active meniscal cells, altered proteoglycan and water content, and disorganised collagen reduce tensile and shear strength [r10]." },
      { phase: "Intrasubstance degeneration", timing: "Months to years", description: "Mucoid degeneration and microfissures develop within the wedge, seen on MRI as increased signal before a surface tear appears." },
      { phase: "Tear and synovitis", timing: "Weeks", description: "Once the cleavage reaches a surface, debris and cytokines provoke synovitis and effusion, which drive pain flares." },
      { phase: "No intrinsic healing", timing: "Persistent", description: "Degenerative tears are largely in poorly vascular, low-cellularity tissue and do not heal; symptoms improve through settling of synovitis and better muscle function rather than tissue repair." }
    ],
    systems: [
      { system: "Nervous system", effect: "Pain arises from synovium, capsule, subchondral bone and innervated meniscal horns. Central sensitisation and pain beliefs influence symptom severity, so MRI findings correlate poorly with pain [r2]." },
      { system: "Immune / inflammatory", effect: "Effusion-synovitis is common in people with meniscal tear and osteoarthritis [r11]; its fluctuation is a plausible explanation for intermittent swelling and pain flares (clinical reasoning)." },
      { system: "Musculoskeletal chain", effect: "Reduced knee flexion and extension moments, weaker hip abductors and avoidance of stairs and squatting further decondition the limb." },
      { system: "Psychological", effect: "Being told the knee has a 'tear' encourages fear of movement and expectation of surgery; reassurance and explanation of normal age-related findings are therapeutic." },
      { system: "Long-term joint health", effect: "Meniscal damage is a marker and driver of incipient osteoarthritis; removing meniscal tissue may add to that risk [r3]." }
    ]
  },

  grading: {
    system: "MRI meniscal signal grade (intrasubstance to surface tear)",
    grades: [
      { grade: "Grade 1", description: "Globular increased signal within the meniscus not reaching an articular surface (intrasubstance degeneration).", prognosis: "Common with ageing; not a tear" },
      { grade: "Grade 2", description: "Linear increased signal within the meniscus not reaching a surface.", prognosis: "Degeneration; not a tear" },
      { grade: "Grade 3", description: "Increased signal reaching an articular surface: a tear (horizontal, flap, radial or complex).", prognosis: "Frequently asymptomatic in older adults; manage according to symptoms, not the image [r2]" },
      { grade: "Root tear / extrusion", description: "Posterior root disruption with meniscal extrusion beyond the tibial margin.", prognosis: "Associated with faster medial compartment degeneration" }
    ]
  },

  timeframes: {
    summary: "There is no tissue-healing timeline: improvement comes from settling synovitis, restoring muscle function and managing load. Expect gradual improvement over months with exercise therapy; trials followed people for 2 years.",
    healing: [
      { phase: "Flare & synovitis settling", startDay: 0, endDay: 28, description: "Pain and effusion settle with load modification and early exercise" },
      { phase: "Neuromuscular adaptation", startDay: 14, endDay: 84, description: "Early gains in function and confidence; quadriceps activation improves" },
      { phase: "Strength & capacity building", startDay: 56, endDay: 365, description: "Muscle hypertrophy and improved load tolerance; outcomes continue to improve to 2 years [r6,r7]" }
    ],
    milestones: [
      { label: "Pain-guided return to walking and daily activity", day: 14 },
      { label: "Strength superior to APM group", day: 90, note: "Thigh strength improved more with exercise than surgery at 3 months [r6]" },
      { label: "Review of exercise response", day: 90, note: "ESSKA uses about 3 months of non-operative care as the threshold before considering APM [r13]" },
      { label: "Outcomes equal to surgery", day: 730, note: "No clinically relevant difference vs APM at 2 years [r6,r7]" }
    ],
    returnToSport: "Most people return to walking, recreational sport and work within weeks, guided by symptoms. Higher-impact or deep-flexion activities return gradually over 3–6 months as strength and effusion allow."
  },

  clinicalPresentation: {
    symptoms: [
      "Gradual onset of medial (less often lateral) knee pain without significant trauma, sometimes after a minor twist or rising from a squat",
      "Pain with squatting, kneeling, stairs and turning",
      "Intermittent swelling and stiffness, especially after activity",
      "Catching or occasional locking sensations (common, and in a sham-controlled trial they did not predict benefit from surgery) [r5]",
      "Night pain or pain at rest during flares"
    ],
    signs: [
      "Medial joint-line tenderness",
      "Small effusion",
      "Pain at end-range flexion; extension usually preserved",
      "Quadriceps weakness and reduced single-leg control",
      "Features of osteoarthritis such as crepitus, bony enlargement or varus alignment"
    ]
  },

  assessment: {
    subjective: [
      "Onset: no or trivial trauma, age over 35, gradual symptoms",
      "Distinguish true locking (cannot extend, needs manoeuvring) from catching or a feeling of instability",
      "Pain pattern: activity-related versus rest and night pain (flare, bone marrow lesion, insufficiency fracture)",
      "Occupational and leisure exposure to kneeling, squatting and stairs",
      "Expectations and beliefs about the 'tear' and surgery; previous MRI reports",
      "General health, body mass, other joint pain and red flags"
    ],
    observation: ["Varus or valgus alignment and gait (lateral thrust)", "Effusion and quadriceps wasting", "Bony enlargement of the joint margins (osteoarthritis)"],
    palpation: ["Medial joint-line tenderness", "Pes anserine and MCL tenderness (differentials)", "Effusion grading with the stroke test", "Joint-line cyst"],
    rangeOfMotion: ["Flexion often painful and limited at end range", "Extension usually full; a springy block suggests a displaced fragment", "Hip range of motion to exclude referred hip pain"],
    strength: ["Quadriceps strength and activation (lag on straight-leg raise)", "Hip abductor strength", "30 s sit-to-stand"],
    neuro: [],
    functional: ["Sit-to-stand and stair climb", "Squat depth and symmetry", "Single-leg stance and step-down control", "40 m fast-paced walk"],
    specialTests: [
      { name: "Joint-line tenderness", purpose: "Localise medial or lateral compartment pain", procedure: "With the knee flexed to about 90°, palpate the joint line from anterior to posterior and compare with the other knee.", positive: "Reproduction of familiar pain at the joint line. Specificity is likely to be lower when osteoarthritis coexists.", sensitivity: "83% (95% CI 73–90)", specificity: "83% (95% CI 61–94)", refs: ["r14"] },
      { name: "McMurray test", purpose: "Provoke pain or a click from the posterior horn", procedure: "Patient supine. Fully flex the knee, rotate the tibia and extend with a varus or valgus stress while palpating the joint line.", positive: "Painful click at the joint line.", sensitivity: "61% (95% CI 45–74)", specificity: "84% (95% CI 69–92)", refs: ["r14"] },
      { name: "Thessaly test (20°)", purpose: "Weight-bearing rotational provocation", procedure: "Patient stands on the affected leg, knee flexed 20°, holding the examiner's hands, and rotates three times each way. Use caution in older adults with poor balance.", positive: "Joint-line pain or catching.", sensitivity: "75% (95% CI 53–89)", specificity: "87% (95% CI 65–96)", refs: ["r14"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "KOOS (Knee injury and Osteoarthritis Outcome Score)", use: "Primary outcome (KOOS4) in exercise vs surgery trials [r6]" },
      { name: "WOMET (Western Ontario Meniscal Evaluation Tool)", use: "Meniscus-specific quality of life; primary outcome in the sham-surgery trial [r4]" },
      { name: "IKDC Subjective Knee Form", use: "Knee function; primary outcome in the ESCAPE trial [r7]" },
      { name: "30 s chair stand and 40 m fast-paced walk", use: "Performance-based function in middle-aged and older adults" }
    ],
    imaging: [
      { modality: "Weight-bearing plain radiographs", indication: "Recommended imaging when imaging is needed: to identify osteoarthritis, alignment, or rare pathology such as tumour or fracture [r1]", findings: "Joint-space narrowing, osteophytes, alignment; often normal early" },
      { modality: "MRI", indication: "Not indicated in the first-line work-up [r1]. Consider for persistent symptoms after non-operative care, suspected insufficiency fracture, true locking or atypical features.", findings: "Horizontal or complex tear of the medial posterior horn, extrusion, root tear, cartilage loss, bone marrow lesions, effusion-synovitis" }
    ]
  },

  differentials: [
    { name: "Knee osteoarthritis", distinguishing: "Often coexists. Age over 45, activity-related pain, short morning stiffness, crepitus and radiographic change; management overlaps." },
    { name: "Traumatic meniscal tear", id: "meniscal-tear", distinguishing: "Younger patient with a clear twisting injury, delayed effusion and mechanical symptoms; repair may be appropriate." },
    { name: "Pes anserine tendinopathy / bursitis", id: "pes-anserine-pain", distinguishing: "Tenderness 2–5 cm below the medial joint line over the pes insertion rather than at the joint line." },
    { name: "Subchondral insufficiency fracture (SIFK)", distinguishing: "Sudden severe medial pain without trauma in an older adult, often with night pain and inability to weight-bear; bone marrow oedema on MRI." },
    { name: "Articular cartilage defect", id: "articular-cartilage-defect-knee", distinguishing: "Activity-related effusion and pain from a focal chondral lesion; MRI distinguishes." },
    { name: "Referred hip pain", distinguishing: "Reduced, painful hip internal rotation reproduces thigh or knee pain; knee examination is unremarkable." }
  ],
  redFlags: [
    "True locked knee (a mechanical block to extension): arrange orthopaedic review; this is uncommon in degenerative tears.",
    "Sudden severe knee pain without trauma, night pain or inability to weight-bear in an older adult: suspect subchondral insufficiency fracture or osteonecrosis. Arrange MRI and medical review; protect weight-bearing.",
    "Hot, red, swollen knee with fever or systemic illness: suspect septic arthritis or crystal arthropathy. Refer for same-day aspiration.",
    "Unremitting night pain, weight loss or a history of cancer: arrange imaging to exclude tumour [r1].",
    "After arthroscopy, calf pain, swelling or breathlessness: suspect DVT or PE and refer urgently. A meta-analysis reported symptomatic DVT in about 4 per 1000 procedures, with pulmonary embolism also reported [r15]."
  ],

  management: {
    principles: "Start with explanation, reassurance and supervised, progressive exercise therapy. Explain that meniscal tears are common, often painless findings with age [r2] and that surgery offers no extra benefit for most people [r4,r6,r7]. APM should not be the first line of treatment [r1], and the BMJ Rapid Recommendation makes a strong recommendation against arthroscopy for degenerative knee disease, including people with catching or other mechanical symptoms; the only possible exception is a true locked knee (cannot fully extend), which needs orthopaedic review [r8]. ESSKA suggests that APM can be considered only after a standardised clinical and radiological evaluation and an unsatisfactory response to about 3 months of non-operative care [r1,r13]. Even then, placebo-controlled data show no added benefit in people with catching, locking or failed conservative care [r5,r16]. Address body weight, activity levels and coexisting osteoarthritis.",
    medical: [
      { name: "Arthroscopic partial meniscectomy as first-line treatment", description: "No better than sham surgery at 12 and 24 months [r4,r16] and not superior to exercise therapy [r6,r7,r17]. Small, short-lived benefit at best, with harms including DVT, pulmonary embolism, infection and death [r15].", evidence: "strong", recommendation: "not-recommended", refs: ["r4", "r16", "r6", "r7", "r15", "r8"] },
      { name: "APM after failed non-operative care", description: "ESSKA allows consideration after about 3 months of unsatisfactory non-operative care with persistent symptoms [r1,r13]. However, the BMJ guideline recommends against it [r8], and sham-controlled data show no extra benefit in those with mechanical symptoms or failed conservative care [r5,r16].", evidence: "conflicting", recommendation: "consider", refs: ["r1", "r13", "r8", "r5", "r16"] },
      { name: "Arthroscopic lavage and debridement", description: "Part of 'arthroscopy for degenerative knee'; no meaningful benefit and recognised harms [r15,r8].", evidence: "strong", recommendation: "not-recommended", refs: ["r15", "r8"] },
      { name: "Simple analgesia and topical or oral NSAIDs", description: "Short courses to manage flares and allow exercise participation; consider comorbidities.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Intra-articular corticosteroid injection", description: "For a painful flare with effusion and synovitis, to settle inflammation and quadriceps inhibition so exercise can progress. A narrative review states it may be effective when inflammation is prominent; it is not specific to meniscal tears [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] }
    ],
    physio: [
      { name: "Supervised progressive exercise therapy", description: "12 weeks of neuromuscular and strength training, 2–3 sessions per week, progressed by pain and effusion response. Equivalent to APM for function at 2 years, with better short-term thigh strength [r6,r7,r17,r18]. The evidence is mainly equivalence trials against surgery; the clinical practice guideline (r18) could not be read beyond its abstract.", evidence: "moderate", recommendation: "recommended", refs: ["r6", "r7", "r17", "r18"] },
      { name: "Education and reassurance", description: "Explain that tears are common age-related findings, that pain is not a measure of damage, and that exercise is the evidence-based first step. Discuss the evidence on surgery honestly [r2,r3]. Support is epidemiological and from a narrative review rather than trials of education itself.", evidence: "limited", recommendation: "recommended", refs: ["r2", "r3"] },
      { name: "Load and activity management", description: "Temporarily reduce deep loaded flexion, kneeling and prolonged stairs during flares while staying active; return gradually.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Strategies for arthrogenic muscle inhibition", description: "Effusion control, cryotherapy, TENS or NMES to support quadriceps activation when inhibition limits training [r12].", evidence: "limited", recommendation: "consider", refs: ["r12"] },
      { name: "Weight management and general physical activity", description: "Support weight loss and aerobic activity in people who are overweight, as for knee osteoarthritis.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "Meniscal tears are very common in people over 50, including many with no knee pain at all. The tear on your scan may not be the source of your pain.",
      "Keyhole surgery to trim the meniscus works no better than a sham operation or a good exercise program for most people.",
      "A 12-week exercise program improved function about as much as surgery in trials, and thigh strength was better in the short term.",
      "Some pain during exercise is acceptable if it settles within 24 hours and swelling does not increase.",
      "Clicking and catching are common and usually settle; true locking, where the knee cannot straighten, needs review."
    ]
  },

  rehab: {
    overview: "Exercise therapy follows the protocols used in the key trials: supervised neuromuscular and progressive strength training for about 12 weeks, with home exercise and education [r6,r7]. Progression is guided by pain (acceptable up to 5/10 during exercise if it settles within 24 hours) and effusion response, not by time. The aim is long-term self-management, so the final stage builds a sustainable routine.",
    stages: [
      {
        name: "Settle & activate",
        timeframe: "Weeks 0–2",
        goals: ["Understand the diagnosis and plan", "Reduce effusion and flare pain", "Restore quadriceps activation and comfortable range", "Maintain walking and daily activity"],
        precautions: ["Avoid deep loaded flexion and kneeling during a flare", "Monitor effusion after sessions"],
        exercises: [
          { name: "Quadriceps sets", dosage: "10 × 10 s holds, 3 times daily", cues: "Press the knee down and tighten the thigh", figure: { pose: "ex-quad-set", view: "lateral", props: ["mat"] } },
          { name: "Stationary bike", dosage: "10–20 min, low resistance, daily", cues: "Seat high enough to avoid pain at the bottom of the stroke" },
          { name: "Heel slides", dosage: "2 × 15, twice daily", figure: { pose: "ex-heel-slide", view: "lateral", props: ["mat"] } },
          { name: "Sit-to-stand from a high chair", dosage: "3 × 10, daily", cues: "Even weight through both feet", figure: { pose: "ex-squat", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Effusion no more than trace", "Pain ≤3/10 with walking", "Straight-leg raise without lag"]
      },
      {
        name: "Neuromuscular control & strength",
        timeframe: "Weeks 2–6",
        goals: ["Improve alignment and control in single-leg tasks", "Build quadriceps and hip strength", "Normal stairs"],
        precautions: ["Pain up to 5/10 during exercise is acceptable if it settles within 24 hours"],
        exercises: [
          { name: "Step-up (progress height)", dosage: "3 × 10–15 each side, 2–3×/week", cues: "Knee in line with the second toe; pelvis level", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Single-leg balance with arm or trunk movements", dosage: "3 × 30 s", figure: { pose: "ex-single-leg-balance", view: "anterior" } },
          { name: "Seated knee extension", dosage: "3 × 10–12, moderate load", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Side-lying or standing hip abduction", dosage: "3 × 12–15", figure: { pose: "ex-hip-abduction-standing", view: "anterior", props: ["resistance-band"] } },
          { name: "Bridge", dosage: "3 × 12", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Controlled step-down without pain >5/10", "No increase in effusion after sessions", "Improved 30 s chair stand"]
      },
      {
        name: "Progressive strength & function",
        timeframe: "Weeks 6–12",
        goals: ["Heavier strength training (8–12 RM)", "Tolerance of squatting, stairs and turning", "Return to work and recreational activity"],
        precautions: ["Introduce deep squatting and kneeling gradually; they load the posterior horn"],
        exercises: [
          { name: "Squat with load (progress depth)", dosage: "3 × 8–12, 2–3×/week", cues: "Sit back, keep weight through the heels", figure: { pose: "ex-squat", view: "lateral", props: ["dumbbell"] } },
          { name: "Split squat", dosage: "3 × 8–10 each side", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Step-down from a step", dosage: "3 × 10 each side", cues: "Slow lowering, knee over foot", figure: { pose: "ex-step-down", view: "anterior", props: ["step"] } },
          { name: "Leg press or wall sit", dosage: "3 × 10 or 3 × 30–45 s", figure: { pose: "ex-wall-sit", view: "lateral", props: ["wall"] } }
        ],
        progressionCriteria: ["Quadriceps strength within 10–20% of the other side", "Pain-free or minimal pain with daily tasks", "Confidence with stairs, squatting and turning"]
      },
      {
        name: "Self-management & activity",
        timeframe: "Week 12 onwards",
        goals: ["Independent long-term exercise routine", "Regular aerobic activity", "Maintain gains and manage flares independently"],
        precautions: ["A flare is not a re-injury: reduce load briefly, then rebuild"],
        exercises: [
          { name: "Home or gym strength routine", dosage: "2–3×/week, 2–3 × 8–12 for the main lower-limb exercises", figure: { pose: "ex-lunge", view: "lateral" } },
          { name: "Aerobic activity (walking, cycling, swimming)", dosage: "150 min/week of moderate activity" },
          { name: "Balance and agility as needed for sport", dosage: "2×/week", figure: { pose: "ex-single-leg-squat", view: "anterior" } }
        ],
        progressionCriteria: ["Patient manages symptoms independently", "Return to desired activities", "KOOS or WOMET improvement reaches a level the patient finds acceptable"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No or minimal effusion after training",
      "Quadriceps strength close to the other side",
      "Pain-free or acceptable pain with sport-specific movements such as squatting, turning and hopping",
      "Confidence and an agreed plan for managing flares"
    ],
    tests: ["30 s chair stand", "Single-leg step-down quality", "Hop tests in younger or athletic patients"]
  },
  prognosis: "Most people improve gradually over months with exercise therapy. In trials, 19% of people allocated to exercise crossed over to surgery by 2 years without additional benefit [r6], 29% in the ESCAPE trial [r7], and 30% within 6 months in people with osteoarthritis [r17]. Outcomes after APM were no better than sham surgery at 24 months [r16]. Degenerative meniscal damage is part of the osteoarthritis process, so some people will progress over years; staying strong and active, and managing body weight, are the main modifiable factors [r3].",
  prevention: [
    "Maintain quadriceps and hip strength and healthy body weight through middle age.",
    "Limit prolonged occupational kneeling and squatting where possible, or use knee protection and breaks [r9]."
  ],
  clinicalPearls: [
    "Treat the patient, not the scan. Over half of older adults with a meniscal tear on MRI have no knee symptoms [r2].",
    "Catching and occasional locking do not predict benefit from APM; they were equally common after sham surgery [r5].",
    "Order weight-bearing radiographs rather than MRI when imaging is needed for a middle-aged knee [r1].",
    "Sudden, severe medial pain without trauma in an older adult is an insufficiency fracture until proven otherwise; do not simply label it a meniscal tear.",
    "Use the trial protocols as your template: supervised, progressive exercise over 8 to 12 weeks (12 weeks with 2–3 sessions per week in [r6]; 16 sessions over 8 weeks in [r7])."
  ],
  related: ["meniscal-tear", "articular-cartilage-defect-knee", "pes-anserine-pain", "patellofemoral-pain"],

  references: [
    { id: "r1", citation: "Beaufils P, Becker R, Kopf S, et al. Surgical management of degenerative meniscus lesions: the 2016 ESSKA meniscus consensus. Knee Surg Sports Traumatol Arthrosc. 2017;25(2):335-46.", pmid: "28210788", doi: "10.1007/s00167-016-4407-4", type: "consensus-statement", year: 2017 },
    { id: "r2", citation: "Englund M, Guermazi A, Gale D, et al. Incidental meniscal findings on knee MRI in middle-aged and elderly persons. N Engl J Med. 2008;359(11):1108-15.", pmid: "18784100", doi: "10.1056/NEJMoa0800777", type: "cross-sectional", year: 2008 },
    { id: "r3", citation: "Englund M, Roemer FW, Hayashi D, et al. Meniscus pathology, osteoarthritis and the treatment controversy. Nat Rev Rheumatol. 2012;8(7):412-9.", pmid: "22614907", doi: "10.1038/nrrheum.2012.69", type: "narrative-review", year: 2012 },
    { id: "r4", citation: "Sihvonen R, Paavola M, Malmivaara A, et al. Arthroscopic partial meniscectomy versus sham surgery for a degenerative meniscal tear. N Engl J Med. 2013;369(26):2515-24.", pmid: "24369076", doi: "10.1056/NEJMoa1305189", type: "rct", year: 2013 },
    { id: "r5", citation: "Sihvonen R, Englund M, Turkiewicz A, et al. Mechanical symptoms and arthroscopic partial meniscectomy in patients with degenerative meniscus tear: a secondary analysis of a randomized trial. Ann Intern Med. 2016;164(7):449-55.", pmid: "26856620", doi: "10.7326/M15-0899", type: "rct", year: 2016 },
    { id: "r6", citation: "Kise NJ, Risberg MA, Stensrud S, et al. Exercise therapy versus arthroscopic partial meniscectomy for degenerative meniscal tear in middle aged patients: randomised controlled trial with two year follow-up. BMJ. 2016;354:i3740.", pmid: "27440192", doi: "10.1136/bmj.i3740", type: "rct", year: 2016 },
    { id: "r7", citation: "van de Graaf VA, Noorduyn JCA, Willigenburg NW, et al. Effect of early surgery vs physical therapy on knee function among patients with nonobstructive meniscal tears: the ESCAPE randomized clinical trial. JAMA. 2018;320(13):1328-37.", pmid: "30285177", doi: "10.1001/jama.2018.13308", type: "rct", year: 2018 },
    { id: "r8", citation: "Siemieniuk RAC, Harris IA, Agoritsas T, et al. Arthroscopic surgery for degenerative knee arthritis and meniscal tears: a clinical practice guideline. BMJ. 2017;357:j1982.", pmid: "28490431", doi: "10.1136/bmj.j1982", type: "clinical-practice-guideline", year: 2017 },
    { id: "r9", citation: "Snoeker BA, Bakker EW, Kegel CA, et al. Risk factors for meniscal tears: a systematic review including meta-analysis. J Orthop Sports Phys Ther. 2013;43(6):352-67.", pmid: "23628788", doi: "10.2519/jospt.2013.4295", type: "meta-analysis", year: 2013 },
    { id: "r10", citation: "Fox AJ, Bedi A, Rodeo SA. The basic science of human knee menisci: structure, composition, and function. Sports Health. 2012;4(4):340-51.", pmid: "23016106", doi: "10.1177/1941738111429419", type: "narrative-review", year: 2012 },
    { id: "r11", citation: "MacFarlane LA, Yang H, Collins JE, et al. Relationship between patient-reported swelling and magnetic resonance imaging-defined effusion-synovitis in patients with meniscus tears and knee osteoarthritis. Arthritis Care Res (Hoboken). 2019;71(3):385-9.", pmid: "29726627", doi: "10.1002/acr.23592", type: "cross-sectional", year: 2019 },
    { id: "r12", citation: "Rice DA, McNair PJ. Quadriceps arthrogenic muscle inhibition: neural mechanisms and treatment perspectives. Semin Arthritis Rheum. 2010;40(3):250-66.", pmid: "19954822", doi: "10.1016/j.semarthrit.2009.10.001", type: "narrative-review", year: 2010 },
    { id: "r13", citation: "Beaufils P, Becker R, Kopf S, et al. The knee meniscus: management of traumatic tears and degenerative lesions. EFORT Open Rev. 2017;2(5):195-203.", pmid: "28698804", doi: "10.1302/2058-5241.2.160056", type: "narrative-review", year: 2017 },
    { id: "r14", citation: "Smith BE, Thacker D, Crewesmith A, et al. Special tests for assessing meniscal tears within the knee: a systematic review and meta-analysis. Evid Based Med. 2015;20(3):88-97.", pmid: "25724195", doi: "10.1136/ebmed-2014-110160", type: "meta-analysis", year: 2015 },
    { id: "r15", citation: "Thorlund JB, Juhl CB, Roos EM, et al. Arthroscopic surgery for degenerative knee: systematic review and meta-analysis of benefits and harms. BMJ. 2015;350:h2747.", pmid: "26080045", doi: "10.1136/bmj.h2747", type: "meta-analysis", year: 2015 },
    { id: "r16", citation: "Sihvonen R, Paavola M, Malmivaara A, et al. Arthroscopic partial meniscectomy versus placebo surgery for a degenerative meniscus tear: a 2-year follow-up of the randomised controlled trial. Ann Rheum Dis. 2018;77(2):188-95.", pmid: "28522452", doi: "10.1136/annrheumdis-2017-211172", type: "rct", year: 2018 },
    { id: "r17", citation: "Katz JN, Brophy RH, Chaisson CE, et al. Surgery versus physical therapy for a meniscal tear and osteoarthritis. N Engl J Med. 2013;368(18):1675-84.", pmid: "23506518", doi: "10.1056/NEJMoa1301408", type: "rct", year: 2013 },
    { id: "r18", citation: "Logerstedt DS, Scalzitti DA, Bennell KL, et al. Knee pain and mobility impairments: meniscal and articular cartilage lesions revision 2018. J Orthop Sports Phys Ther. 2018;48(2):A1-A50.", pmid: "29385940", doi: "10.2519/jospt.2018.0301", type: "clinical-practice-guideline", year: 2018 }
  ],

  animation: {
    title: "How a degenerative meniscal tear develops",
    phases: [
      {
        type: "moi", label: "Everyday load", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "patient", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "deep-squat", root: { x: 0 } },
          { t: 1.4, pose: "deep-squat", joints: { trunk: 35 }, root: { x: 0 } },
          { t: 2.6, pose: "squat", joints: { trunk: 25 }, root: { x: 4, yaw: 20 }, ease: "in" },
          { t: 3.3, pose: "squat", joints: { trunk: 20 }, root: { x: 6, yaw: 25 } },
          { t: 4.6, pose: "stand", root: { x: 10, yaw: 0 } },
          { t: 5.8, pose: "walk-heel-strike", root: { x: 30 } }
        ],
        forces: [
          { t: [0.6, 3.6], at: "kneeR", dir: "down", label: "Compression in deep flexion" },
          { t: [2.2, 3.6], at: "thighR", dir: "toward-viewer", label: "Small twist while rising" }
        ],
        highlights: [{ t: [1.2, 6], at: "kneeR" }],
        impacts: [{ t: 2.9, at: "kneeR" }],
        slowmo: [{ t: [2.2, 3.4], rate: 0.4 }],
        captions: [
          { t: 0, text: "A 55-year-old kneels and squats in the garden, as they have for years." },
          { t: 1.4, text: "Deep flexion loads the posterior horn of the medial meniscus." },
          { t: 2.4, text: "Rising with a small twist is enough: no major injury is needed." },
          { t: 3.6, text: "The ageing meniscus has lost capacity, so everyday load now exceeds it." },
          { t: 4.6, text: "Pain builds gradually at the inner joint line, with on-and-off swelling." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "kneeR",
        captions: [{ t: 0, text: "Zooming into the right knee, viewed from the front with the patella reflected." }]
      },
      {
        type: "closeup", label: "Inside the knee", duration: 10, scene: "knee-anterior",
        actions: [
          { t: 0, do: "highlight", target: "medialMeniscus" },
          { t: 0.6, do: "degenerate", target: "medialMeniscus", dur: 1.4 },
          { t: 1.0, do: "label", target: "medialMeniscus", text: "Ageing meniscus: frayed and less resilient" },
          { t: 2.0, do: "arrow", at: "medialFemoralCondyle", dir: "inferior", label: "Compressive load" },
          { t: 2.8, do: "tear", target: "medialMeniscus", pattern: "horizontal", at: 0.75 },
          { t: 3.2, do: "label", target: "medialMeniscus", text: "Horizontal cleavage, posterior horn" },
          { t: 4.4, do: "move", target: "medialMeniscus", dir: "medial", amount: 0.15, dur: 1 },
          { t: 4.8, do: "label", target: "medialMeniscus", text: "Meniscal extrusion: less load sharing" },
          { t: 5.8, do: "degenerate", target: "femoralCartilage", dur: 1.2 },
          { t: 6.0, do: "label", target: "femoralCartilage", text: "Early cartilage wear (osteoarthritis)" },
          { t: 7.0, do: "effuse", target: "jointSpace", amount: 0.3, dur: 1 },
          { t: 7.2, do: "inflame", target: "capsule", amount: 0.35 },
          { t: 7.6, do: "camera", at: "jointLineMedial", zoom: 1.5, dur: 1 },
          { t: 8.0, do: "pain", at: "jointLineMedial" },
          { t: 9.3, do: "camera", zoom: 1, dur: 0.7 }
        ],
        captions: [
          { t: 0, text: "With age, the medial meniscus loses water and organised collagen, and frays." },
          { t: 2.0, text: "Compression in flexion creates shear inside the wedge of the posterior horn." },
          { t: 2.8, text: "A horizontal cleavage splits the meniscus into upper and lower leaves." },
          { t: 4.4, text: "The damaged meniscus can bulge out of the joint and share less load." },
          { t: 5.8, text: "The cartilage beside it is often wearing too: this is early osteoarthritis." },
          { t: 7.0, text: "Synovitis and effusion drive pain flares, which is why exercise, not surgery, comes first." }
        ]
      },
      {
        type: "micro", label: "Tissue changes", duration: 8, tissue: "meniscus",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "loaded" }, { t: 3.6, stage: "tear" }, { t: 5.6, stage: "white-zone-no-healing" }
        ],
        timeLabels: [{ t: 0, text: "Age 30" }, { t: 1.8, text: "Decades of load" }, { t: 5.6, text: "Months to years" }],
        captions: [
          { t: 0, text: "Young meniscus: dense circumferential collagen bundles with healthy cells." },
          { t: 1.8, text: "Repeated loading over decades, with fewer cells to maintain the matrix." },
          { t: 3.6, text: "Shear splits the weakened bundles horizontally within the tissue." },
          { t: 5.6, text: "Low blood supply and few cells mean no repair; symptoms settle as muscles and synovitis improve." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "LL5" }
};
