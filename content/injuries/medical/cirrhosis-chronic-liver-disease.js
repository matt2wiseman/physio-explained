export default {
  id: "cirrhosis-chronic-liver-disease",
  name: "Cirrhosis and chronic liver disease",
  shortName: "Cirrhosis",
  aka: ["cirrhosis", "chronic liver disease", "CLD", "advanced chronic liver disease", "liver scarring", "end-stage liver disease", "decompensated cirrhosis"],
  region: "medical",
  tissues: ["multiple", "muscle"],
  onset: "gradual",
  mechanismType: ["metabolic", "infective", "autoimmune", "genetic"],
  populations: ["adults with alcohol-related liver disease", "people with metabolic (fatty) liver disease", "people with chronic viral hepatitis", "older adults", "liver transplant candidates"],
  sports: [],
  urgency: "urgent",
  summary: "Long-term liver injury replaces normal tissue with scar, raising portal pressure and wasting muscle. Exercise with enough protein helps function, once bleeding, ascites and confusion risks are managed.",
  keyFacts: [
    { label: "Main causes", value: "Viral hepatitis, alcohol and fatty (metabolic) liver disease are the commonest causes worldwide [r1]" },
    { label: "Key safety issue", value: "Moderate exercise acutely raises portal pressure in cirrhosis with portal hypertension, so variceal risk should be managed first [r6,r3]" },
    { label: "Key test", value: "Liver Frailty Index: grip strength, chair stands and balance [r9]" },
    { label: "Exercise", value: "Combined aerobic and resistance training is advised, tailored to frailty and stability [r3]" },
    { label: "Protein", value: "Protein is not restricted: 1.2–1.5 g/kg ideal body weight per day is recommended for adults [r3], including with encephalopathy [r2]" }
  ],
  overview: "Cirrhosis is the late stage of many chronic liver diseases: scar tissue and regenerating nodules distort the liver. It may stay **compensated** (few or no symptoms) for years, or become **decompensated**, with ascites, variceal bleeding, hepatic encephalopathy or jaundice [r4,r5].\n\nLiver disease accounts for about two million deaths a year worldwide, around 4% of all deaths [r1].\n\nFor physiotherapists, the main problems are loss of muscle and function (sarcopenia and frailty), falls, bone loss, fatigue and breathlessness from ascites. Exercise belongs in care, with attention to portal hypertension, confusion and bleeding risk [r2,r3].",
  epidemiology: {
    text: "Liver disease causes about two million deaths a year, roughly two-thirds of them in men; most are due to complications of cirrhosis and liver cancer [r1]. Malnutrition is reported in 20–50% of people with cirrhosis and worsens as liver failure progresses [r2]. Osteoporosis is common in chronic liver disease [r2].",
    riskFactors: {
      intrinsic: ["Obesity, type 2 diabetes and metabolic syndrome (partly modifiable)", "Autoimmune, cholestatic and genetic liver diseases", "Male sex (higher share of liver deaths) [r1]"],
      extrinsic: ["Harmful alcohol use (modifiable)", "Hepatitis B and C infection (preventable or treatable)", "Some medicines and toxins"]
    }
  },
  mechanism: {
    summary: "Repeated liver cell injury drives inflammation and collagen scarring over years. The scarred liver resists blood flow (portal hypertension) and loses synthetic and detoxifying capacity.",
    sequence: [
      "A long-standing insult (virus, alcohol, fat, autoimmunity) injures liver cells.",
      "Inflammation activates scar-forming cells, and collagen builds up.",
      "Fibrous bands and regenerating nodules distort the liver's blood channels.",
      "Resistance to portal blood flow rises, and collateral veins (varices) open.",
      "Fluid collects in the abdomen (ascites) and toxins reach the brain (encephalopathy).",
      "Muscle breakdown, inactivity and poor intake lead to sarcopenia and frailty."
    ],
    variants: [
      { name: "Compensated cirrhosis", description: "Liver still copes; often found on tests or imaging." },
      { name: "Decompensated cirrhosis", description: "Ascites, variceal bleeding, encephalopathy or jaundice have appeared; risk of death is higher [r4,r5]." },
      { name: "Acute-on-chronic liver failure", description: "Sudden deterioration with organ failure, often after infection or bleeding; a hospital emergency [r4]." }
    ]
  },
  anatomy: {
    text: "The liver sits under the right dome of the diaphragm. It receives nutrient-rich blood through the portal vein, makes albumin and clotting factors, stores glycogen, and clears ammonia and drugs. Skeletal muscle also helps clear ammonia, which is one reason muscle loss matters [r2,r3].",
    structures: [
      { name: "Liver", role: "Metabolism, protein and clotting factor synthesis, detoxification" },
      { name: "Portal venous system", role: "Carries blood from the gut and spleen to the liver" },
      { name: "Oesophageal and gastric veins", role: "Normally small; enlarge into varices when portal pressure rises" },
      { name: "Spleen", role: "Enlarges with portal hypertension and traps platelets" },
      { name: "Peritoneal cavity", role: "Collects ascitic fluid" },
      { name: "Skeletal muscle", role: "Movement, strength and a back-up route for ammonia clearance" }
    ]
  },
  pathophysiology: {
    tissueDamage: "Chronic injury leads to fibrosis and nodules. Increased resistance inside the liver, part of it from active constriction of the sinusoids, combines with widened systemic vessels to sustain portal hypertension [r4,r5].\n\nClinically significant portal hypertension separates people with different risks and needs: it drives varices, ascites and decompensation [r5]. Treating the cause of the liver disease can change the course [r5].",
    structures: [
      { name: "Liver", effect: "Scarring, nodules and falling synthetic function (low albumin, prolonged clotting times)" },
      { name: "Varices", effect: "Thin-walled veins that can bleed heavily" },
      { name: "Spleen", effect: "Enlargement and low platelet counts" },
      { name: "Peritoneum", effect: "Ascites, which limits food intake and activity [r3], and breathing when tense" },
      { name: "Bone", effect: "Osteoporosis and fracture risk [r2]" }
    ],
    muscles: [
      { name: "Limb and trunk muscles", effect: "Sarcopenia: loss of mass and strength, linked with worse outcomes [r3]" },
      { name: "Respiratory muscles and diaphragm", effect: "Mechanically disadvantaged by tense ascites, adding to breathlessness" },
      { name: "Calf and other muscles", effect: "Cramps are common and disturb sleep and activity" }
    ],
    cellular: [
      { phase: "Injury and inflammation", timing: "Years", description: "Hepatocytes are injured repeatedly; immune cells release signals that sustain inflammation." },
      { phase: "Fibrogenesis", timing: "Years", description: "Stellate cells become scar-forming cells and deposit collagen." },
      { phase: "Cirrhosis and portal hypertension", timing: "Late", description: "Nodules distort blood flow and collaterals form [r5]." },
      { phase: "Muscle catabolism", timing: "Ongoing", description: "Fasting, raised ammonia, inflammation and inactivity shift muscle toward breakdown [r2,r3]." }
    ],
    systems: [
      { system: "Nervous", effect: "Hepatic encephalopathy: from subtle slowing of attention to coma, with higher falls risk [r8]" },
      { system: "Cardiovascular", effect: "Widened systemic vessels, low-normal blood pressure and limited exercise reserve" },
      { system: "Blood and immune", effect: "Low platelets, altered clotting and higher infection risk [r4]" },
      { system: "Musculoskeletal", effect: "Sarcopenia, frailty, osteoporosis and falls [r2,r3]" },
      { system: "Psychological", effect: "Fatigue, low mood, stigma (especially around alcohol) and reduced quality of life" }
    ]
  },
  grading: {
    system: "Clinical stage, with Child-Pugh and MELD scores",
    grades: [
      { grade: "Compensated", description: "No ascites, variceal bleeding, encephalopathy or jaundice to date [r5]", prognosis: "Better; may remain stable for years, especially if the cause is controlled" },
      { grade: "Decompensated", description: "One or more of these complications [r4]", prognosis: "Higher mortality; transplant assessment may apply" },
      { grade: "Child-Pugh A–C", description: "Score from bilirubin, albumin, clotting, ascites and encephalopathy", prognosis: "C is the most severe" },
      { grade: "MELD / MELD-Na", description: "Laboratory score used to rank transplant need [r9]", prognosis: "Higher scores mean higher short-term risk" }
    ]
  },
  timeframes: {
    summary: "A long-term condition: phases below are a course of rehabilitation, not tissue healing. Decompensation can interrupt it at any point.",
    healing: [
      { phase: "Stabilise and screen", startDay: 0, endDay: 14, description: "Manage bleeding, ascites and encephalopathy; baseline frailty testing." },
      { phase: "Restore mobility", startDay: 7, endDay: 42, description: "Daily walking and light strength work." },
      { phase: "Build strength and fitness", startDay: 42, endDay: 112, description: "Progressive combined training." },
      { phase: "Maintain", startDay: 112, endDay: 365, description: "Lifelong activity, review after any decompensation." }
    ],
    milestones: [
      { label: "Baseline frailty and safety screen", day: 1 },
      { label: "Walking most days", day: 28 },
      { label: "Repeat Liver Frailty Index", day: 90, note: "Clinical convention" }
    ],
    returnToSport: "Goals are activity, independence, work and, for some, transplant fitness. Supervised programmes in trials lasted about 8–16 weeks [r10,r12]; keeping active continues afterwards."
  },
  clinicalPresentation: {
    symptoms: ["Fatigue and reduced exercise tolerance", "Muscle weakness, weight change and cramps", "Abdominal swelling and breathlessness", "Sleep disturbance, poor concentration or confusion", "Itch"],
    signs: ["Jaundice, spider naevi, bruising", "Ascites and ankle oedema", "Muscle wasting (limbs, temples), sometimes hidden by fluid or obesity", "Asterixis (flapping tremor), slowed responses"]
  },
  assessment: {
    subjective: [
      "Cause of liver disease, stage and any previous decompensation; recent admissions",
      "Variceal status: known varices, banding dates, non-selective beta-blocker, any black stools or vomited blood",
      "Ascites management and recent paracentesis, diuretics, dizziness, cramps",
      "Encephalopathy: changes in sleep, memory or behaviour noticed by family; bowel pattern on lactulose",
      "Falls, fractures, bone density, alcohol and nutrition (including late-evening snack)"
    ],
    observation: ["Alertness and orientation", "Jaundice, bruising, abdominal distension, oedema", "Work of breathing lying and sitting", "Gait, sit-to-stand and balance"],
    palpation: ["Peripheral oedema and calf tenderness (screen for DVT)", "Chest expansion when ascites or pleural effusion is suspected", "Spinal tenderness where fracture is possible; avoid deep abdominal palpation"],
    rangeOfMotion: ["Ankle and hip range, which oedema and bed rest reduce", "Thoracic expansion and trunk mobility within comfort"],
    strength: ["Hand-grip dynamometry", "Timed chair stands", "Gentle functional strength testing without breath-holding"],
    neuro: ["Attention and orientation; West Haven grade recorded by the medical team", "Asterixis", "Sensation and balance (peripheral neuropathy with alcohol-related disease)"],
    functional: ["Liver Frailty Index: grip, five chair stands, three balance positions [r9]", "Six-minute walk test in stable patients", "Timed Up and Go for mobility and falls risk [r11]"],
    specialTests: [
      { name: "Liver Frailty Index", purpose: "Cirrhosis-specific physical frailty", procedure: "Measure grip strength, time five chair stands and time three balance stances; enter into the published calculator.", positive: "Robust below 3.2; frail from about 4.5; pre-frail in between. Published cut-points differ slightly (4.4–4.5) [r3]", refs: ["r3", "r9"] },
      { name: "Asterixis check", purpose: "Bedside sign of overt encephalopathy", procedure: "Arms outstretched, wrists extended, fingers spread.", positive: "Brief flapping lapses. Report promptly; its absence does not exclude encephalopathy.", refs: [] },
      { name: "Lying and standing blood pressure", purpose: "Postural hypotension with diuretics, beta-blockers or bleeding", procedure: "Measure after lying, then on standing.", positive: "Symptomatic fall (local thresholds apply).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Liver Frailty Index", use: "Frailty and transplant-list risk [r9]" },
      { name: "Chronic Liver Disease Questionnaire (CLDQ)", use: "Disease-specific quality of life [r10]" },
      { name: "Six-minute walk test", use: "Functional exercise capacity [r10]" }
    ],
    imaging: [
      { modality: "Ultrasound", indication: "Liver appearance, ascites, portal flow, cancer surveillance", findings: "Nodular liver, enlarged spleen, fluid" },
      { modality: "Elastography", indication: "Non-invasive staging of fibrosis and portal hypertension [r5]", findings: "Raised liver stiffness" },
      { modality: "Endoscopy", indication: "Varices screening or bleeding", findings: "Varices, banding" },
      { modality: "Bloods", indication: "Function and safety before exercise", findings: "Bilirubin, albumin, INR, sodium, creatinine, platelets, haemoglobin, glucose" },
      { modality: "DXA", indication: "Bone health", findings: "Osteoporosis [r2]" }
    ]
  },
  differentials: [
    { name: "Heart failure with congestion", id: "heart-failure", distinguishing: "Raised neck veins, orthopnoea, cardiac history; echocardiography clarifies." },
    { name: "Chronic kidney disease", id: "chronic-kidney-disease", distinguishing: "Oedema with abnormal renal function; can coexist." },
    { name: "Delirium or another brain cause of confusion", distinguishing: "Infection, low glucose, low sodium, head injury (bleeding risk) or stroke must be excluded before blaming encephalopathy [r8]." },
    { name: "Malignancy-related ascites or weight loss", distinguishing: "Imaging and fluid analysis; liver cancer can complicate cirrhosis." },
    { name: "Cancer-related fatigue", id: "cancer-related-fatigue", distinguishing: "Cancer history and treatment timing." }
  ],
  redFlags: [
    "Vomiting blood or coffee-ground material, black tarry stool, or sudden faintness: possible variceal or gut bleeding. Call an ambulance or activate the rapid response team; stop exercise [r5].",
    "New drowsiness, confusion or behaviour change: possible encephalopathy, infection, low glucose or head bleed. Same-day medical review; emergency if hard to rouse [r8].",
    "Fever, abdominal pain or new tenderness with ascites: possible spontaneous bacterial peritonitis. Urgent medical review [r4]. It can have few or no symptoms, so new confusion or a general decline with ascites also needs same-day review (clinical convention).",
    "Tremor, sweating, agitation, hallucinations or a seizure after alcohol is stopped or cut down: possible withdrawal, a medical emergency. Confusion with unsteadiness or abnormal eye movements may be Wernicke encephalopathy, which needs urgent thiamine (clinical convention). Never advise a dependent drinker to stop suddenly without medical support.",
    "A painful, hard or discoloured hernia, or fluid leaking through the skin, with ascites: emergency review (clinical convention).",
    "Rapidly increasing abdomen, breathlessness at rest, much reduced urine or new jaundice: urgent medical review [r4].",
    "A fall with head strike or new back or hip pain: consider bleeding and fragility fracture."
  ],
  management: {
    principles: "Treat the cause, prevent and manage decompensation, protect nutrition and muscle, and keep people moving. Identify and manage portal hypertension complications as part of care [r3], and have them as stable as possible before progressing exercise (clinical convention). Decide goals with the person and family, without judgement about cause.",
    medical: [
      { name: "Treating the cause (antivirals, alcohol care, weight management)", description: "Can slow or partly reverse progression and lower decompensation risk.", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Non-selective beta-blockers and endoscopic band ligation", description: "Prevent variceal bleeding. Beta-blockers blunt heart rate, so prescribe effort by RPE, and can cause dizziness. In one trial propranolol prevented the exercise-related rise in portal pressure.", evidence: "moderate", recommendation: "recommended", refs: ["r5", "r7"] },
      { name: "Diuretics, salt advice and paracentesis for ascites", description: "Watch for dizziness, cramps and sodium disturbance. Large-volume drainage is followed by monitoring.", evidence: "moderate", recommendation: "recommended", refs: ["r4"] },
      { name: "Lactulose and rifaximin for encephalopathy", description: "Plan sessions around bowel frequency; report missed doses.", evidence: "moderate", recommendation: "recommended", refs: ["r8"] },
      { name: "Nutrition: enough energy and protein, late-evening snack", description: "About 35 kcal/kg/day (adjusted in obesity) and 1.2–1.5 g/kg ideal body weight per day protein, with short fasting intervals; dietitian-led.", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r3"] },
      { name: "Protein restriction for encephalopathy", description: "Considered harmful for routine care; it speeds muscle breakdown.", evidence: "moderate", recommendation: "not-recommended", refs: ["r2", "r3"] },
      { name: "Pain medicines (prescriber and pharmacist)", description: "NSAIDs (including over-the-counter ibuprofen) are generally avoided: they can cause kidney injury, worsen ascites and add to bleeding risk. Paracetamol is usually preferred, at a maximum dose set by the liver team. Opioids and sedatives can trigger encephalopathy. Physios should not advise doses.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Liver transplant assessment", description: "For decompensation or suitable liver cancer; physical fitness and frailty inform care.", evidence: "moderate", recommendation: "consider", refs: ["r4", "r9"] }
    ],
    physio: [
      { name: "Combined aerobic and resistance training", description: "Combine aerobic and resistance work, assess with standard tools and tailor to the findings [r3]. General adult targets (150–300 minutes a week of moderate activity and strength work on 2 days) can be a long-term aim, but have not been tested as such in cirrhosis (clinical convention). Start far lower if frail.", evidence: "limited", recommendation: "recommended", refs: ["r3", "r11", "r14"] },
      { name: "Exercise with protein (and branched-chain amino acid) support", description: "A network meta-analysis of 23 trials found the largest muscle mass gain with exercise plus protein and BCAA; supplements alone did not increase mass [r13]. Guidelines differ on BCAA supplements: AASLD does not advise them beyond meeting protein targets [r3], while EASL advises them in decompensated cirrhosis [r2]. A dietitian decides.", evidence: "limited", recommendation: "consider", refs: ["r13"] },
      { name: "Expecting exercise to improve survival or peak fitness", description: "A Cochrane review (6 trials, 173 people with Child-Pugh A or B) found no clear effect on mortality, quality of life or peak oxygen uptake; evidence is weak rather than negative [r10].", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Supervised activity with diet for overweight people with compensated cirrhosis", description: "A 16-week uncontrolled pilot reduced weight and portal pressure with no decompensation [r12].", evidence: "limited", recommendation: "consider", refs: ["r12"] },
      { name: "Balance and falls prevention", description: "Exercise reduced Timed Up and Go time in a small trial [r11]; add balance work and aids as needed.", evidence: "limited", recommendation: "recommended", refs: ["r11"] },
      { name: "Heavy lifting, breath-holding and straining", description: "Avoiding high abdominal pressure seems reasonable in portal hypertension, although some data suggest resistance exercise is probably safe [r2]. Use light to moderate loads and exhale on effort.", evidence: "very-limited", recommendation: "not-recommended", refs: ["r2"] },
      { name: "Breathing positions and early mobilisation in hospital", description: "Upright or side-lying positions for breathlessness with ascites; mobilise between medical events.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "Muscle is part of your liver care: move most days and eat enough protein.",
      "Breathe out as you push; no straining or heavy lifts if you have varices.",
      "Black stools, vomiting blood or new confusion need emergency help.",
      "A late-evening snack shortens the overnight fast.",
      "Family members can help spot early confusion."
    ]
  },
  rehab: {
    overview: "Progress by stability and function, not dates. Use RPE (especially on beta-blockers) and the talk test. Dosages below are common clinical conventions, not trial-proven prescriptions.\n\nPause and reassess after any decompensation.",
    stages: [
      {
        name: "Hospital: protect and move",
        timeframe: "During admission",
        goals: ["Prevent further muscle loss", "Safe transfers and walking", "Comfortable breathing"],
        precautions: ["No exercise with active or recent bleeding until the team clears it", "Hold if newly confused or hard to rouse", "Protect lines and drains; no straining"],
        exercises: [
          { name: "Supported sitting and breathing", dosage: "5–10 slow breaths hourly while awake (convention)", cues: "Upright, relaxed shoulders; no breath-holds", figure: { pose: "ex-deep-breathing" } },
          { name: "Ankle pumps", dosage: "10 reps every waking hour (convention)", figure: { pose: "ex-bed-ankle-pump" } },
          { name: "Sit-to-stand", dosage: "1–3 × 5, 2–3 times a day, assisted as needed", cues: "Exhale on the way up", figure: { pose: "ex-sit-to-stand" } },
          { name: "Assisted walking", dosage: "Short walks 2–4 times a day, RPE 2–3/10", figure: { pose: "frame-walk-r" } }
        ],
        progressionCriteria: ["Haemodynamically stable with no active bleeding", "Alert and following instructions", "Walks safely with an aid or assistance"]
      },
      {
        name: "Early rehabilitation",
        timeframe: "Weeks 1–6 after stabilising",
        goals: ["Walk most days", "Begin strength work", "Set up nutrition and snack routine"],
        precautions: ["Variceal prophylaxis, ascites and encephalopathy addressed first (clinical convention)", "Light loads, no Valsalva"],
        exercises: [
          { name: "Walking", dosage: "10–20 min, 3–5 days a week, RPE 3–4/10 (convention)", cues: "Able to talk in sentences" },
          { name: "Sit-to-stand", dosage: "2 × 8–10, 2–3 days a week", figure: { pose: "ex-sit-to-stand" } },
          { name: "Band row", dosage: "2 × 10, light, 2 days a week", cues: "Breathe out as you pull", figure: { pose: "ex-row" } },
          { name: "Supported heel-toe stand", dosage: "3 × 20–30 s each side, daily", figure: { pose: "ex-tandem-stand" } }
        ],
        progressionCriteria: ["No new decompensation", "Completes sessions with settled symptoms by the next day", "Walks 20 minutes, with rests if needed"]
      },
      {
        name: "Build strength and fitness",
        timeframe: "Weeks 6–16",
        goals: ["Raise walking or cycling capacity", "Improve Liver Frailty Index", "Reduce falls risk"],
        precautions: ["Re-screen after any change in medicines or symptoms"],
        exercises: [
          { name: "Cycling or brisk walking", dosage: "20–40 min, 3 days a week, RPE 3–5/10", figure: { pose: "ex-static-cycle", props: ["static-cycle"] } },
          { name: "Step-ups", dosage: "2–3 × 8 each leg, low step", figure: { pose: "ex-step-up" } },
          { name: "Squat to chair", dosage: "2–3 × 10, moderate effort, no breath-hold", figure: { pose: "ex-squat" } },
          { name: "Wall press or band work for arms", dosage: "2–3 × 10, 2 days a week", figure: { pose: "ex-wall-slide" } }
        ],
        progressionCriteria: ["Higher chair stand or walk scores", "Confident self-monitoring of symptoms"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Keep muscle and independence", "Prepare for or recover from transplant where relevant"],
        precautions: ["Return to earlier stage after decompensation"],
        exercises: [
          { name: "Community walking", dosage: "Work toward 150 min a week moderate activity if able (general adult target)" },
          { name: "Strength circuit", dosage: "2 days a week (general adult target)", figure: { pose: "ex-squat" } },
          { name: "Balance practice", dosage: "Most days", figure: { pose: "ex-weight-shift" } }
        ],
        progressionCriteria: ["Frailty measures stable or better at review", "Knows the warning signs and whom to call"]
      }
    ]
  },
  returnToSport: {
    criteria: ["Portal hypertension complications stable and reviewed by the liver team", "No current overt encephalopathy (and follow local licensing rules before driving)", "Gradual return to work and recreation; avoid contact sport and heavy lifting if platelets are low or varices are present"],
    tests: ["Liver Frailty Index", "Six-minute walk test"]
  },
  prognosis: "Prognosis depends on stage, cause and whether the cause is controlled [r5]. Decompensation markedly worsens outlook [r4]. Frailty adds to the risk predicted by MELD-Na on the transplant waiting list: in 536 listed patients, adding the Liver Frailty Index improved prediction of 3-month mortality [r9].",
  prevention: ["Hepatitis B vaccination and testing and treatment for hepatitis B and C", "Limit alcohol; seek help early for alcohol use", "Healthy weight and regular activity to lower metabolic liver disease risk", "Keep muscle: activity, protein and no long fasts"],
  clinicalPearls: [
    "Weight can rise while muscle falls: judge strength and function, not the scales.",
    "On beta-blockers heart rate misleads; use RPE and the talk test.",
    "Ask family about sleep reversal or muddled behaviour before blaming fatigue.",
    "Time sessions after snacks and check glucose in people with diabetes.",
    "Cramps and dizziness often track diuretic changes; tell the team."
  ],
  related: ["heart-failure", "chronic-kidney-disease", "type-2-diabetes", "cancer-related-fatigue"],
  safety: {
    beforeTreatment: [
      "Check variceal history, recent banding, beta-blocker use and any signs of bleeding (black stool, vomited blood, falling haemoglobin) (clinical convention; follow local policy).",
      "Check alertness and orientation; defer and escalate new confusion [r8] (clinical convention; follow local policy).",
      "Review platelets, INR, sodium, creatinine, glucose, blood pressure and temperature; there is no single safe laboratory cut-off for exercise, so agree limits with the team.",
      "Confirm ascites, variceal prophylaxis and encephalopathy treatment are addressed before starting a programme (clinical convention).",
      "Ask about current drinking and last drink: dependent drinkers can develop withdrawal in hospital (clinical convention).",
      "Ask about drains, lines and recent paracentesis, and postural dizziness."
    ],
    stopCriteria: [
      "Vomiting blood, black stool, sudden pallor or faintness: stop and activate the emergency response [r5].",
      "New confusion, drowsiness or asterixis: stop, sit safely, check glucose and call the medical team (clinical convention; follow local policy).",
      "New breathlessness, chest pain, marked desaturation, symptomatic hypotension or severe abdominal pain: stop and escalate (clinical convention; follow local policy).",
      "A fall or head strike: stop; assess for bleeding and fracture (clinical convention; follow local policy)."
    ],
    precautions: [
      "Avoid breath-holding, maximal lifts and high abdominal pressure with varices or ascites [r2].",
      "Exercise raises ammonia production as well as portal pressure [r2]: watch for new muddled thinking during and after sessions.",
      "Use light to moderate intensity in portal hypertension; higher intensity raises portal pressure more [r6].",
      "Bruising and bleeding risk: take care with manual techniques, and no dry needling without medical clearance (clinical convention).",
      "Do not advise low-protein diets; refer to a dietitian [r2,r3].",
      "Falls and fracture precautions with osteoporosis; standard infection control, including blood precautions."
    ]
  },
  references: [
    { id: "r1", citation: "Devarbhavi H, Asrani SK, Arab JP, et al. Global burden of liver disease: 2023 update. J Hepatol. 2023;79(2):516-537.", pmid: "36990226", doi: "10.1016/j.jhep.2023.03.017", type: "narrative-review", year: 2023 },
    { id: "r2", citation: "European Association for the Study of the Liver. EASL Clinical Practice Guidelines on nutrition in chronic liver disease. J Hepatol. 2019;70(1):172-193.", pmid: "30144956", doi: "10.1016/j.jhep.2018.06.024", type: "clinical-practice-guideline", year: 2019 },
    { id: "r3", citation: "Lai JC, Tandon P, Bernal W, et al. Malnutrition, Frailty, and Sarcopenia in Patients With Cirrhosis: 2021 Practice Guidance by the American Association for the Study of Liver Diseases. Hepatology. 2021;74(3):1611-1644.", pmid: "34233031", doi: "10.1002/hep.32049", type: "clinical-practice-guideline", year: 2021 },
    { id: "r4", citation: "European Association for the Study of the Liver. EASL Clinical Practice Guidelines for the management of patients with decompensated cirrhosis. J Hepatol. 2018;69(2):406-460.", pmid: "29653741", doi: "10.1016/j.jhep.2018.03.024", type: "clinical-practice-guideline", year: 2018 },
    { id: "r5", citation: "de Franchis R, Bosch J, Garcia-Tsao G, et al. Baveno VII - Renewing consensus in portal hypertension. J Hepatol. 2022;76(4):959-974.", pmid: "35120736", doi: "10.1016/j.jhep.2021.12.022", type: "consensus-statement", year: 2022 },
    { id: "r6", citation: "García-Pagàn JC, Santos C, Barberá JA, et al. Physical exercise increases portal pressure in patients with cirrhosis and portal hypertension. Gastroenterology. 1996;111(5):1300-6.", pmid: "8898644", doi: "10.1053/gast.1996.v111.pm8898644", type: "cohort", year: 1996 },
    { id: "r7", citation: "Bandi JC, García-Pagán JC, Escorsell A, et al. Effects of propranolol on the hepatic hemodynamic response to physical exercise in patients with cirrhosis. Hepatology. 1998;28(3):677-82.", pmid: "9731558", doi: "10.1002/hep.510280312", type: "rct", year: 1998 },
    { id: "r8", citation: "European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the management of hepatic encephalopathy. J Hepatol. 2022;77(3):807-824.", pmid: "35724930", doi: "10.1016/j.jhep.2022.06.001", type: "clinical-practice-guideline", year: 2022 },
    { id: "r9", citation: "Lai JC, Covinsky KE, Dodge JL, et al. Development of a novel frailty index to predict mortality in patients with end-stage liver disease. Hepatology. 2017;66(2):564-574.", pmid: "28422306", doi: "10.1002/hep.29219", type: "cohort", year: 2017 },
    { id: "r10", citation: "Aamann L, Dam G, Rinnov AR, et al. Physical exercise for people with cirrhosis. Cochrane Database Syst Rev. 2018;12(12):CD012678.", pmid: "30575956", doi: "10.1002/14651858.CD012678.pub2", type: "systematic-review", year: 2018 },
    { id: "r11", citation: "Román E, García-Galcerán C, Torrades T, et al. Effects of an Exercise Programme on Functional Capacity, Body Composition and Risk of Falls in Patients with Cirrhosis: A Randomized Clinical Trial. PLoS One. 2016;11(3):e0151652.", pmid: "27011355", doi: "10.1371/journal.pone.0151652", type: "rct", year: 2016 },
    { id: "r12", citation: "Berzigotti A, Albillos A, Villanueva C, et al. Effects of an intensive lifestyle intervention program on portal hypertension in patients with cirrhosis and obesity: The SportDiet study. Hepatology. 2017;65(4):1293-1305.", pmid: "27997989", doi: "10.1002/hep.28992", type: "cohort", year: 2017 },
    { id: "r13", citation: "Kittiprachakul S, Maung ST, Poorirerngpoom N, et al. Exercise and nutrition interventions for sarcopenia in cirrhosis: a systematic review and network meta-analysis of randomized controlled trials. Eur J Clin Nutr. 2025;79(11):1087-1098.", pmid: "40925921", doi: "10.1038/s41430-025-01642-w", type: "meta-analysis", year: 2025 },
    { id: "r14", citation: "Wang N, Sun W, Chen Y, et al. The impact of exercise on improving sarcopenia in patients with liver cirrhosis: a systematic review and meta-analysis. Front Med (Lausanne). 2026;13:1871179.", pmid: "42591090", doi: "10.3389/fmed.2026.1871179", type: "meta-analysis", year: 2026 }
  ],
  animation: {
    title: "How cirrhosis leads to weakness",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 1.8, pose: "stand", joints: { trunk: 14, neck: 12 } },
          { t: 3.6, pose: "sit-to-stand" },
          { t: 5.2, pose: "sit" }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [2.5, 6], at: "abdomen" }],
        captions: [
          { t: 0, text: "Months or years of tiredness, weaker legs and a swelling abdomen." },
          { t: 2.6, text: "Getting up from a chair becomes harder as muscle is lost." },
          { t: 4.4, text: "Often the liver disease was silent for a long time." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.4, to: "abdomen", captions: [{ t: 0, text: "Looking inside the abdomen." }] },
      {
        type: "closeup", label: "Liver and portal", duration: 9, scene: "abdomen-anterior",
        actions: [
          { t: 0, do: "highlight", target: "liver" },
          { t: 0.4, do: "label", target: "liver", text: "Liver" },
          { t: 1.6, do: "fibrose", target: "liver", amount: 0.8 },
          { t: 2.6, do: "label", target: "liver", text: "Scarred liver" },
          { t: 3.8, do: "fade", target: "stomach", to: 0.2 },
          { t: 4.0, do: "hypertrophy", target: "spleen", amount: 0.6 },
          { t: 4.2, do: "label", target: "spleen", text: "Enlarged spleen" },
          { t: 5.8, do: "effuse", target: "peritonealSpace", amount: 0.8 },
          { t: 6.2, do: "label", target: "peritonealSpace", at: "bowelCentre", text: "Ascites" }
        ],
        captions: [
          { t: 0, text: "Portal blood from the gut passes through the liver." },
          { t: 1.6, text: "Long-term injury replaces working tissue with scar and nodules." },
          { t: 3.8, text: "Back-pressure enlarges the spleen and opens fragile veins called varices." },
          { t: 5.8, text: "Fluid collects in the abdomen and can limit breathing and movement." }
        ]
      },
      {
        type: "micro", label: "Muscle loss", duration: 9, tissue: "muscle-wasting",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "catabolism" }, { t: 3.2, stage: "atrophy" },
          { t: 4.8, stage: "fat-infiltration" }, { t: 6.4, stage: "resistance-training" }, { t: 8, stage: "regrowth" }
        ],
        captions: [
          { t: 0, text: "Healthy muscle also helps clear ammonia from the blood." },
          { t: 1.6, text: "Long fasts, illness and inactivity tip muscle toward breakdown." },
          { t: 3.2, text: "Fibres shrink: this is sarcopenia." },
          { t: 4.8, text: "Fat can build up between fibres and hide the loss." },
          { t: 6.4, text: "Tailored strength and aerobic work with enough protein is the response." },
          { t: 8, text: "Strength and muscle can improve, although evidence is still limited." }
        ]
      }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "H7" }
};
