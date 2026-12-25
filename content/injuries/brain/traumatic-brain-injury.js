export default {
  id: "traumatic-brain-injury",
  name: "Moderate to severe traumatic brain injury",
  shortName: "Traumatic brain injury",
  aka: ["TBI", "traumatic brain injury", "severe head injury", "moderate head injury", "acquired brain injury", "diffuse axonal injury", "brain contusion"],
  region: "brain",
  tissues: ["brain"],
  onset: "acute",
  mechanismType: ["contact", "collision", "fall"],
  populations: ["older adults who fall", "young adults in road crashes", "motorcyclists, cyclists and pedestrians", "people assaulted", "children and adolescents"],
  sports: ["cycling", "horse riding", "skiing", "motor sport"],
  urgency: "emergency",
  summary: "Brain damage from an external force, causing coma or a period of confusion. Physiotherapists work from ICU positioning and early mobility to community fitness, balance and participation.",
  keyFacts: [
    { label: "Severity", value: "Graded by Glasgow Coma Scale and length of post-traumatic amnesia (PTA)" },
    { label: "Common causes", value: "Falls, especially in older people, in high-income countries; road traffic incidents elsewhere [r1]" },
    { label: "Key test", value: "Serial Glasgow Coma Scale, then daily Westmead PTA Scale until amnesia resolves [r2,r3]" },
    { label: "Imaging", value: "Urgent non-contrast CT; MRI can show injury that CT misses" },
    { label: "Typical recovery", value: "Highly variable over months to years; often a long-term condition [r1]" }
  ],
  overview: "Moderate to severe traumatic brain injury (TBI) is brain damage caused by an external force. It ranges from focal contusions and bleeding to widespread axonal injury, and most people have both motor and non-motor consequences. TBI is increasingly understood as a chronic disease with long-term effects, including a higher risk of late neurodegeneration [r1].\n\nFor physiotherapists the problem changes by setting. In intensive care it is protecting the brain while preventing complications. On the ward it is mobility during confusion, agitation and fatigue. In rehabilitation and at home it is high-repetition practice, fitness, balance and return to life roles.",

  epidemiology: {
    text: "TBI has the highest incidence of all common neurological disorders. In high-income countries most TBI is caused by falls, particularly in people aged 65 and over, while road traffic incidents dominate in low- and middle-income countries [r1]. Older people injured by low-energy falls are about 50% less likely to receive critical care or emergency interventions than people injured by high-energy mechanisms, yet age alone should not limit treatment [r1].",
    riskFactors: {
      intrinsic: ["Older age and frailty (frailty is a target for prevention) [r1]", "Previous brain injury (clinical observation)", "Balance, vision or cognitive impairment that raises falls risk (clinical convention)"],
      extrinsic: ["Alcohol misuse, a modifiable prevention target [r1]", "Road traffic exposure, especially motorcycling and walking near traffic [r1]", "Anticoagulant medicines increase the concern for bleeding after a head strike (clinical convention)"]
    }
  },

  mechanism: {
    summary: "A blow, fall, crash or assault accelerates or decelerates the head. Linear forces bruise the brain where it strikes the skull, especially the frontal and temporal poles, and rotation stretches long axons across the white matter. Secondary injury from low oxygen, low blood pressure, swelling and raised pressure then follows.",
    sequence: [
      "The head strikes an object or is suddenly decelerated in a fall, crash or assault.",
      "The brain keeps moving inside the skull and strikes the inner surface under, and opposite, the impact.",
      "Rotation shears axons in the white matter, corpus callosum and brainstem.",
      "Blood vessels may tear, causing extradural, subdural or intracerebral bleeding.",
      "Over hours to days, swelling and bleeding can raise intracranial pressure and reduce blood flow.",
      "The person may be in coma, then pass through a period of confusion and amnesia as they wake."
    ],
    variants: [
      { name: "Focal injury", description: "Contusion or haematoma (extradural, subdural, intracerebral). Signs relate to the area damaged and may need surgery." },
      { name: "Diffuse axonal injury", description: "Widespread axonal stretch from rotational forces. Coma can be deep while CT looks relatively normal." },
      { name: "Penetrating injury", description: "An object or bone fragment breaches the dura, with infection and seizure risk (clinical convention)." },
      { name: "Blast and combined trauma", description: "Brain injury with fractures, chest, abdominal or spinal injury. Always assume a neck injury until cleared (clinical convention)." }
    ]
  },

  anatomy: {
    text: "The frontal and temporal lobes rest on rough bony floors of the skull, so they are commonly bruised. White matter tracts, including the corpus callosum and corticospinal tract, connect areas and are vulnerable to stretch. The brainstem holds arousal and vital control. The brain floats in cerebrospinal fluid inside a rigid skull, so extra volume from blood or oedema raises pressure.",
    structures: [
      { name: "Frontal lobes", role: "Planning, attention, behaviour, insight and movement" },
      { name: "Temporal lobes", role: "Memory, language comprehension and emotion" },
      { name: "White matter and corpus callosum", role: "Fast connections between brain areas and between hemispheres" },
      { name: "Brainstem", role: "Arousal, breathing, eye movement and swallow" },
      { name: "Cerebellum and vestibular pathways", role: "Balance and coordination" },
      { name: "Meninges and bridging veins", role: "Cover the brain; tears cause extradural or subdural bleeding" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Primary injury happens at the moment of impact: contusion, laceration, haemorrhage and axonal stretch. It cannot be reversed. Secondary injury develops over hours to days from hypotension, hypoxia, fever, seizures, swelling and raised intracranial pressure, and much of neurocritical care aims to limit it. The Brain Trauma Foundation guideline sets out which severe TBI treatments are supported by evidence and recommends only where evidence exists [r4].\n\nAfter coma many people pass through post-traumatic amnesia: confusion, disorientation, memory loss, poor attention and often agitation [r3].",
    structures: [
      { name: "Axons", effect: "Stretched and disconnected, slowing processing and disrupting networks" },
      { name: "Frontal and temporal cortex", effect: "Contusions affect behaviour, memory, initiation and judgement" },
      { name: "Motor cortex and corticospinal tract", effect: "Weakness, spasticity and reduced dexterity, sometimes on both sides" },
      { name: "Cerebellum and brainstem", effect: "Ataxia, dizziness and poor postural control" },
      { name: "Skull, spine and limbs", effect: "Associated fractures and spinal injury may limit weight-bearing and positions" }
    ],
    muscles: [
      { name: "Limb and trunk muscles", effect: "Weakness from disrupted motor pathways, plus disuse wasting during sedation and bed rest" },
      { name: "Calf, elbow flexors and wrist flexors", effect: "Spasticity and posturing shorten muscle and soft tissue, with contracture risk" },
      { name: "Respiratory and bulbar muscles", effect: "Weak cough and dysphagia raise aspiration and pneumonia risk" },
      { name: "Heart and working muscles", effect: "Deconditioning with low cardiorespiratory fitness is common after TBI [r5]" }
    ],
    cellular: [
      { phase: "Mechanical disruption", timing: "Instant", description: "Membranes and axons are stretched or torn." },
      { phase: "Excitotoxic and metabolic crisis", timing: "Hours to days (approximate)", description: "Glutamate release and ion shifts raise energy demand while blood flow may be impaired." },
      { phase: "Oedema and inflammation", timing: "Days (approximate)", description: "Glial activation and fluid shifts add to swelling and pressure." },
      { phase: "Repair and reorganisation", timing: "Weeks to years", description: "Surviving networks adapt with practice; some degeneration can continue [r1]." }
    ],
    systems: [
      { system: "Autonomic nervous system", effect: "Some people with severe injury have paroxysmal sympathetic hyperactivity: episodes of raised heart rate, blood pressure, breathing rate, temperature and sweating with posturing [r6]." },
      { system: "Musculoskeletal", effect: "Contracture, heterotopic bone around large joints and disuse weakness can limit function." },
      { system: "Cognition and behaviour", effect: "Attention, memory, executive function and behaviour are commonly affected and shape every session [r3,r7]." },
      { system: "Vestibular and visual", effect: "Dizziness, double vision and balance loss can follow injury to the inner ear, brainstem or visual pathways." },
      { system: "Psychological and social", effect: "Fatigue, mood change, loss of roles and family stress are common." }
    ]
  },

  grading: {
    system: "Glasgow Coma Scale (GCS), with post-traumatic amnesia duration",
    grades: [
      { grade: "Mild (GCS 13–15)", description: "Most hospital presentations are mild [r1]. See the concussion page.", prognosis: "Many recover, but not all" },
      { grade: "Moderate (GCS 9–12, clinical convention)", description: "Drowsy or confused; may have focal signs or contusion.", prognosis: "Often needs inpatient rehabilitation" },
      { grade: "Severe (GCS 3–8, clinical convention)", description: "Coma; usually intubated and in intensive care.", prognosis: "Wide range, from disorder of consciousness to independent living" },
      { grade: "PTA duration", description: "Longer PTA generally means a more severe injury and a harder recovery (clinical convention for cut-offs)." }
    ]
  },

  timeframes: {
    summary: "Recovery is usually fastest in the first months but can continue for years. Phases overlap and depend on severity; the day ranges are illustrative, not predictive.",
    healing: [
      { phase: "Acute neurocritical care", startDay: 0, endDay: 14, description: "Stabilise, limit secondary injury, prevent complications (typical range)" },
      { phase: "Emergence and post-traumatic amnesia", startDay: 3, endDay: 90, description: "Confusion and agitation; duration varies widely" },
      { phase: "Inpatient rehabilitation", startDay: 14, endDay: 180, description: "Intensive task practice with cognitive and behavioural support" },
      { phase: "Community and long-term", startDay: 90, endDay: 1095, description: "Fitness, participation, work, fatigue and falls" }
    ],
    milestones: [
      { label: "Out-of-bed mobilisation when stable", day: 7, note: "A single-centre trial started within 7 days in stable ICU patients [r8]" },
      { label: "Daily PTA testing until resolved", day: 30, note: "Illustrative day; PTA is tested every day until it ends [r3]" },
      { label: "Community rehabilitation", day: 120, note: "Illustrative only" },
      { label: "Review of work, study and driving", day: 365, note: "Depends on recovery and local licensing rules" }
    ],
    returnToSport: "Return to activity is staged and medically cleared. Avoid activities with risk of another head strike until a doctor agrees; follow local driving licensing rules before driving."
  },

  clinicalPresentation: {
    symptoms: ["Headache, dizziness and nausea once awake", "Fatigue that limits sessions", "Memory, attention and word-finding problems reported by the person or family", "Sensitivity to noise and light, poor sleep"],
    signs: ["Reduced or fluctuating consciousness", "Disorientation and agitation in PTA", "Weakness, spasticity or posturing, often asymmetrical", "Ataxia and impaired balance", "Impulsivity and limited insight into deficits"]
  },

  assessment: {
    subjective: [
      "Mechanism, loss of consciousness, GCS trend, neurosurgery and current precautions",
      "Associated injuries, weight-bearing status, spinal clearance and lines",
      "Premorbid function, home set-up, work, sport and supports (often from family)",
      "Seizures, anticoagulation, sleep, pain, mood and behaviour triggers",
      "The person's and family's goals"
    ],
    observation: ["Arousal, attention and behaviour, including fatigue onset", "Posturing, resting limb positions, skin and pressure areas", "Sweating, fast breathing or posturing in bouts that suggest autonomic storming [r6]"],
    palpation: ["Warm, swollen, painful hip, knee or elbow with loss of range (consider DVT, fracture or heterotopic bone)", "Calf swelling and tenderness", "Chest expansion and secretions in ventilated or immobile patients"],
    rangeOfMotion: ["Ankle dorsiflexion with knee extended and flexed, hip, elbow, wrist and finger extension, measured repeatedly", "Distinguish spasticity from fixed contracture (speed-dependent resistance versus end-range block)"],
    strength: ["Manual muscle testing when the person can follow commands; hand-held dynamometry later", "Functional strength: sit-to-stand repetitions, step-up, bridging"],
    neuro: ["GCS and pupils as recorded by the medical team", "Tone (Modified Ashworth or Tardieu), selective control, reflexes and clonus", "Sensation, coordination, visual fields, eye movements and vestibular screen"],
    functional: ["Bed mobility, sitting balance, transfers and gait with assistance level", "10 metre walk and 6 minute walk once ambulant", "Dual-task walking and High-Level Mobility Assessment Tool (HiMAT) for higher-level goals [r9]"],
    specialTests: [
      { name: "Westmead PTA Scale", purpose: "Tracks whether new memories are being laid down", procedure: "Daily orientation and picture-recall questions given by trained staff until PTA resolves.", positive: "PTA continues until the scale's resolution criteria are met.", refs: ["r3"] },
      { name: "Coma Recovery Scale-Revised", purpose: "Separates vegetative and minimally conscious states", procedure: "Serial structured tests of hearing, vision, movement, speech and arousal, after arousal is optimised.", positive: "Reproducible purposeful responses suggest minimal consciousness.", refs: ["r10"] },
      { name: "PSH Assessment Measure", purpose: "Identifies paroxysmal sympathetic hyperactivity", procedure: "Score the severity of episodes and the features supporting the diagnosis using the published tool.", positive: "Scores that make paroxysmal sympathetic hyperactivity likely.", refs: ["r6"] },
      { name: "HiMAT", purpose: "Measures higher-level mobility such as running, hopping and stairs", procedure: "Timed and measured walking, running, skipping, hopping and stair items.", positive: "Lower scores indicate greater limitation. Interrater and retest reliability were very high in people with TBI [r9].", refs: ["r9"] }
    ],
    clinicalRules: [{ name: "Spinal clearance before mobilising", description: "Do not move beyond the ordered limits until the neck and spine are cleared (clinical convention)." }],
    outcomeMeasures: [
      { name: "HiMAT", use: "High-level mobility after TBI [r9]" },
      { name: "10 metre walk and 6 minute walk", use: "Gait speed and endurance" },
      { name: "Functional Independence Measure", use: "Burden of care and progress in inpatient rehabilitation" },
      { name: "Berg Balance Scale", use: "Balance in people with limited mobility" }
    ],
    imaging: [
      { modality: "CT head", indication: "Urgent at presentation and if neurology worsens", findings: "Fracture, haematoma, contusion, swelling, midline shift" },
      { modality: "MRI brain", indication: "When CT does not explain the severity, or for prognosis", findings: "Diffuse axonal injury and small lesions; structural MRI can assist prognosis in prolonged disorders of consciousness [r10]" },
      { modality: "X-ray or CT of joints", indication: "New loss of range, warmth or pain", findings: "Fracture or heterotopic ossification" }
    ]
  },

  differentials: [
    { name: "Sport-related concussion", id: "concussion", distinguishing: "Mild injury, GCS 13–15, normal standard imaging" },
    { name: "Haemorrhagic stroke", id: "haemorrhagic-stroke", distinguishing: "Spontaneous bleed that may cause a fall; history and bleed pattern differ" },
    { name: "Subarachnoid haemorrhage", id: "subarachnoid-haemorrhage", distinguishing: "Sudden severe headache before collapse suggests aneurysm" },
    { name: "Hypoxic–ischaemic brain injury", id: "hypoxic-brain-injury", distinguishing: "Cardiac arrest, drowning or prolonged low oxygen; can coexist with trauma" },
    { name: "Delirium", id: "delirium", distinguishing: "Fluctuating attention from infection, drugs or metabolic causes; can overlap with PTA" },
    { name: "Seizure or post-ictal state", id: "epilepsy", distinguishing: "Abrupt change with recovery; ask about witnessed jerking" }
  ],
  redFlags: [
    "Falling GCS, new pupil change, new weakness, worsening headache or repeated vomiting: call the rapid response team (or an ambulance in the community)",
    "Seizure: protect from harm, time it and follow local emergency protocol",
    "Painful, swollen calf, sudden breathlessness or chest pain: urgent medical review for venous thromboembolism",
    "Clear fluid from nose or ear, fever with neck stiffness, or a leaking wound: urgent review for CSF leak or infection",
    "Weeks to months later: new drowsiness, headache or decline may be a chronic subdural haematoma or hydrocephalus",
    "Suicidal thoughts or severe mood change: escalate immediately"
  ],

  management: {
    principles: "Coordinated, goal-directed, interdisciplinary care that starts in intensive care and continues for as long as goals are active. Protect the brain first, then give as much meaningful, task-specific practice as arousal, cognition, fatigue and injuries allow. Use a consistent, calm environment, short instructions and errorless or procedural learning during amnesia [r3].",
    medical: [
      { name: "Neurocritical care and neurosurgery", description: "Airway, oxygenation, blood pressure and intracranial pressure management, haematoma evacuation or decompression where indicated. Physios follow ordered limits.", evidence: "moderate", recommendation: "recommended", refs: ["r4"] },
      { name: "Amantadine for prolonged disorders of consciousness", description: "For adults with traumatic unresponsive wakefulness or minimally conscious state 4–16 weeks after injury. It sped recovery during a 4-week trial, though overall gain at week 6 was similar to placebo [r11]. Physios should note changes in arousal.", evidence: "moderate", recommendation: "consider", refs: ["r10", "r11"] },
      { name: "Minimise sedating medicines for agitation", description: "Limit neuroleptics and benzodiazepines and monitor their effects; no cognitive or drug treatment is known to shorten PTA.", evidence: "limited", recommendation: "recommended", refs: ["r3"] },
      { name: "Spasticity and heterotopic bone care", description: "Botulinum toxin, antispasticity medicines, and specialist management of heterotopic ossification when it limits care or function.", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    physio: [
      { name: "Early progressive out-of-bed mobilisation", description: "Staged sitting, standing and walking when medically stable. A trial of 65 ICU patients with moderate to severe TBI reported better ICU mobility and motor function and a shorter ICU stay than early upright positioning in bed; single centre, so confirmation is needed.", evidence: "limited", recommendation: "consider", refs: ["r8"] },
      { name: "Moderate-to-high-intensity walking training", description: "For ambulant people more than 6 months after acquired central nervous system injury, including TBI; also virtual reality walking. Evidence pools stroke, spinal cord and brain injury.", evidence: "moderate", recommendation: "recommended", refs: ["r12"] },
      { name: "Aerobic fitness training", description: "Cycling, treadmill or circuits after screening. Improves peak power output in TBI (low-quality evidence); effects on fatigue, mood and function are uncertain.", evidence: "limited", recommendation: "recommended", refs: ["r5"] },
      { name: "Task-specific balance and gait practice", description: "Progressive practice of real tasks, with virtual reality as an adjunct. TBI-specific evidence is weak and varied.", evidence: "limited", recommendation: "recommended", refs: ["r13", "r14"] },
      { name: "Practice during post-traumatic amnesia", description: "Physical therapy and daily-activity training using procedural and errorless learning can be effective, tailored to cognition, agitation and fatigue.", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Routine passive stretching to prevent or treat contracture", description: "Across neurological conditions, stretch changed joint range by only about 2 degrees. Positioning for comfort and care, and active use, still matter.", evidence: "strong", recommendation: "not-recommended", refs: ["r15"] },
      { name: "Body-weight-supported or robotic gait training solely to improve walking speed (chronic, ambulant)", description: "The locomotor guideline advises against these for speed or distance more than 6 months after injury. They may still help people who cannot yet walk; that question was not addressed.", evidence: "strong", recommendation: "not-recommended", refs: ["r12"] }
    ],
    education: [
      "Recovery takes time and is uneven; fatigue is part of the injury, not laziness",
      "A quiet, predictable routine helps during confusion",
      "Practise real activities often, in short blocks with rests",
      "Protect against another head injury while recovering"
    ]
  },

  rehab: {
    overview: "Progress by consciousness, medical stability, cognition and function, not by date. Intensity uses RPE and symptom response; heart-rate targets need medical clearance. Frailer people need more assistance, equipment and longer rests.",
    stages: [
      {
        name: "ICU and acute ward",
        timeframe: "From medical stability",
        goals: ["Keep chest clear and skin intact", "Maintain range and begin upright tolerance", "Support arousal without raising intracranial pressure"],
        precautions: ["Intracranial pressure (ICP), cerebral perfusion pressure (CPP), blood pressure and positioning limits set by the team [r16]", "No out-of-bed activity while ICP is persistently raised or seizures are uncontrolled; a mobilisation trial excluded such patients [r8]", "External ventricular or lumbar drain: trained nurse clamps and re-levels it as ordered before and after any change of position", "Spinal and fracture precautions; bone flap missing after craniectomy (helmet per protocol)"],
        exercises: [
          { name: "Head-up positioning and regular turns", dosage: "Per unit protocol, usually 2–3 hourly, head in midline and raised as ordered, often about 30° (clinical convention)", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Functional range and limb positioning", dosage: "Daily, gentle, paired with care tasks (clinical convention)", cues: "Watch ICP and pain signs" },
          { name: "Sitting on the edge of the bed", dosage: "Start 2–10 minutes, daily, with assistance as needed (clinical convention)", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Supported standing or tilt table", dosage: "10–20 minutes, watching blood pressure (clinical convention)", figure: { pose: "tilt-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Haemodynamically and neurologically stable during and after sessions", "Tolerates sitting with stable observations"]
      },
      {
        name: "Inpatient rehabilitation",
        timeframe: "Weeks to months",
        goals: ["Regain transfers, standing and walking", "High-repetition task practice", "Manage behaviour and fatigue"],
        precautions: ["Supervision for impulsivity and falls", "Seizure precautions and helmet if ordered"],
        exercises: [
          { name: "Sit-to-stand", dosage: "3 × 10, daily, lower the seat as able (clinical convention)", cues: "One short instruction at a time", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Overground or treadmill walking", dosage: "Accumulate 20–30 minutes, RPE moderate, with rests (clinical convention)", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Standing reach and weight shift", dosage: "3 × 10 each direction", figure: { pose: "ex-reach-forward", view: "lateral" } },
          { name: "Task practice for the arm", dosage: "Many repetitions in meaningful tasks, daily", figure: { pose: "ex-task-reach", view: "lateral", props: ["chair", "table", "cup"] } }
        ],
        progressionCriteria: ["Safe transfers with stable assistance level", "Follows a home program with support", "Walking distance and speed improving on retest"]
      },
      {
        name: "Higher-level mobility and fitness",
        timeframe: "Months",
        goals: ["Build aerobic capacity and strength", "Dual-task and community walking", "Return to running or recreation where safe"],
        precautions: ["Medical exercise clearance; avoid head-strike activities"],
        exercises: [
          { name: "Aerobic training", dosage: "20–40 minutes, 3–5 days a week, moderate to vigorous RPE (clinical convention)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Progressive strength", dosage: "2–3 sets of 8–12, 2 days a week (clinical convention)", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Stepping over obstacles with a second task", dosage: "10–15 minutes, 3 days a week (clinical convention)", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Hopping and running drills (if safe)", dosage: "3 × 10 hops or short intervals (clinical convention)", figure: { pose: "ex-hop", view: "lateral" } }
        ],
        progressionCriteria: ["HiMAT or walking measures meet goal", "No symptom flare beyond the next day"]
      },
      {
        name: "Community and self-management",
        timeframe: "Ongoing",
        goals: ["Return to roles, work or study", "Lifelong physical activity", "Manage fatigue, mood and falls"],
        precautions: ["Review driving under local licensing rules"],
        exercises: [
          { name: "Brisk walking or cycling", dosage: "Most days, build to 150 minutes a week (public health convention)", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Home balance routine", dosage: "3 days a week, near a support (clinical convention)", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Community or gym strength session", dosage: "2 days a week (clinical convention)", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Self-manages activity and fatigue", "Goals reviewed every few months and after any decline"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Medical clearance, including seizure and bone or skull status", "Symptoms stable with exercise", "Balance, reaction and judgement adequate for the activity", "Low risk of repeat head impact, or an informed medical decision"],
    tests: ["HiMAT", "Graded exertion test", "Dual-task gait"]
  },
  prognosis: "Outcome varies widely and depends on age, severity, other injuries and support; older age is associated with worse outcomes, but should not by itself limit therapy [r1]. In adults with prolonged disorders of consciousness, a minimally conscious state and a traumatic cause are associated with better outcomes, and prognosis is not universally poor [r10]. TBI is a long-term condition with a raised risk of late neurodegeneration [r1].",
  prevention: ["Falls prevention for older people, addressing frailty and alcohol [r1]", "Helmets, seat belts and road safety measures (public health convention)", "Early recognition of head injury in people taking anticoagulants"],
  clinicalPearls: [
    "Treat behaviour as information: pain, noise, fatigue or a full bladder can drive agitation",
    "Check for a new fracture or heterotopic bone when range drops suddenly",
    "Keep the same therapist, time and cue words during post-traumatic amnesia",
    "Re-test fitness: deconditioning is often missed once walking looks normal"
  ],
  related: ["concussion", "hypoxic-brain-injury", "delirium", "polytrauma", "post-intensive-care-syndrome", "epilepsy"],

  safety: {
    beforeTreatment: ["Check medical orders: activity, head position, blood pressure, intracranial pressure and spinal or fracture precautions", "With ICP monitoring, check current ICP and CPP. In consensus management of severe TBI, ICP above 22 mmHg is treated and CPP is kept at least 60 mmHg [r16]; agree limits with the team and delay if outside them", "External ventricular drain: confirm who clamps, opens and re-levels it. One study mobilised people with a drain who were awake, obeying commands, with ICP consistently below 20 mmHg and mean arterial pressure above 80 mmHg [r17]", "Tracheostomy: check tube size and type, cuff state, securing ties and that emergency airway equipment is at the bedside (clinical convention)", "Check GCS trend, pupils, observations, temperature and sedation level", "Check lines, drains, ventilator or tracheostomy, bone flap or helmet, DVT status, anticoagulation and seizure history", "Check swallow status before offering drinks"],
    stopCriteria: ["Fall in GCS, new pupil or neurological change, severe headache or vomiting: stop and activate the rapid response team (clinical convention)", "Intracranial pressure, cerebral perfusion pressure, blood pressure, heart rate or SpO2 outside ordered limits (without other orders, ICP above 22 mmHg or CPP below 60 mmHg [r16]): stop, return to the ordered position and tell the nurse or doctor", "Drain dislodged, disconnected or left in the wrong state: keep the person still and call the nurse at once (clinical convention)", "New headache, drowsiness or weakness when upright after craniectomy (possible syndrome of the trephined): lay the person down and tell the neurosurgical team (clinical convention)", "Seizure, or a surge of sweating, posturing, fast heart rate and breathing [r6]", "Escalating agitation that makes the session unsafe (clinical convention)"],
    precautions: ["No pressure on a craniectomy site, including when turning or lying; follow helmet orders", "Chest physiotherapy and suction only when indicated, not routinely: brief, with pre-oxygenation and adequate sedation as ordered, watching ICP. No head-down tipping when ICP is raised or at risk (clinical convention)", "Avoid sharp head rotation and prone positioning unless the team directs, as both can raise ICP [r18]; check collar and tracheostomy ties are not tight", "Suspected base of skull fracture or CSF leak: no nasal suction or nasal airway or tube insertion (clinical convention)", "Agitation: reduce noise and stimulation, keep lines safe and do not force the session or apply restraint to get it done [r3]", "Falls precautions and two-person handling while impulsive", "Manage lines and airway during mobilisation", "Aspiration precautions for people with dysphagia"]
  },

  references: [
    { id: "r1", citation: "Maas AIR, Menon DK, Manley GT, et al. Traumatic brain injury: progress and challenges in prevention, clinical care, and research. Lancet Neurol. 2022;21(11):1004-1060.", pmid: "36183712", doi: "10.1016/S1474-4422(22)00309-X", type: "narrative-review", year: 2022 },
    { id: "r2", citation: "Teasdale G, Jennett B. Assessment of coma and impaired consciousness. A practical scale. Lancet. 1974;2(7872):81-4.", pmid: "4136544", doi: "10.1016/s0140-6736(74)91639-0", type: "other", year: 1974 },
    { id: "r3", citation: "Ponsford J, Trevena-Peters J, Janzen S, et al. INCOG 2.0 Guidelines for Cognitive Rehabilitation Following Traumatic Brain Injury, Part I: Posttraumatic Amnesia. J Head Trauma Rehabil. 2023;38(1):24-37.", pmid: "36594857", doi: "10.1097/HTR.0000000000000840", type: "clinical-practice-guideline", year: 2023 },
    { id: "r4", citation: "Carney N, Totten AM, O'Reilly C, et al. Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition. Neurosurgery. 2017;80(1):6-15.", pmid: "27654000", doi: "10.1227/NEU.0000000000001432", type: "clinical-practice-guideline", year: 2017 },
    { id: "r5", citation: "Hassett L, Moseley AM, Harmer AR. Fitness training for cardiorespiratory conditioning after traumatic brain injury. Cochrane Database Syst Rev. 2017;12(12):CD006123.", pmid: "29286534", doi: "10.1002/14651858.CD006123.pub3", type: "systematic-review", year: 2017 },
    { id: "r6", citation: "Baguley IJ, Perkes IE, Fernandez-Ortega JF, et al. Paroxysmal sympathetic hyperactivity after acquired brain injury: consensus on conceptual definition, nomenclature, and diagnostic criteria. J Neurotrauma. 2014;31(17):1515-20.", pmid: "24731076", doi: "10.1089/neu.2013.3301", type: "consensus-statement", year: 2014 },
    { id: "r7", citation: "Bayley MT, Janzen S, Harnett A, et al. INCOG 2.0 Guidelines for Cognitive Rehabilitation Following Traumatic Brain Injury: Methods, Overview, and Principles. J Head Trauma Rehabil. 2023;38(1):7-23.", pmid: "36594856", doi: "10.1097/HTR.0000000000000838", type: "clinical-practice-guideline", year: 2023 },
    { id: "r8", citation: "Yen HC, Chuang HJ, Hsiao WL, et al. Assessing the impact of early progressive mobilization on moderate-to-severe traumatic brain injury: a randomized controlled trial. Crit Care. 2024;28(1):172.", pmid: "38778416", doi: "10.1186/s13054-024-04940-0", type: "rct", year: 2024 },
    { id: "r9", citation: "Williams GP, Greenwood KM, Robertson VJ, et al. High-Level Mobility Assessment Tool (HiMAT): interrater reliability, retest reliability, and internal consistency. Phys Ther. 2006;86(3):395-400.", pmid: "16506875", type: "diagnostic-accuracy", year: 2006 },
    { id: "r10", citation: "Giacino JT, Katz DI, Schiff ND, et al. Practice guideline update recommendations summary: Disorders of consciousness. Neurology. 2018;91(10):450-460.", pmid: "30089618", doi: "10.1212/WNL.0000000000005926", type: "clinical-practice-guideline", year: 2018 },
    { id: "r11", citation: "Giacino JT, Whyte J, Bagiella E, et al. Placebo-controlled trial of amantadine for severe traumatic brain injury. N Engl J Med. 2012;366(9):819-26.", pmid: "22375973", doi: "10.1056/NEJMoa1102609", type: "rct", year: 2012 },
    { id: "r12", citation: "Hornby TG, Reisman DS, Ward IG, et al. Clinical Practice Guideline to Improve Locomotor Function Following Chronic Stroke, Incomplete Spinal Cord Injury, and Brain Injury. J Neurol Phys Ther. 2020;44(1):49-100.", pmid: "31834165", doi: "10.1097/NPT.0000000000000303", type: "clinical-practice-guideline", year: 2020 },
    { id: "r13", citation: "Bland DC, Zampieri C, Damiano DL. Effectiveness of physical therapy for improving gait and balance in individuals with traumatic brain injury: a systematic review. Brain Inj. 2011;25(7-8):664-79.", pmid: "21561297", doi: "10.3109/02699052.2011.576306", type: "systematic-review", year: 2011 },
    { id: "r14", citation: "Cano Porras D, Siemonsma P, Inzelberg R, et al. Advantages of virtual reality in the rehabilitation of balance and gait: Systematic review. Neurology. 2018;90(22):1017-1025.", pmid: "29720544", doi: "10.1212/WNL.0000000000005603", type: "systematic-review", year: 2018 },
    { id: "r15", citation: "Harvey LA, Katalinic OM, Herbert RD, et al. Stretch for the treatment and prevention of contracture: an abridged republication of a Cochrane Systematic Review. J Physiother. 2017;63(2):67-75.", pmid: "28433236", doi: "10.1016/j.jphys.2017.02.014", type: "systematic-review", year: 2017 },
    { id: "r16", citation: "Hawryluk GWJ, Aguilera S, Buki A, et al. A management algorithm for patients with intracranial pressure monitoring: the Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC). Intensive Care Med. 2019;45(12):1783-1794.", pmid: "31659383", doi: "10.1007/s00134-019-05805-9", type: "consensus-statement", year: 2019 },
    { id: "r17", citation: "Shah SO, Kraft J, Ankam N, et al. Early Ambulation in Patients With External Ventricular Drains: Results of a Quality Improvement Project. J Intensive Care Med. 2018;33(6):370-374.", pmid: "29747562", doi: "10.1177/0885066616677507", type: "cohort", year: 2018 },
    { id: "r18", citation: "Mitchell PH, Kirkness C, Blissitt PA. Chapter 5 cerebral perfusion pressure and intracranial pressure in traumatic brain injury. Annu Rev Nurs Res. 2015;33:111-83.", pmid: "25946385", doi: "10.1891/0739-6686.33.111", type: "systematic-review", year: 2015 }
  ],

  animation: {
    title: "How a traumatic brain injury happens",
    phases: [
      { type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "person", pose: "walk-heel-strike", root: { x: -30 } },
          { t: 1.6, actor: "person", pose: "slip", root: { x: 0 } },
          { t: 2.8, actor: "person", pose: "fall-backward", root: { x: -10 }, ease: "in" },
          { t: 3.8, actor: "person", pose: "lie-supine", root: { x: -10 } },
          { t: 6, actor: "person", pose: "lie-supine", root: { x: -10 } }
        ],
        impacts: [{ t: 3.6, at: "head" }],
        highlights: [{ t: [3.6, 6], at: "head" }],
        slowmo: [{ t: [2.6, 3.8], rate: 0.4 }],
        captions: [
          { t: 0, text: "Falls are a leading cause of brain injury, especially in older people." },
          { t: 1.6, text: "A slip throws the body backwards and the head hits the floor." },
          { t: 3.8, text: "Reduced consciousness after a head strike is an emergency: call an ambulance." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Inside the skull, the brain is still moving." }] },
      { type: "closeup", label: "Inside the head", duration: 10, scene: "head-brain",
        actions: [
          { t: 0, do: "highlight", target: "brain" },
          { t: 1, do: "arrow", at: "occiputImpact", dir: "anterior", label: "Impact", size: "l" },
          { t: 1, do: "impact", at: "occiputImpact" },
          { t: 1.2, do: "accelerate", target: "brain", dir: "anterior" },
          { t: 2.4, do: "label", target: "csf", at: "occiputImpact", text: "Brain strikes the skull" },
          { t: 3.8, do: "bleed", target: "brain", at: "foreheadImpact", amount: 0.2, radius: 0.7 },
          { t: 3.9, do: "label", target: "brain", at: "foreheadImpact", text: "Frontal bruise" },
          { t: 5, do: "shear", target: "corpusCallosum" },
          { t: 5, do: "shear", target: "brainstem" },
          { t: 5.4, do: "label", target: "corpusCallosum", text: "Axons stretched" },
          { t: 7.2, do: "oedema", target: "brain", amount: 0.6 },
          { t: 7.5, do: "pulse", target: "brain", at: 0.15 },
          { t: 7.6, do: "label", target: "brain", text: "Swelling raises pressure" }
        ],
        captions: [
          { t: 0, text: "The brain floats in fluid inside a rigid skull." },
          { t: 1.2, text: "The head stops suddenly and the brain hits the skull, under and opposite the blow." },
          { t: 3.8, text: "The frontal and temporal poles are commonly bruised." },
          { t: 5, text: "Rotation stretches axons deep in the white matter and brainstem." },
          { t: 7.2, text: "Swelling and bleeding can cause a second wave of injury." }
        ] },
      { type: "micro", label: "Cells and recovery", duration: 10, tissue: "brain",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.4, stage: "impact" }, { t: 2.8, stage: "axonal-stretch" },
          { t: 4.4, stage: "ionic-flux" }, { t: 6, stage: "energy-crisis" }, { t: 8, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Healthy axons carry signals between brain areas." },
          { t: 1.4, text: "Force deforms the tissue in an instant." },
          { t: 2.8, text: "Stretched axons stop conducting well, and some disconnect." },
          { t: 4.4, text: "Ions and glutamate flood out of balance." },
          { t: 6, text: "Cells need more energy just when blood flow may be poor." },
          { t: 8, text: "Surviving networks adapt over months, helped by meaningful practice." }
        ] }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N2" }
};
