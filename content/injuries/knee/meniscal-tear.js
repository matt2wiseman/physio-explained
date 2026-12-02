export default {
  id: "meniscal-tear",
  name: "Traumatic meniscal tear",
  shortName: "Traumatic meniscal tear",
  aka: ["torn meniscus", "torn cartilage", "meniscus tear", "bucket-handle tear", "acute meniscal tear", "medial meniscus tear", "lateral meniscus tear"],
  region: "knee",
  tissues: ["meniscus", "cartilage"],
  onset: "acute",
  mechanismType: ["non-contact", "contact"],
  populations: ["adolescent and young adult athletes", "pivoting-sport athletes", "people with an acute ACL injury", "manual workers who squat and twist"],
  sports: ["soccer", "rugby", "basketball", "australian football", "netball", "skiing", "american football", "wrestling"],
  urgency: "routine",
  summary: "An acute tear of the medial or lateral meniscus from twisting on a flexed, weight-bearing knee, causing joint-line pain, delayed swelling and sometimes catching or locking.",
  keyFacts: [
    { label: "Mechanism", value: "Weight-bearing knee flexion with rotation on a planted foot" },
    { label: "Key test", value: "Joint-line tenderness (Sn 83%, Sp 83%); Thessaly 20° (Sn 75%, Sp 87%)" },
    { label: "Imaging", value: "MRI when surgery is being considered or the knee locks" },
    { label: "Return to sport", value: "Mean ~2 months after partial meniscectomy; ~6 months after repair" },
    { label: "Typical recovery", value: "Exercise-first care (a 12-week supervised program): clinically relevant improvement at 12 months in the young-adult trial" },
    { label: "Who is affected", value: "Young athletes in pivoting and contact sport (studied: US high-school athletes; adults aged 18–40)" }
  ],
  overview: "The menisci are two C-shaped wedges of fibrocartilage that spread load across the tibiofemoral joint, deepen the articulation and contribute to stability. A traumatic meniscal tear is a tear with an acute onset of symptoms caused by a sufficient injury, as opposed to the slowly developing degenerative lesions of middle age [r1]. Most occur when an athlete twists on a flexed, weight-bearing knee; just over half of injured high-school athletes had other intra-articular pathology [r2]; ACL rupture is the commonest companion injury (clinical teaching).\n\nThe outer 10–25% of each meniscus has a blood supply and can heal; the inner portion is avascular and does not [r3]. Losing meniscal tissue raises contact stress on the articular cartilage, which is why preservation (repair, or leaving a stable tear alone) is the first-line goal when surgery is needed [r1]. In young adults, a randomised trial found that early surgery was not superior to 12 weeks of supervised exercise and education with the option of later surgery [r4]. The physiotherapist therefore leads either the first-line exercise program or the criteria-based rehabilitation after repair or meniscectomy.",

  epidemiology: {
    text: "In US high-school athletes, meniscal injuries occurred at 5.1 per 100,000 athlete-exposures, about four times more often in competition than in practice (11.9 vs 2.7). In sports played by both sexes, girls had about twice the rate of boys (5.5 vs 2.5). Contact was the most common mechanism (55.9%), and 54% of injured athletes had other intra-articular pathology [r2]. A meta-analysis found strong evidence that playing soccer or rugby increases the risk of an acute meniscal tear, and that delaying ACL reconstruction for more than 12 months increases the risk of a medial (but not lateral) meniscal tear [r5]. Recurrent giving way in an ACL-deficient knee is a plausible modifiable risk factor for later medial tears (clinical teaching; the meta-analysis tested delay to ACL reconstruction).",
    riskFactors: {
      intrinsic: [
        "ACL deficiency, especially with recurrent giving way; >12 months from ACL injury to reconstruction increases medial meniscal tear risk (modifiable) [r5]",
        "Previous meniscal injury or surgery on the same knee",
        "Discoid lateral meniscus (congenital variant) in children and adolescents",
        "Female sex in sports played by both sexes (higher injury rate) [r2]",
        "Reduced quadriceps strength and neuromuscular control (modifiable)"
      ],
      extrinsic: [
        "Pivoting, cutting and contact sports, particularly soccer and rugby [r5]",
        "Competition rather than training [r2]",
        "High shoe–surface traction that fixes the foot while the body rotates",
        "Occupations that combine squatting with twisting"
      ]
    }
  },

  mechanism: {
    summary: "The classic non-contact mechanism is rotation of the femur on a fixed tibia while the knee is flexed and loaded, for example twisting to change direction with the foot planted. Axial compression traps the meniscus between the femoral condyle and tibial plateau while rotation and anteroposterior translation shear it. The posterior horn of the medial meniscus is least mobile and is the usual site; the lateral meniscus is more often torn at the time of an acute ACL rupture.",
    sequence: [
      "The foot is planted and fixed by studs or traction while the athlete is weight-bearing on a flexed knee.",
      "The femur rotates on the fixed tibia as the trunk turns (often internal femoral rotation with the knee in 30–90° flexion).",
      "In flexion the femoral condyles roll back, so compressive load concentrates on the posterior horns.",
      "The tethered medial posterior horn cannot escape, and compression plus rotational shear exceed its strength.",
      "A vertical longitudinal tear develops in the posterior horn; with further loading it may extend and the inner fragment can displace into the notch (bucket-handle).",
      "The athlete feels sharp joint-line pain, sometimes a pop or tearing sensation, and often continues playing.",
      "An effusion develops gradually over hours to a day; a displaced fragment may block extension (locked knee)."
    ],
    variants: [
      { name: "With ACL rupture", description: "The pivot-shift subluxation tears the lateral meniscus (often posterior horn) or produces a medial ramp lesion at the meniscocapsular junction. Missed ramp lesions are a cause of persistent instability after ACL reconstruction." },
      { name: "Contact (valgus or rotational blow)", description: "A tackle or fall onto a flexed, loaded knee combines with an MCL sprain; the medial meniscus is commonly involved." },
      { name: "Deep flexion load", description: "Rising from a deep squat or kneeling with rotation, typical in manual work and wrestling, loads the posterior horns maximally." },
      { name: "Root tear", description: "Avulsion of the posterior root from its tibial attachment abolishes hoop function; acute root tears occur with ligament injury, while posterior medial root tears in older adults are often low-energy." }
    ]
  },

  anatomy: {
    text: "Each meniscus is a semilunar, wedge-shaped fibrocartilage attached to the tibia at its anterior and posterior roots. Circumferential type I collagen bundles, tied together by radial fibres, convert axial load into hoop stress so that the menisci share load and protect the articular cartilage [r6]. The medial meniscus is C-shaped and less mobile because it is attached to the capsule and deep MCL; the lateral meniscus is more circular and mobile. Branches of the medial, lateral and middle genicular arteries form a perimeniscal plexus that supplies only the peripheral 10–25% of the meniscus. The posterolateral segment beside the popliteus tendon has no penetrating peripheral vessels [r3]. The horns are innervated, so the menisci contribute to pain and proprioception.",
    structures: [
      { name: "Medial meniscus", role: "Load sharing in the medial compartment; secondary restraint to anterior tibial translation, especially its posterior horn" },
      { name: "Lateral meniscus", role: "Carries a larger share of lateral compartment load; mobile, which helps it escape some injuries" },
      { name: "Meniscal roots", role: "Anchor the horns to the tibia so circumferential fibres can generate hoop stress" },
      { name: "Perimeniscal capillary plexus", role: "Supplies the outer 'red' zone, the only part capable of healing [r3]" },
      { name: "Articular cartilage", role: "Bears the increased contact stress when meniscal function is lost" },
      { name: "Quadriceps", role: "Dynamic shock absorber and key target of rehabilitation; inhibited by effusion" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The meniscus fails when compressive and shear loads exceed the capacity of its collagen network. Tears that run parallel to the circumferential fibres (vertical longitudinal, bucket-handle) separate bundles without cutting them, so some hoop function survives. Radial and root tears cut across the circumferential fibres and abolish hoop stress, functionally equivalent to removing that segment [r6]. Horizontal and complex patterns are more typical of degenerative tissue.\n\nHealing depends on location. Tears in the vascular outer zone (red–red, and to a lesser extent red–white) can heal with a fibrovascular scar from the perimeniscal plexus, which is why peripheral longitudinal tears are the classic indication for repair. Tears in the inner avascular zone (white–white) have no healing response [r3]. Meniscal deficiency increases peak contact pressures, and meniscal injury is associated with about a four-fold increase in long-term risk of knee osteoarthritis [r5], with, on average, about half of people with a diagnosed ACL or meniscus tear having osteoarthritis 10–20 years after diagnosis [r7].",
    structures: [
      { name: "Medial meniscus posterior horn", effect: "Most common site of a traumatic vertical longitudinal or bucket-handle tear" },
      { name: "Lateral meniscus", effect: "Torn more often at the time of an acute ACL rupture; stable lateral tears left in situ have a relatively good prognosis [r1]" },
      { name: "Meniscocapsular junction (ramp)", effect: "Ramp lesions of the medial posterior horn accompany ACL injury and are easily missed on MRI" },
      { name: "ACL and MCL", effect: "Concomitant ligament injury is common; about half of meniscal injuries in young athletes have associated intra-articular pathology [r2]" },
      { name: "Articular cartilage", effect: "Chondral damage at injury and later overload from lost meniscal function contribute to post-traumatic osteoarthritis [r7]" },
      { name: "Synovium", effect: "Reactive synovitis and effusion from blood and debris in the joint" }
    ],
    muscles: [
      { name: "Quadriceps", effect: "Arthrogenic muscle inhibition from effusion and pain reduces voluntary activation, producing lag, atrophy and persistent weakness [r8]" },
      { name: "Hamstrings", effect: "Guarding and protective co-contraction limit terminal extension; may contribute to a flexed-knee gait" },
      { name: "Hip abductors and calf", effect: "Disuse weakness from altered gait and reduced activity" }
    ],
    cellular: [
      { phase: "Injury & inflammation", timing: "0–7 days", description: "Torn peripheral capillaries bleed; a fibrin clot forms in red-zone tears and releases chemotactic and mitogenic factors; inner-zone tears have no vessels to form an attached clot (standard teaching; r3 describes vascular anatomy only)." },
      { phase: "Fibrovascular proliferation", timing: "1–10 weeks", description: "Vessels from the perimeniscal plexus and undifferentiated mesenchymal cells invade the red-zone clot and lay down fibrovascular scar (standard teaching)." },
      { phase: "Remodelling", timing: "10 weeks to 12+ months", description: "Scar slowly remodels toward fibrocartilage-like tissue; mechanical properties remain below native meniscus for many months." },
      { phase: "White-zone tear", timing: "Persistent", description: "Avascular inner-zone tears show no healing response; the free edge may fray, propagate or flip, producing catching." }
    ],
    systems: [
      { system: "Nervous system", effect: "Effusion and altered joint afferent discharge drive spinal reflex inhibition of the quadriceps (AMI) [r8]. Pain arises from the innervated horns, capsule and synovium rather than the avascular inner meniscus." },
      { system: "Immune / inflammatory", effect: "Synovitis and effusion follow the tear; MRI effusion-synovitis may identify young patients who gain more from early surgery, although this subgroup finding is exploratory [r9]." },
      { system: "Musculoskeletal chain", effect: "Patients avoid terminal extension and deep flexion, shift load to the other limb and reduce knee flexion during loading response." },
      { system: "Psychological", effect: "Catching and giving way erode confidence; beliefs that a torn meniscus 'must be removed' influence treatment choice and should be addressed with education." },
      { system: "Long-term joint health", effect: "Meniscal injury and meniscectomy are major drivers of early knee osteoarthritis ('the young patient with an old knee') [r7]." }
    ]
  },

  grading: {
    system: "Tear pattern and vascular zone (arthroscopic/MRI description)",
    grades: [
      { grade: "Vertical longitudinal (red–red or red–white zone)", description: "Tear parallel to the circumferential fibres in the peripheral vascular zone, typically traumatic.", prognosis: "Best healing potential; classic indication for repair [r1]" },
      { grade: "Bucket-handle", description: "Long longitudinal tear whose inner fragment displaces into the intercondylar notch.", prognosis: "Often causes locking; early repair is preferred when possible [r1]" },
      { grade: "Radial", description: "Tear from the free edge toward the periphery, cutting circumferential fibres.", prognosis: "Loss of hoop function if complete; repair indicated in selected cases" },
      { grade: "Root tear", description: "Avulsion or radial tear within 1 cm of the root attachment.", prognosis: "Functionally equivalent to total meniscectomy; repair gives better outcomes and less osteoarthritis than partial meniscectomy [r10]" },
      { grade: "Ramp lesion", description: "Tear of the medial meniscocapsular junction of the posterior horn, associated with ACL rupture.", prognosis: "Usually repaired at ACL reconstruction" },
      { grade: "Flap, horizontal or complex (white zone)", description: "Inner-zone or multiplanar tears; more common in degenerative tissue.", prognosis: "Limited healing; managed with exercise or, if mechanically symptomatic, minimal resection" }
    ]
  },

  timeframes: {
    summary: "Timeframes depend on the pathway. Exercise-first care is reviewed at about 12 weeks; partial meniscectomy allows the fastest return; repair needs months of protected healing. Time is necessary but not sufficient: progression is criteria-based.",
    healing: [
      { phase: "Inflammation & effusion", startDay: 0, endDay: 10, description: "Effusion, pain and quadriceps inhibition are greatest; fibrin clot forms in peripheral tears" },
      { phase: "Fibrovascular repair (red zone)", startDay: 7, endDay: 70, description: "Vascular scar bridges peripheral tears or repairs; loaded deep flexion and pivoting are restricted after repair" },
      { phase: "Remodelling", startDay: 70, endDay: 365, description: "Scar matures; strength, power and sport-specific loading are progressed" }
    ],
    milestones: [
      { label: "Full extension and minimal effusion", day: 14, note: "Priority for every pathway" },
      { label: "Full weight-bearing after repair", day: 35, note: "Most protocols reach full weight-bearing between weeks 4 and 6 [r11]" },
      { label: "Return to sport after partial meniscectomy (mean)", day: 63, note: "Pooled mean 2.1 months [r12]" },
      { label: "Exercise-first review point", day: 84, note: "12-week supervised program, then consider surgery if symptoms persist [r4]" },
      { label: "Return to sport after repair (mean)", day: 175, note: "Pooled mean 5.8 months; 6 months is the most common time gate [r11,r12]" }
    ],
    returnToSport: "About 2 months after partial meniscectomy and about 6 months after repair on average, with most athletes returning [r12]. Return is criteria-based, and after repair the surgeon's protocol sets the earliest time."
  },

  clinicalPresentation: {
    symptoms: [
      "Twisting injury with sharp pain localised to the medial or lateral joint line",
      "Swelling that develops gradually over hours to a day (rather than within 2 hours, which suggests haemarthrosis)",
      "Catching, clicking or a sensation of something moving in the knee",
      "True locking (cannot fully straighten) with a displaced fragment",
      "Pain with deep squatting, kneeling, pivoting and stairs",
      "Giving way, particularly if the ACL is also injured"
    ],
    signs: [
      "Joint-line tenderness at the site of the tear",
      "Mild–moderate effusion on stroke or sweep test",
      "Pain at end-range flexion and sometimes a springy block to extension",
      "Pain or a click with rotational provocation (McMurray, Thessaly)",
      "Antalgic gait with reduced knee extension in stance and quadriceps lag"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: twisting on a flexed, weight-bearing knee; contact or non-contact; ability to continue playing",
      "Time course of swelling: delayed (meniscus) versus within 2 hours (haemarthrosis: ACL, osteochondral fracture, patellar dislocation)",
      "Mechanical symptoms: distinguish true locking (cannot extend) from pseudo-locking (pain inhibition) and catching",
      "Instability or giving way (associated ACL injury)",
      "Previous knee injury or surgery; age and sport demands",
      "Patient goals, beliefs about surgery and willingness to try a structured exercise program [r4]"
    ],
    observation: ["Effusion and loss of quadriceps contour", "Antalgic gait with the knee held slightly flexed", "Inability to lock the knee straight in stance"],
    palpation: ["Joint-line tenderness at the posteromedial or posterolateral joint line", "Effusion grading with the stroke test", "MCL and LCL tenderness to identify combined injury", "Palpable or visible meniscal cyst at the lateral joint line (horizontal tear)"],
    rangeOfMotion: ["Compare extension, including hyperextension, with the other side; a springy block suggests a displaced fragment", "Flexion is often limited and painful at end range", "Pain with passive end-range flexion plus rotation"],
    strength: ["Quadriceps lag and voluntary activation (straight-leg raise)", "Quadriceps and hamstring limb symmetry index (LSI) once the knee is calm", "Hip abductor and calf strength"],
    neuro: [],
    functional: ["Squat depth and symmetry", "Single-leg squat or step-down (pain, control)", "Duck walk and deep squat only late (provocative)", "Hop tests once criteria are met"],
    specialTests: [
      { name: "Joint-line tenderness", purpose: "Localise meniscal pathology", procedure: "With the knee flexed to about 90°, palpate along the medial and lateral joint lines from anterior to posterior and compare with the other knee.", positive: "Reproduction of the patient's pain at the joint line.", sensitivity: "83% (95% CI 73–90)", specificity: "83% (95% CI 61–94)", refs: ["r13"] },
      { name: "McMurray test", purpose: "Provoke a click or pain from a torn posterior horn", procedure: "Patient supine. Fully flex the knee, rotate the tibia externally (medial meniscus) or internally (lateral meniscus) and extend the knee with a valgus or varus stress while palpating the joint line.", positive: "A painful click or clunk felt at the joint line.", sensitivity: "61% (95% CI 45–74)", specificity: "84% (95% CI 69–92)", refs: ["r13"] },
      { name: "Thessaly test (20°)", purpose: "Weight-bearing rotational provocation", procedure: "The patient stands on the affected leg with the knee flexed 20°, holding the examiner's hands, and rotates the body and knee internally and externally three times. Test the other leg first.", positive: "Joint-line pain or a sense of locking or catching.", sensitivity: "75% (95% CI 53–89)", specificity: "87% (95% CI 65–96)", refs: ["r13"] },
      { name: "Apley compression (grind) test", purpose: "Compression plus rotation of the menisci", procedure: "Patient prone with the knee at 90°. Compress the tibia into the femur and rotate it internally and externally; compare with distraction plus rotation.", positive: "Pain with compression that eases with distraction.", refs: [] }
    ],
    clinicalRules: [{ name: "Ottawa knee rules", description: "Use to decide on radiographs in acute knee trauma (age ≥55, isolated patellar or fibular head tenderness, inability to flex to 90°, or inability to weight-bear 4 steps)." }],
    outcomeMeasures: [
      { name: "KOOS (Knee injury and Osteoarthritis Outcome Score)", use: "Pain, symptoms, sport/recreation and quality of life; primary outcome (KOOS4) in the DREAM trial [r4]" },
      { name: "WOMET (Western Ontario Meniscal Evaluation Tool)", use: "Meniscus-specific quality of life" },
      { name: "IKDC Subjective Knee Form", use: "Knee function across the rehabilitation course" },
      { name: "Tegner activity scale", use: "Pre-injury and current activity level" }
    ],
    imaging: [
      { modality: "Plain radiograph", indication: "Positive Ottawa knee rules, suspected fracture, locked knee or older patient", findings: "Excludes tibial plateau fracture, osteochondral fragment and osteoarthritis; normal in isolated meniscal tears" },
      { modality: "MRI", indication: "When surgery is being considered, the knee is locked, or concomitant injury is suspected; the decision should be made by a musculoskeletal specialist [r1]", findings: "Tear pattern, location (zone), displacement (double-PCL sign in bucket-handle tears), root and ramp lesions, ACL and chondral injury" }
    ]
  },

  differentials: [
    { name: "ACL rupture", id: "acl-rupture", distinguishing: "Pop with immediate haemarthrosis within hours and giving way; positive Lachman. Often coexists with a meniscal tear." },
    { name: "MCL sprain", id: "mcl-sprain", distinguishing: "Valgus mechanism; tenderness along the ligament above or below the joint line; valgus laxity or pain at 30°." },
    { name: "Degenerative meniscal tear", id: "degenerative-meniscal-tear", distinguishing: "Over 35 years, no or trivial trauma, gradual onset, often with early osteoarthritis." },
    { name: "Articular cartilage defect", id: "articular-cartilage-defect-knee", distinguishing: "Activity-related pain and effusion, catching from loose fragments; diagnosed on MRI." },
    { name: "Osteochondritis dissecans", id: "osteochondritis-dissecans-knee", distinguishing: "Skeletally immature or young adult with insidious activity-related pain; lesion on the lateral aspect of the medial femoral condyle on imaging." },
    { name: "Lateral patellar dislocation", id: "patellar-dislocation", distinguishing: "Twisting injury with rapid haemarthrosis, medial patellar tenderness and a positive apprehension test." }
  ],
  redFlags: [
    "Locked knee (a springy block to extension that cannot be overcome): suspect a displaced bucket-handle tear. Arrange urgent orthopaedic review, as early repair gives the best chance of saving the meniscus [r1].",
    "Tense haemarthrosis within 2 hours, giving way or a positive Lachman: assess for ACL rupture, osteochondral fracture or patellar dislocation and refer for MRI and orthopaedic review.",
    "Positive Ottawa knee rules or inability to weight-bear: arrange radiographs to exclude tibial plateau or osteochondral fracture.",
    "Hot, red, swollen knee with fever or no clear injury: suspect septic arthritis or crystal arthropathy. Refer for same-day medical assessment and aspiration.",
    "After surgery, calf pain and swelling (possible DVT), or wound redness, fever and increasing pain (possible infection): arrange same-day medical assessment."
  ],

  management: {
    principles: "Management is guided by symptoms, tear type and the patient's goals rather than by the MRI image alone. Meniscal preservation is the overriding principle: when surgery is needed, repair or leaving a stable tear in situ is preferred to resection because long-term clinical and radiological outcomes are worse after partial meniscectomy [r1]. For young adults without a locked knee, a 12-week supervised exercise and education program with the option of later surgery achieved outcomes similar to early surgery at 12 months; about one in four crossed over to surgery [r4], and this was true for traumatic tears specifically [r14]. A locked knee, a repairable tear with an associated ACL reconstruction, or persistent mechanical symptoms despite good rehabilitation are the main reasons to operate. Discuss the options with the patient using shared decision-making.",
    medical: [
      { name: "Meniscal repair", description: "Arthroscopic suture repair (inside-out, outside-in or all-inside) of longitudinal, bucket-handle, root, ramp and selected radial tears, ideally performed early. The ESSKA consensus recommends extending repair to many tears previously considered irreparable [r1]. Long-term revision rate is about 19%, and over a third of failures occur after the second year [r15].", evidence: "limited", recommendation: "recommended", refs: ["r1", "r15"] },
      { name: "Root repair (posterior root tears)", description: "Transtibial pull-out or anchor repair to restore hoop function. In a meta-analysis of 13 observational studies of medial root tears, repair was associated with better Lysholm scores, less severe osteoarthritis and fewer reoperations than partial meniscectomy [r10].", evidence: "very-limited", recommendation: "consider", refs: ["r10"] },
      { name: "Arthroscopic partial meniscectomy", description: "Resection of an irreparable, mechanically symptomatic fragment that has failed rehabilitation. It allows faster return to sport but has inferior long-term clinical and radiological outcomes to repair [r1,r12]. It should not be the default for tears that can be repaired.", evidence: "limited", recommendation: "consider", refs: ["r1", "r12"] },
      { name: "Urgent surgery for a locked knee", description: "Arthroscopic reduction and repair (or resection if irreparable) of a displaced bucket-handle fragment that blocks extension.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Leaving a stable tear in situ", description: "Short, stable tears, particularly lateral tears found at ACL reconstruction, can be left alone; stable lateral tears have a better prognosis than medial tears [r1].", evidence: "limited", recommendation: "consider", refs: ["r1"] },
      { name: "Biological augmentation (PRP, needling) of repairs", description: "No evidence that platelet-rich plasma or needling improves meniscal healing [r1].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r1"] },
      { name: "Analgesia and short-term NSAIDs", description: "Simple analgesia and short NSAID courses to settle pain and effusion and allow quadriceps activation (clinical convention; the AMI review notes NSAIDs may help when inflammation is prominent [r8]).", evidence: "expert-opinion", recommendation: "consider", refs: ["r8"] }
    ],
    physio: [
      { name: "Supervised exercise therapy and education (first line)", description: "12 weeks of progressive, supervised neuromuscular and strength training (2 sessions/week, plus home exercise) with education about meniscal function and prognosis, and the option of surgery if symptoms persist. In 18–40-year-olds, early surgery was not superior to this strategy at 12 months in one randomised trial of 121 patients; a noninferiority margin was not tested [r4,r14]. The session frequency and home exercise are clinical convention.", evidence: "limited", recommendation: "recommended", refs: ["r4", "r14"] },
      { name: "Criteria-based post-operative rehabilitation", description: "Early ROM and progressive weight-bearing after partial meniscectomy; after repair, follow the surgeon's restrictions. In isolated repairs, early ROM and immediate weight-bearing have not been shown to harm healing [r16]. Most protocols start ROM in week 1, reach full ROM by about 6 weeks and full weight-bearing by weeks 4–6 [r11].", evidence: "limited", recommendation: "recommended", refs: ["r16", "r11"] },
      { name: "Quadriceps strengthening and management of AMI", description: "Progressive quadriceps loading supported by effusion control, cryotherapy, TENS or NMES to reduce arthrogenic muscle inhibition (the review calls these promising [r8]; it concerns knee joint pathology in general, not meniscal tears specifically).", evidence: "limited", recommendation: "recommended", refs: ["r8"] },
      { name: "Neuromuscular and sport-specific training", description: "Balance, landing, cutting and agility progressions before return to sport; address ACL deficiency where present (clinical convention; the guideline abstract gives no recommendations [r17]).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Education and activity modification", description: "Explain that mechanical-sounding symptoms often settle, that MRI findings do not dictate surgery (but a knee that is truly locked needs urgent review), and that temporary avoidance of deep loaded flexion and pivoting reduces irritation.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Prolonged rest or immobilisation", description: "Immobilisation and avoiding all loading deepen quadriceps atrophy and stiffness without helping the tear heal.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "A torn meniscus does not automatically need surgery. Many people do as well with a structured exercise program, with surgery kept as an option.",
      "The outer part of the meniscus has a blood supply and can heal; the inner part cannot, which is why tear location matters.",
      "If your knee locks and you cannot straighten it, seek review promptly.",
      "If surgery is needed, saving the meniscus (repair) is better for the long-term health of the knee than removing it, even though recovery is slower.",
      "Keeping the thigh muscles strong and staying active are the best things you can do to protect the knee long term."
    ]
  },

  rehab: {
    overview: "The same criteria-based stages apply to exercise-first care, rehabilitation after partial meniscectomy and rehabilitation after repair; only the timeframes and precautions differ. Timeframes below are typical for exercise-first care or partial meniscectomy, with repair timeframes in brackets. After repair, the surgeon's protocol (tear type, size and repair technique) always overrides these defaults, and root, radial and complex repairs are usually more restrictive. Use effusion, pain (≤3/10 during, settling within 24 h; clinical convention) and movement quality to guide progression.",
    stages: [
      {
        name: "Settle the knee & restore extension",
        timeframe: "Weeks 0–2 (repair: weeks 0–6)",
        goals: ["Full passive extension equal to the other side", "Minimal effusion", "Quadriceps activation without lag", "Normal gait (after repair, within weight-bearing limits)"],
        precautions: ["After repair: follow weight-bearing and brace instructions; most protocols allow partial weight-bearing in week 1 and full weight-bearing by weeks 4–6 [r11]", "After repair: commonly no loaded flexion beyond 90° for about 4–6 weeks, and no squatting or tibial rotation under load", "Avoid forcing painful end-range flexion; respect a springy block (displaced fragment)"],
        exercises: [
          { name: "Quadriceps sets with towel under heel", dosage: "10 × 10 s holds, 3–4 times daily", cues: "Press the back of the knee down and lift the heel slightly", figure: { pose: "ex-quad-set", view: "lateral", props: ["mat"] } },
          { name: "Heel slides", dosage: "2–3 × 15, twice daily (to 90° after repair)", cues: "Slide slowly into comfortable flexion and back to straight", figure: { pose: "ex-heel-slide", view: "lateral", props: ["mat"] } },
          { name: "Straight-leg raise", dosage: "3 × 10 once there is no lag", cues: "Lock the knee straight first, then lift", figure: { pose: "ex-straight-leg-raise", view: "lateral", props: ["mat"] } },
          { name: "Double-leg calf raise", dosage: "3 × 15, daily", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Stationary bike, high seat", dosage: "10–15 min, light resistance, once ROM allows", cues: "Pedal smoothly without pain" }
        ],
        progressionCriteria: ["Full extension", "Effusion trace or less on stroke test", "Straight-leg raise without lag", "Pain ≤3/10 with daily activities"]
      },
      {
        name: "Strength & neuromuscular control",
        timeframe: "Weeks 2–8 (repair: weeks 6–12)",
        goals: ["Restore quadriceps, hamstring and hip strength", "Single-leg control without valgus collapse", "Full pain-free ROM", "Normal stairs"],
        precautions: ["After repair: limit loaded squats to about 90° until about 12 weeks unless the surgeon advises otherwise", "Progress load only if effusion does not increase the next day"],
        exercises: [
          { name: "Squat to box (progress depth and load)", dosage: "3–4 × 8–12, 3×/week", cues: "Weight through the whole foot, knee in line with the second toe", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Seated knee extension", dosage: "3 × 10–12, slow tempo", cues: "Full extension with a 1 s hold at the top", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Forward step-up", dosage: "3 × 10 each side", cues: "Keep the pelvis level and drive through the heel", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Glute bridge progressing to single-leg bridge", dosage: "3 × 10–12", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Single-leg balance with perturbations", dosage: "3 × 30–45 s", cues: "Soft knee, quiet trunk", figure: { pose: "ex-single-leg-balance", view: "anterior" } }
        ],
        progressionCriteria: ["Quadriceps LSI ≥70–80%", "Single-leg squat to 60° with good alignment and no pain", "No effusion after loading sessions", "Full ROM (repair: full flexion permitted by surgeon)"]
      },
      {
        name: "Running, power & change of direction",
        timeframe: "Weeks 6–12 (repair: months 3–5)",
        goals: ["Return to running", "Develop power and landing control", "Tolerate deep flexion and controlled pivoting"],
        precautions: ["Introduce deep squats, kneeling and pivoting gradually; these load the posterior horns", "Use a graded walk–run program"],
        exercises: [
          { name: "Split squat progressing to rear-foot-elevated split squat", dosage: "4 × 6–8, heavy", figure: { pose: "ex-split-squat", view: "lateral", props: ["dumbbell"] } },
          { name: "Single-leg squat", dosage: "3 × 8 each side", cues: "Hip back, knee over the foot", figure: { pose: "ex-single-leg-squat", view: "anterior" } },
          { name: "Romanian deadlift", dosage: "3 × 8–10", figure: { pose: "ex-rdl", view: "lateral", props: ["dumbbell"] } },
          { name: "Jump squat and drop-landing drills", dosage: "3–4 × 5, full recovery", cues: "Land quietly with hips and knees bent", figure: { pose: "ex-jump-squat", view: "lateral" } },
          { name: "Single-leg hop progressions", dosage: "3 × 5 forward and lateral", cues: "Stick the landing for 2 s", figure: { pose: "ex-hop", view: "lateral" } }
        ],
        progressionCriteria: ["Quadriceps and hamstring LSI ≥90%", "Hop test LSI ≥90%", "Pain-free running for 20–30 min", "No effusion after plyometric sessions"]
      },
      {
        name: "Return to sport",
        timeframe: "Weeks 8–12+ (repair: from about 6 months)",
        goals: ["Sport-specific cutting and reactive agility", "Full team training before competition", "Confidence in the knee"],
        precautions: ["After repair: do not return to pivoting sport before the surgeon's minimum time (commonly 6 months) [r11]", "Monitor workload as training volume rises"],
        exercises: [
          { name: "Planned then unplanned cutting drills", dosage: "2–3 sessions/week, progressing speed and angle", cues: "Lower the centre of mass; knee over foot", figure: { pose: "cut-plant", view: "anterior" } },
          { name: "Deceleration and pivot drills", dosage: "3–4 × 6 each direction", cues: "Turn the hips and foot together", figure: { pose: "pivot", view: "anterior" } },
          { name: "Heavy strength maintenance", dosage: "2×/week, 3–5 × 3–6", figure: { pose: "ex-split-squat", view: "lateral", props: ["barbell"] } },
          { name: "Neuromuscular warm-up (e.g. FIFA 11+ style)", dosage: "Before every session" }
        ],
        progressionCriteria: ["Quadriceps and hamstring LSI ≥90%", "Hop battery LSI ≥90% without pain", "No effusion after full training", "Patient-reported function near normal (KOOS sport/recreation) and confidence to return"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No effusion and full, pain-free range of motion",
      "Quadriceps and hamstring strength LSI ≥90%",
      "Hop test battery LSI ≥90% with good landing mechanics",
      "Completion of full, unrestricted training including cutting",
      "After repair: surgeon clearance and minimum time elapsed (most commonly 6 months) [r11]"
    ],
    tests: ["Isokinetic or hand-held dynamometry quadriceps/hamstring LSI", "Single, triple, crossover and 6 m timed hop tests", "Deep squat and duck walk without pain", "KOOS sport/recreation subscale"]
  },
  prognosis: "With exercise-first care, young adults improve by a clinically relevant amount over 12 months, and about one in four go on to surgery [r4]. After surgery, most athletes return to sport: pooled return rates are about 98% after partial meniscectomy and 97% after repair, with 84% and 81% respectively returning to their pre-injury level [r12]. Repairs have a long-term revision rate of about 19% at a mean of 7 years, and 36% of failures occur after the second year [r15]. About half of people with a meniscal tear have radiographic osteoarthritis 10–20 years later [r7], and the risk is greater after meniscectomy than after repair, especially for root tears [r1,r10].",
  prevention: [
    "Neuromuscular warm-up programs that train landing, cutting and balance are used to reduce knee injuries in pivoting sports; evidence for meniscal tears specifically is indirect.",
    "Avoid a long delay before ACL reconstruction in people with recurrent giving way, which increases medial meniscal tear risk [r5].",
    "Maintain quadriceps and hip strength after any knee injury."
  ],
  clinicalPearls: [
    "Swelling within 2 hours suggests haemarthrosis (ACL, osteochondral fracture, patellar dislocation); swelling over the next day is typical of an isolated meniscal tear.",
    "No single test is accurate enough on its own. Combine history (twist, delayed swelling, catching) with joint-line tenderness and Thessaly or McMurray [r13].",
    "Separate true locking (a springy, mechanical block to extension) from pain-inhibited 'pseudo-locking'. Only the first is urgent.",
    "The scan does not decide surgery. Young adults with a non-locked knee can start a 12-week exercise program, with surgery kept for those who do not improve [r4].",
    "After repair, ask the surgeon about tear type and repair technique; root and radial repairs usually need stricter weight-bearing and flexion limits.",
    "Quadriceps weakness outlasts pain. Measure it objectively before running and before return to sport [r8]."
  ],
  related: ["acl-rupture", "degenerative-meniscal-tear", "mcl-sprain", "articular-cartilage-defect-knee", "osteochondritis-dissecans-knee"],

  references: [
    { id: "r1", citation: "Kopf S, Beaufils P, Hirschmann MT, et al. Management of traumatic meniscus tears: the 2019 ESSKA meniscus consensus. Knee Surg Sports Traumatol Arthrosc. 2020;28(4):1177-94.", pmid: "32052121", doi: "10.1007/s00167-020-05847-3", type: "consensus-statement", year: 2020 },
    { id: "r2", citation: "Mitchell J, Graham W, Best TM, et al. Epidemiology of meniscal injuries in US high school athletes between 2007 and 2013. Knee Surg Sports Traumatol Arthrosc. 2016;24(3):715-22.", pmid: "26506845", doi: "10.1007/s00167-015-3814-2", type: "cohort", year: 2016 },
    { id: "r3", citation: "Arnoczky SP, Warren RF. Microvasculature of the human meniscus. Am J Sports Med. 1982;10(2):90-5.", pmid: "7081532", doi: "10.1177/036354658201000205", type: "basic-science", year: 1982 },
    { id: "r4", citation: "Skou ST, Hölmich P, Lind M, et al. Early surgery or exercise and education for meniscal tears in young adults. NEJM Evid. 2022;1(2):EVIDoa2100038.", pmid: "38319181", doi: "10.1056/EVIDoa2100038", type: "rct", year: 2022 },
    { id: "r5", citation: "Snoeker BA, Bakker EW, Kegel CA, et al. Risk factors for meniscal tears: a systematic review including meta-analysis. J Orthop Sports Phys Ther. 2013;43(6):352-67.", pmid: "23628788", doi: "10.2519/jospt.2013.4295", type: "meta-analysis", year: 2013 },
    { id: "r6", citation: "Fox AJ, Bedi A, Rodeo SA. The basic science of human knee menisci: structure, composition, and function. Sports Health. 2012;4(4):340-51.", pmid: "23016106", doi: "10.1177/1941738111429419", type: "narrative-review", year: 2012 },
    { id: "r7", citation: "Lohmander LS, Englund PM, Dahl LL, et al. The long-term consequence of anterior cruciate ligament and meniscus injuries: osteoarthritis. Am J Sports Med. 2007;35(10):1756-69.", pmid: "17761605", doi: "10.1177/0363546507307396", type: "narrative-review", year: 2007 },
    { id: "r8", citation: "Rice DA, McNair PJ. Quadriceps arthrogenic muscle inhibition: neural mechanisms and treatment perspectives. Semin Arthritis Rheum. 2010;40(3):250-66.", pmid: "19954822", doi: "10.1016/j.semarthrit.2009.10.001", type: "narrative-review", year: 2010 },
    { id: "r9", citation: "Clausen SH, Boesen M, Thorlund JB, et al. Can baseline MRI findings identify who responds better to early surgery versus exercise and education in young patients with meniscal tears? A subgroup analysis from the DREAM trial. J Orthop Sports Phys Ther. 2025;55(3):1-11.", pmid: "39992184", doi: "10.2519/jospt.2025.12994", type: "rct", year: 2025 },
    { id: "r10", citation: "Ro KH, Kim JH, Heo JW, et al. Clinical and radiological outcomes of meniscal repair versus partial meniscectomy for medial meniscus root tears: a systematic review and meta-analysis. Orthop J Sports Med. 2020;8(11):2325967120962078.", pmid: "33241058", doi: "10.1177/2325967120962078", type: "meta-analysis", year: 2020 },
    { id: "r11", citation: "Fried JW, Manjunath AK, Hurley ET, et al. Return-to-play and rehabilitation protocols following isolated meniscal repair: a systematic review. Arthrosc Sports Med Rehabil. 2021;3(1):e241-7.", pmid: "33615271", doi: "10.1016/j.asmr.2020.07.023", type: "systematic-review", year: 2021 },
    { id: "r12", citation: "Bensa A, Piano A, Fumagalli GA, et al. Return to sport after meniscectomy, meniscal repair, and meniscal allograft transplantation for meniscal lesions in athletes: a systematic review and meta-analysis. Knee Surg Sports Traumatol Arthrosc. 2026.", pmid: "42003662", doi: "10.1002/ksa.70404", type: "meta-analysis", year: 2026 },
    { id: "r13", citation: "Smith BE, Thacker D, Crewesmith A, et al. Special tests for assessing meniscal tears within the knee: a systematic review and meta-analysis. Evid Based Med. 2015;20(3):88-97.", pmid: "25724195", doi: "10.1136/ebmed-2014-110160", type: "meta-analysis", year: 2015 },
    { id: "r14", citation: "Damsted C, Skou ST, Hölmich P, et al. Early surgery versus exercise therapy and patient education for traumatic and nontraumatic meniscal tears in young adults: an exploratory analysis from the DREAM trial. J Orthop Sports Phys Ther. 2024;54(5):340-9.", pmid: "38385220", doi: "10.2519/jospt.2024.12245", type: "rct", year: 2024 },
    { id: "r15", citation: "Schweizer C, Hanreich C, Tscholl PM, et al. Nineteen percent of meniscus repairs are being revised and failures frequently occur after the second postoperative year: a systematic review and meta-analysis with a minimum follow-up of 5 years. Knee Surg Sports Traumatol Arthrosc. 2022;30(7):2267-76.", pmid: "34671817", doi: "10.1007/s00167-021-06770-x", type: "meta-analysis", year: 2022 },
    { id: "r16", citation: "O'Donnell K, Freedman KB, Tjoumakaris FP. Rehabilitation protocols after isolated meniscal repair: a systematic review. Am J Sports Med. 2017;45(7):1687-97.", pmid: "28256906", doi: "10.1177/0363546516667578", type: "systematic-review", year: 2017 },
    { id: "r17", citation: "Logerstedt DS, Scalzitti DA, Bennell KL, et al. Knee pain and mobility impairments: meniscal and articular cartilage lesions revision 2018. J Orthop Sports Phys Ther. 2018;48(2):A1-A50.", pmid: "29385940", doi: "10.2519/jospt.2018.0301", type: "clinical-practice-guideline", year: 2018 }
  ],

  animation: {
    title: "How a traumatic meniscal tear happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "anterior", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-contact", root: { x: -90 } },
          { t: 1.2, pose: "cut-plant", root: { x: -20 } },
          { t: 2.2, pose: "pivot", joints: { trunk: 8 }, root: { x: 0 }, ease: "in" },
          { t: 3.1, pose: "pivot", joints: { trunk: 14 }, root: { x: 2 } },
          { t: 4.4, pose: "squat", joints: { kneeR: 4 }, root: { x: 6 } },
          { t: 5.6, pose: "stand", root: { x: 10 } }
        ],
        props: [{ id: "ball", type: "ball-soccer", keyframes: [{ t: 0, x: -60, y: 0 }, { t: 1.2, x: 10, y: 0 }, { t: 3, x: 90, y: 0 }] }],
        forces: [
          { t: [1.8, 3.6], at: "kneeR", dir: "down", label: "Body weight on a flexed knee" },
          { t: [2.0, 3.6], at: "thighR", dir: "medial", label: "Femur rotates on the fixed tibia" },
          { t: [1.6, 3.2], at: "footR", dir: "up", label: "Studs fix the foot" }
        ],
        highlights: [{ t: [2.2, 6], at: "kneeR" }],
        impacts: [{ t: 2.6, at: "kneeR" }],
        slowmo: [{ t: [1.8, 3.0], rate: 0.3 }],
        captions: [
          { t: 0, text: "A soccer player runs and plants the right foot to change direction." },
          { t: 1.2, text: "Studs fix the foot while the knee is bent and carrying body weight." },
          { t: 2.0, text: "The body turns, so the femur rotates on the fixed tibia under load." },
          { t: 3.0, text: "The meniscus is trapped and sheared between femur and tibia, and it tears." },
          { t: 4.4, text: "Sharp joint-line pain; many players carry on, and the knee swells over the next day." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "kneeR",
        captions: [{ t: 0, text: "Zooming into the right knee from the front, with the patella reflected." }]
      },
      {
        type: "closeup", label: "Inside the knee", duration: 10, scene: "knee-anterior",
        actions: [
          { t: 0, do: "highlight", target: "medialMeniscus" },
          { t: 0.3, do: "label", target: "medialMeniscus", text: "Medial meniscus: tethered to capsule and deep MCL" },
          { t: 1.0, do: "arrow", at: "medialFemoralCondyle", dir: "inferior", label: "Compression in flexion" },
          { t: 1.0, do: "arrow", at: "jointLineMedial", dir: "lateral", label: "Rotational shear" },
          { t: 1.3, do: "compress", target: "medialMeniscus", amount: 0.5, dur: 1.2 },
          { t: 2.6, do: "tear", target: "medialMeniscus", pattern: "longitudinal", at: 0.8 },
          { t: 2.6, do: "impact", at: "jointLineMedial" },
          { t: 3.0, do: "label", target: "medialMeniscus", text: "Vertical longitudinal tear, posterior horn" },
          { t: 4.6, do: "tear", target: "medialMeniscus", pattern: "bucket-handle", at: 0.6 },
          { t: 4.9, do: "label", target: "medialMeniscus", text: "Displaced bucket-handle can lock the knee" },
          { t: 6.0, do: "effuse", target: "jointSpace", amount: 0.4, dur: 1.2 },
          { t: 6.4, do: "inflame", target: "capsule", amount: 0.3 },
          { t: 7.2, do: "camera", at: "jointLineMedial", zoom: 1.6, dur: 1 },
          { t: 7.6, do: "pain", at: "jointLineMedial" },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The C-shaped medial meniscus is anchored to the capsule, so it cannot slide out of the way." },
          { t: 1.1, text: "In flexion the condyle rolls back and loads the posterior horn while rotation shears it." },
          { t: 2.6, text: "A vertical longitudinal tear splits the posterior horn along its collagen fibres." },
          { t: 4.5, text: "If the tear extends, the inner fragment can flip into the notch: a bucket-handle tear." },
          { t: 6.0, text: "Synovitis and a gradual effusion follow over hours to a day." },
          { t: 7.4, text: "Pain is felt at the medial joint line, where the tender spot usually lies." }
        ]
      },
      {
        type: "micro", label: "Healing zones", duration: 9, tissue: "meniscus",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.4, stage: "loaded" }, { t: 2.8, stage: "tear" },
          { t: 4.6, stage: "red-zone-healing" }, { t: 6.8, stage: "white-zone-no-healing" }
        ],
        timeLabels: [{ t: 4.6, text: "Outer 10–25%: weeks 1–10" }, { t: 6.8, text: "Inner zone: no healing" }],
        captions: [
          { t: 0, text: "Circumferential collagen bundles, tied by radial fibres, run around the meniscus." },
          { t: 1.4, text: "Under load the bundles tense as hoop stress, spreading force over the cartilage." },
          { t: 2.8, text: "Compression and shear split the bundles apart along their length." },
          { t: 4.6, text: "In the vascular outer 10–25%, vessels bring a clot and cells that bridge the tear with scar." },
          { t: 6.8, text: "The avascular inner zone has no blood supply, so tears there cannot heal." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "LL5" }
};
