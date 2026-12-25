export default {
  id: "cervical-arterial-dysfunction",
  name: "Cervical arterial dysfunction (dissection)",
  shortName: "Cervical artery dissection",
  aka: ["CAD", "cervical artery dissection", "vertebral artery dissection", "internal carotid artery dissection", "craniocervical arterial dissection"],
  region: "cervical",
  tissues: ["vascular"],
  onset: "acute",
  mechanismType: ["vascular", "non-contact"],
  populations: ["young and middle-aged adults", "people with recent minor neck or head trauma", "people with connective tissue disorders"],
  sports: [],
  urgency: "emergency",
  summary: "A tear in the wall of a vertebral or carotid artery that can mimic neck pain or headache and then cause stroke. If suspected: no neck treatment, call an ambulance.",
  keyFacts: [
    { label: "Typical clue", value: "New, unusual head or neck pain, sometimes with no other sign at first" },
    { label: "Warning signs", value: "Balance, vision, speech, face, arm, swallowing or drooping eyelid changes" },
    { label: "Do not", value: "Manipulate, mobilise, stretch or positionally test the neck if suspected" },
    { label: "Action", value: "Call emergency services; stroke treatment is time critical" },
    { label: "Limit of tests", value: "Positional vertebrobasilar tests do not rule it out" }
  ],
  overview: "Cervical arterial dysfunction is an umbrella term for vascular problems of the neck arteries that can present like a musculoskeletal complaint. This page concentrates on dissection of the vertebral or internal carotid artery, an important cause of stroke in young and middle-aged adults [r1].\n\nBlood enters the artery wall, which may narrow the vessel or form clot that travels to the brain or eye [r2]. Physiotherapists can meet it before the stroke, when pain is the only feature. The job is to think of it, stop, and get the person to emergency care.",

  epidemiology: {
    text: "Dissection is uncommon in the general population but a leading cause of stroke in young people [r3]. Its incidence is probably underestimated [r4].",
    riskFactors: {
      intrinsic: ["Underlying arteriopathy or connective tissue disorder [r1,r4]", "Migraine, hyperhomocysteinaemia and some genetic variants (weaker evidence) [r4]", "Cardiovascular risk factors are often few compared with other stroke [r5]"],
      extrinsic: ["Minor head or neck trauma in the preceding weeks, including manual therapy [r5]", "Recent infection [r4]"]
    }
  },

  mechanism: {
    summary: "An interplay of wall weakness, risk factors and often minor trauma [r1]. Sometimes no trigger is recalled. In one retrospective study 64% of people with dissection reported mild mechanical neck trauma in the previous 3 weeks, against 7% of other stroke patients [r5].",
    sequence: [
      "A vessel wall that may already be vulnerable is stressed or tears [r1].",
      "Blood tracks into the wall (intramural haematoma).",
      "The lumen narrows or a pouch forms.",
      "Head or neck pain is common and can be the only early feature [r6].",
      "Clot forms and may travel to the brain or retina [r2].",
      "Transient ischaemic attack or stroke may follow [r4]."
    ],
    variants: [
      { name: "Vertebral artery dissection", description: "Posterior neck or occipital pain; posterior circulation ischaemia such as dizziness, imbalance and visual change [r6]." },
      { name: "Internal carotid artery dissection", description: "Head, face or neck pain, Horner's syndrome or cranial nerve palsy; anterior circulation or retinal ischaemia [r2,r4]." },
      { name: "Other vascular problems", description: "Atherosclerotic disease, aneurysm and inflammatory arteritis also sit within the screening framework's scope (convention, follow local policy)." }
    ]
  },

  anatomy: {
    text: "Each vertebral artery climbs through the cervical transverse processes, loops around the atlas and enters the skull to form the basilar artery. The internal carotid artery runs in the front of the neck into the skull. In one series vertebral dissections were commonest in the transverse foramen segment (35%) and the atlas loop (34%) [r6].",
    structures: [
      { name: "Vertebral arteries", role: "Supply brainstem, cerebellum and occipital lobes." },
      { name: "Internal carotid arteries", role: "Supply eyes and most of the cerebral hemispheres." },
      { name: "Sympathetic fibres on the carotid", role: "Supply the eyelid and pupil." },
      { name: "Lower cranial nerves", role: "Lie close to the carotid: tongue, swallowing and voice." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Wall haematoma narrows or blocks the artery and damaged lining promotes clot. Ischaemia is attributed mainly to clot travelling from the dissection [r2]. Some people have only local effects, such as pain, Horner's syndrome or cranial nerve palsy, while most have a stroke or transient ischaemic attack [r4]. Local features alone are still an emergency because ischaemia may follow (clinical convention).",
    structures: [
      { name: "Artery wall", effect: "Tear, intramural haematoma, stenosis or aneurysm." },
      { name: "Brain and retina", effect: "Embolic or low-flow ischaemia [r2]." },
      { name: "Sympathetic and cranial nerves", effect: "Horner's syndrome or cranial nerve palsy [r2,r4]." }
    ],
    muscles: [
      { name: "Neck muscles", effect: "Pain and guarding can mimic a simple neck strain." },
      { name: "Limb and trunk muscles", effect: "Weakness or ataxia only if the brain is affected." }
    ],
    cellular: [
      { phase: "Wall injury", timing: "Hours to days", description: "Blood enters the arterial wall and the lining is disrupted." },
      { phase: "Thrombosis and embolism", timing: "Days, sometimes longer", description: "Clot forms and embolises [r2]." },
      { phase: "Brain ischaemia", timing: "Minutes once flow is cut", description: "Energy failure and cell death in the affected territory." },
      { phase: "Healing", timing: "Months", description: "The wall remodels; antithrombotic treatment is usually continued for at least 3 to 6 months [r1]." }
    ],
    systems: [
      { system: "Nervous", effect: "Stroke or transient ischaemic attack with deficits depending on territory." },
      { system: "Visual", effect: "Transient visual loss, double vision or field loss." },
      { system: "Cardiovascular", effect: "Blood pressure management is part of acute medical care." },
      { system: "Psychological", effect: "Anxiety about recurrence and activity is common in practice." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Outcome is often good [r4,r6] but depends on whether and how severely the brain is affected. Phases below are a care pathway (clinical convention).",
    healing: [
      { phase: "Emergency care", startDay: 0, endDay: 1, description: "Ambulance, imaging and stroke treatment if eligible." },
      { phase: "Acute antithrombotic care", startDay: 0, endDay: 14, description: "Monitoring for stroke." },
      { phase: "Recovery with antithrombotic treatment", startDay: 14, endDay: 180, description: "At least 3 to 6 months of treatment suggested [r1]." },
      { phase: "Return to fuller activity", startDay: 180, endDay: 365, description: "Guided by follow-up imaging and the treating team." }
    ],
    milestones: [
      { label: "Follow-up imaging", day: 90, note: "Timing per treating team (clinical convention)" },
      { label: "Antithrombotic review", day: 180 },
      { label: "Activity review with treating team", day: 365, note: "Clinical convention" }
    ],
    returnToSport: "No contact, collision, heavy straining or forceful neck movement until the treating stroke or neurology team clears it (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Unusual neck pain or headache, sudden or worsening, often one-sided [r2]", "Sudden thunderclap headache (think subarachnoid haemorrhage)", "Vertigo, confusion, drowsiness, collapse or facial numbness", "Pulsatile tinnitus [r2,r6]", "Dizziness, imbalance, unsteady walking", "Double or lost vision, transient blindness in one eye", "Slurred speech, difficulty swallowing, hoarseness", "Face, arm or leg weakness or numbness", "Nausea or vomiting"],
    signs: ["Horner's syndrome: drooping eyelid and small pupil [r2,r4]", "Cranial nerve palsy, such as tongue deviation [r4]", "Ataxia, nystagmus, limb weakness or speech disturbance", "Normal neck examination does not exclude dissection (clinical convention)"]
  },

  assessment: {
    subjective: [
      "Is this pain new or unlike any before? Sudden or worsening? [r2]",
      "Recent knock, fall, whiplash, strain, vigorous manipulation or infection [r5]",
      "Any transient or current neurological or visual symptoms",
      "Personal or family history of dissection or connective tissue disorder, and vascular risk factors [r1]",
      "Medicines, including anticoagulants and antiplatelets"
    ],
    observation: ["Face symmetry, eyelids and pupils, speech, gait and posture."],
    palpation: ["Do not massage or press on the neck or carotid region if dissection is possible (clinical convention)."],
    rangeOfMotion: ["Do not test neck range, end range or provocation if suspected: stop and refer (clinical convention)."],
    strength: ["Only a quick limb check while arranging emergency care; do not delay."],
    neuro: ["BE-FAST screen: balance, eyes, face, arm, speech, time [r7].", "Cranial nerves and coordination if it does not delay transfer (clinical convention)."],
    functional: ["Observe walking and balance only if safe and already standing."],
    specialTests: [
      { name: "Positional vertebrobasilar insufficiency tests", purpose: "Historically used before manipulation", procedure: "Sustained neck rotation and extension. Do not use when dissection is suspected.", positive: "Provocation of symptoms. A negative result does not rule out vascular pathology: in four studies of questionable quality sensitivity ranged from 0 to 57% [r8].", sensitivity: "0–57%", specificity: "67–100%", refs: ["r8"] }
    ],
    clinicalRules: [
      { name: "IFOMPT cervical framework", description: "Use history, then examination adapted to any vascular hypothesis, to reason about vascular pathology before any neck intervention. It is consensus guidance, not a validated rule [r9]." },
      { name: "BE-FAST", description: "Adding balance and eye symptoms to FAST reduced missed ischaemic strokes in a retrospective series [r7]. Any positive item: call emergency services." }
    ],
    outcomeMeasures: [
      { name: "NIH Stroke Scale", use: "Stroke severity, used by the stroke team." },
      { name: "Modified Rankin Scale", use: "Disability after stroke." },
      { name: "Neck Disability Index", use: "Residual neck disability once cleared." }
    ],
    imaging: [
      { modality: "CT angiography or MR imaging with MR angiography", indication: "Suspected dissection", findings: "Wall haematoma, narrowing or aneurysm; no single test is a perfect gold standard [r2]." },
      { modality: "Ultrasound", indication: "Supporting or follow-up test", findings: "Can show abnormal flow or wall haematoma; a normal result does not exclude dissection (clinical convention)." },
      { modality: "Brain MRI or CT", indication: "Neurological symptoms", findings: "Infarction or haemorrhage." }
    ]
  },

  differentials: [
    { name: "Acute wry neck", id: "acute-wry-neck", distinguishing: "Position-related mechanical pain with no neurological features; only after vascular causes are considered." },
    { name: "Migraine", id: "migraine", distinguishing: "Familiar recurring pattern; a new or different headache needs review." },
    { name: "Cervicogenic headache", id: "cervicogenic-headache", distinguishing: "Reproduced by neck movement with a longstanding pattern." },
    { name: "BPPV", id: "bppv", distinguishing: "Brief positional vertigo with characteristic nystagmus and no other deficits." },
    { name: "Subarachnoid haemorrhage", id: "subarachnoid-haemorrhage", distinguishing: "Sudden severe thunderclap headache: emergency." },
    { name: "Ischaemic stroke from other causes", id: "ischaemic-stroke", distinguishing: "Needs imaging to separate." }
  ],
  redFlags: [
    "Any BE-FAST sign [r7], even if it has resolved: call an ambulance now (clinical convention).",
    "Sudden severe or unfamiliar headache or neck pain: emergency assessment.",
    "Horner's syndrome, double vision, swallowing or speech change with neck or head pain: call an ambulance.",
    "New symptoms during or after neck treatment or positioning: stop, do not move the neck further, call an ambulance.",
    "Do not let the person drive themselves or wait to see if it settles (convention, follow local policy)."
  ],

  management: {
    principles: "Suspicion is an emergency. Stop treatment, keep the person still and comfortable, call emergency services and state that a stroke or artery dissection is suspected. Note the time symptoms started or the person was last well, and give nothing to eat or drink because swallowing may be affected. Do not give aspirin yourself before haemorrhage is excluded (clinical convention).",
    medical: [
      { name: "Intravenous thrombolysis and thrombectomy for ischaemic stroke", description: "For ischaemic stroke with extracranial dissection, the European guideline recommends alteplase within 4.5 hours if standard criteria are met, and thrombectomy for anterior circulation large vessel occlusion [r3].", evidence: "limited", recommendation: "recommended", refs: ["r3"] },
      { name: "Antiplatelet or anticoagulant drugs", description: "Either may be used for extracranial dissection [r3]; a randomised trial of 250 people found no clear difference, with 2% recurrent stroke overall [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r10"] },
      { name: "Endovascular or surgical treatment", description: "Specialist decision in selected cases; for residual stenosis or aneurysm after the acute phase the data are insufficient for a recommendation [r3].", evidence: "very-limited", recommendation: "consider", refs: ["r3"] }
    ],
    physio: [
      { name: "Screening, stopping and emergency referral", description: "Reason through history and examination before neck interventions [r9].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r9"] },
      { name: "Cervical manipulation", description: "Contraindicated with suspected or recent dissection (clinical convention). Most population studies reviewed found an association between manipulation and vertebral artery dissection stroke in young people; causation is unproven, although mechanical forces may contribute in some dissections [r2]. A large case-control study found no excess risk over primary care visits and concluded the link was likely due to people seeking care for dissection pain before the stroke [r11].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r2", "r11"] },
      { name: "Neck mobilisation, traction, stretching, massage and positional testing", description: "Do not use while suspected, and not after diagnosis without specialist clearance (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Stroke rehabilitation and graded activity after medical clearance", description: "Usual stroke rehabilitation for deficits; gradual fitness otherwise (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Informed consent before any cervical manipulation", description: "Inform people of the statistical association with dissection before manipulation [r2]. Consent does not replace screening: do not manipulate if vascular features are present (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] }
    ],
    education: [
      "A new, unusual headache or neck pain with any odd neurological sign needs emergency care.",
      "Tell all clinicians you have had a dissection.",
      "Take antithrombotic medicine as prescribed and ask before stopping [r1].",
      "Repeat dissection is uncommon [r1], but act on new symptoms immediately."
    ]
  },

  rehab: {
    overview: "Only for people diagnosed, stable and cleared by the stroke or neurology team. No dissection-specific exercise trials are cited here; doses are clinical conventions.",
    stages: [
      {
        name: "Early safe activity",
        timeframe: "Once medically stable",
        goals: ["Safe mobility", "Manage stroke deficits", "Know warning signs"],
        precautions: ["No neck manual therapy or forceful neck movement", "Avoid breath-holding and heavy straining", "Bleeding precautions on antithrombotics"],
        exercises: [
          { name: "Short walks", dosage: "5–10 minutes, 2–3 times daily", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2 × 8, breathing out on effort", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supported tandem stance", dosage: "3 × 20 s each side if balance is affected", figure: { pose: "ex-tandem-walk", view: "anterior" } }
        ],
        progressionCriteria: ["No new symptoms", "Blood pressure within team's limits", "Team approval"]
      },
      {
        name: "Build fitness",
        timeframe: "Weeks 2–12, as cleared",
        goals: ["Aerobic fitness", "Light strength", "Confidence"],
        precautions: ["Light to moderate effort only", "No contact, heavy lifting or sudden head movements"],
        exercises: [
          { name: "Static cycling", dosage: "10–30 minutes, 3–5 times weekly at talk-test effort", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Band rows", dosage: "2 × 12 light", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Step-ups", dosage: "2 × 10 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } }
        ],
        progressionCriteria: ["Stable symptoms", "Follow-up review satisfactory"]
      },
      {
        name: "Return to roles",
        timeframe: "From about 3–6 months",
        goals: ["Work, driving (follow local licensing rules) and recreation per medical advice"],
        precautions: ["Specialist clearance for contact sport or heavy strength work"],
        exercises: [
          { name: "Brisk walking or cycling", dosage: "Build to 150 minutes weekly", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Moderate strength circuit", dosage: "2 sessions weekly, 2 × 10", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Balance and dual-task practice", dosage: "10 minutes, 3 times weekly", figure: { pose: "ex-reach-forward", view: "lateral" } }
        ],
        progressionCriteria: ["Team clearance", "Task demands met without symptoms"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Clearance by treating team", "Follow-up imaging reviewed", "No new symptoms", "Antithrombotic bleeding risk considered"],
    tests: ["Graded aerobic tolerance", "Balance and coordination screen"]
  },
  prognosis: "Functional outcome is good in most, though work and social effects can be important [r4]. In one vertebral series 82% of ischaemic stroke patients followed up had a favourable outcome and 2% died [r6]. Recurrent dissection is uncommon [r1].",
  prevention: ["Screen before neck interventions [r9]", "Avoid thrust techniques where vascular features or risk factors raise concern (clinical convention)", "Manage blood pressure and vascular risk with a doctor"],
  clinicalPearls: [
    "Neck pain plus a drooping eyelid is carotid dissection until proven otherwise.",
    "Pain can be the only feature: isolated head or neck pain occurred in 12% of one vertebral series [r6].",
    "A negative positional test is not reassurance [r8].",
    "A first 'stiff neck' unlike any before deserves a second question about vision, speech and balance."
  ],
  related: ["ischaemic-stroke", "transient-ischaemic-attack", "subarachnoid-haemorrhage", "cervicogenic-dizziness", "cervicogenic-headache"],

  safety: {
    beforeTreatment: [
      "Screen for new or unusual head or neck pain, recent trauma and infection [r5].",
      "Ask about dizziness, vision, speech, swallowing, balance and limb symptoms; run BE-FAST if any [r7].",
      "Ask about previous dissection, connective tissue disorder, vascular risks and antithrombotics.",
      "Where neck treatment is planned, record blood pressure and consent (convention, follow local policy)."
    ],
    stopCriteria: [
      "Any neurological, visual, speech or swallowing symptom: stop and call an ambulance (convention, follow local policy).",
      "Sudden severe or different head or neck pain: stop and call an ambulance (convention, follow local policy).",
      "During rehabilitation after dissection, new pain, dizziness, faintness or head injury or bleeding on antithrombotics: stop and seek urgent care (convention, follow local policy)."
    ],
    precautions: [
      "No manipulation, mobilisation, traction, massage, stretching or positional tests of the neck if dissection is suspected (clinical convention).",
      "A normal positional test never clears the arteries [r8].",
      "Antithrombotics increase bleeding and bruising risk; avoid fall and collision hazards."
    ]
  },

  references: [
    { id: "r1", citation: "Yaghi S, Engelter S, Del Brutto VJ, et al. Treatment and Outcomes of Cervical Artery Dissection in Adults: A Scientific Statement From the American Heart Association. Stroke. 2024;55(3):e91-e106.", pmid: "38299330", doi: "10.1161/STR.0000000000000457", type: "consensus-statement", year: 2024 },
    { id: "r2", citation: "Biller J, Sacco RL, Albuquerque FC, et al. Cervical arterial dissections and association with cervical manipulative therapy: a statement for healthcare professionals from the American Heart Association/American Stroke Association. Stroke. 2014;45(10):3155-74.", pmid: "25104849", doi: "10.1161/STR.0000000000000016", type: "consensus-statement", year: 2014 },
    { id: "r3", citation: "Debette S, Mazighi M, Bijlenga P, et al. ESO guideline for the management of extracranial and intracranial artery dissection. Eur Stroke J. 2021;6(3):XXXIX-LXXXVIII.", pmid: "34746432", doi: "10.1177/23969873211046475", type: "clinical-practice-guideline", year: 2021 },
    { id: "r4", citation: "Debette S, Leys D. Cervical-artery dissections: predisposing factors, diagnosis, and outcome. Lancet Neurol. 2009;8(7):668-78.", pmid: "19539238", doi: "10.1016/S1474-4422(09)70084-5", type: "narrative-review", year: 2009 },
    { id: "r5", citation: "Thomas LC, Rivett DA, Attia JR, et al. Risk factors and clinical features of craniocervical arterial dissection. Man Ther. 2011;16(4):351-6.", pmid: "21256072", doi: "10.1016/j.math.2010.12.008", type: "case-control", year: 2011 },
    { id: "r6", citation: "Arnold M, Bousser MG, Fahrni G, et al. Vertebral artery dissection: presenting findings and predictors of outcome. Stroke. 2006;37(10):2499-503.", pmid: "16960096", doi: "10.1161/01.STR.0000240493.88473.39", type: "cohort", year: 2006 },
    { id: "r7", citation: "Aroor S, Singh R, Goldstein LB. BE-FAST (Balance, Eyes, Face, Arm, Speech, Time): Reducing the Proportion of Strokes Missed Using the FAST Mnemonic. Stroke. 2017;48(2):479-481.", pmid: "28082668", doi: "10.1161/STROKEAHA.116.015169", type: "cohort", year: 2017 },
    { id: "r8", citation: "Hutting N, Verhagen AP, Vijverman V, et al. Diagnostic accuracy of premanipulative vertebrobasilar insufficiency tests: a systematic review. Man Ther. 2013;18(3):177-82.", pmid: "23127991", doi: "10.1016/j.math.2012.09.009", type: "systematic-review", year: 2013 },
    { id: "r9", citation: "Rushton A, Carlesso LC, Flynn T, et al. International Framework for Examination of the Cervical Region for Potential of Vascular Pathologies of the Neck Prior to Musculoskeletal Intervention: International IFOMPT Cervical Framework. J Orthop Sports Phys Ther. 2023;53(1):7-22.", pmid: "36099171", doi: "10.2519/jospt.2022.11147", type: "consensus-statement", year: 2023 },
    { id: "r10", citation: "CADISS trial investigators, Markus HS, Hayter E, et al. Antiplatelet treatment compared with anticoagulation treatment for cervical artery dissection (CADISS): a randomised trial. Lancet Neurol. 2015;14(4):361-7.", pmid: "25684164", doi: "10.1016/S1474-4422(15)70018-9", type: "rct", year: 2015 },
    { id: "r11", citation: "Cassidy JD, Boyle E, Côté P, et al. Risk of vertebrobasilar stroke and chiropractic care: results of a population-based case-control and case-crossover study. Spine (Phila Pa 1976). 2008;33(4 Suppl):S176-83.", pmid: "18204390", doi: "10.1097/BRS.0b013e3181644600", type: "case-control", year: 2008 }
  ],

  animation: {
    title: "How a neck artery dissection leads to stroke",
    phases: [
      {
        type: "moi", label: "Warning", duration: 7, view: "anterior", environment: "office",
        actors: [{ id: "person", kit: "worker" }],
        keyframes: [
          { t: 0, actor: "person", pose: "stand", root: { x: -30 } },
          { t: 2, actor: "person", pose: "head-hold" },
          { t: 4.2, actor: "person", pose: "dizzy-sway", root: { x: -10 } },
          { t: 7, actor: "person", pose: "dizzy-sway", root: { x: 10 } }
        ],
        highlights: [{ t: [2, 7], at: "neck" }],
        captions: [
          { t: 0, text: "A sudden, unfamiliar pain in the neck or head can be the first sign." },
          { t: 4.2, text: "Dizziness or vision changes mean an emergency: call an ambulance." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "neck", captions: [{ t: 0, text: "Zooming in to the arteries of the neck." }] },
      {
        type: "closeup", label: "Artery tear", duration: 9, scene: "cervical-sagittal",
        actions: [
          { t: 0, do: "fade", target: "atlas", to: 0.25 },
          { t: 0, do: "fade", target: "axis", to: 0.25 },
          { t: 0, do: "fade", target: "vertebraC3", to: 0.25 },
          { t: 0, do: "fade", target: "vertebraC4", to: 0.25 },
          { t: 0, do: "fade", target: "vertebraC5", to: 0.25 },
          { t: 0, do: "fade", target: "vertebraC6", to: 0.25 },
          { t: 0, do: "fade", target: "vertebraC7", to: 0.25 },
          { t: 0, do: "fade", target: "spinalCord", to: 0.3 },
          { t: 0, do: "label", target: "vertebralArtery", text: "Vertebral artery" },
          { t: 0.2, do: "flow", target: "vertebralArtery" },
          { t: 1, do: "camera", target: "vertebralArtery", zoom: 4, dur: 1.2 },
          { t: 2, do: "dissect", target: "vertebralArtery" },
          { t: 3.5, do: "label", target: "vertebralArtery", text: "Tear in the wall" },
          { t: 5, do: "narrow", target: "vertebralArtery" },
          { t: 6.5, do: "clot", target: "vertebralArtery" },
          { t: 6.7, do: "label", target: "vertebralArtery", text: "Clot at the tear" }
        ],
        captions: [
          { t: 0, text: "This artery carries blood to the back of the brain." },
          { t: 2, text: "A tear lets blood into the vessel wall." },
          { t: 5, text: "The channel narrows and clot can form." },
          { t: 6.5, text: "Clot may travel to the brain and cause a stroke." }
        ]
      },
      {
        type: "micro", label: "Artery wall", duration: 11, tissue: "artery", variant: "dissection",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "wall-tear" }, { t: 4.4, stage: "wall-haematoma" }, { t: 6.8, stage: "thrombosis" }, { t: 9, stage: "embolism" }],
        captions: [
          { t: 0, text: "A smooth inner lining keeps blood flowing." },
          { t: 2, text: "The wall tears and blood tracks into it." },
          { t: 4.4, text: "Blood collecting in the wall narrows the channel." },
          { t: 6.8, text: "Clot forms on the damaged lining." },
          { t: 9, text: "Clot may travel to the brain and cause a stroke. Time matters." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N12" }
};
