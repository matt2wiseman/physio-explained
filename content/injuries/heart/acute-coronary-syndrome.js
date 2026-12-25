export default {
  id: "acute-coronary-syndrome",
  name: "Acute coronary syndrome (heart attack)",
  shortName: "Acute coronary syndrome",
  aka: ["ACS", "heart attack", "myocardial infarction", "MI", "STEMI", "NSTEMI", "unstable angina", "occlusion myocardial infarction"],
  region: "heart",
  tissues: ["heart", "vascular"],
  onset: "acute",
  mechanismType: ["vascular", "metabolic"],
  populations: ["middle-aged and older adults", "people who smoke or have diabetes, high blood pressure or abnormal lipids", "First Nations peoples"],
  sports: [],
  urgency: "emergency",
  summary: "A sudden fall in coronary blood flow that starves heart muscle. It is an emergency: call an ambulance. Afterwards, exercise-based cardiac rehabilitation is a core treatment.",
  keyFacts: [
    { label: "First action", value: "Call an ambulance (000 in Australia); an ECG is wanted within 10 minutes of first clinical contact" },
    { label: "Key tests", value: "12-lead ECG and high-sensitivity cardiac troponin" },
    { label: "Rehabilitation", value: "Refer everyone to exercise-based cardiac rehabilitation before discharge" },
    { label: "Benefit of rehab", value: "Fewer repeat heart attacks and hospital admissions at 6–12 months" },
    { label: "Main drivers", value: "Atherosclerosis with smoking, lipids, blood pressure, diabetes and other modifiable factors" }
  ],
  overview: "Acute coronary syndrome (ACS) covers unstable angina and acute myocardial infarction: a sudden mismatch in which part of the heart muscle gets too little blood. The usual cause is a disrupted atherosclerotic plaque with clot on top, but spontaneous coronary artery dissection, embolism, spasm and microvascular dysfunction can look the same [r1]. The 2025 Australian guideline uses the electrocardiogram (ECG) to separate people with acute coronary occlusion, who need reperfusion straight away, from those with non-ST-segment elevation ACS [r1].\n\nPhysiotherapists meet ACS in three places: recognising it in a gym or clinic, mobilising people on the ward after treatment, and delivering cardiac rehabilitation. The guideline strongly recommends that everyone with ACS is referred to a multidisciplinary exercise-based cardiac rehabilitation program before discharge [r1].",

  epidemiology: {
    text: "In Australia, ACS accounts for more than half of hospital admissions for coronary heart disease each year, and coronary heart disease caused 10% of all deaths in 2021 [r1]. First Nations peoples have coronary events at twice the rate of non-Indigenous Australians, and women and people in regional and remote areas face delays or missed diagnosis [r1]. In a case-control study in 52 countries, nine potentially modifiable factors accounted for about 90% of the population-attributable risk of first myocardial infarction in men and 94% in women [r2].",
    riskFactors: {
      intrinsic: [
        "Increasing age and male sex",
        "Family history of early coronary disease and inherited lipid disorders",
        "Diabetes and high blood pressure (modifiable) [r2,r3]",
        "Abnormal blood lipids, especially raised LDL cholesterol (modifiable) [r3]",
        "Previous ACS or known coronary disease"
      ],
      extrinsic: [
        "Smoking [r2,r3]",
        "Physical inactivity, abdominal obesity and low fruit and vegetable intake [r2]",
        "Psychosocial stress and depression [r2]",
        "Delayed access to care, including in remote areas [r1]"
      ]
    }
  },

  mechanism: {
    summary: "Atherosclerosis builds a fatty, inflamed plaque in a coronary artery over many years [r3]. When the plaque surface breaks, platelets and clot form on it and flow falls or stops. Muscle supplied by that artery becomes ischaemic within seconds to minutes and starts to die if flow is not restored.",
    sequence: [
      "Cholesterol-carrying particles enter the artery wall and drive inflammation [r3].",
      "A plaque with a fatty core and a fibrous cap enlarges, often without symptoms.",
      "The cap ruptures or the surface erodes, exposing material that triggers clotting.",
      "A thrombus narrows or blocks the coronary artery.",
      "The heart muscle downstream becomes ischaemic and stops contracting properly.",
      "The person feels pain or pressure, breathlessness, nausea or sweating; dangerous rhythms can occur at any time.",
      "Without reperfusion, muscle dies from the inner wall outwards and is replaced by scar."
    ],
    variants: [
      { name: "Acute coronary occlusion (includes STEMI)", description: "A usually complete blockage with ECG changes that call for immediate reperfusion [r1]." },
      { name: "Non-ST-segment elevation ACS (NSTEMI and unstable angina)", description: "Often a partial or intermittent blockage. NSTEMI shows a troponin rise; unstable angina does not [r1]." },
      { name: "Spontaneous coronary artery dissection (SCAD)", description: "A tear or bleed within the artery wall blocks flow without plaque rupture [r1]." },
      { name: "Supply–demand mismatch and spasm", description: "Spasm, embolism, microvascular dysfunction or severe illness can starve muscle without a plaque rupture [r1]." }
    ]
  },

  anatomy: {
    text: "The heart is supplied by the right coronary artery and the left main artery, which divides into the left anterior descending (LAD) and circumflex arteries. The LAD feeds the front wall of the left ventricle and most of the septum, the circumflex the side and back walls, and the right coronary artery the right ventricle and, in most people, the lower wall and the nodes that start and relay each beat. The inner layer of the wall is the most vulnerable to low flow.",
    structures: [
      { name: "Left anterior descending artery", role: "Supplies the anterior wall, apex and much of the septum" },
      { name: "Circumflex artery", role: "Supplies the lateral and part of the posterior wall of the left ventricle" },
      { name: "Right coronary artery", role: "Supplies the right ventricle and usually the inferior wall and conduction nodes" },
      { name: "Left ventricle", role: "Pumps blood to the body; its loss of function decides much of the outlook" },
      { name: "Conduction system", role: "Starts and spreads each heartbeat" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Ischaemic muscle switches to anaerobic metabolism, runs short of energy and stops shortening within moments. If flow stays blocked, cell membranes fail and myocytes die, releasing cardiac troponin into the blood. Myocardial infarction is diagnosed when troponin shows acute injury together with evidence of ischaemia [r4].\n\nDead muscle does not regenerate. Inflammatory cells clear it and a collagen scar forms over weeks. A large scar weakens pumping, the ventricle can remodel (dilate and change shape), and heart failure or rhythm disturbance may follow.",
    structures: [
      { name: "Coronary artery", effect: "Plaque disruption and thrombus reduce or stop flow [r1,r3]" },
      { name: "Left ventricle", effect: "Regional loss of contraction, then scar and possible remodelling" },
      { name: "Conduction system", effect: "Ventricular arrhythmias early; heart block, especially with inferior infarcts" },
      { name: "Mitral valve apparatus", effect: "Papillary muscle ischaemia or rupture can cause acute leakage and pulmonary oedema" }
    ],
    muscles: [
      { name: "Heart muscle", effect: "Stunned muscle can recover after reperfusion; infarcted muscle cannot" },
      { name: "Skeletal muscle", effect: "Deconditioning from admission and fear of exertion lowers exercise capacity" },
      { name: "Respiratory muscles", effect: "Breathlessness with pulmonary congestion, or with pain and bed rest" }
    ],
    cellular: [
      { phase: "Ischaemia", timing: "Minutes to hours", description: "Energy fails; troponin begins to leak from dying cells." },
      { phase: "Inflammation", timing: "Days 1–7 (typical)", description: "Neutrophils then macrophages remove dead tissue; the wall is at its weakest." },
      { phase: "Proliferation", timing: "About 1–3 weeks (typical)", description: "Fibroblasts and new capillaries lay down early collagen." },
      { phase: "Scar maturation", timing: "Weeks to months", description: "Collagen matures; the remaining muscle adapts and may remodel." }
    ],
    systems: [
      { system: "Nervous system", effect: "Sympathetic surge raises heart rate and blood pressure and increases the risk of arrhythmia; sweating and nausea are common." },
      { system: "Vascular and clotting", effect: "Activated platelets and coagulation, treated with antithrombotic medicines that raise bleeding risk." },
      { system: "Psychological", effect: "Anxiety and depression are common after ACS, and screening is recommended [r1]." },
      { system: "Metabolic", effect: "Lipids, glucose and blood pressure become treatment targets for secondary prevention [r1]." }
    ]
  },

  grading: {
    system: "Clinical type by ECG and troponin (2025 Australian guideline terms) [r1]",
    grades: [
      { grade: "STEMI / acute coronary occlusion MI", description: "ST elevation or an equivalent occlusion pattern on ECG", prognosis: "Time-critical reperfusion" },
      { grade: "NSTEMI", description: "No ST elevation; troponin shows acute injury", prognosis: "Early risk assessment; angiography often follows" },
      { grade: "Unstable angina", description: "Ischaemic symptoms at rest or worsening, without a troponin rise", prognosis: "Still a warning of impending infarction" }
    ]
  },

  timeframes: {
    summary: "Heart muscle heals by scar over weeks to months. Activity starts in hospital and builds through cardiac rehabilitation; the plan depends on infarct size, treatment and complications. Days below are typical, not cited.",
    healing: [
      { phase: "Acute care and reperfusion", startDay: 0, endDay: 3, description: "Emergency treatment, monitoring and first mobilisation once stable" },
      { phase: "Inflammation and early repair", startDay: 3, endDay: 21, description: "Dead muscle is cleared; gentle daily walking builds" },
      { phase: "Scar formation and rehabilitation", startDay: 14, endDay: 90, description: "Supervised aerobic and strength training" },
      { phase: "Long-term secondary prevention", startDay: 90, endDay: 365, description: "Maintenance exercise, medicines and risk factor control for life" }
    ],
    milestones: [
      { label: "Out of bed and walking on the ward", day: 2, note: "Once cleared, pain-free and stable; often sooner after uncomplicated radial PCI (clinical convention)" },
      { label: "Cardiac rehabilitation starts", day: 14, note: "As soon as local protocol allows" },
      { label: "Rehabilitation review", day: 90, note: "Re-test capacity and set a maintenance plan" }
    ],
    returnToSport: "Return to work, driving, sex and sport is individual and follows cardiology advice, symptoms and an exercise test where indicated; follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: [
      "Central chest pain, pressure, tightness or heaviness, at rest or with little exertion (the most common symptom in both women and men: pooled 74% and 79%) [r5]",
      "Pain spreading to the arm, jaw, neck, back or upper abdomen",
      "Breathlessness, nausea or vomiting, and pain between the shoulder blades, each more often reported by women than men [r5]",
      "Sweating, light-headedness, unusual fatigue or a sense of doom",
      "Little or atypical pain in some older people and people with diabetes"
    ],
    signs: [
      "Pale, grey or clammy, anxious, unable to settle",
      "Abnormal heart rate, rhythm or blood pressure; examination can also be normal",
      "Crackles, low oxygen saturation or a new murmur if the ventricle or a valve is failing",
      "ECG changes and a rise or fall in cardiac troponin [r1,r4]"
    ]
  },

  assessment: {
    subjective: [
      "Current chest symptoms now and since the last session, compared with the pre-admission pattern",
      "Type of event, treatment (stent, surgery, medicines only), date, complications and ejection fraction",
      "Medicines and timing: beta-blockers, antiplatelets, anticoagulants, nitrates, glucose-lowering drugs",
      "Previous activity, occupation, goals, sleep, mood and fear of exertion",
      "Smoking, diabetes, blood pressure, lipids and other comorbidities that limit exercise"
    ],
    observation: ["Colour, sweating, breathing effort and ability to talk in sentences", "Catheter access site in the wrist or groin: bruising, bleeding, swelling", "Sternal wound if surgery was needed"],
    palpation: ["Pulse rate and regularity", "Access site for warmth, expanding haematoma or distal circulation change", "Ankle oedema and calf tenderness"],
    rangeOfMotion: ["Check the wrist, shoulder and hip movement affected by the access site or bed rest", "Chest wall movement if there was surgery or CPR"],
    strength: ["Sit-to-stand performance as a simple leg strength measure", "Grip or submaximal strength testing before loading, once cleared"],
    neuro: ["Screen for new weakness, speech or visual change: stroke is a possible complication"],
    functional: ["Observed transfers, gait and stairs with heart rate, blood pressure, oxygen saturation and symptoms", "Six-minute walk test or incremental shuttle walk test before cardiac rehabilitation", "Symptom-limited exercise test with ECG where available"],
    specialTests: [
      { name: "Six-minute walk test (6MWT)", purpose: "Functional exercise capacity and monitoring progress", procedure: "Walk as far as possible in 6 minutes on a marked course; record distance, heart rate, saturation, symptoms and rating of exertion.", positive: "No positive or negative result: a low distance or symptoms guide the prescription.", refs: [] },
      { name: "Symptom-limited exercise test", purpose: "Capacity, rhythm, blood pressure response and ischaemia to set training intensity", procedure: "Graded treadmill or cycle test with ECG and blood pressure monitoring, run by trained staff.", positive: "Ischaemic ECG change, angina, arrhythmia or an abnormal blood pressure response.", refs: [] },
      { name: "Rating of perceived exertion and talk test", purpose: "Intensity guide, useful when beta-blockers blunt heart rate", procedure: "Ask for a 6–20 or 0–10 rating during exercise and check whether the person can speak in sentences.", positive: "Exertion above the agreed range or unable to talk comfortably: reduce intensity.", refs: [] }
    ],
    clinicalRules: [{ name: "Clinical decision pathways", description: "Emergency teams combine history, ECG and serial high-sensitivity troponin to rule infarction in or out [r1]. Physiotherapists do not rule it out: refer." }],
    outcomeMeasures: [
      { name: "Six-minute walk distance or shuttle walk distance", use: "Exercise capacity before and after rehabilitation" },
      { name: "Health-related quality of life (e.g. EQ-5D or SF-36)", use: "Commonly used in rehabilitation trials [r6]" },
      { name: "Validated depression and anxiety screen (e.g. PHQ-9)", use: "Flags people needing mental health support [r1]" },
      { name: "Sit-to-stand test", use: "Quick leg strength and endurance measure on the ward or at home" }
    ],
    imaging: [
      { modality: "12-lead ECG", indication: "Any chest pain or suspected ACS: within 10 minutes of first clinical contact and repeated if symptoms change [r1]", findings: "ST elevation or other occlusion patterns, ST depression, T-wave change; a normal first ECG does not exclude ACS" },
      { modality: "High-sensitivity cardiac troponin", indication: "All suspected ACS, serially [r1]", findings: "Rise or fall above the sex-specific threshold shows acute myocardial injury" },
      { modality: "Coronary angiography", indication: "Acute occlusion or higher-risk non-ST-elevation ACS", findings: "Site and severity of blockage; allows stenting" },
      { modality: "Echocardiogram", indication: "After infarction or with new failure signs", findings: "Ejection fraction, regional wall motion, valve leak, clot" }
    ]
  },

  differentials: [
    { name: "Stable angina", id: "stable-coronary-artery-disease", distinguishing: "Predictable with exertion, settles with rest or nitrate; any change in pattern or pain at rest is treated as ACS." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, pleuritic pain, fast heart rate, possible calf swelling." },
    { name: "Aortic dissection", id: "aortic-aneurysm-dissection", distinguishing: "Sudden, severe tearing pain to the back, pulse or blood pressure difference." },
    { name: "Myocarditis or pericarditis", id: "myocarditis-pericarditis", distinguishing: "Often follows infection; pericardial pain eases sitting forward." },
    { name: "Musculoskeletal chest wall pain", distinguishing: "Reproducible with palpation or movement, but this does not exclude a cardiac cause in an at-risk person." },
    { name: "Heart failure decompensation", id: "heart-failure", distinguishing: "Breathlessness, orthopnoea, oedema and weight gain; may be caused by ACS." }
  ],
  redFlags: [
    "Chest pain or pressure at rest or lasting more than a few minutes, or with breathlessness, sweating, nausea or collapse: stop, sit or half-sit the person, call an ambulance (000) and do not drive them yourself. Do not wait for a nitrate to work before calling.",
    "Unresponsive and not breathing normally: call for help, start CPR and use a defibrillator.",
    "After discharge: new breathlessness lying flat, rapid weight gain, fainting or palpitations need same-day medical review or an ambulance.",
    "Expanding swelling or bleeding at the access site, or a cold, pale or numb limb: apply pressure if bleeding and activate emergency response."
  ],

  management: {
    principles: "Treat time as muscle: recognise, call an ambulance and reperfuse [r1]. After the acute phase, combine medicines, exercise-based cardiac rehabilitation, risk factor change, mental health care and vaccinations in one plan shared with the person [r1].",
    medical: [
      { name: "Emergency reperfusion (primary PCI or fibrinolysis)", description: "For acute coronary occlusion. The guideline wants primary PCI within 60 minutes of arrival at a PCI centre, or within 90 minutes of first hospital arrival after transfer, and fibrinolysis within 30 minutes of first medical contact when chosen [r1].", evidence: "strong", recommendation: "recommended", refs: ["r1"] },
      { name: "Antiplatelet and anticoagulant therapy", description: "Aspirin is given for suspected ACS unless contraindicated, and treated ACS usually continues two antithrombotic medicines for a time [r1]. Physiotherapists watch for bruising, bleeding and falls.", evidence: "strong", recommendation: "recommended", refs: ["r1"] },
      { name: "Oxygen only if needed", description: "People with oxygen saturation of 90% or more do not need oxygen, and saturation should not exceed 96% on therapy [r1]. Routine oxygen is not helpful.", evidence: "moderate", recommendation: "not-recommended", refs: ["r1"] },
      { name: "Lipid lowering, blood pressure and other secondary prevention medicines", description: "The highest tolerated statin dose toward an LDL cholesterol target below 1.4 mmol/L, plus other agents by indication. Beta-blockers are recommended with left ventricular impairment and may be withheld in some revascularised people with preserved function [r1]. Where taken, they lower exercise heart rate.", evidence: "strong", recommendation: "recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Exercise-based cardiac rehabilitation", description: "Supervised or supported exercise with education and psychosocial care. At 6–12 months it lowers repeat myocardial infarction and all-cause hospital admission, and likely slightly lowers death [r6]. An earlier meta-analysis found lower cardiovascular mortality [r7].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r6", "r7"] },
      { name: "Home-based or telehealth cardiac rehabilitation", description: "Similar clinical and quality-of-life outcomes to centre-based programs up to 12 months (low-certainty for mortality and capacity) [r8]; useful for regional and remote people [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r8", "r1"] },
      { name: "Add resistance training to aerobic training", description: "Improves cardiorespiratory fitness and lean mass more than aerobic training alone, without cutting aerobic volume [r9].", evidence: "moderate", recommendation: "recommended", refs: ["r9"] },
      { name: "High-intensity interval training for suitable stable patients", description: "In screened patients, 4 weeks raised peak oxygen uptake more than moderate continuous training; by 12 months the gains were similar [r10].", evidence: "moderate", recommendation: "consider", refs: ["r10"] },
      { name: "Early ward mobilisation and education", description: "Graded sitting out, walking and stairs once stable, with symptom education and referral to rehabilitation.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Prolonged bed rest after an uncomplicated event", description: "Causes deconditioning, clot risk and fear; avoid it once stable.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Chest symptoms that are new, at rest or not settling mean call an ambulance straight away",
      "Exercise after a heart attack is treatment, built up gradually and safely",
      "Keep taking your medicines and tell your care team before stopping any",
      "Low mood and fear are common and help is available"
    ]
  },

  rehab: {
    overview: "Progress by symptoms, observations and capacity, not the calendar. Core components of Australian programs include assessment and monitoring, recovery and longer-term maintenance, and lifestyle and medicine adherence support [r11]. Intensities and dosages below are common clinical conventions; follow the local protocol. Beta-blockers blunt heart rate, so guide effort by rating of perceived exertion and the talk test; use a heart rate target only if it comes from an exercise test on the same medicines.",
    stages: [
      {
        name: "Acute and ward phase",
        timeframe: "Days 0–5 (typical)",
        goals: ["Safe mobility and self-care", "Recognise warning symptoms", "Referral to cardiac rehabilitation before discharge [r1]"],
        precautions: ["No activity with ongoing chest pain, unstable angina not yet treated and settled, unstable rhythm or decompensated heart failure", "Radial access: no pushing up, weight-bearing or heavy lifting through that wrist for the period ordered (clinical convention)", "Femoral access: stay on bed rest until the ordered time, then watch the groin as you mobilise (clinical convention)", "Confirm the medical order to mobilise"],
        exercises: [
          { name: "Ankle pumps and bed mobility", dosage: "10 reps each hour awake", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit out of bed and sit-to-stand", dosage: "2–3 × 5 reps, 2–3 times daily", cues: "Breathe out as you stand; do not push off with a wrist used for access", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Corridor walking", dosage: "3–5 minutes, 2–4 times daily, very light to light effort", cues: "Able to talk in full sentences" },
          { name: "Stair practice if needed at home", dosage: "One flight before discharge with observations" }
        ],
        progressionCriteria: ["No chest pain or new arrhythmia on walking", "Stable heart rate, blood pressure and saturation", "Safe transfers and walking for home"]
      },
      {
        name: "Early home recovery",
        timeframe: "Weeks 1–3 (typical)",
        goals: ["Daily walking habit", "Confidence with symptom monitoring", "Start the rehabilitation program"],
        precautions: ["No heavy lifting or straining until cleared", "Stop with chest symptoms and use the action plan"],
        exercises: [
          { name: "Walking program", dosage: "10 minutes daily, adding a few minutes every few days toward 30 minutes; effort 11–13 on the 6–20 scale", cues: "Warm up and cool down" },
          { name: "Sit-to-stand", dosage: "2 × 8–10, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Marching on the spot", dosage: "2 × 1–2 minutes, daily", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Gentle calf raises", dosage: "2 × 10, daily", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["Walking 15–20 minutes without symptoms", "Access site or wound healing", "Baseline exercise capacity assessed"]
      },
      {
        name: "Supervised cardiac rehabilitation",
        timeframe: "Weeks 2–12 (typical)",
        goals: ["Raise aerobic capacity and strength", "Address risk factors, mood and medicines", "Self-monitoring of exertion"],
        precautions: ["Check symptoms, heart rate and blood pressure before each session", "Sternal precautions if surgery was performed"],
        exercises: [
          { name: "Cycle or treadmill training", dosage: "20–40 minutes, 2–3 supervised sessions weekly plus home walking; moderate, rating 12–14", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Treadmill walking", dosage: "Build duration first, then speed or incline", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Resistance circuit (squat, row, press, step-up)", dosage: "1–3 × 10–15 at light to moderate load, 2 days weekly", cues: "No breath-holding", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Step-ups", dosage: "2 × 10 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } }
        ],
        progressionCriteria: ["Stable symptoms and observations at current load", "Meaningful gain in walk distance or work rate", "Person can set and check own intensity"]
      },
      {
        name: "Long-term maintenance",
        timeframe: "Month 3 onwards",
        goals: ["Lifelong activity", "Return to chosen work and recreation", "Keep risk factor targets"],
        precautions: ["Seek review for any change in symptoms or tolerance"],
        exercises: [
          { name: "Aerobic activity of choice", dosage: "At least 150 minutes moderate activity weekly (general activity guidance)" },
          { name: "Intervals if cleared", dosage: "4 × 4 minutes hard, the format studied in rehabilitation [r10], with about 3 minutes easy between (clinical convention), up to 3 times weekly", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Strength training", dosage: "8–10 exercises, 2 days weekly", figure: { pose: "ex-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Independent with a weekly plan", "Knows the symptom action plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cardiology clearance with individual risk assessment [r12]", "No ischaemic symptoms or significant arrhythmia at the planned intensity", "Ventricular function and blood pressure response acceptable", "Driving and work cleared under local rules"],
    tests: ["Symptom-limited exercise test", "Six-minute or shuttle walk test"]
  },

  prognosis: "Outlook depends on infarct size, ventricular function, age, comorbidities and speed of reperfusion. Exercise-based cardiac rehabilitation improves quality of life and lowers the risk of another infarction and of hospital admission [r6]. Continuing participation is the weak point: in one trial home-based exercise adherence at 12 months was about half or less in both training groups [r10].",
  prevention: [
    "Do not smoke; get support to quit [r1,r2]",
    "Be active and reduce sedentary time [r2]",
    "Manage blood pressure, lipids, glucose and weight [r2,r3]",
    "Attend cardiac rehabilitation and keep vaccinations current [r1]"
  ],
  clinicalPearls: [
    "Ask about any chest symptom at the start of every session; people often call it indigestion or tightness",
    "A beta-blocker flattens the heart rate response, so use exertion ratings or a test done on the same medicine",
    "SCAD often affects younger women with few risk factors; check for specific activity advice",
    "Raise sex, driving and work yourself; many people will not ask"
  ],
  related: ["stable-coronary-artery-disease", "heart-failure", "atrial-fibrillation", "cardiac-surgery", "cardiac-arrest"],

  safety: {
    beforeTreatment: [
      "Confirm diagnosis, treatment, complications and a current medical order or clearance to exercise",
      "Review the latest ECG, troponin trend, blood pressure, heart rate, rhythm and oxygen saturation",
      "Ask about chest pain, breathlessness, dizziness or palpitations since the last review",
      "Check the access site or sternal wound, lines, and anticoagulant or antiplatelet therapy",
      "Do not exercise, and refer back, with rest pain or unstable angina, new ECG change, uncontrolled arrhythmia, decompensated heart failure, symptomatic severe aortic stenosis, suspected myocarditis, pulmonary embolus or aortic dissection, or acute febrile illness (clinical convention; follow local policy)",
      "Hold and seek review if resting systolic blood pressure is over 180 or under 90 mmHg, diastolic over 110 mmHg or heart rate over 120 per minute (clinical convention; local limits and medical orders take precedence)",
      "Check blood glucose if diabetic and on glucose-lowering medicine"
    ],
    stopCriteria: [
      "Chest pain or angina-like symptoms: stop, sit and, in hospital, call the nurse or rapid response team; in the community after a heart attack, call an ambulance (000) if it is severe, worsening or not settling at once (clinical convention; follow local policy)",
      "While help is coming, ongoing chest pain is treated with sublingual glyceryl trinitrate every 5 minutes for up to three doses if there is no contraindication, and aspirin 300 mg chewed unless contraindicated [r1]; follow your scope, the prescription and the emergency call-taker. Do not give a nitrate with low blood pressure or after a recent erectile dysfunction medicine (phosphodiesterase-5 inhibitor)",
      "Fall in systolic blood pressure with exercise, or marked rise above the agreed limit (clinical convention; follow local policy)",
      "New irregular or very fast rhythm, faintness, confusion, pallor or cold sweat",
      "Oxygen saturation falling below the ordered target, or disproportionate breathlessness"
    ],
    precautions: [
      "Keep a defibrillator and an emergency plan available in rehabilitation settings",
      "Avoid breath-holding and maximal straining early on",
      "Protect the radial or femoral access site as ordered; bleeding or expanding swelling: firm pressure and call for help",
      "Falls and bleeding care while on antithrombotic medicines"
    ]
  },

  references: [
    { id: "r1", citation: "Brieger DB, Cullen LA, Briffa TG, et al. National Heart Foundation of Australia and Cardiac Society of Australia and New Zealand: Australian Clinical Guideline for Diagnosing and Managing Acute Coronary Syndromes 2025. Med J Aust. 2026;224(2):e70127.", pmid: "41693087", doi: "10.5694/mja2.70127", type: "clinical-practice-guideline", year: 2026 },
    { id: "r2", citation: "Yusuf S, Hawken S, Ounpuu S, et al. Effect of potentially modifiable risk factors associated with myocardial infarction in 52 countries (the INTERHEART study): case-control study. Lancet. 2004;364(9438):937-52.", pmid: "15364185", doi: "10.1016/S0140-6736(04)17018-9", type: "case-control", year: 2004 },
    { id: "r3", citation: "Libby P, Buring JE, Badimon L, et al. Atherosclerosis. Nat Rev Dis Primers. 2019;5(1):56.", pmid: "31420554", doi: "10.1038/s41572-019-0106-z", type: "narrative-review", year: 2019 },
    { id: "r4", citation: "Thygesen K, Alpert JS, Jaffe AS, et al. Fourth Universal Definition of Myocardial Infarction (2018). J Am Coll Cardiol. 2018;72(18):2231-2264.", pmid: "30153967", doi: "10.1016/j.jacc.2018.08.1038", type: "consensus-statement", year: 2018 },
    { id: "r5", citation: "van Oosterhout REM, de Boer AR, Maas AHEM, et al. Sex Differences in Symptom Presentation in Acute Coronary Syndromes: A Systematic Review and Meta-analysis. J Am Heart Assoc. 2020;9(9):e014733.", pmid: "32363989", doi: "10.1161/JAHA.119.014733", type: "meta-analysis", year: 2020 },
    { id: "r6", citation: "Dibben G, de Vries FB, Faulkner J, et al. Exercise-based cardiac rehabilitation for coronary heart disease. Cochrane Database Syst Rev. 2026;9(9):CD001800.", pmid: "42754260", doi: "10.1002/14651858.CD001800.pub5", type: "systematic-review", year: 2026 },
    { id: "r7", citation: "Dibben GO, Faulkner J, Oldridge N, et al. Exercise-based cardiac rehabilitation for coronary heart disease: a meta-analysis. Eur Heart J. 2023;44(6):452-469.", pmid: "36746187", doi: "10.1093/eurheartj/ehac747", type: "meta-analysis", year: 2023 },
    { id: "r8", citation: "McDonagh ST, Dalal H, Moore S, et al. Home-based versus centre-based cardiac rehabilitation. Cochrane Database Syst Rev. 2023;10(10):CD007130.", pmid: "37888805", doi: "10.1002/14651858.CD007130.pub5", type: "systematic-review", year: 2023 },
    { id: "r9", citation: "Terada T, Pap R, Thomas A, et al. Effects of muscle strength training combined with aerobic training versus aerobic training alone on cardiovascular disease risk indicators in patients with coronary artery disease: a systematic review and meta-analysis of randomised clinical trials. Br J Sports Med. 2024;58(20):1225-1234.", pmid: "39214675", doi: "10.1136/bjsports-2024-108530", type: "meta-analysis", year: 2024 },
    { id: "r10", citation: "Taylor JL, Holland DJ, Keating SE, et al. Short-term and Long-term Feasibility, Safety, and Efficacy of High-Intensity Interval Training in Cardiac Rehabilitation: The FITR Heart Study Randomized Clinical Trial. JAMA Cardiol. 2020;5(12):1382-1389.", pmid: "32876655", doi: "10.1001/jamacardio.2020.3511", type: "rct", year: 2020 },
    { id: "r11", citation: "Woodruffe S, Neubeck L, Clark RA, et al. Australian Cardiovascular Health and Rehabilitation Association (ACRA) core components of cardiovascular disease secondary prevention and cardiac rehabilitation 2014. Heart Lung Circ. 2015;24(5):430-41.", pmid: "25637253", doi: "10.1016/j.hlc.2014.12.008", type: "consensus-statement", year: 2015 },
    { id: "r12", citation: "Pelliccia A, Sharma S, Gati S, et al. 2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease. Eur Heart J. 2021;42(1):17-96.", pmid: "32860412", doi: "10.1093/eurheartj/ehaa605", type: "clinical-practice-guideline", year: 2021 }
  ],

  animation: {
    title: "How a heart attack happens",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 1.8, pose: "chest-clutch" },
          { t: 3.6, pose: "chest-clutch", joints: { trunk: 14, neck: 10 } },
          { t: 5.4, pose: "sit-chest-clutch" }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.6, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Someone is pottering at home when a heavy pressure starts in the chest." },
          { t: 2.2, text: "It may spread to the arm or jaw, with breathlessness, sweating or nausea." },
          { t: 4.4, text: "They stop and sit. This is the moment to call an ambulance." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Zooming into the heart and its coronary arteries." }] },
      {
        type: "closeup", label: "Inside the chest", duration: 10, scene: "heart-anterior",
        actions: [
          { t: 0, do: "beat", target: "leftVentricle" },
          { t: 0, do: "hide", target: "sternum" },
          { t: 0.2, do: "camera", at: "proximalLAD", zoom: 2.6, dur: 1 },
          { t: 0.5, do: "label", target: "leftAnteriorDescending", text: "Left anterior descending artery" },
          { t: 1.8, do: "narrow", target: "leftAnteriorDescending", at: 0.42, amount: 0.8, dur: 1.2 },
          { t: 2.0, do: "label", target: "leftAnteriorDescending", at: "proximalLAD", text: "Plaque" },
          { t: 3.2, do: "clot", target: "leftAnteriorDescending", at: 0.42, amount: 1, dur: 1 },
          { t: 3.6, do: "label", target: "leftAnteriorDescending", at: "proximalLAD", text: "Clot blocks flow" },
          { t: 4.2, do: "camera", at: "anteriorWall", zoom: 1.6, dur: 1 },
          { t: 5.0, do: "label", target: "leftVentricle", at: "apex", text: "Muscle starved of blood" },
          { t: 4.4, do: "infarct", target: "leftVentricle", at: "anteriorWall", amount: 0.6, dur: 2 },
          { t: 7.2, do: "camera", at: "proximalLAD", zoom: 2.4, dur: 1 },
          { t: 7.4, do: "recover", target: "leftAnteriorDescending", dur: 1 },
          { t: 7.6, do: "stent", target: "leftAnteriorDescending", at: 0.42 },
          { t: 7.8, do: "label", target: "leftAnteriorDescending", at: "proximalLAD", text: "Stent holds it open" }
        ],
        captions: [
          { t: 0, text: "The coronary arteries feed the beating heart muscle." },
          { t: 1.8, text: "Fatty plaque has narrowed the front artery over many years." },
          { t: 3.4, text: "The plaque surface breaks and a clot forms, blocking flow." },
          { t: 4.6, text: "The front wall turns pale, stops contracting and begins to die." },
          { t: 7.4, text: "Opening the artery early, often with a stent, saves muscle." }
        ]
      },
      {
        type: "micro", label: "In the artery wall", duration: 10, tissue: "artery",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "plaque" }, { t: 3.4, stage: "plaque-rupture" },
          { t: 5.0, stage: "thrombosis" }, { t: 6.8, stage: "reperfusion" }, { t: 8.4, stage: "stabilised" }
        ],
        captions: [
          { t: 0, text: "A healthy artery has a smooth lining that resists clotting." },
          { t: 1.6, text: "Cholesterol and immune cells build a plaque under the lining." },
          { t: 3.4, text: "The thin cap tears and exposes the core to the blood." },
          { t: 5.0, text: "Platelets and fibrin form a clot that blocks the vessel." },
          { t: 6.8, text: "Treatment restores flow to the muscle beyond the blockage." },
          { t: 8.4, text: "Medicines, not smoking and exercise help keep plaque stable." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C1" }
};
