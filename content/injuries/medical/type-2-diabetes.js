export default {
  id: "type-2-diabetes",
  name: "Type 2 diabetes",
  shortName: "Type 2 diabetes",
  aka: ["T2D", "T2DM", "type 2 diabetes mellitus", "adult-onset diabetes", "non-insulin-dependent diabetes", "high blood sugar"],
  region: "medical",
  tissues: ["multiple", "muscle"],
  onset: "gradual",
  mechanismType: ["metabolic", "genetic"],
  populations: ["adults, increasingly younger", "people with overweight or central obesity", "people with a family history", "people with previous gestational diabetes", "people who are physically inactive"],
  sports: [],
  urgency: "routine",
  summary: "High blood glucose from insulin resistance plus failing insulin secretion. Exercise is core treatment; screen for hypoglycaemia risk, eye, nerve, kidney, heart and foot complications first.",
  keyFacts: [
    { label: "How common", value: "About 537 million adults aged 20–79 had diabetes (all types) in 2021" },
    { label: "Core exercise dose", value: "150–300 minutes a week of moderate aerobic activity plus resistance training 2–3 days a week" },
    { label: "Effect of structured exercise", value: "HbA1c about 0.67% lower than control" },
    { label: "Hypoglycaemia risk", value: "Mainly with insulin, sulfonylureas or meglitinides" },
    { label: "Key tests", value: "HbA1c and fasting glucose" }
  ],
  overview: "Type 2 diabetes is a long-term condition in which tissues respond poorly to insulin and the pancreas cannot make enough to compensate [r2]. Glucose stays high and, over years, damages blood vessels, nerves, kidneys and eyes.\n\nAbout 537 million adults aged 20–79 were living with diabetes of all types in 2021, around 10.5% of that age group [r1].\n\nPhysiotherapists often treat people with diabetes who have come for something else. Exercise and less sitting are part of treatment, not an add-on [r3,r4], provided hypoglycaemia risk and complications are checked first.",

  epidemiology: {
    text: "Global diabetes prevalence in people aged 20–79 was estimated at 10.5% (536.6 million) in 2021, projected to reach 12.2% (783.2 million) in 2045; it was higher in urban than rural areas [r1]. Type 2 is the most common form. In adults at high risk, a lifestyle programme aiming for at least 7% weight loss and 150 minutes of activity a week cut the incidence of diabetes by 58% compared with placebo over about 2.8 years [r5].",
    riskFactors: {
      intrinsic: ["Age", "Family history and some ethnic backgrounds, including Aboriginal and Torres Strait Islander peoples", "Previous gestational diabetes or prediabetes (partly modifiable)", "Central obesity and insulin resistance (modifiable)"],
      extrinsic: ["Physical inactivity and long sitting (modifiable)", "Energy-dense diet (modifiable)", "Poor sleep", "Medicines such as glucocorticoids and some antipsychotics", "Socioeconomic disadvantage and limited access to care"]
    }
  },

  mechanism: {
    summary: "Insulin resistance in muscle and liver comes first; the pancreatic beta cells compensate until they fail. Fat tissue, gut hormones, alpha cells, kidney and brain also contribute [r2].",
    sequence: [
      "Excess energy and inactivity, on a genetic background, worsen insulin resistance.",
      "Muscle takes up less glucose and the liver releases too much.",
      "Beta cells make more insulin to compensate.",
      "Beta-cell function declines; glucose rises after meals and then when fasting.",
      "Years may pass without symptoms.",
      "Persistently high glucose damages small and large blood vessels and nerves."
    ],
    variants: [
      { name: "Steroid-induced hyperglycaemia", description: "Glucocorticoids raise glucose, often later in the day; relevant on wards." },
      { name: "Youth-onset type 2 diabetes", description: "Increasingly seen in adolescents." },
      { name: "Gestational diabetes", description: "Diabetes first found in pregnancy; raises later type 2 risk." }
    ]
  },

  anatomy: {
    text: "Glucose control depends on the pancreas, liver, skeletal muscle and fat, with signals from the gut, kidney and brain. Skeletal muscle is a major site of glucose disposal, and contracting muscle takes up glucose by a route that does not rely only on insulin.",
    structures: [
      { name: "Pancreatic beta cells", role: "Secrete insulin in response to glucose" },
      { name: "Pancreatic alpha cells", role: "Secrete glucagon" },
      { name: "Liver", role: "Stores and releases glucose" },
      { name: "Skeletal muscle", role: "Takes up and stores glucose, especially after meals and exercise" },
      { name: "Adipose tissue", role: "Stores fat and releases fatty acids and hormones" },
      { name: "Kidneys", role: "Reabsorb filtered glucose" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Eight contributors have been described: muscle and liver insulin resistance, beta-cell failure, increased fat breakdown, reduced incretin effect, excess glucagon, more glucose reabsorption by the kidney, and brain insulin resistance [r2]. By the time impaired glucose tolerance is found, much beta-cell function has already been lost [r2].\n\nOver years, high glucose with high blood pressure and lipids injures the retina, kidney filters and nerves, and speeds atherosclerosis in coronary, cerebral and leg arteries.",
    structures: [
      { name: "Retina", effect: "Retinopathy; new fragile vessels can bleed" },
      { name: "Kidneys", effect: "Albuminuria and chronic kidney disease" },
      { name: "Peripheral nerves", effect: "Loss of sensation, pain, weakness and balance problems" },
      { name: "Autonomic nerves", effect: "Abnormal heart rate, blood pressure and temperature responses" },
      { name: "Arteries", effect: "Coronary, cerebrovascular and peripheral artery disease" },
      { name: "Joints and soft tissue", effect: "Stiffness, frozen shoulder and slower tissue healing" }
    ],
    muscles: [
      { name: "Skeletal muscle overall", effect: "Insulin resistance; lower strength and fitness, faster loss with age" },
      { name: "Lower limb muscles", effect: "Weakness where neuropathy is present" },
      { name: "Respiratory and trunk muscles", effect: "Often deconditioned alongside low activity" }
    ],
    cellular: [
      { phase: "Insulin resistance", timing: "Years before diagnosis", description: "Signalling in muscle and liver cells is impaired; fat accumulates inside them [r2]." },
      { phase: "Compensation", timing: "Years", description: "Higher insulin output keeps glucose near normal." },
      { phase: "Beta-cell failure", timing: "Progressive", description: "Secretion falls and glucose rises [r2]." },
      { phase: "Complications", timing: "Often years later", description: "Vessel lining and nerve damage accumulate." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Higher risk of heart attack, stroke, heart failure and PAD; ischaemia can be silent" },
      { system: "Nervous", effect: "Peripheral and autonomic neuropathy, falls" },
      { system: "Renal", effect: "Kidney disease changes medicine handling and exercise planning" },
      { system: "Musculoskeletal", effect: "Sarcopenia, osteoarthritis and shoulder stiffness are common companions" },
      { system: "Psychological", effect: "Diabetes distress and depression affect self-management" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "A long-term condition. The phases below describe an exercise programme, not healing; glycaemic effects of exercise are judged over about 3 months with HbA1c.",
    healing: [
      { phase: "Screen and start", startDay: 0, endDay: 14, description: "Check medicines and complications; begin walking and less sitting." },
      { phase: "Build volume and strength", startDay: 14, endDay: 90, description: "Progress towards aerobic and resistance targets." },
      { phase: "Review glycaemic and fitness response", startDay: 90, endDay: 180, description: "Recheck HbA1c with the medical team; adjust." },
      { phase: "Lifelong maintenance", startDay: 180, endDay: 1825, description: "Keep activity up; yearly complication checks." }
    ],
    milestones: [
      { label: "First supervised session with glucose plan", day: 7 },
      { label: "HbA1c review", day: 90 },
      { label: "Weight-loss remission check (selected people)", day: 365, note: "Remission needs glucose-lowering medicines stopped under medical supervision" }
    ],
    returnToSport: "Most people can exercise and play sport, with a plan for glucose, hydration, feet and complications."
  },

  clinicalPresentation: {
    symptoms: ["Often none", "Thirst, frequent urination and tiredness", "Blurred vision", "Recurrent infections or slow-healing wounds", "Numb or painful feet"],
    signs: ["Raised HbA1c or fasting glucose", "Central obesity", "Reduced foot sensation or pulses", "Low fitness and grip or leg strength", "Skin changes such as dry feet or ulcers"]
  },

  assessment: {
    subjective: [
      "Medicines and timing: insulin, sulfonylurea, meglitinide (hypoglycaemia), SGLT2 inhibitor (ketoacidosis, dehydration), GLP-1 receptor agonist (nausea, weight loss), beta-blocker (blunted heart rate and hypoglycaemia warning).",
      "Recent glucose readings, hypoglycaemia episodes and awareness.",
      "Eye disease, recent laser or injections; kidney disease; foot ulcers; heart or leg artery disease.",
      "Chest pain, breathlessness, fainting, palpitations or claudication.",
      "Current activity, sitting time, goals and barriers."
    ],
    observation: ["General condition and hydration", "Feet and footwear", "Gait and balance"],
    palpation: ["Foot pulses and temperature", "Injection sites if relevant"],
    rangeOfMotion: ["Shoulder range (adhesive capsulitis)", "Ankle dorsiflexion and toe extension"],
    strength: ["Sit-to-stand test", "Grip strength", "Ankle and hip strength if neuropathy or falls"],
    neuro: ["10 g monofilament and vibration sense", "Balance with eyes open and closed"],
    functional: ["6-minute walk test", "30-second sit-to-stand", "Timed Up and Go in older adults"],
    specialTests: [
      { name: "Point-of-care glucose", purpose: "Safety before and after exercise in people at risk of hypoglycaemia or hyperglycaemia", procedure: "Capillary reading or continuous glucose monitor, interpreted against the local plan.", positive: "Below the local lower limit or above the upper limit", refs: [] },
      { name: "Ketone test", purpose: "Rule out ketosis when glucose is high or the person is unwell", procedure: "Blood or urine ketone measurement.", positive: "Moderate or high ketones", refs: [] },
      { name: "Postural blood pressure and resting heart rate", purpose: "Screen for autonomic neuropathy", procedure: "Lying then standing measurements.", positive: "Postural drop or fixed fast resting heart rate (clinical convention)", refs: [] }
    ],
    clinicalRules: [
      { name: "Pre-exercise glucose and ketone check", description: "Above 13.9 mmol/L with moderate or high ketones: do not start. Above 16.7 mmol/L without excess ketones: caution, hydrate, only if feeling well [r3]." }
    ],
    outcomeMeasures: [
      { name: "HbA1c (medical team)", use: "Glycaemic response over months" },
      { name: "6-minute walk test", use: "Walking capacity" },
      { name: "30-second sit-to-stand", use: "Leg strength and endurance" },
      { name: "Daily steps and weekly active minutes", use: "Behaviour change" }
    ],
    imaging: [
      { modality: "Blood tests", indication: "Diagnosis and monitoring", findings: "Commonly used diagnostic levels are HbA1c 6.5% (48 mmol/mol) or higher or fasting glucose 7.0 mmol/L or higher, usually confirmed (follow local policy)" },
      { modality: "Retinal screening", indication: "All people with diabetes, at intervals", findings: "Retinopathy grade guides exercise intensity" },
      { modality: "ECG or exercise test", indication: "Symptoms, known disease or vigorous exercise in higher-risk people [r3]", findings: "Ischaemia or arrhythmia" }
    ]
  },

  differentials: [
    { name: "Type 1 or latent autoimmune diabetes", distinguishing: "Weight loss, ketosis, autoantibodies, early insulin need." },
    { name: "Steroid-induced hyperglycaemia", distinguishing: "Follows glucocorticoid treatment." },
    { name: "Pancreatic disease", distinguishing: "History of pancreatitis, surgery or cystic fibrosis." },
    { name: "Endocrine causes (e.g. Cushing syndrome)", distinguishing: "Characteristic signs; specialist tests." },
    { name: "Peripheral arterial disease as a cause of walking limitation", id: "peripheral-arterial-disease", distinguishing: "Exertional calf pain, weak pulses, low ankle or toe pressures." }
  ],
  redFlags: [
    "Confusion, seizure or unresponsiveness: check glucose, call an ambulance; give nothing by mouth if they cannot swallow safely.",
    "Very high glucose with drowsiness, deep or fast breathing, vomiting, abdominal pain or fruity breath: emergency (ketoacidosis or hyperosmolar state), even if glucose is only moderately high on an SGLT2 inhibitor.",
    "Chest pain, new breathlessness or stroke signs: call an ambulance; heart attack may be atypical.",
    "Sudden visual loss, floaters or curtain over vision: urgent eye review.",
    "New foot ulcer or hot swollen foot: stop weight-bearing exercise and refer the same day."
  ],

  management: {
    principles: "Person-centred care combining activity, nutrition, sleep, weight management and medicines that protect heart and kidneys [r4]. Exercise is prescribed around the person's medicines, complications and preferences [r3].",
    medical: [
      { name: "Glucose-lowering and cardiorenal medicines", description: "Metformin, SGLT2 inhibitors, GLP-1 receptor agonists, sulfonylureas, insulin and others; SGLT2 inhibitors and GLP-1 agonists have heart and kidney outcome benefits in high-risk people [r4]. Physio: know which cause hypoglycaemia or dehydration.", evidence: "strong", recommendation: "recommended", refs: ["r4"] },
      { name: "Intensive weight management for remission", description: "In a primary care trial (diabetes under 6 years, not on insulin), 46% of the programme group and 4% of controls were in remission at 12 months [r6].", evidence: "moderate", recommendation: "consider", refs: ["r6"] },
      { name: "Bariatric (metabolic) surgery", description: "For selected people with obesity; exercise before and after is encouraged [r3].", evidence: "expert-opinion", recommendation: "consider", refs: ["r3"] },
      { name: "Retinal, kidney and foot screening", description: "Regular complication checks guide safe exercise.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Structured aerobic and resistance exercise", description: "Structured training lowered HbA1c by 0.67% against control; more than 150 minutes a week was associated with larger falls (0.89% vs 0.36%) [r8]. Combining aerobic and resistance training gave the greatest improvement [r9]. Dose: see the rehab stages [r3].", evidence: "strong", recommendation: "recommended", refs: ["r8", "r9", "r3"] },
      { name: "Supervision and structure rather than advice alone", description: "Activity advice alone was not associated with HbA1c change; advice combined with dietary advice was [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r8"] },
      { name: "Break up sitting with light walking", description: "Short light walking breaks lowered post-meal glucose and insulin more than sitting or standing breaks in single-day trials [r10].", evidence: "limited", recommendation: "recommended", refs: ["r10"] },
      { name: "Lifestyle programme to prevent diabetes", description: "For people with prediabetes: weight loss and at least 150 minutes a week of activity [r5].", evidence: "strong", recommendation: "recommended", refs: ["r5"] },
      { name: "Flexibility and balance training", description: "2–3 or more days a week, especially for older adults and people with neuropathy [r3].", evidence: "limited", recommendation: "recommended", refs: ["r3"] },
      { name: "Expecting lifestyle change to prevent heart attacks on its own", description: "In Look AHEAD, intensive weight-loss intervention improved fitness and risk factors but did not reduce cardiovascular events [r7]. Continue prescribed medicines.", evidence: "strong", recommendation: "not-recommended", refs: ["r7"] }
    ],
    education: [
      "Activity helps your glucose, heart, strength and mood, even without weight loss.",
      "Know whether your medicines can cause low glucose, and carry fast-acting carbohydrate if they can.",
      "Break up long sitting with a few minutes of walking.",
      "Check your feet daily and wear fitted shoes.",
      "Do not change medicine or insulin doses without your diabetes team's plan."
    ]
  },

  rehab: {
    overview: "Start at the person's current level and build frequency, then duration, then intensity. Use rating of perceived exertion (RPE) when beta-blockers or autonomic neuropathy make heart rate unreliable [r3].",
    stages: [
      {
        name: "Start safely (including inpatients)",
        timeframe: "Weeks 0–2",
        goals: ["Glucose plan agreed", "Move more, sit less", "Foot and eye risks identified"],
        precautions: ["Check glucose before and after if on insulin or insulin secretagogues", "Keep fast-acting carbohydrate at hand"],
        exercises: [
          { name: "Post-meal walking", dosage: "A few minutes after meals, building up (clinical convention)", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2 × 8–10, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Marching on the spot during sitting breaks", dosage: "1–3 minutes every 30–60 minutes of sitting (clinical convention)", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Seated band row", dosage: "2 × 10–15 light", figure: { pose: "ex-row", view: "lateral", props: ["chair", "resistance-band"] } }
        ],
        progressionCriteria: ["No unexplained hypoglycaemia around sessions", "10 minutes of continuous activity tolerated"]
      },
      {
        name: "Build to targets",
        timeframe: "Weeks 2–12",
        goals: ["150–300 minutes moderate aerobic activity a week", "Resistance training 2–3 days"],
        precautions: ["No more than 2 days in a row without aerobic activity [r3]", "Low-impact modes with neuropathy", "Severe or unstable retinopathy or diabetic kidney disease: no breath-holding or heavy lifting [r3]"],
        exercises: [
          { name: "Brisk walking or cycling", dosage: "3–7 days a week, RPE 11–12 on the 6–20 scale, building to 150–300 min/week [r3]", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Squat or leg press", dosage: "1–3 sets of 10–15, 50–69% 1RM, 2–3 non-consecutive days [r3]", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-ups", dosage: "2–3 × 10 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Row and press (8–10 exercises in total)", dosage: "1–3 × 10–15 [r3]", figure: { pose: "ex-overhead-press", view: "lateral", props: ["dumbbell"] } },
          { name: "Balance practice", dosage: "2–3 days a week", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Weekly target met for 2 or more weeks", "Glucose response predictable"]
      },
      {
        name: "Progress intensity and maintain",
        timeframe: "Month 3 onwards",
        goals: ["Add vigorous or interval work if screened", "Self-managed, enjoyable routine"],
        precautions: ["Medical clearance before activity more vigorous than brisk walking if symptomatic, long-standing, older or with complications [r3]", "No heavy or near-maximal lifting or vigorous intervals with unstable or severe retinopathy, or diabetic kidney disease or high blood pressure that rises sharply with effort [r3]"],
        exercises: [
          { name: "Intervals on bike or treadmill", dosage: "Vigorous bouts at RPE 14–17, 75–150 min/week or a mix with moderate [r3]", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Heavier resistance training", dosage: "70–85% 1RM, 2–3 days a week [r3]", figure: { pose: "ex-rdl", view: "lateral", props: ["barbell"] } },
          { name: "Sport, swimming or dancing", dosage: "As enjoyed; feet protected and intact" },
          { name: "Flexibility", dosage: "2–3 days a week, 10–30 s holds [r3]", figure: { pose: "ex-cat-camel", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Independent glucose management around exercise", "Plan for illness, travel and lapses"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Hypoglycaemia plan understood", "Complications screened and precautions agreed", "Appropriate footwear"],
    tests: ["6-minute walk test", "30-second sit-to-stand"]
  },
  prognosis: "Progression can be slowed and complications reduced with glucose, blood pressure and lipid care. Remission is possible for some after substantial weight loss: in DiRECT it was reached by 86% of those who lost 15 kg or more at 12 months [r6]. Remission needs ongoing monitoring.",
  prevention: [
    "Structured lifestyle programmes for people at high risk [r5].",
    "Regular aerobic and resistance activity and less prolonged sitting.",
    "Weight management and good sleep."
  ],
  clinicalPearls: [
    "Ask about medicines before asking about exercise: the hypoglycaemia plan depends on them.",
    "Delayed hypoglycaemia can follow long or hard sessions in people on insulin or secretagogues.",
    "A short walk after a meal is an easy first prescription.",
    "Unexplained high glucose may signal infection, especially with a foot wound."
  ],
  related: ["diabetic-foot-disease", "diabetic-peripheral-neuropathy", "chronic-kidney-disease", "peripheral-arterial-disease", "frozen-shoulder"],

  safety: {
    beforeTreatment: [
      "Confirm medicines and doses taken today, last meal and recent hypoglycaemia; insulin and insulin secretagogues raise exercise hypoglycaemia risk [r3].",
      "Check glucose in at-risk people; a common local starting floor is about 5 mmol/L, with carbohydrate first if lower (clinical convention; follow local policy).",
      "If glucose is above 13.9 mmol/L with moderate or high ketones, do not exercise; above 16.7 mmol/L without them, use caution and hydrate [r3].",
      "On an SGLT2 inhibitor, ketoacidosis can occur with near-normal glucose [r3]: if unwell, fasting or post-operative, ask for a ketone check before exercise (clinical convention; follow local policy).",
      "Screen eyes, feet, kidneys, heart symptoms and autonomic signs; inspect the feet before and after weight-bearing exercise if sensation or pulses are reduced.",
      "Check resting blood pressure and heart rate; do not exercise above about 200 systolic or 110 diastolic (clinical convention; follow local policy)."
    ],
    stopCriteria: [
      "Sweating, tremor, hunger, odd behaviour or glucose below 4 mmol/L: stop, give about 15 g fast-acting carbohydrate if safe to swallow, recheck in about 15 minutes and repeat if needed (clinical convention; follow local policy). Severe episode: glucagon if trained and available, call an ambulance.",
      "Chest pain, faintness, unusual breathlessness or palpitations: stop and escalate. Ischaemia may be silent, so treat unexplained sudden fatigue, sweating or nausea as possible cardiac symptoms once glucose is checked (clinical convention).",
      "Visual disturbance or new floaters: stop and arrange urgent eye review.",
      "Vomiting, abdominal pain, drowsiness or deep breathing: emergency assessment for ketoacidosis."
    ],
    precautions: [
      "Unstable or untreated proliferative retinopathy, recent panretinal laser or recent eye surgery: exercise is contraindicated; with severe retinopathy avoid breath-holding, heavy lifting, jarring and head-down positions [r3].",
      "Autonomic neuropathy: hypoglycaemia may be missed, blood pressure and temperature control abnormal; monitor by RPE, avoid heat and dehydration [r3].",
      "Peripheral neuropathy: inspect feet, limit trauma; no aquatic exercise with an unhealed plantar ulcer [r3].",
      "Kidney disease: avoid large blood pressure rises and breath-holding [r3].",
      "Beta-blockers blunt heart rate and may mask hypoglycaemia [r3]."
    ]
  },

  references: [
    { id: "r1", citation: "Sun H, Saeedi P, Karuranga S, et al. IDF Diabetes Atlas: Global, regional and country-level diabetes prevalence estimates for 2021 and projections for 2045. Diabetes Res Clin Pract. 2022;183:109119.", pmid: "34879977", doi: "10.1016/j.diabres.2021.109119", type: "cross-sectional", year: 2022 },
    { id: "r2", citation: "Defronzo RA. Banting Lecture. From the triumvirate to the ominous octet: a new paradigm for the treatment of type 2 diabetes mellitus. Diabetes. 2009;58(4):773-95.", pmid: "19336687", doi: "10.2337/db09-9028", type: "narrative-review", year: 2009 },
    { id: "r3", citation: "Kanaley JA, Colberg SR, Corcoran MH, et al. Exercise/Physical Activity in Individuals with Type 2 Diabetes: A Consensus Statement from the American College of Sports Medicine. Med Sci Sports Exerc. 2022;54(2):353-368.", pmid: "35029593", doi: "10.1249/MSS.0000000000002800", type: "consensus-statement", year: 2022 },
    { id: "r4", citation: "Davies MJ, Aroda VR, Collins BS, et al. Management of Hyperglycemia in Type 2 Diabetes, 2022. A Consensus Report by the American Diabetes Association (ADA) and the European Association for the Study of Diabetes (EASD). Diabetes Care. 2022;45(11):2753-2786.", pmid: "36148880", doi: "10.2337/dci22-0034", type: "consensus-statement", year: 2022 },
    { id: "r5", citation: "Knowler WC, Barrett-Connor E, Fowler SE, et al. Reduction in the incidence of type 2 diabetes with lifestyle intervention or metformin. N Engl J Med. 2002;346(6):393-403.", pmid: "11832527", doi: "10.1056/NEJMoa012512", type: "rct", year: 2002 },
    { id: "r6", citation: "Lean ME, Leslie WS, Barnes AC, et al. Primary care-led weight management for remission of type 2 diabetes (DiRECT): an open-label, cluster-randomised trial. Lancet. 2018;391(10120):541-551.", pmid: "29221645", doi: "10.1016/S0140-6736(17)33102-1", type: "rct", year: 2018 },
    { id: "r7", citation: "Look AHEAD Research Group, Wing RR, Bolin P, et al. Cardiovascular effects of intensive lifestyle intervention in type 2 diabetes. N Engl J Med. 2013;369(2):145-54.", pmid: "23796131", doi: "10.1056/NEJMoa1212914", type: "rct", year: 2013 },
    { id: "r8", citation: "Umpierre D, Ribeiro PA, Kramer CK, et al. Physical activity advice only or structured exercise training and association with HbA1c levels in type 2 diabetes: a systematic review and meta-analysis. JAMA. 2011;305(17):1790-9.", pmid: "21540423", doi: "10.1001/jama.2011.576", type: "meta-analysis", year: 2011 },
    { id: "r9", citation: "Sigal RJ, Kenny GP, Boulé NG, et al. Effects of aerobic training, resistance training, or both on glycemic control in type 2 diabetes: a randomized trial. Ann Intern Med. 2007;147(6):357-69.", pmid: "17876019", doi: "10.7326/0003-4819-147-6-200709180-00005", type: "rct", year: 2007 },
    { id: "r10", citation: "Buffey AJ, Herring MP, Langley CK, et al. The Acute Effects of Interrupting Prolonged Sitting Time in Adults with Standing and Light-Intensity Walking on Biomarkers of Cardiometabolic Health in Adults: A Systematic Review and Meta-analysis. Sports Med. 2022;52(8):1765-1787.", pmid: "35147898", doi: "10.1007/s40279-022-01649-4", type: "meta-analysis", year: 2022 }
  ],

  animation: {
    title: "How type 2 diabetes develops",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "office",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, actor: "person", pose: "sit-desk", root: { x: 0 } },
          { t: 3, actor: "person", pose: "typing", root: { x: 0 } },
          { t: 6, actor: "person", pose: "sit-desk", root: { x: 0 } }
        ],
        props: [{ id: "chair", type: "chair" }, { id: "desk", type: "desk" }],
        highlights: [{ t: [1.5, 4], at: "abdomen" }],
        captions: [
          { t: 0, text: "Type 2 diabetes usually builds quietly over years." },
          { t: 2.2, text: "Long sitting means large muscles take up little glucose." },
          { t: 4.2, text: "Many people feel well until a blood test finds it." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "abdomen", captions: [{ t: 0, text: "Inside, the pancreas and liver are central." }] },
      {
        type: "closeup", label: "Pancreas and liver", duration: 8, scene: "abdomen-anterior",
        actions: [
          { t: 0, do: "highlight", target: "liver" },
          { t: 0.3, do: "label", target: "liver", at: "lungBaseRight", text: "Releases too much glucose" },
          { t: 2.6, do: "fade", target: "stomach", to: 0.12 },
          { t: 2.6, do: "fade", target: "largeBowel", to: 0.12 },
          { t: 2.6, do: "fade", target: "smallBowel", to: 0.12 },
          { t: 2.6, do: "fade", target: "liver", to: 0.35 },
          { t: 2.6, do: "camera", at: "pancreasMid", zoom: 1.4, dur: 1 },
          { t: 2.8, do: "unhighlight", target: "liver" },
          { t: 2.8, do: "highlight", target: "pancreas" },
          { t: 3.0, do: "label", target: "pancreas", at: "pancreasMid", text: "Beta cells struggle" },
          { t: 4.5, do: "atrophy", target: "pancreas", amount: 0.3, dur: 2 },
          { t: 6.0, do: "highlight", target: "rightKidney" },
          { t: 6.0, do: "highlight", target: "leftKidney" },
          { t: 6.2, do: "label", target: "rightKidney", at: "rightKidneyCentre", text: "Kidneys reabsorb glucose" }
        ],
        captions: [
          { t: 0, text: "The liver keeps releasing glucose although levels are already high." },
          { t: 2.8, text: "The pancreas works harder, then its insulin output falls." },
          { t: 6.2, text: "Kidneys, gut, fat and brain also contribute." }
        ]
      },
      {
        type: "micro", label: "Vessel damage", duration: 9, tissue: "artery",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.8, stage: "endothelial-injury" }, { t: 3.6, stage: "fatty-streak" }, { t: 5.4, stage: "plaque" }, { t: 7.3, stage: "stabilised" }],
        captions: [
          { t: 0, text: "A healthy artery has a smooth, responsive lining." },
          { t: 1.8, text: "High glucose, pressure and lipids injure that lining." },
          { t: 3.6, text: "Fatty material collects in the wall." },
          { t: 5.4, text: "Plaque narrows arteries to the heart, brain and legs." },
          { t: 7.3, text: "Activity, medicines and risk-factor care protect the vessels." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H6" }
};
