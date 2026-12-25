export default {
  id: "degenerative-cervical-myelopathy",
  name: "Degenerative cervical myelopathy",
  shortName: "Cervical myelopathy",
  aka: ["DCM", "cervical spondylotic myelopathy", "CSM", "cervical myelopathy", "cervical cord compression", "ossification of the posterior longitudinal ligament"],
  region: "cervical",
  tissues: ["spinal-cord", "disc", "ligament", "bone"],
  onset: "gradual",
  mechanismType: ["degenerative", "compression"],
  populations: ["adults in middle and older age", "people with a congenitally narrow canal", "people with ossification of the posterior longitudinal ligament", "people with Down syndrome or Klippel–Feil syndrome"],
  sports: [],
  urgency: "urgent",
  summary: "Age-related compression of the cervical spinal cord. Watch for clumsy hands, unsteady walking and upper motor neurone signs, and refer promptly. No neck manipulation or traction.",
  keyFacts: [
    { label: "Key features", value: "Hand clumsiness, gait and balance change, numb hands, brisk reflexes" },
    { label: "Key test", value: "Cluster: gait change, Hoffmann, inverted supinator, Babinski, age over 45" },
    { label: "Imaging", value: "MRI of the cervical spine, matched to symptoms and signs" },
    { label: "Treatment", value: "Surgery is recommended for moderate and severe disease" },
    { label: "Delay", value: "Diagnosis averaged about 2 years after symptom onset in one surgical series" }
  ],
  overview: "Degenerative cervical myelopathy (DCM) is spinal cord dysfunction caused by degenerative change in the neck: disc bulging, osteophytes, thickened or ossified ligaments, often on a narrow canal and worsened by movement [r1]. It is described as the commonest cause of spinal cord impairment in adults [r1].\n\nOnset is often subtle and diagnosis is late: in one series of 42 operated patients the mean delay was 2.2 years [r2]. The most important physiotherapy task is recognising it and referring. Surgery is recommended for moderate and severe disease; for mild disease the choice is surgery or a supervised trial of structured rehabilitation with close watching [r3].",

  epidemiology: {
    text: "Incidence and prevalence in North America have been estimated at a minimum of 41 and 605 per million [r1]. MRI compression without symptoms is common: a meta-analysis estimated asymptomatic cord compression in 24.2% of healthy people, more in older groups. In a separate subgroup of healthy people, DCM was found in 2.3% [r4].",
    riskFactors: {
      intrinsic: ["Increasing age [r1,r4]", "Congenital canal stenosis, Down syndrome, Klippel–Feil syndrome [r1]", "Genetic factors linked to disc degeneration and ligament ossification [r1]"],
      extrinsic: ["Occupations carrying heavy loads on the head [r1]", "Smoking, which may worsen surgical outcome (modifiable) [r5]"]
    }
  },

  mechanism: {
    summary: "Static narrowing of the canal, altered alignment that tensions the cord, and repeated compression with neck movement combine with reduced blood supply to injure the cord [r1]. Most people develop symptoms gradually; a minor fall or whiplash can cause sudden worsening.",
    sequence: [
      "Discs lose height and bulge; osteophytes form and ligaments thicken [r1].",
      "The canal narrows, sometimes on an already small canal [r1].",
      "Neck flexion and extension compress or tension the cord [r1].",
      "Blood supply to the cord is reduced [r1].",
      "Hand dexterity, walking and balance change, often painlessly.",
      "Deterioration may be slow, stepwise or sudden after trauma."
    ],
    variants: [
      { name: "Spondylotic myelopathy", description: "Disc and bone degeneration, the usual form [r1]." },
      { name: "Ossification of the posterior longitudinal ligament or ligamentum flavum", description: "Ligament turns to bone and narrows the canal [r1]." },
      { name: "Myeloradiculopathy", description: "Cord signs with arm pain or weakness from nerve root compression." },
      { name: "Central cord injury after a fall", description: "Sudden arm-predominant weakness after hyperextension in a narrow canal; an emergency." }
    ]
  },

  anatomy: {
    text: "The cervical cord sits in a bony canal bordered in front by vertebral bodies, discs and the posterior longitudinal ligament and behind by the laminae and ligamentum flavum. Long tracts running through it control the hands, trunk, legs and bladder.",
    structures: [
      { name: "Corticospinal tracts", role: "Voluntary movement, especially fine hand control." },
      { name: "Dorsal columns", role: "Joint position and vibration sense for balance." },
      { name: "Spinothalamic tracts", role: "Pain and temperature." },
      { name: "Anterior horns and roots", role: "Lower motor neurones to the arm at each level." },
      { name: "Discs, facet joints and ligaments", role: "Allow and limit neck movement around the canal." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Compression is both static and dynamic, and altered alignment changes cord tension and vascular supply [r1]. The cord suffers ischaemia, demyelination and loss of neurones and axons. MRI signal change, low on T1 or high on T2, and cord atrophy are markers of a poorer surgical outcome [r6].",
    structures: [
      { name: "White matter tracts", effect: "Demyelination and axon loss: spasticity, weakness and sensory ataxia." },
      { name: "Grey matter at the level", effect: "Lower motor neurone weakness and wasting, often in the hands." },
      { name: "Nerve roots", effect: "Coexisting radiculopathy, which predicts progression in people with cord compression and few symptoms [r6]." },
      { name: "Discs and ligaments", effect: "Degeneration, hypertrophy and ossification narrow the canal [r1]." }
    ],
    muscles: [
      { name: "Intrinsic hand muscles", effect: "Weakness, wasting and slow, clumsy release and grip." },
      { name: "Leg muscles", effect: "Spasticity, stiffness and proximal weakness with a broad-based gait." },
      { name: "Neck muscles", effect: "Pain-related guarding and reduced deep flexor endurance." },
      { name: "Bladder and bowel muscles", effect: "Urgency or retention in more advanced disease." }
    ],
    cellular: [
      { phase: "Mechanical stress and ischaemia", timing: "Months to years", description: "Compression and reduced perfusion stress neurones and oligodendrocytes [r1]." },
      { phase: "Demyelination and inflammation", timing: "Ongoing", description: "Conduction slows along long tracts." },
      { phase: "Cell and axon loss", timing: "Progressive", description: "Less reversible damage with atrophy [r6]." },
      { phase: "Recovery after decompression", timing: "Months", description: "Partial remyelination and adaptation; gains vary with severity and duration [r3,r5]." }
    ],
    systems: [
      { system: "Nervous", effect: "Upper and lower motor neurone signs, sensory loss and sometimes neuropathic pain." },
      { system: "Musculoskeletal", effect: "Neck stiffness, deconditioning and falls." },
      { system: "Urogenital and bowel", effect: "Urgency, frequency, retention or constipation." },
      { system: "Psychological", effect: "Anxiety and loss of independence, which late diagnosis may worsen." }
    ]
  },

  grading: {
    system: "Modified Japanese Orthopaedic Association (mJOA) score, maximum 18",
    grades: [
      { grade: "Mild (15–17)", description: "Minor deficits [r7].", prognosis: "Surgery or supervised structured rehabilitation [r3]." },
      { grade: "Moderate (12–14)", description: "Clear functional limitation [r7].", prognosis: "Surgery recommended [r3]." },
      { grade: "Severe (under 12)", description: "Marked disability [r7].", prognosis: "Surgery recommended; less likely to reach a near-normal score [r3]." }
    ]
  },

  timeframes: {
    summary: "Course is variable. The guideline's review reported that 20% to 62% of symptomatic patients deteriorate by at least one JOA point over 3 to 6 years [r3]. Days below describe a care pathway after surgery or a rehabilitation trial (clinical convention).",
    healing: [
      { phase: "Recognition and surgical opinion", startDay: 0, endDay: 42, description: "Examine, image and refer." },
      { phase: "Early recovery after decompression or start of rehabilitation trial", startDay: 0, endDay: 90, description: "Mobility, wound care and safe function." },
      { phase: "Neurological recovery", startDay: 90, endDay: 365, description: "Gradual gains; extent varies." },
      { phase: "Long-term monitoring", startDay: 365, endDay: 1825, description: "Watch for return of symptoms or adjacent-level change." }
    ],
    milestones: [
      { label: "MRI and specialist referral", day: 14, note: "Sooner if progressing (clinical convention)" },
      { label: "Re-score mJOA on rehabilitation trial", day: 90, note: "Clinical convention" },
      { label: "Twelve-month review", day: 365, note: "Clinical convention" }
    ],
    returnToSport: "No contact or collision sport, heavy overhead work or driving until the treating surgeon clears it; follow local licensing rules (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Clumsy hands: buttons, handwriting, coins, dropping things", "Unsteady walking, worse in the dark or on stairs", "Numbness or tingling in both hands or feet", "Neck pain or stiffness, which may be absent", "Urinary urgency or retention", "Legs feel heavy or stiff"],
    signs: ["Broad-based or stiff gait", "Hyperreflexia, clonus, Babinski and Hoffmann signs [r8]", "Inverted supinator reflex", "Hand intrinsic wasting and slow grip and release", "Reduced joint position or vibration sense"]
  },

  assessment: {
    subjective: [
      "Onset and rate of change in hands, walking, balance and bladder.",
      "Falls, near falls and recent neck trauma.",
      "Daily tasks: fastening buttons, writing, using a phone, stairs.",
      "Symptoms in both arms or legs, or an electric feeling down the spine on neck flexion.",
      "Previous diagnoses such as carpal tunnel or ageing that might be masking it."
    ],
    observation: ["Gait, turning and tandem walking.", "Hand wasting and fine motor tasks.", "Neck posture and guarding."],
    palpation: ["Gentle assessment of neck muscle tenderness; no high-force or thrust techniques."],
    rangeOfMotion: ["Active neck movement only, within comfort; do not use passive overpressure or sustained extension. Note any limb symptoms."],
    strength: ["Myotomes C5–T1 and L2–S1.", "Grip strength and repeated sit-to-stand."],
    neuro: ["Reflexes including biceps, brachioradialis, triceps, knee and ankle, with clonus and plantar response.", "Hoffmann and Trömner signs [r8].", "Sensation, joint position and vibration.", "Tone."],
    functional: ["Romberg and tandem gait.", "10 m or 30 m timed walk.", "Grip-and-release count in 10 seconds and nine-hole peg test."],
    specialTests: [
      { name: "Clustered findings (Cook)", purpose: "Rule myelopathy in or out", procedure: "Record gait deviation, Hoffmann test, inverted supinator sign, Babinski test and age over 45 years [r9].", positive: "Three or more of five strongly supports the diagnosis; none positive makes it less likely but does not exclude it. Derived in a single study of people with cervical spine problems [r9].", lrPositive: "30.9 for three or more (95% CI 5.5–181.8) [r9]", lrNegative: "0.18 when none of the five is positive (95% CI 0.12–0.42) [r9]", refs: ["r9"] },
      { name: "Hoffmann and Trömner signs", purpose: "Upper motor neurone involvement in the arm", procedure: "Flick the distal phalanx of the middle finger downward (Hoffmann) or tap its pad upward (Trömner).", positive: "Thumb or index flexion. Trömner was among the most sensitive signs [r8].", refs: ["r8"] },
      { name: "Babinski, clonus and inverted supinator sign", purpose: "Support the diagnosis", procedure: "Standard plantar stroke, brisk ankle dorsiflexion and brachioradialis tap.", positive: "Extensor plantar, sustained clonus, or finger flexion on the supinator tap; these are among the more specific signs [r8].", refs: ["r8"] }
    ],
    clinicalRules: [
      { name: "Screening caveat", description: "Most single signs are specific but insensitive, so a normal examination does not exclude DCM [r10]." }
    ],
    outcomeMeasures: [
      { name: "mJOA", use: "Severity and change; the minimum important difference is about 1 point in mild, 2 in moderate and 3 in severe disease [r7]." },
      { name: "Neck Disability Index", use: "Neck-related disability." },
      { name: "Nine-hole peg, grip and timed walk", use: "Hand and gait change." },
      { name: "Falls record", use: "Safety and progression." }
    ],
    imaging: [
      { modality: "MRI cervical spine", indication: "Any clinical suspicion", findings: "Cord compression, signal change and atrophy [r6]." },
      { modality: "CT", indication: "Suspected ligament ossification or surgical planning", findings: "Bony anatomy and ossification." },
      { modality: "Flexion–extension radiographs", indication: "Specialist assessment of instability", findings: "Ordered by the surgical team; physiotherapists do not stress the neck." },
      { modality: "Electrophysiology", indication: "Unclear diagnosis", findings: "Helps separate neuropathy, radiculopathy and motor neurone disease; EMG changes predict progression in mildly symptomatic compression [r6]." }
    ]
  },

  differentials: [
    { name: "Cervical radiculopathy", id: "cervical-radiculopathy", distinguishing: "One-arm dermatomal symptoms, reduced reflex, no long tract signs." },
    { name: "Carpal tunnel syndrome", id: "carpal-tunnel-syndrome", distinguishing: "Median distribution, night symptoms, normal gait and reflexes." },
    { name: "Peripheral neuropathy", id: "diabetic-peripheral-neuropathy", distinguishing: "Length-dependent sensory loss with reduced reflexes; can coexist." },
    { name: "Multiple sclerosis", id: "multiple-sclerosis", distinguishing: "Younger onset, relapses, eye symptoms; needs MRI." },
    { name: "Motor neurone disease", id: "motor-neurone-disease", distinguishing: "Weakness and wasting with fasciculation and no sensory loss." },
    { name: "Metastatic spinal cord compression", id: "metastatic-spinal-cord-compression", distinguishing: "Cancer history, unrelenting pain, rapid change: emergency." }
  ],
  redFlags: [
    "Rapid deterioration of walking or hands over days to weeks: same-day spinal surgical or emergency referral.",
    "New weakness or numbness after a fall or neck jolt: immobilise as trained and call an ambulance.",
    "New urinary retention or incontinence: emergency assessment.",
    "Any hand clumsiness with gait change or upper motor neurone signs: urgent MRI and spinal referral.",
    "Cancer history, fever, immunosuppression or unexplained weight loss with neck pain: urgent medical review."
  ],

  management: {
    principles: "Recognise, refer and grade. Share the decision: surgery aims to stop progression and recover some function; rehabilitation alone suits selected mild cases under close review [r3]. Physiotherapy must never load the cord at end range.",
    medical: [
      { name: "Surgical decompression (with or without fusion)", description: "Recommended for moderate and severe DCM [r3]. Longer symptom duration and greater severity are associated with worse outcome [r3,r5].", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r5"] },
      { name: "Surgery or supervised rehabilitation trial for mild DCM", description: "Operate if there is neurological deterioration; surgery is suggested if there is no improvement [r3].", evidence: "limited", recommendation: "recommended", refs: ["r3"] },
      { name: "Prophylactic surgery for compression without myelopathy or radiculopathy", description: "Suggested against; counsel and follow clinically [r3].", evidence: "limited", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Surgical complications to know", description: "Reviewed rates include dysphagia or laryngeal nerve injury 2.2%, C5 palsy 1.9% and infection 1.5% [r3].", evidence: "moderate", recommendation: "consider", refs: ["r3"] },
      { name: "Analgesia and neuropathic pain medicines", description: "For symptoms only; watch dizziness and sedation with balance impairment.", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    physio: [
      { name: "Screening, baseline measures and referral", description: "Neurological examination and prompt referral of everyone with suspected DCM, including mild disease, to a spinal surgeon. Rehabilitation does not replace that opinion (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Supervised structured rehabilitation (mild DCM, agreed with the surgeon)", description: "Posture, gentle strength, balance and aerobic work with re-scoring. The content of effective programmes is not defined [r3].", evidence: "very-limited", recommendation: "consider", refs: ["r3"] },
      { name: "Post-operative rehabilitation", description: "Gait, balance, hand dexterity, strength and fitness within the surgeon's restrictions.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Cervical manipulation or thrust techniques", description: "Contraindicated: risk of acute cord injury (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Cervical traction, end-range mobilisation and repeated or sustained extension", description: "Avoid (clinical convention). Traction appears in some older non-operative protocols but those studies were poorly defined [r3].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Treating neck pain alone while neurological signs are missed", description: "Delays diagnosis [r2].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r2"] }
    ],
    education: [
      "This affects the spinal cord, so changes in your hands, walking or bladder need prompt attention.",
      "Surgery mainly aims to stop things getting worse; some function often returns but not always fully [r3].",
      "Avoid neck manipulation and activities likely to jolt the neck, such as contact sport, diving and trampolining, until a surgeon advises (clinical convention).",
      "Know the warning signs that mean you should be seen the same day."
    ]
  },

  rehab: {
    overview: "Only after a surgical opinion. Progress on function and stable neurology, never by pushing neck range. Doses are clinical conventions; surgical restrictions override them.",
    stages: [
      {
        name: "Protect and mobilise",
        timeframe: "Early post-operative weeks, or start of a rehabilitation trial",
        goals: ["Safe transfers and walking", "Baseline mJOA, hand and gait measures", "Falls prevention"],
        precautions: ["Follow collar, lifting and range orders", "No neck manipulation, traction or end-range loading"],
        exercises: [
          { name: "Supported walking", dosage: "Short walks several times a day", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2 × 5–10", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Hand dexterity tasks", dosage: "10 minutes, twice daily", cues: "Coins, buttons, pegs.", figure: { pose: "sit-desk", view: "lateral", props: ["chair", "table"] } },
          { name: "Breathing and ankle pumps", dosage: "10 reps each waking hour while less mobile", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Neurology stable or improving", "Surgeon's permission to progress", "Walks safely with or without an aid"]
      },
      {
        name: "Restore balance and strength",
        timeframe: "About 6–12 weeks",
        goals: ["Better gait and balance", "Upper and lower limb strength", "Gentle neck endurance if allowed"],
        precautions: ["Stop for any new or spreading limb symptoms"],
        exercises: [
          { name: "Gentle neck isometrics (if cleared)", dosage: "5 × 5 s at low effort, neutral neck", figure: { pose: "ex-neck-isometric", view: "lateral" } },
          { name: "Tandem walking with support", dosage: "4 × 10 steps", figure: { pose: "ex-tandem-walk", view: "anterior" } },
          { name: "Band rows", dosage: "2 × 10, light to moderate", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Static cycling", dosage: "10–20 minutes, 3 times weekly", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["No neurological decline", "Balance and walking measures improving"]
      },
      {
        name: "Function and long-term health",
        timeframe: "Beyond 3 months",
        goals: ["Return to roles", "Self-managed activity", "Know relapse signs"],
        precautions: ["Contact and collision activity only with surgical clearance"],
        exercises: [
          { name: "Step-ups", dosage: "2–3 × 8–12", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Reaching and dual-task balance", dosage: "2 × 10 each direction", figure: { pose: "ex-reach-forward", view: "lateral" } },
          { name: "Aerobic walking", dosage: "Build toward 150 minutes a week", figure: { pose: "walk-push-off", view: "lateral" } }
        ],
        progressionCriteria: ["Goals met", "Stable mJOA at review"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Surgeon clearance", "Stable neurological examination", "Adequate balance, strength and neck control for the task"],
    tests: ["mJOA", "Tandem walk and timed walk", "Grip and dexterity"]
  },
  prognosis: "Deterioration is common but not inevitable: 20% to 62% worsened by at least one JOA point over 3 to 6 years in the guideline's review [r3]. After surgery, longer duration and greater severity predict poorer results [r5]. One review found stability over 3 years with observation in mild to moderate disease in people under 75 [r6].",
  prevention: ["No proven prevention; early recognition prevents avoidable disability [r2]", "Stop smoking before surgery (modifiable) [r5]"],
  clinicalPearls: [
    "Ask about buttons, handwriting and stairs in every older person with neck pain.",
    "Bilateral 'carpal tunnel' with clumsy walking should make you examine reflexes.",
    "A normal Hoffmann test does not rule it out [r10].",
    "Brisk reflexes can be masked by neuropathy or diabetes."
  ],
  related: ["cervical-radiculopathy", "cervical-spine-fracture", "multiple-sclerosis", "motor-neurone-disease", "lumbar-spinal-stenosis"],

  safety: {
    beforeTreatment: [
      "Ask about any change since last visit in hands, walking, bladder or bowel.",
      "Re-check reflexes, strength and gait against baseline.",
      "Read surgical notes: levels, implants, collar, range and lifting limits.",
      "Post-operative: wound, swallowing, voice, breathing, neck swelling, calf signs and blood pressure."
    ],
    stopCriteria: [
      "New or worsening weakness, numbness, unsteadiness or bladder change: stop and arrange same-day surgical review (clinical convention).",
      "Electric shock sensations or limb symptoms with a neck position: return to neutral and stop (clinical convention).",
      "After anterior surgery, new difficulty breathing or swallowing or expanding neck swelling: call an emergency team at once (clinical convention; follow local policy).",
      "Calf pain or swelling: withhold exercise and get same-day medical review; chest pain or sudden breathlessness: call an emergency team (clinical convention; follow local policy).",
      "After surgery, new shoulder abduction or elbow flexion weakness (possible C5 palsy [r3]): report the same day (clinical convention)."
    ],
    precautions: [
      "Contraindicated: cervical manipulation, traction, high-grade mobilisation and forced end range (clinical convention).",
      "Guard balance work; use rails and aids.",
      "Alert anaesthetic, emergency and imaging staff to the narrow canal so the neck is handled carefully."
    ]
  },

  references: [
    { id: "r1", citation: "Nouri A, Tetreault L, Singh A, et al. Degenerative Cervical Myelopathy: Epidemiology, Genetics, and Pathogenesis. Spine (Phila Pa 1976). 2015;40(12):E675-93.", pmid: "25839387", doi: "10.1097/BRS.0000000000000913", type: "narrative-review", year: 2015 },
    { id: "r2", citation: "Behrbalk E, Salame K, Regev GJ, et al. Delayed diagnosis of cervical spondylotic myelopathy by primary care physicians. Neurosurg Focus. 2013;35(1):E1.", pmid: "23815245", doi: "10.3171/2013.3.FOCUS1374", type: "cohort", year: 2013 },
    { id: "r3", citation: "Fehlings MG, Tetreault LA, Riew KD, et al. A Clinical Practice Guideline for the Management of Patients With Degenerative Cervical Myelopathy: Recommendations for Patients With Mild, Moderate, and Severe Disease and Nonmyelopathic Patients With Evidence of Cord Compression. Global Spine J. 2017;7(3 Suppl):70S-83S.", pmid: "29164035", doi: "10.1177/2192568217701914", type: "clinical-practice-guideline", year: 2017 },
    { id: "r4", citation: "Smith SS, Stewart ME, Davies BM, et al. The Prevalence of Asymptomatic and Symptomatic Spinal Cord Compression on Magnetic Resonance Imaging: A Systematic Review and Meta-analysis. Global Spine J. 2021;11(4):597-607.", pmid: "32677521", doi: "10.1177/2192568220934496", type: "meta-analysis", year: 2021 },
    { id: "r5", citation: "Tetreault L, Palubiski LM, Kryshtalskyj M, et al. Significant Predictors of Outcome Following Surgery for the Treatment of Degenerative Cervical Myelopathy: A Systematic Review of the Literature. Neurosurg Clin N Am. 2018;29(1):115-127.e35.", pmid: "29173423", doi: "10.1016/j.nec.2017.09.020", type: "systematic-review", year: 2018 },
    { id: "r6", citation: "Fehlings MG, Arvin B. Surgical management of cervical degenerative disease: the evidence related to indications, impact, and outcome. J Neurosurg Spine. 2009;11(2):97-100.", pmid: "19769487", doi: "10.3171/2009.5.SPINE09210", type: "narrative-review", year: 2009 },
    { id: "r7", citation: "Tetreault L, Nouri A, Kopjar B, et al. The Minimum Clinically Important Difference of the Modified Japanese Orthopaedic Association Scale in Patients with Degenerative Cervical Myelopathy. Spine (Phila Pa 1976). 2015;40(21):1653-9.", pmid: "26502097", doi: "10.1097/BRS.0000000000001127", type: "cohort", year: 2015 },
    { id: "r8", citation: "Jiang Z, Davies B, Zipser C, et al. The value of Clinical signs in the diagnosis of Degenerative Cervical Myelopathy - A Systematic review and Meta-analysis. Global Spine J. 2024;14(4):1369-1394.", pmid: "37903098", doi: "10.1177/21925682231209869", type: "meta-analysis", year: 2024 },
    { id: "r9", citation: "Cook C, Brown C, Isaacs R, et al. Clustered clinical findings for diagnosis of cervical spine myelopathy. J Man Manip Ther. 2010;18(4):175-80.", pmid: "22131790", doi: "10.1179/106698110X12804993427045", type: "diagnostic-accuracy", year: 2010 },
    { id: "r10", citation: "Cook CE, Wilhelm M, Cook AE, et al. Clinical tests for screening and diagnosis of cervical spine myelopathy: a systematic review. J Manipulative Physiol Ther. 2011;34(8):539-46.", pmid: "21899892", doi: "10.1016/j.jmpt.2011.08.008", type: "systematic-review", year: 2011 }
  ],

  animation: {
    title: "How cervical myelopathy develops",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "person", pose: "walk-heel-strike", root: { x: 15 } },
          { t: 1.8, actor: "person", pose: "ataxic-walk-r", root: { x: 30 } },
          { t: 3.2, actor: "person", pose: "ataxic-walk-l", root: { x: 45 } },
          { t: 4.8, actor: "person", pose: "sit-desk", root: { x: 0 } },
          { t: 7, actor: "person", pose: "sit-desk", joints: { neck: 25 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [4.8, 7], at: "handR" }, { t: [1.5, 4.5], at: "shinR" }],
        captions: [
          { t: 0, text: "Walking slowly becomes stiff and unsteady." },
          { t: 4.8, text: "Buttons and writing become clumsy, often with little neck pain." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "neck", captions: [{ t: 0, text: "Zooming in to the spinal cord in the neck." }] },
      {
        type: "closeup", label: "Cord compression", duration: 9, scene: "cervical-sagittal",
        actions: [
          { t: 0, do: "fade", target: "vertebraC3", to: 0.25 },
          { t: 0, do: "fade", target: "vertebraC4", to: 0.25 },
          { t: 0, do: "fade", target: "vertebraC5", to: 0.25 },
          { t: 0, do: "fade", target: "vertebraC6", to: 0.25 },
          { t: 0, do: "fade", target: "vertebraC7", to: 0.25 },
          { t: 0, do: "fade", target: "ligamentumNuchae", to: 0.25 },
          { t: 0, do: "pulse", target: "spinalCord", at: 0.55 },
          { t: 0, do: "label", target: "spinalCord", text: "Spinal cord" },
          { t: 0.2, do: "camera", at: "posteriorDiscC5C6", zoom: 1.9, dur: 1.2 },
          { t: 1.2, do: "label", target: "discC5C6", text: "C5–6 disc" },
          { t: 2.2, do: "degenerate", target: "discC5C6" },
          { t: 3.6, do: "herniate", target: "discC5C6", grade: "protrusion" },
          { t: 4.8, do: "compress", target: "spinalCord", at: "posteriorDiscC5C6", amount: 0.8 },
          { t: 4.8, do: "label", target: "spinalCord", at: "posteriorDiscC5C6", text: "Cord squeezed" },
          { t: 6.8, do: "highlight", target: "posteriorLongitudinalLigament" },
          { t: 6.8, do: "label", target: "posteriorLongitudinalLigament", text: "Ligament may thicken" }
        ],
        captions: [
          { t: 0, text: "The cord runs through a narrow bony canal." },
          { t: 2.2, text: "Worn discs, bony spurs and thick ligaments take up space." },
          { t: 4.8, text: "Pressure and neck movement injure the cord and its blood supply." },
          { t: 6.8, text: "No forceful neck techniques: refer for imaging and a surgical opinion." }
        ]
      },
      {
        type: "micro", label: "Cord damage", duration: 9, tissue: "cns-myelin",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "demyelination" }, { t: 4.4, stage: "conduction-block" }, { t: 6.6, stage: "axon-loss" }],
        captions: [
          { t: 0, text: "Myelin lets signals travel quickly down the cord." },
          { t: 2, text: "Sustained pressure damages the myelin." },
          { t: 4.4, text: "Messages to hands and legs slow or fail." },
          { t: 6.6, text: "Lost fibres recover poorly, so early recognition matters." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N12" }
};
