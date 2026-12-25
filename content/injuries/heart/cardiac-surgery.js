export default {
  id: "cardiac-surgery",
  name: "Cardiac surgery (bypass and valve, via sternotomy)",
  shortName: "Cardiac surgery",
  aka: ["CABG", "coronary artery bypass graft", "heart bypass", "open-heart surgery", "valve replacement surgery", "valve repair", "median sternotomy", "sternal precautions"],
  region: "heart",
  tissues: ["heart", "bone", "lung", "muscle"],
  onset: "acute",
  mechanismType: ["surgical", "vascular", "degenerative"],
  populations: ["older adults with coronary artery disease", "people with severe valve disease", "people needing aortic surgery or combined procedures"],
  sports: [],
  urgency: "urgent",
  summary: "Bypass or valve surgery through a split breastbone. Physiotherapy prevents lung complications and deconditioning, gets people moving safely with a healing sternum, and leads into cardiac rehabilitation.",
  keyFacts: [
    { label: "Early rhythm risk", value: "Atrial fibrillation in 20–40% of cardiac operations, typically starting on days 2–4" },
    { label: "Prehab", value: "Preoperative inspiratory muscle training is associated with less atelectasis and pneumonia" },
    { label: "Sternum", value: "Pain-guided arm use gave similar recovery to restrictive precautions in one trial" },
    { label: "Avoid relying on", value: "Incentive spirometry: no evidence of added benefit after bypass surgery" },
    { label: "After discharge", value: "Exercise-based cardiac rehabilitation, then lifelong activity" }
  ],
  overview: "Coronary artery bypass grafting (CABG) routes blood around narrowed coronary arteries, and valve surgery repairs or replaces a damaged valve. Both are commonly done through a median sternotomy (the breastbone is divided and wired back together), often using a heart–lung machine. CABG is one of the two ways to revascularise the heart, the other being percutaneous coronary intervention [r1]. Minimally invasive and catheter-based options change the wound and movement advice, so check the operation note.\n\nThe physiotherapist works before surgery (education and breathing muscle training), in intensive care and on the ward (mobility, breathing, discharge planning), and in cardiac rehabilitation. Enhanced recovery recommendations for cardiac surgery bring these steps into one perioperative pathway [r2].",

  epidemiology: {
    text: "Most operations are planned or semi-urgent procedures in middle-aged and older adults with coronary or valve disease. Postoperative atrial fibrillation complicates 20–40% of cardiac surgical procedures [r3]. Reported delirium rates after cardiac surgery vary very widely, from 4.1% to 54.9% across studies in one meta-analysis, which also linked it with older age, diabetes, preoperative depression, mild cognitive impairment, carotid stenosis, NYHA class III–IV, longer ventilation and longer intensive care stay [r4].",
    riskFactors: {
      intrinsic: [
        "Older age and frailty",
        "Diabetes, obesity and kidney disease",
        "Lung disease, inspiratory muscle weakness and current smoking (modifiable)",
        "Poor heart function, previous stroke or cognitive impairment [r4]",
        "Depression [r4]"
      ],
      extrinsic: [
        "Emergency or combined operations",
        "Longer mechanical ventilation and intensive care stay [r4]",
        "Bed rest and low activity after surgery (modifiable)"
      ]
    }
  },

  mechanism: {
    summary: "The problem that leads to surgery is usually coronary atheroma or a failing valve. The operation itself then creates a new, temporary set of problems: a divided sternum, anaesthesia, a period of heart–lung bypass, chest drains, pain and reduced mobility. Physiotherapy addresses both.",
    sequence: [
      "Coronary narrowing or valve disease causes symptoms or threatens the heart muscle.",
      "The sternum is divided and held apart to reach the heart.",
      "Bypass grafts are sewn in, or the valve is repaired or replaced.",
      "The sternum is closed, usually with wires, and drains are left in the chest.",
      "Pain, anaesthesia and lying still shrink lung volumes and weaken cough.",
      "Atrial fibrillation, delirium or infection may interrupt recovery in the first days.",
      "Bone, wounds and fitness recover over weeks to months with progressive activity."
    ],
    variants: [
      { name: "Coronary artery bypass graft", description: "Arterial grafts (often the internal thoracic artery from the chest wall, or the radial artery from the forearm) or leg vein grafts. Check every harvest wound." },
      { name: "Valve repair or replacement", description: "Mechanical valves need lifelong anticoagulation; tissue valves usually do not long term (clinical convention)." },
      { name: "Off-pump or minimally invasive surgery", description: "No heart–lung machine, or a smaller incision between the ribs; movement limits differ." }
    ]
  },

  anatomy: {
    text: "The sternum links the two sides of the rib cage and anchors pectoralis major, so pushing, pulling, coughing and arm loading all pass force across it. The heart lies just behind it in the pericardium, between the lungs, with the phrenic nerves running to the diaphragm on each side.",
    structures: [
      { name: "Sternum", role: "Front anchor of the rib cage; heals like a fracture after division" },
      { name: "Coronary arteries", role: "Supply the heart muscle; bypass grafts restore flow past blockages" },
      { name: "Heart valves", role: "Keep blood moving in one direction" },
      { name: "Lungs and pleura", role: "Gas exchange; prone to basal collapse and effusion after surgery" },
      { name: "Phrenic nerves and diaphragm", role: "Main drive for breathing in; the nerves can be irritated by surgery or cooling" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Dividing the sternum is a controlled fracture: the two halves are wired and heal through the usual stages of bone repair. Shear between the halves, poor blood supply or infection can delay union and leave an unstable, clicking sternum.\n\nAnaesthesia, a lying posture, pain and sometimes lung collapse during bypass reduce lung volumes and cause basal atelectasis, with a risk of pneumonia. Surgery and bypass also provoke inflammation and sympathetic activation which, with ischaemia and vulnerable atria, help trigger postoperative atrial fibrillation [r3].",
    structures: [
      { name: "Sternum and costal joints", effect: "Pain, stiffness, and occasionally instability or infection" },
      { name: "Lungs", effect: "Atelectasis, sputum retention, pleural effusion, pneumonia" },
      { name: "Heart", effect: "Temporary stunning and rhythm disturbance, especially atrial fibrillation [r3]" },
      { name: "Graft harvest sites", effect: "Leg or forearm pain, swelling, numbness or wound breakdown" }
    ],
    muscles: [
      { name: "Respiratory muscles", effect: "Reduced strength and shallow breathing from pain" },
      { name: "Chest wall and shoulder girdle", effect: "Guarding, stiffness and loss of strength if arm use is over-restricted" },
      { name: "Leg muscles", effect: "Rapid loss with inactivity, more marked in frail older people" }
    ],
    cellular: [
      { phase: "Haemostasis and inflammation", timing: "Days 0–7", description: "Clot and inflammatory cells fill the sternal cut and wounds." },
      { phase: "Soft callus and collagen", timing: "Weeks 1–6", description: "Fibrous and cartilaginous repair tissue bridges the bone ends; skin gains strength." },
      { phase: "Bony union and remodelling", timing: "Weeks 6 to many months", description: "Woven bone is replaced and remodelled; timing varies with age, diabetes and smoking." }
    ],
    systems: [
      { system: "Respiratory", effect: "Low lung volumes and weak cough in the first days." },
      { system: "Cardiovascular", effect: "Fluid shifts, low blood pressure on standing and arrhythmia." },
      { system: "Nervous and cognitive", effect: "Delirium, sleep disruption, stroke risk, and occasionally brachial plexus or phrenic nerve irritation." },
      { system: "Psychological", effect: "Fear of damaging the sternum or heart, low mood and anxiety." }
    ]
  },

  grading: {
    system: "Sternal Instability Scale 0–3 (manual palpation; reliability tested after transverse sternotomy in lung transplant recipients [r5], not median sternotomy)",
    grades: [
      { grade: "0", description: "Clinically stable sternum [r5]", prognosis: "Progress activity" },
      { grade: "1", description: "Slight movement or separation on stress (wording is a common clinical convention)", prognosis: "Modify loading and monitor" },
      { grade: "2", description: "Partial separation with more obvious movement (common clinical convention)", prognosis: "Surgical review" },
      { grade: "3", description: "Separated sternum with overriding edges [r5]", prognosis: "Prompt surgical review" }
    ]
  },

  timeframes: {
    summary: "Hospital stay is often about a week and bone healing takes weeks to months. Days below are typical clinical ranges, not trial results, and complications lengthen them.",
    healing: [
      { phase: "Intensive care and ward", startDay: 0, endDay: 7, description: "Weaning lines, mobility, breathing, rhythm watch" },
      { phase: "Early recovery at home", startDay: 7, endDay: 42, description: "Walking builds; arm use guided by pain or unit precautions; wound checks" },
      { phase: "Structured cardiac rehabilitation", startDay: 14, endDay: 90, description: "Aerobic and progressive resistance training" },
      { phase: "Long-term maintenance", startDay: 90, endDay: 365, description: "Lifelong activity and risk factor control" }
    ],
    milestones: [
      { label: "Out of bed and first steps", day: 1, note: "When stable (clinical convention)" },
      { label: "Stairs before discharge", day: 5, note: "Clinical convention" },
      { label: "Bone healing usually well advanced", day: 56, note: "About 6–8 weeks is a common clinical convention" }
    ],
    returnToSport: "Walking starts in hospital. Light work and driving often resume after several weeks, and heavy manual work or vigorous sport after about 3 months, once the surgeon is satisfied (clinical convention; follow local licensing rules for driving)."
  },

  clinicalPresentation: {
    symptoms: [
      "Sternal, shoulder, back or harvest-site pain, worse with coughing",
      "Breathlessness, fatigue and poor sleep",
      "Palpitations or dizziness with arrhythmia or low blood pressure",
      "Sternal clicking or movement",
      "Low mood, anxiety or poor concentration"
    ],
    signs: [
      "Shallow breathing, weak cough, reduced breath sounds at the bases",
      "Low oxygen saturation or an oxygen requirement",
      "Irregular or fast pulse",
      "Wound redness or discharge, fever",
      "Ankle swelling, especially in a vein-harvest leg",
      "Fluctuating attention or agitation (delirium)"
    ]
  },

  assessment: {
    subjective: [
      "Operation performed, date, grafts and harvest sites, approach and complications",
      "Preoperative mobility, work, home set-up, support and goals",
      "Lung disease, smoking, sleep apnoea and shoulder or back problems",
      "Pain at rest and with cough, nausea, dizziness, sleep",
      "Sternal clicking, wound discharge, palpitations",
      "Mood, confusion and what the person has been told about their arms"
    ],
    observation: ["Lines, drains, pacing wires, catheter and oxygen device", "Breathing pattern, respiratory rate and ability to cough", "All wounds, colour, sweating, oedema"],
    palpation: ["Chest expansion, comparing sides", "Gentle sternal stability check during a supported cough or arm movement", "Calf tenderness and pitting oedema"],
    rangeOfMotion: ["Shoulder flexion and abduction within comfort", "Neck and thoracic movement", "Ankle and knee range after vein harvest"],
    strength: ["Sit-to-stand performance", "Grip strength", "Leg strength with submaximal tasks; defer heavy upper limb testing early"],
    neuro: ["Delirium screen (for example the 4AT or CAM-ICU)", "Arm and hand sensation and power for brachial plexus injury", "New focal signs: treat as stroke"],
    functional: ["Bed mobility and transfers without heavy arm pushing", "Walking distance, aid and saturation", "Stairs", "Short Physical Performance Battery [r6]"],
    specialTests: [
      { name: "Sternal Instability Scale", purpose: "Grade sternal movement", procedure: "Palpate along the sternum while the person performs arm or trunk movements or coughs, and grade 0–3.", positive: "Any palpable movement; higher grades mean more separation [r5].", refs: ["r5"] },
      { name: "Maximal inspiratory pressure", purpose: "Screen inspiratory muscle strength before surgery", procedure: "Maximal effort against an occluded mouthpiece, best of repeated trials.", positive: "Low values against reference norms support inspiratory muscle training.", refs: [] },
      { name: "Six-minute walk test", purpose: "Capacity before discharge or entry to rehabilitation", procedure: "Walk a marked course for 6 minutes with monitoring.", positive: "No cut-off used here; track change and symptoms.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Short Physical Performance Battery", use: "Physical function after surgery [r6]" },
      { name: "Six-minute walk distance", use: "Exercise capacity" },
      { name: "SF-36 or EQ-5D", use: "Health-related quality of life [r7]" },
      { name: "Hospital Anxiety and Depression Scale", use: "Mood screening" }
    ],
    imaging: [
      { modality: "Chest radiograph", indication: "Routine after surgery and with deterioration", findings: "Atelectasis, effusion, pneumothorax, line positions, sternal wires" },
      { modality: "ECG and telemetry", indication: "Continuous early, then with symptoms", findings: "Atrial fibrillation, heart block, ischaemia" },
      { modality: "Echocardiogram", indication: "Low output, suspected tamponade or valve check", findings: "Pericardial fluid, ventricular and valve function" },
      { modality: "Bloods", indication: "Daily early", findings: "Haemoglobin, potassium and magnesium, kidney function, INR, infection markers" },
      { modality: "CT chest", indication: "Suspected deep sternal infection or non-union", findings: "Collections and sternal separation" }
    ]
  },

  differentials: [
    { name: "Acute coronary syndrome or graft failure", id: "acute-coronary-syndrome", distinguishing: "New ischaemic chest pain, ECG change or haemodynamic change rather than pain reproduced by movement." },
    { name: "Pericarditis after surgery", id: "myocarditis-pericarditis", distinguishing: "Sharp pain eased by sitting forward, rub, effusion, days to weeks after surgery." },
    { name: "Cardiac tamponade", distinguishing: "Falling blood pressure, fast pulse, distended neck veins, sudden drop in drain output: emergency." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, desaturation, pleuritic pain or a swollen calf." },
    { name: "Pneumonia", id: "pneumonia", distinguishing: "Fever, purulent sputum, new consolidation." },
    { name: "Atrial fibrillation", id: "atrial-fibrillation", distinguishing: "Irregular pulse with fatigue or dizziness, confirmed on ECG." }
  ],
  redFlags: [
    "Crushing chest pain, collapse, sudden low blood pressure or sustained fast rhythm: stop and activate the rapid response team.",
    "Possible tamponade, early or days to weeks later (new breathlessness, faintness, unusual fatigue, falling blood pressure, fast pulse, distended neck veins), especially if anticoagulated: emergency, call the rapid response team or an ambulance.",
    "Sudden breathlessness or desaturation, or a sudden change in drain output: call for urgent medical review.",
    "Red, hot or discharging sternal wound, fever, or new clicking or separation: same-day surgical review.",
    "New face, arm, leg or speech change: activate the stroke pathway.",
    "Hot swollen calf: assess for deep vein thrombosis before further mobilising."
  ],

  management: {
    principles: "Prepare before surgery where time allows, get the person upright and walking early, match arm loading to comfort and sternal stability within the surgeon's instructions, watch rhythm and wounds, and hand over to cardiac rehabilitation. Pain control is a precondition for breathing, coughing and moving.",
    medical: [
      { name: "Surgical revascularisation or valve surgery", description: "Chosen by a heart team using anatomy, heart function, risk and the person's goals [r1].", evidence: "strong", recommendation: "recommended", refs: ["r1"] },
      { name: "Atrial fibrillation prevention and control", description: "Beta-blockers are the best-established prevention [r3]. Expect a blunted heart rate response during exercise; rate control is usual, with rhythm control for instability.", evidence: "strong", recommendation: "recommended", refs: ["r3", "r8"] },
      { name: "Multimodal enhanced recovery care", description: "Consensus recommendations cover preparation, analgesia, temperature, glucose, drains and early recovery [r2].", evidence: "moderate", recommendation: "recommended", refs: ["r2"] },
      { name: "Anticoagulation and antiplatelet therapy", description: "Depends on grafts, valve type and rhythm. Check INR before resisted or balance work and protect against falls.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Preoperative inspiratory muscle training", description: "Associated with less atelectasis and pneumonia and shorter stay across cardiac and abdominal surgery, with bias concerns [r9]. In high-risk elective CABG patients, pulmonary complications occurred in 18% with training and 35% with usual care [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r9", "r10"] },
      { name: "Early mobilisation", description: "Sitting out and walking from the first day when stable. It did better than no treatment on complications, function and stay, though one approach was not shown to beat another [r11]; a later meta-analysis found no significant effect on length of stay [r12].", evidence: "limited", recommendation: "recommended", refs: ["r11", "r12"] },
      { name: "Deep breathing with positive expiratory pressure", description: "In 181 patients, 30 breaths hourly gave better oxygenation on day 2 than 10 hourly; lung function did not differ [r13]. Use for those with low volumes, alongside mobility.", evidence: "limited", recommendation: "consider", refs: ["r13"] },
      { name: "Incentive spirometry as a routine add-on", description: "No evidence of benefit over other techniques or preoperative education for pulmonary complications after CABG [r14].", evidence: "limited", recommendation: "not-recommended", refs: ["r14"] },
      { name: "Pain-guided sternal precautions", description: "Letting pain and discomfort set the limit for daily arm use gave similar function, pain and quality of life to 4–6 weeks of restriction in a trial of 72 adults [r6]. 'Keep your move in the tube' (upper arms kept close to the trunk when loading) is a related approach; a scoping review found it and modified precautions appear as safe as standard ones, but more trials are needed [r15]. This does not mean unlimited lifting: follow the surgeon's instruction, and expect tighter limits with a high-risk or unstable sternum (common clinical convention).", evidence: "moderate", recommendation: "consider", refs: ["r6", "r15"] },
      { name: "Blanket weight limits for every sternotomy", description: "Weight limits lack supporting evidence and do not reflect the loads of everyday tasks [r16]. Individualise instead.", evidence: "limited", recommendation: "not-recommended", refs: ["r16"] },
      { name: "Resistance training", description: "Appears safe and feasible after sternotomy and may add to aerobic training; progress with functional, task-specific work [r16].", evidence: "limited", recommendation: "recommended", refs: ["r16"] },
      { name: "Exercise-based cardiac rehabilitation (coronary disease)", description: "Compared with no exercise it likely reduces death and all-cause hospital admission and reduces heart attack at 6–12 months [r7].", evidence: "strong", recommendation: "recommended", refs: ["r7"] },
      { name: "Exercise-based rehabilitation after valve surgery", description: "Trials are too small and weak to show effects on death, admissions or quality of life [r17]. Offer it for function, with that uncertainty stated.", evidence: "very-limited", recommendation: "consider", refs: ["r17"] }
    ],
    education: [
      "Your breastbone is healing; moving is safe when it is comfortable and there is no clicking",
      "Support your chest with a pillow or crossed arms when you cough",
      "Walk little and often, and add a bit each day",
      "Report palpitations, fever, wound changes, clicking or new breathlessness",
      "Low mood and poor sleep are common; tell your team"
    ]
  },

  rehab: {
    overview: "Progress by stability, symptoms and function, not the calendar. Use breathlessness and exertion ratings, because beta-blockers and atrial fibrillation make heart rate targets unreliable. Doses are common clinical conventions; units differ on arm precautions.",
    stages: [
      {
        name: "Before surgery",
        timeframe: "Days to weeks before an elective operation",
        goals: ["Raise inspiratory strength", "Teach cough support, transfers and early walking", "Plan discharge"],
        precautions: ["Do not start aerobic or strength training with unstable angina, exertional syncope or symptomatic severe aortic stenosis; refer back to cardiology or the surgeon first (clinical convention)"],
        exercises: [
          { name: "Threshold inspiratory muscle training", dosage: "About 30% of maximal inspiratory pressure, progressed by effort, 20 minutes daily for 2 weeks or more", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } },
          { name: "Supported cough and huff practice", dosage: "3 huffs and a cough, several rounds, daily", figure: { pose: "ex-splint-cough", view: "lateral", props: ["chair", "pillow"] } },
          { name: "Sit-to-stand with arms folded", dosage: "2–3 × 8, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Walking", dosage: "Within symptom limits, most days" }
        ],
        progressionCriteria: ["Can demonstrate cough support and safe transfer", "Uses the trainer correctly without symptoms"]
      },
      {
        name: "Intensive care and ward",
        timeframe: "Days 0–7",
        goals: ["Clear the chest and restore lung volumes", "Walk and climb stairs for discharge", "Prevent delirium and deconditioning"],
        precautions: ["Check drains, pacing wires, lines, rhythm and blood pressure first", "Do not mobilise during the observation period after pacing wire or drain removal (clinical convention; follow local policy)", "Surgeon's sternal and harvest-site instructions", "Hold with uncontrolled arrhythmia, low blood pressure or escalating support"],
        exercises: [
          { name: "Deep breathing (with expiratory pressure if used)", dosage: "Up to 30 breaths each waking hour in the first days", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Splinted huff and cough", dosage: "Hourly while secretions are present", figure: { pose: "ex-splint-cough", view: "lateral", props: ["chair", "pillow"] } },
          { name: "Ankle pumps", dosage: "10 each waking hour", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand, arms across the chest", dosage: "1–3 × 3–8, 2–3 times daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Progressive walking", dosage: "From a few metres to 5–10 minutes, 3–4 times daily, rating 11–12 on the 6–20 scale" }
        ],
        progressionCriteria: ["Stable rhythm and observations", "Saturation at target on minimal or no oxygen", "Independent transfers, walking and needed stairs"]
      },
      {
        name: "Early home recovery",
        timeframe: "Weeks 1–6",
        goals: ["Build walking", "Restore comfortable shoulder movement", "Self-monitor wounds and symptoms"],
        precautions: ["Stop arm tasks that cause sternal pain or clicking", "No heavy lifting, pushing or pulling outside the unit's limits"],
        exercises: [
          { name: "Walking", dosage: "Build to 30 minutes daily, rating 11–13" },
          { name: "Both-arm shoulder flexion", dosage: "1–2 × 10, daily, within comfort, arms moving together", figure: { pose: "ex-shoulder-flexion", view: "lateral" } },
          { name: "Calf raises with light support", dosage: "2 × 10, daily", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Step-ups", dosage: "2 × 8, daily, light hand support", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } }
        ],
        progressionCriteria: ["Wounds healing and sternum stable", "Walks 20–30 minutes without new symptoms", "Pain controlled with daily tasks"]
      },
      {
        name: "Cardiac rehabilitation",
        timeframe: "About weeks 2–12",
        goals: ["Raise aerobic capacity and strength", "Return to work, driving and hobbies", "Reduce cardiovascular risk"],
        precautions: ["Check symptoms, wounds, blood pressure, rhythm and medicines each session", "Anticoagulation and falls"],
        exercises: [
          { name: "Cycle or treadmill", dosage: "20–40 minutes, 3–5 days weekly, rating 11–14", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Leg strengthening", dosage: "1–3 × 10–15, 2–3 days weekly, no breath-holding", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Seated or band row", dosage: "1–2 × 10–15, light, progressed if the sternum stays stable and comfortable", figure: { pose: "ex-row", view: "lateral" } },
          { name: "Wall press-up", dosage: "Introduce when cleared and pain-free, 1–2 × 8–10", figure: { pose: "ex-wall-slide", view: "lateral", props: ["wall"] } }
        ],
        progressionCriteria: ["Higher workload at the same exertion", "Upper limb loads for daily and work tasks without pain or movement", "Independent home plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Sternum stable and wounds healed", "Symptom-free at the required effort with stable rhythm and blood pressure", "Medical clearance for vigorous activity, contact sport or heavy manual work", "Anticoagulated people: collision risk discussed"],
    tests: ["Exercise or cardiopulmonary exercise test where indicated", "Six-minute walk test", "Task-specific lifting trial"]
  },

  prognosis: "Most people regain independence and improve over the first months, but frailty, lung disease, stroke, delirium and wound infection slow recovery. Postoperative atrial fibrillation is associated with longer stay and later atrial fibrillation, stroke, heart failure and death, although causation is uncertain [r8]. Grafts and valves can fail over years, so risk factor control and follow-up continue.",
  prevention: [
    "Stop smoking before and after surgery",
    "Train inspiratory muscles before elective surgery in higher-risk people [r9,r10]",
    "Control glucose, blood pressure and lipids",
    "Mobilise early and avoid bed rest [r11]"
  ],
  clinicalPearls: [
    "Ask which conduit was used: a sore forearm or swollen leg may limit more than the chest",
    "Over-restriction creates its own disability; ask what the person is afraid to do",
    "A sudden fall in exercise tolerance on day 2–4 is often new atrial fibrillation: take the pulse",
    "New left lower zone signs or a raised hemidiaphragm can point to phrenic nerve irritation"
  ],
  related: ["valvular-heart-disease", "stable-coronary-artery-disease", "acute-coronary-syndrome", "atrial-fibrillation", "lung-cancer-thoracic-surgery", "postoperative-pulmonary-complications"],

  safety: {
    beforeTreatment: [
      "Operation note, surgeon's mobility and sternal instructions, and any overnight events",
      "Heart rate, rhythm, blood pressure, temperature, respiratory rate and saturation with oxygen order",
      "Haemoglobin, potassium and magnesium, INR or anticoagulation, glucose",
      "Drains, epicardial pacing wires, central and arterial lines, catheter, infusions such as inotropes",
      "Pain score and timing of analgesia; delirium screen"
    ],
    stopCriteria: [
      "New or rapid irregular rhythm, chest pain, faintness or a marked fall in blood pressure: stop, sit or lie, call the nurse or rapid response team (clinical convention; follow local policy)",
      "Saturation below the ordered target, or rapidly rising breathlessness (clinical convention; follow local policy)",
      "Sudden increase or stoppage in drain output, wound bleeding or separation",
      "Breathlessness, faintness, fast pulse, falling blood pressure or distended neck veins: suspect tamponade and call the rapid response team; after day 2 the signs can be vague [r19]",
      "New neurological signs: activate the stroke pathway"
    ],
    precautions: [
      "Follow the unit's sternal precautions; avoid one-sided heavy pushing and pulling under the arms during transfers",
      "Keep drains below the chest and protect pacing wires and lines when moving; do not clamp a drain, and check whether suction may be disconnected before walking (clinical convention; follow local policy)",
      "Pacing wire removal can rarely cause bleeding and tamponade [r18]: hold exercise for the local bed rest and observation period, then check observations and symptoms before mobilising (clinical convention; follow local policy)",
      "If the heart is being paced or depends on pacing, check the settings, battery and connections with nursing staff before moving (clinical convention)",
      "Falls care and bleeding risk with anticoagulants",
      "Hand hygiene and wound infection precautions"
    ]
  },

  references: [
    { id: "r1", citation: "Lawton JS, Tamis-Holland JE, Bangalore S, et al. 2021 ACC/AHA/SCAI Guideline for Coronary Artery Revascularization. J Am Coll Cardiol. 2022;79(2):e21-e129.", pmid: "34895950", doi: "10.1016/j.jacc.2021.09.006", type: "clinical-practice-guideline", year: 2022 },
    { id: "r2", citation: "Engelman DT, Ben Ali W, Williams JB, et al. Guidelines for Perioperative Care in Cardiac Surgery: Enhanced Recovery After Surgery Society Recommendations. JAMA Surg. 2019;154(8):755-766.", pmid: "31054241", doi: "10.1001/jamasurg.2019.1153", type: "consensus-statement", year: 2019 },
    { id: "r3", citation: "Dobrev D, Aguilar M, Heijman J, et al. Postoperative atrial fibrillation: mechanisms, manifestations and management. Nat Rev Cardiol. 2019;16(7):417-436.", pmid: "30792496", doi: "10.1038/s41569-019-0166-5", type: "narrative-review", year: 2019 },
    { id: "r4", citation: "Chen H, Mo L, Hu H, et al. Risk factors of postoperative delirium after cardiac surgery: a meta-analysis. J Cardiothorac Surg. 2021;16(1):113.", pmid: "33902644", doi: "10.1186/s13019-021-01496-w", type: "meta-analysis", year: 2021 },
    { id: "r5", citation: "Fuller LM, El-Ansary D, Button B, et al. Reliability of sternal instability scale (SIS) for transverse sternotomy in lung transplantation (LTX). Physiother Theory Pract. 2018;34(12):931-934.", pmid: "29369002", doi: "10.1080/09593985.2018.1431342", type: "cohort", year: 2018 },
    { id: "r6", citation: "Katijjahbe MA, Granger CL, Denehy L, et al. Standard restrictive sternal precautions and modified sternal precautions had similar effects in people after cardiac surgery via median sternotomy ('SMART' Trial): a randomised trial. J Physiother. 2018;64(2):97-106.", pmid: "29602750", doi: "10.1016/j.jphys.2018.02.013", type: "rct", year: 2018 },
    { id: "r7", citation: "Dibben G, de Vries FB, Faulkner J, et al. Exercise-based cardiac rehabilitation for coronary heart disease. Cochrane Database Syst Rev. 2026;9(9):CD001800.", pmid: "42754260", doi: "10.1002/14651858.CD001800.pub5", type: "systematic-review", year: 2026 },
    { id: "r8", citation: "Gaudino M, Di Franco A, Rong LQ, et al. Postoperative atrial fibrillation: from mechanisms to treatment. Eur Heart J. 2023;44(12):1020-1039.", pmid: "36721960", doi: "10.1093/eurheartj/ehad019", type: "narrative-review", year: 2023 },
    { id: "r9", citation: "Katsura M, Kuriyama A, Takeshima T, et al. Preoperative inspiratory muscle training for postoperative pulmonary complications in adults undergoing cardiac and major abdominal surgery. Cochrane Database Syst Rev. 2015;2015(10):CD010356.", pmid: "26436600", doi: "10.1002/14651858.CD010356.pub2", type: "systematic-review", year: 2015 },
    { id: "r10", citation: "Hulzebos EH, Helders PJ, Favié NJ, et al. Preoperative intensive inspiratory muscle training to prevent postoperative pulmonary complications in high-risk patients undergoing CABG surgery: a randomized clinical trial. JAMA. 2006;296(15):1851-7.", pmid: "17047215", doi: "10.1001/jama.296.15.1851", type: "rct", year: 2006 },
    { id: "r11", citation: "Ramos Dos Santos PM, Aquaroni Ricci N, Aparecida Bordignon Suster É, et al. Effects of early mobilisation in patients after cardiac surgery: a systematic review. Physiotherapy. 2017;103(1):1-12.", pmid: "27931870", doi: "10.1016/j.physio.2016.08.003", type: "systematic-review", year: 2017 },
    { id: "r12", citation: "Chen B, Xie G, Lin Y, et al. A systematic review and meta-analysis of the effects of early mobilization therapy in patients after cardiac surgery. Medicine (Baltimore). 2021;100(15):e25314.", pmid: "33847630", doi: "10.1097/MD.0000000000025314", type: "meta-analysis", year: 2021 },
    { id: "r13", citation: "Urell C, Emtner M, Hedenström H, et al. Deep breathing exercises with positive expiratory pressure at a higher rate improve oxygenation in the early period after cardiac surgery--a randomised controlled trial. Eur J Cardiothorac Surg. 2011;40(1):162-7.", pmid: "21146420", doi: "10.1016/j.ejcts.2010.10.018", type: "rct", year: 2011 },
    { id: "r14", citation: "Freitas ER, Soares BG, Cardoso JR, et al. Incentive spirometry for preventing pulmonary complications after coronary artery bypass graft. Cochrane Database Syst Rev. 2012;2012(9):CD004466.", pmid: "22972072", doi: "10.1002/14651858.CD004466.pub3", type: "systematic-review", year: 2012 },
    { id: "r15", citation: "Wiens K, Hayden KA, Park L, et al. Post-sternotomy movement strategies in adults: a scoping review. Eur J Cardiovasc Nurs. 2024;23(5):435-440.", pmid: "38167748", doi: "10.1093/eurjcn/zvad109", type: "systematic-review", year: 2024 },
    { id: "r16", citation: "Pengelly J, Pengelly M, Lin KY, et al. Resistance Training Following Median Sternotomy: A Systematic Review and Meta-Analysis. Heart Lung Circ. 2019;28(10):1549-1559.", pmid: "31208899", doi: "10.1016/j.hlc.2019.05.097", type: "meta-analysis", year: 2019 },
    { id: "r17", citation: "Abraham LN, Sibilitz KL, Berg SK, et al. Exercise-based cardiac rehabilitation for adults after heart valve surgery. Cochrane Database Syst Rev. 2021;5(5):CD010876.", pmid: "33962483", doi: "10.1002/14651858.CD010876.pub3", type: "systematic-review", year: 2021 },
    { id: "r18", citation: "Cote CL, Baghaffar A, Tremblay P, et al. Incidence of tamponade following temporary epicardial pacing wire removal. J Card Surg. 2020;35(6):1247-1252.", pmid: "32302035", doi: "10.1111/jocs.14564", type: "cohort", year: 2020 },
    { id: "r19", citation: "Leiva EH, Carreño M, Bucheli FR, et al. Factors associated with delayed cardiac tamponade after cardiac surgery. Ann Card Anaesth. 2018;21(2):158-166.", pmid: "29652277", doi: "10.4103/aca.ACA_147_17", type: "case-control", year: 2018 }
  ],

  animation: {
    title: "Recovering from surgery through the breastbone",
    phases: [
      {
        type: "moi", label: "After surgery", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "bed-supine", root: { x: 0 } },
          { t: 2.0, pose: "bed-semi", root: { x: 0 } },
          { t: 4.0, pose: "bed-edge", root: { x: 0 } },
          { t: 5.5, pose: "ex-splint-cough", root: { x: 0 } }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [2.0, 7], at: "chest" }],
        captions: [
          { t: 0, text: "Lying flat and sore after surgery, the lungs do not fill well." },
          { t: 2.0, text: "Sitting up opens the lower lungs; then the person sits on the bed edge." },
          { t: 5.5, text: "Supporting the chest makes huffing and coughing easier." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Behind the breastbone sits the heart." }] },
      {
        type: "closeup", label: "The operation", duration: 13, scene: "heart-anterior",
        actions: [
          { t: 0, do: "hide", target: "sternum" },
          { t: 0, do: "show", target: "dividedSternum" },
          { t: 0.2, do: "label", target: "dividedSternum", at: "sternumMid", text: "Breastbone" },
          { t: 0.8, do: "split", target: "dividedSternum", amount: 1, dur: 1.2 },
          { t: 1.0, do: "label", target: "dividedSternum", at: "sternumMid", text: "Breastbone divided" },
          { t: 2.2, do: "fade", target: "dividedSternum", to: 0 },
          { t: 2.4, do: "camera", at: "proximalLAD", zoom: 1.7, dur: 1 },
          { t: 2.6, do: "narrow", target: "leftAnteriorDescending", at: 0.42, amount: 0.8 },
          { t: 3.0, do: "label", target: "leftAnteriorDescending", at: "proximalLAD", text: "Narrowed artery" },
          { t: 4.8, do: "insert", target: "bypassGraft", dur: 1.4 },
          { t: 5.2, do: "label", target: "bypassGraft", at: "graftMid", text: "Bypass graft" },
          { t: 7.4, do: "camera", zoom: 1, dur: 1 },
          { t: 7.6, do: "fibrillate", target: "leftAtrium" },
          { t: 7.6, do: "fibrillate", target: "rightAtrium" },
          { t: 7.8, do: "label", target: "rightAtrium", at: "sinoatrialNode", text: "Atria can fibrillate" },
          { t: 9.6, do: "reset", target: "leftAtrium" },
          { t: 9.6, do: "reset", target: "rightAtrium" },
          { t: 9.8, do: "fade", target: "dividedSternum", to: 1 },
          { t: 10.2, do: "split", target: "dividedSternum", amount: 0, dur: 1.2 },
          { t: 11.2, do: "insert", target: "sternalWires", dur: 1 },
          { t: 11.4, do: "label", target: "sternalWires", at: "sternumMid", text: "Closed with wires" }
        ],
        captions: [
          { t: 0, text: "The surgeon divides the sternum to reach the heart." },
          { t: 2.6, text: "Bypass surgery targets arteries narrowed by plaque; valve surgery fixes a valve." },
          { t: 4.8, text: "A graft carries blood past the narrowing." },
          { t: 7.6, text: "In the first days the atria can fibrillate: check the pulse." },
          { t: 9.8, text: "The breastbone is closed, usually with wires, and must now heal." }
        ]
      },
      {
        type: "micro", label: "Sternum healing", duration: 10, tissue: "bone-fracture",
        stages: [
          { t: 0, stage: "fracture" }, { t: 2.0, stage: "haematoma" }, { t: 4.0, stage: "soft-callus" },
          { t: 6.0, stage: "hard-callus" }, { t: 8.0, stage: "remodelling" }
        ],
        captions: [
          { t: 0, text: "The divided breastbone heals like a fracture." },
          { t: 2.0, text: "Blood clot and inflammatory cells arrive first." },
          { t: 4.0, text: "Soft repair tissue bridges the gap; big shearing loads can disrupt it." },
          { t: 6.0, text: "New bone unites the two halves over weeks." },
          { t: 8.0, text: "Comfortable, graded loading helps restore strength and function." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C2" }
};
