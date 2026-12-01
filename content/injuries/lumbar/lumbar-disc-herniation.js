export default {
  id: "lumbar-disc-herniation",
  name: "Lumbar disc herniation with radiculopathy",
  shortName: "Lumbar disc herniation",
  aka: ["slipped disc", "prolapsed disc", "herniated lumbar disc", "lumbar radiculopathy", "sciatica", "disc prolapse", "lumbar disc protrusion", "nerve root compression"],
  region: "lumbar",
  tissues: ["disc", "nerve"],
  onset: "acute-or-gradual",
  mechanismType: ["compression", "overuse"],
  populations: ["adults aged 30–50 years", "manual workers", "people with heavy lifting or prolonged sitting exposure", "recreational and strength athletes"],
  sports: ["weightlifting", "rowing", "golf", "football codes", "cricket"],
  urgency: "routine",
  summary: "Displacement of disc material through a fissured annulus, usually posterolaterally at L4–5 or L5–S1, irritating a nerve root and causing leg-dominant pain. Most cases settle without surgery.",
  keyFacts: [
    { label: "Typical recovery", value: "Most improve with non-surgical care; In one trial of severe sciatica lasting 6 to 12 weeks, 95% reported recovery at 1 year, with or without early surgery" },
    { label: "Natural history", value: "Herniations often resorb: pooled 70.4% overall, higher for extrusion and sequestration" },
    { label: "Key test", value: "Straight leg raise (pooled sensitivity 0.92, specificity 0.28 in surgical samples); crossed SLR specificity 0.90" },
    { label: "Imaging", value: "MRI only if surgery or injection is planned, or red flags are present; protrusions are seen in 29–43% of pain-free adults" },
    { label: "Peak age", value: "30–50 years; male to female about 2:1" },
    { label: "Red flag", value: "Cauda equina syndrome is a same-day emergency" }
  ],
  overview: "A lumbar disc herniation is displacement of disc material (nucleus pulposus or annulus fibrosus) beyond the intervertebral disc space. When the displaced material irritates or compresses a lumbar or sacral nerve root it produces radiculopathy, usually felt as leg-dominant pain (sciatica). The highest prevalence is among people aged 30 to 50 years, with a male to female ratio of about 2:1 [r1]. In clinical teaching, most symptomatic herniations occur at L4–5 and L5–S1, the levels enrolled in recent surgical trials [r2].\n\nA herniation on imaging is not the same as a painful herniation. Disc protrusion is present in 29% of pain-free 20-year-olds and 43% of pain-free 80-year-olds, and disc bulge in 30% and 84% respectively [r3]. The diagnosis therefore rests on a radicular history and examination that match the imaging, not on the scan alone.\n\nThe natural history is favourable. In a meta-analysis of 31 studies of conservatively treated herniations, 70.4% showed spontaneous resorption (87.8% of sequestrations, 66.9% of extrusions, 37.5% of protrusions and 13.3% of bulges), mostly within 6 months [r4]. Surgery gives faster relief of leg pain in severe sciatica but not a better outcome at 1 year [r5], although it was superior at 6 months for sciatica that had already lasted 4 to 12 months [r2]. The physiotherapist's job is to screen for the minority who need urgent surgical care, and otherwise to educate, keep the person active and rebuild load tolerance.",

  epidemiology: {
    text: "Herniated lumbar disc is most prevalent in people aged 30 to 50 years, with a male to female ratio of 2:1 [r1]. Low back pain in general is most often reported by people with physically demanding jobs, physical or mental comorbidities, smokers and people with obesity [r6]; these data are for low back pain as a whole rather than herniation specifically.",
    riskFactors: {
      intrinsic: [
        "Age 30–50 years [r1]",
        "Male sex (about 2:1) [r1]",
        "Pre-existing disc degeneration and annular fissuring; both are common and often painless [r3]",
        "Obesity and physical or mental comorbidity (risk factors for low back pain in general) [r6]"
      ],
      extrinsic: [
        "Repetitive or sustained lumbar flexion under load, the pattern that produced herniation in a laboratory disc model [r7]",
        "Physically demanding work (a risk factor for low back pain in general; lifting specifically was not examined) [r6]",
        "Smoking (a risk factor for low back pain in general) [r6]",
        "Prolonged slouched sitting and sudden unprepared loading (common clinical association; not tested in the sources reviewed)"
      ]
    }
  },

  mechanism: {
    summary: "Repeated or sustained lumbar flexion combined with compressive load, often with some axial rotation, increases tensile strain on the posterior and posterolateral annulus while the nucleus is squeezed backwards. Cumulative loading creates annular fissures, the nucleus tracks outward along them and eventually pushes through the outer annulus toward the spinal canal or foramen, where it contacts a nerve root.",
    sequence: [
      "The person lifts, lowers or bends repeatedly with a flexed lumbar spine (a stoop lift), or holds a loaded flexed posture for a prolonged period.",
      "Flexion closes the front of the disc and opens the back, so the nucleus is pushed posteriorly and the posterior annular fibres are stretched.",
      "Repeated cycles, with the compressive load of the trunk and the object lifted, create radial and concentric fissures in the posterior and posterolateral annulus.",
      "Nucleus material migrates along a fissure toward the periphery (annular fissure, then nucleus migration).",
      "The disc bulges, protrudes or extrudes beyond the posterior margin, most often posterolaterally where the posterior longitudinal ligament is thinnest.",
      "In the lateral recess the herniation presses on the traversing root (L5 for an L4–5 posterolateral herniation); a foraminal herniation affects the exiting root.",
      "Mechanical compression and the inflammatory chemistry of nucleus material combine to produce radicular pain, paraesthesia and, if compression is severe, weakness.",
      "Over weeks to months macrophages and new vessels remove extruded material and symptoms usually settle."
    ],
    variants: [
      { name: "Loaded flexion with rotation", description: "Combining loaded flexion with twisting is widely regarded as a high-risk combination for the posterolateral annulus, for example when lifting and turning. This is clinical teaching and was not directly tested in the human studies reviewed." },
      { name: "Sudden unprepared load", description: "A single event such as lifting while twisting, a fall or a cough or sneeze can be the final straw on an already fissured disc. The person recalls an event, but the structural change has often developed over a longer period." },
      { name: "Gradual onset without a clear event", description: "Many people with radiculopathy cannot recall a precipitating event. Sitting-related provocation and a slow progression of back pain to leg pain are common." },
      { name: "Far-lateral and foraminal herniation", description: "These affect the exiting root at that level (for example L4 for an L4–5 foraminal herniation) rather than the traversing root. They cause more thigh and shin pain, may be missed on routine MRI slices and tend to cause more severe pain." }
    ]
  },

  anatomy: {
    text: "The lumbar intervertebral disc has a gelatinous, water-rich nucleus pulposus surrounded by concentric lamellae of the annulus fibrosus, which are bounded above and below by cartilaginous endplates. The posterior annulus is covered by the posterior longitudinal ligament (PLL), which is strongest in the midline, so herniations tend to emerge posterolaterally. The traversing nerve root leaves the thecal sac, runs through the lateral recess beneath the superior articular process and exits at the foramen of the level below; the exiting root passes through the foramen at the level of the disc. A posterolateral herniation at L4–5 therefore usually compresses the traversing L5 root, and one at L5–S1 compresses S1. The multifidus and erector spinae stabilise and extend the segment, and the facet joints limit flexion, rotation and shear.",
    structures: [
      { name: "Nucleus pulposus", role: "Hydrated, proteoglycan-rich core that distributes compressive load and resists deformation" },
      { name: "Annulus fibrosus", role: "Concentric collagen lamellae that contain the nucleus and resist tension, torsion and shear; the posterior and posterolateral region is the usual site of failure" },
      { name: "Posterior longitudinal ligament", role: "Reinforces the posterior annulus centrally and is thinner laterally" },
      { name: "Traversing and exiting nerve roots", role: "Carry motor and sensory fibres; the dorsal root ganglion sits in the foramen and is sensitive to mechanical and chemical irritation" },
      { name: "Facet (zygapophyseal) joints", role: "Limit flexion, axial rotation and anterior shear, and share compressive load, especially in extension" },
      { name: "Multifidus and erector spinae", role: "Segmental and global extensor control of the lumbar spine; guard reflexively in acute pain" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Herniation is a failure of the annulus under combined flexion and compression. In porcine motion segments, herniation of the posterior and posterolateral annulus occurred with relatively modest compression but highly repetitive flexion–extension, and higher compression produced more frequent and more severe injuries [r7]. This is an in-vitro model using cervical segments, so it supports a mechanism of cumulative fatigue failure rather than proving the lumbar human pathway. A classic biomechanical paper framed disc prolapse as a hyperflexion injury [r8].\n\nPain does not simply track the size of the herniation. A review of the pathophysiology argues for a chemical component acting together with mechanical compression: disc surgery does not consistently relieve pain, large herniations are not always symptomatic, symptom severity and neurological signs correlate poorly with herniation size, and conservative treatment is often effective [r9]. Proinflammatory substances released by the nucleus pulposus, with tumour necrosis factor alpha (TNF-α) the leading candidate, are thought to sensitise a nerve root that is also mechanically deformed [r9]. Herniated tissue that shrinks on conservative care shows more neovascularisation and macrophage infiltration, which is the likely mechanism of spontaneous resorption [r10]. Herniations that contain a lot of cartilaginous endplate material, as in discs with Modic changes, contain less nucleus and fewer macrophages and vessels, and resorb poorly [r10].",
    structures: [
      { name: "Annulus fibrosus", effect: "Radial and concentric fissures in the posterior and posterolateral lamellae allow nucleus migration; the outer annulus may remain intact (protrusion) or be breached (extrusion)" },
      { name: "Nucleus pulposus", effect: "Displaced posteriorly; extruded material may migrate cranially or caudally or separate as a free fragment (sequestration)" },
      { name: "Traversing nerve root", effect: "Compressed in the lateral recess and exposed to nucleus-derived inflammatory mediators, producing radicular pain and, with sustained compression, conduction block" },
      { name: "Dorsal root ganglion", effect: "Particularly sensitive to mechanical and chemical irritation; ectopic discharge contributes to pain and paraesthesia" },
      { name: "Vertebral endplates", effect: "Cartilaginous endplate material can herniate with the nucleus, and Modic changes mark discs that resorb poorly [r10]" }
    ],
    muscles: [
      { name: "Multifidus and erector spinae", effect: "Reflex guarding and spasm in the acute phase; a lateral shift or antalgic posture is common. Local multifidus inhibition with prolonged pain is clinically described but was not tested in the sources reviewed" },
      { name: "Myotomal muscles of the affected root", effect: "Weakness with sustained root compression: L5 (ankle dorsiflexors, extensor hallucis longus, hip abductors) and S1 (plantarflexors, glutei)" },
      { name: "Hamstrings and calf", effect: "Protective tightness limits straight leg raise and reflects neural mechanosensitivity rather than true muscle shortening" },
      { name: "Deconditioned trunk and hip extensors", effect: "Disuse from prolonged rest or fear of movement reduces trunk endurance and tolerance of lifting" }
    ],
    cellular: [
      { phase: "Mechanical failure and exposure", timing: "Hours to days", description: "Annular fibres fail, nucleus material contacts the epineurium and dorsal root ganglion. Nucleus cells and extracellular matrix are immunologically exposed [r9]." },
      { phase: "Chemical inflammation", timing: "Days to ~6 weeks", description: "Pro-inflammatory mediators, including TNF-α, sensitise the nerve root and increase nociceptor firing. Pain is often at its worst in this window (clinical observation)." },
      { phase: "Macrophage resorption and neovascularisation", timing: "~2 weeks to 6 months", description: "Macrophages infiltrate and new vessels grow into the herniated tissue, shrinking it. Most resorption occurs within 6 months of conservative treatment [r4,r10]." },
      { phase: "Neural recovery and remodelling", timing: "Months", description: "Nerve root function recovers as compression and inflammation resolve; the annulus heals with fibrous tissue, so the disc is often left narrowed and degenerate." }
    ],
    systems: [
      { system: "Nervous system (peripheral)", effect: "Mechanical and chemical irritation of the root and dorsal root ganglion produces radicular pain, paraesthesia and, with conduction block, sensory loss, weakness and reflex change [r9]" },
      { system: "Nervous system (central)", effect: "Central pain-modulating mechanisms and pain cognitions have important roles in persistent disabling low back pain [r6]; in some people pain persists after the herniation has resolved (clinical observation)" },
      { system: "Immune and inflammatory", effect: "The nucleus is immunogenic when exposed outside the annulus; macrophages both amplify inflammation and clear the extruded tissue [r9,r10]" },
      { system: "Vascular", effect: "Compression and inflammation are thought to impair intraneural blood flow (largely animal evidence, not tested in the sources reviewed); neovascularisation of the herniated tissue is part of resorption [r10]" },
      { system: "Psychological and behavioural", effect: "Initial high pain intensity, psychological distress and pain at multiple sites increase the risk of persistent disabling low back pain [r6]; fear of movement and catastrophising can prolong disability" },
      { system: "Musculoskeletal chain", effect: "Antalgic posture, hip flexor and hamstring guarding and reduced walking tolerance alter loading across the lumbar spine, pelvis and hips" }
    ]
  },

  grading: {
    system: "Morphological classification of herniation (standard nomenclature)",
    grades: [
      { grade: "Bulge", description: "Broad-based, symmetrical extension of the annulus beyond the vertebral margins without focal herniation. Often asymptomatic.", prognosis: "Resorption in 13.3% in a pooled analysis [r4]; bulges are common in pain-free people [r3]" },
      { grade: "Protrusion", description: "Focal herniation in which the base against the parent disc is wider than any other diameter of the displaced material; the outer annulus is contained.", prognosis: "Resorption in 37.5% in a pooled analysis [r4]" },
      { grade: "Extrusion", description: "Displaced material is wider beyond the disc space than at its base (or has lost continuity with the parent disc); the outer annulus is breached. May migrate cranially or caudally.", prognosis: "Resorption in 66.9% in a pooled analysis [r4]" },
      { grade: "Sequestration", description: "A free fragment of disc material that has lost continuity with the parent disc and can lie in the canal at a different level.", prognosis: "Highest resorption rate in a pooled analysis, 87.8% [r4]; surgery is still considered if neurological deficit progresses or pain is intractable" }
    ]
  },

  timeframes: {
    summary: "Resorption of the herniated disc occurs mainly within 6 months of conservative treatment [r4]. In a trial of patients with 6 to 12 weeks of severe sciatica, the probability of perceived recovery at 1 year was 95% in both the early-surgery and conservative arms [r5].",
    healing: [
      { phase: "Acute inflammatory radiculopathy", startDay: 0, endDay: 42, description: "Mechanical and chemical nerve root irritation; pain is highest and sleep and sitting are often disturbed" },
      { phase: "Resorption and neural recovery", startDay: 14, endDay: 180, description: "Macrophage-mediated resorption of herniated tissue, mostly within 6 months [r4]; leg pain and neurological signs improve" },
      { phase: "Remodelling and return to full loading", startDay: 42, endDay: 365, description: "Graded restoration of trunk and hip capacity and lifting tolerance; the annulus heals with fibrous tissue" }
    ],
    milestones: [
      { label: "Walking and light daily activity tolerated", day: 14, note: "Typical clinical expectation; varies widely" },
      { label: "Review point for severe, non-improving leg pain", day: 42, note: "The Dutch trial enrolled patients with severe sciatica of 6–12 weeks' duration [r5]" },
      { label: "Return to usual work (modified duties earlier)", day: 84, note: "Typical clinical expectation; not a validated criterion" },
      { label: "Surgery considered for sciatica persisting 4–12 months", day: 120, note: "Microdiscectomy gave lower leg pain at 6 months than 6 months of non-operative care in a single-centre trial [r2]" },
      { label: "Most spontaneous resorption has occurred", day: 180, note: "Pooled data [r4]" }
    ],
    returnToSport: "Often 6–12 weeks after non-operative recovery and longer after surgery or with a motor deficit, but criteria-based, not time-based. No validated disc-specific return-to-sport (RTS) criteria were identified, so the criteria below reflect clinical convention."
  },

  clinicalPresentation: {
    symptoms: [
      "Unilateral leg pain that is equal to or worse than back pain, radiating below the knee in a dermatomal pattern (L5: lateral shin and dorsum of foot; S1: posterior calf and lateral foot)",
      "Pins and needles or numbness in the same distribution",
      "Pain aggravated by sitting, forward bending, coughing, sneezing or straining; eased by lying, walking or standing in a position of comfort",
      "Weakness, such as a foot that slaps or catches (L5) or difficulty rising on the toes (S1)",
      "Night pain and difficulty finding a comfortable position in the acute phase"
    ],
    signs: [
      "Antalgic posture, often a lateral shift away from or toward the painful side",
      "Reduced and painful lumbar flexion; extension may be less provocative",
      "Positive straight leg raise or slump test reproducing leg pain",
      "Myotomal weakness (for example ankle dorsiflexion, great toe extension, plantarflexion), dermatomal sensory change or a diminished ankle reflex",
      "Reflex paraspinal guarding and tenderness"
    ]
  },

  assessment: {
    subjective: [
      "Distribution, quality and relative intensity of back versus leg pain, and how far below the knee it extends",
      "Aggravating and easing postures (sitting, flexion, walking, lying) and the response to coughing or straining",
      "Mechanism and time course: a lifting event, repetitive flexion, prolonged sitting, or insidious onset",
      "Neurological symptoms: numbness, weakness, foot drop, change in bladder, bowel or sexual function",
      "Red flag screening: previous cancer, age, steroid use, fever, trauma, unexplained weight loss, night or constant pain [r11]",
      "Yellow flags: distress, fear of movement, belief that rest is needed, work and compensation factors [r6]",
      "Work demands, goals and sleep quality"
    ],
    observation: ["Lateral shift or sciatic scoliosis", "Antalgic gait, avoidance of sitting or protective standing posture", "Foot slap or steppage gait (L5 weakness), reduced push-off (S1)", "Loss of normal lumbar lordosis or guarded movement"],
    palpation: ["Paraspinal tenderness and guarding at the symptomatic level (nonspecific)", "Sciatic notch and posterior thigh tenderness (neural mechanosensitivity); tenderness alone does not confirm radiculopathy"],
    rangeOfMotion: ["Active lumbar flexion, extension and side flexion, noting the effect of each on leg symptoms", "Repeated movements and sustained postures to look for centralisation or peripheralisation (directional preference)", "Hip range of motion to exclude hip pathology as the pain source"],
    strength: ["Myotomes L2–S1 bilaterally, including heel and toe walk and single-leg calf raise repetitions to detect subtle S1 weakness", "Hip abduction (L5) and ankle dorsiflexion/great toe extension (L4–L5)"],
    neuro: ["Dermatomal light touch and pinprick", "Knee and ankle reflexes", "Sacral sensation and bladder, bowel and sexual function screening in any suspected cauda equina syndrome", "Document a baseline and re-test myotomes at every visit to detect progression"],
    functional: ["Sit-to-stand and sitting tolerance", "Squat and hip hinge technique", "Walking tolerance and ability to lift an object from the floor"],
    specialTests: [
      { name: "Straight leg raise (SLR)", purpose: "Tension on the L5 and S1 nerve roots to identify radiculopathy due to disc herniation", procedure: "Supine, examiner lifts the extended leg by the heel, stopping at reproduction of leg pain. Dorsiflexing the foot or adding hip adduction increases the load.", positive: "Reproduction of radicular leg pain (not just posterior thigh stretch), commonly between roughly 30° and 70° of hip flexion (clinical convention)", sensitivity: "0.92 (95% CI 0.87–0.95), pooled, surgical populations", specificity: "0.28 (95% CI 0.18–0.40), pooled, surgical populations", refs: ["r12"] },
      { name: "Crossed (well-leg) SLR", purpose: "A highly specific sign of disc herniation with root compression", procedure: "Raise the asymptomatic leg and record whether pain is provoked in the symptomatic leg.", positive: "Reproduction of leg pain on the affected side", sensitivity: "0.28 (95% CI 0.22–0.35), pooled", specificity: "0.90 (95% CI 0.85–0.94), pooled", refs: ["r12"] },
      { name: "Slump test", purpose: "Neural tension test that adds trunk and neck flexion to the leg raise", procedure: "Seated slumped; add neck flexion, knee extension and ankle dorsiflexion in sequence until symptoms are reproduced; release neck flexion to see if symptoms ease.", positive: "Reproduction of familiar leg symptoms that changes with neck position", sensitivity: "0.84 in one single-examiner study of 75 patients (SLR 0.52 in the same study)", specificity: "0.83 in the same study (SLR 0.89)", refs: ["r12", "r13"] },
      { name: "Neurological screen (myotomes, dermatomes, reflexes)", purpose: "Identify and track root involvement and progression", procedure: "Test L2–S1 myotomes, light touch and pinprick, and knee and ankle reflexes bilaterally.", positive: "Weakness, sensory loss or reduced reflex in the distribution of the suspected root. Used alone, the diagnostic performance of most of these tests was poor, so interpret them together with the history and neural tension signs [r12].", refs: ["r12"] },
      { name: "Femoral nerve stretch (prone knee bend)", purpose: "Upper lumbar (L2–L4) root involvement, for anterior thigh pain", procedure: "Prone, passively flex the knee, with or without hip extension.", positive: "Reproduction of anterior thigh pain. No accuracy figures were identified in the sources reviewed.", refs: [] }
    ],
    clinicalRules: [
      { name: "Cauda equina screen", description: "Ask about saddle sensory change, bladder retention or loss of urinary sensation, faecal incontinence, sexual dysfunction and bilateral leg symptoms or weakness. Any positive item is a same-day emergency referral. Cauda equina syndrome most often follows a large central herniation [r14]." },
      { name: "Radicular versus somatic referred pain", description: "Leg pain below the knee in a dermatomal pattern with neural tension or neurological signs supports radiculopathy; non-dermatomal, poorly localised leg pain above the knee is more consistent with somatic referral from the disc, facet or sacroiliac joint." }
    ],
    outcomeMeasures: [
      { name: "Numeric Pain Rating Scale or visual analogue scale for leg and back pain, separately", use: "Leg pain was the primary outcome in the surgical trial of persistent sciatica [r2]" },
      { name: "Oswestry Disability Index (ODI)", use: "Disability measure used as the primary outcome in the oral steroid trial and as a secondary outcome in the surgical trial [r2,r15]" },
      { name: "Roland-Morris Disability Questionnaire", use: "Used as a primary outcome in the Dutch surgical trial [r5]" },
      { name: "Patient-Specific Functional Scale", use: "Individual goals such as sitting for a work meeting or lifting a child" },
      { name: "Neurological examination record (myotomes, reflexes, sensation)", use: "Serial documentation to detect improvement or progression" }
    ],
    imaging: [
      { modality: "MRI of the lumbar spine", indication: "Suspected cauda equina syndrome (emergency); progressive or severe neurological deficit; persistent disabling radicular pain where surgery or an epidural injection is being considered; suspected infection or malignancy. Not for routine early use. Guidelines warn against inappropriately high use of imaging [r16].", findings: "Protrusion, extrusion or sequestration concordant with the symptomatic root, with root displacement or compression in the lateral recess or foramen. Because disc protrusion, bulge and annular fissure appear in pain-free adults [r3], concordance with the clinical level is essential." },
      { modality: "CT or CT myelography", indication: "When MRI is contraindicated or bony detail is needed for surgical planning", findings: "Calcified herniation, canal and foraminal dimensions, bony stenosis" },
      { modality: "Plain radiographs", indication: "Not helpful for disc herniation; only if fracture, instability or deformity is suspected", findings: "Disc height loss, alignment; the disc and nerve root cannot be seen" }
    ]
  },

  differentials: [
    { name: "Cauda equina syndrome", id: "cauda-equina-syndrome", distinguishing: "Bilateral leg symptoms, saddle sensory loss and bladder or bowel dysfunction. Most often caused by a large central herniation [r14]; an emergency, not a differential to be 'ruled out later'." },
    { name: "Lumbar spinal stenosis", id: "lumbar-spinal-stenosis", distinguishing: "Older age, bilateral buttock or leg symptoms provoked by walking and extension and eased by sitting or flexion (neurogenic claudication)." },
    { name: "Lumbar facet joint pain", id: "lumbar-facet-joint-pain", distinguishing: "Back pain with non-dermatomal referral to the buttock or thigh, no neurological signs, no neural tension signs." },
    { name: "Sacroiliac joint pain", id: "sacroiliac-joint-pain", distinguishing: "Pain below L5 around the posterior superior iliac spine, a cluster of provocation tests and no neurological signs." },
    { name: "Spondylolisthesis", id: "spondylolisthesis", distinguishing: "Radiographic slip, often with a step on palpation; may coexist with root compression in the foramen." },
    { name: "Deep gluteal syndrome (piriformis/sciatic entrapment)", id: "deep-gluteal-syndrome", distinguishing: "Buttock-dominant pain with sitting, local tenderness near the sciatic notch and no lumbar movement dependence." },
    { name: "Proximal hamstring tendinopathy", id: "proximal-hamstring-tendinopathy", distinguishing: "Ischial pain on sitting and loaded hip flexion, local palpation reproduces symptoms and neural tests are negative." },
    { name: "Vertebral fracture, infection or malignancy", distinguishing: "Constant or night pain, systemic features, history of cancer, steroid use or significant trauma; see red flags [r11]." }
  ],
  redFlags: [
    "EMERGENCY: possible cauda equina syndrome. New urinary retention or loss of bladder sensation, faecal incontinence, saddle (perineal) numbness, new sexual dysfunction, or bilateral leg pain or weakness. Send to an emergency department the same day for urgent MRI and surgical review; incomplete cauda equina syndrome (without retention) has a better prognosis if decompressed before it progresses to retention [r14].",
    "Progressive or severe motor deficit (for example foot drop, or loss of one grade of power on serial testing): arrange urgent spinal surgical review, ideally within 24 hours (clinical convention).",
    "Features of fracture, malignancy or infection: history of cancer, age over about 50 with unexplained pain, prolonged corticosteroid use, severe trauma, fever, weight loss, intravenous drug use, or constant night pain (clinical convention). For fracture and malignancy, few individual flags are strongly informative, so look for combinations [r11].",
    "Severe, intractable radicular pain not controlled with appropriate analgesia: seek medical review for analgesic escalation and early specialist opinion.",
    "Bilateral or multi-level neurological signs, or upper motor neuron signs (clonus, extensor plantar): consider myelopathy or central pathology and refer."
  ],

  management: {
    principles: "Most people with a lumbar disc herniation and radiculopathy recover without surgery, so the default plan is education, reassurance about the favourable natural history, staying active within symptom limits, time-limited analgesia and graded exercise [r4,r16]. Guidelines emphasise a biopsychosocial approach, prudent use of imaging and medication, and avoidance of rest [r16]. Referral for a surgical opinion is for progressive or severe motor deficit, suspected cauda equina syndrome, and persistent disabling radicular pain that has not improved with appropriate care. Early surgery speeds the relief of leg pain in severe sciatica but does not change the 1-year outcome [r5]; for sciatica persisting 4 to 12 months, microdiscectomy gave lower leg pain at 6 months than non-operative care [r2]. The decision is therefore a shared one.",
    medical: [
      { name: "Simple analgesia and short-course NSAIDs", description: "Commonly used for symptom control during the acute phase. A systematic review of drug trials for sciatica found evidence of low to moderate quality, and most pooled estimates did not favour active drugs over placebo, so benefit should not be promised [r17].", evidence: "limited", recommendation: "consider", refs: ["r17"] },
      { name: "Short course of oral corticosteroids", description: "A 15-day prednisone taper (60, 40 then 20 mg, each for 5 days) gave a modest improvement in function at 3 weeks (ODI 6.4 points) but no significant pain benefit and more adverse events (49.2% vs 23.9%) in one large trial [r15]. Pooled data from 2 earlier trials showed a short-term benefit [r17]. Results conflict and the effect is small.", evidence: "conflicting", recommendation: "consider", refs: ["r17", "r15"] },
      { name: "Gabapentinoids (pregabalin)", description: "Pregabalin did not reduce leg pain intensity at 8 weeks compared with placebo (adjusted mean difference 0.5, 95% CI −0.2 to 1.2) and caused more adverse events, notably dizziness [r18].", evidence: "moderate", recommendation: "not-recommended", refs: ["r18"] },
      { name: "Epidural corticosteroid injection", description: "Gives a small, short-term reduction in leg pain (mean difference −6.2 on a 0–100 scale) and disability (−3.1); long-term effects were smaller and not significant [r19]. The effect is below the proposed 10–30 point threshold for clinical importance, and the Lancet series flagged inappropriately high use of spinal injections [r16,r19]. Reserve for selected patients with severe radicular pain who want a short-term bridge.", evidence: "moderate", recommendation: "consider", refs: ["r16", "r19"] },
      { name: "Microdiscectomy", description: "In severe sciatica of 6–12 weeks, early surgery relieved leg pain faster than prolonged conservative care with surgery if needed, but outcomes at 1 year were similar [r5]. In sciatica lasting 4–12 months, leg pain at 6 months was 2.8 after surgery versus 5.2 after non-operative care (adjusted difference 2.4, 95% CI 1.4–3.4); 34% of the non-operative group crossed over to surgery [r2]. Urgent decompression is indicated for cauda equina syndrome and progressive deficit.", evidence: "moderate", recommendation: "consider", refs: ["r5", "r2"] }
    ],
    physio: [
      { name: "Education and reassurance on natural history", description: "Explain that most herniations improve [r4] and that scan findings are common in pain-free people [r3]. Guidelines recommend education that supports self-management and resumption of normal activities [r16]; delivering it individually rather than as a leaflet is clinical convention.", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r4", "r16"] },
      { name: "Staying active and graded walking", description: "Resume normal activities within symptom limits instead of prolonged rest. Guidelines recommend resumption of normal activities, and the Lancet series lists rest as one of the inappropriately overused responses [r16].", evidence: "moderate", recommendation: "recommended", refs: ["r16"] },
      { name: "Exercise therapy (trunk muscle activation, strengthening and endurance)", description: "The 2021 JOSPT guideline states that physical therapists may use exercise, including trunk strengthening and endurance and specific trunk muscle activation, to reduce pain and disability in acute low back pain with leg pain [r20]. The evidence relates to low back pain with leg pain rather than imaging-confirmed herniation.", evidence: "limited", recommendation: "consider", refs: ["r20"] },
      { name: "Mechanical Diagnosis and Therapy (directional preference exercises)", description: "Repeated movements to find a direction that centralises or reduces leg symptoms, then prescribing that direction (often extension) and avoiding the provocative direction. The JOSPT guideline says physical therapists can use MDT for acute low back pain; the evidence is not specific to radiculopathy [r20].", evidence: "limited", recommendation: "consider", refs: ["r20"] },
      { name: "Neural mobilisation (sliders)", description: "Gentle sliders, not tensioners, once irritability is low. The guideline says physical therapists may use neural mobilisation with other treatments for short-term benefit in chronic low back pain with leg pain; there is no direct evidence for acute radiculopathy in the sources reviewed [r20].", evidence: "limited", recommendation: "consider", refs: ["r20"] },
      { name: "Joint mobilisation or manipulation and soft tissue work", description: "The guideline recommends thrust or non-thrust mobilisation for acute low back pain and says it may be used in chronic low back pain with leg pain. Use for symptom relief to enable movement and avoid forceful end-range techniques into a clearly irritable radiculopathy [r20].", evidence: "limited", recommendation: "consider", refs: ["r20"] },
      { name: "Mechanical traction", description: "The guideline recommends against mechanical traction for chronic low back pain with leg pain because of a lack of benefit when added to other interventions. Acute radiculopathy was not addressed separately [r20].", evidence: "limited", recommendation: "not-recommended", refs: ["r20"] },
      { name: "Psychosocial screening and pacing", description: "Identify distress and multi-site pain, which increase the risk of persistent disabling low back pain [r6]; guidelines recommend psychological programmes for those with persistent symptoms [r16]. Graded exposure and activity pacing for fear of movement are clinical convention.", evidence: "limited", recommendation: "recommended", refs: ["r6", "r16"] },
      { name: "Post-discectomy rehabilitation", description: "The guideline says physical therapists can use general exercise for low back pain after lumbar spine surgery and may use general education covering postsurgical precautions and resuming activity; follow the surgeon's protocol [r20].", evidence: "limited", recommendation: "consider", refs: ["r20"] }
    ],
    education: [
      "Most disc herniations improve on their own over weeks to months, and the herniated material often shrinks. Your nerve is irritated, and most people recover; tell us promptly if weakness is getting worse.",
      "A scan finding does not equal damage. Many pain-free people have bulges and protrusions, so we treat you and not the picture.",
      "Staying gently active is safer and faster than bed rest. Walk in short, frequent bouts and change position often; avoid sitting for long periods early on.",
      "Leg pain usually reduces before back pain, and numbness can lag behind. The leg pain moving higher up the leg (centralising) is a good sign.",
      "Contact us or go to an emergency department the same day if you develop numbness around the genitals or buttocks, difficulty passing urine, loss of bowel control, or weakness that is getting worse.",
      "Surgery is an option if severe leg pain does not settle, but it speeds recovery in severe sciatica, with similar 1-year outcomes in one trial; for sciatica lasting 4 to 12 months, another trial found less leg pain at 6 months after surgery."
    ]
  },

  rehab: {
    overview: "Progression is criteria-based and driven by the leg-pain and neurological trajectory rather than the calendar. Start with education, walking and a movement direction that reduces leg symptoms; then rebuild trunk and hip control, then strength and lifting capacity, then job- or sport-specific exposure, including graded reintroduction of loaded flexion that the person fears [r16,r20]. Dosages below are typical clinical conventions, not trial-derived. The 2021 JOSPT guideline supports exercise for low back pain with leg pain but does not specify a regimen for disc herniation [r20]. Stop any exercise that peripheralises symptoms (moves them further down the leg) or worsens neurological signs, and re-check the neurological status at each visit.",
    stages: [
      {
        name: "Settle & stay active",
        timeframe: "Weeks 0–3 (typical; criteria override time)",
        goals: ["Leg pain trending down and sleep improving", "Walking 20 minutes without increasing leg symptoms", "Understand the favourable natural history and what to avoid early", "Find a movement or posture that reduces or centralises leg symptoms"],
        precautions: ["Refer the same day for any new bladder, bowel or saddle symptoms, bilateral symptoms or rapidly progressing weakness [r14]", "Do not repeat a movement that peripheralises leg pain", "Avoid prolonged slouched sitting and repeated loaded end-range flexion early (clinical convention)"],
        exercises: [
          { name: "Short, frequent walks", dosage: "5–15 minutes, 3–6 times a day, as symptoms allow, adding about 10% every few days (clinical convention)", cues: "Walk tall, relaxed arm swing; stop before leg pain builds", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Directional preference exercise (for example prone lying then prone press-up if it centralises)", dosage: "8–10 repetitions every 2 hours while awake, only if leg symptoms centralise or reduce (clinical convention)", cues: "Relax the buttocks and let the back sag; stop if pain moves further down the leg", figure: { pose: "ex-prone-press-up", view: "lateral", props: ["mat"] } },
          { name: "Cat–camel in pain-free range", dosage: "2 sets of 10 slow repetitions, 3–4 times a day (clinical convention)", cues: "Small, smooth range; breathe throughout", figure: { pose: "ex-cat-camel", view: "lateral", props: ["mat"] } },
          { name: "Seated slump slider (neural glide)", dosage: "1–2 sets of 10 gentle repetitions once or twice daily, only if leg symptoms do not linger afterwards (clinical convention)", cues: "Slide, do not tension: knee extends as the head lowers, then the reverse", figure: { pose: "ex-slump-glide", view: "lateral", props: ["chair"] } },
          { name: "Supine abdominal bracing with breathing", dosage: "10 repetitions of 5-second holds, twice daily (clinical convention)", cues: "Gentle co-contraction, not maximal bracing" }
        ],
        progressionCriteria: ["Resting leg pain 4/10 or less and sleep not routinely disturbed", "Walking 20 minutes tolerated without provoking leg symptoms", "Neurological signs stable or improving on repeat examination", "Able to repeat the preferred movement without peripheralisation"]
      },
      {
        name: "Restore movement & trunk control",
        timeframe: "Weeks 3–8",
        goals: ["Normal pain-free lumbar movement without leg symptoms", "Segmental and global trunk control in neutral", "Sitting tolerance of at least 45–60 minutes", "Basic hip hinge pattern"],
        precautions: ["Progress a new load only if leg symptoms are no worse after 24 hours (clinical convention)", "Keep neural sliders gentle; do not tension the nerve"],
        exercises: [
          { name: "Bird-dog", dosage: "3 sets of 8 repetitions per side with 5-second holds, daily (clinical convention)", cues: "Level pelvis; reach long rather than high", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Dead bug", dosage: "3 sets of 8 repetitions per side, daily (clinical convention)", cues: "Keep the low back flat on the floor as the limbs move", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Side plank (knees, then feet)", dosage: "3 holds of 15–30 seconds per side, building to 45 seconds (clinical convention)", cues: "Stack the hips, lift the waist off the floor", figure: { pose: "ex-side-plank", view: "lateral", props: ["mat"] } },
          { name: "Glute bridge", dosage: "3 sets of 10 repetitions with a 3-second hold, daily (clinical convention)", cues: "Drive through the heels; ribs down, avoid arching the low back", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Hip hinge pattern with dowel or light weight", dosage: "3 sets of 10 repetitions, 3 times a week (clinical convention)", cues: "Push the hips back, keep the dowel in contact with head, upper back and sacrum", figure: { pose: "ex-rdl", view: "lateral" } }
        ],
        progressionCriteria: ["Leg pain 2/10 or less during daily tasks", "Normal lumbar flexion and extension without peripheralisation", "Side plank at least 30 seconds each side with similar technique (clinical convention)", "Neurological deficit stable or improving"]
      },
      {
        name: "Build strength & lifting capacity",
        timeframe: "Weeks 8–12",
        goals: ["Restore hip and trunk strength and endurance", "Lift from the floor with good technique at progressive loads", "Rebuild confidence in loaded forward bending"],
        precautions: ["Increase load or repetitions by roughly 5–10% a week, one variable at a time (clinical convention)", "Hold back if radicular symptoms return or progress"],
        exercises: [
          { name: "Hip thrust", dosage: "3 sets of 8–10 repetitions at a load that leaves 2–3 repetitions in reserve, 2–3 times a week (clinical convention)", cues: "Posterior pelvic tilt at the top; chin tucked", figure: { pose: "ex-hip-thrust", view: "lateral", props: ["bench"] } },
          { name: "Romanian deadlift or trap-bar deadlift", dosage: "3 sets of 6–8 repetitions, progressive load, 2 times a week (clinical convention)", cues: "Hinge from the hips, lats on, bar close to the legs", figure: { pose: "ex-rdl", view: "lateral", props: ["barbell"] } },
          { name: "Goblet squat", dosage: "3 sets of 8–10 repetitions, 2 times a week (clinical convention)", cues: "Knees track over the toes, trunk upright", figure: { pose: "lift-squat", view: "lateral", props: ["kettlebell"] } },
          { name: "Forearm plank", dosage: "3 holds of 30–45 seconds, 3 times a week (clinical convention)", cues: "Straight line from head to heels; squeeze the glutes", figure: { pose: "ex-plank", view: "lateral", props: ["mat"] } },
          { name: "Farmer carry", dosage: "3 carries of 20–30 metres at a challenging load, 2 times a week (clinical convention)", cues: "Walk tall, avoid leaning to the loaded side" }
        ],
        progressionCriteria: ["No leg pain provoked by training loads", "Deadlift or squat with a load meaningful for the person's work or sport and technique maintained", "Plank 45 seconds or more and side plank symmetry within about 10% (clinical convention)", "Fear of loaded forward bending low (for example Fear-Avoidance Beliefs or the person's own rating)"]
      },
      {
        name: "Return to work & sport",
        timeframe: "Week 12 onward",
        goals: ["Meet the physical demands of the job or sport", "Graded exposure to repeated loaded flexion in a controlled way", "Self-management plan for flare-ups"],
        precautions: ["Return to full duties through graded steps, not in a single step", "If there was a motor deficit or surgery, follow the surgeon's protocol and confirm clearance"],
        exercises: [
          { name: "Graded floor-to-waist box lift", dosage: "3 sets of 5–8 repetitions, starting at roughly half the work load and increasing weekly (clinical convention)", cues: "Choose the technique that suits the person; neither squat nor stoop is mandatory, but progress to the load and posture the job needs", figure: { pose: "lift-stoop", view: "lateral", props: ["box"] } },
          { name: "Squat lift from the floor with carry", dosage: "4 sets of 6 repetitions at work-simulation loads, 2–3 times a week (clinical convention)", cues: "Load close to the body; exhale on the effort", figure: { pose: "lift-squat", view: "lateral", props: ["box"] } },
          { name: "Anti-rotation and rotational power drills", dosage: "3 sets of 8 per side, building speed progressively (clinical convention)", cues: "Control the pelvis; rotate through the hips and thoracic spine" },
          { name: "Sport-specific drills (for example running, throwing or hop progressions)", dosage: "Build from a fraction of usual volume in steps of roughly 10–20% a week (clinical convention)", cues: "Stop the session if leg symptoms return", figure: { pose: "ex-hop", view: "lateral" } }
        ],
        progressionCriteria: ["Full job or sport demands completed without leg symptoms", "Return-to-activity criteria below met", "Written self-management and flare-up plan agreed"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No validated return-to-sport (RTS) criteria specific to lumbar disc herniation were identified in the sources reviewed; the criteria below reflect clinical convention",
      "Leg pain absent or 1–2/10 during work and sport tasks, with no peripheralisation",
      "Neurological examination stable or normal; motor power equal to the other side or plateaued (agree with the surgeon after surgery)",
      "Full lumbar range of movement without leg symptoms",
      "Trunk and hip endurance and strength adequate for the demands (side plank symmetry within about 10%)",
      "Able to perform repeated lifts at the load and posture required for the job or sport",
      "Low fear of loaded forward bending and a flare-up plan in place"
    ],
    tests: [
      "Side plank endurance, both sides (symmetry)",
      "Slump and SLR repeated and compared with baseline",
      "Repeated floor-to-waist lift at 50–75% of work load for 10 repetitions (clinical convention)",
      "Single-leg squat and hip hinge movement quality",
      "Oswestry Disability Index or Patient-Specific Functional Scale against the person's goal"
    ]
  },

  prognosis: "The prognosis is favourable. In patients with 6 to 12 weeks of severe sciatica, the probability of perceived recovery at 1 year was 95% whether they had early surgery or conservative care, although 39% of the conservative group went on to surgery after a mean of 18.7 weeks [r5]. Resorption of herniated tissue occurs in about 70% of conservatively treated herniations (higher with extrusion and sequestration) and mostly within 6 months [r4]. Resorption is less likely when Modic changes are present [r10]. When sciatica has already persisted for 4 to 12 months, 34% of those given non-operative care crossed over to surgery by a median of 11 months, and leg pain at 6 months was lower after microdiscectomy [r2]. Persistent disabling low back pain is more likely with high initial pain intensity, psychological distress and pain at multiple sites [r6]. Repeat herniation after surgery is uncommon in trial data (1 repeat surgery among the 64 operated patients in one trial) but the figures are small [r2].",
  prevention: [
    "No intervention has been shown to prevent disc herniation specifically; the strategies below are extrapolated from laboratory and general low back pain evidence.",
    "Vary posture and avoid repetitive end-range flexion under load for long periods, because repeated flexion with compression produced herniation in a laboratory model [r7].",
    "Build and maintain general fitness and trunk and hip strength, in line with guideline emphasis on exercise and activity [r16].",
    "Address modifiable risk factors for low back pain: smoking, obesity and physically demanding work without recovery [r6]."
  ],
  clinicalPearls: [
    "Match the scan to the leg. Dermatomal pain below the knee, a neural tension sign and a concordant MRI level support radiculopathy; protrusions appear in 29–43% of pain-free adults and symptom severity correlates poorly with herniation size [r3,r9].",
    "Larger can resolve better: extruded and sequestered fragments resorb more often (66.9–87.8%) than contained protrusions (37.5%) [r4]. Reassure, but keep checking motor function.",
    "A negative SLR does not exclude a herniation. SLR is sensitive in surgical samples (0.92) but poorly specific (0.28), and a positive crossed SLR is the most specific sign (0.90) [r12]. The slump test had higher sensitivity than SLR in one small single-examiner study [r13].",
    "Progression, not the initial deficit, drives urgency. Re-test myotomes and reflexes at every early visit and document them.",
    "Ask every person with leg pain about bladder, bowel and saddle sensation and record the answers. Incomplete cauda equina syndrome with a better prognosis may be missed if the questions are not asked [r14].",
    "Use the leg-pain response as the compass: if a direction or posture centralises or reduces leg pain, load that direction; if it peripheralises, stop and change course."
  ],
  related: ["cauda-equina-syndrome", "lumbar-spinal-stenosis", "acute-low-back-pain", "lumbar-facet-joint-pain", "spondylolisthesis", "sacroiliac-joint-pain"],

  references: [
    { id: "r1", citation: "Jordan J, Konstantinou K, O'Dowd J. Herniated lumbar disc. BMJ Clin Evid. 2011;2011:1118.", pmid: "21711958", type: "systematic-review", year: 2011 },
    { id: "r2", citation: "Bailey CS, Rasoulinejad P, Taylor D, et al. Surgery versus conservative care for persistent sciatica lasting 4 to 12 months. N Engl J Med. 2020;382(12):1093-102.", pmid: "32187469", doi: "10.1056/NEJMoa1912658", type: "rct", year: 2020 },
    { id: "r3", citation: "Brinjikji W, Luetmer PH, Comstock B, et al. Systematic literature review of imaging features of spinal degeneration in asymptomatic populations. AJNR Am J Neuroradiol. 2015;36(4):811-6.", pmid: "25430861", doi: "10.3174/ajnr.A4173", type: "systematic-review", year: 2015 },
    { id: "r4", citation: "Zou T, Liu XY, Wang PC, et al. Incidence of spontaneous resorption of lumbar disc herniation: a meta-analysis. Clin Spine Surg. 2024;37(6):256-69.", pmid: "37559207", doi: "10.1097/BSD.0000000000001490", type: "meta-analysis", year: 2024 },
    { id: "r5", citation: "Peul WC, van Houwelingen HC, van den Hout WB, et al. Surgery versus prolonged conservative treatment for sciatica. N Engl J Med. 2007;356(22):2245-56.", pmid: "17538084", doi: "10.1056/NEJMoa064039", type: "rct", year: 2007 },
    { id: "r6", citation: "Hartvigsen J, Hancock MJ, Kongsted A, et al. What low back pain is and why we need to pay attention. Lancet. 2018;391(10137):2356-67.", pmid: "29573870", doi: "10.1016/S0140-6736(18)30480-X", type: "narrative-review", year: 2018 },
    { id: "r7", citation: "Callaghan JP, McGill SM. Intervertebral disc herniation: studies on a porcine model exposed to highly repetitive flexion/extension motion with compressive force. Clin Biomech (Bristol). 2001;16(1):28-37.", pmid: "11114441", doi: "10.1016/s0268-0033(00)00063-2", type: "biomechanical", year: 2001 },
    { id: "r8", citation: "Adams MA, Hutton WC. Prolapsed intervertebral disc. A hyperflexion injury. 1981 Volvo Award in Basic Science. Spine (Phila Pa 1976). 1982;7(3):184-91.", pmid: "7112236", type: "biomechanical", year: 1982 },
    { id: "r9", citation: "Mulleman D, Mammou S, Griffoul I, et al. Pathophysiology of disk-related sciatica. I. Evidence supporting a chemical component. Joint Bone Spine. 2006;73(2):151-8.", pmid: "16046173", doi: "10.1016/j.jbspin.2005.03.003", type: "narrative-review", year: 2006 },
    { id: "r10", citation: "Shan Z, Fan S, Xie Q, et al. Spontaneous resorption of lumbar disc herniation is less likely when Modic changes are present. Spine (Phila Pa 1976). 2014;39(9):736-44.", pmid: "24503683", doi: "10.1097/BRS.0000000000000259", type: "cohort", year: 2014 },
    { id: "r11", citation: "Downie A, Williams CM, Henschke N, et al. Red flags to screen for malignancy and fracture in patients with low back pain: systematic review. BMJ. 2013;347:f7095.", pmid: "24335669", doi: "10.1136/bmj.f7095", type: "systematic-review", year: 2013 },
    { id: "r12", citation: "van der Windt DA, Simons E, Riphagen II, et al. Physical examination for lumbar radiculopathy due to disc herniation in patients with low-back pain. Cochrane Database Syst Rev. 2010;(2):CD007431.", pmid: "20166095", doi: "10.1002/14651858.CD007431.pub2", type: "systematic-review", year: 2010 },
    { id: "r13", citation: "Majlesi J, Togay H, Unalan H, et al. The sensitivity and specificity of the Slump and the Straight Leg Raising tests in patients with lumbar disc herniation. J Clin Rheumatol. 2008;14(2):87-91.", pmid: "18391677", doi: "10.1097/RHU.0b013e31816b2f99", type: "diagnostic-accuracy", year: 2008 },
    { id: "r14", citation: "Gardner A, Gardner E, Morley T. Cauda equina syndrome: a review of the current clinical and medico-legal position. Eur Spine J. 2011;20(5):690-7.", pmid: "21193933", doi: "10.1007/s00586-010-1668-3", type: "narrative-review", year: 2011 },
    { id: "r15", citation: "Goldberg H, Firtch W, Tyburski M, et al. Oral steroids for acute radiculopathy due to a herniated lumbar disk: a randomized clinical trial. JAMA. 2015;313(19):1915-23.", pmid: "25988461", doi: "10.1001/jama.2015.4468", type: "rct", year: 2015 },
    { id: "r16", citation: "Foster NE, Anema JR, Cherkin D, et al. Prevention and treatment of low back pain: evidence, challenges, and promising directions. Lancet. 2018;391(10137):2368-83.", pmid: "29573872", doi: "10.1016/S0140-6736(18)30489-6", type: "narrative-review", year: 2018 },
    { id: "r17", citation: "Pinto RZ, Maher CG, Ferreira ML, et al. Drugs for relief of pain in patients with sciatica: systematic review and meta-analysis. BMJ. 2012;344:e497.", pmid: "22331277", doi: "10.1136/bmj.e497", type: "meta-analysis", year: 2012 },
    { id: "r18", citation: "Mathieson S, Maher CG, McLachlan AJ, et al. Trial of pregabalin for acute and chronic sciatica. N Engl J Med. 2017;376(12):1111-20.", pmid: "28328324", doi: "10.1056/NEJMoa1614292", type: "rct", year: 2017 },
    { id: "r19", citation: "Pinto RZ, Maher CG, Ferreira ML, et al. Epidural corticosteroid injections in the management of sciatica: a systematic review and meta-analysis. Ann Intern Med. 2012;157(12):865-77.", pmid: "23362516", doi: "10.7326/0003-4819-157-12-201212180-00564", type: "meta-analysis", year: 2012 },
    { id: "r20", citation: "George SZ, Fritz JM, Silfies SP, et al. Interventions for the management of acute and chronic low back pain: revision 2021. J Orthop Sports Phys Ther. 2021;51(11):CPG1-60.", pmid: "34719942", doi: "10.2519/jospt.2021.0304", type: "clinical-practice-guideline", year: 2021 }
  ],

  animation: {
    title: "How a lumbar disc herniation happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6.5, view: "lateral", environment: "home",
        actors: [{ id: "worker", kit: "worker" }],
        keyframes: [
          { t: 0, actor: "worker", pose: "stand" },
          { t: 1.0, actor: "worker", pose: "lift-stoop" },
          { t: 2.0, actor: "worker", pose: "stand" },
          { t: 3.0, actor: "worker", pose: "lift-stoop" },
          { t: 4.0, actor: "worker", pose: "lift-stoop", joints: { trunk: 58, pelvis: 56 }, ease: "in" },
          { t: 5.4, actor: "worker", pose: "lift-stoop", joints: { trunk: 58, pelvis: 56 } }
        ],
        props: [{ id: "box", type: "box", attach: "handR" }],
        forces: [
          { t: [3.2, 6.2], at: "lowBack", dir: "down", label: "Compression from trunk + load" },
          { t: [3.4, 6.2], at: "upperBack", dir: "forward", label: "Flexion moment" }
        ],
        highlights: [{ t: [3.2, 6.5], at: "lowBack" }],
        impacts: [{ t: 4.2, at: "lowBack" }],
        slowmo: [{ t: [3.6, 4.8], rate: 0.35 }],
        captions: [
          { t: 0, text: "A worker repeatedly lifts a box from the floor with a bent, stooped back." },
          { t: 2.0, text: "Each repetition flexes the lumbar spine while the disc carries the weight of the trunk and the load." },
          { t: 3.4, text: "At end-range flexion under load, the back of the disc is stretched and the nucleus is squeezed backwards." },
          { t: 4.4, text: "Cumulative loading, not one lift, usually fissures the annulus. The last lift is the one that gives." },
          { t: 5.6, text: "Pain starts in the back; leg pain follows as the herniated material reaches a nerve root." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "lowBack",
        captions: [{ t: 0, text: "Zooming into the L4–5 disc, shown as a horizontal slice viewed from below." }]
      },
      {
        type: "closeup", label: "Inside the disc", duration: 11, scene: "lumbar-axial",
        actions: [
          { t: 0, do: "highlight", target: "disc" },
          { t: 0.3, do: "label", target: "disc", text: "L4–5 disc: nucleus inside annulus" },
          { t: 0.6, do: "label", target: "nerveRootLeft", text: "Left L5 root (traversing)" },
          { t: 1.4, do: "arrow", at: "nucleusCentre", dir: "posterior", label: "Flexion pushes nucleus back", size: "m" },
          { t: 1.8, do: "compress", target: "disc" },
          { t: 2.8, do: "fissure", target: "disc" },
          { t: 3.0, do: "label", target: "disc", text: "Posterior annular fissure" },
          { t: 4.2, do: "herniate", target: "disc", grade: "protrusion", dir: "posterolateral-left", dur: 1.4 },
          { t: 5.6, do: "herniate", target: "disc", grade: "extrusion", dir: "posterolateral-left", dur: 1.4 },
          { t: 6.2, do: "compress", target: "nerveRootLeft", at: 0.25 },
          { t: 6.4, do: "label", target: "nerveRootLeft", text: "Root compressed in lateral recess" },
          { t: 7.0, do: "irritate", target: "nerveRootLeft" },
          { t: 7.0, do: "pain", at: "lateralRecessLeft" },
          { t: 7.4, do: "inflame", target: "nerveRootLeft", amount: 0.6 },
          { t: 8.0, do: "spasm", target: "multifidusLeft" },
          { t: 8.2, do: "label", target: "multifidusLeft", text: "Protective muscle guarding" },
          { t: 9.2, do: "camera", at: "posterolateralLeft", zoom: 1.6, dur: 1 },
          { t: 10.4, do: "camera", zoom: 1, dur: 0.6 }
        ],
        captions: [
          { t: 0, text: "In this slice the nucleus sits inside the annulus, with the thecal sac and L5 roots behind the disc." },
          { t: 1.4, text: "With the spine flexed under load, the nucleus is pushed toward the weaker back of the disc." },
          { t: 2.8, text: "Repeated loading fissures the posterior annulus, creating a path for the nucleus to track along." },
          { t: 4.2, text: "The disc bulges out to one side, beside the midline, where the posterior longitudinal ligament is thinnest." },
          { t: 5.6, text: "The nucleus can break through the outer annulus (extrusion) and press on the traversing root." },
          { t: 7.0, text: "Compression plus inflammatory chemicals from the nucleus fire the nerve, causing leg-dominant pain." },
          { t: 8.2, text: "The paraspinal muscles guard reflexively. A large central herniation can instead compress the cauda equina: an emergency." }
        ]
      },
      {
        type: "micro", label: "Disc tissue", duration: 10, tissue: "disc",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.2, stage: "loaded" }, { t: 2.4, stage: "annular-fissure" }, { t: 3.6, stage: "nucleus-migration" },
          { t: 4.8, stage: "herniation" }, { t: 6.0, stage: "inflammation" }, { t: 7.8, stage: "resorption" }
        ],
        timeLabels: [{ t: 6.0, text: "Weeks 0–6" }, { t: 7.8, text: "Weeks 6–26" }],
        captions: [
          { t: 0, text: "A healthy disc: a hydrated nucleus held within concentric annular lamellae." },
          { t: 1.2, text: "Loading squeezes the nucleus and tensions the posterior annulus." },
          { t: 2.4, text: "Repeated loading fatigues the lamellae and annular fissures form." },
          { t: 3.6, text: "Nucleus material migrates along the fissure toward the outer annulus." },
          { t: 4.8, text: "The nucleus herniates through the annulus into the canal." },
          { t: 6.0, text: "Exposed nucleus triggers an inflammatory reaction that sensitises the nerve root." },
          { t: 7.8, text: "Macrophages and new vessels clear the herniated tissue, and in most people it shrinks over months." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "SP3" }
};
