export default {
  id: "stable-coronary-artery-disease",
  name: "Stable coronary artery disease and angina",
  shortName: "Stable angina / CAD",
  aka: ["chronic coronary syndrome", "chronic coronary disease", "angina pectoris", "stable angina", "ischaemic heart disease", "coronary heart disease"],
  region: "heart",
  tissues: ["heart", "vascular"],
  onset: "gradual",
  mechanismType: ["vascular", "degenerative", "metabolic"],
  populations: ["middle-aged and older adults", "people with diabetes, high blood pressure, high cholesterol or a smoking history", "people after a heart attack, stent or bypass"],
  sports: [],
  urgency: "urgent",
  summary: "Narrowed or poorly working coronary arteries that cause predictable chest discomfort with effort. Medicines and exercise are core treatment; a change in pattern is an emergency.",
  keyFacts: [
    { label: "Typical pattern", value: "Chest pressure or breathlessness with effort or emotion, easing with rest or nitrate" },
    { label: "Not only blockages", value: "Many people with angina and no obstructive disease have ischaemia from spasm or small-vessel dysfunction" },
    { label: "Early invasive care", value: "In stable disease, routine early intervention did not reduce death or ischaemic events over a median 3.2 years" },
    { label: "Exercise", value: "Exercise training likely improves capacity; evidence in angina alone is limited" },
    { label: "Emergency", value: "Pain at rest, new or worsening pain: call an ambulance" }
  ],
  overview: "Stable coronary artery disease, now often called chronic coronary syndrome or chronic coronary disease [r1,r2], is the long-term phase of coronary disease: narrowing by atherosclerotic plaque, or abnormal vessel function, limits the blood supply when the heart works harder. It includes people with stable angina and many who have recovered from a heart attack or revascularisation.\n\nPhysiotherapists see it in cardiac rehabilitation and as a common comorbidity in any clinic. The job is to prescribe exercise at a safe, effective intensity, help the person manage angina and risk factors, and recognise when a stable pattern has become unstable.",

  epidemiology: {
    text: "An expert consensus estimates that angina affects about 112 million people globally [r3]. Up to 70% of people having invasive angiography do not have obstructive coronary disease; this is more common in women, and a large proportion have ischaemia with non-obstructive coronary arteries (INOCA) [r3]. Much of the risk of coronary disease is tied to modifiable factors such as smoking, lipids, blood pressure, diabetes, abdominal obesity, psychosocial stress and inactivity [r4].",
    riskFactors: {
      intrinsic: [
        "Increasing age, male sex and family history of early disease",
        "Raised LDL cholesterol (modifiable) [r5]",
        "High blood pressure and diabetes (modifiable) [r4,r5]",
        "Previous acute coronary syndrome or revascularisation"
      ],
      extrinsic: [
        "Smoking (modifiable) [r4,r5]",
        "Physical inactivity and abdominal obesity (modifiable) [r4]",
        "Low fruit and vegetable intake and psychosocial stress [r4]"
      ]
    }
  },

  mechanism: {
    summary: "Plaque builds slowly in the artery wall, driven by cholesterol and inflammation [r5]. At rest the heart gets enough blood, but on hills, stairs, after meals, in cold air or with strong emotion the muscle needs more oxygen than the artery can deliver. Ischaemia causes angina, which settles when demand falls.",
    sequence: [
      "Cholesterol and immune cells accumulate under the artery lining over years [r5].",
      "The plaque enlarges and the artery can no longer widen enough with effort.",
      "Exercise or stress raises heart rate, blood pressure and oxygen demand.",
      "The muscle downstream becomes ischaemic, mainly in its inner layer.",
      "Chest pressure, breathlessness or unusual fatigue appears at a fairly predictable workload.",
      "Rest or a short-acting nitrate lowers demand and symptoms ease.",
      "If a plaque ruptures, the picture changes suddenly to an acute coronary syndrome."
    ],
    variants: [
      { name: "Obstructive epicardial disease", description: "A fixed narrowing in one or more main coronary arteries." },
      { name: "Microvascular angina", description: "Small vessels fail to dilate properly, with normal-looking main arteries [r3]." },
      { name: "Vasospastic angina", description: "Temporary spasm of a coronary artery, often at rest and at night [r3]." },
      { name: "Silent ischaemia", description: "Ischaemia without clear pain, more likely in some people with diabetes and older people." }
    ]
  },

  anatomy: {
    text: "Three main coronary vessels, the left anterior descending, circumflex and right coronary arteries, run over the surface of the heart and branch into small vessels that penetrate the muscle. Most left ventricular blood flow happens during diastole, so a fast heart rate shortens filling time just as demand rises.",
    structures: [
      { name: "Coronary arteries", role: "Deliver oxygen to heart muscle and widen as demand rises" },
      { name: "Coronary microvessels", role: "Control most of the resistance and match flow to need" },
      { name: "Endothelium", role: "Lining that releases nitric oxide to dilate vessels and resist clot" },
      { name: "Left ventricle", role: "Does most of the pumping work; its inner layer is most vulnerable to low flow" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Atherosclerosis is a long inflammatory process in which lipid, immune cells, smooth muscle cells and fibrous tissue form plaques in the artery wall [r5]. A stable plaque limits flow when demand rises; a plaque with a thin cap or an eroded surface can trigger clot and an acute event.\n\nRepeated brief ischaemia does not usually kill muscle, but it impairs contraction while it lasts and can cause rhythm disturbance. Endothelial dysfunction reduces the ability to dilate with exercise.",
    structures: [
      { name: "Coronary artery wall", effect: "Plaque narrows the lumen and stiffens the vessel [r5]" },
      { name: "Microcirculation", effect: "Impaired dilatation or spasm can cause ischaemia without obstruction [r3]" },
      { name: "Myocardium", effect: "Temporary loss of contraction and relaxation during ischaemia; scar if previous infarction" }
    ],
    muscles: [
      { name: "Heart muscle", effect: "Ischaemic segments relax and contract poorly until supply recovers" },
      { name: "Skeletal muscle", effect: "Activity avoidance causes deconditioning, so the same task demands more from the heart" }
    ],
    cellular: [
      { phase: "Endothelial dysfunction and lipid entry", timing: "Years", description: "LDL particles enter the wall and draw in immune cells [r5]." },
      { phase: "Plaque growth", timing: "Years to decades", description: "Foam cells, smooth muscle and fibrous tissue form a cap over a lipid core." },
      { phase: "Demand ischaemia", timing: "Minutes, with effort", description: "Oxygen supply falls behind demand; symptoms settle as demand falls." },
      { phase: "Adaptation with training", timing: "Weeks to months", description: "Lower heart rate and blood pressure at a given workload, and better vessel and muscle function." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Exercise capacity is limited by angina, medicines and deconditioning; training raises it [r6,r7]." },
      { system: "Nervous system", effect: "Sympathetic drive raises demand with stress, cold and exertion; autonomic neuropathy can mask pain." },
      { system: "Vascular", effect: "The same disease often affects brain and leg arteries, so screen for stroke signs and claudication." },
      { system: "Psychological", effect: "Fear of triggering pain, low mood and avoidance are common and affect participation." }
    ]
  },

  grading: {
    system: "Canadian Cardiovascular Society (CCS) angina grade [r8] (wording summarised)",
    grades: [
      { grade: "Class I", description: "Angina only with strenuous, rapid or prolonged exertion", prognosis: "Little limitation" },
      { grade: "Class II", description: "Slight limitation: walking quickly, uphill, in cold or after meals", prognosis: "Mild" },
      { grade: "Class III", description: "Marked limitation of ordinary walking or one flight of stairs", prognosis: "Needs medical optimisation" },
      { grade: "Class IV", description: "Angina with any activity or at rest", prognosis: "Treat as unstable until reviewed" }
    ]
  },

  timeframes: {
    summary: "A long-term condition: the phases below describe a rehabilitation course, not tissue healing. Days are typical and not from a trial.",
    healing: [
      { phase: "Assessment and symptom control", startDay: 0, endDay: 14, description: "Diagnosis, medicines, baseline exercise capacity and action plan" },
      { phase: "Supervised training", startDay: 14, endDay: 90, description: "Progressive aerobic and strength training with monitoring" },
      { phase: "Long-term self-management", startDay: 90, endDay: 365, description: "Independent activity, risk factor control and review" }
    ],
    milestones: [
      { label: "Knows angina action plan", day: 1 },
      { label: "Starts supervised exercise", day: 14 },
      { label: "Re-test capacity", day: 90 }
    ],
    returnToSport: "Most people can continue work and recreation at an intensity agreed with their doctor after risk assessment; follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: [
      "Pressure, tightness or heaviness in the chest with effort or emotion",
      "Discomfort in the arm, neck, jaw, back or upper abdomen",
      "Breathlessness or unusual fatigue as the main complaint in some people",
      "Relief within a few minutes of rest or a short-acting nitrate (typical pattern)",
      "Worse in cold weather, on hills or after a heavy meal"
    ],
    signs: [
      "Often normal at rest",
      "Raised heart rate and blood pressure during an episode",
      "Reduced exercise tolerance on a walk or cycle test",
      "Signs of related disease, such as weak leg pulses"
    ]
  },

  assessment: {
    subjective: [
      "Trigger, site, quality, duration and what relieves the symptom; usual workload at onset",
      "Any change in frequency, severity, duration or onset at rest since last visit",
      "Medicines and timing: beta-blockers, nitrates, calcium channel blockers, antiplatelets, statins",
      "Nitrate spray carried and known; use of erectile dysfunction medicines, which must not be combined with nitrates",
      "Previous infarction, stents or surgery, heart failure, diabetes, joint or lung limits",
      "Goals, current activity, confidence and mood"
    ],
    observation: ["Breathing effort, colour and posture at rest and after activity", "Ankle swelling", "Old sternal or leg harvest scars"],
    palpation: ["Pulse rate and regularity", "Peripheral pulses and calf tenderness", "Chest wall tenderness (does not exclude a cardiac cause)"],
    rangeOfMotion: ["Joint limits that affect the choice of exercise mode", "Thoracic and shoulder mobility after previous surgery"],
    strength: ["Sit-to-stand performance", "Submaximal strength testing for major muscle groups before resistance training"],
    neuro: ["Screen sensation in the feet if diabetic; watch for transient neurological symptoms"],
    functional: ["Walk or cycle test with heart rate, blood pressure, rating of exertion and angina rating", "Stair climbing and daily tasks that provoke symptoms"],
    specialTests: [
      { name: "Symptom-limited exercise test", purpose: "Find the heart rate and workload at which ischaemia or angina starts", procedure: "Graded treadmill or cycle test with ECG and blood pressure monitoring by trained staff.", positive: "Ischaemic ECG change, angina, arrhythmia or abnormal blood pressure response; training is then set below that threshold.", refs: [] },
      { name: "Six-minute walk test", purpose: "Functional capacity where formal testing is not available", procedure: "Record distance walked in 6 minutes with heart rate, symptoms and rating of exertion.", positive: "Low distance or symptoms guide prescription; not diagnostic.", refs: [] },
      { name: "Angina rating scale with rating of exertion", purpose: "Keep training under the symptom threshold", procedure: "Person rates angina on a 0–4 or 0–10 scale and exertion on 6–20 at set points.", positive: "Any rise above the agreed limit: slow down or stop.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Seattle Angina Questionnaire", use: "Angina frequency, physical limitation and quality of life" },
      { name: "Six-minute walk distance or exercise test time", use: "Capacity change over a program" },
      { name: "Depression and anxiety screen (e.g. PHQ-9, GAD-7)", use: "Identify need for mental health support" }
    ],
    imaging: [
      { modality: "Resting 12-lead ECG", indication: "Baseline and any change in symptoms", findings: "Often normal; may show old infarction or rhythm problems" },
      { modality: "CT coronary angiography or functional imaging", indication: "Diagnosis, chosen by the pre-test likelihood", findings: "Plaque and narrowing, or regions of ischaemia" },
      { modality: "Invasive coronary angiography with function testing", indication: "High risk, persistent symptoms, or suspected INOCA [r3]", findings: "Obstruction, spasm or microvascular dysfunction" },
      { modality: "Echocardiogram", indication: "Assess pump and valve function", findings: "Wall motion, ejection fraction, valve disease" }
    ]
  },

  differentials: [
    { name: "Acute coronary syndrome", id: "acute-coronary-syndrome", distinguishing: "Pain at rest, new, longer or worsening, often with sweating or nausea: emergency." },
    { name: "Heart failure", id: "heart-failure", distinguishing: "Breathlessness lying flat, swelling and weight gain." },
    { name: "Valve disease, especially aortic stenosis", id: "valvular-heart-disease", distinguishing: "Murmur, exertional fainting or breathlessness." },
    { name: "Peripheral arterial disease", id: "peripheral-arterial-disease", distinguishing: "Calf pain with walking; often coexists." },
    { name: "Musculoskeletal chest wall pain", distinguishing: "Local, reproducible with palpation or movement, unrelated to aerobic load; do not assume this in an at-risk person." },
    { name: "Gastro-oesophageal reflux", distinguishing: "Burning after food or lying down; can mimic angina." }
  ],
  redFlags: [
    "Angina at rest, new onset, or clearly worse: stop and call an ambulance.",
    "Pain still present after 10 minutes of rest and the person's nitrate plan, or severe or worsening at any point: call an ambulance (000 in Australia); do not drive them.",
    "Fainting or palpitations with exertion: stop exercise and arrange urgent medical review.",
    "New breathlessness at rest or swelling: same-day medical review."
  ],

  management: {
    principles: "Combine lifestyle change, exercise, medicines to reduce events and relieve angina, and revascularisation for selected people, decided with the person [r1,r2]. Stable does not mean static: reassess symptoms and risk at every contact.",
    medical: [
      { name: "Preventive medicines (antiplatelet, statin and blood pressure treatment as indicated)", description: "Aspirin in established vascular disease [r17] and statin lowering of LDL cholesterol [r18] reduce future vascular events; guidelines set out who should take what [r1,r2]. Watch for bleeding, muscle symptoms on statins and postural dizziness.", evidence: "strong", recommendation: "recommended", refs: ["r17", "r18", "r1", "r2"] },
      { name: "Anti-anginal medicines", description: "Beta-blockers, calcium channel blockers and short-acting nitrates are common first-line choices [r16]. Beta-blockers lower exercise heart rate, so use exertion ratings; nitrates can cause headache and low blood pressure.", evidence: "moderate", recommendation: "recommended", refs: ["r16"] },
      { name: "Routine early invasive treatment for stable disease", description: "In people with moderate or severe ischaemia, an initial invasive strategy did not reduce ischaemic events or death over a median 3.2 years compared with medical therapy first [r9].", evidence: "moderate", recommendation: "not-recommended", refs: ["r9"] },
      { name: "PCI or bypass surgery for selected people", description: "For high-risk anatomy or troublesome angina despite treatment. In a small blinded trial of single-vessel disease, PCI did not add significant exercise time over a placebo procedure at 6 weeks [r10].", evidence: "conflicting", recommendation: "consider", refs: ["r2", "r10"] }
    ],
    physio: [
      { name: "Exercise-based cardiac rehabilitation", description: "In coronary disease overall it likely reduces death slightly and lowers infarction and admissions at 6–12 months [r7]. In trials of stable angina alone, effects on events are uncertain and exercise capacity may improve slightly (low-quality evidence) [r6].", evidence: "moderate", recommendation: "recommended", refs: ["r7", "r6"] },
      { name: "Regular aerobic training", description: "In one trial of 101 selected men, 12 months of daily cycle training had better event-free survival (88% versus 70%) and capacity than PCI [r11]. It is a small, older trial in men only.", evidence: "limited", recommendation: "recommended", refs: ["r11"] },
      { name: "Add resistance training", description: "With aerobic training, improves fitness and lean mass more than aerobic training alone [r12].", evidence: "moderate", recommendation: "recommended", refs: ["r12"] },
      { name: "High-intensity intervals after screening", description: "Feasible and safe in a supervised-start trial in coronary disease, with larger short-term but similar 12-month fitness gains to moderate training [r13].", evidence: "moderate", recommendation: "consider", refs: ["r13"] },
      { name: "Home-based or hybrid programs", description: "Similar outcomes to centre-based rehabilitation after infarction, revascularisation or heart failure [r14].", evidence: "moderate", recommendation: "consider", refs: ["r14"] },
      { name: "Rest and activity avoidance", description: "Avoiding effort worsens fitness and leaves symptoms appearing at lower workloads.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Know your usual pattern, and what counts as a change",
      "Carry your nitrate if prescribed and sit down before using it",
      "Follow your own action plan. A common one: stop and rest, take a nitrate dose, repeat after 5 minutes, and call 000 if pain is still there at 10 minutes, or sooner if it is severe or worsening",
      "Warm up for longer; go more slowly in cold air and after meals",
      "Exercise is a treatment, not a risk to avoid"
    ]
  },

  rehab: {
    overview: "Train below the angina or ischaemic threshold. Beta-blockers blunt heart rate, so use ratings of exertion and the talk test, and a heart rate target only if it comes from an exercise test on the same medicines (keeping about 10 beats per minute under any ischaemic threshold is a common convention). Progress duration first, then intensity. Doses below are common clinical conventions.",
    stages: [
      {
        name: "Assess and settle",
        timeframe: "Weeks 0–2 (typical)",
        goals: ["Baseline capacity and risk", "Clear angina action plan", "Start easy daily activity"],
        precautions: ["No training with rest pain, unstable angina or recently changed symptoms until medically reviewed"],
        exercises: [
          { name: "Easy walking", dosage: "10–15 minutes daily, rating 9–11 on the 6–20 scale, below symptoms" },
          { name: "Sit-to-stand", dosage: "2 × 8, daily, breathe out on effort", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Calf raises", dosage: "2 × 10, daily", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["Stable symptom pattern", "Medical clearance and baseline test done"]
      },
      {
        name: "Build aerobic base and strength",
        timeframe: "Weeks 2–12",
        goals: ["30 minutes or more of continuous aerobic work", "Full-body strength habit"],
        precautions: ["Warm up 10 minutes or more", "Keep heart rate below the ischaemic threshold if known"],
        exercises: [
          { name: "Cycle training", dosage: "20–40 minutes, 3 times weekly, rating 11–14", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Treadmill walking", dosage: "20–30 minutes, 2–3 times weekly", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Band row and press", dosage: "1–3 × 10–15, 2 days weekly, no breath-holding", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Step-ups", dosage: "2 × 10 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } }
        ],
        progressionCriteria: ["Higher workload at the same exertion", "No increase in angina", "Person self-monitors accurately"]
      },
      {
        name: "Intensify where appropriate",
        timeframe: "From about week 6, if cleared",
        goals: ["Raise peak capacity", "Meet life and recreation demands"],
        precautions: ["Supervise the first interval sessions", "Not for unstable symptoms"],
        exercises: [
          { name: "Interval training", dosage: "4 × 4 minutes hard, format as studied [r13], with about 3 minutes easy between (convention)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Squats", dosage: "3 × 8–12, moderate load", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Loaded carry", dosage: "4 × 20–30 m, breathe steadily", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } }
        ],
        progressionCriteria: ["Tolerates target intensity without ischaemic symptoms", "Can plan own week"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Keep fitness and strength", "Keep risk factor targets", "Recognise change early"],
        precautions: ["Re-screen after any event, procedure or new symptom"],
        exercises: [
          { name: "Aerobic activity of choice", dosage: "150–300 minutes moderate activity weekly (general activity guidance)" },
          { name: "Strength circuit", dosage: "2 days weekly", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Balance for older adults", dosage: "2–3 days weekly", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Independent weekly plan", "Annual or agreed review booked"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Individual risk assessment before vigorous or competitive sport [r15]", "Stable symptoms and no ischaemia or serious arrhythmia at the planned intensity", "Knows action plan"],
    tests: ["Symptom-limited exercise test where available"]
  },

  prognosis: "Many people live for decades with stable disease. Risk rises with more extensive disease, poor ventricular function, diabetes, continued smoking and inactivity. INOCA is not benign: it is associated with more cardiovascular events and admissions and poorer quality of life than having no symptoms [r3].",
  prevention: [
    "Stop smoking and avoid second-hand smoke [r4]",
    "Be active most days [r4]",
    "Manage lipids, blood pressure and diabetes [r5]",
    "Attend rehabilitation and take medicines as agreed [r7]"
  ],
  clinicalPearls: [
    "Write down the workload at which angina starts: it is your training ceiling and your progress marker",
    "A longer warm-up often lets people do more before symptoms",
    "Breathlessness may be the angina equivalent, especially in older people, women and people with diabetes",
    "Normal angiography does not mean the chest pain is not real: ask about INOCA review"
  ],
  related: ["acute-coronary-syndrome", "heart-failure", "cardiac-surgery", "peripheral-arterial-disease", "hypertension"],

  safety: {
    beforeTreatment: [
      "Ask about any change in angina pattern, pain at rest or nitrate use since the last session",
      "Check heart rate, rhythm and blood pressure at rest",
      "Confirm nitrate spray is with the person and in date, and that medicines were taken as usual",
      "Check glucose if diabetic and on glucose-lowering medicine, and review comorbidities",
      "Do not exercise, and refer the same day or call an ambulance, with unstable angina (new, at rest or worsening), decompensated heart failure, uncontrolled arrhythmia, symptomatic severe aortic stenosis or acute febrile illness (clinical convention; follow local policy)",
      "Hold and seek review if resting systolic blood pressure is over 180 or under 90 mmHg, diastolic over 110 mmHg or heart rate over 120 per minute (clinical convention; local limits and medical orders take precedence)"
    ],
    stopCriteria: [
      "Angina above the agreed level: stop and sit; follow the person's action plan (commonly a nitrate dose, a second after 5 minutes, and 000 if pain remains at 10 minutes, sooner if severe). In hospital, call the nurse or rapid response team at once (clinical convention; follow local policy)",
      "Fall in blood pressure with rising workload, or faintness (clinical convention; follow local policy)",
      "New irregular rhythm, marked breathlessness, pallor or confusion"
    ],
    precautions: [
      "Longer warm-up and cool-down; take care in heat, cold and after large meals",
      "No nitrates with phosphodiesterase-5 inhibitors (erectile dysfunction medicines) or with low blood pressure; sit before using one",
      "After PCI or angiography, respect wrist or groin access-site lifting and activity limits (clinical convention)",
      "Avoid maximal lifts with breath-holding unless specifically cleared",
      "Have a defibrillator and emergency plan at exercise venues"
    ]
  },

  references: [
    { id: "r1", citation: "Vrints C, Andreotti F, Koskinas KC, et al. 2024 ESC Guidelines for the management of chronic coronary syndromes. Eur Heart J. 2024;45(36):3415-3537.", pmid: "39210710", doi: "10.1093/eurheartj/ehae177", type: "clinical-practice-guideline", year: 2024 },
    { id: "r2", citation: "Virani SS, Newby LK, Arnold SV, et al. 2023 AHA/ACC/ACCP/ASPC/NLA/PCNA Guideline for the Management of Patients With Chronic Coronary Disease. Circulation. 2023;148(9):e9-e119.", pmid: "37471501", doi: "10.1161/CIR.0000000000001168", type: "clinical-practice-guideline", year: 2023 },
    { id: "r3", citation: "Kunadian V, Chieffo A, Camici PG, et al. An EAPCI Expert Consensus Document on Ischaemia with Non-Obstructive Coronary Arteries. Eur Heart J. 2020;41(37):3504-3520.", pmid: "32626906", doi: "10.1093/eurheartj/ehaa503", type: "consensus-statement", year: 2020 },
    { id: "r4", citation: "Yusuf S, Hawken S, Ounpuu S, et al. Effect of potentially modifiable risk factors associated with myocardial infarction in 52 countries (the INTERHEART study): case-control study. Lancet. 2004;364(9438):937-52.", pmid: "15364185", doi: "10.1016/S0140-6736(04)17018-9", type: "case-control", year: 2004 },
    { id: "r5", citation: "Libby P, Buring JE, Badimon L, et al. Atherosclerosis. Nat Rev Dis Primers. 2019;5(1):56.", pmid: "31420554", doi: "10.1038/s41572-019-0106-z", type: "narrative-review", year: 2019 },
    { id: "r6", citation: "Long L, Anderson L, Dewhirst AM, et al. Exercise-based cardiac rehabilitation for adults with stable angina. Cochrane Database Syst Rev. 2018;2(2):CD012786.", pmid: "29394453", doi: "10.1002/14651858.CD012786.pub2", type: "systematic-review", year: 2018 },
    { id: "r7", citation: "Dibben G, de Vries FB, Faulkner J, et al. Exercise-based cardiac rehabilitation for coronary heart disease. Cochrane Database Syst Rev. 2026;9(9):CD001800.", pmid: "42754260", doi: "10.1002/14651858.CD001800.pub5", type: "systematic-review", year: 2026 },
    { id: "r8", citation: "Campeau L. Letter: Grading of angina pectoris. Circulation. 1976;54(3):522-3.", pmid: "947585", type: "other", year: 1976 },
    { id: "r9", citation: "Maron DJ, Hochman JS, Reynolds HR, et al. Initial Invasive or Conservative Strategy for Stable Coronary Disease. N Engl J Med. 2020;382(15):1395-1407.", pmid: "32227755", doi: "10.1056/NEJMoa1915922", type: "rct", year: 2020 },
    { id: "r10", citation: "Al-Lamee R, Thompson D, Dehbi HM, et al. Percutaneous coronary intervention in stable angina (ORBITA): a double-blind, randomised controlled trial. Lancet. 2018;391(10115):31-40.", pmid: "29103656", doi: "10.1016/S0140-6736(17)32714-9", type: "rct", year: 2018 },
    { id: "r11", citation: "Hambrecht R, Walther C, Möbius-Winkler S, et al. Percutaneous coronary angioplasty compared with exercise training in patients with stable coronary artery disease: a randomized trial. Circulation. 2004;109(11):1371-8.", pmid: "15007010", doi: "10.1161/01.CIR.0000121360.31954.1F", type: "rct", year: 2004 },
    { id: "r12", citation: "Terada T, Pap R, Thomas A, et al. Effects of muscle strength training combined with aerobic training versus aerobic training alone on cardiovascular disease risk indicators in patients with coronary artery disease: a systematic review and meta-analysis of randomised clinical trials. Br J Sports Med. 2024;58(20):1225-1234.", pmid: "39214675", doi: "10.1136/bjsports-2024-108530", type: "meta-analysis", year: 2024 },
    { id: "r13", citation: "Taylor JL, Holland DJ, Keating SE, et al. Short-term and Long-term Feasibility, Safety, and Efficacy of High-Intensity Interval Training in Cardiac Rehabilitation: The FITR Heart Study Randomized Clinical Trial. JAMA Cardiol. 2020;5(12):1382-1389.", pmid: "32876655", doi: "10.1001/jamacardio.2020.3511", type: "rct", year: 2020 },
    { id: "r14", citation: "McDonagh ST, Dalal H, Moore S, et al. Home-based versus centre-based cardiac rehabilitation. Cochrane Database Syst Rev. 2023;10(10):CD007130.", pmid: "37888805", doi: "10.1002/14651858.CD007130.pub5", type: "systematic-review", year: 2023 },
    { id: "r15", citation: "Pelliccia A, Sharma S, Gati S, et al. 2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease. Eur Heart J. 2021;42(1):17-96.", pmid: "32860412", doi: "10.1093/eurheartj/ehaa605", type: "clinical-practice-guideline", year: 2021 },
    { id: "r16", citation: "Sharma A, Roy T, Bhattacharya P, et al. Stable Angina Pectoris: A Review of Pathophysiology, Diagnosis, and Its Management. J Assoc Physicians India. 2024;72(11):92-97.", pmid: "39563128", doi: "10.59556/japi.72.0704", type: "narrative-review", year: 2024 },
    { id: "r17", citation: "Antithrombotic Trialists' (ATT) Collaboration. Aspirin in the primary and secondary prevention of vascular disease: collaborative meta-analysis of individual participant data from randomised trials. Lancet. 2009;373(9678):1849-60.", pmid: "19482214", doi: "10.1016/S0140-6736(09)60503-1", type: "meta-analysis", year: 2009 },
    { id: "r18", citation: "Cholesterol Treatment Trialists' (CTT) Collaboration. Efficacy and safety of more intensive lowering of LDL cholesterol: a meta-analysis of data from 170,000 participants in 26 randomised trials. Lancet. 2010;376(9753):1670-81.", pmid: "21067804", doi: "10.1016/S0140-6736(10)61350-5", type: "meta-analysis", year: 2010 }
  ],

  animation: {
    title: "Why angina comes on with effort",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "road",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "walk-heel-strike", root: { x: -80 } },
          { t: 1.2, pose: "walk-push-off", root: { x: -45 } },
          { t: 2.4, pose: "walk-heel-strike", root: { x: -10 } },
          { t: 3.4, pose: "chest-clutch", root: { x: 0 } },
          { t: 5.6, pose: "stand", root: { x: 0 } }
        ],
        highlights: [{ t: [2.8, 5.2], at: "chest" }],
        captions: [
          { t: 0, text: "Walking briskly up a slope makes the heart work harder." },
          { t: 2.8, text: "A tight pressure builds in the chest, so they stop." },
          { t: 4.6, text: "With rest it eases: the usual pattern of stable angina." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Zooming into the coronary arteries." }] },
      {
        type: "closeup", label: "Supply and demand", duration: 10, scene: "heart-anterior",
        actions: [
          { t: 0, do: "beat", target: "leftVentricle" },
          { t: 0, do: "hide", target: "sternum" },
          { t: 0.2, do: "camera", at: "proximalLAD", zoom: 2.4, dur: 1 },
          { t: 0.5, do: "label", target: "leftAnteriorDescending", text: "Left anterior descending artery" },
          { t: 1.8, do: "narrow", target: "leftAnteriorDescending", at: 0.42, amount: 0.8, dur: 1.5 },
          { t: 2.2, do: "label", target: "leftAnteriorDescending", at: "proximalLAD", text: "Plaque narrows the artery" },
          { t: 4.0, do: "camera", at: "anteriorWall", zoom: 1.6, dur: 1 },
          { t: 4.6, do: "label", target: "leftVentricle", at: "apex", text: "Demand rises with effort" },
          { t: 5.0, do: "highlight", target: "leftVentricle" },
          { t: 5.2, do: "pain", at: "anteriorWall" },
          { t: 8.0, do: "unhighlight", target: "leftVentricle" }
        ],
        captions: [
          { t: 0, text: "Coronary arteries widen to deliver more blood when the heart works harder." },
          { t: 1.8, text: "Plaque narrows the artery and limits that extra supply." },
          { t: 5.0, text: "On exertion the muscle runs short of oxygen and angina starts." },
          { t: 8.0, text: "Rest or a nitrate lowers demand and the ischaemia settles." }
        ]
      },
      {
        type: "micro", label: "In the artery wall", duration: 10, tissue: "artery",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "endothelial-injury" }, { t: 3.2, stage: "fatty-streak" },
          { t: 4.8, stage: "plaque" }, { t: 6.6, stage: "downstream-ischaemia" }, { t: 8.4, stage: "stabilised" }
        ],
        captions: [
          { t: 0, text: "A healthy lining helps the artery widen and resists clot." },
          { t: 1.6, text: "Smoking, high pressure, glucose and lipids injure the lining." },
          { t: 3.2, text: "Cholesterol-filled immune cells collect in the wall." },
          { t: 4.8, text: "A plaque with a fibrous cap grows into the channel." },
          { t: 6.6, text: "With effort, tissue beyond the narrowing gets too little oxygen." },
          { t: 8.4, text: "Medicines, not smoking and regular exercise help stabilise disease." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C1" }
};
