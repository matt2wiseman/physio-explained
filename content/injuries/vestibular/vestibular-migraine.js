export default {
  id: "vestibular-migraine",
  name: "Vestibular migraine",
  shortName: "Vestibular migraine",
  aka: ["VM", "migraine-associated vertigo", "migrainous vertigo", "migraine-related dizziness", "migraine dizziness"],
  region: "vestibular",
  tissues: ["brain", "vestibular"],
  onset: "acute-or-gradual",
  mechanismType: ["vascular", "genetic", "functional"],
  populations: ["adults with a current or past history of migraine", "women more often than men", "people with motion sensitivity", "children (a separate childhood classification exists)"],
  sports: [],
  urgency: "routine",
  summary: "Repeated episodes of vertigo or motion-triggered dizziness in people with a history of migraine, often without headache. Diagnosed from the history after other causes are excluded.",
  keyFacts: [
    { label: "Typical recovery", value: "A long-term episodic condition. Attacks last from 5 minutes to 72 hours; some people take up to four weeks to recover fully from one [r1]" },
    { label: "Key test", value: "No test confirms it. Diagnosis uses the Bárány Society and International Headache Society criteria: at least 5 episodes, a migraine history and migraine features in at least half [r1]" },
    { label: "Prevalence", value: "Affects between 1% and 2.7% of the general population; about 65–85% of patients are female [r1]" },
    { label: "Imaging", value: "Not used to make the diagnosis. Investigations are used to exclude other causes [r1]" },
    { label: "Physiotherapy", value: "Vestibular rehabilitation lowers Dizziness Handicap Inventory scores in pooled studies, with very high heterogeneity [r2,r3]" }
  ],
  overview: "Vestibular migraine is one of the most common vestibular disorders. It affects between 1% and 2.7% of the general population, 11% of patients in specialised dizziness clinics and 13% of patients in headache clinics [r1]. It is a migraine disorder in which the main complaint is vertigo or motion-triggered dizziness rather than, or as well as, headache [r1].\n\nThere is no biological marker. The diagnosis rests on the history: at least five moderate or severe vestibular episodes lasting 5 minutes to 72 hours, a current or past history of migraine, migraine features (headache of migraine type, light and sound sensitivity, or visual aura) with at least half of the episodes, and no better explanation [r1].\n\nTreatment evidence is thin. Migraine prevention and vestibular rehabilitation are widely used, but Cochrane reviews rate the randomised evidence for preventive medicines, attack medicines and non-drug treatments as low or very low certainty [r4,r5,r6]. The physiotherapist's job is to screen for dangerous causes, treat motion and visual sensitivity and balance problems at a tolerable dose, support trigger and activity management, and work alongside the treating doctor.",

  epidemiology: {
    text: "Vestibular migraine affects between 1% and 2.7% of the general population, and about 65–85% of patients are female [r1]. Familial cases with autosomal dominant inheritance have been described [r1]. A narrative review describes a two-peaked age pattern in women that is probably hormonal, and frequent overlap with psychological symptoms [r7]. In one summary of the literature, more than 50% of patients had a comorbid psychiatric disorder [r1].",
    riskFactors: {
      intrinsic: [
        "A personal history of migraine, with or without aura (part of the definition) [r1]",
        "Female sex [r1]",
        "Family history: some families show autosomal dominant inheritance [r1]",
        "Anxiety or depression, which often coexist and can complicate the picture [r1]"
      ],
      extrinsic: [
        "Reported triggers that can be modified: stress, lack of sleep, dehydration and certain foods (not tested well enough to be diagnostic criteria) [r1]",
        "Menstruation [r1]",
        "Vestibular stimulation itself: caloric testing often triggers migraine within 24 hours in people with migraine [r1]",
        "Complex or large moving visual stimuli, such as busy shops or scrolling screens [r1]"
      ]
    }
  },

  mechanism: {
    summary: "The cause is not known. It is thought to share migraine biology: activation of the trigeminal system and brainstem pathways that also process balance signals, so the brain's sense of self-motion is disturbed. An attack can come on spontaneously or be provoked by head movement, a position change or a moving visual scene [r1,r8].",
    sequence: [
      "A person with a migraine tendency meets one or more triggers, such as poor sleep, stress or a missed meal (convention).",
      "A migraine attack begins in brain networks that also handle balance and self-motion signals.",
      "Spontaneous, positional, visually induced or head motion-induced vertigo starts [r1].",
      "Migraine features such as headache, light and sound sensitivity or visual aura appear before, during or after, though headache is often absent [r1,r8].",
      "The core attack usually lasts no more than 72 hours; full recovery can take longer [r1].",
      "Between attacks, many people keep some motion or visual sensitivity or unsteadiness [r1]."
    ],
    variants: [
      { name: "Vestibular migraine", description: "All criteria met: episodes, migraine history and migraine features with at least half of episodes [r1]." },
      { name: "Probable vestibular migraine", description: "Five or more qualifying episodes but only a migraine history or migraine features during attacks, not both [r1]." },
      { name: "Vestibular migraine of childhood", description: "A separate classification covers vestibular migraine, probable vestibular migraine and recurrent vertigo of childhood [r1]." },
      { name: "Persistent or chronic pattern", description: "A chronic form has been reported but is not yet a formal category; it overlaps with persistent postural-perceptual dizziness [r1]." }
    ]
  },

  anatomy: {
    text: "Balance signals start in the semicircular canals and otolith organs of the inner ear, travel in the vestibular nerve to the vestibular nuclei in the brainstem, and are combined with vision and body position sense in the cerebellum, thalamus and cortex. The trigeminal nerve supplies pain-sensitive blood vessels and meninges and connects in the brainstem near the vestibular pathways. Several mechanisms link the two systems, which is the leading explanation for why migraine can produce vertigo [r8].",
    structures: [
      { name: "Trigeminal nerve and its brainstem nucleus", role: "Carry pain signals from the head and meninges; activated during migraine attacks [r8]" },
      { name: "Vestibular nuclei (brainstem)", role: "First central relay for head motion and position signals" },
      { name: "Cerebellum", role: "Calibrates eye movements and balance responses" },
      { name: "Thalamus and cortex", role: "Build the conscious sense of motion and orientation" },
      { name: "Inner ear (canals and otoliths)", role: "Detect head rotation, tilt and acceleration" },
      { name: "Neck muscles and joints", role: "Supply position information; often tense or sore during attacks" }
    ]
  },

  pathophysiology: {
    tissueDamage: "There is no structural injury and no tissue failure. The pathophysiology is unknown, but it is thought to share the mechanisms of migraine headache, with several routes linking the trigeminal and vestibular systems [r7,r8]. Calcitonin gene-related peptide (CGRP), a key migraine messenger, is expressed in the audiovestibular periphery, which supports a possible peripheral contribution [r9].\n\nDuring attacks, clinicians may find central spontaneous or positional nystagmus and, less often, reduced function on one side [r8]. Between attacks, vestibular test findings are mostly minor and nonspecific [r8]. Large losses such as severe hearing loss or complete loss of vestibular function point to a different diagnosis [r1].",
    structures: [
      { name: "Trigeminovascular system", effect: "Activated during migraine; thought to disturb vestibular processing [r8]" },
      { name: "Central vestibular pathways", effect: "Temporary mismatch in motion processing produces vertigo, dizziness and nystagmus" },
      { name: "Inner ear", effect: "May be involved; CGRP is expressed there, and hearing symptoms such as tinnitus or ear fullness can occur [r9]" }
    ],
    muscles: [
      { name: "Neck and upper trapezius", effect: "Guarding and reduced head movement to avoid provoking symptoms" },
      { name: "Lower limb and trunk postural muscles", effect: "Stiffening strategy with high co-contraction when the person feels unsteady" },
      { name: "General", effect: "Deconditioning if activity is avoided for long periods" }
    ],
    cellular: [
      { phase: "Between attacks", timing: "Weeks to months", description: "A brain with a lower threshold for migraine; some people stay motion sensitive [r1]" },
      { phase: "Attack onset", timing: "Minutes", description: "Trigeminal and brainstem activation with neuropeptide release, as in migraine (extrapolated from migraine research) [r7]" },
      { phase: "Sensitisation", timing: "Hours", description: "Light, sound and motion feel stronger than usual" },
      { phase: "Recovery", timing: "Hours to weeks", description: "Signalling settles; some people take up to four weeks to recover fully [r1]" }
    ],
    systems: [
      { system: "Nervous", effect: "Altered motion, visual and pain processing during and sometimes between attacks" },
      { system: "Vestibular and ocular motor", effect: "Nystagmus or gaze instability may appear during attacks [r8]" },
      { system: "Auditory", effect: "Fluctuating hearing symptoms, tinnitus or aural pressure can occur but do not progress to profound loss [r1]" },
      { system: "Autonomic", effect: "Nausea, vomiting and prostration may accompany attacks [r1]" },
      { system: "Psychological", effect: "Anxiety and avoidance are common and can amplify disability [r1]" },
      { system: "Musculoskeletal", effect: "Reduced activity and head movement can lead to neck stiffness and lower fitness" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "A long-term episodic condition rather than an injury that heals. These phases describe one attack and a typical rehabilitation course; the day ranges are planning guides, not evidence-based limits.",
    healing: [
      { phase: "Attack", startDay: 0, endDay: 3, description: "Core episodes rarely exceed 72 hours [r1]" },
      { phase: "Recovery after an attack", startDay: 3, endDay: 28, description: "Some people take up to four weeks to recover fully [r1]" },
      { phase: "Rehabilitation and prevention", startDay: 14, endDay: 90, description: "Graded exercise, trigger management and medical prevention; one trial used an 8-week program [r10]" },
      { phase: "Self-management", startDay: 90, endDay: 365, description: "Maintain activity and track attack frequency; review if the pattern changes" }
    ],
    milestones: [
      { label: "Symptom and trigger diary started", day: 7, note: "Clinical convention" },
      { label: "Home exercise at a tolerable dose", day: 14, note: "Clinical convention" },
      { label: "Reassess Dizziness Handicap Inventory", day: 56, note: "Eight weeks, as used in a trial [r10]" }
    ],
    returnToSport: "Return to work, exercise and sport as symptoms allow between attacks, with a plan for attacks. Driving: never drive during vertigo and follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: [
      "Spinning or rocking sensation, or a sense that the surroundings are moving [r1]",
      "Dizziness with nausea provoked by head movement [r1]",
      "Vertigo triggered by position change or busy moving visual scenes [r1]",
      "Headache, light and sound sensitivity or visual aura with some attacks, often no headache [r1,r8]",
      "Unsteadiness, motion sickness and transient ear symptoms [r1]"
    ],
    signs: [
      "Usually a normal examination between attacks [r8]",
      "During attacks, central spontaneous or positional nystagmus may be seen [r8]",
      "Positional nystagmus, if present, tends to be persistent and low to moderate in velocity, unlike typical BPPV [r1]",
      "Motion or visual sensitivity on provocation testing",
      "Cautious, stiff walking with reduced head turning"
    ]
  },

  assessment: {
    subjective: [
      "Ask about the first ever attack, number of attacks and how long each lasts (criteria need 5 minutes to 72 hours) [r1]",
      "Personal and family history of migraine, and migraine features during dizzy spells [r1]",
      "Triggers: sleep, stress, hydration, food, menstrual cycle, visual motion [r1]",
      "Hearing loss, tinnitus or ear fullness, and whether it is one-sided (think Ménière's disease) [r1]",
      "Sudden onset, vascular risk factors, new neck pain or neurological symptoms (think stroke or dissection) [r1]",
      "Medicines, including how often painkillers or triptans are used, and mood"
    ],
    observation: [
      "Posture, guarding and head movement during conversation and walking",
      "Light sensitivity, pallor or nausea",
      "Gait, turning and reliance on walls or furniture"
    ],
    palpation: [
      "Cervical and upper trapezius tenderness and tone; note whether pressure reproduces headache",
      "Jaw and temporalis tenderness if headache is present"
    ],
    rangeOfMotion: [
      "Cervical range of motion, recording dizziness and pain with each direction",
      "Screen for vertebral or carotid artery features before any sustained end-range neck position"
    ],
    strength: [
      "Deep neck flexor endurance if neck symptoms are present",
      "Lower limb function such as 30-second or five-times sit-to-stand in deconditioned or older people"
    ],
    neuro: [
      "Cranial nerves, coordination, limb power and sensation; any new abnormality needs urgent medical review",
      "Ocular motor screen: gaze, smooth pursuit, saccades, head impulse test",
      "In an acute, continuous first attack with nystagmus, a HINTS examination by a trained clinician helps separate stroke from peripheral causes [r11]"
    ],
    functional: [
      "Functional Gait Assessment or Dynamic Gait Index",
      "Balance on firm and foam surfaces, eyes open and closed",
      "Tolerance of head turns while walking and of busy visual environments"
    ],
    specialTests: [
      { name: "Dix-Hallpike and supine roll tests", purpose: "Detect benign paroxysmal positional vertigo as the cause or a coexisting problem", procedure: "Move the person into head-hanging or side-rolled positions while watching the eyes. Screen the neck first.", positive: "Brief, fatiguing positional nystagmus with vertigo suggests BPPV; persistent low-velocity nystagmus can fit vestibular migraine [r1] but also occurs with central lesions, so needs medical review if new or unexplained.", refs: ["r1"] },
      { name: "HINTS (head impulse, nystagmus, test of skew)", purpose: "In acute continuous vertigo with nystagmus, screen for stroke", procedure: "Trained clinician performs a head impulse test, checks gaze-evoked nystagmus and covers each eye alternately.", positive: "A normal head impulse test, direction-changing nystagmus or skew deviation points to stroke. A peripheral-looking result from an untrained examiner does not exclude it.", sensitivity: "100% for stroke in high-risk acute vestibular syndrome (specialist examiners)", specificity: "96%", refs: ["r11"] },
      { name: "Vestibular and ocular motor screening", purpose: "Find which movements and visual tasks provoke symptoms so exercise can be dosed", procedure: "Rate symptoms 0–10 before and after pursuit, saccades, gaze stability and visual motion tasks.", positive: "Symptom rise or abnormal eye movement; used to plan, not to diagnose.", refs: [] }
    ],
    clinicalRules: [
      { name: "Bárány Society and IHS diagnostic criteria", description: "At least 5 episodes of moderate or severe vestibular symptoms lasting 5 minutes to 72 hours; current or past migraine; migraine features with at least 50% of episodes; not better explained by another diagnosis [r1]." }
    ],
    outcomeMeasures: [
      { name: "Dizziness Handicap Inventory (DHI)", use: "Main patient-reported measure; a change of 18 points was used as clinically important in a meta-analysis [r2]" },
      { name: "Activities-specific Balance Confidence scale", use: "Balance confidence; pooled gains with rehabilitation did not reach clinical significance in one review [r3]" },
      { name: "Dizzy days and attack diary", use: "Tracks attack frequency, triggers and response to prevention" }
    ],
    imaging: [
      { modality: "MRI brain", indication: "New, atypical or progressive symptoms, neurological signs, or first episodes in people with vascular risk factors", findings: "No finding diagnoses vestibular migraine; used to exclude other causes [r1]" },
      { modality: "Audiometry and vestibular function tests", indication: "Ear symptoms or uncertainty about the diagnosis", findings: "Usually minor or nonspecific between attacks [r8]; one-sided low-frequency loss points toward Ménière's disease [r1]" }
    ]
  },

  differentials: [
    { name: "Ménière's disease", id: "menieres-disease", distinguishing: "One-sided, documented hearing loss with attacks. Differentiation can be hard in the first year [r1]." },
    { name: "Benign paroxysmal positional vertigo", id: "bppv", distinguishing: "Seconds-long positional vertigo with fatiguing nystagmus; episodes last weeks rather than minutes to days [r1]." },
    { name: "Persistent postural-perceptual dizziness", id: "persistent-postural-perceptual-dizziness", distinguishing: "Dizziness on most days for months rather than attacks; the two can coexist [r1]." },
    { name: "Vertebrobasilar transient ischaemic attack or stroke", id: "transient-ischaemic-attack", distinguishing: "Older age, vascular risk, sudden onset, short history, neck pain (dissection) [r1]." },
    { name: "Vestibular neuritis", id: "vestibular-neuritis", distinguishing: "A single prolonged attack with one-sided loss of function, not recurrent short attacks." },
    { name: "Vestibular paroxysmia", distinguishing: "Attacks of one to several seconds many times a day [r1]." },
    { name: "Anxiety-related dizziness", distinguishing: "Situational triggers, strong autonomic arousal, catastrophic thinking and avoidance [r1]." }
  ],
  redFlags: [
    "Sudden vertigo with new neurological signs (face or limb weakness, slurred speech, double vision, severe unsteadiness): call an ambulance.",
    "Sudden severe headache or neck pain, especially the worst ever or unlike previous attacks: emergency assessment for haemorrhage or artery dissection [r1].",
    "New one-sided hearing loss: same-day medical review.",
    "First-ever attack in an older person or someone with vascular risk factors: do not assume migraine; refer urgently [r1].",
    "Persistent nystagmus that changes direction with gaze, vertical nystagmus or skew deviation: treat as central until proven otherwise [r11]."
  ],

  management: {
    principles: "Confirm the diagnosis medically, explain it as a migraine disorder of balance processing, and combine trigger and lifestyle management, medication where needed and graded vestibular rehabilitation. Dose exercise so symptoms settle soon afterwards (clinical convention). Agree on what counts as progress: fewer and milder attacks and less motion and visual sensitivity rather than a cure.",
    medical: [
      { name: "Preventive migraine medicines", description: "Options used include beta-blockers, antiepileptics, antidepressants and calcium channel blockers. A Cochrane review found only low or very low certainty evidence, from trials of metoprolol and flunarizine [r4]. A network meta-analysis suggested benefit from valproic acid, propranolol and venlafaxine [r12], and a systematic review favoured propranolol and topiramate [r13]. Physio note: beta-blockers blunt heart rate, so use perceived exertion.", evidence: "conflicting", recommendation: "consider", refs: ["r4", "r12", "r13"] },
      { name: "CGRP-targeting medicines", description: "A small pilot trial of galcanezumab (40 randomised) reduced dizziness handicap and dizzy days more than placebo [r14].", evidence: "limited", recommendation: "consider", refs: ["r14"] },
      { name: "Triptans for attacks", description: "A trial of rizatriptan found no benefit over placebo at 1 hour and limited benefit at 24 hours, and its authors did not support this use [r15]. An earlier Cochrane review rated triptan evidence as very low certainty [r5].", evidence: "limited", recommendation: "not-recommended", refs: ["r15", "r5"] },
      { name: "Anti-nausea medicines for severe attacks", description: "Used for severe acute attacks [r8]. Physio note: sedation raises falls risk, and long-term vestibular suppressant use may slow adaptation (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    physio: [
      { name: "Vestibular rehabilitation", description: "Individualised gaze stability, habituation, balance and walking exercise. Two meta-analyses found clinically meaningful falls in DHI, but heterogeneity was very high and the pooled studies included weaker designs [r2,r3]. A small trial of an 8-week program improved balance, dizziness and sleep [r10]. A Cochrane review judged controlled evidence low or very low certainty [r6].", evidence: "limited", recommendation: "recommended", refs: ["r2", "r3", "r10", "r6"] },
      { name: "Virtual reality added to home exercise", description: "In a 40-person trial, adding eight VR sessions over 4 weeks to home rehabilitation improved dizziness handicap and limits of stability more than home exercise alone [r16].", evidence: "very-limited", recommendation: "consider", refs: ["r16"] },
      { name: "Aerobic exercise and regular routines", description: "Regular moderate activity, sleep and meals to lower migraine load. Supported by migraine practice rather than vestibular migraine trials.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Neck treatment", description: "Exercise and gentle manual therapy for coexisting neck pain, after screening for arterial features.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Repositioning manoeuvres", description: "Do not use them for migraine-type positional vertigo without the nystagmus pattern of BPPV; use them when BPPV is confirmed.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "This is a recognised migraine condition. Dizziness without headache still counts.",
      "Keep a diary of attacks, triggers and medicines to guide treatment.",
      "Keep moving between attacks. Some symptom provocation during exercise is expected and should settle.",
      "Have an attack plan: a safe place, fluids, medicines as prescribed, no driving.",
      "Seek emergency care if an attack is different from your usual ones or comes with weakness, speech or vision changes."
    ]
  },

  rehab: {
    overview: "Start between attacks, at a low dose, and progress by symptom response. The working rule of keeping the rise in symptoms mild (for example no more than 3 points on a 0–10 scale) and settled within about 20–30 minutes is a clinical convention, as are the doses below. During a severe attack, pause exercise; restart at a lower level afterwards.",
    stages: [
      {
        name: "Calm and map",
        timeframe: "Weeks 0–2",
        goals: ["Understand the condition and triggers", "Set a safe starting dose", "Stay active"],
        precautions: ["Screen for red flags at every visit", "Support available for balance tasks"],
        exercises: [
          { name: "Seated gaze stability", dosage: "3 × 30 s head turns with eyes on a target, 2–3 times a day (convention)", cues: "Keep the target clear; slow down if it blurs", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Slow breathing", dosage: "5 minutes, 1–2 times a day", cues: "Long relaxed exhale", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Easy walking", dosage: "10–20 minutes daily at a comfortable pace (RPE 2–3 of 10)", cues: "Look at the horizon", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Exercises raise symptoms only mildly and settle within 20–30 minutes (convention)", "No new red flags"]
      },
      {
        name: "Adapt and habituate",
        timeframe: "Weeks 2–6",
        goals: ["Reduce motion and visual sensitivity", "Improve balance"],
        precautions: ["Lower the dose during a cluster of attacks"],
        exercises: [
          { name: "Standing gaze stability", dosage: "3 × 60 s, horizontal and vertical, 3 times a day (convention)", cues: "Faster head speed as the target stays clear", figure: { pose: "ex-gaze-stability", view: "lateral" } },
          { name: "Tandem stance", dosage: "4 × 30 s each foot forward, daily", cues: "Wall within reach; add head turns, then eyes closed", figure: { pose: "ex-tandem-stand", view: "lateral", props: ["wall"] } },
          { name: "Walking with head turns", dosage: "4 × 10 m, daily", cues: "Turn every 3 steps without veering", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Graded visual motion", dosage: "1–5 minutes of moving-scene video, seated then standing, daily", cues: "Stop before symptoms become severe", figure: { pose: "stand", view: "lateral" } }
        ],
        progressionCriteria: ["Tandem stance 30 s with head turns", "DHI trending down", "Visual motion tolerated for 5 minutes"]
      },
      {
        name: "Return to real life",
        timeframe: "Weeks 6–12",
        goals: ["Tolerate shops, traffic, screens and exercise", "Build fitness"],
        precautions: ["Plan an exit and rest option in busy places"],
        exercises: [
          { name: "Aerobic training", dosage: "20–40 minutes, 3–5 days a week, RPE 4–6 of 10", cues: "Build time before intensity", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Tandem walking", dosage: "4 × 10 m, forwards and backwards", cues: "Add a counting task", figure: { pose: "ex-tandem-walk", view: "lateral" } },
          { name: "Reach and turn", dosage: "3 × 10 each direction", cues: "Eyes and head follow the hand", figure: { pose: "ex-reach-forward", view: "lateral" } }
        ],
        progressionCriteria: ["Usual daily environments tolerated", "Meeting own activity goals"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Keep fitness and confidence", "Manage flare-ups independently"],
        precautions: [],
        exercises: [
          { name: "Regular aerobic exercise", dosage: "At least 150 minutes a week of moderate activity (general activity guidance)", cues: "Choose activities you enjoy", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Balance top-up", dosage: "10 minutes, 2–3 times a week", cues: "Return to the daily program after a flare", figure: { pose: "ex-single-leg-balance", view: "lateral" } },
          { name: "Strength session", dosage: "2 days a week, 2–3 × 8–12 sit-to-stands and other major muscle work", cues: "Breathe out on effort", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Knows how to restart after an attack", "Has a medical review plan if attacks increase"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Between attacks, the person tolerates the head movement and visual load of the activity", "Balance adequate for the task's risk", "An attack plan agreed, especially for water, heights, cycling and driving", "Medical clearance where attacks are frequent or sudden"],
    tests: ["Functional Gait Assessment", "DHI", "Sport or work task trial with symptom rating"]
  },
  prognosis: "Vestibular migraine is classified as an episodic disorder with recurring attacks, and many people have some motion or visual sensitivity between them [r1]. Response to medicines and rehabilitation varies, and good long-term controlled data are lacking [r4,r6].",
  prevention: [
    "Regular sleep, meals and fluids, and stress management (triggers listed in the criteria notes, not proven preventive) [r1]",
    "Regular aerobic exercise (clinical convention)",
    "Preventive medicine when attacks are frequent or disabling, decided with a doctor",
    "Avoid frequent use of acute pain medicines, which can cause rebound headache (general migraine practice)"
  ],
  clinicalPearls: [
    "Ask about migraine even if the person only mentions dizziness. Headache is often absent during attacks [r8].",
    "Start doses lower than for vestibular hypofunction; motion sensitivity is often high (clinical experience).",
    "Persistent positional nystagmus that does not behave like BPPV should not be 'repositioned' repeatedly [r1].",
    "If hearing loss is one-sided and measured, think Ménière's disease [r1]."
  ],
  related: ["persistent-postural-perceptual-dizziness", "menieres-disease", "bppv", "migraine", "vestibular-neuritis"],

  safety: {
    beforeTreatment: [
      "Confirm a medical diagnosis or refer if the history does not fit the criteria [r1]",
      "Ask about any change from the usual attack pattern, new neurological symptoms, new hearing loss or new neck pain",
      "Check current symptom level, nausea, last attack and sedating or blood pressure-lowering medicines",
      "Check blood pressure and heart rate if the person is older, faint or on beta-blockers (convention)"
    ],
    stopCriteria: [
      "New neurological signs, sudden severe headache or neck pain: stop and call an ambulance",
      "Symptoms far above the agreed limit, vomiting or near-fainting: stop, make safe and reassess (clinical convention)",
      "Chest pain, unusual breathlessness or palpitations: stop and seek medical help"
    ],
    precautions: [
      "Guard during balance work; use a corner, rail or harness for higher falls risk",
      "Screen the neck and arteries before positional testing or end-range neck techniques",
      "Reduce light and noise during sensitive phases"
    ]
  },

  references: [
    { id: "r1", citation: "Lempert T, Olesen J, Furman J, et al. Vestibular migraine: Diagnostic criteria. J Vestib Res. 2022;32(1):1-6.", pmid: "34719447", doi: "10.3233/VES-201644", type: "consensus-statement", year: 2022 },
    { id: "r2", citation: "El Ahdab J, Vilardo M, Ong B, et al. The effect of vestibular rehabilitation in the management of vestibular migraine in adults: A systematic review and meta-analysis. Headache. 2026;66(1):77-87.", pmid: "41288240", doi: "10.1111/head.70002", type: "meta-analysis", year: 2026 },
    { id: "r3", citation: "Booth L, Mageto R, Assadzadeh GE, et al. Vestibular Rehabilitation for Vestibular Migraine: A Systematic Review and Meta-Analysis. Otol Neurotol. 2027;48(1):72-80.", pmid: "42709655", doi: "10.1097/MAO.0000000000005063", type: "meta-analysis", year: 2027 },
    { id: "r4", citation: "Webster K, Dor A, Galbraith K, et al. Pharmacological interventions for prophylaxis of vestibular migraine. Cochrane Database Syst Rev. 2023;4:CD015187.", pmid: "37073858", doi: "10.1002/14651858.CD015187.pub2", type: "systematic-review", year: 2023 },
    { id: "r5", citation: "Webster KE, Dor A, Galbraith K, et al. Pharmacological interventions for acute attacks of vestibular migraine. Cochrane Database Syst Rev. 2023;4:CD015322.", pmid: "37042545", doi: "10.1002/14651858.CD015322.pub2", type: "systematic-review", year: 2023 },
    { id: "r6", citation: "Webster KE, Dor A, Galbraith K, et al. Non-pharmacological interventions for prophylaxis of vestibular migraine. Cochrane Database Syst Rev. 2023;4:CD015321.", pmid: "37042522", doi: "10.1002/14651858.CD015321.pub2", type: "systematic-review", year: 2023 },
    { id: "r7", citation: "Villar-Martinez MD, Goadsby PJ. Vestibular migraine: an update. Curr Opin Neurol. 2024;37(3):252-263.", pmid: "38619053", doi: "10.1097/WCO.0000000000001257", type: "narrative-review", year: 2024 },
    { id: "r8", citation: "Lempert T. Vestibular migraine. Semin Neurol. 2013;33(3):212-8.", pmid: "24057824", doi: "10.1055/s-0033-1354596", type: "narrative-review", year: 2013 },
    { id: "r9", citation: "Benjamin T, Gillard D, Abouzari M, et al. Vestibular and auditory manifestations of migraine. Curr Opin Neurol. 2022;35(1):84-89.", pmid: "34864754", doi: "10.1097/WCO.0000000000001024", type: "narrative-review", year: 2022 },
    { id: "r10", citation: "Arslan SG, Yılmaz MS, Kınalı KÇ, et al. Effects of vestibular rehabilitation program on balance, dizziness severity, sleep quality and quality of life in patients with vestibular migraine. Ir J Med Sci. 2026;195(2):953-959.", pmid: "41240256", doi: "10.1007/s11845-025-04172-3", type: "rct", year: 2026 },
    { id: "r11", citation: "Kattah JC, Talkad AV, Wang DZ, et al. HINTS to diagnose stroke in the acute vestibular syndrome: three-step bedside oculomotor examination more sensitive than early MRI diffusion-weighted imaging. Stroke. 2009;40(11):3504-10.", pmid: "19762709", doi: "10.1161/STROKEAHA.109.551234", type: "diagnostic-accuracy", year: 2009 },
    { id: "r12", citation: "Chen JJ, Zeng BS, Su KP, et al. Network Meta-analysis of Different Treatments for Vestibular Migraine. CNS Drugs. 2023;37(9):837-847.", pmid: "37676473", doi: "10.1007/s40263-023-01037-0", type: "meta-analysis", year: 2023 },
    { id: "r13", citation: "Almohammed HA, Thalib HI, Kushara KF, et al. Prophylactic Management of Vestibular Migraine: A Systematic Review. Ann Clin Transl Neurol. 2025;12(12):2384-2397.", pmid: "41166161", doi: "10.1002/acn3.70234", type: "systematic-review", year: 2025 },
    { id: "r14", citation: "Sharon JD, Krauter R, Chae R, et al. A placebo controlled, randomized clinical trial of galcanezumab for vestibular migraine: The INVESTMENT study. Headache. 2024;64(10):1264-1272.", pmid: "39344988", doi: "10.1111/head.14835", type: "rct", year: 2024 },
    { id: "r15", citation: "Staab JP, Eggers SDZ, Jen JC, et al. Rizatriptan vs Placebo for Attacks of Vestibular Migraine: A Randomized Clinical Trial. JAMA Neurol. 2025;82(7):676-686.", pmid: "40354049", doi: "10.1001/jamaneurol.2025.1006", type: "rct", year: 2025 },
    { id: "r16", citation: "Kirazli G, Uzumcugil H, Kapusizoglu S, et al. Virtual Reality-Based Vestibular Rehabilitation for Vestibular Migraine: A Randomized Trial. Laryngoscope. 2027;137(1):411-421.", pmid: "42618982", doi: "10.1002/lary.70814", type: "rct", year: 2027 }
  ],

  animation: {
    title: "What happens in a vestibular migraine attack",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "patient", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -50 } },
          { t: 1.8, pose: "stand", root: { x: 0 } },
          { t: 3.2, pose: "dizzy-sway", root: { x: 0 } },
          { t: 4.4, pose: "dizzy-sway", root: { x: 6 }, joints: { trunk: 10 } },
          { t: 6.0, pose: "head-hold", root: { x: 4 } }
        ],
        highlights: [{ t: [2.4, 6], at: "head" }],
        captions: [
          { t: 0, text: "A person with a history of migraine is going about the day." },
          { t: 2.4, text: "The room seems to move and head turns make it worse, with or without headache." },
          { t: 4.6, text: "Light and noise can feel too strong, and the person needs to stop." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Zooming into the head." }] },
      {
        type: "closeup", label: "Inside the head", duration: 9, scene: "head-trigeminal",
        actions: [
          { t: 0, do: "highlight", target: "brainstem" },
          { t: 0.2, do: "label", target: "brainstem", text: "Brainstem relay" },
          { t: 2.0, do: "fire", target: "ophthalmicNerve" },
          { t: 2.0, do: "label", target: "trigeminalGanglion", text: "Trigeminal system" },
          { t: 2.4, do: "highlight", target: "trigeminalGanglion" },
          { t: 4.0, do: "dilate", target: "meningealArtery", amount: 0.5 },
          { t: 4.2, do: "label", target: "meningealArtery", at: "meningealBranch", text: "Meningeal vessel" },
          { t: 5.8, do: "pulse", target: "brainstem" },
          { t: 6.0, do: "pain", at: "temple" },
          { t: 8.0, do: "reset", target: "ophthalmicNerve" }
        ],
        captions: [
          { t: 0, text: "Balance and migraine signals are handled close together in the brainstem." },
          { t: 2.0, text: "In an attack the trigeminal pain system becomes active." },
          { t: 4.0, text: "Vessels and nerve endings in the meninges are involved, as in other migraine." },
          { t: 5.8, text: "Linked pathways are thought to disturb the sense of motion, causing vertigo." }
        ]
      },
      {
        type: "micro", label: "Nerve endings", duration: 9, tissue: "trigeminovascular",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "spreading-depression" }, { t: 3.0, stage: "cgrp-release" },
          { t: 4.5, stage: "vessel-dilatation" }, { t: 6.0, stage: "sensitisation" }, { t: 7.5, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Between attacks, nerve endings around the meningeal vessels are quiet." },
          { t: 1.5, text: "A slow wave of brain activity change is one proposed migraine trigger." },
          { t: 3.0, text: "Nerve endings release messengers such as CGRP." },
          { t: 4.5, text: "Vessels widen and signals to the brainstem increase." },
          { t: 6.0, text: "The system becomes sensitive, so motion, light and sound feel too much." },
          { t: 7.5, text: "The attack settles. Routines, medicines and graded rehabilitation aim to reduce the next one." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N7" }
};
