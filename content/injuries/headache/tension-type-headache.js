export default {
  id: "tension-type-headache",
  name: "Tension-type headache",
  shortName: "Tension-type headache",
  aka: ["TTH", "tension headache", "stress headache", "muscle contraction headache", "chronic tension-type headache"],
  region: "headache",
  tissues: ["muscle", "nerve"],
  onset: "gradual",
  mechanismType: ["insidious", "functional"],
  populations: ["adults of working age", "adolescents", "older adults", "desk-based workers"],
  sports: [],
  urgency: "routine",
  summary: "The most common primary headache: a bilateral, pressing, mild to moderate ache without the features of migraine. Exercise, manual therapy and education can help frequent cases.",
  keyFacts: [
    { label: "Prevalence", value: "About 1.89 billion people had tension-type headache in 2016 [r1]" },
    { label: "Attack length", value: "30 minutes to 7 days in episodic forms (ICHD-3 criteria as quoted in a review) [r2]" },
    { label: "Key test", value: "Diagnosis is from the history; pericranial tenderness on palpation supports it [r2]" },
    { label: "Imaging", value: "Not needed unless red flags suggest a secondary headache [r3]" },
    { label: "Physiotherapy", value: "Exercise, manual therapy and education are reasonable, on low or very low certainty evidence [r4]" }
  ],
  overview: "Tension-type headache (TTH) is a primary headache: no other disease causes it. It is usually a pressing or tightening ache on both sides of the head, mild to moderate, and not made worse by routine activity [r2,r3].\n\nIt is very common, with an estimated 1.89 billion people affected in 2016, although each person's disability is much lower than with migraine [r1]. A review reports a one-year prevalence of 26.8% worldwide [r2].\n\nMost people manage occasional headaches themselves. Those with frequent or chronic headache benefit from a plan that limits painkiller days and builds exercise and self-management.",

  epidemiology: {
    text: "An estimated 1.89 billion people had TTH in 2016, causing 7.2 million years lived with disability [r1]. A review reports that the sex difference is small (female to male about 1.2 to 1) [r2]. Poor outcome has been associated with chronic TTH at baseline, coexisting migraine and sleep problems [r2].",
    riskFactors: {
      intrinsic: ["Female sex and younger age (reported in a review) [r2]", "Coexisting migraine [r2]", "Family history, clearer for chronic TTH [r2]"],
      extrinsic: ["Stress and not being able to relax after work (modifiable) [r2]", "Short or poor sleep (modifiable) [r2]", "Frequent use of painkillers, which can lead to medication-overuse headache (modifiable) [r5]"]
    }
  },

  mechanism: {
    summary: "There is no injury event. In episodic TTH, input from tender muscles and fascia of the head and neck is thought to be important; in chronic TTH, sensitisation of central pain pathways plays a larger part [r2]. Stress and poor sleep are common triggers [r2].",
    sequence: [
      "A trigger such as stress, short sleep or a long period in one position precedes the headache.",
      "Nociceptors in pericranial and neck muscles and tendon insertions are thought to become more responsive [r2].",
      "Signals enter the trigeminocervical system through trigeminal and upper cervical (C1–C4) pathways [r2].",
      "A dull, band-like ache is felt across the forehead, temples or back of the head [r2].",
      "With frequent headache, central pathways can become sensitised and pain thresholds fall [r2]."
    ],
    variants: [
      { name: "Infrequent episodic", description: "Headache on fewer than 1 day a month on average [r2]." },
      { name: "Frequent episodic", description: "1–14 days a month on average for more than 3 months [r2]." },
      { name: "Chronic", description: "15 or more days a month on average for more than 3 months [r2]." }
    ]
  },

  anatomy: {
    text: "The pericranial muscles (temporalis, frontalis and occipitalis, the suboccipitals, upper trapezius and sternocleidomastoid) and their attachments are supplied by trigeminal and upper cervical nerves. These inputs converge in the brainstem and upper spinal cord, which then relay to the thalamus and cortex [r2].",
    structures: [
      { name: "Temporalis and frontalis", role: "Jaw closure and facial movement; common tender sites." },
      { name: "Suboccipital muscles", role: "Fine control of head position." },
      { name: "Upper trapezius and sternocleidomastoid", role: "Support and move the head and shoulder girdle." },
      { name: "Trigeminocervical complex", role: "Shared relay for head and upper neck pain." }
    ]
  },

  pathophysiology: {
    tissueDamage: "No structural damage is found. The leading explanation is peripheral activation from myofascial tissues in episodic TTH, with central sensitisation as headaches become frequent [r2]. Whether muscle tenderness causes attacks or results from them is still debated [r2].",
    structures: [
      { name: "Pericranial myofascial tissue", effect: "Tender, more so with higher headache frequency and during a headache [r2]." },
      { name: "Central pain pathways", effect: "In chronic TTH, pain thresholds are lower at head and non-head sites [r2]." }
    ],
    muscles: [
      { name: "Neck and shoulder muscles", effect: "Neck pain is very common; a trial group with TTH had lower force steadiness and slower force production than controls [r6]." },
      { name: "Pericranial muscles", effect: "Increased tenderness, without evidence that sustained contraction is the cause [r2]." },
      { name: "Deep neck flexors", effect: "Often targeted in rehabilitation; craniocervical training improved headache outcomes in one trial [r7]." }
    ],
    cellular: [
      { phase: "Peripheral activation", timing: "During episodic headache", description: "Myofascial nociceptors respond more readily; nitric oxide is implicated in some studies [r2]." },
      { phase: "Central sensitisation", timing: "With frequent headache", description: "Dorsal horn and higher neurones become more excitable [r2]." },
      { phase: "Resolution", timing: "Hours to days", description: "The headache settles; recurrence depends on frequency, sleep, stress and medicine use." }
    ],
    systems: [
      { system: "Nervous", effect: "Altered pain processing in chronic TTH [r2]." },
      { system: "Musculoskeletal", effect: "Neck and low back pain often coexist [r2]." },
      { system: "Psychological", effect: "Anxiety and depression are more common than in people without headache [r2]." },
      { system: "Sleep", effect: "Insomnia is more common than in people without headache [r2]." }
    ]
  },

  grading: {
    system: "ICHD-3 frequency subtypes (as quoted in a review) [r2]",
    grades: [
      { grade: "Infrequent episodic", description: "Fewer than 12 days a year [r2].", prognosis: "Usually self-managed." },
      { grade: "Frequent episodic", description: "1–14 days a month for more than 3 months [r2].", prognosis: "Watch for rising frequency and medicine use." },
      { grade: "Chronic", description: "15 or more days a month for more than 3 months [r2].", prognosis: "Higher risk of persisting; needs a preventive plan." }
    ]
  },

  timeframes: {
    summary: "Single headaches last from 30 minutes to days. Exercise and manual therapy programmes in trials ran over 6 to 10 weeks.",
    healing: [
      { phase: "Single episodic headache", startDay: 0, endDay: 7, description: "30 minutes to 7 days [r2]." },
      { phase: "Active programme", startDay: 0, endDay: 70, description: "Trials used about 6 weeks of craniocervical training [r7] to 10 weeks of band strengthening [r8]." },
      { phase: "Maintenance", startDay: 56, endDay: 180, description: "Keep the exercise habit and review the diary; one trial reported benefit at 6 months [r7]." }
    ],
    milestones: [
      { label: "Diary and painkiller count started", day: 1 },
      { label: "First review of headache days", day: 56, note: "A manual therapy trial assessed at 8 weeks [r9]." },
      { label: "Longer review", day: 182, note: "About 26 weeks [r9]." }
    ],
    returnToSport: "Exercise does not usually need to stop. Return to sport (RTS) is immediate for mild headache once red flags are excluded (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Bilateral pressing or tightening head pain, often described as a band [r2]", "Mild to moderate intensity [r2]", "Not worse with walking or climbing stairs [r2]", "No vomiting; light or sound sensitivity at most one of the two [r2]", "Neck and shoulder aching [r2]"],
    signs: ["Tenderness of pericranial and neck muscles [r2]", "Normal neurological examination", "Reduced neck muscle endurance or head-forward posture in some people (not specific)"]
  },

  assessment: {
    subjective: ["Frequency, duration, location, quality and severity", "Nausea, vomiting, light and sound sensitivity, aura and autonomic signs, to separate migraine and cluster headache [r3]", "Painkiller and triptan days each month [r5]", "Sleep, stress, mood, work set-up and activity", "Red flags and any change in pattern [r10]"],
    observation: ["General appearance, mood and fatigue", "Sitting posture and jaw habits such as clenching"],
    palpation: ["Manual palpation of temporalis, masseter, frontalis, suboccipitals, trapezius and sternocleidomastoid for tenderness [r2,r11]", "Trigger point palpation and whether it reproduces the usual headache [r11]"],
    rangeOfMotion: ["Active cervical range [r11]", "Cervical flexion–rotation test and passive intervertebral movements [r11]", "Jaw opening if jaw pain is reported"],
    strength: ["Craniocervical flexion test [r11]", "Neck and shoulder girdle strength and endurance [r11]"],
    neuro: ["Cranial nerve and limb screen to confirm it is normal", "Visual changes, new weakness or gait change need medical review"],
    functional: ["Sustained sitting or screen tolerance", "Sleep and activity diary", "Sit-to-stand or walk test if deconditioned"],
    specialTests: [
      { name: "Total tenderness palpation", purpose: "Gauge pericranial tenderness", procedure: "Apply firm rotating finger pressure to the pericranial muscle sites and rate tenderness at each.", positive: "Widespread tenderness compared with the person's own unaffected sites (no universal cut-off).", refs: ["r2"] },
      { name: "Craniocervical flexion test", purpose: "Deep neck flexor control", procedure: "In supine with pressure biofeedback, the person nods in graded steps and holds.", positive: "Inability to control the higher pressure levels or substitution by superficial muscles (clinical convention).", refs: ["r11"] },
      { name: "Cervical flexion–rotation test", purpose: "Screen for upper cervical restriction and a cervicogenic source", procedure: "With the neck fully flexed, rotate the head each way.", positive: "Clear side difference or familiar headache (clinical convention).", refs: ["r11"] }
    ],
    clinicalRules: [ { name: "SNNOOP10", description: "A list of red and orange flags for secondary headache [r10]." } ],
    outcomeMeasures: [ { name: "Headache diary", use: "Headache days, intensity and medicine days" }, { name: "Headache Impact Test (HIT-6)", use: "Impact on daily life" }, { name: "Neck Disability Index", use: "When neck pain is prominent" } ],
    imaging: [ { modality: "MRI or CT", indication: "Only when red flags or an abnormal examination suggest secondary headache [r3]", findings: "Normal in TTH" } ]
  },

  differentials: [
    { name: "Migraine", id: "migraine", distinguishing: "Often one-sided, pulsating, worse with activity, with nausea or both light and sound sensitivity [r3]." },
    { name: "Medication-overuse headache", id: "medication-overuse-headache", distinguishing: "15 or more headache days a month with regular painkiller overuse [r3]." },
    { name: "Cervicogenic headache", id: "cervicogenic-headache", distinguishing: "Usually one-sided, provoked by neck movement or posture with reproducible neck findings." },
    { name: "Occipital neuralgia", id: "occipital-neuralgia", distinguishing: "Brief shooting pain in the occipital nerve distribution with local tenderness." },
    { name: "Temporomandibular disorder", distinguishing: "Pain with chewing or jaw movement, clicking or limited opening." },
    { name: "Brain tumour or raised intracranial pressure", id: "brain-tumour", distinguishing: "Progressive headache, worse with cough or lying, vomiting, visual change or new neurological signs [r3,r10]." },
    { name: "Giant cell arteritis", distinguishing: "New headache after age 50 with scalp tenderness, jaw claudication or visual symptoms: same-day medical review [r3]." }
  ],
  redFlags: [
    "Thunderclap headache: call an ambulance [r10].",
    "Fever, neck stiffness, confusion or new neurological signs: emergency assessment [r3].",
    "New headache after age 50, or with jaw pain on chewing or visual symptoms: same-day medical review [r3,r10].",
    "Progressive or positional headache, or provoked by cough or exertion: medical review [r10].",
    "History of cancer or immune compromise with new headache: urgent medical review [r10].",
    "Papilloedema, or new or changed headache in pregnancy or after birth (check blood pressure): same-day medical assessment [r10].",
    "New or unusual neck pain or headache, even with no neurological signs: emergency assessment for cervical artery dissection, which can present with pain alone; no neck manual therapy [r14]."
  ],

  management: {
    principles: "Explain the condition, reassure after screening, identify triggers, and keep painkiller use within safe limits to avoid medication-overuse headache [r5]. For frequent or chronic TTH add non-drug treatment and, through the doctor, preventive medicine [r5]. Choose active approaches the person can continue.",
    medical: [
      { name: "Simple analgesics and NSAIDs for episodic headache", description: "Recommended by European guidance; limit frequent use. Triptans, muscle relaxants and opioids should not be used [r5].", evidence: "strong", recommendation: "recommended", refs: ["r5"] },
      { name: "Caffeine combination analgesics", description: "Second choice [r5].", evidence: "moderate", recommendation: "consider", refs: ["r5"] },
      { name: "Amitriptyline for chronic TTH", description: "First-choice preventive; mirtazapine and venlafaxine second. Effect can be limited and side effects (drowsiness, dizziness) matter for exercise and driving [r5].", evidence: "moderate", recommendation: "consider", refs: ["r5"] },
      { name: "Cognitive behavioural therapy, relaxation and EMG biofeedback", description: "Biofeedback has documented effect; CBT and relaxation are likely effective [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] }
    ],
    physio: [
      { name: "Education, reassurance and trigger management", description: "Explain the diary, sleep, stress, activity and painkiller days. Supported by guideline consensus more than trials [r5,r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r5","r4"] },
      { name: "Craniocervical and neck–shoulder exercise", description: "Craniocervical training added to physiotherapy reduced headache frequency, intensity and duration at 6 months in 81 people [r7]. A trial of 10 weeks of band strengthening did no better than ergonomic and posture correction [r8].", evidence: "conflicting", recommendation: "consider", refs: ["r7","r8"] },
      { name: "Supervised physical activity and aerobic exercise", description: "May reduce pain intensity and later frequency; very low to low certainty [r4,r12].", evidence: "limited", recommendation: "recommended", refs: ["r4","r12"] },
      { name: "Manual therapy (joint mobilisation)", description: "In 82 people with chronic TTH, manual therapy gave 6.4 fewer headache days than usual GP care at 8 weeks (95% CI 4.5–8.3) [r9]. Reviews are positive but low certainty [r4,r13].", evidence: "limited", recommendation: "consider", refs: ["r9","r4","r13"] },
      { name: "Manual therapy with exercise, or TENS with physiotherapy", description: "A network meta-analysis favoured TENS with physiotherapy for short-term intensity and joint mobilisation with exercise for short-term frequency; longer-term effects are unclear [r13].", evidence: "limited", recommendation: "consider", refs: ["r13"] },
      { name: "Acupuncture", description: "Might help frequency and quality of life, on low-certainty evidence from a single trial; this does not establish an effect for dry needling [r4].", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Passive treatment alone for chronic TTH", description: "Clinical opinion: use passive care as a bridge to active care, not as the whole plan. The EFNS guideline says physical therapy may be a valuable option for frequent headache but lacks robust evidence [r5].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r5"] }
    ],
    education: ["This headache is real but not a sign of damage.", "Counting painkiller days matters: frequent use can keep the headache going.", "Regular exercise, sleep and breaks from long sitting help many people.", "Seek urgent care for a sudden severe or very different headache."]
  },

  rehab: {
    overview: "Start gently and progress by headache response and tolerance. The aim is an independent routine of neck–shoulder, whole-body and relaxation exercise. Dosages are typical clinical ranges unless a source is named.",
    stages: [
      { name: "Settle and explain", timeframe: "Weeks 0–2", goals: ["Exclude red flags", "Start diary", "Find comfortable movement"], precautions: ["Keep effort light during headache"],
        exercises: [
          { name: "Gentle neck movement", dosage: "10 slow repetitions each direction, 2–3 times a day", cues: "Move in comfort" },
          { name: "Diaphragmatic breathing", dosage: "5 minutes, twice a day", cues: "Relax jaw and shoulders", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Daily walk", dosage: "20 minutes", cues: "Easy pace", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Red flags excluded", "Daily routine tolerated"] },
      { name: "Motor control and endurance", timeframe: "Weeks 2–6", goals: ["Improve deep neck flexor control", "Build shoulder girdle endurance"], precautions: ["No pain escalation beyond mild and short-lived"],
        exercises: [
          { name: "Craniocervical flexion (chin nod)", dosage: "10 × 10 s holds, daily", cues: "Small nod, superficial muscles soft", figure: { pose: "ex-chin-tuck", view: "lateral", props: ["mat"] } },
          { name: "Band row", dosage: "3 × 12–15, 3 times a week", cues: "Shoulders down and back without bracing the neck", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Neck isometrics", dosage: "5 × 10 s each direction", cues: "About a third to half of full effort", figure: { pose: "ex-neck-isometric", view: "lateral", props: ["chair"] } },
          { name: "Thoracic extension over a roll", dosage: "10 slow repetitions daily", cues: "Support the head", figure: { pose: "ex-thoracic-extension", view: "lateral", props: ["foam-roller"] } }
        ],
        progressionCriteria: ["Holds chin nod with control", "Headache frequency stable or falling"] },
      { name: "Strength and fitness", timeframe: "Weeks 6–12", goals: ["Raise general fitness", "Progress neck–shoulder load"], precautions: ["Increase load gradually; watch for flare over 24 hours"],
        exercises: [
          { name: "Aerobic session", dosage: "30 minutes, 3 times a week, moderate effort", cues: "Able to talk in sentences", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Lateral and scaption raises", dosage: "3 × 10–12, 2–3 times a week", cues: "Smooth, no shrugging", figure: { pose: "ex-scaption", view: "lateral", props: ["dumbbell"] } },
          { name: "Squat", dosage: "3 × 10, twice a week", cues: "Keep breathing", figure: { pose: "ex-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Meets planned sessions for 3 weeks", "Painkiller days at or below the agreed limit"] },
      { name: "Self-management", timeframe: "After 12 weeks", goals: ["Maintain habit", "Have a flare plan"], precautions: ["Review if pattern changes"],
        exercises: [
          { name: "Maintenance strength", dosage: "2 sessions a week", cues: "Neck, shoulders and whole body", figure: { pose: "ex-overhead-press", view: "lateral", props: ["dumbbell"] } },
          { name: "Movement breaks at work", dosage: "2 minutes every 30–60 minutes", cues: "Stand, look far, move neck and shoulders" },
          { name: "Preferred activity", dosage: "150 minutes a week moderate (general public health convention)", figure: { pose: "run-midstance", view: "lateral" } }
        ],
        progressionCriteria: ["Independent flare plan", "Follow-up arranged if headache days rise"] }
    ]
  },

  returnToSport: { criteria: ["No red flags", "Headache mild and not worsened by the activity"], tests: [] },
  prognosis: "Many people have intermittent headache for years. Poor outcome is associated with chronic TTH, coexisting migraine and sleep problems [r2]. Frequent painkiller use can lead to medication-overuse headache [r5].",
  prevention: ["Regular physical activity and neck–shoulder exercise (low-certainty evidence) [r4]", "Sleep and stress management [r2]", "Limit painkiller days [r5]"],
  clinicalPearls: ["Palpation that reproduces the usual headache is more useful than tenderness alone.", "Many people have both TTH and migraine; diary the two separately [r2].", "Chronic daily headache with daily painkillers should be screened for medication overuse first.", "Do not blame posture: change position often instead of holding an ideal."],
  related: ["migraine", "medication-overuse-headache", "cervicogenic-headache", "occipital-neuralgia"],

  safety: {
    beforeTreatment: ["Screen red flags and any change in headache pattern [r10]", "Check painkiller days and sedating medicines", "Screen for neck arterial or instability features before manual neck techniques"],
    stopCriteria: ["Sudden severe headache: stop and call an ambulance", "New neurological symptoms, dizziness with visual or speech change, or fainting: stop and seek emergency care", "Headache clearly escalating during treatment: stop and reassess (clinical convention)"],
    precautions: ["Keep neck loading comfortable and avoid end-range thrust without screening (clinical convention)", "Amitriptyline can cause drowsiness, dizziness and a blood pressure drop on standing: watch for falls, especially in older people (clinical convention)"]
  },

  references: [
    {"id": "r1", "citation": "GBD 2016 Headache Collaborators. Global, regional, and national burden of migraine and tension-type headache, 1990-2016: a systematic analysis for the Global Burden of Disease Study 2016. Lancet Neurol. 2018;17(11):954-976.", "pmid": "30353868", "doi": "10.1016/S1474-4422(18)30322-3", "type": "cross-sectional", "year": 2018},
    {"id": "r2", "citation": "Onan D, Younis S, Wellsgatnik WD, et al. Debate: differences and similarities between tension-type headache and migraine. J Headache Pain. 2023;24(1):92.", "pmid": "37474899", "doi": "10.1186/s10194-023-01614-0", "type": "narrative-review", "year": 2023},
    {"id": "r3", "citation": "Eigenbrodt AK, Ashina H, Khan S, et al. Diagnosis and management of migraine in ten steps. Nat Rev Neurol. 2021;17(8):501-514.", "pmid": "34145431", "doi": "10.1038/s41582-021-00509-5", "type": "consensus-statement", "year": 2021},
    {"id": "r4", "citation": "Krøll LS, Callesen HE, Carlsen LN, et al. Manual joint mobilisation techniques, supervised physical activity, psychological treatment, acupuncture and patient education for patients with tension-type headache. A systematic review and meta-analysis. J Headache Pain. 2021;22(1):96.", "pmid": "34418953", "doi": "10.1186/s10194-021-01298-4", "type": "meta-analysis", "year": 2021},
    {"id": "r5", "citation": "Bendtsen L, Evers S, Linde M, et al. EFNS guideline on the treatment of tension-type headache - report of an EFNS task force. Eur J Neurol. 2010;17(11):1318-1325.", "pmid": "20482606", "doi": "10.1111/j.1468-1331.2010.03070.x", "type": "clinical-practice-guideline", "year": 2010},
    {"id": "r6", "citation": "Madsen BK, Søgaard K, Andersen LL, et al. Neck/shoulder function in tension-type headache patients and the effect of strength training. J Pain Res. 2018;11:445-454.", "pmid": "29503581", "doi": "10.2147/JPR.S146050", "type": "rct", "year": 2018},
    {"id": "r7", "citation": "van Ettekoven H, Lucas C. Efficacy of physiotherapy including a craniocervical training programme for tension-type headache; a randomized clinical trial. Cephalalgia. 2006;26(8):983-991.", "pmid": "16886935", "doi": "10.1111/j.1468-2982.2006.01163.x", "type": "rct", "year": 2006},
    {"id": "r8", "citation": "Madsen BK, Søgaard K, Andersen LL, et al. Efficacy of strength training on tension-type headache: a randomised controlled study. Cephalalgia. 2018;38(6):1071-1080.", "pmid": "28750588", "doi": "10.1177/0333102417722521", "type": "rct", "year": 2018},
    {"id": "r9", "citation": "Castien RF, van der Windt DA, Grooten A, et al. Effectiveness of manual therapy for chronic tension-type headache: a pragmatic, randomised, clinical trial. Cephalalgia. 2011;31(2):133-143.", "pmid": "20647241", "doi": "10.1177/0333102410377362", "type": "rct", "year": 2011},
    {"id": "r10", "citation": "Do TP, Remmers A, Schytz HW, et al. Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list. Neurology. 2019;92(3):134-144.", "pmid": "30587518", "doi": "10.1212/WNL.0000000000006697", "type": "narrative-review", "year": 2019},
    {"id": "r11", "citation": "Luedtke K, Boissonnault W, Caspersen N, et al. International consensus on the most useful physical examination tests used by physiotherapists for patients with headache: a Delphi study. Man Ther. 2016;23:17-24.", "pmid": "27183831", "doi": "10.1016/j.math.2016.02.010", "type": "consensus-statement", "year": 2016},
    {"id": "r12", "citation": "Varangot-Reille C, Suso-Martí L, Romero-Palau M, et al. Effects of different therapeutic exercise modalities on migraine or tension-type headache: a systematic review and meta-analysis with a replicability analysis. J Pain. 2022;23(7):1099-1122.", "pmid": "34929374", "doi": "10.1016/j.jpain.2021.12.003", "type": "meta-analysis", "year": 2022},
    {"id": "r13", "citation": "Jung A, Eschke RC, Struss J, et al. Effectiveness of physiotherapy interventions on headache intensity, frequency, duration and quality of life of patients with tension-type headache. A systematic review and network meta-analysis. Cephalalgia. 2022;42(9):944-965.", "pmid": "35236143", "doi": "10.1177/03331024221082073", "type": "meta-analysis", "year": 2022},
    {"id": "r14", "citation": "Arnold M, Cumurciuc R, Stapf C, et al. Pain as the only symptom of cervical artery dissection. J Neurol Neurosurg Psychiatry. 2006;77(9):1021-1024.", "pmid": "16820416", "doi": "10.1136/jnnp.2006.094359", "type": "cohort", "year": 2006}
  ],

  animation: {
    title: "How a tension-type headache builds",
    phases: [
      { type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "office",
        keyframes: [
          { t: 0, pose: "sit-desk", root: { x: 0 } },
          { t: 2.5, pose: "sit-desk", joints: { neck: 18 } },
          { t: 4, pose: "sit-head-hold" },
          { t: 6, pose: "sit-head-hold" }
        ],
        props: [{ id: "chair", type: "chair" }, { type: "table" }],
        highlights: [{ t: [2.5, 6], at: "neck" }],
        captions: [
          { t: 0, text: "A long, stressful day sitting at work after a short night." },
          { t: 2.3, text: "The neck and shoulders begin to ache." },
          { t: 4, text: "A dull, tight band of pain spreads around both sides of the head." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Looking at the head and neck muscles." }] },
      { type: "closeup", label: "Head and neck", duration: 9, scene: "head-trigeminal",
        actions: [
          { t: 0, do: "highlight", target: "temporalis" },
          { t: 0.4, do: "label", target: "temporalis", text: "Temporalis" },
          { t: 1.8, do: "highlight", target: "suboccipitals" },
          { t: 2, do: "label", target: "suboccipitals", text: "Suboccipitals" },
          { t: 2.6, do: "highlight", target: "upperTrapezius" },
          { t: 3.6, do: "pain", at: "temple" },
          { t: 3.6, do: "pain", at: "occiput" },
          { t: 5, do: "irritate", target: "greaterOccipitalNerve" },
          { t: 5.2, do: "label", target: "greaterOccipitalNerve", text: "Upper neck input" },
          { t: 7, do: "highlight", target: "brainstem" },
          { t: 7.2, do: "label", target: "brainstem", text: "Shared pain relay" }
        ],
        captions: [
          { t: 0, text: "Muscles around the head and neck become tender." },
          { t: 3.6, text: "Pain is felt at the temples, forehead or back of the head." },
          { t: 5, text: "Signals travel in trigeminal and upper neck nerves." },
          { t: 7, text: "If headaches become frequent, central pain pathways can become sensitised." }
        ] },
      { type: "micro", label: "Muscle input", duration: 8, tissue: "muscle-nociceptor",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.8, stage: "nociceptor-activation" }, { t: 3.8, stage: "sensitisation" }, { t: 5.8, stage: "recovery" }],
        captions: [
          { t: 0, text: "Healthy nerve endings signal only when something threatens the tissue." },
          { t: 1.8, text: "During a headache, endings in the muscles respond more readily. No damage is found." },
          { t: 3.8, text: "With sensitisation, ordinary input is felt as pain." },
          { t: 5.8, text: "Exercise, sleep, stress care and limited painkiller days aim to calm the system." }
        ] }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N6" }
};
