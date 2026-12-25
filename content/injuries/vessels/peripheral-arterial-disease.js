export default {
  id: "peripheral-arterial-disease",
  name: "Peripheral arterial disease",
  shortName: "Peripheral arterial disease",
  aka: ["PAD", "peripheral artery disease", "peripheral vascular disease", "PVD", "intermittent claudication", "poor circulation", "chronic limb-threatening ischaemia"],
  region: "vessels",
  tissues: ["vascular", "muscle"],
  onset: "gradual",
  mechanismType: ["vascular", "degenerative", "metabolic"],
  populations: ["older adults", "people who smoke or used to smoke", "people with diabetes", "people with coronary or cerebrovascular disease"],
  sports: [],
  urgency: "routine",
  summary: "Narrowed leg arteries from atherosclerosis. Classic calf pain on walking eases with rest, though many people have other or no symptoms. Structured walking exercise is first-line care.",
  keyFacts: [
    { label: "Key test", value: "Ankle-brachial index (ABI); 0.90 or lower indicates PAD" },
    { label: "Key treatment", value: "Walking exercise into moderate leg discomfort, ideally supervised, plus cardiovascular risk reduction" },
    { label: "Classic symptom", value: "Calf pain on walking that settles with rest, though only a minority have it" },
    { label: "Prevalence", value: "About 202 million people worldwide were living with PAD in 2010" },
    { label: "Emergency", value: "Sudden cold, pale, painful or numb limb; rest pain, ulcers or gangrene need urgent vascular review" }
  ],
  overview: "Peripheral arterial disease (PAD) is atherosclerotic narrowing of the arteries supplying the legs. It is a marker of disease throughout the arterial system, so the risk of heart attack, stroke and death is raised even in people without leg symptoms [r1]. It ranges from no symptoms, through walking-related leg symptoms, to chronic limb-threatening ischaemia and acute limb ischaemia, which guidelines manage as distinct presentations [r2].\n\nOnly a minority of people have classic claudication; many describe atypical leg symptoms, and walking ability declines even without any [r1]. That makes physiotherapists important both for finding the condition and for delivering exercise, which improves pain-free and maximum walking distance [r3].",

  epidemiology: {
    text: "A global analysis defining PAD as an ABI of 0.90 or less estimated 202 million people living with it in 2010. In high-income countries prevalence rose from about 5% at age 45–49 to about 18–19% at age 85–89, with similar rates in men and women. Current smoking was a strong risk factor (odds ratio 2.72 in high-income countries), followed by diabetes (1.88), hypertension (1.55) and high cholesterol (1.19) [r4].",
    riskFactors: {
      intrinsic: [
        "Increasing age [r4]",
        "Diabetes [r4]",
        "High blood pressure and high cholesterol (modifiable with treatment) [r4]"
      ],
      extrinsic: [
        "Smoking, the most important modifiable factor [r4]",
        "Low physical activity, which adds to muscle deconditioning [r1]"
      ]
    }
  },

  mechanism: {
    summary: "Atherosclerotic plaque narrows the leg arteries over years. At rest flow is often enough, but walking raises the muscle's oxygen demand beyond supply, producing leg symptoms that settle with rest.",
    sequence: [
      "Smoking, diabetes, blood pressure and lipids injure the artery lining.",
      "Lipid and inflammatory cells build a plaque in the aorta, iliac, femoral, popliteal or tibial arteries.",
      "The narrowed vessel cannot increase flow enough during walking.",
      "The working calf becomes short of oxygen and aches or cramps.",
      "The person stops, demand falls and the pain eases; many begin to walk less.",
      "Inactivity and repeated ischaemia further weaken the muscle.",
      "In advanced disease, flow is inadequate at rest, causing rest pain and non-healing wounds."
    ],
    variants: [
      { name: "Aortoiliac disease", description: "Buttock and thigh symptoms." },
      { name: "Femoropopliteal and tibial disease", description: "Calf or foot symptoms; tibial disease is common with diabetes." },
      { name: "Chronic limb-threatening ischaemia", description: "Rest pain, ulcers or gangrene; needs revascularisation assessment [r2,r5]." },
      { name: "Acute limb ischaemia", description: "Sudden loss of perfusion from embolism or thrombosis: an emergency." }
    ]
  },

  anatomy: {
    text: "Blood reaches the leg from the aorta through the iliac arteries to the common femoral artery, the superficial femoral artery through the adductor canal, the popliteal artery behind the knee and the three tibial arteries to the foot. The calf is a heavy consumer of oxygen during walking, which is why it is usually where symptoms appear.",
    structures: [
      { name: "Iliac arteries", role: "Supply the buttock and thigh." },
      { name: "Superficial femoral artery", role: "Main channel to the lower leg; a common narrowing site." },
      { name: "Popliteal and tibial arteries", role: "Supply the calf and foot." },
      { name: "Arterial endothelium", role: "Releases nitric oxide to widen vessels when demand rises." },
      { name: "Calf muscles", role: "Power walking; depend on increased flow during exercise." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Plaque narrowing is the starting point, but it does not explain all of the disability: the link between ankle pressure and walking ability is inconsistent. Endothelial dysfunction, altered muscle structure, poorly functioning mitochondria and inflammation also limit exercise [r1].\n\nPeople with PAD can show smaller, less dense and more fatty calf muscle, more muscle cell death, fewer type I fibres and fewer capillaries [r1]. These muscle changes are targets for rehabilitation, which improves walking without reliably changing the ABI [r1,r3].",
    structures: [
      { name: "Leg arteries", effect: "Stenosis or occlusion by plaque, with thrombosis in acute events." },
      { name: "Endothelium", effect: "Less nitric oxide and a blunted dilator response [r1]." },
      { name: "Skin and foot", effect: "In advanced disease, poor healing, ulcers and gangrene." },
      { name: "Heart and brain arteries", effect: "Atherosclerosis usually affects these too, raising cardiovascular risk [r1]." }
    ],
    muscles: [
      { name: "Calf muscles", effect: "Reduced area and density, more fat, fewer type I fibres and capillaries [r1]." },
      { name: "Lower limb generally", effect: "Weakness and reduced endurance from ischaemia and inactivity [r1]." }
    ],
    cellular: [
      { phase: "Endothelial injury and fatty streak", timing: "Years", description: "Risk factors disturb the artery lining and lipid-laden cells gather." },
      { phase: "Plaque growth", timing: "Years", description: "A fibrous, lipid and calcified plaque narrows the lumen; inflammation is linked to progression [r1]." },
      { phase: "Exercise ischaemia", timing: "Minutes, repeated", description: "Demand outstrips supply; mitochondrial dysfunction and oxidative stress follow [r1]." },
      { phase: "Thrombosis", timing: "Sudden", description: "Plaque disruption or embolus can close an artery." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Raised risk of myocardial infarction, stroke and death [r1]." },
      { system: "Musculoskeletal", effect: "Loss of walking capacity and faster functional decline [r1]." },
      { system: "Nervous", effect: "Ischaemic pain; diabetic neuropathy can hide symptoms and injury." },
      { system: "Immune", effect: "Higher inflammatory markers relate to poorer walking [r1]." },
      { system: "Psychological", effect: "Lower quality of life and more depression [r1]." }
    ]
  },

  grading: {
    system: "Fontaine stages (clinical convention)",
    grades: [
      { grade: "I", description: "No symptoms, abnormal testing." },
      { grade: "II", description: "Intermittent claudication; often split by walking distance." },
      { grade: "III", description: "Ischaemic pain at rest, often at night.", prognosis: "Limb-threatening; refer urgently." },
      { grade: "IV", description: "Ulcers or gangrene.", prognosis: "Limb-threatening; refer urgently." }
    ]
  },

  timeframes: {
    summary: "PAD is lifelong. The phases below are those of an exercise program, not of healing; a common clinical convention is at least 12 weeks of supervised training, then ongoing independent walking.",
    healing: [
      { phase: "Assessment and start", startDay: 0, endDay: 14, description: "Baseline walking test, risk review and first sessions." },
      { phase: "Supervised or coached training", startDay: 14, endDay: 84, description: "Progressive walking with rest intervals." },
      { phase: "Long-term maintenance", startDay: 84, endDay: 365, description: "Independent walking, strength work and risk factor care." }
    ],
    milestones: [
      { label: "Baseline test and program", day: 1 },
      { label: "First re-test", day: 84, note: "Clinical convention." },
      { label: "One-year review", day: 365, note: "A home program at symptom-provoking pace improved walk distance over 12 months [r6]." }
    ],
    returnToSport: "Most activity is encouraged. Set goals around walking distance, work, shopping and leisure. Limb-threatening disease, wounds or recent revascularisation need medical clearance."
  },

  clinicalPresentation: {
    symptoms: ["Calf, thigh or buttock ache or cramp on walking, eased by rest", "Atypical leg fatigue or discomfort, or no symptoms", "Slower walking and giving up activities", "Night or rest pain in the foot, eased by hanging the leg down", "Slow-healing foot wounds"],
    signs: ["Weak or absent foot pulses", "Cool, pale or shiny skin with hair loss", "Low ankle-brachial index", "Ulcers or blackened tissue in advanced disease", "Reduced six-minute walk distance"]
  },

  assessment: {
    subjective: [
      "Where the leg symptoms are, what distance or pace brings them on and how long rest takes to settle them",
      "Rest or night pain, wounds, sudden change",
      "Smoking, diabetes, blood pressure, lipids, heart disease and stroke history",
      "Chest pain or breathlessness on exertion",
      "Previous stent or bypass, medicines including antiplatelets or anticoagulants"
    ],
    observation: ["Skin colour, temperature, hair and nails", "Feet and between toes for wounds or pressure areas", "Footwear and gait"],
    palpation: ["Femoral, popliteal, dorsalis pedis and posterior tibial pulses", "Skin temperature compared side to side"],
    rangeOfMotion: ["Ankle, knee and hip range that affects walking"],
    strength: ["Calf endurance with heel raises, sit-to-stand and hip strength"],
    neuro: ["Foot sensation (especially with diabetes)", "Screen the lumbar spine where symptoms suggest neurogenic claudication"],
    functional: ["Six-minute walk or graded treadmill test recording onset of pain and maximum distance", "Balance and falls screen"],
    specialTests: [
      { name: "Ankle-brachial index", purpose: "Confirm arterial disease", procedure: "Doppler systolic pressure at each ankle divided by the higher arm pressure, at rest, using a standardised method [r7].", positive: "0.90 or lower indicates PAD [r1,r2,r4]; 0.91–0.99 is borderline, 1.00–1.40 normal, and above 1.40 means the arteries cannot be compressed, so toe pressures are needed [r2].", refs: ["r1", "r2", "r4", "r7"] },
      { name: "Exercise ankle-brachial index", purpose: "Detect disease when the resting value is normal but symptoms fit", procedure: "Repeat pressures after treadmill walking.", positive: "A clear fall in ankle pressure after exercise; the guideline advises this test when symptoms fit but the resting ABI is above 0.90 and not above 1.40 [r2].", refs: ["r2"] },
      { name: "Graded treadmill or six-minute walk test", purpose: "Measure capacity and set the program", procedure: "Record distance or time to first pain, to stopping, and total.", positive: "Early symptom onset and reduced distance; repeat to track change.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Six-minute walk distance", use: "Functional walking capacity [r6]" },
      { name: "Treadmill pain-free and maximum walking distance", use: "Main trial outcomes for exercise [r3]" },
      { name: "Walking Impairment Questionnaire", use: "Self-reported walking difficulty [r8]" },
      { name: "Claudication pain scale (0–5)", use: "Set exercise intensity [r1]" }
    ],
    imaging: [
      { modality: "Duplex ultrasound", indication: "Locate disease and follow grafts or stents", findings: "Flow velocity changes and occlusions." },
      { modality: "CT or MR angiography", indication: "Planning revascularisation", findings: "Map of stenoses and run-off." },
      { modality: "Toe pressures", indication: "ABI above 1.40, or suspected limb-threatening ischaemia", findings: "A toe-brachial index of 0.70 or less is abnormal; toe pressure below 30 mmHg reflects severe ischaemia [r2]." }
    ]
  },

  differentials: [
    { name: "Lumbar spinal stenosis (neurogenic claudication)", id: "lumbar-spinal-stenosis", distinguishing: "Eases with sitting or bending forward rather than just stopping; pulses normal." },
    { name: "Deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "Swollen warm leg, not exertion-limited." },
    { name: "Chronic exertional compartment syndrome", id: "chronic-exertional-compartment-syndrome", distinguishing: "Younger exercising people, tight compartments, slower settling." },
    { name: "Popliteal artery entrapment", distinguishing: "Younger athletic person without vascular risk; pulses change with ankle position." },
    { name: "Hip or knee osteoarthritis", distinguishing: "Joint-line pain and stiffness, painful on weight-bearing from the first step." },
    { name: "Venous disease", id: "chronic-venous-insufficiency", distinguishing: "Heaviness and swelling, ulcers around the gaiter area, eased by elevation." }
  ],
  redFlags: [
    "Sudden painful, pale, pulseless, cold, numb or weak limb: acute limb ischaemia, a vascular emergency [r2]. Call an ambulance, or the rapid response team on a ward; do not exercise, compress or heat the limb. Not every sign need be present.",
    "Ischaemic rest pain, non-healing ulcer or gangrene: chronic limb-threatening ischaemia, usually defined by symptoms for more than 2 weeks [r2]. Do not wait 2 weeks: arrange urgent vascular review for new rest pain or tissue loss.",
    "A hot, swollen, discharging foot wound or fever, especially with diabetes: same-day medical care.",
    "Chest pain, breathlessness out of proportion or new neurological signs during exercise: stop and call an ambulance."
  ],

  management: {
    principles: "Treat both the leg and the whole arterial system: stop smoking, manage blood pressure, lipids and glucose, take antithrombotic medicine as prescribed and exercise. Exercise is delivered with structure, coaching and progression, because advice alone does much less [r9].",
    medical: [
      { name: "Cardiovascular risk management", description: "Smoking cessation, statins, blood pressure and diabetes care, and antiplatelet therapy, as set out in the guideline [r2].", evidence: "strong", recommendation: "recommended", refs: ["r2"] },
      { name: "Low-dose rivaroxaban with aspirin", description: "In stable peripheral or carotid disease it reduced major cardiovascular and limb events compared with aspirin alone, with more major bleeding [r10]. Selected people.", evidence: "strong", recommendation: "consider", refs: ["r10"] },
      { name: "Revascularisation for claudication", description: "Considered when exercise and medical care are not enough. In aortoiliac disease, supervised exercise gave a larger gain in treadmill walking time at 6 months than stenting, while some quality of life scores favoured stenting [r8].", evidence: "moderate", recommendation: "consider", refs: ["r8"] },
      { name: "Revascularisation for limb-threatening ischaemia", description: "In people with a suitable saphenous vein, surgery-first had fewer major limb events or deaths than endovascular-first; without it the two were similar [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] }
    ],
    physio: [
      { name: "Supervised walking exercise", description: "Improves maximal walking distance more than home programs or advice [r9]. A published prescription: 3–5 days a week, walk to mild–moderate pain (3–4 of 5), rest until it goes, repeat, up to about 50 minutes including rests [r1].", evidence: "strong", recommendation: "recommended", refs: ["r9", "r1", "r3"] },
      { name: "Structured home walking at symptom-provoking pace", description: "With coaching, walking that brought on moderate to severe leg symptoms improved six-minute walk distance over 12 months [r6]. An earlier Cochrane review found home programs not clearly better than walking advice, so coaching and intensity matter [r9].", evidence: "conflicting", recommendation: "recommended", refs: ["r6", "r9"] },
      { name: "Low-intensity, pain-free home walking", description: "In the same trial it was no better than no exercise for walking distance [r6].", evidence: "moderate", recommendation: "not-recommended", refs: ["r6"] },
      { name: "Walking advice alone", description: "Much less effective than supervised exercise [r9].", evidence: "moderate", recommendation: "not-recommended", refs: ["r9"] },
      { name: "Resistance, arm cycling and other modes", description: "Useful additions, or alternatives for people who cannot walk for exercise [r1].", evidence: "limited", recommendation: "consider", refs: ["r1"] },
      { name: "Foot care education", description: "Daily foot checks and protective footwear; podiatry referral.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "Leg discomfort during the walking program is expected and is part of the training; rest, then go again.",
      "Stopping smoking is one of the most useful things you can do.",
      "Walking exercise improves how far you can go, even though the ankle pressure may not change.",
      "Check your feet daily and report any wound.",
      "A sudden cold, pale, numb or painful leg is an emergency."
    ]
  },

  rehab: {
    overview: "Interval walking is the core. Start from the baseline test, work into moderate claudication, rest to relief and repeat; increase the speed or incline once longer bouts are possible. Screen the heart first, and watch for cardiac symptoms as capacity grows [r1].",
    stages: [
      {
        name: "Assess and start",
        timeframe: "Weeks 1–2",
        goals: ["Baseline walk test", "Learn the pain scale and interval method"],
        precautions: ["Medical clearance if limb-threatening disease, wounds, unstable heart disease or planned revascularisation"],
        exercises: [
          { name: "Interval walking", dosage: "3 days a week, bouts to 3–4 of 5 claudication pain, seated rest to relief, 20–30 min total (starting volume, clinical convention)", cues: "Walk until moderate, not until you cannot", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Sit-to-stand", dosage: "2 × 8–10, 2 days a week", cues: "Controlled", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Heel raises", dosage: "2 × 10, 2 days a week, to comfortable fatigue", cues: "Full height", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["No cardiac symptoms or wound problems", "Understands intensity and rest rules"]
      },
      {
        name: "Build walking capacity",
        timeframe: "Weeks 3–12",
        goals: ["Longer walking bouts", "Total session near 50 minutes with rests"],
        precautions: ["Check feet and footwear each session"],
        exercises: [
          { name: "Supervised treadmill intervals", dosage: "3–5 days a week, pain 3–4 of 5, rest to relief, up to 50 min including rests", cues: "Raise grade or speed when an 8-minute bout is possible", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Lower-limb resistance training", dosage: "2 days a week, 1–3 × 8–15 repetitions", cues: "All major groups", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Arm or leg cycling", dosage: "10–20 min, 40–60% heart rate reserve", cues: "Use when walking is limited", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Longer pain-free and maximum walking distance on re-test", "Manages a weekly plan independently"]
      },
      {
        name: "Independent long-term",
        timeframe: "Month 4 onward",
        goals: ["Keep the gains", "Sustain risk factor changes"],
        precautions: ["Report new rest pain, wounds or a sudden drop in walking distance"],
        exercises: [
          { name: "Outdoor interval walking", dosage: "Up to 5 days a week, up to 50 min, at a pace that brings on symptoms", cues: "Log distance or steps", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Strength maintenance", dosage: "2 days a week", cues: "Progress load gently" },
          { name: "General activity", dosage: "Break up sitting; add enjoyable activity on most days", cues: "Every bout counts" }
        ],
        progressionCriteria: ["Stable or improving walk distance", "Annual vascular and risk review booked"]
      }
    ]
  },

  safety: {
    beforeTreatment: [
      "Ask about chest pain, breathlessness and known heart or cerebrovascular disease; obtain clearance or exercise testing where indicated [r1].",
      "Check blood pressure, heart rate and, with diabetes, glucose (clinical convention; follow local policy).",
      "Inspect feet for wounds, infection and colour change.",
      "Check for recent stent, bypass or wound and the surgeon's activity orders."
    ],
    stopCriteria: [
      "Chest pain, unusual breathlessness, dizziness or palpitations: stop and follow emergency procedure.",
      "Sudden severe leg pain, pallor, coldness or numbness: stop and call an ambulance.",
      "Leg pain that does not settle with rest as usual, or pain at rest: stop and refer."
    ],
    precautions: [
      "Defer exercise training with foot ulcers or rest pain, or before planned revascularisation, until treated and stable [r1].",
      "No heat packs on an ischaemic foot. No sustained compression (stockings or elastic bandages) with an ABI below 0.6, ankle pressure below 60 mmHg or toe pressure below 30 mmHg [r11]; with an ABI below 0.9, any compression needs close skin and circulation checks [r11]. Some local policies set stricter cut-offs, and an ABI above 1.40 cannot be relied on [r2].",
      "Antithrombotic medicines raise bleeding risk; manage falls.",
      "Beta-blockers change heart rate targets; use perceived exertion."
    ]
  },

  returnToSport: {
    criteria: ["Stable disease with no limb-threatening signs", "Cardiac symptoms screened", "Wounds healed or cleared by the team", "Can self-manage intensity using symptoms"],
    tests: ["Six-minute walk distance", "Pain-free and maximum treadmill distance"]
  },
  prognosis: "With exercise, pain-free and maximum walking distance improve and gains can last up to two years, but the ABI does not improve and no effect on amputation or death has been shown [r3]. Cardiovascular risk is the main threat to life [r1].",
  prevention: [
    "Do not smoke, and get help to stop.",
    "Treat blood pressure, lipids and diabetes.",
    "Stay physically active.",
    "Check feet and pulses in people at high risk."
  ],
  clinicalPearls: [
    "Ask about slowing down or giving up activities, not only about pain.",
    "A normal resting ABI with a convincing history needs an exercise test.",
    "Pain-free strolling is not the training dose [r6].",
    "A sudden change in claudication distance is a referral, not a progression problem."
  ],
  related: ["deep-vein-thrombosis", "aortic-aneurysm-dissection", "lumbar-spinal-stenosis", "chronic-venous-insufficiency"],

  references: [
    { id: "r1", citation: "Hamburg NM, Balady GJ. Exercise rehabilitation in peripheral artery disease: functional impact and mechanisms of benefits. Circulation. 2011;123(1):87-97.", pmid: "21200015", doi: "10.1161/CIRCULATIONAHA.109.881888", type: "narrative-review", year: 2011 },
    { id: "r2", citation: "Gornik HL, Aronow HD, Goodney PP, et al. 2024 ACC/AHA/AACVPR/APMA/ABC/SCAI/SVM/SVN/SVS/SIR/VESS Guideline for the Management of Lower Extremity Peripheral Artery Disease: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. Circulation. 2024;149(24):e1313-e1410.", pmid: "38743805", doi: "10.1161/CIR.0000000000001251", type: "clinical-practice-guideline", year: 2024 },
    { id: "r3", citation: "Lane R, Harwood A, Watson L, et al. Exercise for intermittent claudication. Cochrane Database Syst Rev. 2017;12(12):CD000990.", pmid: "29278423", doi: "10.1002/14651858.CD000990.pub4", type: "systematic-review", year: 2017 },
    { id: "r4", citation: "Fowkes FG, Rudan D, Rudan I, et al. Comparison of global estimates of prevalence and risk factors for peripheral artery disease in 2000 and 2010: a systematic review and analysis. Lancet. 2013;382(9901):1329-40.", pmid: "23915883", doi: "10.1016/S0140-6736(13)61249-0", type: "systematic-review", year: 2013 },
    { id: "r5", citation: "Farber A, Menard MT, Conte MS, et al. Surgery or Endovascular Therapy for Chronic Limb-Threatening Ischemia. N Engl J Med. 2022;387(25):2305-2316.", pmid: "36342173", doi: "10.1056/NEJMoa2207899", type: "rct", year: 2022 },
    { id: "r6", citation: "McDermott MM, Spring B, Tian L, et al. Effect of Low-Intensity vs High-Intensity Home-Based Walking Exercise on Walk Distance in Patients With Peripheral Artery Disease: The LITE Randomized Clinical Trial. JAMA. 2021;325(13):1266-1276.", pmid: "33821898", doi: "10.1001/jama.2021.2536", type: "rct", year: 2021 },
    { id: "r7", citation: "Aboyans V, Criqui MH, Abraham P, et al. Measurement and interpretation of the ankle-brachial index: a scientific statement from the American Heart Association. Circulation. 2012;126(24):2890-909.", pmid: "23159553", doi: "10.1161/CIR.0b013e318276fbcb", type: "consensus-statement", year: 2012 },
    { id: "r8", citation: "Murphy TP, Cutlip DE, Regensteiner JG, et al. Supervised exercise versus primary stenting for claudication resulting from aortoiliac peripheral artery disease: six-month outcomes from the claudication: exercise versus endoluminal revascularization (CLEVER) study. Circulation. 2012;125(1):130-9.", pmid: "22090168", doi: "10.1161/CIRCULATIONAHA.111.075770", type: "rct", year: 2012 },
    { id: "r9", citation: "Hageman D, Fokkenrood HJ, Gommans LN, et al. Supervised exercise therapy versus home-based exercise therapy versus walking advice for intermittent claudication. Cochrane Database Syst Rev. 2018;4(4):CD005263.", pmid: "29627967", doi: "10.1002/14651858.CD005263.pub4", type: "systematic-review", year: 2018 },
    { id: "r10", citation: "Anand SS, Bosch J, Eikelboom JW, et al. Rivaroxaban with or without aspirin in patients with stable peripheral or carotid artery disease: an international, randomised, double-blind, placebo-controlled trial. Lancet. 2018;391(10117):219-229.", pmid: "29132880", doi: "10.1016/S0140-6736(17)32409-1", type: "rct", year: 2018 },
    { id: "r11", citation: "Rabe E, Partsch H, Morrison N, et al. Risks and contraindications of medical compression treatment - A critical reappraisal. An international consensus statement. Phlebology. 2020;35(7):447-460.", pmid: "32122269", doi: "10.1177/0268355520909066", type: "consensus-statement", year: 2020 }
  ],

  animation: {
    title: "How peripheral arterial disease limits walking",
    phases: [
      {
        type: "moi", label: "Walking", duration: 6, view: "lateral", environment: "road",
        actors: [{ id: "athlete", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -70 } },
          { t: 1.2, pose: "walk-push-off", root: { x: -40 } },
          { t: 2.4, pose: "walk-heel-strike", root: { x: -10 } },
          { t: 4, pose: "claudication-stop", root: { x: 0 } },
          { t: 6, pose: "claudication-stop", root: { x: 0 } }
        ],
        highlights: [{ t: [2.4, 6], at: "calfR" }],
        captions: [
          { t: 0, text: "An older person walks along the street." },
          { t: 2.4, text: "After a predictable distance the calf begins to ache." },
          { t: 4, text: "They stop and rest, and the pain settles." }
        ]
      },
      { type: "zoom", label: "Zoom to calf", duration: 1.5, to: "calfR", captions: [{ t: 0, text: "Look at the arteries feeding the calf." }] },
      {
        type: "closeup", label: "Leg arteries", duration: 9, scene: "leg-vessels",
        actions: [
          { t: 0, do: "camera", at: "superficialFemoral", zoom: 2.7, dur: 1 },
          { t: 0.3, do: "label", target: "femoralArtery", at: "superficialFemoral", text: "Femoral artery" },
          { t: 2.2, do: "narrow", target: "femoralArtery", at: "superficialFemoral", amount: 0.8 },
          { t: 2.2, do: "label", target: "femoralArtery", at: "superficialFemoral", text: "Plaque narrows flow" },
          { t: 4.6, do: "camera", at: "midCalf", zoom: 2.2, dur: 1 },
          { t: 5, do: "highlight", target: "calfMuscles" },
          { t: 5, do: "label", target: "calfMuscles", at: "midCalf", text: "Short of oxygen" },
          { t: 7, do: "camera", at: "medialMalleolus", zoom: 2.6, dur: 1 },
          { t: 7.2, do: "highlight", target: "footBones" },
          { t: 7.4, do: "label", target: "footBones", at: "toes", text: "Watch the foot" }
        ],
        captions: [
          { t: 0, text: "Arteries carry oxygen-rich blood down the leg." },
          { t: 2.2, text: "Plaque narrows the artery, often near the lower thigh." },
          { t: 5, text: "Walking muscles need more blood than can get through." },
          { t: 7.2, text: "In severe disease the foot is short of blood even at rest." }
        ]
      },
      {
        type: "micro", label: "Artery wall", duration: 9, tissue: "artery",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.4, stage: "endothelial-injury" }, { t: 3, stage: "fatty-streak" },
          { t: 4.6, stage: "plaque" }, { t: 6.2, stage: "downstream-ischaemia" }, { t: 7.6, stage: "stabilised" }
        ],
        captions: [
          { t: 0, text: "A healthy lining lets the artery widen when muscles work." },
          { t: 1.4, text: "Smoking, diabetes and blood pressure injure the lining." },
          { t: 3, text: "Fat and immune cells collect in the wall." },
          { t: 4.6, text: "A plaque builds and narrows the channel." },
          { t: 6.2, text: "Tissue beyond the narrowing runs short of oxygen." },
          { t: 7.6, text: "Risk factor treatment helps stabilise plaque; exercise builds walking capacity." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C5" }
};
