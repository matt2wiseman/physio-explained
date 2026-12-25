export default {
  id: "sarcopenia",
  name: "Sarcopenia",
  shortName: "Sarcopenia",
  aka: ["age-related muscle loss", "muscle failure", "sarcopaenia", "loss of muscle mass and strength", "secondary sarcopenia"],
  region: "medical",
  tissues: ["muscle", "nerve"],
  onset: "gradual",
  mechanismType: ["degenerative", "immobility", "metabolic"],
  populations: ["older adults", "people with chronic disease or cancer", "older hospital inpatients", "people who are physically inactive or undernourished"],
  sports: [],
  urgency: "routine",
  summary: "A muscle disease with low strength and low muscle quantity or quality, common in older age but also caused by illness, inactivity and poor nutrition. Progressive resistance training is the first-line treatment.",
  keyFacts: [
    { label: "Key test", value: "Grip strength below 27 kg (men) or 16 kg (women), or five chair rises over 15 s (EWGSOP2)" },
    { label: "First-line treatment", value: "Progressive resistance training" },
    { label: "Exercise dose", value: "Two sessions a week, 1–3 sets of 6–12 hard repetitions (expert proposal)" },
    { label: "How common", value: "About 10–27% in adults aged 60 and over, depending on the definition" },
    { label: "Imaging", value: "DXA or bioimpedance to confirm low muscle quantity" }
  ],
  overview: "**Sarcopenia** is a muscle disease (muscle failure). The revised European consensus (EWGSOP2) puts low muscle strength first: low strength makes sarcopenia probable, low muscle quantity or quality confirms it, and poor physical performance marks it as severe [r1]. It can be primary (mainly ageing) or secondary to disease, inactivity or poor nutrition, and acute (under 6 months, often after illness or injury) or chronic [r1].\n\nDefinitions still differ between groups. A global Delphi process agreed that muscle mass, muscle strength and muscle-specific strength belong in the concept, while impaired physical performance is an outcome [r2]; an agreed operational definition is still to be developed [r2]. For physiotherapists the practical message is to measure strength, not just look at bulk, and to prescribe loading hard enough to change it.",

  epidemiology: {
    text: "Across 151 studies, estimated prevalence in people aged 60 and over ranged from 10% to 27% according to the definition and cut-offs used [r3]. Sarcopenia (using European working group definitions) was associated with higher mortality (pooled OR 3.6) and functional decline (pooled OR 3.0) [r4].",
    riskFactors: {
      intrinsic: [
        "Older age [r2]",
        "Inflammatory disease, cancer or organ failure [r1]",
        "Endocrine and neurological disease",
        "Obesity (sarcopenic obesity can hide muscle loss)"
      ],
      extrinsic: [
        "Physical inactivity and sedentary behaviour (modifiable) [r1]",
        "Inadequate energy or protein intake (modifiable) [r1]",
        "Hospital admission, bed rest and reduced daily steps (modifiable) [r5]",
        "Long-term glucocorticoid use"
      ]
    }
  },

  mechanism: {
    summary: "Strength is lost when motor neurones and muscle fibres are lost or work less well, faster than the body can rebuild them. Ageing sets the slope; illness, inactivity and undernutrition steepen it.",
    sequence: [
      "Daily loading declines with retirement, pain or illness.",
      "Muscle becomes less responsive to protein and exercise (anabolic resistance).",
      "Motor units are lost, especially those driving fast fibres.",
      "Fibres shrink and fat infiltrates the muscle.",
      "Strength and power fall before changes in size are obvious.",
      "Rising, stairs and walking become hard, and falls and dependence follow."
    ],
    variants: [
      { name: "Primary (age-related)", description: "No specific cause other than ageing is evident [r1]." },
      { name: "Secondary", description: "Caused partly or mainly by disease, inactivity or poor nutrition [r1]." },
      { name: "Acute", description: "Under 6 months, usually with acute illness or injury [r1]." },
      { name: "Chronic", description: "Six months or longer, often with long-term conditions, with higher mortality risk [r1]." },
      { name: "Sarcopenic obesity", description: "Low muscle strength or mass with excess fat." }
    ]
  },

  anatomy: {
    text: "Skeletal muscle is made of motor units: a motor neurone and the fibres it supplies. Force depends on muscle size, fibre type, fat content and how well the nervous system recruits units. Power (force times velocity) depends heavily on fast fibres and matters for catching a stumble.",
    structures: [
      { name: "Motor neurones and neuromuscular junctions", role: "Activate fibres quickly and fully." },
      { name: "Type II (fast) fibres", role: "Produce power for rising and balance recovery." },
      { name: "Type I (slow) fibres", role: "Sustain posture and walking." },
      { name: "Satellite cells", role: "Repair and add nuclei to fibres." },
      { name: "Quadriceps, gluteals, calf", role: "Antigravity muscles that determine mobility." },
      { name: "Grip and respiratory muscles", role: "Grip is a practical marker of overall strength; respiratory muscles support cough." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Muscle quantity and quality decline: fibres become smaller and fewer, fat infiltrates within and around them, and the nerve supply becomes less complete. Strength is now regarded as the most important marker, with quantity and quality used to confirm the diagnosis [r1]. There is no single injury site; the whole muscle system is affected.",
    structures: [
      { name: "Skeletal muscle", effect: "Lower mass, fat infiltration and reduced force per unit size." },
      { name: "Nervous system", effect: "Loss of motor units and slower recruitment." },
      { name: "Metabolism", effect: "Muscle is a major store of protein and site of glucose uptake; loss reduces reserve during illness." }
    ],
    muscles: [
      { name: "Lower-limb extensors", effect: "Slower, weaker sit-to-stand and stair climbing." },
      { name: "Plantarflexors", effect: "Slower gait." },
      { name: "Hand flexors", effect: "Low grip strength, the usual screening measure." },
      { name: "Respiratory muscles", effect: "Weaker cough and ventilatory reserve in advanced disease." }
    ],
    cellular: [
      { phase: "Anabolic resistance", timing: "Early and ongoing", description: "Muscle protein synthesis after a meal fell when older people reduced their steps [r5]." },
      { phase: "Denervation and reinnervation", timing: "Years", description: "Fibres lose their nerve supply; some are rescued by neighbouring motor units and others are lost." },
      { phase: "Atrophy and fat infiltration", timing: "Months to years", description: "Smaller fibres, more fat, lower muscle quality." },
      { phase: "Response to loading", timing: "Weeks to months", description: "Resistance training raises strength, with more gain at higher intensity [r6]." }
    ],
    systems: [
      { system: "Musculoskeletal", effect: "Weakness, falls and fractures." },
      { system: "Endocrine and metabolic", effect: "Insulin resistance rises with inactivity [r5]." },
      { system: "Immune and inflammatory", effect: "Low-grade inflammation and acute illness drive breakdown." },
      { system: "Nervous", effect: "Reduced neural drive and balance." },
      { system: "Psychosocial", effect: "Loss of independence, activity restriction and lower quality of life." }
    ]
  },

  grading: {
    system: "EWGSOP2 stages [r1]",
    grades: [
      { grade: "Probable sarcopenia", description: "Low muscle strength (grip below 27 kg men, 16 kg women; or five chair rises over 15 s) [r1].", prognosis: "Enough to start intervention." },
      { grade: "Confirmed sarcopenia", description: "Low strength plus low muscle quantity or quality, for example appendicular lean mass/height² below 7.0 kg/m² (men) or 5.5 kg/m² (women) [r1]." },
      { grade: "Severe sarcopenia", description: "Confirmed sarcopenia plus poor performance: gait speed 0.8 m/s or less, SPPB 8 or less, TUG 20 s or more, or 400 m walk not completed or taking 6 minutes or more [r1].", prognosis: "Higher risk of disability." }
    ]
  },

  timeframes: {
    summary: "A long-term condition; phases below describe a rehabilitation course, not tissue healing. Strength gains take weeks and need continuing training.",
    healing: [
      { phase: "Neural gains", startDay: 0, endDay: 42, description: "Early strength improvement mainly from better recruitment and skill (general training physiology)." },
      { phase: "Muscle adaptation", startDay: 42, endDay: 168, description: "Fibre size and function improve with continued progressive load." },
      { phase: "Maintenance", startDay: 168, endDay: 365, description: "Ongoing training to keep gains." }
    ],
    milestones: [
      { label: "Learns the exercises safely", day: 14 },
      { label: "Reassess strength and function", day: 84, note: "A common clinical convention of about 12 weeks." },
      { label: "Established long-term programme", day: 180 }
    ],
    returnToSport: "Aim for the person's own goals: rising from chairs, stairs, gardening, travel and recreation. There is no fixed timeline; training continues for life."
  },

  clinicalPresentation: {
    symptoms: ["Feeling weak", "Difficulty rising from a chair, lifting or climbing stairs", "Slow walking and fatigue", "Falls", "Unintentional weight loss"],
    signs: ["Low grip strength", "Slow or repeated-effort chair rise, using arms", "Slow gait", "Thin thighs and calves, or bulk masked by obesity"]
  },

  assessment: {
    subjective: [
      "Screen with SARC-F questions: strength, walking, rising from a chair, stairs and falls; it has low to moderate sensitivity, so a negative screen does not exclude [r7].",
      "Weight change, appetite, protein intake, swallowing and dental problems.",
      "Disease history, recent admissions, medicines including glucocorticoids.",
      "Usual activity, exercise history, goals and barriers."
    ],
    observation: ["Sit-to-stand strategy", "Gait speed and pattern", "Muscle bulk of thighs, calves and hands"],
    palpation: ["Thigh and calf bulk", "Oedema that may hide muscle loss", "Joint tenderness or effusion that limits loading"],
    rangeOfMotion: ["Hip, knee and ankle range needed for squat and stairs", "Shoulder range for upper-body loading"],
    strength: ["Handgrip dynamometry", "Five times sit-to-stand", "Estimated repetition maximum for main exercises when safe", "Hand-held dynamometry for knee extension"],
    neuro: ["Screen for focal or asymmetrical weakness, reflex change or sensory loss that would suggest another cause", "Balance"],
    functional: ["4 m gait speed", "Short Physical Performance Battery", "Timed Up and Go", "400 m walk when appropriate"],
    specialTests: [
      { name: "Grip strength", purpose: "Identify probable sarcopenia.", procedure: "Calibrated dynamometer, standardised posture, best of several trials.", positive: "Below 27 kg (men) or 16 kg (women) [r1].", refs: ["r1"] },
      { name: "Five times sit-to-stand", purpose: "Proxy for leg strength.", procedure: "Time five rises from a chair without using arms.", positive: "Over 15 s [r1].", refs: ["r1"] },
      { name: "SARC-F", purpose: "Case finding.", procedure: "Five self-report items.", positive: "4 or more out of 10 [r13]; a lower score does not exclude sarcopenia [r7].", refs: ["r13", "r7"] },
      { name: "Gait speed", purpose: "Severity.", procedure: "Usual-pace 4 m walk.", positive: "0.8 m/s or less [r1].", refs: ["r1"] }
    ],
    clinicalRules: [
      { name: "EWGSOP2 pathway", description: "Find (SARC-F or clinical suspicion), assess strength, confirm with muscle quantity or quality, then grade severity [r1]." }
    ],
    outcomeMeasures: [
      { name: "Grip strength and five times sit-to-stand", use: "Strength over time." },
      { name: "Short Physical Performance Battery", use: "Function." },
      { name: "SarQoL", use: "Sarcopenia-specific quality of life." }
    ],
    imaging: [
      { modality: "DXA or bioimpedance analysis", indication: "Confirm low muscle quantity", findings: "Low appendicular lean mass [r1]; fluid status affects bioimpedance." },
      { modality: "CT or MRI", indication: "Research or when already done for another reason", findings: "Muscle area and fat infiltration." },
      { modality: "Bloods", indication: "Unexplained or rapid weakness", findings: "Thyroid, glucose, kidney function, inflammation, vitamin D, creatine kinase." }
    ]
  },

  differentials: [
    { name: "Frailty", id: "frailty-falls", distinguishing: "Multisystem vulnerability; sarcopenia is often a part of it." },
    { name: "Hospital-associated deconditioning", id: "hospital-associated-deconditioning", distinguishing: "Recent functional decline around an admission." },
    { name: "Inflammatory myopathy or statin myopathy", distinguishing: "Subacute proximal weakness, pain or raised creatine kinase." },
    { name: "Motor neurone disease", id: "motor-neurone-disease", distinguishing: "Fasciculations, mixed upper and lower motor neurone signs, progression." },
    { name: "Myasthenia gravis", id: "myasthenia-gravis", distinguishing: "Fatigable weakness with eye or bulbar signs." },
    { name: "Cancer or other cachexia", distinguishing: "Marked weight loss with systemic inflammation or known disease." },
    { name: "Peripheral neuropathy or spinal stenosis", distinguishing: "Sensory change, reflex loss or dermatomal pattern." }
  ],

  redFlags: [
    "Rapidly progressive, asymmetrical or bulbar weakness (swallowing, speech, breathing): urgent medical review.",
    "Unexplained weight loss, night sweats or new pain: refer to look for malignancy or other serious disease.",
    "Dark urine with severe muscle pain or swelling after exercise or a long lie: emergency assessment for rhabdomyolysis.",
    "A fall with head strike or possible head strike, especially on an anticoagulant or antiplatelet: same-day emergency assessment and neurological observations.",
    "After a fall, hip or groin pain or inability to weight bear, or new neck or back pain: do not stand or move them; call an ambulance or the medical team.",
    "Sudden weakness of the face, arm or leg, or new speech change: call an ambulance (stroke)."
  ],

  management: {
    principles: "Treat strength as a measurable target. Combine progressive resistance training with enough protein and energy, treat contributing diseases, and add balance and aerobic work for function and safety. Adherence matters more than the perfect programme.",
    medical: [
      { name: "Find and treat causes", description: "Review disease, medicines, endocrine problems and depression [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Protein-rich diet or supplement", description: "Conditionally recommended [r8]. Most older adults with chronic or acute illness are advised about 1.2–1.5 g/kg a day; people with severe kidney disease (eGFR below 30) who are not on dialysis may need to limit protein, so their renal team or dietitian sets the target [r9]. Dietitian referral when intake is poor; in someone malnourished or who has barely eaten, the medical team and dietitian assess refeeding syndrome risk before intake is increased [r14].", evidence: "limited", recommendation: "recommended", refs: ["r8", "r9", "r14"] },
      { name: "Protein added to resistance training", description: "In healthy adults supplements added small gains in strength and lean mass; the effect on lean mass lessened with age [r10].", evidence: "moderate", recommendation: "consider", refs: ["r10"] },
      { name: "Vitamin D or anabolic hormones", description: "The guideline made no recommendation for either; correct true deficiency in the usual way [r8].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r8"] },
      { name: "Medicines specifically for sarcopenia", description: "None established [r8].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r8"] }
    ],
    physio: [
      { name: "Progressive resistance training", description: "Strongly recommended first-line treatment [r8]. A proposed programme: twice weekly, upper and lower body, 1–3 sets of 6–12 repetitions at a relatively high effort [r11]. Higher intensity was associated with larger strength gains in older adults generally [r6]. Evidence on the best dose in diagnosed sarcopenia is limited [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r6", "r8", "r11"] },
      { name: "Multicomponent activity with nutrition counselling", description: "In frail older people with sarcopenia and SPPB 3–7, it lowered the rate of mobility disability (hazard ratio 0.78) over up to 36 months [r12].", evidence: "moderate", recommendation: "recommended", refs: ["r12"] },
      { name: "Balance and power training", description: "Add for falls risk and speed of movement.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Walking or light activity alone", description: "Good for health, but not enough load to treat low strength (clinical consensus).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Very light, high-repetition routines never progressed", description: "Without progressive overload the programme is unlikely to deliver the dose needed [r11].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r11"] }
    ],
    education: [
      "Weakness with age is not something you simply have to accept; muscles respond to training at any age.",
      "Effort matters: the last few repetitions should feel hard but controlled.",
      "Include protein at meals and tell us about weight loss or poor appetite. If you have kidney disease, check with your doctor or dietitian before eating much more protein.",
      "Keep training, because gains fade when you stop."
    ]
  },

  rehab: {
    overview: "Start at a manageable load, learn technique, then progress load or repetitions so effort stays high. Use effort ratings (about 5–7 out of 10, a clinical convention) and check for pain, blood pressure problems and fatigue.",
    stages: [
      {
        name: "Start and learn",
        timeframe: "Weeks 0–4",
        goals: ["Safe technique", "Established twice-weekly routine", "Baseline strength recorded"],
        precautions: ["Screen heart disease, blood pressure and recent surgery before loading", "Breathe out on effort; avoid breath holding"],
        exercises: [
          { name: "Sit-to-stand", dosage: "2 × 6–10, twice weekly", cues: "Adjust seat height to suit", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Seated knee extension", dosage: "2 × 8–12 with light cuff weight", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Band row", dosage: "2 × 10–12", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Calf raise with support", dosage: "2 × 10–15", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["No adverse symptoms", "Completes sets with good form", "Effort below target"]
      },
      {
        name: "Build strength",
        timeframe: "Weeks 4–16",
        goals: ["Increased loads each few weeks", "Faster chair rise", "Better gait speed"],
        precautions: ["Modify for painful arthritis rather than stopping", "Reduce load during acute illness"],
        exercises: [
          { name: "Squat or leg press", dosage: "3 × 6–12 at high effort, twice weekly", cues: "Add load when 12 reps are manageable", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-up with weights", dosage: "3 × 8 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["step", "dumbbell"] } },
          { name: "Hip bridge", dosage: "3 × 8–12", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Overhead press", dosage: "2–3 × 8–12", figure: { pose: "ex-overhead-press", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["Heavier loads than baseline", "Sit-to-stand time improved", "Confident training independently or in a group"]
      },
      {
        name: "Power and function",
        timeframe: "Weeks 12–24",
        goals: ["Move faster under control", "Meet personal activity goals"],
        precautions: ["Introduce speed only once technique is sound"],
        exercises: [
          { name: "Fast-up, slow-down sit-to-stand", dosage: "3 × 6–8", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Loaded carry", dosage: "4 × 20–30 m", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } },
          { name: "Step-down control", dosage: "2 × 8 each leg", figure: { pose: "ex-step-down", view: "lateral", props: ["step"] } }
        ],
        progressionCriteria: ["Goals met or revised", "Plan for community or home training"]
      },
      {
        name: "Lifelong maintenance",
        timeframe: "Long term",
        goals: ["Keep two strength sessions a week", "Restart quickly after illness"],
        precautions: [],
        exercises: [
          { name: "Community strength class or gym", dosage: "2 sessions a week, all major muscle groups" },
          { name: "Balance and walking", dosage: "Most days", figure: { pose: "ex-single-leg-balance", view: "anterior" } },
          { name: "Home restart set after illness", dosage: "Sit-to-stand, calf raise, step-up, 2 × 8, then rebuild" }
        ],
        progressionCriteria: ["Annual reassessment of strength and function", "Re-referral after decline"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Person's mobility and activity goals met", "Independent with a progressive programme", "Aware of warning signs and how to restart"],
    tests: ["Grip strength", "Five times sit-to-stand", "Gait speed", "SPPB"]
  },
  prognosis: "Sarcopenia is associated with higher mortality and functional decline [r4]. Strength can improve with resistance training, including in older age [r6], but gains need maintaining.",
  prevention: ["Regular strength training through adult life", "Adequate protein and energy intake", "Avoid long periods of inactivity, especially during illness", "Screen older people with weakness, falls or weight loss"],
  clinicalPearls: [
    "Measure grip and sit-to-stand: muscle can look normal and still be weak, especially with obesity.",
    "Band work that never gets harder is activity, not treatment.",
    "Recent hospital stays can cause acute sarcopenia; re-test after discharge.",
    "Ask about appetite, teeth and swallowing before prescribing more protein."
  ],
  related: ["frailty-falls", "hospital-associated-deconditioning", "icu-acquired-weakness", "cancer-related-fatigue", "pressure-injury"],

  safety: {
    beforeTreatment: [
      "Screen for unstable angina, recent heart attack, uncontrolled arrhythmia or heart failure, aortic aneurysm and uncontrolled hypertension before heavy loading; seek medical clearance (clinical convention; follow local policy).",
      "Check blood pressure, heart rate and symptoms, including postural dizziness.",
      "Check recent fractures, surgery, hernia, eye surgery or retinopathy and weight-bearing restrictions.",
      "Check blood glucose in people using insulin or sulfonylureas, and nutrition and swallowing status; if nutrition has just restarted after very poor intake, check phosphate, potassium and magnesium results first [r14].",
      "Screen falls risk and cognition; set up support."
    ],
    stopCriteria: [
      "Chest pain, unusual breathlessness, palpitations or faintness: stop, sit or lie down; call an ambulance or medical emergency team for chest pain or symptoms that do not settle promptly (clinical convention; follow local policy).",
      "Blood pressure or heart rate outside agreed limits (follow local policy).",
      "New joint or muscle pain that does not settle, or sudden weakness or neurological symptoms.",
      "Signs of hypoglycaemia in people with diabetes."
    ],
    precautions: [
      "Teach breathing to avoid prolonged breath holding.",
      "Adapt loads for osteoporosis, joint replacement, sternal or spinal precautions.",
      "Pause or reduce intensity during fever or acute infection."
    ]
  },

  references: [
    { id: "r1", citation: "Cruz-Jentoft AJ, Bahat G, Bauer J, et al. Sarcopenia: revised European consensus on definition and diagnosis. Age Ageing. 2019;48(1):16-31.", pmid: "30312372", doi: "10.1093/ageing/afy169", type: "consensus-statement", year: 2019 },
    { id: "r2", citation: "Kirk B, Cawthon PM, Arai H, et al. The conceptual definition of sarcopenia: Delphi consensus from the Global Leadership Initiative in Sarcopenia (GLIS). Age Ageing. 2024;53(3):afae052.", pmid: "38520141", doi: "10.1093/ageing/afae052", type: "consensus-statement", year: 2024 },
    { id: "r3", citation: "Petermann-Rocha F, Balntzi V, Gray SR, et al. Global prevalence of sarcopenia and severe sarcopenia: a systematic review and meta-analysis. J Cachexia Sarcopenia Muscle. 2022;13(1):86-99.", pmid: "34816624", doi: "10.1002/jcsm.12783", type: "meta-analysis", year: 2022 },
    { id: "r4", citation: "Beaudart C, Zaaria M, Pasleau F, et al. Health outcomes of sarcopenia: a systematic review and meta-analysis. PLoS One. 2017;12(1):e0169548.", pmid: "28095426", doi: "10.1371/journal.pone.0169548", type: "meta-analysis", year: 2017 },
    { id: "r5", citation: "Breen L, Stokes KA, Churchward-Venne TA, et al. Two weeks of reduced activity decreases leg lean mass and induces \"anabolic resistance\" of myofibrillar protein synthesis in healthy elderly. J Clin Endocrinol Metab. 2013;98(6):2604-12.", pmid: "23589526", doi: "10.1210/jc.2013-1502", type: "basic-science", year: 2013 },
    { id: "r6", citation: "Peterson MD, Rhea MR, Sen A, et al. Resistance exercise for muscular strength in older adults: a meta-analysis. Ageing Res Rev. 2010;9(3):226-37.", pmid: "20385254", doi: "10.1016/j.arr.2010.03.004", type: "meta-analysis", year: 2010 },
    { id: "r7", citation: "Bahat G, Erdoğan T, İlhan B. SARC-F and other screening tests for sarcopenia. Curr Opin Clin Nutr Metab Care. 2022;25(1):37-42.", pmid: "34861669", doi: "10.1097/MCO.0000000000000801", type: "narrative-review", year: 2022 },
    { id: "r8", citation: "Dent E, Morley JE, Cruz-Jentoft AJ, et al. International Clinical Practice Guidelines for Sarcopenia (ICFSR): screening, diagnosis and management. J Nutr Health Aging. 2018;22(10):1148-1161.", pmid: "30498820", doi: "10.1007/s12603-018-1139-9", type: "clinical-practice-guideline", year: 2018 },
    { id: "r9", citation: "Bauer J, Biolo G, Cederholm T, et al. Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group. J Am Med Dir Assoc. 2013;14(8):542-59.", pmid: "23867520", doi: "10.1016/j.jamda.2013.05.021", type: "consensus-statement", year: 2013 },
    { id: "r10", citation: "Morton RW, Murphy KT, McKellar SR, et al. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.", pmid: "28698222", doi: "10.1136/bjsports-2017-097608", type: "meta-analysis", year: 2018 },
    { id: "r11", citation: "Hurst C, Robinson SM, Witham MD, et al. Resistance exercise as a treatment for sarcopenia: prescription and delivery. Age Ageing. 2022;51(2):afac003.", pmid: "35150587", doi: "10.1093/ageing/afac003", type: "narrative-review", year: 2022 },
    { id: "r12", citation: "Bernabei R, Landi F, Calvani R, et al. Multicomponent intervention to prevent mobility disability in frail older adults: randomised controlled trial (SPRINTT project). BMJ. 2022;377:e068788.", pmid: "35545258", doi: "10.1136/bmj-2021-068788", type: "rct", year: 2022 },
    { id: "r13", citation: "Malmstrom TK, Miller DK, Simonsick EM, et al. SARC-F: a symptom score to predict persons with sarcopenia at risk for poor functional outcomes. J Cachexia Sarcopenia Muscle. 2016;7(1):28-36.", pmid: "27066316", doi: "10.1002/jcsm.12048", type: "cohort", year: 2016 },
    { id: "r14", citation: "da Silva JSV, Seres DS, Sabino K, et al. ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract. 2020;35(2):178-195.", pmid: "32115791", doi: "10.1002/ncp.10474", type: "consensus-statement", year: 2020 }
  ],

  animation: {
    title: "How sarcopenia shows and develops",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, actor: "person", pose: "sit", root: { x: 0 } },
          { t: 1.8, actor: "person", pose: "sit-to-stand", root: { x: 0 } },
          { t: 3.2, actor: "person", pose: "sit", root: { x: 0 } },
          { t: 5.2, actor: "person", pose: "sit-to-stand", root: { x: 0 } },
          { t: 7, actor: "person", pose: "stand", root: { x: 0 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.2, 7], at: "thighR" }],
        captions: [
          { t: 0, text: "Getting out of a chair has slowly become harder." },
          { t: 1.8, text: "The first try fails and they drop back into the seat." },
          { t: 5.2, text: "A second, bigger effort is needed to stand." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "thighR", captions: [{ t: 0, text: "Looking at the muscle that does the lifting." }] },
      {
        type: "closeup", label: "Muscle loss", duration: 8, scene: "thigh-anterior",
        actions: [
          { t: 0, do: "fade", target: "rfCentralTendon", to: 0, dur: 0.1 },
          { t: 0, do: "highlight", target: "vastusLateralis" },
          { t: 0.3, do: "label", target: "vastusLateralis", text: "Quadriceps" },
          { t: 2.0, do: "atrophy", target: "vastusLateralis", amount: 0.8, dur: 3 },
          { t: 2.0, do: "atrophy", target: "vastusMedialis", amount: 0.8, dur: 3 },
          { t: 2.0, do: "atrophy", target: "rectusFemoris", amount: 0.8, dur: 3 },
          { t: 5.0, do: "label", target: "rectusFemoris", text: "Strength falls first" },
          { t: 6.2, do: "camera", target: "vastusLateralis", zoom: 1.4, dur: 1 }
        ],
        captions: [
          { t: 0, text: "A large, strong quadriceps gives reserve for daily tasks." },
          { t: 2.0, text: "Over years it loses nerve supply, fibres and quality." },
          { t: 5.0, text: "Weakness is the key sign, even when size looks normal." }
        ]
      },
      {
        type: "micro", label: "Fibre changes", duration: 9, tissue: "muscle-wasting",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.8, stage: "atrophy" }, { t: 3.8, stage: "fat-infiltration" }, { t: 5.8, stage: "resistance-training" }, { t: 7.5, stage: "regrowth" }],
        captions: [
          { t: 0, text: "Healthy muscle: large fibres with little fat between them." },
          { t: 1.8, text: "Fibres shrink as motor units are lost and activity falls." },
          { t: 3.8, text: "Fat moves into the muscle, lowering its quality." },
          { t: 5.8, text: "Hard, progressive resistance training is the main treatment." },
          { t: 7.5, text: "Fibres can regain size and strength." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H5" }
};
