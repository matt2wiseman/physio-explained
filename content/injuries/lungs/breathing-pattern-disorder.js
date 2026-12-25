export default {
  id: "breathing-pattern-disorder",
  name: "Breathing pattern disorder",
  shortName: "Breathing pattern disorder",
  aka: ["dysfunctional breathing", "BPD", "hyperventilation syndrome", "over-breathing", "disordered breathing pattern", "functional breathlessness"],
  region: "lungs",
  tissues: ["muscle", "lung"],
  onset: "acute-or-gradual",
  mechanismType: ["functional"],
  populations: ["adults, more often women", "people with asthma", "people recovering from respiratory illness including COVID-19", "people with postural orthostatic tachycardia syndrome", "anxious or highly stressed people", "athletes"],
  sports: ["running", "swimming", "rowing", "cycling"],
  urgency: "routine",
  summary: "A persistent change in how a person breathes that causes breathlessness and other symptoms beyond what heart or lung disease explains. Diagnose after ruling out serious causes.",
  keyFacts: [
    { label: "What it is", value: "Altered breathing pattern causing breathlessness out of proportion to disease" },
    { label: "Key test", value: "Clinical assessment of breathing, with Nijmegen Questionnaire or Breathing Pattern Assessment Tool" },
    { label: "Core physio", value: "Breathing retraining (low-quality evidence)" },
    { label: "Prevalence", value: "About 9.5% of adults in one review estimate" },
    { label: "First step", value: "Exclude asthma, heart disease, pulmonary embolism and other causes" }
  ],
  overview: "Breathing pattern disorder (also called dysfunctional breathing) describes chronic changes in breathing pattern that cause breathlessness and other symptoms in the absence of, or out of proportion to, respiratory or cardiac disease [r1]. It can occur alone or with another condition such as asthma.\n\nProposed patterns include hyperventilation syndrome, periodic deep sighing, thoracic-dominant breathing, forced abdominal expiration and thoraco-abdominal asynchrony [r1]. Symptoms reach beyond the chest: chest tightness, dizziness, tremor and pins and needles are common [r2].\n\nPhysiotherapists often lead care with assessment and breathing retraining. The evidence base is weak: reviews describe mainly low-quality or very limited trials [r2,r3].",

  epidemiology: {
    text: "A Cochrane review reported an estimated prevalence of 9.5% in the general adult population [r2]. In a UK primary care survey of adults treated for asthma, 63 of 219 respondents scored 23 or more on the Nijmegen Questionnaire, about a third of women and a fifth of men [r4]. A questionnaire score suggests but does not prove the diagnosis.",
    riskFactors: {
      intrinsic: [
        "Female sex [r4]",
        "Asthma: high questionnaire scores were common in people treated for asthma [r4]",
        "Postural orthostatic tachycardia syndrome: dysfunctional breathing was common in a referred clinic group [r5]",
        "Anxiety, panic and high stress (clinical convention)"
      ],
      extrinsic: [
        "Recent respiratory illness, including COVID-19 [r6]",
        "Painful or post-surgical states that limit movement of the chest or abdomen (clinical convention)",
        "Prolonged slumped or braced postures (clinical convention)",
        "Chronic neck pain, which is associated with respiratory function changes [r7]"
      ]
    }
  },

  mechanism: {
    summary: "Breathing becomes faster, deeper, more irregular or more upper-chest than the body needs. This may start during illness, stress or pain and then persist as a habit (clinical convention). If ventilation exceeds metabolic need, carbon dioxide falls and causes light-headedness and tingling [r1].",
    sequence: [
      "A trigger such as infection, pain, exertion or stress changes breathing.",
      "The new pattern continues after the trigger has settled.",
      "The person breathes more with the upper chest and accessory muscles, or sighs often.",
      "Over-breathing may lower carbon dioxide, with dizziness, tingling or chest tightness.",
      "Symptoms cause worry and body-watching, which further disturbs breathing.",
      "Activity is avoided, fitness falls and breathlessness returns at lower effort."
    ],
    variants: [
      { name: "Hyperventilation syndrome", description: "Symptoms linked to respiratory alkalosis and also some independent of low carbon dioxide [r1]." },
      { name: "Periodic deep sighing", description: "Frequent sighs with an irregular pattern [r1]." },
      { name: "Thoracic-dominant breathing", description: "Upper-chest breathing; it is dysfunctional when no disease explains it [r1]." },
      { name: "Forced abdominal expiration and thoraco-abdominal asynchrony", description: "Excess abdominal effort on breathing out, or a delay between rib cage and abdomen [r1]." }
    ]
  },

  anatomy: {
    text: "Quiet breathing is driven mainly by the diaphragm, with the lower ribs widening and the abdomen rising gently; expiration is passive. The intercostals help, and neck muscles such as the scalenes and sternocleidomastoid join in during hard effort. The brainstem sets breathing to match carbon dioxide, with voluntary and emotional influences from higher centres.",
    structures: [
      { name: "Diaphragm", role: "Main muscle of quiet inspiration." },
      { name: "Intercostal muscles", role: "Stabilise and move the ribs." },
      { name: "Scalenes and sternocleidomastoid", role: "Accessory inspiration during high demand." },
      { name: "Abdominal wall", role: "Active expiration when needed." },
      { name: "Brainstem respiratory centres", role: "Automatic control of rate and depth." }
    ]
  },

  pathophysiology: {
    tissueDamage: "There is usually no tissue damage. The problem is the pattern and control of breathing relative to what the body needs [r1]. Over-breathing lowers arterial carbon dioxide and raises blood pH, which narrows brain blood vessels and changes nerve excitability, explaining light-headedness and tingling (clinical convention).\n\nBreathing high in the chest costs more muscle effort and can leave a sense of not getting a satisfying breath. Symptoms and worry can reinforce each other.",
    structures: [
      { name: "Chest wall and diaphragm", effect: "Less efficient, poorly coordinated movement." },
      { name: "Neck and upper chest muscles", effect: "Overused, with tenderness or tightness." }
    ],
    muscles: [
      { name: "Accessory inspiratory muscles", effect: "Overactive at rest." },
      { name: "Diaphragm", effect: "Under-used or poorly coordinated in thoracic-dominant patterns." },
      { name: "Abdominals", effect: "Excess expiratory activity or bracing in some [r1]." }
    ],
    cellular: [
      { phase: "Over-breathing", timing: "Seconds to minutes", description: "Carbon dioxide falls and blood becomes more alkaline." },
      { phase: "Nerve and vessel response", timing: "Minutes", description: "Nerve excitability rises and brain blood flow falls, causing tingling and dizziness." },
      { phase: "Persistent pattern", timing: "Weeks to months", description: "Learned breathing habits and symptom monitoring keep the problem going." }
    ],
    systems: [
      { system: "Nervous", effect: "Dizziness, tingling and altered sensation; autonomic arousal." },
      { system: "Musculoskeletal", effect: "Neck, shoulder and chest wall pain; links between neck pain and respiratory function have been reported [r7]." },
      { system: "Cardiovascular", effect: "Palpitations and chest pain that must first be investigated." },
      { system: "Psychological", effect: "Anxiety and activity avoidance can be both cause and result." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "No tissue healing is involved. The phases describe a typical retraining course; individual timing varies widely (clinical convention).",
    healing: [
      { phase: "Awareness and control at rest", startDay: 0, endDay: 21, description: "Learn the pattern and practise relaxed breathing lying and sitting." },
      { phase: "Transfer to activity", startDay: 14, endDay: 56, description: "Keep control during standing, walking, talking and tasks." },
      { phase: "Exercise and relapse planning", startDay: 42, endDay: 120, description: "Build fitness and manage flare-ups." }
    ],
    milestones: [
      { label: "Can find a relaxed pattern at rest", day: 14 },
      { label: "Uses it during walking", day: 42 },
      { label: "Discharge with flare-up plan", day: 90 }
    ],
    returnToSport: "Return to exercise is graded as control improves; many people improve over weeks to months (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Breathlessness or air hunger, often at rest or talking", "Frequent sighing or yawning", "Chest tightness or pain", "Dizziness, tingling, tremor [r2]", "Fatigue and poor concentration", "Symptoms not relieved by inhalers"],
    signs: ["Upper-chest or mouth breathing", "Irregular rate, sighs or breath-holds", "Accessory muscle use at rest", "Paradoxical or asynchronous chest and abdominal movement", "Normal oxygen saturation and chest examination (if no other disease)"]
  },

  assessment: {
    subjective: [
      "Onset and triggers; symptoms at rest, on talking and with exercise",
      "Screen for red flags and previous investigations (spirometry, ECG, bloods)",
      "Asthma, heart, thyroid, POTS, reflux, rhinitis and mental health history",
      "Medicines, caffeine and nicotine",
      "What the person fears the symptoms mean, and what they avoid"
    ],
    observation: ["Rate, rhythm, nose or mouth breathing, sighs", "Upper chest versus lower rib and abdominal movement in lying, sitting and standing", "Posture and jaw, shoulder or abdominal bracing"],
    palpation: ["Hands on upper chest and lower ribs to feel relative movement", "Neck and chest wall tenderness"],
    rangeOfMotion: ["Thoracic, rib and cervical movement where stiffness or pain limits breathing"],
    strength: ["Usually normal; test respiratory muscle pressures only if weakness is suspected"],
    neuro: ["Screen if dizziness or tingling is new, one-sided or unexplained"],
    functional: ["Breathing pattern during walking, stairs or the person's provoking task, with oxygen saturation and Borg breathlessness"],
    specialTests: [
      { name: "Nijmegen Questionnaire", purpose: "Screen for hyperventilation-type symptoms", procedure: "The person rates how often they have each listed symptom.", positive: "A score of 23 or more was used in an asthma survey [r4]; it supports but does not confirm the diagnosis.", sensitivity: "91% against clinical diagnosis of hyperventilation syndrome (comparison with healthy health-care staff)", specificity: "95% (same comparison, so likely to be lower in patients with other causes of breathlessness)", refs: ["r8", "r4"] },
      { name: "Breathing Pattern Assessment Tool (BPAT)", purpose: "Structured observation of breathing pattern", procedure: "Trained clinician scores aspects of breathing while the person sits quietly.", positive: "A score of 4 or more [r5].", sensitivity: "87% (POTS clinic); 89.5% (post-COVID clinic)", specificity: "75% (POTS clinic); 78.3% (post-COVID clinic)", refs: ["r5", "r6"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Nijmegen Questionnaire", use: "Symptom change [r10]" },
      { name: "Dyspnoea-12", use: "Breathlessness severity and distress [r6]" },
      { name: "Breathing Pattern Assessment Tool", use: "Observed pattern at follow-up (responsiveness not established here)" }
    ],
    imaging: [
      { modality: "Investigations to exclude disease (spirometry, ECG, bloods, chest X-ray, further tests)", indication: "Before labelling symptoms as a breathing pattern disorder", findings: "Normal or insufficient to explain symptoms." },
      { modality: "Cardiopulmonary exercise test", indication: "Unexplained exertional breathlessness", findings: "May show an erratic or inappropriate ventilatory pattern (clinical convention)." }
    ]
  },

  differentials: [
    { name: "Asthma", id: "asthma", distinguishing: "Variable airflow limitation and response to asthma treatment; often coexists [r4]." },
    { name: "Inducible laryngeal obstruction", id: "inducible-laryngeal-obstruction", distinguishing: "Throat tightness and inspiratory noise on exertion, confirmed by laryngoscopy during symptoms." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "New breathlessness, pleuritic pain, haemoptysis, leg swelling or risk factors." },
    { name: "Coronary artery disease", id: "stable-coronary-artery-disease", distinguishing: "Exertional chest pain with cardiac risk factors; needs ECG and medical work-up." },
    { name: "Heart failure", id: "heart-failure", distinguishing: "Orthopnoea, oedema, raised natriuretic peptide." },
    { name: "Postural orthostatic tachycardia syndrome", id: "postural-orthostatic-tachycardia-syndrome", distinguishing: "Symptoms on standing with a large heart rate rise; can coexist [r5]." },
    { name: "Metabolic causes (anaemia, thyroid disease, acidosis)", distinguishing: "Abnormal bloods; fast deep breathing with acidosis is a medical emergency." }
  ],
  redFlags: [
    "New or sudden breathlessness, chest pain, haemoptysis, fainting or a swollen painful leg: do not assume a breathing pattern problem; arrange emergency assessment.",
    "Low oxygen saturation, fever, weight loss or abnormal chest findings: refer for medical review.",
    "Fast deep breathing with drowsiness, vomiting or high glucose (possible diabetic ketoacidosis), or with fever, confusion or looking very unwell (possible sepsis): call an ambulance.",
    "Acute breathlessness with wheeze, silent chest, stridor, or lip or tongue swelling: treat as severe asthma or anaphylaxis, not as over-breathing; call an ambulance.",
    "Suicidal thoughts or severe psychological distress: act the same day through local crisis pathways."
  ],

  management: {
    principles: "This is a diagnosis made after cardiac, respiratory and metabolic causes have been assessed, and it should be reviewed if symptoms change (clinical convention). Confirm that serious causes have been considered, explain the symptoms without dismissing them, then retrain breathing and rebuild activity. Treat coexisting disease, anxiety and pain together.",
    medical: [
      { name: "Investigate and treat other conditions", description: "Asthma, cardiac, metabolic and other causes come first or are managed alongside.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Psychological care", description: "Refer for anxiety or panic management when these drive symptoms. Psychological therapy is one of several approaches studied, mostly in studies at high or unclear risk of bias [r3].", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Rebreathing into a paper bag", description: "Not advised: it can lower oxygen and is dangerous if the cause is cardiac or respiratory (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    physio: [
      { name: "Breathing retraining (with or without biofeedback)", description: "Nose breathing, relaxed lower-rib and abdominal movement, rate control and transfer to activity. Positive effects across many studies but low-quality evidence [r3]; a Cochrane review found no credible trial evidence in adults [r2] and no eligible trials in children [r9].", evidence: "limited", recommendation: "consider", refs: ["r2", "r3", "r9"] },
      { name: "Breathing exercises when asthma coexists", description: "May improve quality of life and hyperventilation symptoms as an adjunct to asthma medicine [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r10"] },
      { name: "Graded exercise and activity", description: "Rebuild fitness and confidence while practising control.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Manual therapy to thorax and neck", description: "Short-term adjunct for stiffness or pain only; one of the approaches studied, with uncertain evidence [r3].", evidence: "very-limited", recommendation: "consider", refs: ["r3"] },
      { name: "Education", description: "Explain over-breathing and symptom cycles in plain language.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "Your symptoms are real. A changed breathing pattern can cause them even when tests are normal.",
      "Practise little and often, in calm moments first, so it is available when symptoms start.",
      "Aim for quiet breathing, not big deep breaths.",
      "Seek urgent care for new or different symptoms such as chest pain or fainting.",
      "Keep taking prescribed inhalers and other medicines; breathing retraining does not replace them."
    ]
  },

  rehab: {
    overview: "Progress from rest to real life: lying, sitting, standing, walking, then harder exercise. Move on when the pattern holds without constant attention (clinical convention).",
    stages: [
      {
        name: "Notice and settle",
        timeframe: "Weeks 0–2",
        goals: ["Understand the pattern", "Find quiet nasal breathing at rest"],
        precautions: ["Stop if dizziness or distress builds; return to normal breathing"],
        exercises: [
          { name: "Supine lower-rib breathing", dosage: "5–10 min, twice daily", cues: "One hand on chest, one on belly; the lower hand moves first", figure: { pose: "lie-supine", view: "lateral", props: ["mat"] } },
          { name: "Seated relaxed breathing", dosage: "5 min, 3 times daily", cues: "Soft jaw and shoulders; gentle breath out and short pause", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Sigh awareness", dosage: "Through the day", cues: "Swallow or breathe out gently instead of a big sigh", figure: { pose: "sit", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Can produce a relaxed pattern on cue", "Symptoms no worse with practice"]
      },
      {
        name: "Transfer to movement and speech",
        timeframe: "Weeks 2–6",
        goals: ["Keep control while upright, moving and talking"],
        precautions: ["Keep effort light until control holds"],
        exercises: [
          { name: "Sit-to-stand with easy breathing", dosage: "2 × 8–10", cues: "Breathe out as you rise, no breath-holding", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Paced walking", dosage: "10–20 min daily", cues: "Nose breathing; match breaths to steps loosely", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Reading aloud", dosage: "3–5 min daily", cues: "Short phrases, small quiet breaths", figure: { pose: "sit-desk", view: "lateral", props: ["chair", "desk"] } }
        ],
        progressionCriteria: ["Walks and talks with controlled breathing", "Fewer symptom episodes"]
      },
      {
        name: "Build exercise tolerance",
        timeframe: "Weeks 6–12",
        goals: ["Return to valued exercise", "Recover quickly from breathlessness"],
        precautions: ["Normal breathlessness during hard effort is expected"],
        exercises: [
          { name: "Stationary cycling", dosage: "15–30 min, light to moderate, 3 times a week", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Intervals of brisk walking or jogging", dosage: "6 × 1 min harder, 1–2 min easy", cues: "Use recovery to reset the pattern", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Squat and row circuit", dosage: "2–3 × 10", figure: { pose: "ex-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Exercises at goal level", "Has a flare-up plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Serious causes excluded", "Controlled pattern at target intensity", "Quick recovery after effort", "Confidence to manage symptoms"],
    tests: ["Sport-specific session with symptom and breathing observation", "Nijmegen Questionnaire repeat"]
  },
  prognosis: "Long-term outcome is poorly described because trials are few and weak [r2,r3]. Many people improve with explanation and retraining; symptoms can return with illness or stress (clinical convention).",
  prevention: [],
  clinicalPearls: [
    "Watch breathing before you talk about it; attention changes the pattern.",
    "A high questionnaire score in asthma can mean both problems are present.",
    "Big deep breaths often make over-breathing worse.",
    "Do not use the label to close the door on new symptoms."
  ],
  related: ["asthma", "inducible-laryngeal-obstruction", "long-covid", "postural-orthostatic-tachycardia-syndrome"],

  safety: {
    beforeTreatment: [
      "Confirm medical assessment has considered cardiac, respiratory and metabolic causes.",
      "Check resting observations including SpO2 and heart rate, and ask about new symptoms since last visit.",
      "Screen for panic, self-harm risk and medicines that affect breathing."
    ],
    stopCriteria: [
      "Chest pain, fainting, new irregular pulse or desaturation: stop and get urgent medical help.",
      "Marked dizziness, tingling or panic during a drill: stop, return to normal breathing and sit (clinical convention).",
      "New neurological signs such as weakness or speech change: call an ambulance."
    ],
    precautions: [
      "Take care with breath-holding or reduced-breathing drills in pregnancy, epilepsy, heart disease or severe asthma (clinical convention).",
      "Do not use paper-bag rebreathing.",
      "Do not label acute or first-time hyperventilation as a breathing pattern disorder without medical assessment (clinical convention)."
    ]
  },

  references: [
    { id: "r1", citation: "Boulding R, Stacey R, Niven R, et al. Dysfunctional breathing: a review of the literature and proposal for classification. Eur Respir Rev. 2016;25(141):287-94.", pmid: "27581828", doi: "10.1183/16000617.0088-2015", type: "narrative-review", year: 2016 },
    { id: "r2", citation: "Jones M, Harvey A, Marston L, et al. Breathing exercises for dysfunctional breathing/hyperventilation syndrome in adults. Cochrane Database Syst Rev. 2013;2013(5):CD009041.", pmid: "23728685", doi: "10.1002/14651858.CD009041.pub2", type: "systematic-review", year: 2013 },
    { id: "r3", citation: "Bondarenko J, Burge AT, Bremner J, et al. Nonpharmacological Interventions for Dysfunctional Breathing in Adults: A Systematic Review. J Allergy Clin Immunol Pract. 2025;13(8):2062-2074.", pmid: "40345332", doi: "10.1016/j.jaip.2025.04.053", type: "systematic-review", year: 2025 },
    { id: "r4", citation: "Thomas M, McKinley RK, Freeman E, et al. Prevalence of dysfunctional breathing in patients treated for asthma in primary care: cross sectional survey. BMJ. 2001;322(7294):1098-100.", pmid: "11337441", doi: "10.1136/bmj.322.7294.1098", type: "cross-sectional", year: 2001 },
    { id: "r5", citation: "Reilly CC, Floyd SV, Raniwalla S, et al. The clinical utility of the Breathing Pattern Assessment Tool (BPAT) to identify dysfunctional breathing (DB) in individuals living with postural orthostatic tachycardia syndrome (POTS). Auton Neurosci. 2023;248:103104.", pmid: "37393657", doi: "10.1016/j.autneu.2023.103104", type: "diagnostic-accuracy", year: 2023 },
    { id: "r6", citation: "Hylton H, Long A, Francis C, et al. Real-world use of the Breathing Pattern Assessment Tool in assessment of breathlessness post-COVID-19. Clin Med (Lond). 2022;22(4):376-379.", pmid: "35760447", doi: "10.7861/clinmed.2021-0759", type: "diagnostic-accuracy", year: 2022 },
    { id: "r7", citation: "Kahlaee AH, Ghamkhar L, Arab AM. The Association Between Neck Pain and Pulmonary Function: A Systematic Review. Am J Phys Med Rehabil. 2017;96(3):203-210.", pmid: "27610549", doi: "10.1097/PHM.0000000000000608", type: "systematic-review", year: 2017 },
    { id: "r8", citation: "van Dixhoorn J, Duivenvoorden HJ. Efficacy of Nijmegen Questionnaire in recognition of the hyperventilation syndrome. J Psychosom Res. 1985;29(2):199-206.", pmid: "4009520", doi: "10.1016/0022-3999(85)90042-x", type: "diagnostic-accuracy", year: 1985 },
    { id: "r9", citation: "Barker NJ, Jones M, O'Connell NE, et al. Breathing exercises for dysfunctional breathing/hyperventilation syndrome in children. Cochrane Database Syst Rev. 2013;2013(12):CD010376.", pmid: "24347088", doi: "10.1002/14651858.CD010376.pub2", type: "systematic-review", year: 2013 },
    { id: "r10", citation: "Santino TA, Chaves GS, Freitas DA, et al. Breathing exercises for adults with asthma. Cochrane Database Syst Rev. 2020;3(3):CD001277.", pmid: "32212422", doi: "10.1002/14651858.CD001277.pub4", type: "meta-analysis", year: 2020 }
  ],

  animation: {
    title: "How an upset breathing pattern builds symptoms",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "office",
        actors: [{ id: "p", kit: "older-adult" }],
        keyframes: [
          { t: 0, actor: "p", pose: "sit" },
          { t: 2, actor: "p", pose: "sit" },
          { t: 3.5, actor: "p", pose: "sit-chest-clutch" },
          { t: 6, actor: "p", pose: "sit-chest-clutch" }
        ],
        props: [{ id: "c", type: "chair" }],
        highlights: [{ t: [2, 6], at: "chest" }],
        captions: [
          { t: 0, text: "At rest, breathing turns quick and high in the chest, with frequent sighs." },
          { t: 3.5, text: "Air hunger, tight chest and tingling follow, although oxygen is normal." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Look at which breathing muscles are doing the work." }] },
      {
        type: "closeup", label: "Breathing muscles", duration: 10, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "highlight", target: "intercostals" },
          { t: 0.5, do: "contract", target: "intercostals", amount: 0.6 },
          { t: 1, do: "breathe", target: "rightUpperLobe" },
          { t: 1, do: "breathe", target: "leftUpperLobe" },
          { t: 1.5, do: "label", target: "intercostals", at: "rightApex", text: "Upper chest working hard" },
          { t: 4, do: "unhighlight", target: "intercostals" },
          { t: 4.2, do: "highlight", target: "diaphragm" },
          { t: 4.4, do: "fade", target: "intercostals", to: 0.15 },
          { t: 4.4, do: "unhighlight", target: "diaphragm", at: 0.05 },
          { t: 4.5, do: "label", target: "diaphragm", text: "Diaphragm under-used" },
          { t: 7.2, do: "contract", target: "diaphragm", amount: 0.6, dur: 1.5 },
          { t: 7.2, do: "unhighlight", target: "diaphragm", at: 0.05 },
          { t: 7.2, do: "label", target: "intercostals", at: "rightApex", text: "Upper chest relaxes" },
          { t: 7.2, do: "label", target: "diaphragm", text: "Diaphragm leads again" },
          { t: 7.2, do: "breathe", target: "rightLowerLobe" },
          { t: 7.2, do: "breathe", target: "leftLowerLobe" }
        ],
        captions: [
          { t: 0, text: "The upper chest and neck muscles do work meant for hard exercise." },
          { t: 4, text: "The diaphragm contributes less, and breathing feels unsatisfying." },
          { t: 7, text: "Retraining restores quiet lower-rib breathing led by the diaphragm." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C7" }
};
