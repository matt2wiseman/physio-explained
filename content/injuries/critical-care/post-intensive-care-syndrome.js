export default {
  id: "post-intensive-care-syndrome",
  name: "Post-intensive care syndrome",
  shortName: "Post-intensive care syndrome",
  aka: ["PICS", "post-ICU syndrome", "post-intensive-care syndrome", "ICU survivorship", "life after critical illness"],
  region: "critical-care",
  tissues: ["multiple", "muscle", "brain"],
  onset: "acute-or-gradual",
  mechanismType: ["immobility", "infective", "surgical", "metabolic"],
  populations: ["adult survivors of critical illness", "survivors of sepsis, ARDS or shock", "people ventilated in ICU", "older or frail ICU survivors", "family members of ICU patients"],
  sports: [],
  urgency: "routine",
  summary: "New or worse physical, thinking or mental health problems after critical illness that persist beyond the hospital stay. Screen all three, compare with life before ICU, and set goals around what matters.",
  keyFacts: [
    { label: "Typical recovery", value: "Months to years. In one cohort, 64% had at least one problem at 3 months and 56% at 12 months [r1]" },
    { label: "Key test", value: "Serial screening from 2–4 weeks after discharge: MoCA, HADS, IES-R, 6-minute walk, EQ-5D-5L [r2]" },
    { label: "Domains", value: "Physical, cognitive and mental health. The term also covers family members [r3]" },
    { label: "Return to work", value: "Pooled 36% back at 1–3 months, 60% at 12 months and 68% at 42–60 months, among previously employed survivors [r4]" },
    { label: "Imaging", value: "None diagnoses PICS; investigate new focal or unexplained signs on their own merits" }
  ],
  overview: "Post-intensive care syndrome (PICS) is the agreed term for new or worsening problems in physical, cognitive or mental health that arise after a critical illness and persist beyond acute hospital care. It can apply to the survivor or to a family member [r3].\n\nThe problems are common, often overlap and do not always resolve. In a multicentre cohort of 406 survivors of respiratory failure or shock, at least one problem was present in 64% at 3 months and 56% at 12 months, while problems in two or more domains were present in 25% and 21% [r1].\n\nPhysiotherapy is one part of a team response. Ask about thinking, mood, sleep, swallowing, voice, pain and work as well as strength and walking, and refer on [r2].",

  epidemiology: {
    text: "After critical illness with respiratory failure or shock, cognition is often impaired: at 3 months 40% of patients had global cognition scores 1.5 standard deviations below population means, and deficits persisted at 12 months in both older and younger people [r5]. Clinically important depressive symptoms (HADS depression 8 or more) affected 29% of survivors at 2–3 months and at 12–14 months [r6]. Anxiety symptoms affected 32% at 2–3 months and 34% at 12–14 months [r7]. Post-traumatic stress symptoms (Impact of Event Scale 35 or more) affected 25% at 1–6 months and 17% at 7–12 months [r8].",
    riskFactors: {
      intrinsic: [
        "Frailty and functional impairment before the illness, which also help identify who to screen [r2,r1]",
        "Fewer years of education were linked with a higher chance of having PICS problems [r1]",
        "Psychological illness before ICU and distress during the stay are linked with later depression [r6]"
      ],
      extrinsic: [
        "Longer delirium, linked with worse cognition at 3 and 12 months (modifiable in part) [r5]",
        "Sepsis and acute respiratory distress syndrome [r2]",
        "Benzodiazepine exposure and frightening memories of ICU are linked with post-traumatic stress symptoms [r8]"
      ]
    }
  },

  mechanism: {
    summary: "PICS follows critical illness and its treatment. Inflammation, organ failure, sedation, delirium, immobility and disrupted sleep act together, and the effects show up as weakness, slowed thinking and distress that may last long after the lungs or other organs recover.",
    sequence: [
      "A life-threatening illness, injury or major operation leads to ICU admission.",
      "Organ support, sedation and bed rest limit movement and normal sleep.",
      "Muscle is broken down faster than it is built, mostly in the first week [r9].",
      "Delirium, sleep loss and frightening or missing memories are common.",
      "The person leaves ICU and then hospital with weakness, breathlessness and fatigue.",
      "At home, problems with memory, mood, work and daily tasks become clearer."
    ],
    variants: [
      { name: "Physical", description: "Weakness, reduced exercise capacity, joint stiffness, pain, breathlessness and reduced function." },
      { name: "Cognitive", description: "Problems with memory, attention and executive function (planning and switching tasks)." },
      { name: "Mental health", description: "Anxiety, depression and post-traumatic stress symptoms." },
      { name: "Family PICS", description: "Family members and carers can develop new mental health problems; the term covers them too [r3]." }
    ]
  },

  anatomy: {
    text: "PICS is not one lesion. It involves skeletal and breathing muscles, peripheral nerves, joints, the lungs, the brain networks for memory and planning, and the systems that regulate mood and sleep.",
    structures: [
      { name: "Proximal and antigravity muscles", role: "Stand, climb stairs and walk" },
      { name: "Diaphragm and breathing muscles", role: "Ventilation and cough" },
      { name: "Peripheral nerves", role: "Carry signals to muscle and sensation back to the brain" },
      { name: "Hippocampus and frontal networks", role: "Memory, attention and planning" },
      { name: "Larynx and swallowing muscles", role: "Voice, airway protection and safe swallowing, which may be affected after intubation or tracheostomy" },
      { name: "Joints and soft tissues", role: "Range of movement, which may be lost with immobility" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Muscle wasting starts early. In critically ill adults the rectus femoris cross-sectional area fell by 17.7% by day 10, more in multiorgan failure than single organ failure, and about half of biopsied patients had myofibre necrosis [r9]. Weakness from critical illness myopathy and neuropathy is covered on the ICU-acquired weakness page.\n\nThe causes of the cognitive and mental health effects are less well understood. Longer delirium is linked with worse later cognition, but the link is an association and does not prove that delirium causes the damage [r5].",
    structures: [
      { name: "Skeletal muscle", effect: "Early, rapid loss of size and protein [r9]" },
      { name: "Lungs and airway", effect: "Residual lung injury, deconditioning and, after intubation or tracheostomy, possible voice, swallow or airway narrowing problems" },
      { name: "Brain", effect: "Deficits in global cognition and executive function [r5]" },
      { name: "Joints", effect: "Stiffness, contracture and pain after long immobility" }
    ],
    muscles: [
      { name: "Quadriceps and hip extensors", effect: "Atrophy and weakness that limit standing and stairs" },
      { name: "Breathing muscles", effect: "Weakness can add to breathlessness and weak cough" },
      { name: "Shoulder girdle and upper limbs", effect: "Weakness and painful shoulders after long bed rest or proning" },
      { name: "Calf and ankle dorsiflexors", effect: "Stiff or weak ankles; check for foot drop" }
    ],
    cellular: [
      { phase: "Acute catabolism", timing: "First week of critical illness", description: "Muscle protein synthesis is depressed early while breakdown stays high [r9]." },
      { phase: "Injury and inflammation", timing: "Days to weeks", description: "Some fibres undergo necrosis [r9]." },
      { phase: "Recovery and remodelling", timing: "Weeks to years", description: "Strength and endurance often return slowly and may not fully recover; a cohort of ARDS survivors still had reduced walking distance at 5 years [r10]." }
    ],
    systems: [
      { system: "Musculoskeletal", effect: "Weakness, reduced exercise capacity, joint stiffness and pain" },
      { system: "Nervous and cognitive", effect: "Memory and executive function deficits [r5]; possible neuropathy" },
      { system: "Psychological", effect: "Anxiety, depression and post-traumatic stress symptoms [r6,r7,r8]" },
      { system: "Cardiorespiratory", effect: "Deconditioning; ARDS survivors walked a median 76% of predicted distance at 5 years [r10]" },
      { system: "Social and occupational", effect: "Delayed return to work and job change [r4]" },
      { system: "Endocrine and nutritional", effect: "Weight and muscle loss, poor appetite and altered sleep often slow recovery" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Recovery runs over months to years and differs between people. Early gains are common, but some problems persist at a year or longer [r1,r10].",
    healing: [
      { phase: "ICU and ward", startDay: 0, endDay: 30, description: "Illness, organ support, delirium and early mobilisation (typical range; varies widely)" },
      { phase: "Early discharge", startDay: 30, endDay: 120, description: "Home or inpatient rehabilitation; first screening from 2–4 weeks after discharge [r2]" },
      { phase: "Community recovery", startDay: 90, endDay: 365, description: "Progressive exercise, cognitive and psychological support; problems often persist at 12 months [r1]" },
      { phase: "Long-term", startDay: 365, endDay: 1825, description: "Some survivors have lasting limits up to 5 years [r10]" }
    ],
    milestones: [
      { label: "First follow-up screen", day: 45, note: "Aim for 2–4 weeks after discharge [r2]" },
      { label: "3-month review", day: 90, note: "64% still had at least one PICS problem in one cohort [r1]" },
      { label: "12-month review", day: 365, note: "56% still had at least one problem [r1]" }
    ],
    returnToSport: "Return to activity, work and driving is individual and staged. Among previously employed survivors, 60% had returned to work by 12 months [r4]. Follow local licensing rules for driving, especially with cognitive impairment, seizures or visual changes."
  },

  clinicalPresentation: {
    symptoms: ["Weakness and fatigue, especially with stairs or standing from a low chair", "Breathlessness and low exercise tolerance", "Poor memory, concentration or planning", "Low mood, anxiety, nightmares or intrusive memories", "Pain, joint stiffness and poor sleep", "Voice change or coughing when drinking"],
    signs: ["Slow gait, reduced walk distance and difficulty with sit-to-stand", "Low MRC sum score or grip strength", "Weight and muscle loss", "Reduced shoulder, ankle or hip range", "Slowed responses, difficulty following multi-step instructions"]
  },

  assessment: {
    subjective: [
      "Function, work and activity before the illness, to compare now against then [r2]",
      "ICU story: length of stay, ventilation, delirium, sepsis, ARDS, tracheostomy, operations and complications",
      "Fatigue, breathlessness, pain, sleep and falls",
      "Memory, concentration, mood, nightmares, and family concerns",
      "Swallowing, voice and nutrition",
      "Goals, driving, work, caring roles and home set-up",
      "Thoughts of self-harm or suicide: ask directly, as the HADS has no item for this (clinical convention)",
      "How family and carers are coping: sleep, mood, distressing memories, grief and carer strain; offer referral [r3]"
    ],
    observation: ["Breathing pattern, work of breathing and speech in sentences", "Gait, balance and use of aids", "Muscle bulk, posture and pressure areas", "Tracheostomy or line scars and wound healing"],
    palpation: ["Muscle bulk and tenderness, shoulder joint pain and subluxation", "Calf swelling, warmth or tenderness (screen for DVT)", "Chest expansion"],
    rangeOfMotion: ["Shoulder flexion and rotation, ankle dorsiflexion, hip and knee extension", "Cervical and jaw range after long intubation or proning"],
    strength: ["MRC sum score and hand grip", "Sit-to-stand repetitions", "Inspiratory muscle strength (MIP) if breathlessness or weak cough and a meter is available"],
    neuro: ["Sensation, reflexes and foot and wrist strength to detect neuropathy, including compression nerve injury after proning", "Cognitive screen and orientation"],
    functional: ["6-minute walk test with SpO2, heart rate and symptoms", "Short Physical Performance Battery or gait speed", "Timed Up and Go", "Activities of daily living and stairs"],
    specialTests: [
      { name: "Montreal Cognitive Assessment (MoCA)", purpose: "Screen for cognitive impairment", procedure: "Standardised brief test of memory, attention and executive function.", positive: "Score below the accepted cut-off for the version used; refer for fuller assessment.", refs: ["r2"] },
      { name: "Hospital Anxiety and Depression Scale (HADS)", purpose: "Screen for anxiety and depression", procedure: "Self-report questionnaire with anxiety and depression subscales.", positive: "A subscale score of 8 or more was the threshold used in pooled prevalence studies.", refs: ["r6", "r7"] },
      { name: "Impact of Event Scale-Revised (IES-R)", purpose: "Screen for post-traumatic stress symptoms", procedure: "Self-report questionnaire about the ICU experience.", positive: "Raised score; refer for psychological assessment and ask about safety.", refs: ["r2"] },
      { name: "6-minute walk test", purpose: "Exercise capacity and desaturation", procedure: "Walk as far as possible in 6 minutes along a measured course, with rests allowed.", positive: "Distance below predicted or below the person's baseline, or desaturation.", refs: ["r2"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "EQ-5D-5L", use: "Health-related quality of life and physical function [r2]" },
      { name: "6-minute walk distance", use: "Exercise capacity over time [r2]" },
      { name: "Hand grip and MRC sum score", use: "Strength change" },
      { name: "Return to work or usual roles", use: "Participation [r4]" }
    ],
    imaging: [
      { modality: "Chest X-ray or CT", indication: "Persistent breathlessness, hypoxaemia or new chest signs, as ordered by medical staff", findings: "Residual lung disease, effusion or infection" },
      { modality: "Echocardiogram and ECG", indication: "Exertional symptoms, palpitations or history of cardiac involvement", findings: "Cardiac dysfunction or arrhythmia" },
      { modality: "Laryngoscopy or bronchoscopy", indication: "Stridor, hoarseness or swallow problems after intubation or tracheostomy", findings: "Vocal fold injury or tracheal stenosis" }
    ]
  },

  differentials: [
    { name: "ICU-acquired weakness", id: "icu-acquired-weakness", distinguishing: "A specific weakness diagnosis, often part of PICS." },
    { name: "Hospital-associated deconditioning", id: "hospital-associated-deconditioning", distinguishing: "Loss of function after hospital stay without critical illness." },
    { name: "Delirium", id: "delirium", distinguishing: "Acute, fluctuating attention change that needs urgent medical review, not a long-term follow-up." },
    { name: "Long COVID", id: "long-covid", distinguishing: "Persisting symptoms after SARS-CoV-2; screen for post-exertional symptom worsening." },
    { name: "New neurological event", id: "ischaemic-stroke", distinguishing: "Asymmetric weakness, speech or vision change of sudden onset is an emergency." },
    { name: "Heart failure or pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Unexplained breathlessness, chest pain or calf swelling needs medical review." }
  ],

  redFlags: [
    "New breathlessness, chest pain, haemoptysis, syncope or one swollen, painful leg: call an ambulance.",
    "Stridor, noisy breathing or increasing difficulty breathing after intubation or tracheostomy (possible airway narrowing): call an ambulance.",
    "Thoughts of self-harm or suicide in the person or a family member: do not leave someone at immediate risk alone; call emergency services (000 in Australia) or a crisis line (Lifeline 13 11 14) and tell the treating team.",
    "Fever, new confusion or sudden drop in function (possible sepsis or new illness): same-day medical review.",
    "Coughing or choking when eating or drinking, or repeated chest infections: refer urgently to speech pathology and medical team."
  ],

  management: {
    principles: "Screen early and repeatedly, compare with life before ICU, set goals with the person and family, and coordinate medicine, physiotherapy, occupational therapy, psychology, speech pathology, dietetics and general practice. Exercise is one part of the plan.",
    medical: [
      { name: "Follow-up clinic or coordinated GP review", description: "Review medicines, breathing, heart, pain, sleep, mood and nutrition. A nurse-led follow-up programme did not improve quality of life at 12 months in a UK trial [r11]; psychology-focused follow-up showed little or no effect on patient depression or PTSD, with low certainty, and very low certainty evidence of more depression among informal carers [r12].", evidence: "limited", recommendation: "consider", refs: ["r11", "r12"] },
      { name: "Screening for cognition, mood and physical function", description: "Serial assessment from 2–4 weeks after discharge for those at high risk, with referral from results [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "ICU diaries", description: "A diary given during recovery reduced new post-traumatic stress disorder (5% versus 13% at 3 months) in a trial of 352 patients [r13].", evidence: "moderate", recommendation: "consider", refs: ["r13", "r8"] },
      { name: "Reducing delirium and deep sedation in ICU", description: "Minimise sedation, assess delirium and support sleep, following ICU guidelines [r14].", evidence: "moderate", recommendation: "recommended", refs: ["r14"] }
    ],
    physio: [
      { name: "Enhanced mobilisation and rehabilitation in ICU", description: "A 2025 guideline update conditionally recommends enhanced mobilisation or rehabilitation over usual care in adults in ICU [r15]. Use local safety criteria: a large trial of increased early mobilisation during ventilation found no gain in days alive out of hospital and more adverse events [r16].", evidence: "moderate", recommendation: "consider", refs: ["r15", "r16"] },
      { name: "Exercise rehabilitation after ICU discharge", description: "Individualised strength, aerobic and functional training. A Cochrane review of six trials could not determine an overall effect on exercise capacity or quality of life (very low quality evidence) [r17].", evidence: "very-limited", recommendation: "consider", refs: ["r17"] },
      { name: "Increased ward therapy after ICU", description: "Two to three times more therapy on the ward with information and goal setting did not improve mobility or quality of life at 3 months, though satisfaction rose [r18].", evidence: "moderate", recommendation: "consider", refs: ["r18"] },
      { name: "Education and pacing", description: "Explain PICS, normalise common symptoms, pace activity and plan for good and bad days.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Breathing and inspiratory muscle training", description: "For breathlessness or weak inspiratory muscles when assessed; evidence in post-ICU survivors was not reviewed for this page.", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    education: [
      "These problems are common after critical illness and can be worked on; recovery often takes months.",
      "Memory, mood and sleep problems are real and worth telling a health professional about.",
      "Build activity gradually and expect fatigue; a setback is a reason to adjust the plan, not stop.",
      "Family and carers can struggle too and should be offered help."
    ]
  },

  rehab: {
    overview: "Progress by function and symptoms, not dates. Prescribe by rating of perceived exertion or talk test, and check oxygen saturation and heart rate where cardiorespiratory disease is present. All doses below are a common clinical convention.",
    stages: [
      {
        name: "Ward recovery", timeframe: "ICU step-down and ward",
        goals: ["Sit out of bed and stand safely", "Start walking", "Screen cognition and mood"],
        precautions: ["Check medical orders, lines, oxygen and weight-bearing restrictions", "Monitor for orthostatic drop and delirium"],
        exercises: [
          { name: "Sit-to-stand practice", dosage: "3–5 repetitions, 2–3 times a day, with help as needed", figure: { pose: "sit-to-stand" } },
          { name: "Short walks with frame or assistance", dosage: "Several short bouts a day, RPE 3–4 out of 10", figure: { pose: "frame-walk-r", props: ["walking-frame"] } },
          { name: "Ankle pumps and in-bed range", dosage: "10 repetitions each hour while awake", figure: { pose: "ex-bed-ankle-pump" } },
          { name: "Deep breathing and huff", dosage: "5 breaths then 1–2 huffs, several times a day", figure: { pose: "ex-deep-breathing" } }
        ],
        progressionCriteria: ["Stable observations with activity", "Transfers with one person or less", "Walks a short distance indoors"]
      },
      {
        name: "Early home or inpatient rehabilitation", timeframe: "Weeks 0–6 after discharge",
        goals: ["Do basic daily tasks safely", "Build walking tolerance", "Complete first screening"],
        precautions: ["Falls risk and home safety", "Stop for red-flag symptoms"],
        exercises: [
          { name: "Graded walking", dosage: "5–15 minutes, most days, at a pace where talking is possible", figure: { pose: "walk-heel-strike" } },
          { name: "Sit-to-stand for strength", dosage: "2–3 × 8–10, 3 days a week", figure: { pose: "ex-sit-to-stand", props: ["chair"] } },
          { name: "Step-ups", dosage: "2 × 8 each leg, with rail", figure: { pose: "ex-step-up", props: ["step"] } },
          { name: "Shoulder range and light strength", dosage: "2 × 10, daily", figure: { pose: "ex-shoulder-flexion" } }
        ],
        progressionCriteria: ["Walks 10 minutes without rest", "Completes home tasks with little or no help", "Exertion settles within an hour after sessions"]
      },
      {
        name: "Community strength and fitness", timeframe: "About 6 weeks to 6 months",
        goals: ["Progress strength and aerobic capacity", "Return to community mobility and roles"],
        precautions: ["Adjust for cardiac, lung, renal or wound conditions", "Screen mood and fatigue each block"],
        exercises: [
          { name: "Aerobic training (walk, cycle)", dosage: "20–30 minutes, 3 days a week, RPE 3–5 out of 10", figure: { pose: "ex-static-cycle", props: ["static-cycle"] } },
          { name: "Leg and hip strength", dosage: "3 × 8–12, 2–3 days a week, progressively loaded", figure: { pose: "ex-squat" } },
          { name: "Upper body pulling and pushing", dosage: "3 × 10, 2 days a week", figure: { pose: "ex-row", props: ["resistance-band"] } },
          { name: "Balance practice", dosage: "3 × 30 seconds each task, most days", figure: { pose: "ex-single-leg-balance" } }
        ],
        progressionCriteria: ["6-minute walk and sit-to-stand improving", "Able to manage a week of sessions without setbacks", "Goals reviewed with the person"]
      },
      {
        name: "Self-management and return to roles", timeframe: "6 months onward",
        goals: ["Meet general activity guidance as able", "Return to work, hobbies or caring roles"],
        precautions: ["Refer on for persistent cognitive or psychological problems", "Follow driving rules"],
        exercises: [
          { name: "Home strength programme", dosage: "2 days a week, 6–8 exercises", figure: { pose: "ex-lunge" } },
          { name: "Preferred aerobic activity", dosage: "Build towards 150 minutes moderate activity a week, if able", figure: { pose: "walk-push-off" } },
          { name: "Task-specific work or daily-life practice", dosage: "Graded to the real demands, 2–3 times a week", figure: { pose: "carry" } }
        ],
        progressionCriteria: ["Person can self-manage and knows when to seek help", "Stable function at follow-up"]
      }
    ]
  },

  returnToSport: { criteria: ["Tolerates daily activities and planned exercise without setbacks", "Cognition, mood and physical tolerance suit the task", "Medical clearance for driving, high-risk work or vigorous sport where relevant"], tests: ["6-minute walk", "Sit-to-stand repetitions", "Grip strength", "MoCA and HADS repeat"] },
  prognosis: "Many people improve, but problems persist for a substantial proportion. At 12 months, 56% of survivors in one cohort had at least one PICS problem [r1]. Five years after ARDS, median 6-minute walk distance was 436 m, 76% of predicted, although lung function was near normal [r10]. Return to work rises over time but many experience job loss or change [r4].",
  prevention: ["Manage pain first and keep sedation light where safe, assess delirium, support sleep and mobilise early with safety criteria [r14,r15]", "Offer an ICU diary where the unit provides one [r13]", "Involve family and plan follow-up before discharge"],
  clinicalPearls: ["Ask what the person could do before ICU; the comparison is the clinical anchor [r2].", "A normal chest X-ray does not mean normal exercise tolerance or cognition.", "Short instructions, written plans and a family member help when memory is affected.", "Watch for voice change, stridor or swallow problems after tracheostomy or long intubation."],
  related: ["icu-acquired-weakness", "delirium", "mechanical-ventilation-weaning", "sepsis", "acute-respiratory-distress-syndrome", "hospital-associated-deconditioning"],

  safety: {
    beforeTreatment: [
      "Read discharge summary and current orders: cardiac, lung, renal, spine, wound, weight-bearing and anticoagulation restrictions",
      "Resting heart rate, blood pressure, SpO2, respiratory rate and temperature where indicated; compare with usual",
      "Ask about new chest pain, breathlessness, calf swelling, fevers, falls and mood or self-harm thoughts",
      "Ask about swallowing and airway after intubation or tracheostomy"
    ],
    stopCriteria: [
      "Chest pain, new palpitations, syncope or marked dizziness: stop and seek urgent medical help (clinical convention; follow local policy)",
      "SpO2 below the person's prescribed target, or below 90% if none, or a sustained fall with symptoms: stop and escalate (clinical convention; follow local policy)",
      "Stridor, severe breathlessness or new confusion: call for emergency help",
      "Severe pain, a fall or the person asks to stop"
    ],
    precautions: [
      "If post-exertional symptom worsening is present (for example after COVID-19), do not use fixed incremental exercise (clinical convention)",
      "Screen for psychological distress and avoid forcing detailed retelling of ICU memories",
      "Use infection-control precautions, and protect healing wounds and tracheostomy sites"
    ]
  },

  references: [
    { id: "r1", citation: "Marra A, Pandharipande PP, Girard TD, et al. Co-occurrence of post-intensive care syndrome problems among 406 survivors of critical illness. Crit Care Med. 2018;46(9):1393-1401.", pmid: "29787415", doi: "10.1097/CCM.0000000000003218", type: "cohort", year: 2018 },
    { id: "r2", citation: "Mikkelsen ME, Still M, Anderson BJ, et al. Society of Critical Care Medicine's international consensus conference on prediction and identification of long-term impairments after critical illness. Crit Care Med. 2020;48(11):1670-1679.", pmid: "32947467", doi: "10.1097/CCM.0000000000004586", type: "consensus-statement", year: 2020 },
    { id: "r3", citation: "Needham DM, Davidson J, Cohen H, et al. Improving long-term outcomes after discharge from intensive care unit: report from a stakeholders' conference. Crit Care Med. 2012;40(2):502-509.", pmid: "21946660", doi: "10.1097/CCM.0b013e318232da75", type: "consensus-statement", year: 2012 },
    { id: "r4", citation: "Kamdar BB, Suri R, Suchyta MR, et al. Return to work after critical illness: a systematic review and meta-analysis. Thorax. 2020;75(1):17-27.", pmid: "31704795", doi: "10.1136/thoraxjnl-2019-213803", type: "meta-analysis", year: 2020 },
    { id: "r5", citation: "Pandharipande PP, Girard TD, Jackson JC, et al. Long-term cognitive impairment after critical illness. N Engl J Med. 2013;369(14):1306-1316.", pmid: "24088092", doi: "10.1056/NEJMoa1301372", type: "cohort", year: 2013 },
    { id: "r6", citation: "Rabiee A, Nikayin S, Hashem MD, et al. Depressive symptoms after critical illness: a systematic review and meta-analysis. Crit Care Med. 2016;44(9):1744-1753.", pmid: "27153046", doi: "10.1097/CCM.0000000000001811", type: "meta-analysis", year: 2016 },
    { id: "r7", citation: "Nikayin S, Rabiee A, Hashem MD, et al. Anxiety symptoms in survivors of critical illness: a systematic review and meta-analysis. Gen Hosp Psychiatry. 2016;43:23-29.", pmid: "27796253", doi: "10.1016/j.genhosppsych.2016.08.005", type: "meta-analysis", year: 2016 },
    { id: "r8", citation: "Parker AM, Sricharoenchai T, Raparla S, et al. Posttraumatic stress disorder in critical illness survivors: a metaanalysis. Crit Care Med. 2015;43(5):1121-1129.", pmid: "25654178", doi: "10.1097/CCM.0000000000000882", type: "meta-analysis", year: 2015 },
    { id: "r9", citation: "Puthucheary ZA, Rawal J, McPhail M, et al. Acute skeletal muscle wasting in critical illness. JAMA. 2013;310(15):1591-1600.", pmid: "24108501", doi: "10.1001/jama.2013.278481", type: "cohort", year: 2013 },
    { id: "r10", citation: "Herridge MS, Tansey CM, Matté A, et al. Functional disability 5 years after acute respiratory distress syndrome. N Engl J Med. 2011;364(14):1293-1304.", pmid: "21470008", doi: "10.1056/NEJMoa1011802", type: "cohort", year: 2011 },
    { id: "r11", citation: "Cuthbertson BH, Rattray J, Campbell MK, et al. The PRaCTICaL study of nurse led, intensive care follow-up programmes for improving long term outcomes from critical illness: a pragmatic randomised controlled trial. BMJ. 2009;339:b3723.", pmid: "19837741", doi: "10.1136/bmj.b3723", type: "rct", year: 2009 },
    { id: "r12", citation: "Yoshihiro S, Taito S, Yamauchi K, et al. Follow-up focused on psychological intervention initiated after intensive care unit in adult patients and informal caregivers: a systematic review and meta-analysis. PeerJ. 2023;11:e15260.", pmid: "37312876", doi: "10.7717/peerj.15260", type: "meta-analysis", year: 2023 },
    { id: "r13", citation: "Jones C, Bäckman C, Capuzzo M, et al. Intensive care diaries reduce new onset post traumatic stress disorder following critical illness: a randomised, controlled trial. Crit Care. 2010;14(5):R168.", pmid: "20843344", doi: "10.1186/cc9260", type: "rct", year: 2010 },
    { id: "r14", citation: "Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825-e873.", pmid: "30113379", doi: "10.1097/CCM.0000000000003299", type: "clinical-practice-guideline", year: 2018 },
    { id: "r15", citation: "Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2025;53(3):e711-e727.", pmid: "39982143", doi: "10.1097/CCM.0000000000006574", type: "clinical-practice-guideline", year: 2025 },
    { id: "r16", citation: "TEAM Study Investigators and the ANZICS Clinical Trials Group, Hodgson CL, Bailey M, et al. Early active mobilization during mechanical ventilation in the ICU. N Engl J Med. 2022;387(19):1747-1758.", pmid: "36286256", doi: "10.1056/NEJMoa2209083", type: "rct", year: 2022 },
    { id: "r17", citation: "Connolly B, Salisbury L, O'Neill B, et al. Exercise rehabilitation following intensive care unit discharge for recovery from critical illness. Cochrane Database Syst Rev. 2015;2015(6):CD008632.", pmid: "26098746", doi: "10.1002/14651858.CD008632.pub2", type: "systematic-review", year: 2015 },
    { id: "r18", citation: "Walsh TS, Salisbury LG, Merriweather JL, et al. Increased hospital-based physical rehabilitation and information provision after intensive care unit discharge: the RECOVER randomized clinical trial. JAMA Intern Med. 2015;175(6):901-910.", pmid: "25867659", doi: "10.1001/jamainternmed.2015.0822", type: "rct", year: 2015 }
  ],

  animation: {
    title: "Life after intensive care",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "icu",
        actors: [{ id: "patient", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "bed-supine" },
          { t: 2, pose: "bed-supine" },
          { t: 3.6, pose: "bed-edge" },
          { t: 5.2, pose: "stand" },
          { t: 6.8, pose: "frame-walk-r" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "frame", type: "walking-frame" }, { id: "mon", type: "monitor" }],
        highlights: [{ t: [4.5, 7], at: "thighR" }],
        captions: [
          { t: 0, text: "Days of critical illness, sedation and bed rest come first." },
          { t: 3.6, text: "Getting up again takes effort; strength and stamina are low." },
          { t: 5.4, text: "Memory, mood and sleep can be affected as well." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "thighR", captions: [{ t: 0, text: "Look at the thigh muscles first." }] },
      {
        type: "closeup", label: "Lost muscle", duration: 8, scene: "thigh-anterior",
        actions: [
          { t: 0, do: "fade", target: "rfCentralTendon", to: 0, dur: 0.1 },
          { t: 0, do: "highlight", target: "rectusFemoris" },
          { t: 0.4, do: "label", target: "rectusFemoris", text: "Rectus femoris" },
          { t: 1.8, do: "atrophy", target: "rectusFemoris", amount: 0.85, dur: 2 },
          { t: 2.4, do: "atrophy", target: "vastusLateralis", amount: 0.8, dur: 2 },
          { t: 2.4, do: "atrophy", target: "vastusMedialis", amount: 0.8, dur: 2 },
          { t: 4.8, do: "label", target: "vastusLateralis", text: "Wasted quadriceps" }
        ],
        captions: [
          { t: 0, text: "The quadriceps helps you stand, walk and climb stairs." },
          { t: 1.8, text: "In critical illness muscle breaks down faster than it is rebuilt." },
          { t: 4.8, text: "Thinking and mood problems are not visible here but matter just as much." }
        ]
      },
      {
        type: "micro", label: "Muscle recovery", duration: 9, tissue: "muscle-wasting",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "catabolism" }, { t: 3.4, stage: "atrophy" },
          { t: 5.4, stage: "resistance-training" }, { t: 7.2, stage: "regrowth" }
        ],
        captions: [
          { t: 0, text: "Healthy fibres are full of contractile proteins." },
          { t: 1.6, text: "Illness and unloading switch on protein breakdown." },
          { t: 3.4, text: "Fibres become thinner and weaker." },
          { t: 5.4, text: "Graded loading gives muscle a reason to rebuild." },
          { t: 7.2, text: "Recovery takes months and may be incomplete." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H2" }
};
