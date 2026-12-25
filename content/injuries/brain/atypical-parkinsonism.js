export default {
  id: "atypical-parkinsonism",
  name: "Atypical parkinsonism (PSP, MSA and CBD)",
  shortName: "Atypical parkinsonism",
  aka: ["Parkinson-plus syndromes", "progressive supranuclear palsy", "PSP", "multiple system atrophy", "MSA", "corticobasal degeneration", "CBD", "corticobasal syndrome"],
  region: "brain",
  tissues: ["brain"],
  onset: "gradual",
  mechanismType: ["neurodegenerative"],
  populations: ["adults in mid to later life", "people first diagnosed with Parkinson's disease whose course or response to medicine is unusual"],
  sports: [],
  urgency: "routine",
  summary: "A group of faster-progressing conditions that look like Parkinson's disease but respond poorly to levodopa: PSP (early falls, eye movements), MSA (autonomic failure) and CBD (one-sided apraxia and dystonia).",
  keyFacts: [
    { label: "Think of it when", value: "Early falls, poor levodopa response, early severe blood pressure or bladder problems, or marked one-sided clumsiness" },
    { label: "Key test", value: "Clinical criteria from specialists; MRI supports the diagnosis" },
    { label: "Outlook", value: "PSP and corticobasal syndrome: death after an average of 7 years; MSA: median survival 9.8 years from symptom onset in one cohort" },
    { label: "Physio focus", value: "Falls safety, transfers, the right walking aid or wheelchair, swallow and breathing risks, carer support" },
    { label: "Evidence", value: "Exercise evidence is very limited; rehabilitation is recommended by expert consensus" }
  ],
  overview: "Atypical parkinsonism covers progressive supranuclear palsy (PSP), multiple system atrophy (MSA) and corticobasal degeneration (CBD). Each causes parkinsonism plus other features, and specialist criteria are used to diagnose them [r1,r2,r3]. PSP and corticobasal syndrome (the commonest form of CBD) follow a relentless course, usually starting in the mid-60s, with no disease-modifying treatment [r4]. MSA is a fatal disorder combining autonomic failure, cerebellar ataxia and parkinsonism in varying mixes [r5].\n\nPhysiotherapy cannot stop these conditions, but it can reduce falls and injury, keep people moving and prepare families early for aids, equipment and palliative support [r4].",

  epidemiology: {
    text: "These conditions are much rarer than Parkinson's disease. PSP is usually regarded as the most frequent form of atypical parkinsonism. PSP and corticobasal syndrome usually start in the mid-60s [r4]. In a European cohort of people with MSA, the mean age at symptom onset was 56.2 years [r5]. No lifestyle cause is established.",
    riskFactors: {
      intrinsic: ["Mid to later adult age", "Rare genetic variants, mainly in tau-related disease", "No reliable individual predictor in most people"],
      extrinsic: ["No proven environmental cause", "Falls and injury risk rises with impulsive movement, poor vision and unsuitable walking aids (modifiable)"]
    }
  },

  mechanism: {
    summary: "Abnormal proteins build up and nerve cells are lost across more brain areas than in typical Parkinson's disease. PSP and CBD are tau disorders; MSA involves alpha-synuclein, mainly in supporting glial cells. Damage beyond the dopamine cells explains why levodopa helps little.",
    sequence: [
      "Early symptoms often resemble Parkinson's disease, or appear as falls, dizziness on standing or a clumsy limb.",
      "Response to dopaminergic medicine is poor, partial or short-lived.",
      "A pattern emerges: eye movement and balance problems (PSP), autonomic failure and ataxia (MSA), or one-sided apraxia and dystonia (CBD).",
      "Walking aids, then a wheelchair, are needed.",
      "Speech, swallowing and breathing become affected.",
      "Care shifts towards comfort, positioning and family support."
    ],
    variants: [
      { name: "PSP, Richardson syndrome and other phenotypes", description: "Early postural instability and falls, difficulty moving the eyes up and down, stiffness of the trunk, and frontal thinking and behaviour change [r1,r4]." },
      { name: "MSA, parkinsonian type (MSA-P) or cerebellar type (MSA-C)", description: "Autonomic failure with parkinsonism or with cerebellar ataxia [r5]." },
      { name: "Corticobasal syndrome and other CBD phenotypes", description: "Usually asymmetric dystonia, apraxia, myoclonus, pyramidal signs and cortical sensory loss; CBD can also present with behavioural, language or PSP-like pictures [r3,r4]." }
    ]
  },

  anatomy: {
    text: "Beyond the substantia nigra and basal ganglia, these conditions involve the midbrain and brainstem centres for eye movement and posture (PSP), the cerebellum, pons and autonomic nervous system (MSA), and the cerebral cortex, often more on one side (CBD).",
    structures: [
      { name: "Midbrain", role: "Contains centres for vertical eye movements and the substantia nigra." },
      { name: "Basal ganglia", role: "Scale automatic movement." },
      { name: "Pons and cerebellum", role: "Coordinate movement and balance." },
      { name: "Autonomic centres", role: "Regulate blood pressure, bladder, bowel and sweating." },
      { name: "Frontal and parietal cortex", role: "Planning, skilled movement (praxis), and sensing where the limb is." }
    ]
  },

  pathophysiology: {
    tissueDamage: "PSP is defined by its neuropathology [r1]; PSP and corticobasal degeneration are tau disorders [r4]. MSA involves alpha-synuclein inclusions in oligodendrocytes, with loss of neurones in the striatum, cerebellar pathways and autonomic centres. Diagnosis in life is an estimate from the pattern of signs, and PSP-like, corticobasal and other presentations overlap [r1,r3].",
    structures: [
      { name: "Midbrain and tectum", effect: "Vertical gaze limitation and backward instability in PSP." },
      { name: "Cerebellum and pons", effect: "Ataxia in MSA-C." },
      { name: "Autonomic pathways", effect: "Orthostatic hypotension and bladder failure in MSA." },
      { name: "Cerebral cortex", effect: "Apraxia, cortical sensory loss and sometimes an 'alien' limb in corticobasal syndrome." }
    ],
    muscles: [
      { name: "Axial and neck muscles", effect: "Trunk and neck rigidity; backward or forward neck posture in PSP or MSA." },
      { name: "Affected limb in CBD", effect: "Dystonia, stiffness and contracture risk; the hand may become fisted." },
      { name: "Swallow and larynx muscles", effect: "Dysphagia and aspiration; in MSA, stridor from laryngeal dysfunction [r7]." },
      { name: "All muscle groups", effect: "Weakness and wasting from reduced activity." }
    ],
    cellular: [
      { phase: "Protein aggregation", timing: "Before symptoms", description: "Tau (PSP, CBD) or alpha-synuclein (MSA) accumulates." },
      { phase: "Cell dysfunction and loss", timing: "Progressive", description: "Neurones and glia fail in the affected networks." },
      { phase: "Network failure", timing: "Later", description: "Several systems fail together: movement, gaze, autonomic, swallow and thinking." }
    ],
    systems: [
      { system: "Nervous (motor)", effect: "Parkinsonism, postural instability, ataxia, dystonia, myoclonus." },
      { system: "Vision", effect: "Slow or limited eye movements, especially downward, and reduced blinking in PSP [r4]." },
      { system: "Autonomic", effect: "Orthostatic hypotension, supine hypertension, urinary and sexual dysfunction, mainly in MSA." },
      { system: "Cognitive and behavioural", effect: "Impulsivity, apathy and poor insight in PSP; language and spatial problems in CBD [r4]." },
      { system: "Respiratory", effect: "Aspiration; laryngeal stridor in MSA, sometimes in sleep first [r7]." }
    ]
  },

  grading: null,

  timeframes: {
    noDays: true,
    summary: "Progressive over years, faster than typical Parkinson's disease; the stages below are phases of care and differ for everyone.",
    healing: [
      { phase: "Early", startDay: 0, endDay: 730, description: "Diagnosis often delayed; falls and aid needs may appear early in PSP." },
      { phase: "Middle", startDay: 365, endDay: 1825, description: "Walking aid then wheelchair, swallow and speech changes." },
      { phase: "Advanced and palliative", startDay: 1460, endDay: 3650, description: "Dependence, positioning, breathing and comfort." }
    ],
    milestones: [
      { label: "Early physiotherapy, falls and equipment plan", day: 30, note: "At diagnosis" },
      { label: "Advance care planning discussion", day: 365, note: "Recommended within the first year after diagnosis [r4]" },
      { label: "Review of mobility aid", day: 180, note: "Repeat often (clinical convention)" }
    ],
    returnToSport: "No return-to-sport timeline applies. Goals are safe participation in valued activities, adapted as needs change; follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: ["Falls, often backwards and early (PSP)", "Difficulty looking down, blurred or double vision", "Fainting or dizziness on standing, bladder problems (MSA)", "A useless or clumsy hand or leg on one side (CBD)", "Slurred speech, coughing with drinks, noisy breathing at night"],
    signs: ["Axial more than limb rigidity, upright or extended posture (PSP)", "Slow or limited vertical eye movements", "Wide-based ataxic gait or dysmetria (MSA-C)", "Asymmetric dystonia, apraxia and myoclonus (CBD)", "Poor or unsustained response to levodopa"]
  },

  assessment: {
    subjective: [
      "Falls: direction, timing, injuries, and whether the person stands up impulsively.",
      "Faints and dizziness, symptoms lying versus standing, bladder and bowel.",
      "Vision: trouble with stairs, reading and eating from a plate.",
      "Swallow, cough, weight loss, chest infections, snoring or stridor reported by family.",
      "Goals, carer capacity, home set-up and what has been planned for future care."
    ],
    observation: ["Turning and sitting down (note impulsivity and backward lean)", "Posture and neck position", "Spontaneous use of each hand", "Breathing at rest and voice"],
    palpation: ["Axial and limb tone, comparing sides", "Painful joints and skin in dystonic hand, foot and neck"],
    rangeOfMotion: ["Neck and trunk movement", "Shoulder, elbow, wrist and finger range in the affected CBD limb", "Ankle dorsiflexion and hip extension"],
    strength: ["Sit-to-stand with safety", "Functional lower limb and trunk extensor strength"],
    neuro: ["Vertical and horizontal gaze and saccades", "Coordination (finger-nose, heel-shin)", "Cortical sensation and praxis", "Reflexes and plantar responses"],
    functional: ["Short walk and turns with the usual aid", "Transfers, bed mobility and car transfer", "Timed Up and Go only when safe with close guard"],
    specialTests: [
      { name: "Lying and standing blood pressure", purpose: "Autonomic failure, especially MSA.", procedure: "Measure supine after rest, then in the first minutes of standing.", positive: "A fall of 20 mmHg systolic or 10 mmHg diastolic is the usual definition (clinical convention).", refs: [] },
      { name: "Vertical saccades", purpose: "Screen for PSP.", procedure: "Ask the person to look quickly between targets above and below eye level.", positive: "Slow or incomplete movements, especially downward (clinical convention).", refs: [] },
      { name: "Pull test with guard", purpose: "Postural reactions.", procedure: "Only with a second person or wall behind: give a graded backward pull.", positive: "No protective step or a fall into the examiner (clinical convention).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "PSP Rating Scale", use: "PSP severity [r4]." },
      { name: "Unified MSA Rating Scale (UMSARS)", use: "MSA severity and progression [r5]." },
      { name: "Falls diary", use: "Frequency and circumstances." },
      { name: "Goal Attainment Scaling", use: "Meaningful goals when decline is expected." }
    ],
    imaging: [
      { modality: "MRI brain", indication: "Suspected atypical parkinsonism.", findings: "Supportive patterns such as midbrain atrophy (PSP) or pontine and cerebellar change (MSA); markers are required for clinically established MSA [r2]." },
      { modality: "Videofluoroscopy or endoscopy (speech pathology)", indication: "Dysphagia or suspected aspiration.", findings: "Guides food and fluid texture." }
    ]
  },

  differentials: [
    { name: "Parkinson's disease", id: "parkinsons-disease", distinguishing: "Usually asymmetric, good levodopa response, falls and autonomic failure come later [r8]." },
    { name: "Normal pressure hydrocephalus", id: "normal-pressure-hydrocephalus", distinguishing: "Magnetic gait, continence and cognitive change with large ventricles." },
    { name: "Vascular parkinsonism or stroke", id: "ischaemic-stroke", distinguishing: "Stepwise or sudden onset, vascular risk; a stroke can mimic a one-sided limb problem." },
    { name: "Cerebellar ataxia from other causes", id: "cerebellar-ataxia", distinguishing: "Without autonomic failure; may be genetic, alcohol-related or immune." },
    { name: "Frontotemporal or other dementia", id: "dementia", distinguishing: "Behaviour or language change dominates, with little early gait problem." }
  ],

  redFlags: [
    "Noisy, high-pitched breathing (stridor), especially new or in sleep: urgent medical review; call an ambulance if breathing is laboured or colour changes [r7].",
    "Fever, chest signs or breathlessness after choking: possible aspiration pneumonia; same-day medical review.",
    "Fall with head strike, neck pain or a suspected fracture: urgent assessment.",
    "Fainting on standing: lie flat and escalate; review medicines and blood pressure plan.",
    "Sudden change over hours or days is not expected: look for stroke, infection or medicine effect and call emergency services for stroke signs."
  ],

  management: {
    principles: "Proactive, multidisciplinary and goal-led care, with palliative care involved early. Treat each symptom, anticipate the next need (aid, wheelchair, hoist, swallow plan) before a crisis, and include the family [r4].",
    medical: [
      { name: "Trial of levodopa and symptom medicines", description: "Dopaminergic response is typically poor or absent for gait and freezing in PSP [r4]. Some people, more often with the PSP-parkinsonism form, get partial benefit, so a trial is advised when symptoms limit daily activities. It is reduced gradually, not stopped suddenly, as some people worsen [r4]. Watch for blood pressure drop.", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Botulinum toxin for focal dystonia or rigidity", description: "Used by the CurePSP centres for PSP and corticobasal syndrome; evidence is from open-label series only. Neck injections can cause dysphagia and aspiration, especially if swallowing is already impaired [r4].", evidence: "very-limited", recommendation: "consider", refs: ["r4"] },
      { name: "Airway care for stridor", description: "CPAP and tracheostomy are suggested as symptomatic treatments for MSA stridor; whether they improve survival is uncertain [r7].", evidence: "expert-opinion", recommendation: "consider", refs: ["r7"] },
      { name: "Speech pathology and nutrition", description: "Swallow assessment, texture change and, in severe cases, discussion of tube feeding [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] }
    ],
    physio: [
      { name: "Early gait, balance and postural training", description: "Consensus recommends early physiotherapy focused on postural stability and gait, which may include eye movement and gaze training [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Supported treadmill, robot-assisted or music-cued gait training (PSP)", description: "May help early on [r4]. A systematic review of 11 small studies did not find robust evidence, and the effects were not statistically significant [r6].", evidence: "very-limited", recommendation: "consider", refs: ["r4", "r6"] },
      { name: "Aerobic exercise, such as a recumbent bike", description: "Suggested if tolerated and safe, after cardiac clearance when relevant [r4].", evidence: "expert-opinion", recommendation: "consider", refs: ["r4"] },
      { name: "Weighted, wide-based walker and wheelchair planning", description: "For backward-falling PSP, the consensus prefers a heavier wide-based walker with reverse brakes over a light rollator; canes are prescribed with caution. Plan tilt-in-space seating early [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Range, positioning and splinting of dystonic limbs", description: "Keeps hygiene and comfort; no formal studies show that physiotherapy improves dystonia in PSP or CBD [r4].", evidence: "expert-opinion", recommendation: "consider", refs: ["r4"] },
      { name: "Balance training with feedback in MSA", description: "Only case-level evidence, for example improved balance scores in one man [r9].", evidence: "very-limited", recommendation: "consider", refs: ["r9"] },
      { name: "Relying on a light cane or standard frame for backward falls", description: "A cane does not prevent falls in other directions and can be a trip hazard [r4].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r4"] }
    ],
    education: [
      "Falls are the main risk: sit down and stand up slowly, with help if needed.",
      "Look down by moving your head, keep floors clear and bring food closer to eye level [r4].",
      "Stand in stages and report dizziness or fainting.",
      "Tell the team about coughing with drinks or noisy breathing.",
      "Plan equipment and future care early, while you can take part in the decisions."
    ]
  },

  rehab: {
    overview: "Progress is not expected to mean cure. Set goals around safety, function and comfort, review often, and change the plan as the disease changes. Exercise within cardiovascular and blood pressure limits.",
    stages: [
      {
        name: "Hospital or acute setback",
        timeframe: "During admission after a fall, infection or aspiration",
        goals: ["Safe transfers", "Chest and skin care", "Early discharge equipment"],
        precautions: ["Check blood pressure lying and standing", "Follow swallow plan", "One-to-one supervision for impulsive people"],
        exercises: [
          { name: "Bed to chair transfer practice", dosage: "3–5 repetitions, once or twice daily (clinical convention)", cues: "One instruction at a time; wait before standing", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Supported sit-to-stand", dosage: "2 sets of 3–5 with assistance (clinical convention)", cues: "Lean well forward; count to three", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Deep breathing and huff", dosage: "5 breaths and 2 huffs, hourly when awake (clinical convention)", cues: "Sit upright", figure: { pose: "ex-huff", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Stable observations", "Transfer plan agreed with nursing staff and carers"]
      },
      {
        name: "Early community rehabilitation",
        timeframe: "First months after diagnosis",
        goals: ["Maintain walking and fitness", "Reduce falls", "Gaze and head movement strategies"],
        precautions: ["Guard at all times in standing balance work", "Recumbent or static cycle if standing is unsafe"],
        exercises: [
          { name: "Recumbent or stationary cycling", dosage: "10–30 minutes, 3–5 days a week at comfortable effort (clinical convention)", cues: "Stop if dizzy", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Weight shift and forward lean", dosage: "3 sets of 10 with support, daily (clinical convention)", cues: "Weight over the toes", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Gaze shifts with head movement", dosage: "10 up-down and side-to-side, 2–3 times a day (clinical convention)", cues: "Move eyes first, then head", figure: { pose: "ex-gaze-stability", view: "lateral" } },
          { name: "Walking with the prescribed aid", dosage: "Short bouts several times a day", cues: "Wide turns, big steps", figure: { pose: "frame-walk-l", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Person and carer use the aid correctly", "Falls diary reviewed and hazards reduced"]
      },
      {
        name: "Advanced and palliative care",
        timeframe: "As dependence increases",
        goals: ["Comfort and pressure care", "Safe handling", "Carer training"],
        precautions: ["Do not force stiff joints", "Upright positioning for eating and breathing"],
        exercises: [
          { name: "Assisted range of motion of neck and limbs", dosage: "5–10 gentle repetitions per joint, daily (clinical convention)", cues: "Slow and within comfort", figure: { pose: "bed-supine", view: "lateral", props: ["hospital-bed"] } },
          { name: "Supported standing when safe", dosage: "A few minutes daily with two helpers or a standing aid, if comfortable (clinical convention)", cues: "Watch blood pressure", figure: { pose: "tilt-stand", view: "lateral" } },
          { name: "Seated upright positioning and breathing", dosage: "Little and often through the day", cues: "Tilt-in-space chair as prescribed", figure: { pose: "wheelchair-sit", view: "lateral", props: ["wheelchair"] } }
        ],
        progressionCriteria: ["Comfort and skin intact", "Carers confident with hoist or transfer plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Activity is safe with current balance, vision and blood pressure", "Supervision and adaptations arranged", "Driving reviewed early under local licensing rules"],
    tests: []
  },
  prognosis: "PSP and corticobasal syndrome lead to death after an average of 7 years [r4]. In a European MSA cohort of 141 people, median survival from symptom onset was 9.8 years; the parkinsonian type and incomplete bladder emptying predicted shorter survival [r5]. An intensive multidisciplinary inpatient program showed short-term gains in 24 people with PSP, without comparison with usual care [r4].",
  prevention: ["No known way to prevent these conditions", "Reduce secondary harm: falls, aspiration, pressure injury and contracture"],
  clinicalPearls: [
    "Early backward falls in a 'Parkinson's' patient should make you think of PSP and refer back.",
    "In PSP, watch for the sudden impulsive stand-up (the 'rocket sign') [r4].",
    "Ask family about night-time stridor in anyone with possible MSA [r7].",
    "Advise against bifocals and progressive lenses while walking, as they may raise fall risk [r4].",
    "Introduce wheelchair and hoist conversations before they are urgent."
  ],
  related: ["parkinsons-disease", "cerebellar-ataxia", "normal-pressure-hydrocephalus", "dementia", "frailty-falls", "orthostatic-hypotension"],

  safety: {
    beforeTreatment: [
      "Lying and standing blood pressure and symptoms, and any supine hypertension plan.",
      "Swallow recommendations, chest status and any history of stridor, CPAP or tracheostomy.",
      "Falls in the last week, injuries, impulsivity and level of supervision needed.",
      "Medicine times, cognition, and agreed goals or limits of treatment.",
      "In hospital: do not let levodopa be stopped or delayed without a medical plan; escalate missed doses and nil-by-mouth orders the same day.",
      "Query dopamine-blocking anti-nausea and antipsychotic medicines (such as metoclopramide, prochlorperazine or haloperidol) with the prescriber; in Parkinson's disease inpatients they were linked with higher mortality [r10]."
    ],
    stopCriteria: [
      "Fainting or symptomatic blood pressure drop: lie flat and inform the medical team; if supine hypertension is known, do not leave the person lying flat once recovered without rechecking blood pressure (clinical convention; follow local policy).",
      "Stridor, choking, falling oxygen saturation or increased work of breathing: stop, sit upright and call for urgent help.",
      "Chest pain or new confusion: stop and escalate.",
      "Fatigue or behaviour that makes standing unsafe."
    ],
    precautions: [
      "Stand behind and to the side with a belt; expect backward falls in PSP.",
      "Do not leave an impulsive person standing or on the edge of the bed alone.",
      "Care with neck movement where posture is fixed, and protect dystonic hands and skin.",
      "No food or drink unless cleared by swallow advice."
    ]
  },

  references: [
    { id: "r1", citation: "Höglinger GU, Respondek G, Stamelou M, et al. Clinical diagnosis of progressive supranuclear palsy: The movement disorder society criteria. Mov Disord. 2017;32(6):853-864.", pmid: "28467028", doi: "10.1002/mds.26987", type: "consensus-statement", year: 2017 },
    { id: "r2", citation: "Wenning GK, Stankovic I, Vignatelli L, et al. The Movement Disorder Society Criteria for the Diagnosis of Multiple System Atrophy. Mov Disord. 2022;37(6):1131-1148.", pmid: "35445419", doi: "10.1002/mds.29005", type: "consensus-statement", year: 2022 },
    { id: "r3", citation: "Armstrong MJ, Litvan I, Lang AE, et al. Criteria for the diagnosis of corticobasal degeneration. Neurology. 2013;80(5):496-503.", pmid: "23359374", doi: "10.1212/WNL.0b013e31827f0fd1", type: "consensus-statement", year: 2013 },
    { id: "r4", citation: "Bluett B, Pantelyat AY, Litvan I, et al. Best Practices in the Clinical Management of Progressive Supranuclear Palsy and Corticobasal Syndrome: A Consensus Statement of the CurePSP Centers of Care. Front Neurol. 2021;12:694872.", pmid: "34276544", doi: "10.3389/fneur.2021.694872", type: "consensus-statement", year: 2021 },
    { id: "r5", citation: "Wenning GK, Geser F, Krismer F, et al. The natural history of multiple system atrophy: a prospective European cohort study. Lancet Neurol. 2013;12(3):264-74.", pmid: "23391524", doi: "10.1016/S1474-4422(12)70327-7", type: "cohort", year: 2013 },
    { id: "r6", citation: "Slade SC, Finkelstein DI, McGinley JL, et al. Exercise and physical activity for people with Progressive Supranuclear Palsy: a systematic review. Clin Rehabil. 2020;34(1):23-33.", pmid: "31559853", doi: "10.1177/0269215519877235", type: "systematic-review", year: 2020 },
    { id: "r7", citation: "Cortelli P, Calandra-Buonaura G, Benarroch EE, et al. Stridor in multiple system atrophy: Consensus statement on diagnosis, prognosis, and treatment. Neurology. 2019;93(14):630-639.", pmid: "31570638", doi: "10.1212/WNL.0000000000008208", type: "consensus-statement", year: 2019 },
    { id: "r8", citation: "Postuma RB, Berg D, Stern M, et al. MDS clinical diagnostic criteria for Parkinson's disease. Mov Disord. 2015;30(12):1591-601.", pmid: "26474316", doi: "10.1002/mds.26424", type: "consensus-statement", year: 2015 },
    { id: "r9", citation: "Lee HJ, Lee KE, Yi TI, et al. Feedback Facility-Assisted Balance Training in a Patient With Multiple System Atrophy: A Case Presentation. PM R. 2018;10(5):555-559.", pmid: "28943458", doi: "10.1016/j.pmrj.2017.09.007", type: "other", year: 2018 },
    { id: "r10", citation: "Lertxundi U, Isla A, Solinís MÁ, et al. Medication errors in Parkinson's disease inpatients in the Basque Country. Parkinsonism Relat Disord. 2017;36:57-62.", pmid: "28065403", doi: "10.1016/j.parkreldis.2016.12.028", type: "cohort", year: 2017 }
  ],

  animation: {
    title: "How atypical parkinsonism shows itself",
    phases: [
      {
        type: "moi", label: "Onset", duration: 8, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "sit", root: { x: 0 } },
          { t: 1.4, pose: "sit", root: { x: 0 } },
          { t: 2.3, pose: "sit-to-stand", root: { x: 0 } },
          { t: 3.1, pose: "stand", root: { x: 8 } },
          { t: 3.9, pose: "walk-heel-strike", root: { x: 45 } },
          { t: 4.8, pose: "stand", joints: { trunk: -8 }, root: { x: 85 } },
          { t: 6.2, pose: "fall-backward", root: { x: 75 }, ease: "in" },
          { t: 7.6, pose: "fall-backward", root: { x: 75 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        forces: [{ t: [4.7, 6.2], at: "upperBack", dir: "backward", label: "Balance lost backwards" }],
        captions: [
          { t: 0, text: "A person with progressive supranuclear palsy is sitting in a chair." },
          { t: 1.8, text: "They stand up suddenly and walk off, without waiting for help." },
          { t: 4.8, text: "Postural reactions fail and they fall backwards." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Damage is more widespread than in typical Parkinson's disease." }] },
      {
        type: "closeup", label: "Deep brain", duration: 10, scene: "brain-deep",
        actions: [
          { t: 0, do: "highlight", target: "midbrain" },
          { t: 0.2, do: "camera", at: "midbrainCentre", zoom: 1.5, dur: 1.2 },
          { t: 0.4, do: "atrophy", target: "midbrain", amount: 0.7, dur: 1.2 },
          { t: 0.6, do: "label", target: "midbrain", at: "midbrainCentre", text: "PSP: midbrain" },
          { t: 3.0, do: "atrophy", target: "putamen", amount: 0.6, dur: 1 },
          { t: 3.2, do: "atrophy", target: "cerebellum", amount: 0.5, dur: 1 },
          { t: 3.4, do: "label", target: "cerebellum", text: "MSA: cerebellum and pons" },
          { t: 3.4, do: "atrophy", target: "pons", amount: 0.5, dur: 1 },
          { t: 5.6, do: "camera", zoom: 1, dur: 1 },
          { t: 6.0, do: "atrophy", target: "cortex", amount: 0.4, dur: 1 },
          { t: 6.2, do: "label", target: "cortex", at: "watershedLeft", text: "CBD: cortex" }
        ],
        captions: [
          { t: 0, text: "In PSP the midbrain shrinks, affecting eye movements and balance." },
          { t: 3.0, text: "In MSA the basal ganglia, pons, cerebellum and autonomic centres are affected." },
          { t: 6.0, text: "In corticobasal degeneration the cortex is involved, often more on one side." }
        ]
      },
      {
        type: "micro", label: "Protein build-up", duration: 9, tissue: "neurodegeneration", variant: "glial",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "tangles" },
          { t: 4.8, stage: "synapse-loss" }, { t: 6.2, stage: "neurone-loss" }, { t: 7.6, stage: "network-failure" }
        ],
        captions: [
          { t: 0, text: "Healthy neurones connect the brain's movement networks." },
          { t: 1.5, text: "Abnormal protein builds up: tau in PSP and CBD, alpha-synuclein in MSA." },
          { t: 3.2, text: "Clumps disrupt the cells; in MSA they sit mainly in support cells." },
          { t: 4.8, text: "Connections and then neurones are lost." },
          { t: 7.6, text: "Several networks fail, which is why dopamine medicine helps little." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N3" }
};
