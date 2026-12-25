export default {
  id: "post-polio-syndrome",
  name: "Post-polio syndrome",
  shortName: "Post-polio syndrome",
  aka: ["PPS", "Post-poliomyelitis syndrome", "Late effects of polio"],
  region: "nerve-muscle",
  tissues: ["spinal-cord", "nerve", "muscle"],
  onset: "gradual",
  mechanismType: ["neurodegenerative", "overuse"],
  populations: ["adults who had paralytic polio", "older adults", "migrants from regions where polio occurred more recently"],
  sports: [],
  urgency: "routine",
  summary: "New weakness, fatigue and pain years after recovery from polio. Care balances gentle, non-exhausting activity with pacing, orthoses and checks of breathing, sleep, swallowing and falls.",
  keyFacts: [
    { label: "What it is", value: "New or increased weakness, wasting, pain and fatigue years after acute polio [r1]" },
    { label: "How common", value: "Estimates range from about 30% to 80% of polio survivors [r2,r3]" },
    { label: "Exercise", value: "Supervised training is advised for moderate weakness [r1]; very fatigued people did not sustain high intensity [r4]" },
    { label: "Sleep and breathing", value: "Sleep apnoea and night hypoventilation appear more common than in the general population [r5]" },
    { label: "Treatment evidence", value: "No drug has a proven benefit [r6]" }
  ],

  overview: "Post-polio syndrome (PPS) is a late condition in people who recovered, partly or fully, from polio and then had years of stable function. It brings new or increased muscle weakness, wasting, pain and fatigue [r1].\n\nIt is a diagnosis of exclusion [r7]. Other causes, such as arthritis, nerve entrapment, thyroid disease, anaemia, sleep disorders, heart or lung disease and depression, need checking first (clinical convention).\n\nThere is no cure or proven drug [r6]. Rehabilitation focuses on energy management, carefully dosed activity, orthoses and aids, and on breathing, sleep, swallowing and falls [r1,r8].",

  epidemiology: {
    text: "Published estimates of how many polio survivors develop PPS vary widely, from about 30% to 80% [r2,r3]. Numbers depend on the definition used. Many survivors are now older, and some were born where polio persisted longer (clinical convention).",
    riskFactors: {
      intrinsic: ["Female sex [r2]", "Breathing involvement during the acute polio [r2]", "More severe initial paralysis (commonly described)"],
      extrinsic: ["Overuse of weak muscles and joints (commonly described)", "Excess body weight, which raises the load on weak muscles [r1]", "Long periods of inactivity and deconditioning (clinical convention)"]
    }
  },

  mechanism: {
    summary: "Polio destroys some motor neurones. Surviving neurones sprout to supply extra muscle fibres. Decades later these enlarged motor units are thought to fail gradually, alongside ageing and overload.",
    sequence: [
      "Acute poliovirus infection damages anterior horn motor neurones [r2]",
      "Surviving neurones sprout and take over orphaned muscle fibres (clinical convention)",
      "Function recovers and stays stable for many years, commonly 15 or more [r7]",
      "Enlarged motor units are thought to lose terminals, with ongoing denervation [r3,r2]",
      "New weakness, fatigue and pain appear, and compensations strain joints [r1]"
    ],
    variants: [
      { name: "Muscular PPS", description: "New weakness or fatigability in previously affected or apparently unaffected muscles [r6]." },
      { name: "Fatigue-dominant", description: "General tiredness that limits daily activity [r2]." },
      { name: "Bulbar and respiratory", description: "New swallowing, speech, breathing or sleep problems, more likely if the acute illness involved these (clinical convention)." }
    ]
  },

  anatomy: {
    text: "Lower motor neurone cell bodies sit in the anterior horn of the spinal cord and in brainstem motor nuclei. Each supplies a motor unit, the group of muscle fibres it controls. After polio, one surviving neurone may supply far more fibres than usual.",
    structures: [
      { name: "Anterior horn cells", role: "Final motor pathway to muscle" },
      { name: "Motor units and neuromuscular junctions", role: "Turn nerve signals into contraction" },
      { name: "Weight-bearing joints", role: "Take extra load when muscles are weak" },
      { name: "Respiratory and swallowing muscles", role: "Ventilation, cough and airway protection" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Loss of motor neurones from the original infection leaves fewer, enlarged motor units. Late failure of nerve terminals and fibres, ageing and overuse are thought to reduce strength and endurance. An immune cause has been proposed but is not established [r3].",
    structures: [
      { name: "Motor neurones and axons", effect: "Ongoing denervation on a reduced pool [r3]" },
      { name: "Muscle", effect: "New wasting and fatigability [r1]" },
      { name: "Joints and bone", effect: "Degenerative pain, low bone density and fractures [r8]" }
    ],
    muscles: [
      { name: "Previously affected limb muscles", effect: "Most obvious new weakness [r6]" },
      { name: "Apparently unaffected muscles", effect: "Can also weaken; electromyography may show old involvement [r2,r6]" },
      { name: "Respiratory and bulbar muscles", effect: "Night hypoventilation, weak cough and dysphagia [r5,r8]" }
    ],
    cellular: [
      { phase: "Acute infection", timing: "Often childhood", description: "Motor neurones are destroyed [r2]" },
      { phase: "Reinnervation", timing: "Months to years", description: "Surviving neurones sprout to adopt fibres (clinical convention)" },
      { phase: "Stable period", timing: "Usually decades", description: "Enlarged motor units compensate [r7]" },
      { phase: "Late decline", timing: "Gradual", description: "Terminals and fibres are lost faster than repaired (proposed mechanism) [r2,r3]" }
    ],
    systems: [
      { system: "Respiratory and sleep", effect: "Sleep apnoea, hypoventilation and restless legs [r5]" },
      { system: "Swallowing", effect: "Dysphagia with aspiration risk [r8]" },
      { system: "Musculoskeletal", effect: "Pain, deformity, entrapment neuropathies and osteoporotic fractures [r8]" },
      { system: "Cardiometabolic", effect: "Hypertension, raised lipids, obesity and stroke are common [r8]" },
      { system: "Psychosocial", effect: "Fatigue and lower quality of life [r3]" }
    ]
  },

  grading: {
    system: "Descriptive severity by function",
    grades: [
      { grade: "Mild", description: "New fatigue or weakness with little change to daily activity (clinical convention)." },
      { grade: "Moderate", description: "Reduced walking or activity; new orthoses or aids may help (clinical convention)." },
      { grade: "Severe", description: "Major loss of mobility, or breathing or swallowing involvement needing specialist care (clinical convention)." }
    ]
  },

  timeframes: {
    summary: "A long-term condition with a slow course. The days below are review intervals for a programme, not healing times. The main exercise trial ran for 4 months [r9].",
    healing: [
      { phase: "Assess and pace", startDay: 0, endDay: 28, description: "Activity diary, fatigue and recovery pattern (clinical convention)" },
      { phase: "Graded activity", startDay: 29, endDay: 120, description: "A 4-month block matches trial length [r9]" },
      { phase: "Long-term management", startDay: 121, endDay: 365, description: "Maintain, review aids and reassess (clinical convention)" }
    ],
    milestones: [
      { day: 0, label: "Baseline", note: "Strength, fatigue, pain, falls, breathing and swallow screen" },
      { day: 28, label: "Dose check", note: "Recovery within a day after sessions (clinical convention)" },
      { day: 120, label: "Review", note: "Function and fatigue compared with baseline" }
    ],
    returnToSport: "No fixed timeframe. Choose low-load activities that do not leave lasting weakness, with rest built in."
  },

  clinicalPresentation: {
    symptoms: ["New or increased weakness", "Fatigue, often worse later in the day", "Muscle and joint pain", "Cold intolerance [r7]", "Breathlessness, poor sleep, morning headache or swallowing difficulty"],
    signs: ["Asymmetrical flaccid weakness with wasting", "Reduced reflexes in affected limbs with normal sensation", "Leg length difference and deformity", "Gait compensation, for example knee hyperextension"],
    aggravating: ["Overexertion", "Cold", "Weight gain and poor sleep"],
    easing: ["Rest and pacing", "Warmth", "Well-fitted orthoses and aids [r10]"],
    typicalHistory: "An adult who had polio as a child, was stable for decades, and over months to years notices weakness, tiredness and pain that reduce walking or daily tasks."
  },

  assessment: {
    subjective: [
      "Acute polio history: age, limbs, breathing or swallowing involvement, recovery",
      "Stable period and what is new, and how fast it changed",
      "Fatigue pattern and time to recover after activity",
      "Falls, fractures, pain and orthosis use [r10,r8]",
      "Snoring, morning headache, daytime sleepiness, breathlessness lying flat, choking [r5,r8]"
    ],
    observation: ["Posture, leg length and spine", "Gait with usual shoes, orthoses and aids", "Breathing pattern, voice and cough"],
    palpation: ["Muscle tenderness and joint line pain", "Skin under orthoses"],
    rangeOfMotion: ["Hips, knees, ankles, shoulders; note contracture and hyperextension that aids stability"],
    strength: ["Manual or hand-held dynamometry, few repetitions to avoid fatiguing", "Grip and functional muscle endurance"],
    neuro: ["Reflexes and sensation: sensory loss suggests another cause", "Fasciculation and wasting"],
    functional: ["Short walk test at comfortable speed", "Sit to stand and stairs", "Daily activity and fatigue diary"],
    specialTests: [
      { name: "Halstead diagnostic criteria", purpose: "Confirm the clinical diagnosis", procedure: "The European guideline recommends Halstead's 1991 definition [r1]. In summary: prior paralytic polio, recovery and a long stable period, then new weakness or abnormal fatigability, with other causes excluded.", positive: "All criteria met. Item wording and the stable period (commonly 15 years or more) are summarised here; many later versions also ask for symptoms to persist for at least a year (clinical convention; check the source definition).", refs: ["r1"] },
      { name: "Electromyography", purpose: "Show old motor neurone damage and exclude other disorders", procedure: "Needle EMG and nerve conduction by a neurophysiologist.", positive: "Chronic denervation and reinnervation; it does not prove PPS by itself", refs: ["r2"] },
      { name: "Respiratory and sleep screen", purpose: "Detect hypoventilation", procedure: "Seated and supine vital capacity, mouth pressures, peak cough flow; refer for sleep study with CO2 monitoring.", positive: "Low or falling values, supine drop or symptoms prompt referral (clinical convention)", refs: ["r5"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Checklist Individual Strength, fatigue subscale", use: "Fatigue severity, as used in the main trial [r9]" },
      { name: "2-minute or 6-minute walk test", use: "Walking capacity [r3]" },
      { name: "SF-36", use: "Health-related quality of life [r9]" },
      { name: "Falls diary", use: "Falls and near falls" }
    ],
    imaging: [
      { modality: "EMG and nerve conduction studies", indication: "Confirm old polio involvement and exclude other neuropathy [r2]", findings: "Large, long motor units and spontaneous activity" },
      { modality: "Joint radiographs or MRI", indication: "New focal pain or deformity (clinical convention)", findings: "Arthritis, fracture or spinal stenosis" },
      { modality: "Bone density (DXA)", indication: "Fracture risk [r8]", findings: "Osteoporosis, especially in weak limbs" },
      { modality: "Blood tests", indication: "Fatigue or weakness work-up (clinical convention)", findings: "Thyroid, anaemia, glucose and creatine kinase (CK can be raised in PPS [r3])" }
    ]
  },

  differentials: [
    { name: "Motor neurone disease", id: "motor-neurone-disease", distinguishing: "Faster progression with upper motor neurone signs and bulbar change" },
    { name: "Chronic inflammatory demyelinating polyradiculoneuropathy", id: "cidp", distinguishing: "Sensory signs and demyelinating conduction changes" },
    { name: "Myasthenia gravis", id: "myasthenia-gravis", distinguishing: "Fatigable eye, facial and bulbar weakness" },
    { name: "Lumbar stenosis or radiculopathy", distinguishing: "Back or leg pain with activity, dermatomal sensory change" },
    { name: "Thyroid disease, anaemia, heart or lung disease, depression or sleep apnoea", distinguishing: "Blood tests, sleep study and history" }
  ],

  redFlags: [
    "Increasing breathlessness, breathlessness lying flat, morning headache, confusion or drowsiness: urgent respiratory review (clinical convention) [r5]",
    "Weak cough with chest infection, choking or aspiration: urgent medical review [r8]",
    "Rapid weakness over days or weeks, new sensory loss or upper motor neurone signs: urgent neurological assessment (clinical convention)",
    "Pain, swelling or inability to bear weight after a fall: suspect fracture [r8]",
    "Chest pain, fainting or stroke signs: call emergency services (clinical convention)"
  ],

  management: {
    principles: "Exclude other causes, then manage energy, activity, joints and breathing with a multidisciplinary team [r1]. Exercise should be submaximal and individualised, and stopped before exhaustion. Prefer less load and more support over pushing through new weakness.",
    medical: [
      { name: "Non-invasive ventilation and cough support", description: "Early recognition and non-invasive ventilation may prevent or delay further respiratory decline [r1]. Give oxygen only as prescribed, since it does not treat hypoventilation (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r5"] },
      { name: "Sleep-disorder assessment", description: "Screen and treat sleep apnoea, hypoventilation and restless legs [r5].", evidence: "limited", recommendation: "recommended", refs: ["r5"] },
      { name: "Intravenous immunoglobulin", description: "Cochrane found no benefit for activity limitation (moderate to low quality), inconsistent strength effects and frequent minor adverse events [r6].", evidence: "conflicting", recommendation: "not-recommended", refs: ["r6"] },
      { name: "Pyridostigmine, amantadine, modafinil or prednisone", description: "Not shown to be beneficial [r6].", evidence: "moderate", recommendation: "not-recommended", refs: ["r6"] },
      { name: "Pain and comorbidity care", description: "Treat joint pain, osteoporosis and cardiovascular risk [r8].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r8"] }
    ],
    physio: [
      { name: "Supervised submaximal aerobic and strength training", description: "The European guideline advises supervised aerobic, isokinetic and isometric training for moderate weakness [r1]. Cochrane judged strengthening evidence very low quality and limited to thumb muscles [r6].", evidence: "limited", recommendation: "consider", refs: ["r1", "r6"] },
      { name: "High-intensity aerobic training to treat severe fatigue", description: "In a trial of 68 severely fatigued people, 4 months of exercise therapy did not reduce fatigue more than usual care [r9]. Participants could not hold the high target intensity, and muscle function and fitness did not improve [r4]. Do not prescribe it to treat fatigue.", evidence: "limited", recommendation: "not-recommended", refs: ["r9", "r4"] },
      { name: "Energy conservation and pacing", description: "Plan rests, spread tasks, simplify and use aids before fatigue sets in.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Orthoses, footwear and mobility aids", description: "Support weak muscles and joints to reduce falls and energy cost [r10]. Change gradually, because some compensations are functional (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: ["r10", "r1"] },
      { name: "Warm-water exercise", description: "The European guideline favours warm settings and water exercise (non-swimming) [r1].", evidence: "limited", recommendation: "consider", refs: ["r1"] },
      { name: "Respiratory muscle training and air stacking", description: "Training may improve lung function [r1]; stacking breaths increased insufflation capacity and assisted cough in neuromuscular disease including PPS [r11].", evidence: "very-limited", recommendation: "consider", refs: ["r1", "r11"] },
      { name: "Exercise to exhaustion or heavy eccentric loading", description: "Avoid; it risks prolonged weakness in already overloaded motor units.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "New weakness after activity that lasts into the next day is a signal to reduce the dose (clinical convention)",
      "Tell surgeons and anaesthetists about polio, breathing, swallowing and cold intolerance [r7]",
      "Plan home safety and falls prevention [r10,r8]",
      "PPS is not contagious and is not polio returning (clinical convention)"
    ]
  },

  rehab: {
    overview: "Stages are guided by symptoms and recovery, not tissue healing. Start below current capacity, progress one variable at a time and keep rest days.",
    stages: [
      {
        name: "Settle and pace",
        timeframe: "Weeks 1-4",
        goals: ["Find a sustainable daily activity level", "Protect painful joints", "Screen breathing, sleep, swallow and falls"],
        precautions: ["No loading to fatigue", "Do not remove a helpful orthosis or compensation without a replacement"],
        exercises: [
          { name: "Activity and rest planning", dosage: "Daily diary, with planned rests", cues: "Stop before you are worn out" },
          { name: "Comfortable range of motion", dosage: "5 slow repetitions per joint, once daily (clinical convention)", cues: "No forcing; keep useful tightness if it aids stability" },
          { name: "Relaxed diaphragmatic breathing", dosage: "3 x 5 breaths, twice daily (clinical convention)", cues: "Easy, no straining", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Stable symptoms for 2 weeks (clinical convention)", "Sessions followed by recovery within a day"]
      },
      {
        name: "Graded activity",
        timeframe: "Months 2-4",
        goals: ["Maintain or gently improve strength and endurance", "Improve confidence in walking and transfers"],
        precautions: ["Keep effort light to moderate", "Rest at least a day between strength sessions for the same muscles"],
        exercises: [
          { name: "Arm or leg cycling", dosage: "Intervals of 3-5 min with rests, 10-20 min total, 2-3 days a week (clinical convention)", cues: "Able to talk; use the least affected large muscles", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } },
          { name: "Sub-maximal sit to stand", dosage: "1-3 sets of 5-8, stopping well before fatigue (clinical convention)", cues: "Use arms; higher seat if needed", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supported weight shift", dosage: "1-2 sets of 8 each way (clinical convention)", cues: "Hold a firm support; keep knee control", figure: { pose: "ex-weight-shift", view: "anterior", props: [] } },
          { name: "Warm-water walking or movement", dosage: "20-30 min with rests, 1-2 days a week (clinical convention)", cues: "Check breathing and safe pool entry" }
        ],
        progressionCriteria: ["No increase in weakness, pain or fatigue lasting over 24 hours (clinical convention)", "Function steady or better"]
      },
      {
        name: "Maintain and review",
        timeframe: "Ongoing",
        goals: ["Keep participation", "Adjust aids and load as needs change"],
        precautions: ["Reassess after illness, falls, surgery or weight change"],
        exercises: [
          { name: "Preferred low-load activity", dosage: "Most days, in short bouts (clinical convention)", cues: "Water, cycling or short walks" },
          { name: "Seated reach and task practice", dosage: "1-2 sets of 8 (clinical convention)", cues: "Supported trunk, unhurried", figure: { pose: "ex-task-reach", view: "lateral", props: ["chair", "table"] } },
          { name: "Seated static cycle or walking interval", dosage: "5-15 min, broken as needed (clinical convention)", cues: "Stop before limp or posture worsens", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Function and fatigue reviewed every 6 to 12 months (clinical convention)", "No new falls"]
      }
    ]
  },

  returnToSport: { criteria: ["Breathing and swallowing risks assessed", "Activity leaves no lasting weakness or fatigue", "Orthoses and aids suit the activity"], tests: ["Trial session with 24 to 48 hour symptom review"] },
  prognosis: "Usually slowly progressive, with periods of stability; it varies between people. Function can often be supported with pacing, orthoses, weight management and treatment of breathing and sleep problems [r1].",
  prevention: ["Polio vaccination keeps new cases, and so later PPS, from occurring [r12]", "Avoid repeated overload and long inactivity (clinical convention)", "Maintain healthy weight and bone health [r1,r8]"],
  clinicalPearls: [
    "Ask how long recovery takes after activity, not just how much the person can do",
    "A limb that looked unaffected may also carry old motor neurone loss [r2]",
    "Morning headache and sleepiness point to night hypoventilation [r5]",
    "Old compensations such as a locked knee may be what keeps someone walking (clinical convention)"
  ],
  related: ["motor-neurone-disease", "spinal-muscular-atrophy", "cidp"],

  safety: {
    beforeTreatment: [
      "Screen breathing, sleep and swallowing; check SpO2 and baseline effort, noting that normal SpO2 does not exclude hypoventilation (clinical convention; follow local policy)",
      "Ask about falls, fractures, bone health and heart risk [r8]",
      "Rule out new causes of weakness before attributing it to PPS (clinical convention)",
      "Check orthoses, skin and aids [r10]"
    ],
    stopCriteria: [
      "Unusual fatigue, new weakness, cramps or loss of movement quality: stop and rest (clinical convention)",
      "Breathlessness beyond usual, chest pain, dizziness or falling SpO2: stop and get medical help (clinical convention; follow local policy)",
      "Coughing or choking during drinking or exercise: stop (clinical convention; follow local policy)",
      "New joint pain, swelling or giving way: stop and assess for injury"
    ],
    precautions: [
      "No exhaustive, maximal or heavy eccentric work (clinical convention)",
      "Oxygen is not a substitute for ventilation in hypoventilation and can mask or worsen CO2 retention (clinical convention; follow local policy)",
      "Sedatives, opioids, anaesthetic agents and muscle relaxants may have stronger effects (evidence is limited and debated); anaesthetic review of breathing and swallowing before procedures [r7]",
      "Before pool therapy, check breathing and swallowing: immersion adds to the work of breathing and may not be safe with a low vital capacity or night ventilation needs (clinical convention; follow local policy)",
      "Cold intolerance: keep warm and take care with cryotherapy [r7]",
      "Lying flat may not be tolerated; position by symptoms"
    ]
  },

  references: [
    { id: "r1", citation: "Farbu E, Gilhus NE, Barnes MP, et al. EFNS guideline on diagnosis and management of post-polio syndrome. Report of an EFNS task force. Eur J Neurol. 2006;13(8):795-801.", pmid: "16879288", doi: "10.1111/j.1468-1331.2006.01385.x", type: "clinical-practice-guideline", year: 2006 },
    { id: "r2", citation: "Pastuszak Ż, Stępień A, Tomczykiewicz K, et al. Post-polio syndrome. Cases report and review of literature. Neurol Neurochir Pol. 2017;51(2):140-145.", pmid: "28209439", doi: "10.1016/j.pjnns.2017.01.009", type: "narrative-review", year: 2017 },
    { id: "r3", citation: "Laffont I, Duflos C, Hirtz C, et al. Post-polio syndrome is not a dysimmune condition. Eur J Phys Rehabil Med. 2024;60(2):270-279.", pmid: "38252127", doi: "10.23736/S1973-9087.23.08158-3", type: "cross-sectional", year: 2024 },
    { id: "r4", citation: "Voorn EL, Koopman FS, Brehm MA, et al. Aerobic exercise training in post-polio syndrome: process evaluation of a randomized controlled trial. PLoS One. 2016;11(7):e0159280.", pmid: "27419388", doi: "10.1371/journal.pone.0159280", type: "rct", year: 2016 },
    { id: "r5", citation: "Léotard A, Lévy J, Hartley S, et al. Sleep disorders in aging polio survivors: a systematic review. Ann Phys Rehabil Med. 2020;63(6):543-553.", pmid: "31794858", doi: "10.1016/j.rehab.2019.10.007", type: "systematic-review", year: 2020 },
    { id: "r6", citation: "Koopman FS, Beelen A, Gilhus NE, et al. Treatment for postpolio syndrome. Cochrane Database Syst Rev. 2015;2015(5):CD007818.", pmid: "25984923", doi: "10.1002/14651858.CD007818.pub3", type: "systematic-review", year: 2015 },
    { id: "r7", citation: "Henry O, Mack P, Wunsch H. Review of the anaesthetic management of patients with post-polio syndrome. Br J Anaesth. 2025;134(5):1385-1391.", pmid: "40118672", doi: "10.1016/j.bja.2025.02.017", type: "narrative-review", year: 2025 },
    { id: "r8", citation: "Shapiro LT, Sherman AL. Medical comorbidities and complications associated with poliomyelitis and its sequelae. Phys Med Rehabil Clin N Am. 2021;32(3):591-600.", pmid: "34175017", doi: "10.1016/j.pmr.2021.02.010", type: "narrative-review", year: 2021 },
    { id: "r9", citation: "Koopman FS, Voorn EL, Beelen A, et al. No reduction of severe fatigue in patients with postpolio syndrome by exercise therapy or cognitive behavioral therapy: results of an RCT. Neurorehabil Neural Repair. 2016;30(5):402-410.", pmid: "26253175", doi: "10.1177/1545968315600271", type: "rct", year: 2016 },
    { id: "r10", citation: "Wheeler CA. Bracing: upper and lower limb orthoses. Phys Med Rehabil Clin N Am. 2021;32(3):509-526.", pmid: "34175010", doi: "10.1016/j.pmr.2021.03.001", type: "narrative-review", year: 2021 },
    { id: "r11", citation: "Kang SW, Bach JR. Maximum insufflation capacity. Chest. 2000;118(1):61-65.", pmid: "10893360", doi: "10.1378/chest.118.1.61", type: "cohort", year: 2000 },
    { id: "r12", citation: "Quarleri J. Poliomyelitis is a current challenge: long-term sequelae and circulating vaccine-derived poliovirus. Geroscience. 2023;45(2):707-717.", pmid: "36260265", doi: "10.1007/s11357-022-00672-7", type: "narrative-review", year: 2023 }
  ],

  animation: {
    title: "Why new weakness appears years after polio",
    phases: [
      {
        type: "moi", label: "Years later", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        props: [{ id: "stick", type: "walking-stick" }],
        keyframes: [
          { t: 0, actor: "person", pose: "stick-walk", root: { x: -55 } },
          { t: 3.0, actor: "person", pose: "stick-walk", root: { x: -15 } },
          { t: 5.0, actor: "person", pose: "stick-walk", joints: { trunk: 10 }, root: { x: 0 } }
        ],
        highlights: [{ t: [1.5, 6], at: "thighR" }, { t: [2.5, 6], at: "lowBack" }],
        captions: [
          { t: 0, text: "Decades after polio, walking was stable." },
          { t: 2.5, text: "Now the legs tire sooner and feel weaker." },
          { t: 4.5, text: "Rest is needed more often." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "lowBack", captions: [{ t: 0, text: "Zooming into the spinal cord." }] },
      {
        type: "closeup", label: "Spinal cord", duration: 9, scene: "spinal-cord",
        actions: [
          { t: 0, do: "highlight", target: "anteriorHorn" },
          { t: 0.2, do: "camera", at: "cordCentre", zoom: 1.3, dur: 1.2 },
          { t: 0.4, do: "label", target: "anteriorHorn", at: "anteriorHornRight", text: "Motor neurones" },
          { t: 2.2, do: "atrophy", target: "anteriorHorn", amount: 0.5, dur: 1.4 },
          { t: 2.4, do: "label", target: "anteriorHorn", at: "anteriorHornRight", text: "Polio destroys some neurones" },
          { t: 4.6, do: "label", target: "ventralRoot", at: "rootExit", text: "Survivors supply extra fibres" },
          { t: 4.6, do: "fire", target: "ventralRoot" },
          { t: 6.6, do: "reset", target: "ventralRoot" },
          { t: 6.7, do: "degenerate", target: "ventralRoot" },
          { t: 6.8, do: "label", target: "ventralRoot", at: "rootExit", text: "Late loss of connections" }
        ],
        captions: [
          { t: 0, text: "Motor neurones in the spinal cord drive muscle." },
          { t: 2.2, text: "Acute polio destroys some of them." },
          { t: 4.6, text: "Those left take on many more muscle fibres." },
          { t: 6.6, text: "Over decades this extra load is thought to become too much." }
        ]
      },
      {
        type: "micro", label: "Motor units", duration: 10, tissue: "neuromuscular-junction",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.2, stage: "denervation" }, { t: 4.6, stage: "fibre-atrophy" }, { t: 7.0, stage: "reinnervation" }
        ],
        captions: [
          { t: 0, text: "Each nerve terminal activates a muscle fibre." },
          { t: 2.2, text: "Polio leaves some fibres without a nerve." },
          { t: 4.6, text: "Fibres without a nerve shrink." },
          { t: 7.0, text: "Neighbours sprout to adopt some; decades later these links can fail." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N11" }
};
