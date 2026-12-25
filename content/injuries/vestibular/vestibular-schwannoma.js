export default {
  id: "vestibular-schwannoma",
  name: "Vestibular schwannoma (acoustic neuroma)",
  shortName: "Vestibular schwannoma",
  aka: ["acoustic neuroma", "acoustic schwannoma", "cerebellopontine angle tumour", "VS", "eighth nerve tumour"],
  region: "vestibular",
  tissues: ["nerve", "vestibular"],
  onset: "gradual",
  mechanismType: ["neoplastic", "genetic"],
  populations: ["adults, with the highest incidence aged 70 years and over", "people with NF2-related schwannomatosis (usually both sides)"],
  sports: [],
  urgency: "urgent",
  summary: "A benign, usually slow-growing tumour of the balance and hearing nerve. One-sided hearing loss and tinnitus are typical. Care ranges from monitoring to radiosurgery or surgery, then vestibular rehab.",
  keyFacts: [
    { label: "Incidence", value: "3.0 to 5.2 per 100,000 person-years in recent population studies [r1]" },
    { label: "Peak age", value: "Highest incidence at 70 years and over [r1]" },
    { label: "Key test", value: "MRI; audiometry shows asymmetrical sensorineural hearing loss but cannot rule the tumour in or out [r2,r3]" },
    { label: "Management", value: "Observation, radiosurgery or fractionated radiotherapy, or surgery, chosen by symptoms, size and centre expertise [r4]" },
    { label: "Typical recovery", value: "After surgery, walking usually starts within days: median 2 days to walking in the hallway in one series [r5]" }
  ],
  overview: "Vestibular schwannoma is a benign tumour of the Schwann cells around the vestibular part of the eighth cranial nerve. It grows in the internal auditory canal and can extend into the cerebellopontine angle, where the brainstem, cerebellum and other cranial nerves lie. The usual clue is hearing loss that differs between the ears [r2]; tinnitus, unsteadiness or dizziness may also occur.\n\nDiagnosis is by MRI, and many tumours are first watched with repeat scans [r4]. Treatment does not necessarily improve quality of life: in prospective studies, overall disease-specific quality-of-life scores changed little with observation, radiosurgery or microsurgery [r6].\n\nPhysiotherapists see people with balance problems during monitoring, before and after surgery, and after radiosurgery. Surgery that removes the tumour can cause a sudden one-sided loss of vestibular function, which responds to early gaze and balance exercise [r7,r8].",

  epidemiology: {
    text: "Recent population-based studies report 3.0 to 5.2 new sporadic tumours per 100,000 person-years, peaking at 20.6 per 100,000 in people aged 70 years and over; the authors estimated a lifetime prevalence above 1 in 500 [r1]. The rise has largely been attributed to more scanning, although incidental detection has continued to rise in ways scanning alone does not fully explain [r9]. NF2, which typically causes tumours on both sides, is far rarer, at about 0.10 per 100,000 person-years in one US county [r10].",
    riskFactors: {
      intrinsic: [
        "NF2-related schwannomatosis (genetic) [r10]",
        "Older age [r1]"
      ],
      extrinsic: [
        "No established modifiable risk factor for sporadic tumours (clinical convention)",
        "Head MRI for other reasons finds tumours without symptoms; this affects detection, not cause [r9]"
      ]
    }
  },

  mechanism: {
    summary: "Schwann cells on the vestibular nerve proliferate and form a tumour. Pressure on the hearing and balance fibres, and later on the facial and trigeminal nerves, cerebellum and brainstem, produces symptoms. Growth is often slow and balance adapts as it goes.",
    sequence: [
      "Schwann cells on the vestibular nerve begin to overgrow.",
      "The tumour fills the narrow internal auditory canal.",
      "Hearing and balance fibres are stretched and compressed, causing one-sided hearing loss and tinnitus.",
      "Slow loss of balance signals is partly compensated, so vertigo may be mild or absent.",
      "A larger tumour extends into the cerebellopontine angle.",
      "Pressure on the trigeminal nerve, cerebellum or brainstem can cause facial numbness, ataxia or hydrocephalus."
    ],
    variants: [
      { name: "Sporadic, one-sided", description: "The common form [r1]." },
      { name: "NF2-related, often both sides", description: "Rare; risk of losing hearing and balance function on both sides [r10]." },
      { name: "Incidental", description: "Found on a scan done for another reason [r9]." }
    ]
  },

  anatomy: {
    text: "The vestibulocochlear (eighth) nerve runs with the facial (seventh) nerve through the internal auditory canal to the brainstem at the cerebellopontine angle. The trigeminal nerve lies above and the lower cranial nerves below. This explains why growth or surgery can affect hearing, balance and facial movement.",
    structures: [
      { name: "Vestibular nerve", role: "Carries balance signals; the usual tumour origin" },
      { name: "Cochlear nerve", role: "Carries hearing" },
      { name: "Facial nerve", role: "Moves the muscles of facial expression and closes the eye" },
      { name: "Trigeminal nerve", role: "Facial and corneal sensation" },
      { name: "Cerebellum and brainstem", role: "Coordination, balance and adaptation" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The tumour is benign and does not spread, but it takes up space. In one series of 111 conservatively managed patients (average age 71), average growth was 0.7 mm a year; 82% grew less than 1 mm a year and 13% more than 2 mm a year; in that faster group, growth was noted on average 2.2 years after diagnosis [r11].\n\nAfter surgery, remaining vestibular function on that side is usually lost, so the person can have acute nystagmus, vertigo and imbalance [r5]. People with little function left before surgery may have less to compensate for.",
    structures: [
      { name: "Vestibular and cochlear nerves", effect: "Progressive loss of function on one side" },
      { name: "Facial nerve", effect: "At risk during surgery; facial quality-of-life scores declined more after microsurgery than with observation or radiosurgery [r12]" },
      { name: "Trigeminal nerve", effect: "Facial numbness with larger tumours" },
      { name: "Cerebellum and brainstem", effect: "Compression with large tumours; decompression is then needed [r4]" }
    ],
    muscles: [
      { name: "Facial expression muscles", effect: "Weakness, poor eye closure and later synkinesis if the facial nerve is injured" },
      { name: "Eye muscles", effect: "Nystagmus and blurred vision with head movement after acute loss" },
      { name: "Neck and shoulder muscles", effect: "Guarding and pain after surgery" },
      { name: "General", effect: "Deconditioning and fatigue" }
    ],
    cellular: [
      { phase: "Schwann cell overgrowth", timing: "Years", description: "Slow expansion of a benign tumour" },
      { phase: "Nerve compression", timing: "Months to years", description: "Loss of conduction in hearing and balance fibres" },
      { phase: "Central compensation", timing: "Before and after treatment", description: "Brainstem and cerebellum recalibrate with head movement [r13]" }
    ],
    systems: [
      { system: "Auditory", effect: "One-sided hearing loss and tinnitus; trouble locating sounds" },
      { system: "Nervous", effect: "Balance, facial and sensory nerve effects" },
      { system: "Psychological", effect: "Anxiety, which improved after microsurgery and, with longer follow-up, during observation [r12]" },
      { system: "Vascular", effect: "Venous thromboembolism is a recognised surgical complication [r14]" },
      { system: "Musculoskeletal", effect: "Reduced activity and neck stiffness" }
    ]
  },

  grading: {
    system: "Size-based description (clinical convention)",
    grades: [
      { grade: "Intracanalicular", description: "Confined to the internal auditory canal" },
      { grade: "Small to medium", description: "Extends into the cerebellopontine angle without marked brainstem distortion" },
      { grade: "Large", description: "Compresses the brainstem or cerebellum; surgical decompression is required [r4]" }
    ]
  },

  timeframes: {
    summary: "A long-term condition with periods of monitoring. The phases below describe recovery after surgery; day ranges are planning guides.",
    healing: [
      { phase: "Acute after surgery", startDay: 0, endDay: 5, description: "Vertigo, nystagmus and nausea; early mobility [r5]" },
      { phase: "Early compensation", startDay: 3, endDay: 42, description: "Gaze and balance exercise; one trial started gaze exercise on day 3 [r8]" },
      { phase: "Later compensation", startDay: 42, endDay: 180, description: "Return to work and complex activity" },
      { phase: "Long-term follow-up", startDay: 180, endDay: 365, description: "Surveillance imaging, hearing and facial review" }
    ],
    milestones: [
      { label: "Walking in the hallway", day: 2, note: "Median in one surgical series [r5]" },
      { label: "Home-ready mobility", day: 6, note: "Clinical convention; local practice varies" },
      { label: "Review of balance and gaze", day: 42, note: "Clinical convention" }
    ],
    returnToSport: "Return to work, driving and sport depends on balance, vision, hearing, fatigue and the surgeon's advice about the wound and lifting. Follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: [
      "Hearing loss that is worse in one ear [r2]; occasionally sudden (clinical observation)",
      "Tinnitus in one ear [r3]",
      "Unsteadiness or dizziness, often mild [r3]",
      "Facial numbness, headache or clumsiness with large tumours",
      "No symptoms, when found incidentally [r9]"
    ],
    signs: [
      "Asymmetrical sensorineural hearing loss on audiometry [r2]",
      "Catch-up saccade on head impulse toward the tumour side",
      "Reduced corneal or facial sensation with larger tumours",
      "After surgery: nystagmus beating away from the operated side and unsteady gait [r5]",
      "Facial asymmetry or incomplete eye closure after facial nerve injury"
    ]
  },

  assessment: {
    subjective: [
      "Hearing, tinnitus, dizziness, imbalance and how they have changed",
      "Management plan: watching, radiosurgery or surgery, approach and date",
      "Head movement or busy places that provoke symptoms; blurred vision when walking",
      "Falls, driving, work, hearing in noise, mood and fatigue",
      "Red flag symptoms: new headache, vomiting, facial numbness, swallowing change"
    ],
    observation: [
      "Face at rest and with movement; eye closure",
      "Wound, dressing and any clear fluid from wound or nose",
      "Head posture and willingness to move",
      "Gait and veering"
    ],
    palpation: [
      "Neck and upper trapezius tenderness and tone",
      "Calves for swelling or tenderness after surgery"
    ],
    rangeOfMotion: [
      "Cervical range within comfort and surgical limits",
      "Jaw opening if the approach affected the temporalis region"
    ],
    strength: [
      "Facial nerve grading (House–Brackmann or Sunnybrook)",
      "Limb strength screen and sit-to-stand"
    ],
    neuro: [
      "Cranial nerves, especially V, VII, IX and X",
      "Coordination and sensation",
      "Nystagmus, gaze holding, head impulse"
    ],
    functional: [
      "Bed mobility, transfers and walking with the least support",
      "Static and dynamic balance, eyes open and closed",
      "Walking with head turns (Functional Gait Assessment)",
      "Dynamic visual acuity"
    ],
    specialTests: [
      { name: "Pure-tone audiometry", purpose: "Find asymmetry that warrants MRI", procedure: "Performed by an audiologist.", positive: "Asymmetrical sensorineural loss. Screening protocols based on it miss some tumours and have many false positives [r3].", sensitivity: "pooled 88% to 91% across protocols", specificity: "pooled 31% to 58%", refs: ["r3"] },
      { name: "Head impulse test", purpose: "Show one-sided vestibular loss", procedure: "Quick small head turn each way while the person fixes on your nose; screen the neck and check surgical limits first.", positive: "Catch-up saccade after turning toward the affected side.", refs: [] },
      { name: "Dynamic visual acuity", purpose: "Measure gaze stability", procedure: "Read an eye chart with head still and during head movement.", positive: "Loss of lines with movement.", refs: [] },
      { name: "Facial grading (House–Brackmann, Sunnybrook)", purpose: "Track facial nerve function", procedure: "Rate symmetry at rest and on standard movements.", positive: "Grade worse than normal; record synkinesis.", refs: [] }
    ],
    clinicalRules: [
      { name: "Asymmetrical hearing loss goes to MRI", description: "Asymmetrical sensorineural hearing loss is the main reason to scan [r2]; no non-imaging screening test is accurate enough to replace MRI [r3]." }
    ],
    outcomeMeasures: [
      { name: "Dizziness Handicap Inventory", use: "Used in surgical rehabilitation research [r8]" },
      { name: "PANQOL (Penn Acoustic Neuroma Quality of Life)", use: "Disease-specific quality of life [r6]" },
      { name: "Functional Gait Assessment and gait speed", use: "Walking balance" },
      { name: "Sunnybrook or House–Brackmann", use: "Facial function" }
    ],
    imaging: [
      { modality: "MRI with contrast of the internal auditory canals", indication: "Diagnosis and surveillance [r4]", findings: "Enhancing tumour in the canal or cerebellopontine angle" },
      { modality: "Audiometry", indication: "Baseline and follow-up", findings: "Asymmetrical hearing loss [r2]" },
      { modality: "CT head", indication: "Acute deterioration after surgery", findings: "Bleeding, swelling or hydrocephalus" }
    ]
  },

  differentials: [
    { name: "Ménière's disease", id: "menieres-disease", distinguishing: "Recurrent attacks of vertigo with fluctuating hearing loss." },
    { name: "Vestibular neuritis and labyrinthitis", id: "vestibular-neuritis", distinguishing: "Sudden severe continuous vertigo, not gradual hearing change." },
    { name: "Bilateral vestibulopathy", id: "bilateral-vestibulopathy", distinguishing: "Loss on both sides; consider NF2 if tumours are bilateral." },
    { name: "Meningioma and other cerebellopontine angle lesions", id: "brain-tumour", distinguishing: "Distinguished on MRI." },
    { name: "Multiple sclerosis", id: "multiple-sclerosis", distinguishing: "Episodes affecting different parts of the nervous system; MRI plaques." }
  ],
  redFlags: [
    "After surgery, increasing drowsiness, confusion, severe or worsening headache, repeated vomiting or new weakness: activate the rapid response team (possible bleeding or hydrocephalus).",
    "Clear watery fluid from the nose, ear or wound, a drip on leaning forward, a salty or metallic taste, a soft swelling under the wound or headache that is worse upright: possible cerebrospinal fluid leak, which can appear after discharge. Contact the surgical team the same day; do not pack the nose.",
    "New or worsening facial weakness in the days or weeks after surgery or radiosurgery: contact the treating team the same day.",
    "While under observation or after radiotherapy: new facial numbness, swallowing or voice change, worsening walking, confusion or incontinence needs urgent review (tumour growth or hydrocephalus); severe headache with vomiting or drowsiness is an emergency.",
    "Fever, neck stiffness or light sensitivity: possible meningitis; emergency medical review.",
    "Calf swelling, chest pain or breathlessness: possible venous thromboembolism; call for urgent review or an ambulance.",
    "Incomplete eye closure with pain, redness or blurred vision: urgent eye care. A numb cornea may not hurt, so redness or blur alone is enough.",
    "Sudden hearing loss in either ear: emergency; same-day ENT or emergency department review (clinical convention)."
  ],

  management: {
    principles: "Choose between observation and treatment with the skull base team, weighing tumour size, symptoms and the person's priorities [r4]. Physiotherapy supports balance and activity at every stage and protects the eye and face when the facial nerve is affected.",
    medical: [
      { name: "Observation with serial MRI", description: "For small tumours; weighed against radiosurgery [r4]. Physio note: balance and hearing changes should be reported.", evidence: "limited", recommendation: "recommended", refs: ["r4"] },
      { name: "Stereotactic radiosurgery or fractionated radiotherapy", description: "Aims to stop growth. The guideline rates the evidence base for this tumour as low [r4].", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Microsurgery", description: "Needed for large tumours [r4]. Approach affects hearing and complications; reviews differ on whether the translabyrinthine or retrosigmoid route has fewer complications [r15,r16].", evidence: "limited", recommendation: "consider", refs: ["r4", "r15", "r16"] },
      { name: "Intratympanic gentamicin before surgery", description: "Removes remaining vestibular function in advance so compensation starts before the operation. Some objective tests improved, but dizziness and confidence questionnaires did not [r17].", evidence: "very-limited", recommendation: "consider", refs: ["r17"] },
      { name: "Medicines to shrink the tumour", description: "No role in sporadic tumours; bevacizumab is the exception, in NF2 only [r4].", evidence: "limited", recommendation: "not-recommended", refs: ["r4"] },
      { name: "Hearing and eye care", description: "Hearing aids or cochlear implant as appropriate; eye lubrication, taping or eyelid surgery for poor closure.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Multimodal vestibular rehabilitation", description: "Gaze stability, habituation, balance and gait training. A systematic review found potential benefit but very low certainty [r13]; the guideline for one-sided vestibular hypofunction supports rehabilitation strongly in general [r18].", evidence: "limited", recommendation: "recommended", refs: ["r13", "r18"] },
      { name: "Early gaze exercise after surgery", description: "Small trials: adaptation exercises improved postural stability and dizziness perception [r7]; exercises from day 3 with education sped compensation [r8].", evidence: "limited", recommendation: "recommended", refs: ["r7", "r8"] },
      { name: "Prehabilitation exercise", description: "May support recovery, especially when matched to remaining function; reviews report moderate to high risk of bias [r19].", evidence: "very-limited", recommendation: "consider", refs: ["r19"] },
      { name: "Early mobilisation", description: "Sit and walk as soon as medically cleared. Also part of thromboprophylaxis [r14].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r14"] },
      { name: "Tailored facial exercise", description: "Evidence is from Bell's palsy, not tumour surgery: low-quality evidence of benefit, mainly for moderate or chronic weakness [r20]. Needs an intact nerve.", evidence: "very-limited", recommendation: "consider", refs: ["r20"] },
      { name: "Electrical stimulation of the face", description: "No benefit over placebo in Bell's palsy [r20]; not routinely used.", evidence: "limited", recommendation: "not-recommended", refs: ["r20"] }
    ],
    education: [
      "This tumour is benign and usually grows slowly; watching it is a reasonable choice for many people.",
      "Dizziness after surgery is expected; moving your head helps your brain adjust.",
      "Protect an eye that does not close fully.",
      "Report clear fluid from the nose or wound, worsening headache, fever or new facial weakness straight away, including after you go home.",
      "Hearing on one side may not return; tell people which side to stand on."
    ]
  },

  rehab: {
    overview: "Progress by safety and symptom response, within surgical precautions. A common clinical convention is that provoked dizziness should settle within about 15–30 minutes. People under observation start at the community stage.",
    stages: [
      {
        name: "Ward: first days after surgery",
        timeframe: "Days 0–5",
        goals: ["Safe mobility", "Start gaze exercise", "Protect eye and wound"],
        precautions: ["Surgeon's orders on head position, lifting and drains", "Avoid straining, nose blowing and breath-holding (clinical convention)", "Check for CSF leak before and after mobilising"],
        exercises: [
          { name: "Bed to sitting on the edge", dosage: "Several times a day", cues: "Pause and fix on a target before the next move", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Seated gaze stability", dosage: "3 × 30 s, horizontal and vertical, 3 times a day", cues: "Small slow head turns; target stays clear", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Sit-to-stand", dosage: "2 × 5, 3 times a day", cues: "Breathe out as you stand", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supported walking", dosage: "3 or more short walks a day", cues: "Frame or arm support; gait belt", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Walks to the bathroom safely", "Eating and drinking; vomiting settled", "Surgical team content; no leak or new neurological signs"]
      },
      {
        name: "Early compensation",
        timeframe: "Weeks 1–6",
        goals: ["Walk indoors and outdoors", "Stable gaze with head movement"],
        precautions: ["No heavy lifting until cleared"],
        exercises: [
          { name: "Standing gaze stability", dosage: "3 times a day, at least 12 minutes in total daily [r18]", cues: "Increase speed while the target stays in focus", figure: { pose: "ex-gaze-stability", view: "lateral" } },
          { name: "Narrowed-base and tandem stance", dosage: "4 × 30 s, twice daily", cues: "Stand in a corner for safety", figure: { pose: "ex-tandem-stand", view: "lateral", props: ["wall"] } },
          { name: "Walking with head turns", dosage: "4 × 10 m, twice daily", cues: "Keep a straight path", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Daily walk", dosage: "Build from 10 to 30 minutes", cues: "Rest for fatigue", figure: { pose: "walk-push-off", view: "lateral" } }
        ],
        progressionCriteria: ["Walks outdoors independently", "Tandem stance 30 s", "Head turns while walking without stumbling"]
      },
      {
        name: "Community and return to activity",
        timeframe: "Weeks 6–24",
        goals: ["Manage busy places", "Return to work and sport"],
        precautions: ["Surgeon clearance for swimming and contact sport", "Water safety after one-sided vestibular and hearing loss"],
        exercises: [
          { name: "Obstacle and dual-task walking", dosage: "3 × 10 passes, 3 days a week", cues: "Add counting or carrying", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Gaze stability while walking", dosage: "3 × 1 minute daily", cues: "Fix a wall target", figure: { pose: "ex-tandem-walk", view: "lateral" } },
          { name: "Aerobic exercise", dosage: "20–40 minutes, 3–5 days a week, RPE 4–6 of 10", cues: "Cycle if balance limits walking", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Strength", dosage: "2–3 × 8–12 major muscle groups, 2 days a week", cues: "Exhale on effort", figure: { pose: "ex-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Own work and leisure goals met", "Balance adequate for task risk"]
      },
      {
        name: "Monitoring and long-term self-management",
        timeframe: "Ongoing, including observation",
        goals: ["Stay active and fit", "Notice change early", "Face and eye care if needed"],
        precautions: ["New or worsening symptoms: medical review"],
        exercises: [
          { name: "Maintenance balance circuit", dosage: "10–15 minutes, most days", cues: "Include your hardest real task", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Gaze and habituation top-up", dosage: "Daily for provoking movements", cues: "Stop at mild symptoms", figure: { pose: "ex-gaze-stability", view: "lateral" } },
          { name: "Facial exercise with a mirror", dosage: "Small, slow, symmetrical movements, 1–2 times a day, if prescribed", cues: "Avoid forceful mass movements", figure: { pose: "sit-desk", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Independent program", "Knows follow-up schedule and warning signs"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Surgical clearance", "Stable gaze and balance for the task", "Plan for one-sided hearing and water safety"],
    tests: ["Functional Gait Assessment", "Dynamic visual acuity", "Task-specific drills"]
  },
  prognosis: "Many tumours grow little: in one older conservatively managed group, 82% grew less than 1 mm a year [r11]. Overall disease-specific quality-of-life scores changed little over a mean of 4.4 years with any of the three approaches, although facial function scores fell more after microsurgery [r12]. Vestibular compensation usually allows people to return to daily activities, but some have lasting unsteadiness (clinical convention).",
  prevention: [
    "No known way to prevent the tumour",
    "Prompt MRI for asymmetrical hearing loss [r2]",
    "Falls prevention during acute vestibular loss"
  ],
  clinicalPearls: [
    "One-sided hearing loss with gradual imbalance needs audiology and MRI, not only balance exercise [r2,r3].",
    "Mild vertigo does not mean a small tumour: slow loss is compensated as it happens.",
    "After surgery, ask about clear nasal drip before every mobilisation.",
    "An eye that does not close is an urgent problem even when balance is the referral reason."
  ],
  related: ["vestibular-neuritis", "bilateral-vestibulopathy", "menieres-disease", "bells-palsy", "brain-tumour"],

  safety: {
    beforeTreatment: [
      "Operation note: approach, drains, head position, lifting and activity orders",
      "Neurological observations, level of consciousness, pain, nausea and vital signs",
      "Wound and nose for fluid leak; calves; thromboprophylaxis status [r14]",
      "Facial function, eye closure, corneal sensation and eye protection; which ear can hear",
      "Voice, cough and swallow screen before offering food or drink (lower cranial nerves)"
    ],
    stopCriteria: [
      "New drowsiness, confusion, worsening headache, vomiting or weakness: stop and activate the rapid response team",
      "Clear fluid from wound or nose: stop, keep the person resting and call the surgical team",
      "Chest pain, breathlessness, fainting or marked observation change (clinical convention; follow local policy)"
    ],
    precautions: [
      "No straining, heavy lifting or head-down positions until cleared (clinical convention; follow surgical orders)",
      "High falls risk: gait belt and guarding on the deaf or operated side",
      "Protect incision; follow infection control for drains"
    ]
  },

  references: [
    { id: "r1", citation: "Marinelli JP, Beeler CJ, Carlson ML, et al. Global Incidence of Sporadic Vestibular Schwannoma: A Systematic Review. Otolaryngol Head Neck Surg. 2022;167(2):209-214.", pmid: "34464224", doi: "10.1177/01945998211042006", type: "systematic-review", year: 2022 },
    { id: "r2", citation: "Waterval J, Kania R, Somers T. EAONO Position Statement on Vestibular Schwannoma: Imaging Assessment. What are the Indications for Performing a Screening MRI Scan for a Potential Vestibular Schwannoma? J Int Adv Otol. 2018;14(1):95-99.", pmid: "29764782", doi: "10.5152/iao.2018.5364", type: "consensus-statement", year: 2018 },
    { id: "r3", citation: "Hentschel M, Scholte M, Steens S, et al. The diagnostic accuracy of non-imaging screening protocols for vestibular schwannoma in patients with asymmetrical hearing loss and/or unilateral audiovestibular dysfunction: a diagnostic review and meta-analysis. Clin Otolaryngol. 2017;42(4):815-823.", pmid: "27905190", doi: "10.1111/coa.12788", type: "meta-analysis", year: 2017 },
    { id: "r4", citation: "Goldbrunner R, Weller M, Regis J, et al. EANO guideline on the diagnosis and treatment of vestibular schwannoma. Neuro Oncol. 2020;22(1):31-45.", pmid: "31504802", doi: "10.1093/neuonc/noz153", type: "clinical-practice-guideline", year: 2020 },
    { id: "r5", citation: "Macielak RJ, Barnes JH, Van Gompel JJ, et al. Degree of preoperative hearing loss predicts time to early mobilization following vestibular schwannoma microsurgery. Am J Otolaryngol. 2021;42(6):103073.", pmid: "33915514", doi: "10.1016/j.amjoto.2021.103073", type: "case-control", year: 2021 },
    { id: "r6", citation: "Carlson ML, Barnes JH, Nassiri A, et al. Prospective Study of Disease-Specific Quality-of-Life in Sporadic Vestibular Schwannoma Comparing Observation, Radiosurgery, and Microsurgery. Otol Neurotol. 2021;42(2):e199-e208.", pmid: "33177408", doi: "10.1097/MAO.0000000000002863", type: "cohort", year: 2021 },
    { id: "r7", citation: "Herdman SJ, Clendaniel RA, Mattox DE, et al. Vestibular adaptation exercises and recovery: acute stage after acoustic neuroma resection. Otolaryngol Head Neck Surg. 1995;113(1):77-87.", pmid: "7603726", doi: "10.1016/s0194-5998(95)70148-6", type: "rct", year: 1995 },
    { id: "r8", citation: "Enticott JC, O'leary SJ, Briggs RJ. Effects of vestibulo-ocular reflex exercises on vestibular compensation after vestibular schwannoma surgery. Otol Neurotol. 2005;26(2):265-9.", pmid: "15793417", doi: "10.1097/00129492-200503000-00024", type: "rct", year: 2005 },
    { id: "r9", citation: "Marinelli JP, Lohse CM, Grossardt BR, et al. Rising Incidence of Sporadic Vestibular Schwannoma: True Biological Shift Versus Simply Greater Detection. Otol Neurotol. 2020;41(6):813-847.", pmid: "32150020", doi: "10.1097/MAO.0000000000002626", type: "cohort", year: 2020 },
    { id: "r10", citation: "Dowling EM, Marinelli JP, Lohse CM, et al. Contextualizing the Modern Epidemiology of Neurofibromatosis Type 2 in an Era of Heightened Detection of Sporadic Vestibular Schwannoma. Otol Neurotol. 2020;41(4):e501-e506.", pmid: "32176143", doi: "10.1097/MAO.0000000000002557", type: "cohort", year: 2020 },
    { id: "r11", citation: "Battaglia A, Mastrodimos B, Cueva R. Comparison of growth patterns of acoustic neuromas with and without radiosurgery. Otol Neurotol. 2006;27(5):705-12.", pmid: "16868519", doi: "10.1097/01.mao.0000226302.59198.87", type: "cohort", year: 2006 },
    { id: "r12", citation: "Carlson ML, Babajanian EE, Lohse CM, et al. Long-Term Prospective Quality-of-Life Outcomes in 445 Patients with Sporadic Vestibular Schwannoma. Otol Neurotol. 2024;45(10):1167-1171.", pmid: "39439048", doi: "10.1097/MAO.0000000000004328", type: "cohort", year: 2024 },
    { id: "r13", citation: "Yap J, Palmer G, Graving K, et al. Vestibular Rehabilitation: Improving Symptomatic and Functional Outcomes of Persons With Vestibular Schwannoma: A Systematic Review. Phys Ther. 2024;104(10):pzae085.", pmid: "38982735", doi: "10.1093/ptj/pzae085", type: "systematic-review", year: 2024 },
    { id: "r14", citation: "Casazza GC, Bowers CA, MacDonald JD, et al. What Is the Safety and Efficacy of Chemical Venous Thromboembolism Prophylaxis Following Vestibular Schwannoma Surgery? Otol Neurotol. 2018;39(2):e131-e136.", pmid: "29227440", doi: "10.1097/MAO.0000000000001633", type: "case-control", year: 2018 },
    { id: "r15", citation: "Gibbon FL, Lindner RJ, Vial ADM, et al. Translabyrinthine versus Retrosigmoid Approach for Vestibular Schwannoma: A Systematic Review and An Updated Meta-Analysis. Otolaryngol Head Neck Surg. 2025;172(3):774-786.", pmid: "39435621", doi: "10.1002/ohn.1031", type: "meta-analysis", year: 2025 },
    { id: "r16", citation: "Garcia-Torrico F, Mendieta CD, De Nigris Vasconcellos F, et al. Evaluating the effectiveness and complications of the Retrosigmoid, Translabyrinthine and Middle Fossa approaches in vestibular Schwannoma surgical management: a comprehensive systematic review and meta-analysis of 6,889 patients. Neurosurg Rev. 2025;48(1):229.", pmid: "39930308", doi: "10.1007/s10143-025-03237-2", type: "meta-analysis", year: 2025 },
    { id: "r17", citation: "Fuentealba Bassaletti C, van Esch BF, Jansen JC, et al. The effect of intratympanic gentamicin as a prehabilitation strategy for objective and subjective vestibular function in patients undergoing microsurgery for a unilateral vestibular schwannoma. Eur Arch Otorhinolaryngol. 2024;281(1):31-41.", pmid: "37750993", doi: "10.1007/s00405-023-08240-1", type: "systematic-review", year: 2024 },
    { id: "r18", citation: "Hall CD, Herdman SJ, Whitney SL, et al. Vestibular Rehabilitation for Peripheral Vestibular Hypofunction: An Updated Clinical Practice Guideline From the Academy of Neurologic Physical Therapy of the American Physical Therapy Association. J Neurol Phys Ther. 2022;46(2):118-177.", pmid: "34864777", doi: "10.1097/NPT.0000000000000382", type: "clinical-practice-guideline", year: 2022 },
    { id: "r19", citation: "Torrents Torrero A, Callejo Castillo À, Parés Martínez D, et al. Preoperative interventions to improve clinical results in patients with vestibular schwannoma: A systematic review. J Vestib Res. 2026;36(6):365-377.", pmid: "41631467", doi: "10.1177/09574271261420125", type: "systematic-review", year: 2026 },
    { id: "r20", citation: "Teixeira LJ, Valbuza JS, Prado GF. Physical therapy for Bell's palsy (idiopathic facial paralysis). Cochrane Database Syst Rev. 2011;2011(12):CD006283.", pmid: "22161401", doi: "10.1002/14651858.CD006283.pub3", type: "systematic-review", year: 2011 }
  ],

  animation: {
    title: "How a vestibular schwannoma causes symptoms",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "office",
        actors: [{ id: "patient", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "sit-desk", root: { x: -20 } },
          { t: 2.0, pose: "sit-desk", root: { x: -20 }, joints: { neck: 8 } },
          { t: 3.5, pose: "stand", root: { x: 0 } },
          { t: 4.8, pose: "dizzy-sway", root: { x: 8 } },
          { t: 6.0, pose: "dizzy-sway", root: { x: 8 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [0.8, 6], at: "head" }],
        captions: [
          { t: 0, text: "Over months or years, hearing fades on one side, often with ringing." },
          { t: 3.5, text: "Balance can feel slightly off, especially with quick head turns." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Zooming to the nerve between the left inner ear and the brainstem." }] },
      {
        type: "closeup", label: "Base of the brain", duration: 9, scene: "brain-base",
        actions: [
          { t: 0, do: "highlight", target: "vestibulocochlearNerve" },
          { t: 0.2, do: "camera", at: "cerebellopontineAngle", zoom: 1.9, dur: 1.2 },
          { t: 0.3, do: "label", target: "vestibulocochlearNerve", at: "cerebellopontineAngle", text: "Hearing and balance nerve" },
          { t: 2.0, do: "lesion", target: "pons", at: "cerebellopontineAngle", type: "tumour", amount: 0.6, dur: 2 },
          { t: 2.4, do: "label", target: "vestibulocochlearNerve", at: "cerebellopontineAngle", text: "Benign tumour on nerve" },
          { t: 4.2, do: "compress", target: "vestibulocochlearNerve", at: "cerebellopontineAngle" },
          { t: 6.8, do: "highlight", target: "facialNerve" },
          { t: 6.8, do: "label", target: "pons", at: "ponsCentre", text: "Brainstem: at risk if large" }
        ],
        captions: [
          { t: 0, text: "The hearing and balance nerve enters the brainstem at the cerebellopontine angle." },
          { t: 2.0, text: "A benign Schwann cell tumour slowly grows on the nerve on one side." },
          { t: 4.2, text: "Crowded fibres carry hearing and balance signals poorly." },
          { t: 6.8, text: "A large tumour can press on nearby nerves and the brainstem." }
        ]
      },
      {
        type: "micro", label: "Tumour & recovery", duration: 9, tissue: "cochlear-schwann",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "schwann-overgrowth" }, { t: 3.8, stage: "nerve-compression" }, { t: 5.8, stage: "treatment" }, { t: 7.2, stage: "compensation" }
        ],
        captions: [
          { t: 0, text: "Healthy Schwann cells wrap and insulate the nerve fibres." },
          { t: 1.8, text: "Schwann cells multiply into a benign tumour." },
          { t: 3.8, text: "The growing mass squeezes the fibres." },
          { t: 5.8, text: "Options include watching, radiation or surgery." },
          { t: 7.2, text: "Gaze and balance exercise helps the brain adapt to a one-sided signal." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N8" }
};
