export default {
  id: "hypertrophic-cardiomyopathy",
  name: "Hypertrophic cardiomyopathy",
  shortName: "HCM",
  aka: ["HCM", "HOCM", "hypertrophic obstructive cardiomyopathy", "thick heart muscle", "asymmetric septal hypertrophy", "inherited heart muscle disease"],
  region: "heart",
  tissues: ["heart"],
  onset: "acute-or-gradual",
  mechanismType: ["genetic"],
  populations: ["people of any age, often diagnosed in adolescence or adulthood", "relatives of people with HCM", "athletes found on screening"],
  sports: ["running", "soccer", "basketball", "australian football", "cycling", "swimming"],
  urgency: "urgent",
  summary: "An inherited thickening of the heart muscle that can obstruct outflow, cause symptoms and, rarely, dangerous rhythms. Exercise is now encouraged for most people, with individual risk assessment.",
  keyFacts: [
    { label: "How common", value: "Long estimated at about 1 in 500; probably more common" },
    { label: "Key tests", value: "ECG, echocardiogram, cardiac MRI and family history" },
    { label: "Moderate exercise", value: "Small gain in fitness in a 16-week trial, with no sustained ventricular arrhythmia" },
    { label: "Vigorous exercise", value: "Not linked with more life-threatening events in an expert-centre cohort" },
    { label: "Stop for", value: "Fainting, chest pain, palpitations or unusual breathlessness" }
  ],
  overview: "Hypertrophic cardiomyopathy (HCM) is a genetic disease in which the left ventricle, often the septum, is abnormally thick without another cause such as high blood pressure. The thick wall fills poorly, and in many people narrows the outflow tract, sometimes only during exertion. Many have few symptoms; some develop breathlessness, chest pain, fainting, atrial fibrillation, heart failure or, rarely, sudden cardiac death. Current US and European guidelines set out diagnosis, risk assessment and treatment [r1,r2].\n\nAdvice about exercise has changed: blanket restriction is giving way to individual assessment and shared decisions, supported by trial and cohort data [r3,r4,r5]. A physiotherapist may meet HCM in sport, in cardiac rehabilitation, after septal surgery or device implantation, or as an incidental history in a musculoskeletal patient.",

  epidemiology: {
    text: "For many years prevalence was estimated at about 1 in 500 adults; genetic testing and better imaging suggest it is more common than that [r6]. In Australia and New Zealand, sudden cardiac death in people aged 1–35 occurred at 1.3 per 100,000 a year, and inherited cardiomyopathies (of which HCM is one) accounted for 16% of cases [r7].",
    riskFactors: {
      intrinsic: [
        "A first-degree relative with HCM (usually autosomal dominant inheritance)",
        "Pathogenic variants in sarcomere protein genes",
        "For dangerous rhythms: unexplained fainting, family history of sudden death, very thick walls, extensive scar on MRI, poor systolic function (assessed by the cardiologist) [r1,r2]"
      ],
      extrinsic: [
        "Dehydration, heat, alcohol and vasodilator medicines can worsen obstruction",
        "Stimulants and performance-enhancing drugs",
        "Sudden stopping after hard effort, which lowers venous return"
      ]
    }
  },

  mechanism: {
    summary: "Altered sarcomere proteins make the heart muscle contract excessively and use energy inefficiently, and it thickens with disordered fibres and fibrosis. A thick septum and forward movement of the mitral leaflet can block outflow. Stiffness raises filling pressure and abnormal tissue can start arrhythmias.",
    sequence: [
      "A gene variant alters the contractile machinery.",
      "Muscle contracts hypercontractile and relaxes poorly.",
      "The wall, often the septum, thickens over years, commonly from adolescence.",
      "The narrowed outflow tract speeds blood flow and pulls the mitral leaflet towards the septum.",
      "Obstruction and leak rise with exertion, low blood volume or vasodilation.",
      "Symptoms appear: breathlessness, chest pain, light-headedness or fainting.",
      "Scar and disarray can trigger atrial or ventricular arrhythmia."
    ],
    variants: [
      { name: "Obstructive HCM", description: "Outflow gradient at rest or with provocation; symptoms often linked to it." },
      { name: "Non-obstructive HCM", description: "Thick, stiff ventricle without a significant gradient." },
      { name: "Apical HCM", description: "Thickening mainly at the tip of the ventricle." },
      { name: "Genotype positive, phenotype negative", description: "Carries the variant without a thick wall; needs periodic review." }
    ]
  },

  anatomy: {
    text: "The left ventricle pumps through the outflow tract, bordered by the septum on one side and the front mitral leaflet on the other. It must relax quickly to fill, especially when heart rate rises.",
    structures: [
      { name: "Interventricular septum", role: "Shared wall between the ventricles; the usual site of thickening" },
      { name: "Left ventricular outflow tract", role: "Path to the aortic valve" },
      { name: "Mitral valve", role: "Should stay closed during ejection" },
      { name: "Left atrium", role: "Fills the stiff ventricle; enlarges and can fibrillate" },
      { name: "Conduction system", role: "Coordinates the beat; disrupted by scar or after septal procedures" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Cardiac myocytes enlarge and lie in disarray, with fibrosis and narrowed small coronary vessels. Hypercontractility is a central abnormality and a major driver of dynamic outflow obstruction [r8]. The thick wall can outgrow its blood supply, so chest pain can occur with normal large arteries.\n\nThe effects are dynamic: a smaller, more forceful ventricle obstructs more. That is why standing up quickly, breath-holding with straining, dehydration or stopping abruptly after hard effort can provoke symptoms.",
    structures: [
      { name: "Septum and ventricle", effect: "Thickening, stiffness and scar" },
      { name: "Outflow tract and mitral valve", effect: "Dynamic obstruction and regurgitation" },
      { name: "Left atrium", effect: "Enlargement, atrial fibrillation and stroke risk" },
      { name: "Coronary microcirculation", effect: "Ischaemia without blocked major arteries" }
    ],
    muscles: [
      { name: "Skeletal muscle", effect: "Deconditioning, often from years of being told to avoid exercise" },
      { name: "Respiratory muscles", effect: "Breathlessness is mainly cardiac; assess other causes too" },
      { name: "Chest and shoulder", effect: "Guarding after a septal operation or device implant" }
    ],
    cellular: [
      { phase: "Genetic change", timing: "From conception", description: "Abnormal sarcomere protein; no visible change at first." },
      { phase: "Hypertrophy", timing: "Often adolescence onwards", description: "Myocytes enlarge and disorganise." },
      { phase: "Fibrosis", timing: "Years", description: "Scar replaces muscle and can carry re-entry circuits." },
      { phase: "Advanced disease", timing: "Minority, later", description: "Thinning and weakening with heart failure." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Limited output on effort and an abnormal blood pressure response in some." },
      { system: "Nervous and vascular", effect: "Fainting; embolic stroke with atrial fibrillation." },
      { system: "Psychological", effect: "Fear of exercise, loss of athletic identity, family worry about genetics." },
      { system: "Musculoskeletal and metabolic", effect: "Inactivity adds weight, blood pressure and fitness problems." }
    ]
  },

  grading: {
    system: "Outflow gradient and symptoms (NYHA class); sudden death risk is assessed separately by the cardiologist [r1,r2]",
    grades: [
      { grade: "No obstruction", description: "No significant gradient at rest or provocation", prognosis: "Symptoms from stiffness or rhythm" },
      { grade: "Provocable obstruction", description: "Gradient appears with Valsalva or exercise", prognosis: "Watch post-exercise symptoms" },
      { grade: "Resting obstruction", description: "Gradient present at rest", prognosis: "Treatment if symptomatic" }
    ]
  },

  timeframes: {
    summary: "A lifelong condition with regular review. The phases below describe starting a supervised exercise program; days are typical, not a fixed course.",
    healing: [
      { phase: "Assessment and clearance", startDay: 0, endDay: 30, description: "Imaging, rhythm monitoring, exercise test and shared decision" },
      { phase: "Supervised start", startDay: 30, endDay: 72, description: "Build moderate activity and learn warning signs" },
      { phase: "Progression", startDay: 72, endDay: 115, description: "Increase duration, then intensity if agreed" },
      { phase: "Maintenance and review", startDay: 115, endDay: 365, description: "Keep training; gains fade if stopped [r4]" }
    ],
    milestones: [
      { label: "Exercise test and plan", day: 30 },
      { label: "About 12 weeks of training", day: 114, note: "Length of one high-intensity trial [r4]" },
      { label: "Annual review", day: 365, note: "Clinical convention" }
    ],
    returnToSport: "Decided with an HCM-experienced cardiologist. Vigorous exercise, including some competition, can be considered after individual assessment and shared decision-making [r1,r5]."
  },

  clinicalPresentation: {
    symptoms: [
      "Often none",
      "Breathlessness on exertion",
      "Chest pain, sometimes after heavy meals",
      "Light-headedness or fainting, during or just after exercise",
      "Palpitations and fatigue"
    ],
    signs: [
      "Murmur that increases on standing or Valsalva",
      "Irregular pulse if in atrial fibrillation",
      "Abnormal ECG",
      "Signs of heart failure in advanced disease"
    ]
  },

  assessment: {
    subjective: [
      "Fainting or near-fainting: when, during what, any warning",
      "Chest pain, breathlessness, palpitations and triggers",
      "Family history of HCM, sudden death, unexplained drowning or single-vehicle crash",
      "Outflow obstruction, last review, risk assessment and agreed exercise limits",
      "Defibrillator or pacemaker, septal procedure, medicines and anticoagulant",
      "Current sport, goals and worries"
    ],
    observation: ["Breathing and colour at rest", "Implant or sternotomy scars", "Signs of dehydration or illness"],
    palpation: ["Pulse rate and rhythm before and after activity", "Ankle oedema"],
    rangeOfMotion: ["Usual musculoskeletal examination", "Shoulder range on the device side after the early restriction"],
    strength: ["Submaximal lower and upper limb testing without breath-holding", "Sit-to-stand and grip"],
    neuro: ["New neurological signs suggest embolism"],
    functional: ["Symptom-limited exercise test with ECG and blood pressure (medical or supervised)", "Six-minute walk test for limited people"],
    specialTests: [
      { name: "Cardiopulmonary exercise test (medical)", purpose: "Fitness, symptoms, rhythm and blood pressure response", procedure: "Graded treadmill or cycle test with gas analysis, ECG and blood pressure.", positive: "Arrhythmia, blood pressure fall or reduced peak oxygen uptake.", refs: [] },
      { name: "Exercise or Valsalva echocardiogram (medical)", purpose: "Detect provocable outflow obstruction", procedure: "Gradient measured during and after provocation.", positive: "Rise in outflow gradient.", refs: ["r1"] },
      { name: "Recovery monitoring", purpose: "Catch post-exercise drop in blood pressure or rhythm change", procedure: "Keep the person moving gently and monitor pulse, blood pressure and symptoms for several minutes.", positive: "Dizziness, pallor, palpitations or falling pressure.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Kansas City Cardiomyopathy Questionnaire", use: "Symptoms and quality of life [r8]" },
      { name: "Peak oxygen uptake", use: "Fitness change with training or medicine [r3,r8]" },
      { name: "Hospital Anxiety and Depression Scale", use: "Mood [r4]" }
    ],
    imaging: [
      { modality: "ECG and ambulatory monitoring", indication: "Diagnosis and periodic review", findings: "Hypertrophy, T-wave changes, atrial or ventricular arrhythmia" },
      { modality: "Echocardiogram", indication: "Diagnosis, follow-up, symptom change", findings: "Wall thickness, outflow gradient, mitral movement" },
      { modality: "Cardiac MRI", indication: "Diagnosis and risk assessment", findings: "Distribution of thickening and scar [r1]" },
      { modality: "Genetic testing with counselling", indication: "Confirmed or suspected disease and families", findings: "Variant for family screening [r2]" }
    ]
  },

  differentials: [
    { name: "Athlete's heart", distinguishing: "Modest, even thickening with a large cavity and normal filling; specialist assessment with family history and sometimes deconditioning." },
    { name: "Hypertensive heart disease", distinguishing: "Long-standing high blood pressure and more even thickening." },
    { name: "Aortic stenosis", id: "valvular-heart-disease", distinguishing: "Obstruction at the valve on echocardiogram." },
    { name: "Myocarditis", id: "myocarditis-pericarditis", distinguishing: "Recent viral illness, raised troponin, inflammation on MRI." },
    { name: "Heart failure from other causes", id: "heart-failure", distinguishing: "Different structure and history on imaging." },
    { name: "Infiltrative or storage disease (for example amyloidosis)", distinguishing: "Multisystem features and characteristic imaging." }
  ],
  redFlags: [
    "Collapse or no normal breathing: call an ambulance, start CPR and use a defibrillator.",
    "Fainting during or just after exercise, even if fully recovered: stop all activity and call an ambulance; no further exercise until a cardiologist has reassessed.",
    "Defibrillator shock: stop all activity. Call an ambulance if there is more than one shock or the person is unwell; after a single shock with full recovery, contact the device clinic or cardiologist the same day (clinical convention; follow the person's device plan).",
    "New or worsening chest pain, palpitations or breathlessness at rest: urgent medical review.",
    "A young person with exertional fainting or a family history of sudden death who has not been assessed: refer before further training."
  ],

  management: {
    principles: "Confirm diagnosis and risk, treat symptoms and obstruction, protect against sudden death when risk is high, screen family members, and keep people active through shared decisions [r1,r2].",
    medical: [
      { name: "Specialist risk assessment and family screening", description: "Includes genetic counselling and repeat review [r1,r2].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r2"] },
      { name: "Beta-blockers or non-dihydropyridine calcium channel blockers", description: "Usual first-line symptom treatment [r1]. Expect a blunted heart rate and possible fatigue or dizziness.", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r2"] },
      { name: "Cardiac myosin inhibitors (mavacamten, aficamten)", description: "In obstructive HCM, mavacamten met a combined exercise-and-symptom endpoint in 37% versus 17% with placebo [r8]; aficamten also improved exercise performance [r9]. Needs echocardiogram monitoring.", evidence: "strong", recommendation: "consider", refs: ["r8", "r9"] },
      { name: "Septal reduction (myectomy or alcohol ablation)", description: "For persistent symptoms from obstruction despite medicines, in experienced centres. Heart block can follow.", evidence: "moderate", recommendation: "consider", refs: ["r1", "r2"] },
      { name: "Implantable defibrillator", description: "For survivors of cardiac arrest and selected high-risk people after shared decision-making.", evidence: "moderate", recommendation: "consider", refs: ["r1", "r2"] }
    ],
    physio: [
      { name: "Moderate-intensity exercise training", description: "In 136 adults, 16 weeks raised peak oxygen uptake slightly more than usual activity (difference 1.27 mL/kg/min) with no sustained ventricular arrhythmia or shocks [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Supervised high-intensity program in selected people", description: "In 80 randomised patients, 12 weeks improved fitness and mood with no difference in arrhythmia events, but gains largely faded by 6 months [r4]. Too small to prove safety.", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Shared decision about vigorous or competitive sport", description: "Among 1660 people followed in mostly expert centres, vigorous exercise was not associated with more death or life-threatening events (4.7% versus 4.6%) [r5]. This was observational, in people aged 8–60 without conditions that precluded exercise, so it does not apply to everyone.", evidence: "limited", recommendation: "consider", refs: ["r5", "r10"] },
      { name: "Blanket advice to avoid all exercise", description: "Not supported: it costs fitness and health, and moderate training was tolerated in a randomised trial [r3].", evidence: "moderate", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Maximal lifts with breath-holding, sudden all-out sprints or training while unwell or dehydrated", description: "May worsen obstruction or provoke symptoms; avoid unless the cardiologist has advised otherwise.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Most people with HCM can be active; agree your limits with your cardiologist",
      "Warm up, cool down gradually and drink enough",
      "Stop and report fainting, chest pain or a racing heart",
      "Relatives should be offered screening",
      "Make sure family, coach or club know the emergency plan and where the defibrillator is"
    ]
  },

  rehab: {
    overview: "Begin only after cardiology assessment. Prescribe by exertion rating and the tested heart rate range, build frequency and time before intensity, and always cool down. Doses are common clinical conventions; the trials informing intensity are small.",
    stages: [
      {
        name: "Safe start",
        timeframe: "First weeks after clearance",
        goals: ["Regular light to moderate activity", "Know warning signs and the emergency plan"],
        precautions: ["Agreed heart rate and intensity limits", "No breath-holding or head-down straining", "Stop for symptoms"],
        exercises: [
          { name: "Walking", dosage: "10–20 minutes, most days, rating 9–12 on the 6–20 scale", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Easy cycling", dosage: "10–20 minutes, 3 days weekly", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sit to stand", dosage: "2 × 8–10, 2 days weekly, breathe out as you rise", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Band row", dosage: "2 × 10–12, light", figure: { pose: "ex-row", view: "lateral" } }
        ],
        progressionCriteria: ["No symptoms over 2–3 weeks", "Stable rhythm and blood pressure response on monitoring"]
      },
      {
        name: "Build fitness",
        timeframe: "About weeks 4–12",
        goals: ["Raise aerobic capacity", "Build general strength", "Confidence"],
        precautions: ["Review any new symptom before the next session", "Hydration and heat"],
        exercises: [
          { name: "Continuous cycling or walking", dosage: "30–45 minutes, 3–5 days weekly, rating 12–14", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Squat", dosage: "2–3 × 10–12, moderate load", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-ups", dosage: "2 × 10 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Push-ups or wall press", dosage: "2 × 8–12, no grinding repetitions", figure: { pose: "ex-press-up", view: "lateral" } }
        ],
        progressionCriteria: ["Meets planned volume", "No exercise-related symptoms or arrhythmia"]
      },
      {
        name: "Individualised higher intensity or sport",
        timeframe: "After shared decision",
        goals: ["Return to chosen activities", "Maintain fitness long term"],
        precautions: ["Only with specialist agreement", "Gradual cool-down; defibrillator access on site"],
        exercises: [
          { name: "Intervals", dosage: "For example 4 × 3–4 minutes hard within the agreed zone, easy recovery between, 1–2 days weekly", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sport-specific drills", dosage: "Graded from non-contact skills to training" },
          { name: "Strength maintenance", dosage: "2 days weekly, moderate loads", figure: { pose: "ex-split-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Symptom-free at target intensity", "Annual review completed with no change in risk"]
      }
    ]
  },

  returnToSport: {
    criteria: ["HCM-experienced cardiology assessment including risk stratification [r1,r10]", "No unexplained fainting or exercise-induced arrhythmia", "Informed shared decision documented; sporting body rules checked", "Emergency action plan and defibrillator available"],
    tests: ["Exercise test", "Ambulatory rhythm monitoring", "Echocardiogram"]
  },

  prognosis: "Many people have a normal or near-normal life expectancy with modern care, while some develop atrial fibrillation, stroke, heart failure or dangerous ventricular arrhythmia; risk needs repeating over time [r1,r2].",
  prevention: [
    "Screen first-degree relatives [r1]",
    "CPR training and accessible defibrillators at sports venues",
    "Investigate exertional fainting and a family history of early sudden death [r7]"
  ],
  clinicalPearls: [
    "Symptoms straight after stopping are typical of obstruction: never let the person stand still after a hard effort",
    "Beta-blockers make age-predicted heart rate zones wrong: use the tested range or exertion rating",
    "Ask about family history in any young person who faints with exercise",
    "A person told years ago never to exercise may need an updated conversation"
  ],
  related: ["heart-failure", "atrial-fibrillation", "pacemaker-icd", "myocarditis-pericarditis", "valvular-heart-disease"],

  safety: {
    beforeTreatment: [
      "Cardiology clearance, agreed intensity limit and latest risk assessment",
      "New fainting, chest pain, palpitations or breathlessness since last session",
      "Resting heart rate, rhythm and blood pressure; illness, hydration and medicines taken",
      "Device present, shock threshold and any arm restrictions",
      "On a cardiac myosin inhibitor (which can lower systolic function): new breathlessness, fatigue or oedema, and whether echocardiogram monitoring is up to date; report before exercising"
    ],
    stopCriteria: [
      "Fainting, near-fainting, chest pain, palpitations or a device shock: stop and get emergency help (clinical convention; follow local policy)",
      "Blood pressure falls or fails to rise with exercise (clinical convention; follow local policy)",
      "Breathlessness out of proportion, pallor or confusion",
      "Light-headed after effort: do not leave the person standing still; sit or lie them down, legs raised if tolerated, and monitor (clinical convention)"
    ],
    precautions: [
      "Avoid Valsalva, maximal lifts, abrupt stops and hot, dehydrated sessions",
      "Chest pain in obstructive HCM: do not give glyceryl trinitrate (GTN) from a standard chest pain protocol unless it has been prescribed for this person, because vasodilation can worsen obstruction; call for help (clinical convention; follow local policy)",
      "Defibrillator and CPR-trained staff available",
      "After a septal operation or implant follow sternal or device precautions"
    ]
  },

  references: [
    { id: "r1", citation: "Ommen SR, Ho CY, Asif IM, et al. 2024 AHA/ACC/AMSSM/HRS/PACES/SCMR Guideline for the Management of Hypertrophic Cardiomyopathy. Circulation. 2024;149(23):e1239-e1311.", pmid: "38718139", doi: "10.1161/CIR.0000000000001250", type: "clinical-practice-guideline", year: 2024 },
    { id: "r2", citation: "Arbelo E, Protonotarios A, Gimeno JR, et al. 2023 ESC Guidelines for the management of cardiomyopathies. Eur Heart J. 2023;44(37):3503-3626.", pmid: "37622657", doi: "10.1093/eurheartj/ehad194", type: "clinical-practice-guideline", year: 2023 },
    { id: "r3", citation: "Saberi S, Wheeler M, Bragg-Gresham J, et al. Effect of Moderate-Intensity Exercise Training on Peak Oxygen Consumption in Patients With Hypertrophic Cardiomyopathy: A Randomized Clinical Trial. JAMA. 2017;317(13):1349-1357.", pmid: "28306757", doi: "10.1001/jama.2017.2503", type: "rct", year: 2017 },
    { id: "r4", citation: "Basu J, Nikoletou D, Miles C, et al. High intensity exercise programme in patients with hypertrophic cardiomyopathy: a randomized trial. Eur Heart J. 2025;46(19):1803-1815.", pmid: "40037382", doi: "10.1093/eurheartj/ehae919", type: "rct", year: 2025 },
    { id: "r5", citation: "Lampert R, Ackerman MJ, Marino BS, et al. Vigorous Exercise in Patients With Hypertrophic Cardiomyopathy. JAMA Cardiol. 2023;8(6):595-605.", pmid: "37195701", doi: "10.1001/jamacardio.2023.1042", type: "cohort", year: 2023 },
    { id: "r6", citation: "Semsarian C, Ingles J, Maron MS, et al. New perspectives on the prevalence of hypertrophic cardiomyopathy. J Am Coll Cardiol. 2015;65(12):1249-1254.", pmid: "25814232", doi: "10.1016/j.jacc.2015.01.019", type: "narrative-review", year: 2015 },
    { id: "r7", citation: "Bagnall RD, Weintraub RG, Ingles J, et al. A Prospective Study of Sudden Cardiac Death among Children and Young Adults. N Engl J Med. 2016;374(25):2441-52.", pmid: "27332903", doi: "10.1056/NEJMoa1510687", type: "cohort", year: 2016 },
    { id: "r8", citation: "Olivotto I, Oreziak A, Barriales-Villa R, et al. Mavacamten for treatment of symptomatic obstructive hypertrophic cardiomyopathy (EXPLORER-HCM): a randomised, double-blind, placebo-controlled, phase 3 trial. Lancet. 2020;396(10253):759-769.", pmid: "32871100", doi: "10.1016/S0140-6736(20)31792-X", type: "rct", year: 2020 },
    { id: "r9", citation: "Lee MMY, Masri A, Nassif ME, et al. Aficamten and Cardiopulmonary Exercise Test Performance: A Substudy of the SEQUOIA-HCM Randomized Clinical Trial. JAMA Cardiol. 2024;9(11):990-1000.", pmid: "39230885", doi: "10.1001/jamacardio.2024.2781", type: "rct", year: 2024 },
    { id: "r10", citation: "Pelliccia A, Sharma S, Gati S, et al. 2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease. Eur Heart J. 2021;42(1):17-96.", pmid: "32860412", doi: "10.1093/eurheartj/ehaa605", type: "clinical-practice-guideline", year: 2021 }
  ],

  animation: {
    title: "How a thick septum causes symptoms on exertion",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "track",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-contact", root: { x: -80 } },
          { t: 1.0, pose: "run-midstance", root: { x: -50 } },
          { t: 2.0, pose: "run-toe-off", root: { x: -20 } },
          { t: 3.4, pose: "tripod-stand", root: { x: 0 } },
          { t: 4.8, pose: "faint", root: { x: 0 } }
        ],
        highlights: [{ t: [2.4, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Many people with a thick heart muscle run without any symptoms." },
          { t: 2.0, text: "Some get breathless, tight in the chest or light-headed with effort." },
          { t: 4.8, text: "Fainting during or just after exercise always needs urgent assessment." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Inside the heart, the wall between the ventricles matters most." }] },
      {
        type: "closeup", label: "The thick septum", duration: 10, scene: "heart-chambers",
        actions: [
          { t: 0, do: "hide", target: "pacingLead" },
          { t: 0.2, do: "beat", target: "leftVentricleWall" },
          { t: 0.2, do: "camera", at: "outflowTract", zoom: 1.7, dur: 1 },
          { t: 0.5, do: "label", target: "septum", at: "septumMid", text: "Septum" },
          { t: 1.8, do: "hypertrophy", target: "septum", amount: 1, dur: 2 },
          { t: 2.0, do: "label", target: "septum", at: "septumMid", text: "Thickened septum" },
          { t: 4.4, do: "arrow", at: "outflowTract", dir: "up", label: "Narrowed outflow" },
          { t: 6.2, do: "leak", target: "mitralValve", amount: 0.6 },
          { t: 6.4, do: "label", target: "mitralValve", text: "Leaflet drawn forward" },
          { t: 8.2, do: "highlight", target: "leftAtrium" }
        ],
        captions: [
          { t: 0, text: "The septum separates the two pumping chambers." },
          { t: 1.8, text: "In HCM it grows thick and stiff, and the chamber fills less." },
          { t: 4.4, text: "Blood must squeeze past the bulge, especially when the heart pumps hard." },
          { t: 6.2, text: "The mitral leaflet can be pulled towards the septum and leak." },
          { t: 8.2, text: "Pressure builds in the left atrium, adding to breathlessness." }
        ]
      },
      {
        type: "micro", label: "Heart muscle", duration: 8, tissue: "myocardium",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.0, stage: "hypertrophy" }, { t: 5.0, stage: "arrhythmia" }
        ],
        captions: [
          { t: 0, text: "Healthy muscle cells line up neatly." },
          { t: 2.0, text: "In HCM the cells are enlarged and disorganised." },
          { t: 3.6, text: "Patches of scar can also form over years." },
          { t: 5.0, text: "Scar can disturb the signal, which is why rhythm risk is checked." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C2" }
};
