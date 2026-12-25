export default {
  id: "vestibular-neuritis",
  name: "Vestibular neuritis and labyrinthitis",
  shortName: "Vestibular neuritis",
  aka: ["vestibular neuronitis", "acute unilateral vestibulopathy", "AUVP", "labyrinthitis", "inner ear infection", "viral vertigo"],
  region: "vestibular",
  tissues: ["vestibular", "nerve"],
  onset: "acute",
  mechanismType: ["infective", "vascular"],
  populations: ["adults, most often aged 30–60 years", "children (less often)", "people recovering with lasting dizziness or imbalance"],
  sports: [],
  urgency: "emergency",
  summary: "Sudden, continuous vertigo from loss of vestibular function on one side, lasting days. Stroke must be excluded first. Early exercise helps the brain compensate.",
  keyFacts: [
    { label: "Typical recovery", value: "Severe vertigo lasts at least 24 hours and then slowly eases [r1]; balance and gaze symptoms can persist and improve with rehabilitation [r2]" },
    { label: "Key test", value: "Spontaneous, direction-fixed, horizontal-torsional nystagmus with a reduced vestibulo-ocular reflex on the affected side [r1]" },
    { label: "Peak age", value: "Usual onset 30–60 years, with no significant sex difference [r1]" },
    { label: "Incidence", value: "Annual incidence of 3.5 to 15.5 per 100,000 has been reported, though high-quality studies are lacking [r1]" },
    { label: "Imaging", value: "Not first-line if a HINTS-trained clinician finds a clearly peripheral pattern; MRI confirms when it is central or unclear [r3]" }
  ],
  overview: "Vestibular neuritis, also called acute unilateral vestibulopathy, is an acute loss of balance-organ function on one side without central neurological or hearing signs. It causes continuous spinning or non-spinning vertigo with unsteadiness, nausea or vomiting and sometimes bouncing vision (oscillopsia) [r1]. Labyrinthitis is used for inflammation that also involves hearing, typically with hearing loss or tinnitus (clinical convention); those features are not part of vestibular neuritis [r1].\n\nThe most important job at first presentation is to exclude a posterior circulation stroke, which can look identical. This page is marked emergency for that reason, not because neuritis itself is usually dangerous. A clinician trained in the HINTS eye examination can use it in people with continuous vertigo and nystagmus [r3,r4]. It is inaccurate in untrained hands [r3], so a physiotherapist without this training should not use it to rule out stroke.\n\nPhysiotherapy is central to recovery. A clinical practice guideline found strong evidence that vestibular rehabilitation reduces symptoms and improves gaze, balance and function in people with vestibular hypofunction [r2]. It starts early, often on the ward or from the emergency department, and continues at home.",

  epidemiology: {
    text: "No high-quality modern epidemiological studies exist. An annual incidence of 3.5 to 15.5 per 100,000 has been reported, and in a large series of more than 36,000 patients it was the sixth most common cause of vertigo or dizziness and the third most common peripheral vestibular disorder [r1]. Onset is usually between 30 and 60 years, with no significant sex difference, and reported recurrence ranges from 1.9% to 10.7% [r1].",
    riskFactors: {
      intrinsic: [
        "Latent herpes simplex virus type 1 reactivation is the most likely cause; genetic variants linked to HSV-1 replication have been reported [r1]",
        "Factors that temporarily impair immunity are assumed to allow reactivation [r1]",
        "Age 30–60 years [r1]"
      ],
      extrinsic: [
        "A recent viral illness is often reported (clinical convention)",
        "No proven modifiable risk factor"
      ]
    }
  },

  mechanism: {
    summary: "The leading explanation is reactivation of latent herpes simplex virus 1 in the vestibular ganglion, causing inflammation and swelling of the vestibular nerve, with other causes possible [r1]. Signals from one ear drop suddenly, so the brain reads an imbalance between sides as constant rotation.",
    sequence: [
      "Latent virus reactivates, often with no clear trigger [r1].",
      "The vestibular nerve becomes inflamed and swollen [r1].",
      "Firing from the affected side falls while the other side stays normal.",
      "Continuous vertigo, nystagmus beating away from the affected ear, nausea and unsteadiness start over hours [r1].",
      "Severe symptoms last at least a day and then gradually ease [r1].",
      "The brain compensates, helped by movement; vestibular function may recover fully, partly or not at all."
    ],
    variants: [
      { name: "Superior (most common)", description: "Affects the horizontal and anterior canal pathways; horizontal-torsional nystagmus [r1]." },
      { name: "Inferior (rare)", description: "Posterior canal pathway; vertical-torsional nystagmus, often mistaken for a central cause [r1]." },
      { name: "Total", description: "Both divisions of the vestibular nerve; mostly horizontal-torsional nystagmus [r1]." },
      { name: "Labyrinthitis", description: "Inflammation of the labyrinth with hearing loss or tinnitus, sometimes ear pain [r1]; needs urgent medical and ear review." }
    ]
  },

  anatomy: {
    text: "Each inner ear has three semicircular canals that sense rotation and two otolith organs (utricle and saccule) that sense tilt and straight-line movement. The vestibular nerve has a superior division (horizontal and anterior canals and the utricle) and an inferior division (posterior canal and saccule). The vestibulo-ocular reflex (VOR) uses these signals to hold the eyes on a target while the head moves.",
    structures: [
      { name: "Semicircular canals", role: "Detect head rotation and drive the vestibulo-ocular reflex" },
      { name: "Utricle and saccule", role: "Detect head tilt and linear acceleration" },
      { name: "Vestibular nerve and ganglion", role: "Carry balance signals to the brainstem" },
      { name: "Cochlea", role: "Hearing; involved in labyrinthitis" },
      { name: "Vestibular nuclei and cerebellum", role: "Combine the two ears with vision and body position sense and adapt after loss" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Evidence for a viral cause includes inflammatory degeneration of the vestibular nerve in a post-mortem study and HSV-1 transcripts in vestibular ganglia [r1]. Inflammation and oedema are thought to damage nerve function secondarily [r1].\n\nThe sudden imbalance causes static effects (nystagmus, tilt, nausea) that settle over days, and dynamic effects (poor gaze stability and balance during head movement) that need movement to adapt [r2].",
    structures: [
      { name: "Vestibular nerve", effect: "Reduced or absent signalling on one side [r1]" },
      { name: "Vestibulo-ocular reflex", effect: "Reduced gain toward the affected side with catch-up saccades on head impulse [r1]" },
      { name: "Posterior canal and otoconia", effect: "BPPV of the posterior canal can follow [r1]" }
    ],
    muscles: [
      { name: "Eye muscles", effect: "Nystagmus and poor gaze hold during head movement" },
      { name: "Postural muscles", effect: "Falls or veering toward the affected side; stiffening strategy" },
      { name: "Neck muscles", effect: "Guarding to avoid head movement, which can cause pain" },
      { name: "General", effect: "Deconditioning with bed rest, especially in older people" }
    ],
    cellular: [
      { phase: "Viral reactivation and inflammation", timing: "First days", description: "Nerve swelling and injury [r1]" },
      { phase: "Static compensation", timing: "Days to weeks", description: "Brainstem activity rebalances and nystagmus settles" },
      { phase: "Dynamic compensation", timing: "Weeks to months", description: "Adaptation and substitution, driven by head movement and balance practice [r2]" }
    ],
    systems: [
      { system: "Nervous", effect: "Central compensation by the brainstem and cerebellum" },
      { system: "Ocular motor", effect: "Oscillopsia and blurred vision with head movement [r1]" },
      { system: "Autonomic", effect: "Nausea, vomiting and dehydration" },
      { system: "Psychological", effect: "Anxiety and fear of movement, which can progress to persistent dizziness" },
      { system: "Musculoskeletal", effect: "Loss of fitness and neck stiffness from reduced activity" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "An acute phase of days followed by compensation over weeks to months. Day ranges are planning guides, not evidence-based limits.",
    healing: [
      { phase: "Acute vertigo", startDay: 0, endDay: 3, description: "Continuous vertigo lasting at least 24 hours [r1], with nausea and unsteadiness" },
      { phase: "Early compensation", startDay: 3, endDay: 21, description: "Nystagmus settles; start gaze and balance exercise early [r5]" },
      { phase: "Dynamic compensation", startDay: 14, endDay: 90, description: "Progressive head movement, walking and complex tasks [r2]" },
      { phase: "Long-term", startDay: 90, endDay: 365, description: "Some people have persisting dizziness; one trial followed benefits to 12 months [r6]" }
    ],
    milestones: [
      { label: "Sitting and walking with help", day: 2, note: "Clinical convention; earlier if safe" },
      { label: "Walking independently indoors", day: 7, note: "Typical clinical range" },
      { label: "Review of gaze stability and gait", day: 42, note: "Guideline suggests at least 4–6 weeks of balance work in chronic cases [r2]" }
    ],
    returnToSport: "Return to work, driving and sport when head movement no longer causes blurred vision or imbalance for the task. Do not drive with vertigo; follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: [
      "Acute, sustained spinning or non-spinning vertigo, worse with any head movement [r1]",
      "Unsteadiness, nausea and vomiting [r1]",
      "Oscillopsia: the world bounces or blurs with head movement [r1]",
      "No new hearing loss, tinnitus or ear pain in vestibular neuritis [r1]"
    ],
    signs: [
      "Spontaneous horizontal-torsional nystagmus, direction-fixed, beating away from the affected side, stronger when fixation is removed [r1]",
      "Positive (abnormal) head impulse test toward the affected side [r1]",
      "Unsteady gait with veering toward the affected side",
      "No central eye signs and no pronounced skew deviation [r1]"
    ]
  },

  assessment: {
    subjective: [
      "Onset time and whether vertigo has been continuous (less than 24 hours suggests another diagnosis) [r1]",
      "Earlier brief attacks, which point to other causes such as transient ischaemia or vestibular migraine [r1]",
      "Hearing change, tinnitus, ear pain or rash [r1]",
      "Headache, neck pain, double vision, weakness, numbness, speech or swallowing difficulty, and vascular risk factors [r1]",
      "Falls, hydration, vomiting, medicines (especially vestibular suppressants) and home set-up"
    ],
    observation: [
      "Level of distress, posture in bed, eye movements at rest",
      "Gait: whether the person can stand and walk at all, and direction of veering",
      "Skin around the ear and mouth for vesicles (herpes zoster) [r1]"
    ],
    palpation: [
      "Neck and upper trapezius tone and tenderness, especially after several days of guarding",
      "Mastoid tenderness or swelling, which needs urgent ear review"
    ],
    rangeOfMotion: [
      "Cervical rotation and flexion–extension before head impulse or positional tests",
      "General range screen in older inpatients"
    ],
    strength: [
      "Limb power screen to exclude focal weakness",
      "Sit-to-stand ability and lower limb strength in older or frail people"
    ],
    neuro: [
      "Full neurological examination including cranial nerves, coordination and sensation [r1]",
      "HINTS examination by a trained clinician when nystagmus is present, plus a finger-rub hearing check [r3]",
      "Severity of gait unsteadiness helps screen for stroke when there is no nystagmus [r3]"
    ],
    functional: [
      "Bed mobility, sitting balance, transfers and walking with the least support needed",
      "Dynamic visual acuity and gaze stability with head movement",
      "Functional Gait Assessment once able to walk",
      "Static balance on firm and foam surfaces"
    ],
    specialTests: [
      { name: "HINTS (head impulse, nystagmus, test of skew)", purpose: "Separate stroke from peripheral loss in acute continuous vertigo with nystagmus", procedure: "Only for continuous vertigo with spontaneous nystagmus. A trained clinician performs a head impulse test, checks nystagmus in left and right gaze and performs alternate cover testing.", positive: "Any one of: normal head impulse, direction-changing nystagmus or skew deviation suggests stroke [r4]. An abnormal head impulse alone does not exclude stroke. Accuracy figures come from one study of 101 patients with at least one stroke risk factor, examined by specialists [r4]; it is not reproduced by untrained examiners [r3].", sensitivity: "100% for stroke in high-risk acute vestibular syndrome (specialist examiners)", specificity: "96%", refs: ["r4", "r3"] },
      { name: "Bedside head impulse test", purpose: "Detect reduced vestibulo-ocular reflex", procedure: "Quick, small-amplitude head turn while the person fixes on your nose. Screen the neck first.", positive: "A catch-up saccade after turning toward the affected side. Sensitivity and specificity of the bedside version are low [r1].", refs: ["r1"] },
      { name: "Video head impulse test or caloric testing", purpose: "Document one-sided vestibular loss", procedure: "Performed by trained staff in a vestibular laboratory.", positive: "Reduced VOR gain or caloric response on the affected side [r1].", refs: ["r1"] },
      { name: "Dix-Hallpike", purpose: "Detect BPPV that can follow neuritis", procedure: "Head-hanging position with the head turned 45°.", positive: "Brief torsional, upbeating nystagmus with vertigo.", refs: [] }
    ],
    clinicalRules: [
      { name: "Bárány Society criteria for acute unilateral vestibulopathy", description: "Acute or subacute sustained vertigo for at least 24 hours, peripheral-pattern spontaneous nystagmus, reduced VOR on the side opposite the fast phase, no acute central, ear or hearing features, and no better explanation [r1]." },
      { name: "GRACE-3 emergency guideline", description: "Use HINTS (if trained) and finger rub in people with nystagmus; do not use CT to exclude stroke; MRI confirms when HINTS is central or equivocal [r3]." }
    ],
    outcomeMeasures: [
      { name: "Dizziness Handicap Inventory", use: "Patient-reported disability over weeks to months" },
      { name: "Functional Gait Assessment or Dynamic Gait Index", use: "Walking balance and falls risk" },
      { name: "Dynamic visual acuity", use: "Gaze stability during head movement" },
      { name: "Symptom rating 0–10 during head movement", use: "Used as a primary outcome in an early rehabilitation trial [r6]" }
    ],
    imaging: [
      { modality: "MRI brain", indication: "Central or equivocal eye findings, new neurological signs, or high vascular risk with atypical features", findings: "Normal in neuritis. Early diffusion MRI can miss stroke: 12% false negative in one series, all under 48 hours [r4]" },
      { modality: "CT head", indication: "Not to exclude posterior circulation stroke [r3]", findings: "Often normal in early stroke" },
      { modality: "Audiometry", indication: "Any hearing symptom", findings: "Normal in neuritis; loss suggests labyrinthitis, Ménière's disease or anterior inferior cerebellar artery stroke [r1]" }
    ]
  },

  differentials: [
    { name: "Posterior circulation stroke", id: "ischaemic-stroke", distinguishing: "Central HINTS pattern, new neurological signs, severe inability to stand, vascular risk; may mimic neuritis exactly [r1,r4]." },
    { name: "Vestibular migraine", id: "vestibular-migraine", distinguishing: "Recurrent attacks with migraine history [r1]." },
    { name: "Ménière's disease", id: "menieres-disease", distinguishing: "Recurrent attacks lasting hours with one-sided hearing loss and tinnitus [r1]." },
    { name: "Benign paroxysmal positional vertigo", id: "bppv", distinguishing: "Seconds-long attacks triggered by position, not continuous vertigo." },
    { name: "Herpes zoster oticus and bacterial labyrinthitis", distinguishing: "Vesicles, ear pain, hearing loss, facial weakness or fever; urgent medical care [r1]." },
    { name: "Vestibular schwannoma", id: "vestibular-schwannoma", distinguishing: "Usually gradual one-sided hearing loss and tinnitus rather than a sudden severe attack." }
  ],
  redFlags: [
    "First episode of sudden, continuous vertigo not yet medically assessed: same-day emergency assessment for stroke, even without other neurological signs; call an ambulance. Stroke can mimic neuritis exactly [r4].",
    "New face, arm or leg weakness, numbness, speech or swallowing difficulty, double vision or severe inability to stand: call an ambulance or activate the rapid response team.",
    "Vertigo with new hearing loss: same-day medical review (possible labyrinthitis or stroke) [r1].",
    "New severe headache or neck pain: emergency assessment for haemorrhage or artery dissection.",
    "Ear pain, discharge, vesicles, facial weakness or fever and neck stiffness: urgent medical care.",
    "Direction-changing or purely vertical nystagmus, or skew deviation: treat as central [r1,r4]."
  ],

  management: {
    principles: "Exclude central causes, settle symptoms briefly, then get moving. Limit vestibular suppressants to the first few days because they are thought to slow compensation (clinical convention). Start supervised gaze and balance exercise as soon as safe, set a home program and progress it by symptom response.",
    medical: [
      { name: "Short-term anti-vertigo and anti-nausea medicines", description: "For severe early symptoms; drugs may reduce intensity and duration [r1]. Physio note: sedation increases falls risk. Stop early (convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Corticosteroids", description: "Evidence is mixed. Meta-analyses found better caloric recovery at some time points, but no clear benefit for symptoms or disability [r7,r8,r9]. An emergency guideline suggests considering a short course [r3]. Physio note: watch blood glucose and mood.", evidence: "conflicting", recommendation: "consider", refs: ["r3", "r7", "r8", "r9"] },
      { name: "Treatment of bacterial or zoster causes", description: "Urgent antimicrobial or antiviral treatment and ear specialist care when labyrinthitis is bacterial or zoster-related.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Vestibular rehabilitation", description: "Gaze stability, habituation, static and dynamic balance and walking, supervised with a home program. Guideline: offer it (strong evidence) [r2].", evidence: "strong", recommendation: "recommended", refs: ["r2"] },
      { name: "Early rehabilitation (within 2 weeks)", description: "A meta-analysis found early rehabilitation added to corticosteroids reduced DHI more than corticosteroids alone at 1 and 12 months [r5]. A 65-person trial found less dizziness at 3 and 12 months with supervised group rehabilitation [r6]. A small-trial meta-analysis found rehabilitation improved DHI sooner than corticosteroids, with no difference at 12 months [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r5", "r6", "r10"] },
      { name: "Gaze stability dose", description: "For acute or subacute one-sided loss: at least 3 times a day, at least 12 minutes a day in total (weak to moderate evidence) [r2].", evidence: "limited", recommendation: "recommended", refs: ["r2"] },
      { name: "Saccade or pursuit eye exercises without head movement", description: "The guideline advises against using them alone to improve gaze stability [r2].", evidence: "strong", recommendation: "not-recommended", refs: ["r2"] },
      { name: "Virtual reality or augmented feedback", description: "May be added to target specific activity limits [r2].", evidence: "moderate", recommendation: "consider", refs: ["r2"] },
      { name: "Prolonged bed rest", description: "Avoid once stroke is excluded and symptoms allow; inactivity delays compensation and causes deconditioning (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "The inner ear signal on one side has dropped; your brain can relearn with practice.",
      "Some dizziness during exercise is expected and should settle shortly afterwards.",
      "Move your head and walk a little more each day.",
      "Avoid driving, ladders and swimming alone until cleared.",
      "Return to emergency if new weakness, speech, vision, hearing or severe headache symptoms occur."
    ]
  },

  rehab: {
    overview: "Progress by symptom response and safety rather than by date. A common clinical convention is to allow mild symptoms during exercise that settle within about 15–30 minutes. Doses below are clinical conventions unless cited. In hospital, the first goal is safe mobility for discharge.",
    stages: [
      {
        name: "Ward and first days",
        timeframe: "Days 0–3",
        goals: ["Safe bed mobility and walking", "Start gaze fixation and gentle head movement", "Plan safe discharge"],
        precautions: ["Central causes excluded before vigorous head movement", "Assistance and walking aid as needed", "Anti-nausea cover timed with medical staff"],
        exercises: [
          { name: "Fixation in sitting", dosage: "Hold gaze on a target 30 s, several times a day (convention)", cues: "Sit supported; breathe", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Seated gaze stability", dosage: "3 × 30–60 s slow head turns, at least 3 times a day", cues: "Target stays clear", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Sit-to-stand", dosage: "2 × 5, 3 times a day", cues: "Fix eyes ahead; pause before walking", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Short walks with help", dosage: "Several times a day, building distance", cues: "Use frame or arm support", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Walks safely to bathroom with or without aid", "Vomiting settled and drinking", "No new neurological signs"]
      },
      {
        name: "Early compensation",
        timeframe: "Week 1–3",
        goals: ["Stable gaze with head movement", "Walk indoors and outdoors safely"],
        precautions: ["Use a corner or rail for balance work"],
        exercises: [
          { name: "Standing gaze stability", dosage: "Horizontal and vertical, at least 3 times a day, total at least 12 minutes daily [r2]", cues: "Speed up while the target stays in focus", figure: { pose: "ex-gaze-stability", view: "lateral" } },
          { name: "Feet-together then tandem stance", dosage: "4 × 30 s, twice daily", cues: "Progress to eyes closed or head turns", figure: { pose: "ex-tandem-stand", view: "lateral", props: ["wall"] } },
          { name: "Walking with head turns", dosage: "4 × 10 m, 2–3 times a day", cues: "Stay on a straight line", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Daily walk", dosage: "Build from 10 to 30 minutes", cues: "Start in familiar, quiet places", figure: { pose: "walk-push-off", view: "lateral" } }
        ],
        progressionCriteria: ["Tandem stance 30 s", "Walks with head turns without stumbling", "Gaze target stays clear at moderate head speed"]
      },
      {
        name: "Dynamic balance and return",
        timeframe: "Weeks 3–12",
        goals: ["Tolerate busy places and complex movement", "Return to work, driving advice and sport"],
        precautions: [],
        exercises: [
          { name: "Gaze stability while walking", dosage: "3 × 1 minute, daily", cues: "Fix a wall target and turn the head", figure: { pose: "ex-tandem-walk", view: "lateral" } },
          { name: "Stepping over and around obstacles", dosage: "3 × 10 passes", cues: "Add a counting or carrying task", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Aerobic exercise", dosage: "20–40 minutes, 3–5 days a week, RPE 4–6 of 10", cues: "Cycle first if walking is limited", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sport or work drills", dosage: "2–3 sessions a week, graded", cues: "Turning, catching and uneven ground", figure: { pose: "ex-march", view: "lateral" } }
        ],
        progressionCriteria: ["Own goals met", "Gait score in the normal range for age", "Symptoms no longer limit daily activity, or progress has plateaued [r2]"]
      }
    ]
  },

  returnToSport: {
    criteria: ["No vertigo at rest and stable gaze at the head speeds the activity needs", "Balance adequate for the risk, such as heights or water", "Medical clearance for driving-dependent or safety-critical work"],
    tests: ["Dynamic visual acuity", "Functional Gait Assessment", "Task-specific turning and landing drills"]
  },
  prognosis: "Most people improve substantially over weeks, but recovery of the nerve varies and some have lasting dizziness or imbalance that benefits from rehabilitation [r2]. Reported recurrence is between 1.9% and 10.7% [r1]. Posterior canal BPPV can follow; in one study, 13 of 104 patients with BPPV had a history of this condition [r1].",
  prevention: [
    "No proven way to prevent the first episode",
    "Early movement and rehabilitation may reduce ongoing disability [r5,r6]",
    "Falls prevention at home during the acute phase"
  ],
  clinicalPearls: [
    "A normal head impulse test in a person with continuous vertigo and nystagmus is worrying, not reassuring [r4].",
    "Nystagmus in neuritis does not change direction with gaze [r1].",
    "New positional vertigo weeks later? Test for BPPV [r1].",
    "Ask about sedative medicines if progress stalls (clinical convention)."
  ],
  related: ["vestibular-migraine", "bppv", "persistent-postural-perceptual-dizziness", "menieres-disease", "bilateral-vestibulopathy"],

  safety: {
    beforeTreatment: [
      "Confirm that a medical assessment has excluded stroke, and check the latest eye and neurological findings; if not assessed, arrange emergency care instead of treating [r3,r4]",
      "Vital signs, level of consciousness, hydration, vomiting and blood glucose (convention)",
      "Sedating medicines given and timing, falls history, lines and drips",
      "Neck screen before head impulse or positional testing"
    ],
    stopCriteria: [
      "Any new neurological sign, new hearing loss or sudden severe headache: stop and call the medical team or ambulance",
      "Fainting, chest pain, marked blood pressure change or repeated vomiting (clinical convention; follow local policy)",
      "Symptoms far above the agreed level that do not settle: stop and reduce the next dose"
    ],
    precautions: [
      "High falls risk: gait belt, aid and guarding in the acute phase",
      "Do not perform rapid head movements in people with cervical instability or suspected artery dissection",
      "Infection control if zoster vesicles are present"
    ]
  },

  references: [
    { id: "r1", citation: "Strupp M, Bisdorff A, Furman J, et al. Acute unilateral vestibulopathy/vestibular neuritis: Diagnostic criteria. J Vestib Res. 2022;32(5):389-406.", pmid: "35723133", doi: "10.3233/VES-220201", type: "consensus-statement", year: 2022 },
    { id: "r2", citation: "Hall CD, Herdman SJ, Whitney SL, et al. Vestibular Rehabilitation for Peripheral Vestibular Hypofunction: An Updated Clinical Practice Guideline From the Academy of Neurologic Physical Therapy of the American Physical Therapy Association. J Neurol Phys Ther. 2022;46(2):118-177.", pmid: "34864777", doi: "10.1097/NPT.0000000000000382", type: "clinical-practice-guideline", year: 2022 },
    { id: "r3", citation: "Edlow JA, Carpenter C, Akhter M, et al. Guidelines for reasonable and appropriate care in the emergency department 3 (GRACE-3): Acute dizziness and vertigo in the emergency department. Acad Emerg Med. 2023;30(5):442-486.", pmid: "37166022", doi: "10.1111/acem.14728", type: "clinical-practice-guideline", year: 2023 },
    { id: "r4", citation: "Kattah JC, Talkad AV, Wang DZ, et al. HINTS to diagnose stroke in the acute vestibular syndrome: three-step bedside oculomotor examination more sensitive than early MRI diffusion-weighted imaging. Stroke. 2009;40(11):3504-10.", pmid: "19762709", doi: "10.1161/STROKEAHA.109.551234", type: "diagnostic-accuracy", year: 2009 },
    { id: "r5", citation: "Agger-Nielsen HE, Grøndberg TS, Berg-Beckhoff G, et al. Early vestibular rehabilitation training of peripheral acute vestibular syndrome-a systematic review and meta-analysis. Front Neurol. 2024;15:1396891.", pmid: "38872828", doi: "10.3389/fneur.2024.1396891", type: "meta-analysis", year: 2024 },
    { id: "r6", citation: "Tokle G, Mørkved S, Bråthen G, et al. Efficacy of Vestibular Rehabilitation Following Acute Vestibular Neuritis: A Randomized Controlled Trial. Otol Neurotol. 2020;41(1):78-85.", pmid: "31789800", doi: "10.1097/MAO.0000000000002443", type: "rct", year: 2020 },
    { id: "r7", citation: "Leong KJ, Lau T, Stewart V, et al. Systematic Review and Meta-analysis: Effectiveness of Corticosteroids in Treating Adults With Acute Vestibular Neuritis. Otolaryngol Head Neck Surg. 2021;165(2):255-266.", pmid: "33525978", doi: "10.1177/0194599820982910", type: "meta-analysis", year: 2021 },
    { id: "r8", citation: "Kim G, Seo JH, Lee SJ, et al. Therapeutic effect of steroids on vestibular neuritis: Systematic review and meta-analysis. Clin Otolaryngol. 2022;47(1):34-43.", pmid: "34687143", doi: "10.1111/coa.13880", type: "meta-analysis", year: 2022 },
    { id: "r9", citation: "Oliveira J E Silva L, Khoujah D, Naples JG, et al. Corticosteroids for patients with vestibular neuritis: An evidence synthesis for guidelines for reasonable and appropriate care in the emergency department. Acad Emerg Med. 2023;30(5):531-540.", pmid: "35975654", doi: "10.1111/acem.14583", type: "systematic-review", year: 2023 },
    { id: "r10", citation: "Hidayati HB, Imania HAN, Octaviana DS, et al. Vestibular Rehabilitation Therapy and Corticosteroids for Vestibular Neuritis: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. Medicina (Kaunas). 2022;58(9):1221.", pmid: "36143898", doi: "10.3390/medicina58091221", type: "meta-analysis", year: 2022 }
  ],

  animation: {
    title: "What happens in vestibular neuritis",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "patient", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.6, pose: "dizzy-sway", root: { x: 0 } },
          { t: 2.8, pose: "dizzy-sway", root: { x: -14 }, joints: { trunk: -8 } },
          { t: 4.2, pose: "sit-head-hold", root: { x: -18 } },
          { t: 6.0, pose: "sit-head-hold", root: { x: -18 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.2, 6], at: "head" }],
        captions: [
          { t: 0, text: "Without warning, the room starts to spin and does not stop." },
          { t: 2.0, text: "Every head movement makes it worse, and walking is unsteady." },
          { t: 4.2, text: "Nausea and vomiting can follow. Sudden vertigo needs urgent assessment for stroke." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Zooming into the right inner ear." }] },
      {
        type: "closeup", label: "Inside the ear", duration: 9, scene: "inner-ear",
        actions: [
          { t: 0, do: "highlight", target: "vestibularNerve" },
          { t: 0.2, do: "label", target: "vestibularNerve", text: "Vestibular nerve" },
          { t: 1.0, do: "label", target: "lateralCanal", at: "lateralCanalArm", text: "Lateral canal" },
          { t: 2.0, do: "irritate", target: "vestibularNerve" },
          { t: 4.0, do: "fade", target: "vestibularNerve", to: 0.5, dur: 1 },
          { t: 4.0, do: "fade", target: "lateralCanal", to: 0.45, dur: 1 },
          { t: 4.0, do: "fade", target: "anteriorCanal", to: 0.45, dur: 1 },
          { t: 4.2, do: "label", target: "vestibularNerve", text: "Signal lost from this ear" },
          { t: 6.5, do: "label", target: "cochlea", text: "Hearing is spared" }
        ],
        captions: [
          { t: 0, text: "The vestibular nerve carries balance signals from this ear to the brainstem." },
          { t: 2.0, text: "Inflammation, probably from a reactivated virus, affects the nerve." },
          { t: 4.0, text: "Signals drop, so the brain reads a false, constant turning from the other side." },
          { t: 6.5, text: "Hearing stays normal. New hearing loss points to another diagnosis." }
        ]
      },
      {
        type: "micro", label: "Loss & relearning", duration: 9, tissue: "vestibular-hair-cell", variant: "nerve",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "inflammation" }, { t: 3.6, stage: "asymmetry" }, { t: 6.0, stage: "compensation" }
        ],
        timeLabels: [{ t: 3.6, text: "First days" }, { t: 6.0, text: "Weeks to months" }],
        captions: [
          { t: 0, text: "Healthy: both ears send matching signals when the head is still." },
          { t: 1.8, text: "Inflammation disrupts the signal from one side." },
          { t: 3.6, text: "The mismatch causes vertigo, nystagmus and imbalance." },
          { t: 6.0, text: "Gaze and balance exercises help the brain recalibrate, even if the ear does not fully recover." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N7" }
};
