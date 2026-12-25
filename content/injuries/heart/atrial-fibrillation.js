export default {
  id: "atrial-fibrillation",
  name: "Atrial fibrillation",
  shortName: "Atrial fibrillation",
  aka: ["AF", "AFib", "a-fib", "irregular heartbeat", "paroxysmal AF", "persistent AF", "permanent AF"],
  region: "heart",
  tissues: ["heart", "vascular", "brain"],
  onset: "acute-or-gradual",
  mechanismType: ["degenerative", "vascular", "metabolic"],
  populations: ["older adults", "people with hypertension, heart failure, obesity or sleep apnoea", "people after cardiac surgery or acute illness", "some long-term endurance athletes"],
  sports: ["running", "cycling", "cross-country skiing"],
  urgency: "urgent",
  summary: "An irregular, disorganised atrial rhythm that raises stroke and heart failure risk. Stroke prevention comes first; supervised exercise can reduce recurrence and symptoms.",
  keyFacts: [
    { label: "How common", value: "About 37.6 million people worldwide in 2017 (0.51% of the population)" },
    { label: "Key test", value: "ECG; an irregularly irregular pulse is the bedside clue" },
    { label: "Main danger", value: "Ischaemic stroke from clot in the left atrium" },
    { label: "Exercise", value: "Likely reduces AF recurrence and symptom burden" },
    { label: "Heart rate", value: "Pulse and monitors are less reliable; use ratings of exertion" }
  ],
  overview: "Atrial fibrillation (AF) is the most common sustained arrhythmia, and its prevalence is rising [r1]. The atria quiver instead of contracting in an organised way, and the ventricles beat irregularly and often fast. It may come and go (paroxysmal), persist until treated (persistent) or be accepted as permanent.\n\nCare has three strands: preventing stroke, controlling symptoms through rate or rhythm control, and treating risk factors [r2,r1]. Physiotherapists detect irregular pulses, mobilise people with new AF in hospital, and deliver exercise and weight-related risk factor programs that can reduce the arrhythmia itself [r3,r4].",

  epidemiology: {
    text: "Global database estimates put AF prevalence at about 37.6 million (0.51% of the world population) with 3.0 million new cases in 2017; incidence was 31% higher than in 1997, and absolute burden may rise by more than 60% by 2050 [r5].",
    riskFactors: {
      intrinsic: [
        "Older age",
        "High blood pressure, obesity, diabetes and sleep apnoea (modifiable) [r1]",
        "Heart failure, valve disease and coronary disease",
        "Family history"
      ],
      extrinsic: [
        "Alcohol and smoking (modifiable) [r1]",
        "Low cardiorespiratory fitness (modifiable) [r6]",
        "Very high volumes of endurance exercise [r9]",
        "Acute triggers: surgery, sepsis, lung disease, thyroid or electrolyte disturbance"
      ]
    }
  },

  mechanism: {
    summary: "Stretched, scarred or inflamed atria develop unstable electrical circuits, often triggered by rapid firing near the pulmonary veins. Hundreds of chaotic signals reach the atrioventricular node, which passes them on irregularly. Blood pools in the atria, especially the left atrial appendage.",
    sequence: [
      "Long-term pressure, stretch or disease remodels the atrial muscle.",
      "Extra beats, often from the pulmonary veins, trigger disorganised circuits.",
      "The atria stop contracting effectively.",
      "The atrioventricular node conducts irregularly, so the pulse is irregular and may be fast.",
      "Cardiac filling and output fall, most noticeably with effort.",
      "Slow flow in the left atrial appendage allows clot to form.",
      "A clot that travels to the brain causes ischaemic stroke."
    ],
    variants: [
      { name: "Paroxysmal", description: "Episodes that stop on their own or with early treatment." },
      { name: "Persistent", description: "Continues until treatment restores normal rhythm." },
      { name: "Permanent", description: "Rhythm restoration no longer attempted." },
      { name: "Trigger-related (e.g. post-operative)", description: "Appears with surgery or acute illness and may recur later." }
    ]
  },

  anatomy: {
    text: "The sinoatrial node in the right atrium normally starts each beat. The signal spreads across the atria, pauses at the atrioventricular node, then travels to the ventricles. The pulmonary veins drain into the left atrium, which has a small pouch called the appendage.",
    structures: [
      { name: "Sinoatrial node", role: "Natural pacemaker" },
      { name: "Atria", role: "Collect blood and give a final push to fill the ventricles" },
      { name: "Atrioventricular node", role: "Filters signals to the ventricles" },
      { name: "Left atrial appendage", role: "Pouch where most AF-related clots form" },
      { name: "Pulmonary veins", role: "Return blood from the lungs; common source of triggers" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Atrial cells shorten their electrical recovery time, lose coordinated calcium handling and are progressively replaced by fibrosis. These changes make further episodes more likely, so AF tends to beget AF.\n\nWithout atrial contraction, filling of the ventricles depends on passive flow. A persistently fast rate can weaken the ventricle and cause or worsen heart failure.",
    structures: [
      { name: "Atrial muscle", effect: "Electrical and structural remodelling with fibrosis" },
      { name: "Left atrial appendage", effect: "Stasis and clot formation" },
      { name: "Left ventricle", effect: "Reduced filling; dysfunction with sustained fast rates" },
      { name: "Brain", effect: "Embolic stroke or transient ischaemic attack" }
    ],
    muscles: [
      { name: "Atria", effect: "Quiver without useful contraction" },
      { name: "Skeletal muscle", effect: "Deconditioning from fatigue and fear of exertion lowers capacity" }
    ],
    cellular: [
      { phase: "Electrical remodelling", timing: "Hours to days of AF", description: "Atrial refractory period shortens, favouring more AF." },
      { phase: "Contractile remodelling", timing: "Days to weeks", description: "Calcium handling and atrial contraction decline." },
      { phase: "Structural remodelling", timing: "Months to years", description: "Dilatation and fibrosis." },
      { phase: "Partial reversal", timing: "Months", description: "Rhythm control and weight and fitness change can reduce AF burden [r4,r6]." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Irregular filling, lower exercise capacity, heart failure risk." },
      { system: "Nervous", effect: "Stroke risk; palpitations and anxiety; autonomic tone can trigger episodes." },
      { system: "Respiratory and sleep", effect: "Breathlessness; sleep apnoea drives recurrence." },
      { system: "Psychological", effect: "Worry about episodes reduces activity and quality of life." }
    ]
  },

  grading: {
    system: "Pattern of AF (common guideline categories; wording summarised)",
    grades: [
      { grade: "Paroxysmal", description: "Self-terminating or ended early", prognosis: "May progress" },
      { grade: "Persistent", description: "Sustained, needing intervention to stop", prognosis: "Rhythm control often possible" },
      { grade: "Permanent", description: "Accepted; rate control only", prognosis: "Focus on stroke prevention, rate and function" }
    ]
  },

  timeframes: {
    summary: "A long-term condition with variable episodes. The phases describe a rehabilitation and risk factor program, not tissue healing; days are typical.",
    healing: [
      { phase: "Assessment and anticoagulation decision", startDay: 0, endDay: 14, description: "Diagnosis, stroke and bleeding risk, rate control" },
      { phase: "Exercise and risk factor program", startDay: 14, endDay: 180, description: "Supervised and home training; 6 months was used in one trial [r3]" },
      { phase: "Maintenance", startDay: 180, endDay: 365, description: "Keep fitness, weight and blood pressure targets" }
    ],
    milestones: [
      { label: "Stroke prevention plan agreed", day: 1 },
      { label: "Start supervised exercise", day: 14, note: "Once rate controlled" },
      { label: "Program review", day: 180 }
    ],
    returnToSport: "Return to activity once rate or rhythm is controlled and causes are assessed; contact sport needs care while anticoagulated. Follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: [
      "Palpitations, fluttering or thumping",
      "Breathlessness, fatigue and reduced exercise tolerance",
      "Dizziness, chest discomfort or fainting",
      "No symptoms at all in many people, found on pulse check"
    ],
    signs: [
      "Irregularly irregular pulse",
      "Variable pulse volume, rate often fast",
      "Low blood pressure or heart failure signs when poorly tolerated"
    ]
  },

  assessment: {
    subjective: [
      "Onset, duration and frequency of episodes; known or new diagnosis",
      "Triggers: alcohol, illness, sleep, dehydration, exertion",
      "Anticoagulant use, adherence, bleeding and falls",
      "Rate and rhythm medicines, ablation or cardioversion, devices",
      "Weight history, sleep apnoea symptoms, activity and goals"
    ],
    observation: ["Breathing effort, colour, distress", "Bruising on anticoagulants", "Ankle oedema"],
    palpation: ["Radial pulse for a full minute for irregularity; confirm rate by auscultation or ECG when possible", "Calf tenderness"],
    rangeOfMotion: ["Limits affecting exercise choice"],
    strength: ["Sit-to-stand and major muscle group submaximal testing"],
    neuro: ["Screen for stroke signs: face, arm, speech, vision and balance"],
    functional: ["Six-minute walk or graded exercise test with symptom and exertion ratings", "Transfers and gait if recently unwell"],
    specialTests: [
      { name: "Manual pulse check", purpose: "Opportunistic detection", procedure: "Palpate the radial pulse for 30–60 seconds and note regularity.", positive: "Irregular pulse: arrange ECG; a pulse check cannot confirm AF.", refs: [] },
      { name: "Symptom severity rating (e.g. EHRA class)", purpose: "Track how AF affects daily life", procedure: "Ask about symptoms during activity and rate the impact.", positive: "Higher class means more limitation.", refs: [] },
      { name: "Exercise test with ECG", purpose: "Rate response, capacity and ischaemia before harder training", procedure: "Graded test by trained staff with ECG and blood pressure monitoring.", positive: "Excessive rate, arrhythmia, ischaemia or blood pressure fall.", refs: [] }
    ],
    clinicalRules: [{ name: "Stroke risk score (CHA2DS2-VA or CHA2DS2-VASc)", description: "Used by doctors to guide anticoagulation; the version differs between guidelines [r2,r1]." }],
    outcomeMeasures: [
      { name: "AF Severity Scale (AFSS)", use: "Symptom severity and burden [r4]" },
      { name: "SF-36", use: "Quality of life [r4]" },
      { name: "Six-minute walk distance or peak oxygen uptake", use: "Capacity [r4]" }
    ],
    imaging: [
      { modality: "12-lead ECG", indication: "Any new irregular pulse or symptoms", findings: "No distinct P waves and irregular R–R intervals" },
      { modality: "Ambulatory or implanted monitoring", indication: "Intermittent symptoms", findings: "Episodes and burden" },
      { modality: "Echocardiogram", indication: "New diagnosis", findings: "Atrial size, ventricular and valve function" },
      { modality: "Blood tests", indication: "New diagnosis", findings: "Thyroid, kidney, electrolytes, blood count" }
    ]
  },

  differentials: [
    { name: "Ectopic beats", distinguishing: "Occasional early or missed beats; ECG shows underlying sinus rhythm." },
    { name: "Atrial flutter or supraventricular tachycardia", distinguishing: "Often regular and fast; ECG separates them." },
    { name: "Heart failure", id: "heart-failure", distinguishing: "Breathlessness with fluid overload; often coexists." },
    { name: "Acute coronary syndrome", id: "acute-coronary-syndrome", distinguishing: "Chest pain with ECG and troponin change." },
    { name: "Postural tachycardia syndrome", id: "postural-orthostatic-tachycardia-syndrome", distinguishing: "Regular rate rise on standing." },
    { name: "Anxiety or panic", distinguishing: "Diagnose only after rhythm is checked." }
  ],
  redFlags: [
    "Sudden face droop, arm or leg weakness, speech or vision change: call an ambulance (stroke).",
    "Fast irregular pulse with chest pain, fainting, low blood pressure or severe breathlessness: emergency response.",
    "Any head strike while anticoagulated, even without symptoms, or a major fall: emergency department the same day; call an ambulance with headache, vomiting, drowsiness or confusion. Black stools or bleeding that will not stop: urgent medical care.",
    "After catheter ablation: fever, chest pain, pain on swallowing or new neurological signs, often 1–4 weeks later: call an ambulance [r1].",
    "New irregular pulse in a clinic: arrange same-day medical assessment before exercising."
  ],

  management: {
    principles: "Prevent stroke, manage symptoms by rate or rhythm control, and treat comorbidities and risk factors, with shared decisions and regular review [r2,r1].",
    medical: [
      { name: "Oral anticoagulation for people at raised stroke risk", description: "Reduces stroke [r2,r1]. Physiotherapists plan falls prevention and watch bleeding.", evidence: "strong", recommendation: "recommended", refs: ["r2", "r1"] },
      { name: "Rate control medicines", description: "Beta-blockers, diltiazem or verapamil (not in reduced ejection fraction) or digoxin [r1]. Beta-blockers and these calcium channel blockers blunt exercise heart rate.", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r1"] },
      { name: "Rhythm control: cardioversion, antiarrhythmics or catheter ablation", description: "For symptoms and selected people. Check post-procedure groin access restrictions.", evidence: "moderate", recommendation: "consider", refs: ["r2", "r1"] }
    ],
    physio: [
      { name: "Exercise-based cardiac rehabilitation", description: "Likely reduces AF recurrence (risk ratio 0.70) and symptom burden and may improve severity and capacity; little or no difference in mortality or serious adverse events, with low certainty [r4].", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r8"] },
      { name: "Combined supervised and home aerobic training", description: "In 120 people with symptomatic paroxysmal or persistent AF, freedom from AF at 12 months was 40% with a 6-month program versus 20% with usual care [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Aerobic interval training", description: "In 51 people with non-permanent AF, 12 weeks of 4 × 4-minute intervals reduced time in AF in the short term [r9].", evidence: "limited", recommendation: "consider", refs: ["r9"] },
      { name: "Weight management with activity", description: "In a cohort of people with BMI of 27 or more, sustained weight loss of 10% or more was linked to far better arrhythmia-free survival [r10], and fitness gain added benefit [r6]. Observational evidence.", evidence: "limited", recommendation: "recommended", refs: ["r10", "r6"] },
      { name: "Very high-volume extreme endurance training", description: "Associated with more AF; discuss reducing load in affected athletes [r9].", evidence: "limited", recommendation: "consider", refs: ["r9"] },
      { name: "Regular moderate-to-vigorous exercise target", description: "Guideline advice is to build to about 210 minutes a week to reduce symptoms and burden and improve capacity, except where AF is related to excessive training [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Avoiding exercise because of AF", description: "Leads to deconditioning; rate-controlled people can usually train.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Know the stroke warning signs",
      "Do not stop blood thinners without medical advice",
      "Regular moderate exercise is part of treatment",
      "Weight, alcohol, blood pressure and sleep apnoea all affect episodes",
      "Learn to check your pulse and record episodes"
    ]
  },

  rehab: {
    overview: "Check rate, rhythm and symptoms before each session. Prescribe by rating of exertion, talk test and workload, not heart rate zones alone. Doses are common clinical conventions unless a trial is cited.",
    stages: [
      {
        name: "New or unstable episode (hospital)",
        timeframe: "Until rate controlled",
        goals: ["Safe mobility", "Explain stroke signs", "Prevent deconditioning"],
        precautions: ["Hold exertion with resting heart rate over about 110 per minute, low blood pressure or symptoms, unless the team sets another limit (convention)"],
        exercises: [
          { name: "Sit out and ankle pumps", dosage: "Sit as tolerated; 10 pumps hourly", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit to stand", dosage: "2 × 5, with monitoring", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Short supervised walks", dosage: "2–5 minutes, rating 9–11 on the 6–20 scale" }
        ],
        progressionCriteria: ["Rate controlled at rest and on walking", "No haemodynamic symptoms", "Medical clearance"]
      },
      {
        name: "Build fitness",
        timeframe: "Weeks 2–12 (typical)",
        goals: ["Regular aerobic training", "Start strength work", "Self-monitoring"],
        precautions: ["Care with bleeding risk and falls"],
        exercises: [
          { name: "Cycle or treadmill", dosage: "20–40 minutes, 3 times weekly, rating 12–14", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Home walking", dosage: "20–30 minutes on other days" },
          { name: "Resistance circuit", dosage: "1–3 × 10–15, 2 days weekly, no breath-holding", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Step-ups", dosage: "2 × 10 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } }
        ],
        progressionCriteria: ["Tolerates 30 minutes continuous work", "Stable symptoms"]
      },
      {
        name: "Intensify if suitable",
        timeframe: "Months 2–6",
        goals: ["Raise peak capacity", "Reduce AF burden"],
        precautions: ["Screen before intervals", "Stop if an episode starts with symptoms"],
        exercises: [
          { name: "Intervals", dosage: "4 × 4 minutes at 85–95% of peak heart rate, 3 times weekly as studied [r9]; only after screening. In AF or on rate-control medicines use exertion ratings, not heart rate", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Treadmill", dosage: "Progress incline or speed", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Strength", dosage: "3 × 8–12 major muscle groups", figure: { pose: "ex-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Higher workload at same exertion", "Independent plan"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Keep fitness and weight goals", "Act early on change"],
        precautions: ["Review after new procedures or medicines"],
        exercises: [
          { name: "Moderate aerobic activity", dosage: "Build toward about 210 minutes of moderate-to-vigorous activity weekly if suitable [r1]" },
          { name: "Strength training", dosage: "2 days weekly", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Balance for older adults", dosage: "2–3 days weekly", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Activity sustained", "Risk factors reviewed"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cardiology assessment of causes and rate response [r7]", "No symptoms or fainting at the intended intensity", "Bleeding risk considered for contact or fall-prone sport"],
    tests: ["Exercise test with ECG"]
  },

  prognosis: "AF often progresses from brief to longer episodes, and carries risk of stroke, heart failure and death that treatment lowers. Exercise, fitness and weight loss are linked with fewer recurrences [r3,r4,r10].",
  prevention: ["Stay active and fit [r6]", "Manage weight, blood pressure, diabetes and sleep apnoea [r1]", "Limit alcohol and do not smoke [r1]"],
  clinicalPearls: [
    "Take a full-minute pulse; wrist wearables can misread during AF",
    "A new irregular pulse is a reason to stop and check, not to push on",
    "Ask about anticoagulant adherence at every review",
    "Fit, lean endurance athletes can have AF too"
  ],
  related: ["heart-failure", "stable-coronary-artery-disease", "acute-coronary-syndrome", "hypertension", "ischaemic-stroke"],

  safety: {
    beforeTreatment: [
      "Heart rate, rhythm, blood pressure, saturation and symptoms at rest; count the apex beat or read the monitor, as the wrist pulse can undercount in AF",
      "Hold exercise and seek review with a new or undiagnosed irregular rhythm, resting heart rate over about 110 per minute (the lenient rate-control target is below 100–110 [r1]; using it as a hold point is a convention), symptomatic low blood pressure, decompensated heart failure, chest pain or acute febrile illness",
      "Anticoagulant status, recent bleeding or falls, INR if on warfarin",
      "Recent cardioversion, ablation or device implant and any access-site restrictions",
      "In the weeks after catheter ablation: chest pain, pain on swallowing, fever or stroke signs may mean a rare injury between the left atrium and oesophagus (usually 1–4 weeks): emergency department at once [r1]",
      "Neurological screen if new confusion, weakness or speech change"
    ],
    stopCriteria: [
      "Rate above the agreed limit at rest or climbing rapidly, or new symptomatic AF (clinical convention; follow local policy)",
      "Chest pain, faintness, falling blood pressure or marked breathlessness: stop and call for help",
      "Any stroke sign: call an ambulance or stroke team immediately"
    ],
    precautions: ["Falls prevention and soft-tissue care while anticoagulated", "Avoid breath-holding with maximal loads early", "Defibrillator available in exercise settings"]
  },

  references: [
    { id: "r1", citation: "Joglar JA, Chung MK, Armbruster AL, et al. 2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation. Circulation. 2024;149(1):e1-e156.", pmid: "38033089", doi: "10.1161/CIR.0000000000001193", type: "clinical-practice-guideline", year: 2024 },
    { id: "r2", citation: "Van Gelder IC, Rienstra M, Bunting KV, et al. 2024 ESC Guidelines for the management of atrial fibrillation. Eur Heart J. 2024;45(36):3314-3414.", pmid: "39210723", doi: "10.1093/eurheartj/ehae176", type: "clinical-practice-guideline", year: 2024 },
    { id: "r3", citation: "Elliott AD, Verdicchio CV, Mahajan R, et al. An Exercise and Physical Activity Program in Patients With Atrial Fibrillation: The ACTIVE-AF Randomized Controlled Trial. JACC Clin Electrophysiol. 2023;9(4):455-465.", pmid: "36752479", doi: "10.1016/j.jacep.2022.12.002", type: "rct", year: 2023 },
    { id: "r4", citation: "Buckley BJ, Long L, Risom SS, et al. Exercise-based cardiac rehabilitation for adults with atrial fibrillation. Cochrane Database Syst Rev. 2024;9(9):CD011197.", pmid: "39287086", doi: "10.1002/14651858.CD011197.pub3", type: "systematic-review", year: 2024 },
    { id: "r5", citation: "Lippi G, Sanchis-Gomar F, Cervellin G. Global epidemiology of atrial fibrillation: An increasing epidemic and public health challenge. Int J Stroke. 2021;16(2):217-221.", pmid: "31955707", doi: "10.1177/1747493019897870", type: "cross-sectional", year: 2021 },
    { id: "r6", citation: "Pathak RK, Elliott A, Middeldorp ME, et al. Impact of CARDIOrespiratory FITness on Arrhythmia Recurrence in Obese Individuals With Atrial Fibrillation: The CARDIO-FIT Study. J Am Coll Cardiol. 2015;66(9):985-96.", pmid: "26113406", doi: "10.1016/j.jacc.2015.06.488", type: "cohort", year: 2015 },
    { id: "r7", citation: "Pelliccia A, Sharma S, Gati S, et al. 2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease. Eur Heart J. 2021;42(1):17-96.", pmid: "32860412", doi: "10.1093/eurheartj/ehaa605", type: "clinical-practice-guideline", year: 2021 },
    { id: "r8", citation: "Buckley BJ, Long L, Lane DA, et al. Exercise based cardiac rehabilitation for atrial fibrillation: Cochrane systematic review, meta-analysis, meta-regression and trial sequential analysis. Br J Sports Med. 2025;59(17):1242-1253.", pmid: "40730424", doi: "10.1136/bjsports-2024-109149", type: "meta-analysis", year: 2025 },
    { id: "r9", citation: "Malmo V, Nes BM, Amundsen BH, et al. Aerobic Interval Training Reduces the Burden of Atrial Fibrillation in the Short Term: A Randomized Trial. Circulation. 2016;133(5):466-73.", pmid: "26733609", doi: "10.1161/CIRCULATIONAHA.115.018220", type: "rct", year: 2016 },
    { id: "r10", citation: "Pathak RK, Middeldorp ME, Meredith M, et al. Long-Term Effect of Goal-Directed Weight Management in an Atrial Fibrillation Cohort: A Long-Term Follow-Up Study (LEGACY). J Am Coll Cardiol. 2015;65(20):2159-69.", pmid: "25792361", doi: "10.1016/j.jacc.2015.03.002", type: "cohort", year: 2015 }
  ],

  animation: {
    title: "What happens in atrial fibrillation",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 1.6, pose: "chest-clutch" },
          { t: 3.4, pose: "dizzy-sway" },
          { t: 5.2, pose: "sit" }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.4, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Going about the day, the heart suddenly starts to flutter." },
          { t: 2.0, text: "The pulse is irregular, with breathlessness or light-headedness." },
          { t: 4.4, text: "Some people feel nothing, and it is only found on a pulse check." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Zooming into the upper chambers of the heart." }] },
      {
        type: "closeup", label: "Inside the heart", duration: 10, scene: "heart-chambers",
        actions: [
          { t: 0, do: "hide", target: "pacingLead" },
          { t: 0.2, do: "beat", target: "leftVentricleWall" },
          { t: 0.2, do: "camera", at: "aorticValveCentre", zoom: 1.5, dur: 1 },
          { t: 0.6, do: "label", target: "rightAtrium", at: "sinoatrialNode", text: "Natural pacemaker in the right atrium" },
          { t: 2.4, do: "fibrillate", target: "leftAtrium" },
          { t: 2.4, do: "fibrillate", target: "rightAtrium" },
          { t: 2.6, do: "unhighlight", target: "leftAtrium", at: 0.05 },
          { t: 2.8, do: "label", target: "leftAtrium", text: "Quivering atria" },
          { t: 5.0, do: "camera", at: "leftAtrialAppendage", zoom: 2.2, dur: 1 },
          { t: 5.4, do: "bleed", target: "leftAtrium", at: "leftAtrialAppendage", amount: 0.25, radius: 0.45 },
          { t: 5.6, do: "label", target: "leftAtrium", at: "leftAtrialAppendage", text: "Clot in the appendage" },
          { t: 7.0, do: "camera", zoom: 1, dur: 1 },
          { t: 7.2, do: "label", target: "aorta", text: "Route to the brain" },
          { t: 7.4, do: "highlight", target: "aorta" }
        ],
        captions: [
          { t: 0, text: "Normally one signal makes the atria, then the ventricles, contract in turn." },
          { t: 2.4, text: "In AF, chaotic signals make the atria quiver instead." },
          { t: 4.2, text: "The ventricles then beat irregularly and often too fast." },
          { t: 5.4, text: "Still blood in the left atrial appendage can clot." },
          { t: 7.4, text: "A clot can travel to the brain, which is why blood thinners matter." }
        ]
      },
      {
        type: "micro", label: "Atrial muscle", duration: 10, tissue: "myocardium",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.0, stage: "scar" }, { t: 4.0, stage: "hypertrophy" },
          { t: 6.0, stage: "arrhythmia" }, { t: 8.2, stage: "training-adaptation" }
        ],
        captions: [
          { t: 0, text: "Healthy muscle passes electrical signals evenly from cell to cell." },
          { t: 2.0, text: "Stretch and disease lay down fibrous tissue between atrial cells." },
          { t: 4.0, text: "Strained cells change, and the signal pathways break up." },
          { t: 6.0, text: "Signals travel in chaotic loops: fibrillation." },
          { t: 8.2, text: "Fitness and risk factor changes can lower how often AF returns." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C1" }
};
