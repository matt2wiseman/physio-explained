export default {
  id: "inducible-laryngeal-obstruction",
  name: "Inducible laryngeal obstruction",
  shortName: "Laryngeal obstruction (ILO)",
  aka: ["ILO", "exercise-induced laryngeal obstruction", "EILO", "vocal cord dysfunction", "paradoxical vocal fold motion"],
  region: "lungs",
  tissues: ["muscle", "cartilage"],
  onset: "acute",
  mechanismType: ["functional"],
  populations: ["adolescents and young adults", "athletes", "adults with irritant-triggered symptoms", "people treated for asthma that does not respond as expected"],
  sports: ["cross-country-skiing", "running", "swimming", "cycling", "rowing", "football"],
  urgency: "urgent",
  summary: "The larynx narrows when it should open, often on breathing in during hard exercise. It can mimic asthma. Treat new stridor at rest, swelling or collapse as an emergency, not as this condition.",
  keyFacts: [
    { label: "What it is", value: "Temporary, reversible narrowing at the larynx" },
    { label: "Key test", value: "Continuous laryngoscopy during exercise for exercise-induced cases" },
    { label: "Typical clue", value: "Difficulty breathing IN, noise and throat tightness at peak effort" },
    { label: "Core treatment", value: "Breathing and laryngeal control retraining" },
    { label: "Prevalence (exercise-induced)", value: "About 5–8%, mostly adolescents and young adults" }
  ],
  overview: "Inducible laryngeal obstruction (ILO) is breathing difficulty caused by recurring, variable narrowing of the larynx. An international task force proposed this term to replace more than 40 different names, including vocal cord dysfunction [r1].\n\nWhen exercise is the trigger it is called exercise-induced laryngeal obstruction (EILO): laryngeal structures move inwards during inspiration when they should open [r2]. Other triggers include irritants and odours, and symptoms are easily mistaken for asthma, which can also coexist [r2,r3].\n\nCare is multidisciplinary. Speech pathologists and physiotherapists teach breathing and laryngeal control. Most treatment evidence is observational; randomised trials are only now appearing [r2,r4].",

  epidemiology: {
    text: "Reviews put EILO prevalence at about 5–8%, mainly in adolescents and young adults [r5]. Among adolescents at a Swedish sports high school the estimate was 8.1% (95% CI 2.5–18.5), and self-reported exertional breathlessness was a weak indicator [r6]. In 89 elite cross-country skiers it was found in 27%, most of them female, and it could coexist with asthma [r7].",
    riskFactors: {
      intrinsic: [
        "Adolescence and young adulthood [r5]",
        "Female sex (in the elite skier study) [r7]"
      ],
      extrinsic: [
        "High-intensity exercise [r2]",
        "Odours and irritants [r3]",
        "Competitive and endurance sport [r2,r7]"
      ]
    }
  },

  mechanism: {
    summary: "During hard breathing, air rushes through the larynx and pressure inside it falls. Supraglottic tissues or the vocal folds are drawn or pulled inwards and narrow the inlet, mainly during inspiration [r2,r8]. Why this happens in some people is not well understood; several subtypes probably exist [r2].",
    sequence: [
      "Exercise or an irritant raises airflow or sensitivity at the larynx.",
      "Supraglottic structures, often first, and sometimes then the vocal folds move inwards [r8].",
      "The airway narrows on breathing in, with throat tightness and a high-pitched noise.",
      "The harder the person tries to breathe in, the more the narrowing can worsen (clinical convention).",
      "Fear and over-breathing add to distress.",
      "Symptoms settle soon after effort eases, usually within minutes (clinical convention)."
    ],
    variants: [
      { name: "Supraglottic", description: "Tissues above the vocal folds collapse inwards; this was the only type seen in one elite skier cohort [r7]." },
      { name: "Glottic", description: "The vocal folds themselves adduct during inspiration; often secondary to supraglottic collapse [r8]." },
      { name: "Irritant- or odour-induced ILO", description: "Episodes at rest triggered by smells or irritants [r3]." }
    ]
  },

  anatomy: {
    text: "The larynx sits at the top of the trachea. The epiglottis and the folds running to the arytenoid cartilages form the inlet (supraglottis). Below, the vocal folds open wide on inspiration, pulled apart by the posterior cricoarytenoid muscles, and close for voice, swallowing and cough. It is the narrowest and most mobile part of the upper airway during heavy breathing [r8].",
    structures: [
      { name: "Epiglottis and aryepiglottic folds", role: "Form the supraglottic inlet." },
      { name: "Arytenoid cartilages", role: "Rotate to open and close the vocal folds." },
      { name: "Vocal folds", role: "Valve at the glottis." },
      { name: "Posterior cricoarytenoid", role: "Main muscle that opens the glottis." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Usually nothing is damaged. The obstruction is dynamic and reversible, so the larynx often looks normal at rest and examination must happen during symptoms [r8,r9]. The problem is how laryngeal structures move under load, not inflammation of the lungs.",
    structures: [
      { name: "Supraglottis", effect: "Inward collapse of arytenoid region or epiglottis during inspiration." },
      { name: "Vocal folds", effect: "Inappropriate adduction, narrowing the glottis." }
    ],
    muscles: [
      { name: "Laryngeal abductors and adductors", effect: "Poorly balanced activity during high ventilation (proposed)." },
      { name: "Neck and accessory breathing muscles", effect: "Extra effort and tension during an episode (clinical convention)." }
    ],
    cellular: [
      { phase: "Trigger", timing: "During peak effort or exposure", description: "High flow or irritation at the larynx." },
      { phase: "Narrowing", timing: "Seconds to minutes", description: "Dynamic inward movement raises resistance to inspiration." },
      { phase: "Reopening", timing: "Minutes", description: "Airway opens as ventilation falls." }
    ],
    systems: [
      { system: "Respiratory", effect: "Inspiratory breathlessness and noise; limits performance [r2]." },
      { system: "Psychological", effect: "Panic reactions can occur [r10]." },
      { system: "Healthcare use", effect: "May lead to asthma medicines that do not help [r3,r11]." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "No tissue healing is involved. Retraining is often brief: in one adult clinic cohort, discharge took about 3.6 therapy sessions on average [r12].",
    healing: [
      { phase: "Education and technique at rest", startDay: 0, endDay: 14, description: "Learn the pattern at rest until automatic." },
      { phase: "Practise during rising effort", startDay: 14, endDay: 42, description: "Apply the technique at moderate then high intensity." },
      { phase: "Sport transfer and review", startDay: 42, endDay: 84, description: "Use it in training and competition; review and refer if not improving." }
    ],
    milestones: [
      { label: "Technique learned at rest", day: 7 },
      { label: "Controls symptoms during hard effort", day: 42 },
      { label: "Review of outcome", day: 84 }
    ],
    returnToSport: "Most people can keep training while learning control, at intensities they can manage (clinical convention). Symptoms often improve but full resolution is not guaranteed [r13]."
  },

  clinicalPresentation: {
    symptoms: ["Difficulty getting air in during hard exercise [r8]", "Throat or upper chest tightness [r3]", "Voice change [r3]", "Noisy breathing (stridor) or 'wheeze' [r2]", "Symptoms peaking near the end of effort or just after [r8]", "Little benefit from reliever inhaler (clinical convention)"],
    signs: ["High-pitched inspiratory noise during an episode", "Normal examination and often normal oxygen saturation between episodes", "Laryngeal narrowing seen on laryngoscopy during symptoms [r9]"]
  },

  assessment: {
    subjective: [
      "Triggers, intensity at onset, timing and speed of recovery",
      "Inspiratory or expiratory difficulty; location of tightness; voice change",
      "Response to inhalers; asthma, allergy, reflux, anxiety history",
      "Sport demands and what the person has stopped doing"
    ],
    observation: ["Breathing pattern, shoulder and neck effort at rest and during exercise", "Record sound or video of an episode if safe"],
    palpation: ["Neck muscle tension, noting that one small study found it did not relate to EILO [r14]"],
    rangeOfMotion: ["Usually not relevant"],
    strength: ["Respiratory muscle pressures if inspiratory muscle training is considered"],
    neuro: ["Refer if voice, swallowing or other cranial nerve changes persist"],
    functional: ["Sport-specific exercise test with symptom timing, saturation and listening for inspiratory noise"],
    specialTests: [
      { name: "Continuous laryngoscopy during exercise (CLE)", purpose: "Confirm EILO and locate the level of obstruction", procedure: "A flexible laryngoscope stays in place while the person exercises to symptoms; performed by trained medical teams.", positive: "Supraglottic and/or glottic narrowing during inspiration that matches symptoms.", interpretation: "Reference standard [r2,r9].", refs: ["r2", "r9"] },
      { name: "Pittsburgh Vocal Cord Dysfunction Index", purpose: "Help separate vocal cord dysfunction from asthma", procedure: "Weighted score using throat tightness, dysphonia, absence of wheeze and odour triggers.", positive: "Score of 4 or more.", sensitivity: "83%", specificity: "95%", interpretation: "Derived in one centre; needs prospective validation.", refs: ["r3"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Dyspnea Index", use: "Upper-airway breathlessness change [r4]" },
      { name: "CLE score", use: "Observed obstruction before and after treatment [r15]" },
      { name: "Symptom frequency and sport participation", use: "Functional change" }
    ],
    imaging: [
      { modality: "Laryngoscopy (at rest and during provocation)", indication: "Suspected ILO", findings: "Often normal at rest; narrowing during symptoms [r8]." },
      { modality: "Spirometry and bronchial provocation", indication: "To identify asthma or exercise-induced bronchoconstriction", findings: "Both can coexist with EILO [r6,r7]." }
    ]
  },

  differentials: [
    { name: "Asthma and exercise-induced bronchoconstriction", id: "asthma", distinguishing: "Expiratory wheeze, peaks a few minutes after exercise, responds to inhaler; may coexist [r8]." },
    { name: "Breathing pattern disorder", id: "breathing-pattern-disorder", distinguishing: "Air hunger, sighing and tingling without inspiratory noise or laryngeal narrowing." },
    { name: "Anaphylaxis", distinguishing: "Swelling, rash, collapse or exposure to an allergen; emergency adrenaline." },
    { name: "Acute upper airway emergency (inhaled foreign body, angioedema, epiglottitis or other infection)", distinguishing: "Sudden choking, swelling, drooling, fever, muffled voice or stridor that does not settle: call an ambulance." },
    { name: "Fixed upper airway obstruction (stenosis, tumour, vocal fold paralysis)", distinguishing: "Persistent noise at rest or progressive symptoms." },
    { name: "Cardiac disease", distinguishing: "Palpitations, chest pain or fainting on exertion." }
  ],
  redFlags: [
    "Stridor at rest, lip or tongue swelling, drooling or cyanosis: call an ambulance.",
    "Suspected anaphylaxis (stridor or wheeze with swelling, rash, faintness or a possible allergen; skin signs can be absent): give intramuscular adrenaline into the outer thigh without delay, call an ambulance, and lie the person flat, or sit them up if breathing is difficult [r18].",
    "A first episode of stridor, or one unlike the person's usual episodes: do not assume ILO; arrange emergency assessment if it does not settle at once (clinical convention).",
    "Exertional fainting or chest pain: stop and arrange urgent cardiac assessment.",
    "Persistent hoarseness, difficulty swallowing, progressive noise or symptoms after neck or airway surgery or intubation: urgent ENT referral."
  ],

  management: {
    principles: "Confirm the diagnosis, treat coexisting asthma and other conditions, then teach control and practise it under the conditions that trigger symptoms. Step up only if conservative care fails.",
    medical: [
      { name: "Review asthma diagnosis and medicines", description: "A systematic review of small paediatric studies found many patients reduced or stopped asthma medicine after ILO care; studies were at high risk of bias. Changes are a medical decision [r11].", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Supraglottoplasty", description: "Surgery for severe supraglottic EILO. Promising observational results, not enough to recommend for or against [r16].", evidence: "very-limited", recommendation: "consider", refs: ["r16"] }
    ],
    physio: [
      { name: "Respiratory and laryngeal control retraining", description: "Standard care, usually with speech pathology. Observational studies report fewer symptoms [r15]; a pilot trial found similar self-reported improvement with retraining and video biofeedback [r4].", evidence: "limited", recommendation: "recommended", refs: ["r4", "r15"] },
      { name: "Inspiratory muscle training", description: "Early improvement in some athletes [r10], but no added benefit over information and breathing advice after 4–6 years in a retrospective study [r13].", evidence: "very-limited", recommendation: "consider", refs: ["r13", "r10"] },
      { name: "Video biofeedback during laryngoscopy", description: "An alternative to retraining with similar short-term results in a pilot trial [r4].", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Education and anxiety management", description: "Explain that the airway reopens; address panic and performance stress.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "The narrowing is temporary and your airway will reopen.",
      "Practise when calm so the technique is automatic when you need it.",
      "Do not stop prescribed inhalers without your doctor.",
      "Know the signs that mean this is an emergency and not your usual episode. Breathing drills are only for a confirmed, familiar episode: they do not treat anaphylaxis or a blocked airway."
    ]
  },

  rehab: {
    overview: "Learn control at rest, then practise at rising exercise intensity until it works in sport. Techniques and doses below are clinical convention.",
    stages: [
      {
        name: "Learn at rest",
        timeframe: "Weeks 0–2",
        goals: ["Understand triggers", "Relaxed throat and low breathing"],
        precautions: ["Stop if dizzy; return to normal breathing"],
        exercises: [
          { name: "Abdominal breathing", dosage: "5 min, 3 times daily", cues: "Soft jaw, shoulders down, low quiet breath", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Rescue breathing drill (sniff in or pursed-lip in, slow out)", dosage: "5 breaths, several times daily", cues: "Tongue relaxed on floor of mouth; breathe out on 'sss'", figure: { pose: "ex-pursed-lip", view: "lateral", props: ["chair"] } },
          { name: "Recovery posture", dosage: "Rehearse daily", cues: "Forearms on thighs, relax the neck", figure: { pose: "tripod-sit", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Performs drill from memory", "No dizziness with practice"]
      },
      {
        name: "Practise under load",
        timeframe: "Weeks 2–6",
        goals: ["Use technique as effort rises"],
        precautions: ["Ease off at the first signs of narrowing"],
        exercises: [
          { name: "Brisk walking with drill", dosage: "10–20 min", cues: "Practise before symptoms start", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Cycling intervals", dosage: "5–8 × 1 min harder, 1–2 min easy", cues: "Keep the throat relaxed as intensity builds", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Inspiratory muscle training (if selected)", dosage: "30 breaths, twice daily, 6 weeks (clinical convention)", cues: "Low to moderate resistance; stop if it provokes laryngeal symptoms", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Controls symptoms at moderate-to-hard effort", "Recognises early warning signs"]
      },
      {
        name: "Return to sport intensity",
        timeframe: "Weeks 6–12",
        goals: ["Full training and competition"],
        precautions: ["Review if symptoms persist despite correct technique"],
        exercises: [
          { name: "Running intervals", dosage: "6–10 × 1–2 min near race effort", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Sprint finishes with reset breath", dosage: "4–6 efforts", cues: "Relax the throat, then accelerate", figure: { pose: "sprint-drive", view: "lateral" } },
          { name: "Arm ergometer or sport-specific upper-body intervals", dosage: "10–15 min", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Competes with manageable or no symptoms", "Has a plan for flare-ups"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Diagnosis confirmed and asthma managed", "Can use the technique at competition intensity", "Emergency signs understood"],
    tests: ["Sport-specific high-intensity session with symptom record", "Repeat CLE if symptoms persist [r15]"]
  },
  prognosis: "Symptoms often improve. In a retrospective Norwegian study, exercise symptoms and activity levels had decreased after 4–6 years whatever the initial treatment, but only 8 of 55 reported full resolution, and response rates were low [r13].",
  prevention: [],
  clinicalPearls: [
    "Inspiratory noise during effort points to the larynx; expiratory wheeze afterwards points to the bronchi.",
    "A normal larynx at rest does not exclude EILO.",
    "Asthma and EILO can both be present: do not swap one label for the other.",
    "A single case report linked a swimming snorkel to glottic EILO, so ask about added breathing loads [r17]."
  ],
  related: ["asthma", "breathing-pattern-disorder"],

  safety: {
    beforeTreatment: [
      "Confirm medical assessment, ideally laryngoscopy, and that asthma and cardiac causes have been considered.",
      "Check for allergy history and that any prescribed reliever or adrenaline device is present.",
      "Agree a stop signal and a plan for an episode during testing or training."
    ],
    stopCriteria: [
      "Stridor in someone without a confirmed diagnosis, or an episode unlike their usual one: stop and treat as an airway emergency until assessed (clinical convention).",
      "Stridor that does not settle within a few minutes of rest: call an ambulance (clinical convention).",
      "Cyanosis, falling oxygen saturation, swelling or collapse: emergency response. A normal oxygen saturation does not rule out a dangerous airway problem (clinical convention).",
      "Chest pain, fainting or new irregular pulse: stop and refer urgently."
    ],
    precautions: [
      "Swimming and water sports: plan supervision, as an episode in water is hazardous (clinical convention).",
      "Introduce inspiratory muscle loading gradually and stop if it triggers symptoms; high inspiratory resistance has been advised against in EILO [r17]."
    ]
  },

  references: [
    { id: "r1", citation: "Christensen PM, Heimdal JH, Christopher KL, et al. ERS/ELS/ACCP 2013 international consensus conference nomenclature on inducible laryngeal obstructions. Eur Respir Rev. 2015;24(137):445-50.", pmid: "26324806", doi: "10.1183/16000617.00006513", type: "consensus-statement", year: 2015 },
    { id: "r2", citation: "Clemm HH, Olin JT, McIntosh C, et al. Exercise-induced laryngeal obstruction (EILO) in athletes: a narrative review by a subgroup of the IOC Consensus on 'acute respiratory illness in the athlete'. Br J Sports Med. 2022;56(11):622-629.", pmid: "35193856", doi: "10.1136/bjsports-2021-104704", type: "narrative-review", year: 2022 },
    { id: "r3", citation: "Traister RS, Fajt ML, Landsittel D, et al. A novel scoring system to distinguish vocal cord dysfunction from asthma. J Allergy Clin Immunol Pract. 2014;2(1):65-9.", pmid: "24565771", doi: "10.1016/j.jaip.2013.09.002", type: "diagnostic-accuracy", year: 2014 },
    { id: "r4", citation: "Strober WA, Rohlfing ML, Cutchin GM, et al. Biofeedback vs Respiratory Retraining for Inducible Laryngeal Obstruction: A Randomized Clinical Trial. JAMA Otolaryngol Head Neck Surg. 2026;152(2):182-190.", pmid: "41379457", doi: "10.1001/jamaoto.2025.4542", type: "rct", year: 2026 },
    { id: "r5", citation: "Centeno-Saenz GI, Patel RR, Mickleborough T. Exercise-Induced Laryngeal Obstruction History, Mechanisms, and Diagnostics Across the Globe. Immunol Allergy Clin North Am. 2025;45(1):13-28.", pmid: "39608875", doi: "10.1016/j.iac.2024.09.001", type: "narrative-review", year: 2025 },
    { id: "r6", citation: "Ersson K, Mallmin E, Malinovschi A, et al. Prevalence of exercise-induced bronchoconstriction and laryngeal obstruction in adolescent athletes. Pediatr Pulmonol. 2020;55(12):3509-3516.", pmid: "33002318", doi: "10.1002/ppul.25104", type: "cross-sectional", year: 2020 },
    { id: "r7", citation: "Irewall T, Bäcklund C, Nordang L, et al. High Prevalence of Exercise-induced Laryngeal Obstruction in a Cohort of Elite Cross-country Skiers. Med Sci Sports Exerc. 2021;53(6):1134-1141.", pmid: "33315808", doi: "10.1249/MSS.0000000000002581", type: "cross-sectional", year: 2021 },
    { id: "r8", citation: "Røksund OD, Heimdal JH, Olofsson J, et al. Larynx during exercise: the unexplored bottleneck of the airways. Eur Arch Otorhinolaryngol. 2015;272(9):2101-9.", pmid: "25033930", doi: "10.1007/s00405-014-3159-3", type: "narrative-review", year: 2015 },
    { id: "r9", citation: "Giraud L, Destors M, Clin R, et al. Diagnostic work-up of exercise-induced laryngeal obstruction. Eur Arch Otorhinolaryngol. 2023;280(3):1273-1281.", pmid: "36136148", doi: "10.1007/s00405-022-07654-7", type: "diagnostic-accuracy", year: 2023 },
    { id: "r10", citation: "Sandnes A, Andersen T, Hilland M, et al. Exercise-induced laryngeal obstruction in athletes treated with inspiratory muscle training. BMJ Open Sport Exerc Med. 2019;5(1):e000436.", pmid: "30792880", doi: "10.1136/bmjsem-2018-000436", type: "cohort", year: 2019 },
    { id: "r11", citation: "Zhang C, Hicks M, Ospina MB, et al. The impact of identifying laryngeal obstruction syndromes on reducing treatment of pediatric asthma: A systematic review. Pediatr Pulmonol. 2022;57(6):1401-1415.", pmid: "35355450", doi: "10.1002/ppul.25910", type: "systematic-review", year: 2022 },
    { id: "r12", citation: "Fujiki RB, Fujiki AE, Thibeault SL. Examining therapy duration in adults with induced laryngeal obstruction (ILO). Am J Otolaryngol. 2024;45(1):104094.", pmid: "37948819", doi: "10.1016/j.amjoto.2023.104094", type: "cohort", year: 2024 },
    { id: "r13", citation: "Sandnes A, Andersen T, Clemm HH, et al. Clinical responses following inspiratory muscle training in exercise-induced laryngeal obstruction. Eur Arch Otorhinolaryngol. 2022;279(5):2511-2522.", pmid: "34954812", doi: "10.1007/s00405-021-07214-5", type: "cohort", year: 2022 },
    { id: "r14", citation: "Litwiniuk-Kosmala M, Jamróz B, Piechuta A, et al. Exercise-induced laryngeal obstruction (EILO) and factors modifying laryngeal function in the population of Polish athletes. Acta Otorrinolaringol Esp (Engl Ed). 2026;77(5):512383.", pmid: "42398858", doi: "10.1016/j.otoeng.2026.512383", type: "cross-sectional", year: 2026 },
    { id: "r15", citation: "Vreim K, Karlsen T, Carlsen PH, et al. Speech therapy for exercise-induced laryngeal obstruction. Eur Arch Otorhinolaryngol. 2025;282(3):1345-1354.", pmid: "39836184", doi: "10.1007/s00405-024-09190-y", type: "cohort", year: 2025 },
    { id: "r16", citation: "Siewers K, Backer V, Walsted ES. A systematic review of surgical treatment for supraglottic exercise-induced laryngeal obstruction. Laryngoscope Investig Otolaryngol. 2019;4(2):227-233.", pmid: "31024992", doi: "10.1002/lio2.257", type: "systematic-review", year: 2019 },
    { id: "r17", citation: "Ohtani M, Kono M, Tamagawa S, et al. Exercise-induced laryngeal obstruction in a competitive swimmer associated with the use of a snorkel. J Sci Med Sport. 2025;28(10):802-805.", pmid: "40287314", doi: "10.1016/j.jsams.2025.04.001", type: "other", year: 2025 },
    { id: "r18", citation: "Cardona V, Ansotegui IJ, Ebisawa M, et al. World allergy organization anaphylaxis guidance 2020. World Allergy Organ J. 2020;13(10):100472.", pmid: "33204386", doi: "10.1016/j.waojou.2020.100472", type: "clinical-practice-guideline", year: 2020 }
  ],

  animation: {
    title: "What happens in the throat during an episode",
    phases: [
      {
        type: "moi", label: "Hard effort", duration: 6, view: "lateral", environment: "track",
        actors: [{ id: "p", kit: "athlete" }],
        keyframes: [
          { t: 0, actor: "p", pose: "run-contact" },
          { t: 1, actor: "p", pose: "run-midstance" },
          { t: 2, actor: "p", pose: "run-toe-off" },
          { t: 3.5, actor: "p", pose: "chest-clutch" },
          { t: 6, actor: "p", pose: "chest-clutch" }
        ],
        highlights: [{ t: [3, 6], at: "neck" }],
        captions: [
          { t: 0, text: "Near peak effort, breathing is fast and forceful." },
          { t: 3, text: "Suddenly air will not go in: tight throat and a high-pitched noise." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "neck", captions: [{ t: 0, text: "The problem is at the larynx, not deep in the lungs." }] },
      {
        type: "closeup", label: "The larynx", duration: 10, scene: "upper-airway",
        actions: [
          { t: 0, do: "camera", at: "glottis", zoom: 2.4, dur: 1 },
          { t: 0.5, do: "label", target: "vocalFolds", at: "glottis", text: "Larynx: the airway's valve" },
          { t: 3, do: "rotate", target: "epiglottis", deg: 25, dur: 1 },
          { t: 3.2, do: "label", target: "epiglottis", at: "laryngealInlet", text: "Tissues above the folds fold in" },
          { t: 5, do: "highlight", target: "vocalFolds" },
          { t: 5.2, do: "swell", target: "vocalFolds", amount: 0.9, dur: 1 },
          { t: 5.4, do: "label", target: "vocalFolds", at: "glottis", text: "Vocal folds close on inspiration" },
          { t: 8, do: "reset", target: "vocalFolds" },
          { t: 8, do: "reset", target: "epiglottis" },
          { t: 8.2, do: "label", target: "vocalFolds", at: "glottis", text: "Vocal folds" },
          { t: 8.2, do: "label", target: "epiglottis", at: "laryngealInlet", text: "Airway opens again" }
        ],
        captions: [
          { t: 0, text: "On a normal breath in, the larynx opens wide." },
          { t: 3, text: "In EILO, tissues above the vocal folds are drawn inwards." },
          { t: 5, text: "The folds may then close too, narrowing the airway." },
          { t: 8, text: "As effort eases, the airway opens again." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C7" }
};
