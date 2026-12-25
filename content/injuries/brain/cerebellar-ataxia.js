export default {
  id: "cerebellar-ataxia",
  name: "Cerebellar ataxia",
  shortName: "Cerebellar ataxia",
  aka: ["ataxia", "spinocerebellar ataxia", "SCA", "Friedreich ataxia", "cerebellar degeneration", "progressive ataxia"],
  region: "brain",
  tissues: ["brain", "spinal-cord"],
  onset: "acute-or-gradual",
  mechanismType: ["neurodegenerative", "genetic", "autoimmune", "vascular", "metabolic", "neoplastic"],
  populations: ["adults with inherited or sporadic progressive ataxia", "children with genetic ataxias", "people with acquired cerebellar injury (stroke, MS, alcohol, immune, tumour)"],
  sports: [],
  urgency: "urgent",
  summary: "Poor coordination from disorders of the cerebellum or its connections, affecting gait, balance, limbs, speech and eyes. Find treatable causes early; intensive balance and coordination training can help.",
  keyFacts: [
    { label: "Key test", value: "Scale for the Assessment and Rating of Ataxia (SARA); higher scores mean worse ataxia [r1,r2]" },
    { label: "Imaging", value: "MRI of brain (and cervical spine) is a first-line specialist investigation [r1]" },
    { label: "Typical recovery", value: "Depends on cause. Degenerative ataxias progress, but training can improve function for months [r3]" },
    { label: "Falls", value: "84.1% of people with common spinocerebellar ataxias reported a fall over 12 months [r4]" }
  ],
  overview: "Ataxia means lack of coordination. Cerebellar ataxia typically causes unsteadiness, clumsiness and slurred speech, with abnormal eye movements, intention tremor and dysmetria [r1]. It is a sign with many causes: more than 100 disorders can lead to ataxia [r1].\n\nSudden ataxia is a medical emergency until stroke has been excluded. Balance and eye symptoms can be the only signs of stroke: in one series 14.1% of ischaemic strokes had no face, arm or speech symptoms [r12]. Ataxia that evolves over weeks or months needs urgent investigation, because it can signal a paraneoplastic or prion disease or multiple system atrophy [r1]. Some causes are treatable, so an accurate diagnosis matters. For progressive ataxias, physiotherapy aims to keep people moving safely, delay loss of function and reduce falls.",

  epidemiology: {
    text: "Good epidemiological data are lacking. A UK guideline cites estimates of at least 10,000 adults and 500 children living with progressive ataxia in the UK, with Friedreich ataxia the most common inherited form [r1]. Acquired cerebellar ataxia also follows stroke, multiple sclerosis, tumours, immune disease, alcohol and some medicines.",
    riskFactors: {
      intrinsic: ["Family history or genetic variants (e.g. Friedreich ataxia, spinocerebellar ataxias) [r1]", "Gluten sensitivity and other immune conditions [r1,r5]"],
      extrinsic: ["Long-term heavy alcohol use (modifiable)", "Some medicines and toxins, including certain antiseizure drugs at high levels and some chemotherapy", "Vitamin B12 or vitamin E deficiency (treatable) [r1]"]
    }
  },

  mechanism: {
    summary: "The cerebellum compares the intended movement with sensory feedback and adjusts timing, force and scaling. When it or its pathways are damaged, movements still have strength but are poorly timed and scaled. Onset may be sudden (stroke), subacute (immune or paraneoplastic) or slow (genetic and degenerative).",
    sequence: [
      "A genetic, immune, vascular, toxic or metabolic process affects the cerebellum or its connections.",
      "Purkinje cells or their input and output pathways stop working normally.",
      "Timing and scaling errors appear: overshoot, staggering and irregular steps.",
      "The person widens the base, slows down and stiffens or holds on to compensate.",
      "Falls, fatigue and loss of activity follow, and deconditioning adds to disability."
    ],
    variants: [
      { name: "Hereditary ataxia", description: "Autosomal dominant spinocerebellar ataxias, Friedreich ataxia and other recessive or X-linked forms [r1]." },
      { name: "Sporadic degenerative ataxia", description: "Including idiopathic cerebellar ataxia and the cerebellar form of multiple system atrophy [r1]." },
      { name: "Acquired ataxia", description: "Stroke, tumour, MS, alcohol, deficiency states and immune causes such as gluten ataxia, paraneoplastic and post-infectious cerebellitis [r5]." },
      { name: "Sensory (afferent) ataxia", description: "Loss of position sense rather than cerebellar damage; worse with eyes closed. It can coexist." },
      { name: "Episodic ataxia", description: "Inherited attacks of ataxia triggered by stress, caffeine, alcohol or exertion [r1]." }
    ]
  },

  anatomy: {
    text: "The cerebellum sits behind the brainstem. The midline vermis mainly controls trunk posture and gait, the hemispheres coordinate the limbs on the same side, and the flocculonodular lobe works with the vestibular system on balance and eye movements. It receives input from the spinal cord, vestibular system and cortex and sends output back through the brainstem and thalamus.",
    structures: [
      { name: "Vermis", role: "Trunk control, standing balance and gait" },
      { name: "Cerebellar hemispheres", role: "Accuracy and timing of limb movements on the same side" },
      { name: "Flocculonodular lobe", role: "Balance and eye movement control with the vestibular system" },
      { name: "Cerebellar peduncles and brainstem", role: "Pathways in and out of the cerebellum" },
      { name: "Spinocerebellar tracts and dorsal columns", role: "Carry position information; damaged in some ataxias" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In degenerative ataxias, cerebellar neurones (especially Purkinje cells) and often brainstem, spinal cord or peripheral nerve pathways are gradually lost, and the cerebellum shrinks. In acquired forms the damage may be focal (stroke, tumour), inflammatory or toxic. In immune-mediated ataxias, removing the trigger and giving early immunotherapy, while atrophy is still mild, is associated with a better outcome; preserving the remaining cerebellar reserve matters [r5].",
    structures: [
      { name: "Purkinje cells and cerebellar cortex", effect: "Loss of the main output control, giving dysmetria and poor timing" },
      { name: "Vermis", effect: "Truncal ataxia and wide-based gait" },
      { name: "Brainstem", effect: "Dysarthria, dysphagia and eye movement problems [r1]" },
      { name: "Spinal cord and peripheral nerves", effect: "Sensory loss, spasticity or weakness in some forms" },
      { name: "Heart (Friedreich ataxia)", effect: "Cardiomyopathy and arrhythmia needing cardiology surveillance [r1]" }
    ],
    muscles: [
      { name: "Trunk and hip muscles", effect: "Co-contraction and stiffening to reduce sway; poor anticipatory postural adjustment" },
      { name: "Limb muscles", effect: "Irregular timing and force, with overshoot and intention tremor" },
      { name: "Speech and swallowing muscles", effect: "Slurred speech and possible dysphagia [r1]" },
      { name: "Whole body", effect: "Deconditioning and weakness from reduced activity" }
    ],
    cellular: [
      { phase: "Molecular stress", timing: "Years before symptoms in genetic forms", description: "Abnormal or deficient proteins disturb neurone function." },
      { phase: "Dysfunction and synapse loss", timing: "Early disease", description: "Signals become irregular while many cells are still alive; compensation is possible." },
      { phase: "Neurone loss and atrophy", timing: "Progressive", description: "Cells die and the cerebellum shrinks, reducing reserve for relearning [r5]." }
    ],
    systems: [
      { system: "Nervous", effect: "Gait and limb ataxia, nystagmus, dysarthria; spasticity, tremor or dystonia in some types [r1]" },
      { system: "Visual and vestibular", effect: "Blurred or jumping vision and dizziness [r1]" },
      { system: "Musculoskeletal", effect: "Scoliosis in Friedreich ataxia, deconditioning and injuries from falls [r1,r4]" },
      { system: "Cardiac and endocrine", effect: "Heart involvement in Friedreich ataxia [r1]; diabetes can also occur in that condition" },
      { system: "Bladder, bowel and swallowing", effect: "Urgency, constipation and aspiration risk [r1]" },
      { system: "Cognitive and psychological", effect: "Cognitive change, depression and fatigue can affect learning and adherence [r1]" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "The course depends on the cause. The phases below follow a typical rehabilitation block for a chronic ataxia.",
    healing: [
      { phase: "Assessment and safety", startDay: 0, endDay: 14, description: "Diagnosis work-up, falls and swallow risk, equipment (clinical convention)." },
      { phase: "Intensive training block", startDay: 14, endDay: 42, description: "Four weeks of coordination and balance training was studied [r7,r3]." },
      { phase: "Home maintenance", startDay: 42, endDay: 365, description: "Continued training; disease progression gradually erodes gains [r3,r8]." }
    ],
    milestones: [
      { label: "Baseline SARA and balance", day: 0, note: "Before starting training" },
      { label: "End of intensive block", day: 28, note: "Four-week programmes improved ataxia scores [r7,r3]" },
      { label: "Review maintenance", day: 180, note: "Re-test and progress (clinical convention)" }
    ],
    returnToSport: "Goals are safe participation and independence. Adapted activity (static cycling, swimming with supervision, seated sport) usually continues with the right support. Driving: follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Unsteadiness and falls, worse in the dark or on uneven ground", "Clumsiness with writing, eating and dressing", "Slurred speech", "Blurred or jumping vision", "Fatigue"],
    signs: ["Wide-based, irregular, staggering gait", "Dysmetria and dysdiadochokinesis [r1]", "Intention tremor [r1]", "Nystagmus and inaccurate saccades [r1]", "Truncal sway in sitting or standing"]
  },

  assessment: {
    subjective: [
      "Onset and speed of progression, family history, alcohol and medicines",
      "Falls and near-falls, what the person was doing, injuries and fear of falling",
      "Swallowing, speech, vision, bladder, fatigue and dizziness",
      "Cardiac symptoms (palpitations, breathlessness, fainting), especially in Friedreich ataxia",
      "Daily activities, work, carers, equipment and goals"
    ],
    observation: ["Sitting and standing posture, base of support and use of hands", "Gait, turns and doorways, with the usual aid", "Speech, eye movements, feet deformity and spinal curve"],
    palpation: ["Muscle tone: low, normal or spastic depending on the type", "Spinal alignment and tenderness, foot structure and pressure areas in wheelchair users"],
    rangeOfMotion: ["Ankle, hip and knee range where spasticity or wheelchair use is present", "Spinal mobility and scoliosis screen in Friedreich ataxia [r1]"],
    strength: ["MRC grading of hip, knee, ankle and trunk muscles to separate weakness from incoordination", "Repeated sit-to-stand for functional strength"],
    neuro: ["Finger-nose, heel-shin and rapid alternating movements", "Light touch, vibration and joint position sense to detect afferent ataxia", "Reflexes, plantar responses, eye movements and vestibular screen"],
    functional: ["Berg Balance Scale", "Timed Up and Go and 10-metre walk", "Sitting balance and reaching", "Dynamic Gait Index"],
    specialTests: [
      {
        name: "Scale for the Assessment and Rating of Ataxia (SARA)",
        purpose: "Quantify ataxia severity and track change",
        procedure: "Eight items covering gait, stance, sitting, speech and limb coordination; mean administration time in validation was about 14 minutes [r2].",
        positive: "Higher scores mean more severe ataxia; inter-rater reliability was high (ICC 0.98) in spinocerebellar ataxia [r2].",
        refs: ["r2"]
      },
      {
        name: "Romberg test",
        purpose: "Help separate sensory from cerebellar ataxia",
        procedure: "Stand with feet together, eyes open then closed, with close guarding.",
        positive: "Marked worsening with eyes closed suggests sensory or vestibular loss; cerebellar ataxia is usually unsteady even with eyes open.",
        refs: []
      }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "SARA", use: "Disease severity; 18 of its 40 points relate to posture [r6]" },
      { name: "Berg Balance Scale", use: "Balance change with training [r9]" },
      { name: "Goal attainment scaling", use: "Personally meaningful goals, used in coordinative training studies [r7]" },
      { name: "Falls diary", use: "Frequency, circumstances and injuries [r4]" }
    ],
    imaging: [
      { modality: "MRI brain and cervical spine", indication: "All new ataxia in specialist work-up [r1]", findings: "Cerebellar atrophy, stroke, tumour, demyelination or other structural cause" },
      { modality: "Blood tests and genetic testing", indication: "To find treatable and inherited causes [r1]", findings: "Deficiencies, thyroid, coeliac antibodies, immune markers and gene variants" },
      { modality: "ECG and echocardiogram", indication: "Friedreich ataxia, at diagnosis and at follow-up [r1]", findings: "Cardiomyopathy or arrhythmia" }
    ]
  },

  differentials: [
    { name: "Posterior circulation stroke", id: "ischaemic-stroke", distinguishing: "Sudden ataxia, vertigo, diplopia or dysarthria. Call an ambulance." },
    { name: "Multiple sclerosis", id: "multiple-sclerosis", distinguishing: "Relapses, optic neuritis and typical MRI plaques." },
    { name: "Atypical parkinsonism (MSA-C)", id: "atypical-parkinsonism", distinguishing: "Faster progression with autonomic failure or parkinsonism." },
    { name: "Brain tumour", id: "brain-tumour", distinguishing: "Progressive headache, vomiting and one-sided ataxia." },
    { name: "Vestibular disorder", id: "bilateral-vestibulopathy", distinguishing: "Oscillopsia and imbalance in the dark, abnormal head impulse test, normal limb coordination." },
    { name: "Sensory neuropathy or Charcot-Marie-Tooth disease", id: "charcot-marie-tooth-disease", distinguishing: "Reduced reflexes and position sense, much worse with eyes closed." },
    { name: "Normal pressure hydrocephalus", id: "normal-pressure-hydrocephalus", distinguishing: "Magnetic short-stepped gait with cognitive and bladder change, enlarged ventricles." }
  ],
  redFlags: [
    "Sudden unsteadiness, inability to stand or walk, severe headache, vertigo with vomiting, double vision, new slurred speech or reduced consciousness: call an ambulance, even if face, arm and speech tests are normal [r12].",
    "Ataxia with confusion or abnormal eye movements in someone who drinks heavily or is malnourished (possible Wernicke encephalopathy): emergency care for thiamine.",
    "New ataxia with drowsiness, nystagmus or confusion on antiseizure medicines, lithium or sedatives (possible toxicity): same-day medical review.",
    "Rapidly spreading weakness, loss of reflexes, or breathing or swallowing difficulty with ataxia (possible Guillain-Barré variant): call an ambulance.",
    "Noisy high-pitched breathing (stridor), especially in suspected multiple system atrophy: urgent medical review; call an ambulance if breathing is hard.",
    "Ataxia progressing over weeks to months: urgent neurology referral [r1].",
    "Ataxia in a child: urgent paediatric assessment [r1].",
    "New chest pain, palpitations, fainting or breathlessness, particularly with Friedreich ataxia: stop and seek urgent medical review.",
    "Coughing or choking on food, recurrent chest infections or weight loss: speech pathology and medical referral [r1].",
    "Head strike after a fall, especially on anticoagulants: emergency assessment."
  ],

  management: {
    principles: "Look for and treat reversible causes first, then manage symptoms with a multidisciplinary team and long-term follow-up [r1]. Most progressive ataxias have no disease-modifying treatment [r1]; omaveloxolone for Friedreich ataxia is a newer exception [r13]. Physiotherapy should train balance and coordination at a challenging but safe level, continue it at home, and add equipment and environment changes early.",
    medical: [
      { name: "Treat identifiable causes", description: "For example gluten-free diet for gluten ataxia, vitamin E or B12 replacement for deficiency, and specialist treatments for rare metabolic ataxias [r1].", evidence: "limited", recommendation: "recommended", refs: ["r1"] },
      { name: "Immunotherapy for immune-mediated ataxia", description: "Specialist-led, started early; removing the antigen (for example tumour surgery) is part of treatment [r5].", evidence: "limited", recommendation: "consider", refs: ["r5"] },
      { name: "Omaveloxolone (Friedreich ataxia only)", description: "A small improvement in neurological scores compared with placebo over 48 weeks in people aged 16–40; raised liver enzymes, headache, nausea and fatigue were more common [r13]. Availability differs between countries.", evidence: "moderate", recommendation: "consider", refs: ["r13"] },
      { name: "Symptom medicines", description: "Spasticity, tremor, bladder, pain and eye symptoms are treated as needed; many cause drowsiness, dizziness or low blood pressure [r1].", evidence: "expert-opinion", recommendation: "consider", refs: ["r1"] }
    ],
    physio: [
      { name: "Intensive coordination and balance training", description: "Four weeks of intensive training improved ataxia scores and goals in 16 people with progressive ataxia, more clearly without sensory (afferent) involvement [r7]; gains in daily life persisted at one year with home training [r8].", evidence: "limited", recommendation: "recommended", refs: ["r7", "r8"] },
      { name: "Multi-aspect physiotherapy (strength, coordination, gait, daily tasks)", description: "A meta-analysis of randomised trials found physiotherapy reduced SARA scores by 1.41 points (95% CI 0.66–2.16), with low to very low certainty of evidence [r10].", evidence: "limited", recommendation: "recommended", refs: ["r10"] },
      { name: "Intensive inpatient rehabilitation", description: "In 42 people with pure cerebellar degeneration, four weeks of intensive therapy improved ataxia, gait speed and daily activities; gains faded towards baseline by 24 weeks in many [r3].", evidence: "moderate", recommendation: "consider", refs: ["r3"] },
      { name: "Aerobic training", description: "Aerobic exercise subgroups also reduced SARA scores, from few trials [r10].", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Video-game based coordination training", description: "Eight weeks improved ataxia and balance in 10 children with spinocerebellar ataxia [r11].", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Aids, wheelchair, home modification and falls planning", description: "Weighted or wheeled frames, rails, wheelchairs for distance and alarms, introduced before a crisis.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Vibration as a stand-alone treatment", description: "No significant effect on ataxia scores in two trials [r10].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r10"] }
    ],
    education: [
      "Practice needs to be regular and ongoing; benefits fade if training stops.",
      "Balance practice should feel challenging but must be set up safely with a support within reach.",
      "Using a frame or wheelchair for some tasks protects independence; it is not giving up.",
      "Alcohol makes ataxia worse; discuss intake with your doctor.",
      "Tell your team about new swallowing problems, falls, palpitations or a rapid change."
    ]
  },

  rehab: {
    overview: "Progress balance from sitting to standing to walking, then add head turns, dual tasks and uneven surfaces. Keep the task hard enough to produce small errors the person can correct, with guarding. Dosages below are typical clinical ranges; the trials used intensive blocks [r3,r7].",
    stages: [
      {
        name: "Acute or unstable phase",
        timeframe: "While in hospital or first assessment",
        goals: ["Prevent falls and deconditioning", "Screen swallow and heart risk", "Start safe sitting and transfer practice"],
        precautions: ["Exclude stroke or a rapidly progressive cause before training", "Two-person or hoist transfers if trunk control is poor"],
        exercises: [
          { name: "Sitting balance with reaching", dosage: "3 × 10 reaches, 1–2 times a day", cues: "Slow and accurate; hands to support if needed", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand with support", dosage: "2–3 × 5, raised surface", cues: "Feet set, lean forward, pause standing", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Bridging and rolling", dosage: "2 × 8, daily", figure: { pose: "ex-bed-bridge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Assisted walking with frame", dosage: "Short bouts several times a day", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Medically stable with cause under investigation or treatment", "Sits unsupported and transfers with agreed help"]
      },
      {
        name: "Intensive coordination and balance block",
        timeframe: "About 4 weeks (as studied)",
        goals: ["Improve static and dynamic balance", "Improve limb accuracy and gait", "Achieve personal goals"],
        precautions: ["Close guarding or harness", "Rest when fatigue degrades movement quality"],
        exercises: [
          { name: "Standing weight shifts and reaching", dosage: "3 × 10 each direction, most days", cues: "Reduce hand support as control allows", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Quadruped arm and leg raise", dosage: "2–3 × 8 each side", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Tandem and narrow-base stance", dosage: "5 × 30 s, near a rail", cues: "Add head turns when steady", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Stepping over obstacles and turning", dosage: "3 × 10 steps each leg", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Stationary cycling", dosage: "15–30 min, RPE 11–13, 3 days a week", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Improvement or stability on SARA, Berg Balance Scale or goals", "Safe home version of each exercise demonstrated"]
      },
      {
        name: "Community maintenance",
        timeframe: "Ongoing",
        goals: ["Keep gains", "Maintain strength and fitness", "Reduce falls"],
        precautions: ["Set up exercises in a corner or beside a bench", "Re-assess after falls or decline"],
        exercises: [
          { name: "Home balance programme", dosage: "20–30 min, 3–7 days a week", cues: "Progress base, surface and second tasks", figure: { pose: "ex-single-leg-balance", view: "lateral" } },
          { name: "Lower limb and trunk strengthening", dosage: "2–3 × 8–12, 2 days a week", figure: { pose: "ex-squat", view: "lateral", props: ["chair"] } },
          { name: "Treadmill walking with rail or harness", dosage: "10–20 min, 2–3 days a week", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Task practice for reach and grasp", dosage: "10 min daily", cues: "Support the forearm to reduce tremor when needed", figure: { pose: "ex-task-reach", view: "lateral", props: ["chair", "table"] } }
        ],
        progressionCriteria: ["Programme reviewed every 3–6 months (clinical convention)", "New equipment matched to change in function"]
      },
      {
        name: "Advanced disease",
        timeframe: "As mobility declines",
        goals: ["Comfort, transfers, positioning and breathing", "Support carers and palliative goals [r1]"],
        precautions: ["Aspiration risk", "Skin checks and manual handling plan"],
        exercises: [
          { name: "Supported standing", dosage: "15–30 min, several days a week if tolerated (clinical convention)", figure: { pose: "tilt-stand", view: "lateral" } },
          { name: "Seated arm cycling", dosage: "10–15 min, comfortable effort", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } },
          { name: "Deep breathing and huff", dosage: "3 × 5 breaths then 2 huffs, 2–3 times a day", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Goals match the person's wishes", "Carers safe with handling"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cause established and medically cleared, including heart in Friedreich ataxia", "Activity can be done with adaptations that control falls risk", "Water activity only with close supervision"],
    tests: ["Berg Balance Scale and SARA against baseline", "Supervised trial of the activity"]
  },
  prognosis: "Prognosis depends on the cause. Most hereditary and degenerative ataxias progress, and gait problems often advance to wheelchair use, while some acquired forms improve with early treatment [r1,r5]. Training benefits can persist despite progression [r8], though they may decline towards baseline after intensive therapy stops [r3].",
  prevention: ["Limit alcohol and monitor neurotoxic medicines", "Correct vitamin deficiencies early [r1]", "Genetic counselling for families with inherited ataxia [r1]", "Falls prevention and early equipment"],
  clinicalPearls: [
    "Test position sense: a large sensory component predicts a smaller response to coordinative training [r7].",
    "Ataxia is not weakness, but weakness from inactivity is common and trainable.",
    "Weighting limbs or trunk may dampen movement briefly; evidence for lasting benefit is unclear [r6].",
    "Dysarthric speech is not a marker of cognition; give time and check understanding.",
    "Ask about falls directly; many are frequent enough to seem normal to the person."
  ],
  related: ["multiple-sclerosis", "atypical-parkinsonism", "ischaemic-stroke", "bilateral-vestibulopathy", "charcot-marie-tooth-disease", "brain-tumour"],

  safety: {
    beforeTreatment: [
      "Confirm the cause has been assessed; new sudden or rapidly worsening ataxia needs medical review first [r1].",
      "Check cardiac status and any exercise limits, especially in Friedreich ataxia [r1].",
      "Check falls since last visit, head strikes, swallow advice, seizures, glucose if diabetic, and sedating or blood pressure lowering medicines.",
      "Check lying and standing blood pressure where there is dizziness, fainting or suspected multiple system atrophy (clinical convention).",
      "Set up the space: rail or plinth within reach, gait belt or harness, clear floor."
    ],
    stopCriteria: [
      "Sudden worsening of coordination, speech, vision, headache or consciousness: call emergency services.",
      "Chest pain, palpitations, fainting or unusual breathlessness: stop and get urgent medical help.",
      "Fatigue or dizziness that makes guarding unsafe: sit and rest (clinical convention).",
      "A fall with head strike or suspected fracture: do not lift until assessed."
    ],
    precautions: [
      "Guard from behind or the side with a belt; use two people or a harness for high-challenge balance.",
      "No unsupervised swimming, climbing or work at heights until risk is assessed.",
      "Avoid fatiguing to exhaustion; in episodic ataxia avoid known triggers including excessive exertion [r1].",
      "Aspiration precautions: follow speech pathology advice for food and drink."
    ]
  },

  references: [
    { id: "r1", citation: "de Silva R, Greenfield J, Cook A, et al. Guidelines on the diagnosis and management of the progressive ataxias. Orphanet J Rare Dis. 2019;14(1):51.", pmid: "30786918", doi: "10.1186/s13023-019-1013-9", type: "clinical-practice-guideline", year: 2019 },
    { id: "r2", citation: "Schmitz-Hübsch T, du Montcel ST, Baliko L, et al. Scale for the assessment and rating of ataxia: development of a new clinical scale. Neurology. 2006;66(11):1717-1720.", pmid: "16769946", doi: "10.1212/01.wnl.0000219042.60538.92", type: "cohort", year: 2006 },
    { id: "r3", citation: "Miyai I, Ito M, Hattori N, et al. Cerebellar ataxia rehabilitation trial in degenerative cerebellar diseases. Neurorehabil Neural Repair. 2012;26(5):515-522.", pmid: "22140200", doi: "10.1177/1545968311425918", type: "rct", year: 2012 },
    { id: "r4", citation: "Fonteyn EM, Schmitz-Hübsch T, Verstappen CC, et al. Prospective analysis of falls in dominant ataxias. Eur Neurol. 2013;69(1):53-57.", pmid: "23146840", doi: "10.1159/000342907", type: "cohort", year: 2013 },
    { id: "r5", citation: "Mitoma H, Manto M, Hampe CS. Immune-mediated cerebellar ataxias: practical guidelines and therapeutic challenges. Curr Neuropharmacol. 2019;17(1):33-58.", pmid: "30221603", doi: "10.2174/1570159X16666180917105033", type: "narrative-review", year: 2019 },
    { id: "r6", citation: "Marquer A, Barbieri G, Pérennou D. The assessment and treatment of postural disorders in cerebellar ataxia: a systematic review. Ann Phys Rehabil Med. 2014;57(2):67-78.", pmid: "24582474", doi: "10.1016/j.rehab.2014.01.002", type: "systematic-review", year: 2014 },
    { id: "r7", citation: "Ilg W, Synofzik M, Brötz D, et al. Intensive coordinative training improves motor performance in degenerative cerebellar disease. Neurology. 2009;73(22):1823-1830.", pmid: "19864636", doi: "10.1212/WNL.0b013e3181c33adf", type: "cohort", year: 2009 },
    { id: "r8", citation: "Ilg W, Brötz D, Burkard S, et al. Long-term effects of coordinative training in degenerative cerebellar disease. Mov Disord. 2010;25(13):2239-2246.", pmid: "20737551", doi: "10.1002/mds.23222", type: "cohort", year: 2010 },
    { id: "r9", citation: "Winser S, Chan HK, Chen WK, et al. Effects of therapeutic exercise on disease severity, balance, and functional Independence among individuals with cerebellar ataxia: a systematic review with meta-analysis. Physiother Theory Pract. 2023;39(7):1355-1375.", pmid: "35212247", doi: "10.1080/09593985.2022.2037115", type: "meta-analysis", year: 2023 },
    { id: "r10", citation: "Matsugi A, Bando K, Kondo Y, et al. Effects of physiotherapy on degenerative cerebellar ataxia: a systematic review and meta-analysis. Front Neurol. 2024;15:1491142.", pmid: "39866519", doi: "10.3389/fneur.2024.1491142", type: "meta-analysis", year: 2024 },
    { id: "r11", citation: "Ilg W, Schatton C, Schicks J, et al. Video game-based coordinative training improves ataxia in children with degenerative ataxia. Neurology. 2012;79(20):2056-2060.", pmid: "23115212", doi: "10.1212/WNL.0b013e3182749e67", type: "cohort", year: 2012 },
    { id: "r12", citation: "Aroor S, Singh R, Goldstein LB. BE-FAST (Balance, Eyes, Face, Arm, Speech, Time): reducing the proportion of strokes missed using the FAST mnemonic. Stroke. 2017;48(2):479-481.", pmid: "28082668", doi: "10.1161/STROKEAHA.116.015169", type: "cross-sectional", year: 2017 },
    { id: "r13", citation: "Lynch DR, Chin MP, Delatycki MB, et al. Safety and efficacy of omaveloxolone in Friedreich ataxia (MOXIe study). Ann Neurol. 2021;89(2):212-225.", pmid: "33068037", doi: "10.1002/ana.25934", type: "rct", year: 2021 }
  ],

  animation: {
    title: "How cerebellar ataxia changes movement",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "anterior", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.4, pose: "ataxic-walk-r", root: { x: -10 } },
          { t: 2.8, pose: "ataxic-walk-l", root: { x: 8 } },
          { t: 4.2, pose: "ataxic-walk-r", root: { x: -16 } },
          { t: 5.6, pose: "ataxic-walk-l", root: { x: 10 } },
          { t: 6.6, pose: "ataxic-walk-r", root: { x: -6 } }
        ],
        captions: [
          { t: 0, text: "Strength can be good, yet standing still takes effort." },
          { t: 1.4, text: "Steps are wide and uneven, with the arms held out for balance." },
          { t: 4.2, text: "The path veers from side to side." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "The problem is in coordination circuits behind the brainstem." }] },
      {
        type: "closeup", label: "Cerebellum", duration: 8, scene: "brain-lateral",
        actions: [
          { t: 0, do: "highlight", target: "cerebellum" },
          { t: 0.4, do: "label", target: "cerebellum", text: "Cerebellum: timing" },
          { t: 2.0, do: "highlight", target: "brainstem" },
          { t: 2.2, do: "label", target: "brainstem", text: "Pathways in and out" },
          { t: 4.2, do: "pulse", target: "cerebellum" },
          { t: 4.4, do: "label", target: "cerebellum", text: "Cells stop working well" },
          { t: 6.0, do: "highlight", target: "motorCortex" },
          { t: 6.2, do: "label", target: "motorCortex", text: "Commands still sent" }
        ],
        captions: [
          { t: 0, text: "The cerebellum fine-tunes the timing and size of movements." },
          { t: 2.0, text: "Signals travel to and from it through the brainstem." },
          { t: 4.2, text: "When it is damaged, movements overshoot and balance corrections come late." },
          { t: 6.0, text: "The command to move is still sent, but it is poorly tuned." }
        ]
      },
      {
        type: "micro", label: "Neurone loss", duration: 9, tissue: "neurodegeneration", variant: "intracellular",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "tangles" }, { t: 3.2, stage: "synapse-loss" },
          { t: 4.8, stage: "neurone-loss" }, { t: 6.4, stage: "network-failure" }, { t: 7.8, stage: "reserve" }
        ],
        captions: [
          { t: 0, text: "Healthy neurones pass precisely timed signals. This shows a degenerative form." },
          { t: 1.6, text: "In some inherited ataxias, abnormal protein disturbs the cell." },
          { t: 3.2, text: "Connections between neurones are lost." },
          { t: 4.8, text: "Neurones die." },
          { t: 6.4, text: "The coordination network becomes unreliable." },
          { t: 7.8, text: "Training makes use of the circuits and strategies that remain." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N4" }
};
