export default {
  id: "cancer-related-fatigue",
  name: "Cancer-related fatigue and deconditioning",
  shortName: "Cancer-related fatigue",
  aka: ["CRF", "cancer fatigue", "treatment-related fatigue", "cancer-related deconditioning"],
  region: "medical",
  tissues: ["muscle", "multiple"],
  onset: "gradual",
  mechanismType: ["neoplastic", "immobility", "metabolic"],
  populations: ["people having chemotherapy, radiotherapy or other cancer treatment", "cancer survivors", "people with advanced cancer", "older adults"],
  sports: [],
  urgency: "routine",
  summary: "Persistent tiredness from cancer or its treatment that rest does not fix, with loss of fitness and strength. Exercise helps; screen blood counts, bones, heart and clots first.",
  keyFacts: [
    { label: "What helps", value: "Exercise, cognitive behavioural therapy and mindfulness-based programmes" },
    { label: "How long", value: "Can persist in about 25% of survivors many years after treatment" },
    { label: "Exercise starting point", value: "Moderate aerobic work 30 minutes, 3 times a week, and/or strength work twice a week" },
    { label: "Emergency", value: "Fever during chemotherapy may be febrile neutropenia: call the cancer unit or go to emergency now" },
    { label: "Bone metastases", value: "Not a reason to stop all activity; exercise is adapted to the sites involved" }
  ],
  overview: "Cancer-related fatigue is one of the most common effects of cancer and its treatment. It disrupts daily life and can persist after treatment ends [r1]. It often occurs with loss of fitness, muscle and physical function.\n\nIt was once managed with rest. Current guidance is that exercise is generally safe for people with cancer and that they should avoid inactivity [r2]. Guidelines recommend exercise, cognitive behavioural therapy (CBT) and mindfulness-based programmes [r3].\n\nPhysiotherapists work with these people before, during and after treatment and in palliative care.",

  epidemiology: {
    text: "Fatigue is among the most common adverse effects of cancer [r1]. It can persist in about 25% of survivors many years after treatment and contributes to difficulty returning to work and living independently [r2].",
    riskFactors: {
      intrinsic: ["Genetic, biological and psychological factors [r1]", "Older age and other long-term conditions", "Low fitness before treatment", "Low mood, distress and poor sleep"],
      extrinsic: ["Chemotherapy, radiotherapy, surgery, hormone and targeted or immune therapies", "Inactivity and bed rest (modifiable)", "Poor food intake and weight loss (modifiable)", "Pain and sedating medicines (often modifiable)"]
    }
  },

  mechanism: {
    summary: "The causes are mixed. Inflammation appears to have a key role [r1]. Anaemia, pain, poor sleep, low mood, poor nutrition and inactivity add to it, and many differ from person to person.",
    sequence: [
      "The cancer and its treatment place stress on the body.",
      "Inflammatory signalling rises.",
      "Anaemia, pain, poor sleep, low mood or poor intake may add to fatigue.",
      "The person rests more and does less.",
      "Muscle strength and aerobic fitness fall.",
      "Everyday tasks cost more effort, and fatigue feeds itself."
    ],
    variants: [
      { name: "During treatment", description: "May rise and fall with treatment cycles." },
      { name: "After treatment", description: "Can persist for months or years [r1]." },
      { name: "With cancer cachexia", description: "Ongoing muscle loss that nutritional support alone cannot fully reverse [r4]." },
      { name: "Advanced cancer", description: "Goals shift towards function, comfort and independence." }
    ]
  },

  anatomy: {
    text: "Fatigue affects the whole person. Physically, the large thigh, hip and calf muscles, heart, lungs and blood together set how much effort daily activity takes.",
    structures: [
      { name: "Thigh and hip muscles", role: "Standing, stairs and walking" },
      { name: "Heart and lungs", role: "Deliver oxygen during activity" },
      { name: "Red blood cells", role: "Carry oxygen" },
      { name: "Brain", role: "Perception of effort, mood, sleep and attention" }
    ]
  },

  pathophysiology: {
    tissueDamage: "There is no single injury. Inflammation is thought to be central [r1], and inactivity adds muscle wasting and lower aerobic fitness. In cancer cachexia, reduced intake and altered metabolism drive loss of muscle with progressive functional decline; the consensus definition uses weight loss over 5%, or over 2% with low body-mass index or low muscle mass [r4].",
    structures: [
      { name: "Skeletal muscle", effect: "Loss of mass and strength" },
      { name: "Bone", effect: "Metastases or treatment-related bone loss raise fracture risk [r2]" },
      { name: "Heart", effect: "Some chemotherapy, targeted drugs and chest radiotherapy can damage it [r5]" },
      { name: "Bone marrow", effect: "Low red cells, white cells and platelets during some treatments" }
    ],
    muscles: [
      { name: "Quadriceps and hip extensors", effect: "Weakness rising from chairs and climbing stairs" },
      { name: "Calf muscles", effect: "Lower walking endurance" },
      { name: "Trunk muscles", effect: "Reduced postural endurance" }
    ],
    cellular: [
      { phase: "Treatment stress and inflammation", timing: "During treatment", description: "Fatigue often climbs across cycles." },
      { phase: "Deconditioning", timing: "Weeks to months", description: "Muscle and fitness fall with reduced activity." },
      { phase: "Recovery or persistence", timing: "Months to years", description: "Many improve; some stay fatigued [r1]." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Lower fitness, possible cardiotoxicity, higher clot risk" },
      { system: "Blood and immune", effect: "Anaemia, infection risk, bleeding risk" },
      { system: "Nervous", effect: "Peripheral neuropathy, cognitive change, balance problems" },
      { system: "Psychological", effect: "Anxiety, low mood and poor sleep" }
    ]
  },

  grading: {
    system: "0–10 numerical fatigue rating (worst fatigue over the past week); bands are a clinical convention",
    grades: [
      { grade: "0", description: "No fatigue." },
      { grade: "1–3", description: "Mild: keep active and review regularly." },
      { grade: "4–6", description: "Moderate: assess contributors and offer treatment." },
      { grade: "7–10", description: "Severe: full assessment, including urgent medical causes." }
    ]
  },

  timeframes: {
    summary: "The course varies widely. The periods below describe a typical rehabilitation block, not healing times.",
    healing: [
      { phase: "Screen and baseline", startDay: 0, endDay: 14, description: "Medical history, bloods, safety screen and function tests." },
      { phase: "Gentle build", startDay: 14, endDay: 42, description: "Short, frequent activity adjusted around treatment." },
      { phase: "Training block", startDay: 42, endDay: 126, description: "About 12 weeks of aerobic and strength work [r2]." },
      { phase: "Maintain", startDay: 126, endDay: 730, description: "Long-term activity and self-management." }
    ],
    milestones: [
      { label: "Baseline tests", day: 7 },
      { label: "First review", day: 42 },
      { label: "Programme review", day: 126 }
    ],
    returnToSport: "Work, sport and hobbies are resumed in stages; timing depends on treatment, surgery, bone involvement and blood counts."
  },

  clinicalPresentation: {
    symptoms: ["Tiredness out of proportion to activity and not relieved by rest", "Weakness and breathlessness on effort", "Poor concentration", "Low motivation or mood", "Poor sleep", "Fatigue that may vary with treatment days"],
    signs: ["Slower walking and sit-to-stand", "Loss of muscle bulk or weight", "Pallor if anaemic", "Reduced daily step count"]
  },

  assessment: {
    subjective: [
      "Cancer type, stage, known metastases, treatments with dates, and the next treatment.",
      "Fatigue 0–10, its pattern, and what makes it better or worse.",
      "Recent blood counts (haemoglobin, neutrophils, platelets).",
      "Pain (especially new bone or back pain), sleep, mood, appetite and weight change.",
      "Cardiac history, anthracycline or HER2-targeted therapy, chest radiotherapy.",
      "Lines or ports, stoma, lymphoedema, neuropathy, falls, goals."
    ],
    observation: ["Colour, breathing and effort at rest", "Calf or arm swelling", "Line sites, wounds and irradiated skin", "Gait and posture"],
    palpation: ["Calf tenderness and warmth", "Limb oedema", "Spinal or bony tenderness (gently)"],
    rangeOfMotion: ["Shoulder range after breast, chest or head and neck treatment", "Hip and ankle range after long inactivity"],
    strength: ["Sit-to-stand", "Grip strength", "Lower limb strength, avoiding loaded testing through bone lesions [r6]"],
    neuro: ["Sensation and reflexes for neuropathy", "Myotomes if there is back pain or new weakness", "Balance"],
    functional: ["6-minute walk test", "30-second sit-to-stand", "Timed Up and Go", "Daily activity diary"],
    specialTests: [
      { name: "Resting observations", purpose: "Fitness to exercise", procedure: "Temperature, heart rate, blood pressure, oxygen saturation and breathing rate.", positive: "Fever, new resting tachycardia, low saturation or unexplained change (clinical convention)", refs: [] },
      { name: "Blood count review", purpose: "Anaemia, neutropenia, thrombocytopenia", procedure: "Read the most recent full blood count; counts often fall after chemotherapy.", positive: "Below local exercise limits (follow local policy)", refs: [] },
      { name: "Bone risk screen", purpose: "Skeletal complication risk", procedure: "Check imaging reports and pain at lesion sites with the medical team.", positive: "Unstable or painful lesion: modify and seek medical advice [r6]", refs: ["r6"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "FACIT-Fatigue", use: "Fatigue severity and impact" },
      { name: "Brief Fatigue Inventory", use: "Fatigue severity" },
      { name: "6-minute walk test", use: "Walking capacity" },
      { name: "30-second sit-to-stand", use: "Leg strength and endurance" },
      { name: "EORTC QLQ-C30", use: "Quality of life" }
    ],
    imaging: [
      { modality: "Blood tests", indication: "Contributors and safety", findings: "Full blood count, iron studies, thyroid, electrolytes and calcium" },
      { modality: "CT, MRI or bone scan", indication: "New bone pain or neurological signs", findings: "Metastases, fracture or cord compression" },
      { modality: "Echocardiogram and ECG", indication: "Cardiotoxic treatment or symptoms [r5]", findings: "Reduced heart function or rhythm change" }
    ]
  },

  differentials: [
    { name: "Anaemia or iron deficiency", distinguishing: "Low haemoglobin or iron stores; identify and treat the cause [r7]." },
    { name: "Depression, pain or sleep disorder", distinguishing: "Low mood, pain or broken sleep drive the tiredness; can coexist." },
    { name: "Thyroid, adrenal or other endocrine problem", distinguishing: "Blood tests abnormal; can follow some cancer treatments." },
    { name: "Heart failure or cardiotoxicity", id: "heart-failure", distinguishing: "Breathlessness, oedema, palpitations or breathlessness lying flat [r5]." },
    { name: "Hospital-associated deconditioning", id: "hospital-associated-deconditioning", distinguishing: "Decline tied to a period of bed rest." },
    { name: "Sarcopenia", id: "sarcopenia", distinguishing: "Low strength and muscle mass, which may predate cancer." },
    { name: "ME/CFS", id: "me-cfs", distinguishing: "Post-exertional malaise is a defining feature; graded loading rules differ." }
  ],
  redFlags: [
    "Temperature 38 °C or higher, rigors or feeling suddenly unwell on chemotherapy (threshold is a clinical convention): possible febrile neutropenia. Emergency; antibiotics are recommended within 1 hour of triage [r8].",
    "New back pain (worse lying down or at night), leg weakness, numbness or bladder or bowel change: possible spinal cord compression. Emergency: stop exercise, keep movement to a minimum and get same-day medical assessment (clinical convention).",
    "On or after immunotherapy (checkpoint inhibitors): new chest pain, breathlessness, palpitations, fainting, marked muscle weakness or drooping eyelids may be immune-related heart inflammation [r5], or lung or muscle inflammation (clinical convention). Emergency.",
    "Hot, red, painful swollen limb with lymphoedema, or fever: possible cellulitis. Same-day medical review.",
    "Sudden bone pain, deformity or inability to weight-bear: possible pathological fracture. Do not load; urgent review.",
    "Calf or arm swelling, chest pain, sudden breathlessness or coughing blood: possible clot. Emergency.",
    "Chest pain, fainting, new breathlessness, ankle swelling or palpitations: possible cardiac toxicity. Urgent medical review.",
    "Black stools, blood in urine, unusual bruising, severe headache or confusion with low platelets: emergency.",
    "Confusion, marked drowsiness, thirst or constipation: possible high calcium. Same-day medical review."
  ],

  management: {
    principles: "Screen for treatable causes and safety risks, then keep the person active at a level matched to the day. Combine exercise with education, pacing and psychological care [r3].",
    medical: [
      { name: "Treat contributing problems", description: "Identify and treat anaemia [r7], pain, sleep, mood, nutrition and endocrine causes.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r7"] },
      { name: "Wakefulness agents, antidepressants and L-carnitine", description: "ASCO–SIO advises against these for fatigue itself, and against routine psychostimulants [r3]. Antidepressants may still be used for depression.", evidence: "moderate", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Corticosteroids at end of life", description: "May be offered in end-of-life care under medical supervision [r3].", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Cardio-oncology review", description: "For people at risk of heart damage from treatment, following the European guideline [r5].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r5"] }
    ],
    physio: [
      { name: "Aerobic and/or resistance exercise", description: "Reduces fatigue during and after treatment [r2][r3]. A meta-analysis of 113 studies found exercise helped and medicines did not clearly help [r9].", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r3", "r9"] },
      { name: "Exercise for solid tumours", description: "A Cochrane review found aerobic exercise beneficial, mainly in solid tumours [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r10"] },
      { name: "Exercise in blood cancers", description: "A newer Cochrane review found exercise probably improves fatigue (moderate certainty); harms remain uncertain [r11].", evidence: "moderate", recommendation: "recommended", refs: ["r11"] },
      { name: "CBT and mindfulness-based programmes", description: "Recommended during and after treatment; refer to trained providers [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Tai chi or qigong (during treatment), yoga (after)", description: "Options supported by the ASCO–SIO guideline [r3]. Check balance and bone safety first.", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Energy conservation and pacing", description: "Plan, prioritise and spread tasks through the day, alongside activity, not instead of it.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Prolonged rest as treatment", description: "Avoid inactivity [r2].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r2"] }
    ],
    education: [
      "Fatigue is real, common and worth reporting.",
      "Some activity is better than none; short bouts count.",
      "On bad days, scale down rather than stop.",
      "Know your fever plan and who to ring, day or night.",
      "Ask your team before starting supplements: some interact with cancer treatment."
    ]
  },

  rehab: {
    overview: "Start from current ability and use rating of perceived exertion (RPE). Evidence for fatigue points to moderate intensity; light exercise is unlikely to be enough on its own when the person can manage more [r2]. Recheck symptoms and blood results each session.",
    stages: [
      {
        name: "Stay moving through treatment",
        timeframe: "Treatment weeks and low days",
        goals: ["Limit loss of strength and fitness", "Keep daily activities going"],
        precautions: ["Screen observations and blood counts first", "Avoid breath-holding and falls risk if platelets are low"],
        exercises: [
          { name: "Short walks", dosage: "5–10 minutes, 1–3 times a day at easy to moderate effort", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "1–3 × 5–10", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Ankle pumps and breathing", dosage: "10 reps each hour while resting in bed", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["No new red flags", "Recovers from the session by the next day"]
      },
      {
        name: "Build aerobic and strength capacity",
        timeframe: "About 12 weeks",
        goals: ["30 minutes of moderate aerobic work 3 times a week [r2]", "Strength work twice a week [r2]"],
        precautions: ["Modify for bone lesions, lines, wounds and lymphoedema", "Stop for any emergency symptom"],
        exercises: [
          { name: "Stationary cycle or treadmill walk", dosage: "Build to 30 minutes, 3 times a week, moderate effort [r2]", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Squat or sit-to-stand with load", dosage: "2 × 12–15 at about 60% of 1-repetition maximum, twice a week [r2]", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Band row", dosage: "2 × 12–15, twice a week", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Step-ups", dosage: "2 × 8–12 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } }
        ],
        progressionCriteria: ["Target sessions completed for 2 weeks", "Same load feels easier", "Fatigue stable or improving"]
      },
      {
        name: "Long-term activity and return to roles",
        timeframe: "After the training block",
        goals: ["Keep an active week", "Return to work, family and leisure"],
        precautions: ["Review if fatigue worsens without explanation", "Watch for late heart effects"],
        exercises: [
          { name: "Brisk walking or preferred sport", dosage: "Most days, building towards general activity guidelines as able", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Whole-body strength circuit", dosage: "2–3 × 8–12, 2 days a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Balance practice", dosage: "3 × 30 s, especially with neuropathy, holding support", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Home plan written and understood", "Goals for work or daily life met or revised"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cleared for wounds, bones, lines and blood counts", "Tolerates sport-level effort with next-day recovery"],
    tests: ["6-minute walk test", "30-second sit-to-stand"]
  },
  prognosis: "Fatigue often eases after treatment but can last for years [r1], persisting in about 25% of survivors [r2]. Function can improve with training; in advanced cancer the goal may be to keep independence for longer.",
  prevention: [
    "Start activity early, ideally before treatment.",
    "Avoid long periods of bed rest [r2].",
    "Address sleep, mood, pain and food intake early, with a dietitian when weight is falling."
  ],
  clinicalPearls: [
    "Ask about fever, new back pain and calf swelling before asking how tired they are.",
    "Time harder sessions for the better part of the treatment cycle.",
    "Weight loss changes the plan: fuel the exercise and involve a dietitian.",
    "Fatigue that suddenly worsens needs a cause, not just a lighter programme."
  ],
  related: ["hospital-associated-deconditioning", "sarcopenia", "breast-cancer-surgery", "lymphoedema", "me-cfs"],

  safety: {
    beforeTreatment: [
      "Confirm diagnosis, treatments, metastatic sites and any medical restrictions; consult the medical team before structured exercise with bone metastases [r6].",
      "Temperature and observations; do not exercise with fever or suspected infection, and follow the febrile neutropenia pathway [r8].",
      "Neutrophils: if low, use a clean, uncrowded setting and no pool (clinical convention; follow local policy).",
      "Platelets: trials in blood cancer used lower entry limits of about 10–30 × 10⁹/L; severe thrombocytopenia needs the doctor's agreement before exercise [r12]. Some trials paused exercise below 50 × 10⁹/L [r12]. A common local rule is essential daily activity only below 10, no resistance work below 20 × 10⁹/L and light loads only from 20–50 (clinical convention).",
      "Haemoglobin: reduce intensity if symptomatic; hold exercise and seek advice below the local limit, often about 80 g/L (clinical convention).",
      "Screen for cardiotoxic treatment and cardiac symptoms [r5], clot symptoms, neuropathy, lines and lymphoedema."
    ],
    stopCriteria: [
      "Chest pain, fainting or dizziness, new irregular pulse or disproportionate breathlessness.",
      "New or increasing bone or back pain, or any new weakness or numbness: stop and escalate [r2][r6].",
      "New bleeding, bruising, petechiae or severe headache.",
      "Calf or arm pain and swelling, or line-site pain.",
      "Fever, rigors, confusion, nausea or vomiting, or feeling suddenly unwell (clinical convention)."
    ],
    precautions: [
      "Bone metastases or bone loss: avoid high-impact loading, end-range or resisted trunk flexion and extension and forceful twisting; prevent falls [r2][r6].",
      "After stem cell transplant: wait for immune recovery before using public gyms [r2].",
      "Lymphoedema risk (breast cancer): supervised, gradually progressed strength work is safe [r2].",
      "PICC or port: avoid traction, heavy loading of that arm and immersion as the team advises (clinical convention).",
      "Irradiated skin, wounds and stomas: avoid friction and heavy straining early (clinical convention).",
      "Neuropathy: check footwear and use support for balance work (clinical convention)."
    ]
  },

  references: [
    { id: "r1", citation: "Bower JE. Cancer-related fatigue--mechanisms, risk factors, and treatments. Nat Rev Clin Oncol. 2014;11(10):597-609.", pmid: "25113839", doi: "10.1038/nrclinonc.2014.127", type: "narrative-review", year: 2014 },
    { id: "r2", citation: "Campbell KL, Winters-Stone KM, Wiskemann J, et al. Exercise Guidelines for Cancer Survivors: Consensus Statement from International Multidisciplinary Roundtable. Med Sci Sports Exerc. 2019;51(11):2375-2390.", pmid: "31626055", doi: "10.1249/MSS.0000000000002116", type: "consensus-statement", year: 2019 },
    { id: "r3", citation: "Bower JE, Lacchetti C, Alici Y, et al. Management of Fatigue in Adult Survivors of Cancer: ASCO-Society for Integrative Oncology Guideline Update. J Clin Oncol. 2024;42(20):2456-2487.", pmid: "38754041", doi: "10.1200/JCO.24.00541", type: "clinical-practice-guideline", year: 2024 },
    { id: "r4", citation: "Fearon K, Strasser F, Anker SD, et al. Definition and classification of cancer cachexia: an international consensus. Lancet Oncol. 2011;12(5):489-95.", pmid: "21296615", doi: "10.1016/S1470-2045(10)70218-7", type: "consensus-statement", year: 2011 },
    { id: "r5", citation: "Lyon AR, López-Fernández T, Couch LS, et al. 2022 ESC Guidelines on cardio-oncology developed in collaboration with the EHA, ESTRO and IC-OS. Eur Heart J. 2022;43(41):4229-4361.", pmid: "36017568", doi: "10.1093/eurheartj/ehac244", type: "clinical-practice-guideline", year: 2022 },
    { id: "r6", citation: "Campbell KL, Cormie P, Weller S, et al. Exercise Recommendation for People With Bone Metastases: Expert Consensus for Health Care Providers and Exercise Professionals. JCO Oncol Pract. 2022;18(5):e697-e709.", pmid: "34990293", doi: "10.1200/OP.21.00454", type: "consensus-statement", year: 2022 },
    { id: "r7", citation: "Gilreath JA, Rodgers GM. How I treat cancer-associated anemia. Blood. 2020;136(7):801-813.", pmid: "32556170", doi: "10.1182/blood.2019004017", type: "narrative-review", year: 2020 },
    { id: "r8", citation: "Taplitz RA, Kennedy EB, Bow EJ, et al. Outpatient Management of Fever and Neutropenia in Adults Treated for Malignancy: American Society of Clinical Oncology and Infectious Diseases Society of America Clinical Practice Guideline Update. J Clin Oncol. 2018;36(14):1443-1453.", pmid: "29461916", doi: "10.1200/JCO.2017.77.6211", type: "clinical-practice-guideline", year: 2018 },
    { id: "r9", citation: "Mustian KM, Alfano CM, Heckler C, et al. Comparison of Pharmaceutical, Psychological, and Exercise Treatments for Cancer-Related Fatigue: A Meta-analysis. JAMA Oncol. 2017;3(7):961-968.", pmid: "28253393", doi: "10.1001/jamaoncol.2016.6914", type: "meta-analysis", year: 2017 },
    { id: "r10", citation: "Cramp F, Byron-Daniel J. Exercise for the management of cancer-related fatigue in adults. Cochrane Database Syst Rev. 2012;11(11):CD006145.", pmid: "23152233", doi: "10.1002/14651858.CD006145.pub3", type: "systematic-review", year: 2012 },
    { id: "r11", citation: "Knips L, Bergenthal N, Streckmann F, et al. Aerobic physical exercise for adult patients with haematological malignancies. Cochrane Database Syst Rev. 2019;1(1):CD009075.", pmid: "30702150", doi: "10.1002/14651858.CD009075.pub3", type: "systematic-review", year: 2019 },
    { id: "r12", citation: "Yang YP, Pan SJ, Qiu SL, et al. Effects of physical exercise on the quality-of-life of patients with haematological malignancies and thrombocytopenia: A systematic review and meta-analysis. World J Clin Cases. 2022;10(10):3143-3155.", pmid: "35647113", doi: "10.12998/wjcc.v10.i10.3143", type: "meta-analysis", year: 2022 }
  ],

  animation: {
    title: "How cancer-related fatigue leads to deconditioning",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "person", pose: "walk-heel-strike", root: { x: -40 } },
          { t: 2, actor: "person", pose: "walk-push-off", root: { x: -10 } },
          { t: 3.5, actor: "person", pose: "tripod-stand", root: { x: 0 } },
          { t: 6, actor: "person", pose: "sit", root: { x: 0 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [2, 6], at: "thighR" }],
        captions: [
          { t: 0, text: "Cancer and its treatment can bring a tiredness that rest does not fix." },
          { t: 2.5, text: "Everyday walking starts to take much more effort." },
          { t: 4.5, text: "More sitting and less activity follow." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "thighR", captions: [{ t: 0, text: "Looking at the thigh muscles." }] },
      {
        type: "closeup", label: "Thigh wasting", duration: 8, scene: "thigh-anterior",
        actions: [
          { t: 0, do: "fade", target: "rfCentralTendon", to: 0, dur: 0.1 },
          { t: 0, do: "highlight", target: "rectusFemoris" },
          { t: 0.4, do: "label", target: "rectusFemoris", text: "Helps you stand" },
          { t: 3, do: "atrophy", target: "rectusFemoris", amount: 0.8, dur: 2.5 },
          { t: 3, do: "atrophy", target: "vastusLateralis", amount: 0.8, dur: 2.5 },
          { t: 3, do: "atrophy", target: "vastusMedialis", amount: 0.8, dur: 2.5 },
          { t: 5.5, do: "label", target: "vastusLateralis", text: "Less muscle" }
        ],
        captions: [
          { t: 0, text: "The front thigh muscles power standing and stairs." },
          { t: 3, text: "With illness and inactivity, they lose size and strength." },
          { t: 5.5, text: "Each task then costs a bigger share of what is left." }
        ]
      },
      {
        type: "micro", label: "Muscle change", duration: 8, tissue: "muscle-wasting",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.6, stage: "catabolism" }, { t: 3.2, stage: "atrophy" }, { t: 4.8, stage: "resistance-training" }, { t: 6.4, stage: "regrowth" }],
        captions: [
          { t: 0, text: "Healthy muscle fibres are full and well supplied." },
          { t: 1.6, text: "Inflammation and poor intake can tip the balance to breakdown." },
          { t: 3.2, text: "Fibres become thinner." },
          { t: 4.8, text: "Strength training gives muscle a signal to rebuild." },
          { t: 6.4, text: "Many people regain function, though cachexia limits recovery." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H6" }
};
