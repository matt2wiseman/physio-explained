export default {
  id: "functional-neurological-disorder",
  name: "Functional neurological disorder",
  shortName: "FND",
  aka: ["FND", "functional motor disorder", "functional weakness", "conversion disorder", "functional movement disorder", "psychogenic movement disorder (outdated)", "functional gait disorder", "functional seizures", "dissociative seizures"],
  region: "brain",
  tissues: ["brain"],
  onset: "acute-or-gradual",
  mechanismType: ["functional"],
  populations: ["adults", "adolescents", "people with a preceding physical injury or illness", "people with another neurological condition (the two can coexist)"],
  sports: [],
  urgency: "urgent",
  summary: "Real neurological symptoms from a problem of nervous system function, not damage. Diagnosed by positive signs. Explanation and specialised movement retraining are the mainstays of physiotherapy.",
  keyFacts: [
    { label: "What it is", value: "Genuine, involuntary symptoms (weakness, tremor, dystonia, gait problems, seizures, dizziness, cognitive symptoms) from altered nervous system function [r1]" },
    { label: "Key test", value: "Positive signs showing internal inconsistency, such as Hoover's sign; specific but often not very sensitive [r2]" },
    { label: "Imaging", value: "No scan confirms FND; tests are used to look for other or coexisting conditions (clinical convention)" },
    { label: "Physiotherapy", value: "Education, movement retraining with attention diverted, and self-management (consensus) [r3]" },
    { label: "Typical recovery", value: "Very variable. Across follow-up studies of motor symptoms, a mean of 39% were the same or worse [r4]" }
  ],
  overview: "Functional neurological disorder (FND) causes real neurological symptoms that arise from a change in how the nervous system is working rather than from structural damage. The main forms are functional seizures, functional movement disorders (including weakness), persistent postural-perceptual dizziness and functional cognitive disorder, which share features of cause and mechanism [r1]. The symptoms are not put on [r3].\n\nDiagnosis is positive: it rests on recognisable patterns and on signs that vary within and between tasks, not on excluding everything else. Psychological stressors are common risk factors but are often absent [r1], and DSM-5 no longer requires one [r5].\n\nFor physiotherapists, the work is to explain the problem, show that normal movement is still possible and retrain it, within a multidisciplinary plan [r3]. The largest randomised trial found specialist physiotherapy did not improve self-reported physical function at 12 months more than usual neurological physiotherapy, although several secondary outcomes favoured it [r6,r7].",

  epidemiology: {
    text: "FND is common in neurological practice [r1]. Functional motor symptoms are associated with high levels of disability, distress and health and social care cost [r3,r8]. FND can coexist with other neurological disease; multiple sclerosis is one of the commonest sources of misdiagnosis in both directions [r9].",
    riskFactors: {
      intrinsic: [
        "Previous functional symptoms, anxiety, depression or other emotional disorder (predisposing or perpetuating, not necessary for diagnosis) [r3]",
        "Coexisting neurological disease [r3,r9]",
        "Pain, fatigue and dissociation, which can trigger or maintain symptoms [r3]"
      ],
      extrinsic: [
        "Physical injury, medical illness or an acute physiological event as a trigger [r5]",
        "Adverse life events and psychological stress (common but often absent) [r1]",
        "Perpetuating factors such as not feeling believed, fear of falling, beliefs that movement causes damage and ongoing diagnostic uncertainty (modifiable) [r3]"
      ]
    }
  },

  mechanism: {
    summary: "Symptoms often start suddenly, for example after an injury, illness, pain or a dissociative or panic episode, but can also build gradually. Attention directed at the body, expectations about symptoms and learned abnormal movement patterns help keep them going [r3,r5].",
    sequence: [
      "Vulnerability: some people have previous functional symptoms, mood disorder or adverse experiences; many do not [r3]",
      "A trigger such as a fall, minor injury, infection, migraine, pain or panic episode produces unusual body sensations [r3,r5]",
      "The person attends closely to the body and forms expectations about what is wrong [r5]",
      "The brain's predictions about movement and sensation start to shape what is felt and done [r1]",
      "Movement comes out weak, shaky or distorted and is experienced as involuntary [r1]",
      "Repetition, avoidance, mobility aids and uncertainty can entrench the pattern (consensus view) [r3]"
    ],
    variants: [
      { name: "Functional weakness or paralysis", description: "Often one-sided; strength on direct testing does not match strength in automatic tasks." },
      { name: "Functional movement disorder", description: "Tremor, jerks, dystonia or gait disturbance that changes with attention and distraction [r3]." },
      { name: "Functional (dissociative) seizures", description: "Involuntary episodes resembling epileptic seizures without epileptic activity; diagnosed by a specialist, often with video-EEG [r1]." },
      { name: "Functional dizziness and cognitive symptoms", description: "Persistent postural-perceptual dizziness and functional cognitive disorder [r1]." }
    ]
  },

  anatomy: {
    text: "Nothing needs to be torn or infarcted for FND to occur. The relevant systems are the networks that plan and select movement (including the supplementary motor area), direct attention, process emotion and threat, and give a movement its sense of being willed. The corticospinal tract, peripheral nerves and muscles are structurally able to work [r5,r1].",
    structures: [
      { name: "Supplementary motor area and motor planning network", role: "Prepare and select voluntary movement [r5]" },
      { name: "Motor cortex and corticospinal tract", role: "Send movement commands to the spinal cord" },
      { name: "Limbic system", role: "Processes emotion and threat and can influence movement networks [r1]" },
      { name: "Agency network", role: "Gives a movement the feeling that you did it [r1]" },
      { name: "Attention networks", role: "Decide how much conscious monitoring a movement receives" }
    ]
  },

  pathophysiology: {
    tissueDamage: "There is no lesion that explains the symptoms. Current models describe overactivity of the limbic system, an internal model of the symptom within a predictive coding framework, and dysfunction of the brain networks that give movement its sense of voluntariness [r1]. Imaging studies report reduced activation of the supplementary motor area and altered connection with areas that select or inhibit movement [r5]. These are group research findings, not a diagnostic test for an individual.\n\nSecondary physical changes can follow long periods of altered movement: deconditioning, pain, weakness from disuse and, with immobilisation, joint stiffness or contracture [r3].",
    structures: [
      { name: "Movement planning and agency networks", effect: "Altered activity and connectivity, so movement is disrupted and feels involuntary [r5,r1]" },
      { name: "Joints and soft tissue", effect: "Secondary stiffness or contracture can follow fixed postures or immobilisation [r3]" }
    ],
    muscles: [
      { name: "Weak limb muscles", effect: "Weak on voluntary effort but can activate normally during automatic or contralateral tasks [r3]" },
      { name: "Overactive muscles (functional dystonia or tremor)", effect: "Sustained or rhythmic co-contraction with fatigue and pain" },
      { name: "Whole body", effect: "Deconditioning and disuse weakness when activity falls [r3]" }
    ],
    cellular: [
      { phase: "Onset", timing: "Hours to days", description: "No cell death or inflammation explains the symptom; altered network function does [r1]" },
      { phase: "Learning", timing: "Weeks to months", description: "Repeated abnormal patterns are thought to become habitual through nervous system plasticity (consensus model) [r3]" },
      { phase: "Secondary effects", timing: "Months onwards", description: "Disuse and immobility can add muscle, joint and cardiovascular deconditioning [r3]" }
    ],
    systems: [
      { system: "Nervous", effect: "Altered attention, prediction and sense of agency [r1,r5]" },
      { system: "Pain and fatigue", effect: "Persistent pain and fatigue are common and can maintain symptoms [r3]" },
      { system: "Psychological", effect: "Anxiety and depression are common; in functional limb weakness they showed no clear effect on outcome [r10]" },
      { system: "Musculoskeletal and cardiovascular", effect: "Deconditioning and secondary weakness [r3]" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "FND has no tissue healing timeline. The bands below are a planning sketch of a course of care (clinical convention); some people recover quickly, others have persistent or relapsing symptoms.",
    healing: [
      { phase: "Diagnosis and explanation", startDay: 0, endDay: 30, description: "A doctor makes a positive diagnosis and explains it; safety and function are addressed." },
      { phase: "Active retraining", startDay: 14, endDay: 90, description: "A block of goal-directed physiotherapy and other therapies." },
      { phase: "Self-management and relapse planning", startDay: 60, endDay: 365, description: "The person practises strategies and manages setbacks, with review as needed." }
    ],
    milestones: [
      { label: "Positive diagnosis explained", day: 7, note: "Timing varies widely; delay is linked to worse outcome [r4]" },
      { label: "Written goals and self-management plan", day: 21, note: "Clinical convention" },
      { label: "Outcome review", day: 90, note: "Clinical convention" },
      { label: "Follow-up to reset goals", day: 180, note: "A review some months after discharge is suggested [r3]" }
    ],
    returnToSport: "Individual and graded. Return to sport, work and study as function, confidence and seizure or falls safety allow; no fixed time applies."
  },

  clinicalPresentation: {
    symptoms: [
      "Limb weakness or heaviness, often one-sided, or a leg that drags or gives way",
      "Tremor, jerks, fixed or twisted postures, or an unusual gait",
      "Episodes of unresponsiveness or shaking (functional seizures)",
      "Sensory loss, dizziness, blurred vision, speech or swallowing change, memory and concentration problems",
      "Pain and fatigue, which are common companions [r3]"
    ],
    signs: [
      "Weakness of hip extension that returns to normal during resisted hip flexion of the other leg (Hoover's sign) [r3]",
      "Hip abductor weakness that returns during resisted abduction of the other hip [r3]",
      "Tremor that stops or entrains when the other hand copies a rhythm [r3]",
      "Performance that varies between formal testing and automatic activity [r1]"
    ]
  },

  assessment: {
    subjective: [
      "Confirm that a doctor has made the diagnosis, what the person was told and how much of it they accept [r3]",
      "Onset, triggers, full range of symptoms including pain, fatigue, seizures and dizziness, and good and bad days",
      "Effect on transfers, walking, self-care, work and sleep; aids, splints or wheelchair in use",
      "Falls (controlled lowering or injurious), self-harm and suicide risk history [r3]",
      "The person's own explanation, expectations, goals and concerns, including legal or benefits stress"
    ],
    observation: [
      "Gait and transfers when observed formally and when the person is not attending to them",
      "Variability of the movement with conversation, dual tasks, speed or direction change",
      "Posture, resting position of hands and feet, skin and swelling under any splint"
    ],
    palpation: [
      "Muscle overactivity and tenderness in fixed or overused regions; swelling, temperature and skin change to screen for another cause"
    ],
    rangeOfMotion: [
      "Passive range at affected joints to detect true contracture; do not force fixed functional dystonia, and refer for specialist review if range cannot be assessed [r3]"
    ],
    strength: [
      "Direct manual testing compared with strength in weight bearing and automatic tasks; bed strength often does not predict standing ability [r3]",
      "Sit-to-stand, stepping and upper limb weight bearing as functional strength measures"
    ],
    neuro: [
      "Tone, reflexes and plantar responses, which should not show new upper or lower motor neurone signs; if they do, refer back",
      "Sensation, coordination, eye movements and speech screen"
    ],
    functional: [
      "Sit-to-stand, transfers, standing balance, 10-metre walk, stairs and backwards walking",
      "Task performance with and without attention on the affected limb"
    ],
    specialTests: [
      { name: "Hoover's sign", purpose: "Positive sign of functional leg weakness", procedure: "Test hip extension of the weak leg, then feel it again while the person flexes the other hip against resistance.", positive: "Extension that was weak on direct testing becomes strong during contralateral flexion [r3]. It can be falsely positive with pain or some cortical lesions, so interpret with the whole picture.", refs: ["r3", "r2"] },
      { name: "Hip abductor sign", purpose: "Positive sign of functional leg weakness", procedure: "Test abduction of the weak hip, then again during resisted abduction of the other hip.", positive: "Strength returns with contralateral abduction [r3].", refs: ["r3"] },
      { name: "Tremor entrainment and distraction", purpose: "Identify functional tremor", procedure: "Ask the person to tap thumb to finger with the other hand at changing speeds.", positive: "The tremor stops, pauses or takes up the tapping rhythm [r3].", refs: ["r3"] },
      { name: "Cluster of positive signs", purpose: "Support a specialist diagnosis", procedure: "Neurologist-led examination of several motor, sensory and gait signs. Individually, the 14 validated signs had sensitivity of 8–100% and specificity of 92–100% in low-quality studies.", positive: "Several consistent positive signs. In a small pilot (20 patients, 20 controls), 4 or more of 14 gave 95% sensitivity and 100% specificity [r11].", refs: ["r2", "r11"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "SF-36 physical functioning", use: "Self-reported function; the primary outcome in Physio4FMD [r6]" },
      { name: "Patient global rating of change", use: "Perceived improvement, which differed between groups in Physio4FMD [r7]" },
      { name: "10-metre walk test", use: "Gait speed over time [r12]" },
      { name: "Goal attainment or person-chosen activities", use: "Tracks what matters to the person (clinical convention)" }
    ],
    imaging: [
      { modality: "MRI brain or spine", indication: "Ordered by the doctor when another or coexisting condition is possible", findings: "No finding diagnoses FND; incidental changes need careful interpretation" },
      { modality: "Video-EEG", indication: "Episodes that may be seizures", findings: "Captured events without epileptic activity support functional seizures [r1]" },
      { modality: "Clinical neurophysiology", indication: "Selected movement disorders", findings: "Can support a positive diagnosis, for example of tremor or jerks [r1]" }
    ]
  },

  differentials: [
    { name: "Ischaemic stroke", id: "ischaemic-stroke", distinguishing: "Any sudden new weakness, speech or facial change is a stroke until a doctor says otherwise" },
    { name: "Multiple sclerosis", id: "multiple-sclerosis", distinguishing: "Objective signs and MRI lesions; can coexist with FND [r9]" },
    { name: "Epilepsy", id: "epilepsy", distinguishing: "Specialist history and EEG; both can be present in one person" },
    { name: "Parkinson's disease", id: "parkinsons-disease", distinguishing: "Bradykinesia with decrement and progressive course" },
    { name: "Cervical dystonia", id: "cervical-dystonia", distinguishing: "Patterned posture with sensory tricks and usually gradual onset" },
    { name: "Spinal cord compression or cauda equina", id: "metastatic-spinal-cord-compression", distinguishing: "Sensory level, bladder or bowel change, reflex change: emergency imaging" },
    { name: "Guillain-Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Ascending weakness with lost reflexes; emergency" }
  ],
  redFlags: [
    "Sudden new weakness, facial droop, speech or vision loss: call an ambulance, even in someone known to have FND",
    "Thunderclap or worst-ever headache, fever with neck stiffness, or reduced consciousness: emergency care",
    "New bladder or bowel dysfunction, saddle anaesthesia or a sensory level: same-day emergency assessment",
    "Upgoing plantar, lost or pathologically brisk reflexes, true muscle wasting or progressive decline: refer back to the neurologist promptly",
    "Suicidal thoughts or self-harm: do not leave an at-risk person alone; use the local emergency mental health pathway, or call an ambulance if in immediate danger",
    "A first seizure-like episode, one unlike the usual pattern, injury, breathing difficulty, seizure in water or in pregnancy, or a convulsion lasting 5 minutes or more without a medical plan saying otherwise: call an ambulance (clinical convention; follow local policy). If unsure whether it is epileptic, use epilepsy first aid"
  ],

  management: {
    principles: "Start from a clear, believed and positive diagnosis. Use a biopsychosocial formulation of predisposing, triggering and maintaining factors [r3]. Set goals together, aim treatment at function and automatic movement, and coordinate neurology, physiotherapy, occupational therapy, psychology and speech pathology as needed [r3,r13,r1]. Consensus suggests physiotherapy is most useful when the person has some openness to the diagnosis, wants to improve and can identify goals [r3].",
    medical: [
      { name: "Positive diagnosis and clear explanation", description: "A doctor explains the diagnosis and shows the positive signs, and shares what was said with the therapist.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3"] },
      { name: "Psychological therapy", description: "Offered according to need, for example for functional seizures or anxiety and depression; can follow or run alongside physiotherapy.", evidence: "limited", recommendation: "consider", refs: ["r1", "r3"] },
      { name: "Management of coexisting conditions", description: "Treat pain, migraine, sleep, mood and any coexisting neurological disease.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Occupational therapy", description: "Education, rehabilitation within everyday activity and self-management strategies.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r13"] },
      { name: "Surgery for functional symptoms", description: "Surgery aimed at the functional symptom, including amputation for fixed dystonia, is advised against.", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r3"] }
    ],
    physio: [
      { name: "Education about the diagnosis", description: "Acknowledge the symptoms are real, explain they can improve, and use positive signs to show the movement system works.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3"] },
      { name: "Specialised movement retraining", description: "Goal-directed, automatic and task-based practice with attention diverted. Safe and valued, but in Physio4FMD a nine-session programme did not beat usual neurological physiotherapy on physical function at 12 months; some secondary outcomes favoured it.", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r6", "r7"] },
      { name: "Self-management and relapse plan", description: "Workbook or diary, pacing, planned activity and a written plan for setbacks.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3"] },
      { name: "General exercise for deconditioning, pain and fatigue", description: "Individually dosed and reviewed. If there is post-exertional symptom worsening or coexisting ME/CFS, do not use fixed incremental exercise.", evidence: "very-limited", recommendation: "consider", refs: ["r3"] },
      { name: "Functional electrical stimulation or EMG biofeedback", description: "Adjuncts to show that movement is possible; not stand-alone treatments or permanent aids. Screen electrical contraindications first.", evidence: "very-limited", recommendation: "consider", refs: ["r3"] },
      { name: "Routine aids, splints and casts", description: "Avoid where possible, especially early. If an aid is needed for safety, make it temporary with a weaning plan. Do not immobilise in splints or casts. Longer-term equipment can be reasonable when rehabilitation has not worked.", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Deceptive or placebo treatment", description: "Never trick the person or suggest that lack of progress proves symptoms are imagined.", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r3"] }
    ],
    education: [
      "Your symptoms are real and you are not making them up [r3]",
      "The problem is with how the nervous system is working, not damage, so movement can improve [r3]",
      "Attention on the affected part often makes movement harder; we practise ways to let it happen automatically",
      "Setbacks are common and do not mean you are back at the start; use your plan [r3]",
      "New symptoms that are different from your usual ones still need medical review"
    ]
  },

  rehab: {
    overview: "Progress by function and confidence, not by time. Aim at automatic, meaningful movement; keep hands-on support light and facilitative; and reduce aids as control returns [r3]. Doses below are clinical conventions, adjusted to pain and fatigue.",
    stages: [
      {
        name: "Understand and settle", timeframe: "First sessions",
        goals: ["Shared understanding of the diagnosis", "Agreed goals", "Safe transfers and a plan for episodes"],
        precautions: ["Screen falls, seizure and self-harm risk before standing work", "Do not add aids or splints without a plan to wean"],
        exercises: [
          { name: "Sit-to-stand with attention elsewhere", dosage: "3 × 5, with rests, daily", cues: "Count aloud or look at a target; think about standing tall, not the weak leg.", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Standing weight shift", dosage: "3 × 1 min, near a support", cues: "Light fingertip support; shift to music.", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Upper limb use in a task", dosage: "5–10 min of a familiar task", cues: "Use the hand to steady paper, a plate or a phone.", figure: { pose: "ex-task-reach", view: "lateral", props: ["table", "cup"] } }
        ],
        progressionCriteria: ["Can describe the diagnosis in own words", "Stands with fingertip support or less, without injury"]
      },
      {
        name: "Retrain automatic movement", timeframe: "Early weeks",
        goals: ["Walking and transfers with less attention on symptoms", "Less reliance on aids"],
        precautions: ["Agree how to respond to a functional seizure or collapse", "Stop for new neurological signs"],
        exercises: [
          { name: "Rhythmic walking to music or counting", dosage: "3–5 bouts of 1–3 min", cues: "Keep the beat; let the leg follow.", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Marching or stepping on the spot", dosage: "3 × 30 s", cues: "Try fast or unfamiliar rhythms.", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Treadmill walking", dosage: "5–10 min, speed chosen for best pattern", cues: "Use a safety harness or rails as needed; mirror feedback can help.", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Functional reaching in standing", dosage: "2 × 10 each direction", cues: "Aim for the object, not the movement.", figure: { pose: "ex-reach-forward", view: "lateral" } }
        ],
        progressionCriteria: ["Better movement pattern in at least one automatic task", "Person can use one strategy without prompting"]
      },
      {
        name: "Build into daily life", timeframe: "Middle phase",
        goals: ["Community walking, stairs and work or study tasks", "Fitness and confidence"],
        precautions: ["Pace to avoid boom-and-bust flare-ups", "Modify if symptoms worsen after exertion and fail to settle"],
        exercises: [
          { name: "Step-ups", dosage: "3 × 8 each leg, 2–3 days a week", cues: "Count in rhythm.", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Stationary cycling", dosage: "10–20 min at RPE 11–13 (6–20 scale), 2–3 days a week", cues: "Add conversation or music.", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Walking with turns and dual tasks", dosage: "10 min, daily", cues: "Change direction, carry objects, talk while walking.", figure: { pose: "walk-push-off", view: "lateral" } }
        ],
        progressionCriteria: ["Manages chosen daily activities with agreed level of help", "Has a written flare plan"]
      },
      {
        name: "Self-management", timeframe: "Ongoing",
        goals: ["Return to valued roles and activity", "Manage relapse independently"],
        precautions: ["Seek medical review for new or different symptoms"],
        exercises: [
          { name: "Preferred aerobic activity", dosage: "Work towards about 150 min a week of moderate activity as tolerated", cues: "Choose something enjoyable.", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Single-leg balance in daily routine", dosage: "3 × 30 s each leg, most days", cues: "Do it while brushing teeth, near a bench.", figure: { pose: "ex-single-leg-balance", view: "lateral" } },
          { name: "Strength circuit", dosage: "2 × 10 of squats, rows and step-ups, twice weekly", cues: "Keep effort moderate and consistent.", figure: { pose: "ex-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Goals met or revised", "Person can explain the relapse plan"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Function and balance meet the demands of the activity",
      "Seizures, blackouts or falls have been reviewed by a doctor for water, height, contact and driving risk",
      "Driving: follow local licensing rules and medical advice",
      "A plan exists for symptoms during activity, known to coach or employer as the person wishes"
    ],
    tests: ["Task-specific practice at full demand", "10-metre walk", "Person-rated goal attainment"]
  },

  prognosis: "Outcome is variable. A systematic review of functional motor symptoms found a mean of 39% of patients (range 10% to 90%, 1134 patients) the same or worse at follow-up; short symptom duration, early diagnosis and satisfaction with care predicted better outcome in two studies, and the studies were mostly retrospective [r4]. In functional limb weakness, baseline depression or anxiety showed no clear effect on outcome [r10]. Misdiagnosis of conversion symptoms has averaged about 4% in studies since 1970 [r14], which still justifies re-review when the picture changes.",
  prevention: [
    "No proven way to prevent FND",
    "Explain symptoms early after injury or illness and support gradual return to normal movement (expert view)",
    "Avoid unnecessary immobilisation [r3]"
  ],
  clinicalPearls: [
    "Weak on the bed does not mean unable to stand: try weight bearing early [r3]",
    "Show positive signs as good news about potential, never as a way of catching someone out [r3]",
    "Wording matters: 'let the leg come forward' may work better than 'move your leg' [r3]",
    "Inconsistency is the diagnostic clue, not evidence of faking",
    "More sessions attended was associated with improvement in a retrospective cohort, which cannot show cause [r12]",
    "Use a formulation to decide what to do when progress stalls [r15]"
  ],
  related: ["multiple-sclerosis", "epilepsy", "ischaemic-stroke", "persistent-postural-perceptual-dizziness"],

  safety: {
    beforeTreatment: [
      "Diagnosis made by a doctor and no new or changed symptoms since the last review [r3]",
      "Falls pattern, injury history and what helps during an episode",
      "Functional or epileptic seizures: type, usual duration, rescue plan and coexisting epilepsy",
      "Current mood, self-harm and suicide risk, and who to contact [r3]",
      "Contraindications before electrical stimulation or treadmill and cycle exercise: pacemaker or implanted device, pregnancy, uncontrolled epilepsy, broken skin, thrombosis, unstable cardiac disease (clinical convention; follow local policy)"
    ],
    stopCriteria: [
      "New focal neurological sign, or symptoms unlike the person's usual pattern: stop and get urgent medical review, or call an ambulance if sudden",
      "Chest pain, syncope or unusual breathlessness: stop and escalate (clinical convention; follow local policy)",
      "Injury from a fall or episode: stop and assess",
      "Expressed suicidal intent: stay with the person and activate the local risk pathway (clinical convention)",
      "A seizure-like episode: make the area safe, do not restrain, put nothing in the mouth, time it; call an ambulance if it is a first event, differs from usual, causes injury or breathing difficulty, happens in water or pregnancy, or lasts 5 minutes or more unless a written medical plan confirms a typical functional seizure (clinical convention; follow local policy)",
      "Do not give rescue epilepsy medicine for a confirmed functional seizure; where epilepsy coexists or the type is unclear, follow the epilepsy plan (clinical convention)"
    ],
    precautions: [
      "Falls may often be controlled and low risk, but do not assume so; risk is higher with a history of self-harm [r3]",
      "Do not immobilise joints or force fixed postures [r3]",
      "Hands-on help should facilitate rather than support, within manual-handling policy [r3]",
      "With seizures or blackouts, avoid unsupervised water, heights and traffic exposure until cleared (clinical convention)"
    ]
  },

  references: [
    { id: "r1", citation: "Hallett M, Aybek S, Dworetzky BA, et al. Functional neurological disorder: new subtypes and shared mechanisms. Lancet Neurol. 2022;21(6):537-550.", pmid: "35430029", doi: "10.1016/S1474-4422(21)00422-1", type: "narrative-review", year: 2022 },
    { id: "r2", citation: "Daum C, Hubschmid M, Aybek S. The value of 'positive' clinical signs for weakness, sensory and gait disorders in conversion disorder: a systematic and narrative review. J Neurol Neurosurg Psychiatry. 2014;85(2):180-90.", pmid: "23467417", doi: "10.1136/jnnp-2012-304607", type: "systematic-review", year: 2014 },
    { id: "r3", citation: "Nielsen G, Stone J, Matthews A, et al. Physiotherapy for functional motor disorders: a consensus recommendation. J Neurol Neurosurg Psychiatry. 2015;86(10):1113-9.", pmid: "25433033", doi: "10.1136/jnnp-2014-309255", type: "consensus-statement", year: 2015 },
    { id: "r4", citation: "Gelauff J, Stone J, Edwards M, et al. The prognosis of functional (psychogenic) motor symptoms: a systematic review. J Neurol Neurosurg Psychiatry. 2014;85(2):220-6.", pmid: "24029543", doi: "10.1136/jnnp-2013-305321", type: "systematic-review", year: 2014 },
    { id: "r5", citation: "Espay AJ, Aybek S, Carson A, et al. Current Concepts in Diagnosis and Treatment of Functional Neurological Disorders. JAMA Neurol. 2018;75(9):1132-1141.", pmid: "29868890", doi: "10.1001/jamaneurol.2018.1264", type: "narrative-review", year: 2018 },
    { id: "r6", citation: "Nielsen G, Stone J, Lee TC, et al. Specialist physiotherapy for functional motor disorder in England and Scotland (Physio4FMD): a pragmatic, multicentre, phase 3 randomised controlled trial. Lancet Neurol. 2024;23(7):675-686.", pmid: "38768621", doi: "10.1016/S1474-4422(24)00135-2", type: "rct", year: 2024 },
    { id: "r7", citation: "Nielsen G, Marston L, Hunter RM, et al. Outcomes of specialist physiotherapy for functional motor disorder: the Physio4FMD RCT. Health Technol Assess. 2025;29(34):1-28.", pmid: "40754987", doi: "10.3310/MKAC9495", type: "rct", year: 2025 },
    { id: "r8", citation: "Hunter RM, Nielsen G, Le Novere M, et al. Cost Utility of Specialist Physiotherapy for Functional Motor Disorder (Physio4FMD): Economic Analysis of a Pragmatic Randomized Controlled Trial. Neurol Clin Pract. 2025;15(3):e200465.", pmid: "40190588", doi: "10.1212/CPJ.0000000000200465", type: "rct", year: 2025 },
    { id: "r9", citation: "Walzl D, Solomon AJ, Stone J. Functional neurological disorder and multiple sclerosis: a systematic review of misdiagnosis and clinical overlap. J Neurol. 2022;269(2):654-663.", pmid: "33611631", doi: "10.1007/s00415-021-10436-6", type: "systematic-review", year: 2022 },
    { id: "r10", citation: "Calma AD, Heffernan J, Farrell N, et al. The Impact of Depression, Anxiety and Personality Disorders on the Outcome of Patients with Functional Limb Weakness - Individual Patient Data Meta-Analysis. J Psychosom Res. 2023;175:111513.", pmid: "37832273", doi: "10.1016/j.jpsychores.2023.111513", type: "meta-analysis", year: 2023 },
    { id: "r11", citation: "Daum C, Gheorghita F, Spatola M, et al. Interobserver agreement and validity of bedside 'positive signs' for functional weakness, sensory and gait disorders in conversion disorder: a pilot study. J Neurol Neurosurg Psychiatry. 2015;86(4):425-30.", pmid: "24994927", doi: "10.1136/jnnp-2013-307381", type: "diagnostic-accuracy", year: 2015 },
    { id: "r12", citation: "Maggio JB, Ospina JP, Callahan J, et al. Outpatient Physical Therapy for Functional Neurological Disorder: A Preliminary Feasibility and Naturalistic Outcome Study in a U.S. Cohort. J Neuropsychiatry Clin Neurosci. 2020;32(1):85-89.", pmid: "31564236", doi: "10.1176/appi.neuropsych.19030068", type: "cohort", year: 2020 },
    { id: "r13", citation: "Nicholson C, Edwards MJ, Carson AJ, et al. Occupational therapy consensus recommendations for functional neurological disorder. J Neurol Neurosurg Psychiatry. 2020;91(10):1037-1045.", pmid: "32732388", doi: "10.1136/jnnp-2019-322281", type: "consensus-statement", year: 2020 },
    { id: "r14", citation: "Stone J, Smyth R, Carson A, et al. Systematic review of misdiagnosis of conversion symptoms and \"hysteria\". BMJ. 2005;331(7523):989.", pmid: "16223792", doi: "10.1136/bmj.38628.466898.55", type: "systematic-review", year: 2005 },
    { id: "r15", citation: "Maggio J, Kyle K, Stephen CD, et al. Lessons Learned in Outpatient Physical Therapy for Motor Functional Neurological Disorder. J Neurol Phys Ther. 2023;47(1):52-59.", pmid: "35980727", doi: "10.1097/NPT.0000000000000415", type: "narrative-review", year: 2023 }
  ],

  animation: {
    title: "Functional weakness: a working problem, not damage",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "athlete", pose: "walk-heel-strike", root: { x: -70 } },
          { t: 1.2, actor: "athlete", pose: "walk-push-off", root: { x: -40 } },
          { t: 2.6, actor: "athlete", pose: "hemi-walk-stance", root: { x: -15 } },
          { t: 4.0, actor: "athlete", pose: "hemi-walk-swing", root: { x: 5 } },
          { t: 5.4, actor: "athlete", pose: "hemi-stand", root: { x: 15 } }
        ],
        highlights: [{ t: [2.6, 6], at: "thighR" }],
        captions: [
          { t: 0, text: "A person is walking as usual, sometimes after a recent injury or illness." },
          { t: 2.4, text: "The right leg becomes weak and hard to control. The symptom is real and not put on." },
          { t: 4.2, text: "Sudden new weakness always needs emergency assessment for stroke first." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Looking at the brain, from the left side." }] },
      {
        type: "closeup", label: "Networks", duration: 12, scene: "brain-lateral",
        actions: [
          { t: 0, do: "highlight", target: "motorCortex" },
          { t: 0.4, do: "label", target: "motorCortex", text: "Motor cortex: not damaged" },
          { t: 0.8, do: "highlight", target: "spinalCord" },
          { t: 1.0, do: "label", target: "spinalCord", text: "Pathway to the limb intact" },
          { t: 3.5, do: "reset", target: "spinalCord" },
          { t: 3.5, do: "pulse", target: "frontalLobe" },
          { t: 3.8, do: "label", target: "frontalLobe", text: "Attention and planning" },
          { t: 6.0, do: "pulse", target: "parietalLobe" },
          { t: 6.2, do: "label", target: "parietalLobe", text: "Sense of having moved it" },
          { t: 9.0, do: "reset", target: "parietalLobe" },
          { t: 9.0, do: "reset", target: "frontalLobe" },
          { t: 9.2, do: "pulse", target: "motorCortex" }
        ],
        captions: [
          { t: 0, text: "The movement pathways are structurally able to work." },
          { t: 3.5, text: "Attention to the body and expectations can change how movement is produced." },
          { t: 6.0, text: "Networks that make movement feel willed work differently, so it feels involuntary." },
          { t: 9.0, text: "Retraining with attention elsewhere helps automatic movement to return." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N5" }
};
