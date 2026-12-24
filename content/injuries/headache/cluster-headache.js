export default {
  id: "cluster-headache",
  name: "Cluster headache",
  shortName: "Cluster headache",
  aka: ["cluster attacks", "trigeminal autonomic cephalalgia", "TAC", "suicide headache", "Horton's headache"],
  region: "headache",
  tissues: ["nerve", "brain", "vascular"],
  onset: "acute",
  mechanismType: ["genetic", "functional"],
  populations: ["adults, more often men", "people who have bouts at certain times of year"],
  sports: [],
  urgency: "urgent",
  summary: "Rare, excruciating one-sided attacks around the eye with tearing, nasal symptoms and restlessness, in bouts. Needs prompt medical diagnosis and treatment; physiotherapy has a supporting role only.",
  keyFacts: [
    { label: "Attack length", value: "15–180 minutes when untreated [r1]" },
    { label: "Frequency in a bout", value: "From one every other day to eight a day [r1]" },
    { label: "Prevalence", value: "Lifetime about 124 per 100,000 [r2]" },
    { label: "Acute treatment", value: "100% oxygen and subcutaneous sumatriptan are strongly recommended [r3]" },
    { label: "Diagnostic delay", value: "Mean about 10.4 years in a meta-analysis, falling in recent decades [r1]" }
  ],
  overview: "Cluster headache is a primary headache disorder and the most common trigeminal autonomic cephalalgia. Attacks cause severe or very severe pain around one eye or temple, with symptoms such as tearing and a blocked or running nose on the same side, and often restlessness [r1].\n\nAttacks come in bouts (clusters). Pain-free remissions of at least 3 months separate bouts in episodic cluster headache; in chronic cluster headache there is no remission or it lasts less than 3 months [r1,r4].\n\nPhysiotherapists do not treat the attacks. Their job is to recognise the pattern, arrange medical review, keep exercise and function going between bouts, and watch mental health.",

  epidemiology: {
    text: "Pooled population studies give a lifetime prevalence of 124 per 100,000 and a one-year prevalence of 53 per 100,000, with a male to female ratio of 4.3 (higher, 15.0, in chronic cluster headache) [r2]. Diagnosis is often late, with a mean delay of 10.43 years, although delay has shortened over time [r1].",
    riskFactors: {
      intrinsic: ["Male sex [r2]", "Genetic susceptibility: several loci have been identified [r5]"],
      extrinsic: ["Alcohol can trigger attacks during a bout (clinical convention)", "Tobacco smoking is commonly reported (clinical convention; modifiable)"]
    }
  },

  mechanism: {
    summary: "The cause is not fully understood. Attacks involve the trigeminal pain pathway and a parasympathetic reflex that drives the autonomic signs, with the hypothalamus implicated by the strong daily and seasonal rhythm [r5,r6]. No injury or neck problem causes it.",
    sequence: [
      "A bout begins, often in spring or autumn [r6].",
      "Attacks often arrive at predictable times, commonly in the late evening or early night [r6].",
      "Severe pain builds quickly around one eye, temple or forehead [r1].",
      "The trigeminal autonomic reflex produces tearing, red eye, nasal symptoms and sometimes a drooping lid on that side [r5,r7].",
      "The person paces or rocks and cannot lie still [r7].",
      "The attack stops after 15–180 minutes, and may return later that day [r1]."
    ],
    variants: [
      { name: "Episodic cluster headache", description: "Bouts separated by pain-free periods of at least 3 months [r1]." },
      { name: "Chronic cluster headache", description: "No remission, or remissions shorter than 3 months [r4]." }
    ]
  },

  anatomy: {
    text: "Pain is carried mainly by the ophthalmic division of the trigeminal nerve. Its brainstem connections link to parasympathetic outflow through the facial nerve, which supplies tear and nasal glands, and the hypothalamus influences both.",
    structures: [
      { name: "Trigeminal nerve (ophthalmic division)", role: "Sensation around the eye and forehead." },
      { name: "Trigeminocervical complex", role: "Brainstem relay for head pain." },
      { name: "Parasympathetic outflow", role: "Controls tear and nasal secretion." },
      { name: "Hypothalamus", role: "Body-clock control, implicated by attack timing [r6]." }
    ]
  },

  pathophysiology: {
    tissueDamage: "No tissue damage is found. A reflex linking trigeminal pain input with parasympathetic output is active during attacks, and treatments acting on this reflex or on CGRP might lessen attack burden [r5]. Meta-analysis shows a circadian pattern in 70.5% of participants, peaking between 21:00 and 03:00, with seasonal peaks in spring and autumn [r6].",
    structures: [
      { name: "Trigeminal pathway", effect: "Intense one-sided pain signalling." },
      { name: "Autonomic pathways", effect: "Tearing, conjunctival injection and nasal symptoms on the painful side [r7]." },
      { name: "Hypothalamus and clock genes", effect: "Linked to the daily and yearly rhythm; lower melatonin and higher cortisol are reported [r6]." }
    ],
    muscles: [
      { name: "Eyelid muscles", effect: "Drooping or swelling of the lid can occur during attacks (autonomic sign)." },
      { name: "Neck and face muscles", effect: "Secondary guarding or rubbing is common; it is not the source of the attack." },
      { name: "General muscles", effect: "Activity may drop during long bouts through fatigue and fear of attacks." }
    ],
    cellular: [
      { phase: "Bout onset", timing: "Weeks to months per year", description: "The system becomes susceptible; why is not known." },
      { phase: "Attack", timing: "15–180 minutes [r1]", description: "Trigeminal and parasympathetic activation with neuropeptide involvement, including CGRP [r5]." },
      { phase: "Remission", timing: "3 months or more in episodic form [r1]", description: "Attacks stop; susceptibility remains." }
    ],
    systems: [
      { system: "Autonomic nervous", effect: "Tearing, nasal congestion and eye redness on the painful side [r7]." },
      { system: "Sleep", effect: "Night attacks disrupt sleep [r6]." },
      { system: "Psychological", effect: "Higher lifetime suicidal ideation than matched controls (47% versus 27%) [r8]." },
      { system: "Work and social", effect: "Quality of life is markedly reduced [r9]." }
    ]
  },

  grading: {
    system: "ICHD-3 form (as quoted in a review) [r1]",
    grades: [
      { grade: "Episodic", description: "Bouts with remissions of 3 months or more [r1].", prognosis: "Bouts recur unpredictably over years." },
      { grade: "Chronic", description: "No remission, or remissions under 3 months [r1].", prognosis: "Needs ongoing specialist care." }
    ]
  },

  timeframes: {
    summary: "Single attacks are short; bouts last weeks to months, then remit in episodic disease.",
    healing: [
      { phase: "Attack", startDay: 0, endDay: 1, description: "15–180 minutes [r1]." },
      { phase: "Cluster bout", startDay: 0, endDay: 90, description: "Attacks recur; length varies between people (clinical convention)." },
      { phase: "Remission", startDay: 90, endDay: 365, description: "Pain-free for 3 months or more in episodic disease [r1]." }
    ],
    milestones: [
      { label: "Medical review and acute treatment plan", day: 1 },
      { label: "Preventive treatment started in a bout", day: 7, note: "Timing is set by the doctor (clinical convention)." },
      { label: "Return to usual training after a bout", day: 90, note: "Depends on bout length." }
    ],
    returnToSport: "Exercise between bouts as normal. During a bout, train at times and intensities that do not seem to provoke attacks and carry the acute plan. Return to sport (RTS) and driving decisions follow medical advice and local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Severe or very severe one-sided orbital, supraorbital or temporal pain [r1]", "Restlessness or agitation during attacks [r1]", "Attacks at regular times, often at night [r6]", "Bouts with pain-free gaps [r1]"],
    signs: ["Tearing and red eye on the painful side [r7]", "Blocked or running nostril on the same side [r7]", "Pacing or rocking rather than lying still (clinical observation)", "Normal neurological examination between attacks, although a drooping lid can persist in some"]
  },

  assessment: {
    subjective: ["Attack side, location, length, number per day, time of day and season", "Autonomic signs and restlessness, which help separate it from migraine [r7]", "Bout and remission history", "Current treatments, oxygen access, heart disease and triptan use", "Mood and suicidal thoughts: ask directly [r8]", "Red flags: new or changed pattern, neurological signs, age [r10]"],
    observation: ["Restlessness, facial flushing, eyelid droop, tearing, nasal discharge", "Signs of poor sleep or distress"],
    palpation: ["Neck and pericranial tenderness if neck pain is reported; note that it does not explain the attacks", "Temporal artery tenderness in an older person with new headache needs urgent medical review"],
    rangeOfMotion: ["Cervical range screen if neck symptoms persist between attacks", "Jaw movement if facial pain suggests a dental or jaw source"],
    strength: ["Neck and shoulder girdle endurance if deconditioned", "General strength screen between bouts"],
    neuro: ["Cranial nerves including pupils, eyelids and facial sensation", "Persistent pupil or eyelid change, or any limb sign, needs medical review"],
    functional: ["Sleep and activity diary", "Exercise tolerance with effort ratings between bouts", "Work and driving function"],
    specialTests: [
      { name: "Attack diary", purpose: "Show the time-locked, one-sided, short pattern", procedure: "Record start and stop times, side, symptoms and treatment for each attack.", positive: "Pattern consistent with ICHD-3 duration and frequency [r1].", refs: ["r1"] },
      { name: "Observation of an attack or a video", purpose: "Confirm autonomic signs and restlessness", procedure: "If safe and consented, note eye, nose and behaviour during an attack.", positive: "Same-side autonomic signs with agitation [r7].", refs: ["r7"] }
    ],
    clinicalRules: [ { name: "SNNOOP10", description: "Screen for secondary causes: the list includes painful eye with autonomic features [r10]." } ],
    outcomeMeasures: [ { name: "Attack diary", use: "Attacks per day and treatment response" }, { name: "Patient Health Questionnaire-9 (PHQ-9)", use: "Depression and self-harm thoughts screen" }, { name: "Headache Impact Test (HIT-6)", use: "Impact on life" } ],
    imaging: [ { modality: "MRI brain (with pituitary views where advised)", indication: "Usually requested by the neurologist at diagnosis because secondary causes can mimic it (clinical convention)", findings: "Normal in primary cluster headache" } ]
  },

  differentials: [
    { name: "Migraine", id: "migraine", distinguishing: "Longer (4–72 hours), aggravated by activity, the person prefers to lie still [r7]." },
    { name: "Paroxysmal hemicrania and hemicrania continua", distinguishing: "Related disorders that respond to indometacin [r4]." },
    { name: "Trigeminal neuralgia", id: "trigeminal-neuralgia", distinguishing: "Brief electric shocks triggered by touch or chewing." },
    { name: "Acute angle-closure glaucoma", distinguishing: "Painful red eye with blurred vision and haloes: emergency eye assessment." },
    { name: "Giant cell arteritis", distinguishing: "New headache in an older person with scalp tenderness, jaw claudication or visual loss: same-day review." },
    { name: "Cervical artery dissection", id: "cervical-arterial-dysfunction", distinguishing: "New one-sided head or neck pain with drooping lid or small pupil: emergency assessment." },
    { name: "Occipital neuralgia", id: "occipital-neuralgia", distinguishing: "Shooting pain from the back of the head without the eye autonomic pattern." }
  ],
  redFlags: [
    "Suicidal thoughts or plans: stay with the person and arrange immediate mental health or emergency help [r8,r9].",
    "First-ever attack, or a changed pattern: urgent medical review to exclude a secondary cause [r10].",
    "Thunderclap headache, new weakness, speech or vision loss: call an ambulance [r10].",
    "New or unusual head or neck pain, with or without a drooping lid or small pupil: call an ambulance for possible arterial dissection, which can present with pain alone [r15]. A drooping lid that persists after a cluster attack still needs medical assessment the first time.",
    "Chest pain or collapse, including after sumatriptan: call an ambulance.", "Fainting, new breathlessness, or a very slow or irregular pulse on verapamil: urgent medical care and ECG [r12].", "New headache after about age 50, scalp tenderness, jaw pain on chewing or any visual loss: same-day medical review for giant cell arteritis or eye emergency."
  ],

  management: {
    principles: "Medical treatment does the work: a fast acute plan, a preventive for the bout, and sometimes a short bridging course. Physiotherapy supports sleep, activity, mood screening and safety, and avoids treating the neck as the cause. Exercise has no demonstrated effect on attacks.",
    medical: [
      { name: "100% high-flow oxygen", description: "At least 12 L/min for 15 minutes (guideline, strong) [r3], usually through a non-rebreathing mask (clinical convention). In a randomised crossover trial, 78% of attacks were pain-free or adequately relieved at 15 minutes with oxygen versus 20% with air [r11]. It is prescribed, with a home fire and smoking risk assessment [r14]. People at risk of carbon dioxide retention, such as some with COPD, need a doctor to decide whether and how it can be used (clinical convention).", evidence: "strong", recommendation: "recommended", refs: ["r3","r11","r14"] },
      { name: "Subcutaneous sumatriptan", description: "Strongly recommended for acute attacks [r3]. Triptans are contraindicated with cardiovascular or cerebrovascular disease and uncontrolled high blood pressure [r7]. Attacks can recur many times a day, so the prescriber's 24-hour limit matters.", evidence: "strong", recommendation: "recommended", refs: ["r3","r7"] },
      { name: "Verapamil for prevention", description: "Recommended, at doses set by the doctor, which are often high [r3]. It needs an ECG before starting [r13]. In an audit of 108 people with cluster headache who had ECGs on verapamil, 19% had rhythm abnormalities, mostly first-degree heart block, and 36% had a heart rate below 60; the authors advise ECG monitoring during treatment [r12]. It is not used with significant heart block, sick sinus syndrome without a pacemaker or severe left ventricular impairment (product information; check the local label).", evidence: "moderate", recommendation: "recommended", refs: ["r3","r12","r13"] },
      { name: "Corticosteroids and greater occipital nerve block", description: "Short courses or injections used to control a bout [r3]. High-dose corticosteroids can raise blood glucose and affect mood and sleep (clinical convention).", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Other preventives and neuromodulation", description: "Lithium, topiramate, galcanezumab for episodic disease only, and non-invasive vagus nerve stimulation for episodic disease [r3]. Galcanezumab availability differs between countries [r5]. Dehydration and NSAIDs can raise lithium levels, so tell the prescriber about hard training, heat or vomiting (clinical convention).", evidence: "limited", recommendation: "consider", refs: ["r3","r5"] },
      { name: "Psychological care", description: "Approaches such as acceptance and commitment therapy may help with distress; evidence specific to cluster headache is limited [r9].", evidence: "very-limited", recommendation: "consider", refs: ["r9"] }
    ],
    physio: [
      { name: "Recognition and referral", description: "Ask about time-locked one-sided attacks with autonomic signs, because diagnosis is often delayed by years [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Education, sleep routine and safety planning", description: "Help the person follow the medical plan, record attacks, keep regular sleep, avoid known triggers such as alcohol during bouts, and plan oxygen use.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Maintaining general exercise and strength", description: "For general health and mood. No study was found showing that exercise changes cluster attacks.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Manual therapy, dry needling or exercise to treat the attacks", description: "Clinical opinion: no evidence was found that these change cluster attacks, and they must not delay oxygen or medicine.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: ["This is a recognised disorder with effective acute and preventive treatments.", "Have your treatment to hand during a bout and follow your doctor's plan.", "Oxygen and smoking or flames do not mix: keep well away from ignition [r14].", "Report fainting, unusual breathlessness, ankle swelling or a very slow or irregular pulse if you take verapamil.", "If you have thoughts of harming yourself, seek help immediately."]
  },

  rehab: {
    overview: "There is no evidence-based physiotherapy programme for cluster headache. The stages below keep fitness and function across a bout and remission. All dosages are typical clinical ranges.",
    stages: [
      { name: "Active bout: keep safe and moving", timeframe: "During the bout", goals: ["Secure medical plan", "Keep light activity", "Screen mood"], precautions: ["Stop exercise if an attack starts and use the acute plan", "Check heart medicines before harder effort"],
        exercises: [
          { name: "Easy walking", dosage: "20–30 minutes most days, outside usual attack times", cues: "Carry phone and plan", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Relaxed breathing between attacks", dosage: "5 minutes, twice a day", cues: "Not a replacement for oxygen", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Gentle neck and shoulder movement", dosage: "10 repetitions each, daily", cues: "Comfort only", figure: { pose: "ex-scaption", view: "lateral" } }
        ],
        progressionCriteria: ["Attacks controlled under the medical plan", "No new red flags"] },
      { name: "Rebuild after the bout", timeframe: "First weeks of remission", goals: ["Restore aerobic fitness and strength", "Restore sleep pattern"], precautions: ["Increase load gradually"],
        exercises: [
          { name: "Cycling or brisk walking", dosage: "30 minutes, 3–5 times a week, moderate effort", cues: "Talk test", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Squat", dosage: "3 × 8–12, twice a week", cues: "Breathe through each repetition", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Band row", dosage: "3 × 10–12, twice a week", cues: "Relaxed neck", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Back to usual daily activity", "Exercise tolerated without symptoms"] },
      { name: "Remission and preparedness", timeframe: "Long term", goals: ["Maintain fitness", "Be ready for the next bout"], precautions: ["Review medicines and plan before the usual bout season"],
        exercises: [
          { name: "Preferred sport", dosage: "150 minutes moderate activity a week (general public health convention)", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Whole-body strength", dosage: "2 sessions a week", figure: { pose: "ex-lunge", view: "lateral" } },
          { name: "Balance and mobility", dosage: "10 minutes, twice a week", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Stable self-management", "Knows who to contact when a bout starts"] }
    ]
  },

  returnToSport: { criteria: ["Attacks controlled or in remission", "No medicine side effects limiting safety, such as dizziness or slow pulse", "Medical clearance if heart disease or verapamil is involved"], tests: [] },
  prognosis: "The disorder is long term, with bouts and remissions. Some people have the chronic form with little or no remission [r1]. Diagnosis has become faster in recent decades [r1], and several treatments are effective [r3].",
  prevention: ["Preventive medicine started early in a bout under medical advice [r3]", "Avoid known personal triggers during a bout, such as alcohol (clinical convention)", "Plan ahead for the usual season of bouts [r6]"],
  clinicalPearls: ["A migraine patient lies still; a cluster patient cannot sit still.", "Ask about attack time: the same hour each night is a strong clue [r6].", "Always ask directly about suicidal thoughts [r8].", "Neck findings do not make this a neck headache."],
  related: ["migraine", "trigeminal-neuralgia", "occipital-neuralgia", "tension-type-headache"],

  safety: {
    beforeTreatment: ["Confirm a medical diagnosis and a current acute plan", "Ask about attacks in the past 24 hours, medicines and heart history", "Screen mood and self-harm risk [r8]", "If on verapamil: confirm ECG follow-up is up to date [r12] and check pulse and blood pressure (clinical convention; follow local policy)"],
    stopCriteria: ["An attack starts: stop and let the person use their acute treatment", "Chest pain or collapse: call an ambulance. Fainting or a new slow or irregular pulse: stop and arrange urgent medical care", "New neurological sign or thunderclap headache: call an ambulance", "Expressed intent to self-harm: do not leave the person alone; get emergency help"],
    precautions: ["High-flow oxygen: only as prescribed; no smoking or naked flames [r14]; people at risk of carbon dioxide retention need specific medical advice (clinical convention)", "No manual therapy as attack treatment", "Triptans are contraindicated in vascular disease [r7]"]
  },

  references: [
    {"id": "r1", "citation": "Van Obberghen EK, Fabre R, Lanteri-Minet M. Cluster headache diagnostic delay and its predictors: a systematic review with a meta-analysis. J Headache Pain. 2025;26(1):71.", "pmid": "40205372", "doi": "10.1186/s10194-025-02001-7", "type": "meta-analysis", "year": 2025},
    {"id": "r2", "citation": "Fischera M, Marziniak M, Gralow I, et al. The incidence and prevalence of cluster headache: a meta-analysis of population-based studies. Cephalalgia. 2008;28(6):614-618.", "pmid": "18422717", "doi": "10.1111/j.1468-2982.2008.01592.x", "type": "meta-analysis", "year": 2008},
    {"id": "r3", "citation": "May A, Evers S, Goadsby PJ, et al. European Academy of Neurology guidelines on the treatment of cluster headache. Eur J Neurol. 2023;30(10):2955-2979.", "pmid": "37515405", "doi": "10.1111/ene.15956", "type": "clinical-practice-guideline", "year": 2023},
    {"id": "r4", "citation": "Burish M. Cluster headache and other trigeminal autonomic cephalalgias. Continuum (Minneap Minn). 2018;24(4, Headache):1137-1156.", "pmid": "30074553", "doi": "10.1212/CON.0000000000000625", "type": "narrative-review", "year": 2018},
    {"id": "r5", "citation": "Petersen AS, Lund N, Goadsby PJ, et al. Recent advances in diagnosing, managing, and understanding the pathophysiology of cluster headache. Lancet Neurol. 2024;23(7):712-724.", "pmid": "38876749", "doi": "10.1016/S1474-4422(24)00143-1", "type": "narrative-review", "year": 2024},
    {"id": "r6", "citation": "Benkli B, Kim SY, Koike N, et al. Circadian features of cluster headache and migraine: a systematic review, meta-analysis, and genetic analysis. Neurology. 2023;100(22):e2224-e2236.", "pmid": "36990725", "doi": "10.1212/WNL.0000000000207240", "type": "meta-analysis", "year": 2023},
    {"id": "r7", "citation": "Eigenbrodt AK, Ashina H, Khan S, et al. Diagnosis and management of migraine in ten steps. Nat Rev Neurol. 2021;17(8):501-514.", "pmid": "34145431", "doi": "10.1038/s41582-021-00509-5", "type": "consensus-statement", "year": 2021},
    {"id": "r8", "citation": "Koo BB, Bayoumi A, Albanna A, et al. Demoralization predicts suicidality in patients with cluster headache. J Headache Pain. 2021;22(1):28.", "pmid": "33879041", "doi": "10.1186/s10194-021-01241-7", "type": "case-control", "year": 2021},
    {"id": "r9", "citation": "Grinberg AS, Best RD, Min KM, et al. Cluster headache: clinical characteristics and opportunities to enhance quality of life. Curr Pain Headache Rep. 2021;25(10):65.", "pmid": "34668084", "doi": "10.1007/s11916-021-00979-8", "type": "narrative-review", "year": 2021},
    {"id": "r10", "citation": "Do TP, Remmers A, Schytz HW, et al. Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list. Neurology. 2019;92(3):134-144.", "pmid": "30587518", "doi": "10.1212/WNL.0000000000006697", "type": "narrative-review", "year": 2019},
    {"id": "r11", "citation": "Cohen AS, Burns B, Goadsby PJ. High-flow oxygen for treatment of cluster headache: a randomized trial. JAMA. 2009;302(22):2451-2457.", "pmid": "19996400", "doi": "10.1001/jama.2009.1855", "type": "rct", "year": 2009},
    {"id": "r12", "citation": "Cohen AS, Matharu MS, Goadsby PJ. Electrocardiographic abnormalities in patients with cluster headache on verapamil therapy. Neurology. 2007;69(7):668-675.", "pmid": "17698788", "doi": "10.1212/01.wnl.0000267319.18123.d3", "type": "cohort", "year": 2007},
    {"id": "r13", "citation": "Koppen H, Stolwijk J, Wilms EB, et al. Cardiac monitoring of high-dose verapamil in cluster headache: an international Delphi study. Cephalalgia. 2016;36(14):1385-1388.", "pmid": "26868817", "doi": "10.1177/0333102416631968", "type": "consensus-statement", "year": 2016},
    {"id": "r14", "citation": "Suntharalingam J, Wilkinson T, Annandale J, et al. British Thoracic Society quality standards for home oxygen use in adults. BMJ Open Respir Res. 2017;4(1):e000223.", "pmid": "29018527", "doi": "10.1136/bmjresp-2017-000223", "type": "clinical-practice-guideline", "year": 2017},
    {"id": "r15", "citation": "Arnold M, Cumurciuc R, Stapf C, et al. Pain as the only symptom of cervical artery dissection. J Neurol Neurosurg Psychiatry. 2006;77(9):1021-1024.", "pmid": "16820416", "doi": "10.1136/jnnp.2006.094359", "type": "cohort", "year": 2006}
  ],

  animation: {
    title: "What a cluster attack looks like",
    phases: [
      { type: "moi", label: "Attack", duration: 6.5, view: "lateral", environment: "home",
        keyframes: [
          { t: 0, pose: "sit", root: { x: -40 } },
          { t: 1.6, pose: "sit-head-hold", root: { x: -40 }, ease: "in" },
          { t: 3.2, pose: "head-hold", root: { x: -20 } },
          { t: 4.4, pose: "walk-heel-strike", root: { x: 20 } },
          { t: 5.4, pose: "walk-push-off", root: { x: 45 } },
          { t: 6.5, pose: "head-hold", root: { x: 50 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.4, 6.5], at: "head" }],
        captions: [
          { t: 0, text: "In the late evening, a person in a bout sits quietly at home." },
          { t: 1.6, text: "Severe pain builds fast around one eye; it waters and the nose runs on that side." },
          { t: 3.6, text: "They cannot sit still and pace the room." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Looking at the nerve pathways behind the eye." }] },
      { type: "closeup", label: "Nerve reflex", duration: 9, scene: "head-trigeminal",
        actions: [
          { t: 0, do: "highlight", target: "ophthalmicNerve" },
          { t: 0.3, do: "irritate", target: "ophthalmicNerve" },
          { t: 0.6, do: "label", target: "ophthalmicNerve", text: "Trigeminal pain signal" },
          { t: 2, do: "pain", at: "orbit" },
          { t: 3.4, do: "highlight", target: "brainstem" },
          { t: 3.6, do: "label", target: "brainstem", text: "Reflex in the brainstem" },
          { t: 5.4, do: "highlight", target: "eye" },
          { t: 5.6, do: "label", target: "eye", text: "Tearing and redness" },
          { t: 7, do: "dilate", target: "meningealArtery" }
        ],
        captions: [
          { t: 0, text: "The first branch of the trigeminal nerve carries intense pain from around the eye." },
          { t: 3.4, text: "A reflex in the brainstem switches on autonomic nerves on the same side." },
          { t: 5.4, text: "The result is tearing, a red eye and a blocked or running nose." },
          { t: 7, text: "Vessels and neuropeptides take part; the daily rhythm points to the hypothalamus." }
        ] },
      { type: "micro", label: "Nerve endings", duration: 8, tissue: "trigeminovascular",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.8, stage: "cgrp-release" }, { t: 3.6, stage: "vessel-dilatation" }, { t: 5.2, stage: "sensitisation" }, { t: 6.6, stage: "recovery" }],
        captions: [
          { t: 0, text: "Trigeminal endings lie beside blood vessels." },
          { t: 1.8, text: "During attacks, neuropeptides such as CGRP are released." },
          { t: 3.6, text: "Vessels may widen as part of the response." },
          { t: 5.2, text: "Pain pathways are highly active." },
          { t: 6.6, text: "Oxygen and medicines shorten attacks; preventives reduce how often they happen." }
        ] }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N6" }
};
