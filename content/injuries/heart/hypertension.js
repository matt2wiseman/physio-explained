export default {
  id: "hypertension",
  name: "Hypertension",
  shortName: "Hypertension",
  aka: ["high blood pressure", "HTN", "raised blood pressure", "arterial hypertension", "essential hypertension", "primary hypertension", "resistant hypertension"],
  region: "heart",
  tissues: ["vascular", "heart", "kidney"],
  onset: "gradual",
  mechanismType: ["metabolic", "genetic", "degenerative"],
  populations: ["adults, more often with increasing age", "people with obesity, type 2 diabetes or chronic kidney disease", "people with a family history", "people seen by physiotherapists for any other reason"],
  sports: [],
  urgency: "routine",
  summary: "Persistently raised arterial blood pressure, usually without symptoms, that damages the heart, brain, kidneys and vessels over years. Exercise is a core treatment; very high readings need a clear plan.",
  keyFacts: [
    { label: "Definition (Australia)", value: "Clinic blood pressure of 140/90 mmHg or higher is the usual threshold for further assessment and treatment decisions [r1]" },
    { label: "Incidence", value: "About 626 million women and 652 million men aged 30–79 years had hypertension worldwide in 2019 [r2]" },
    { label: "Key test", value: "Correctly taken repeated clinic readings, confirmed by ambulatory or home monitoring [r1,r3]" },
    { label: "Exercise effect", value: "Resting systolic pressure falls with every main training type; isometric training had the largest pooled fall [r4]" },
    { label: "Typical course", value: "Long term. Usually controlled rather than cured, with lifestyle change and often medicines" }
  ],
  overview: "Hypertension is a sustained rise in the pressure inside the systemic arteries. The National Heart Foundation of Australia guideline advises a treatment decision based on accurately measured pressure together with absolute cardiovascular disease risk, and offers ambulatory or home monitoring when clinic pressure is 140/90 mmHg or higher [r1]. That guideline dates from 2016; overall cardiovascular risk is now estimated in Australia with the 2023 guideline and its calculator [r13]. European guidance published in 2024 also describes an \"elevated blood pressure\" category below the hypertension threshold, so wording differs between countries [r5].\n\nMost people feel well. The harm builds slowly in the heart, brain, kidneys, eyes and large arteries. Lowering pressure works: in a meta-analysis of large trials, each 10 mmHg fall in systolic pressure reduced major cardiovascular events by about 20% (relative risk 0.80) [r6].\n\nFor physiotherapists hypertension matters twice. It is often an unrecognised comorbidity in people referred for something else, and exercise is one of its treatments.",

  epidemiology: {
    text: "From 1990 to 2019 the number of people aged 30–79 years with hypertension about doubled, while the age-standardised prevalence stayed stable [r2]. In 2019 only 59% of women and 49% of men with hypertension reported a previous diagnosis, and control was achieved in 23% of women and 18% of men [r2]. A single screening reading in clinic is therefore a useful thing for a physiotherapist to take. Body weight, sodium intake and alcohol are recognised modifiable influences [r7,r8,r9].",
    riskFactors: {
      intrinsic: ["Older age (non-modifiable)", "Family history and genetic background (non-modifiable)", "Chronic kidney disease and type 2 diabetes", "Obstructive sleep apnoea and hormonal causes (secondary hypertension; often treatable)"],
      extrinsic: ["Excess body weight [r7]", "High dietary salt and low intake of fruit and vegetables [r8,r10]", "Alcohol, particularly more than two drinks a day [r9]", "Physical inactivity [r11]", "Medicines and substances that raise pressure, such as some anti-inflammatories, decongestants and stimulants (clinical convention)"]
    }
  },

  mechanism: {
    summary: "Pressure is the product of how much blood the heart pumps and how much the small arteries resist it. In most adults no single cause is found: salt handling, sympathetic drive, the renin–angiotensin–aldosterone system, body weight and stiffening arteries combine. A smaller group has a secondary cause, such as kidney or adrenal disease.",
    sequence: [
      "Inherited susceptibility and lifestyle factors gradually shift blood pressure upwards.",
      "Small arteries stay narrower than they should, so peripheral resistance rises.",
      "Large arteries stiffen with age, raising systolic pressure and widening pulse pressure.",
      "The left ventricle pumps against a higher load and its wall thickens.",
      "The artery lining is injured, which favours atheroma.",
      "Kidney, retinal and brain microvessels are damaged, which can push pressure higher still."
    ],
    variants: [
      { name: "Primary (essential) hypertension", description: "No single identifiable cause; the usual form." },
      { name: "Secondary hypertension", description: "Caused by kidney disease, adrenal hormone excess, sleep apnoea, medicines and other conditions. Suspect it when onset is early, abrupt or resistant." },
      { name: "White-coat and masked hypertension", description: "White-coat: high in clinic but not outside. Masked: normal in clinic but high outside, which carries substantially increased cardiovascular risk [r3]." },
      { name: "Resistant hypertension", description: "Not controlled despite several medicines. Needs medical review of adherence, measurement and secondary causes (clinical convention)." }
    ]
  },

  anatomy: {
    text: "The left ventricle ejects blood into the aorta, which stretches in systole and recoils in diastole to smooth the flow. Small muscular arteries and arterioles set resistance, controlled by sympathetic nerves, circulating hormones and the endothelium. The kidneys set long-term pressure through salt and water balance, and baroreceptors in the carotid sinus and aortic arch correct short-term changes.",
    structures: [
      { name: "Left ventricle", role: "Generates pressure and adapts its wall to the load it faces" },
      { name: "Aorta and large arteries", role: "Cushion each pulse and conduct blood" },
      { name: "Arterioles", role: "Main site of resistance and of rapid pressure control" },
      { name: "Endothelium", role: "Releases nitric oxide and other signals that relax or constrict the vessel" },
      { name: "Kidneys", role: "Regulate salt, water and renin release" },
      { name: "Baroreceptors and autonomic nerves", role: "Adjust heart rate and vessel tone from beat to beat" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Sustained high pressure raises wall stress in every artery and in the left ventricle. Arterioles remodel with a thicker wall and narrower lumen, which keeps resistance high. Large arteries lose elastin function and stiffen.\n\nThe left ventricle responds by thickening (left ventricular hypertrophy), relaxes less well and can eventually fail. Injury to the endothelium favours atheroma in the coronary, carotid and leg arteries. These forms of damage to the heart, retina, brain, kidneys and large arteries are the target organs that define an emergency when the injury is acute [r12].",
    structures: [
      { name: "Left ventricle", effect: "Hypertrophy, diastolic dysfunction and later heart failure" },
      { name: "Coronary, carotid and peripheral arteries", effect: "Atheroma with angina, stroke or claudication" },
      { name: "Aorta", effect: "Stiffening, aneurysm and dissection risk" },
      { name: "Brain", effect: "Ischaemic and haemorrhagic stroke, small vessel disease and cognitive change" },
      { name: "Kidneys and retina", effect: "Protein leak, falling filtration and retinopathy" }
    ],
    muscles: [
      { name: "Skeletal muscle arterioles", effect: "Higher resting tone and fewer capillaries can limit blood flow during work" },
      { name: "Exercising muscle", effect: "A large or sustained contraction raises pressure while it lasts, more so with breath-holding" },
      { name: "Peripheral muscle", effect: "Deconditioning is common with inactivity and obesity and reduces exercise tolerance" }
    ],
    cellular: [
      { phase: "Endothelial dysfunction", timing: "Early, before symptoms", description: "Less nitric oxide, more oxidative stress and a more constricting, leaky lining." },
      { phase: "Vascular remodelling", timing: "Years", description: "Smooth muscle cells rearrange and grow; collagen replaces elastic tissue." },
      { phase: "Cardiac remodelling", timing: "Years", description: "Heart muscle cells enlarge and fibrosis stiffens the wall." },
      { phase: "Atherothrombosis", timing: "Years to decades", description: "Lipid and inflammatory cells collect in the artery wall; a plaque can rupture and clot." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Coronary disease, heart failure, atrial fibrillation" },
      { system: "Nervous", effect: "Stroke and vascular cognitive impairment; sympathetic over-activity" },
      { system: "Renal and endocrine", effect: "Renin–angiotensin–aldosterone activation and progressive kidney damage" },
      { system: "Visual", effect: "Retinal vessel damage" },
      { system: "Psychological", effect: "A silent condition, so motivation and medicine adherence are often the difficulty" }
    ]
  },

  grading: {
    system: "Clinic blood pressure bands used in Australian practice (check current local guidance)",
    grades: [
      { grade: "Below 140/90 mmHg", description: "Below the usual Australian hypertension threshold [r1]. Target for uncomplicated treated hypertension is under 140/90, or lower if tolerated [r1].", prognosis: "Lower risk, still judged on total cardiovascular risk" },
      { grade: "140/90 mmHg or higher", description: "Offer ambulatory or home monitoring to confirm [r1]. Treatment depends on absolute risk and organ damage [r1]." },
      { grade: "160/100 mmHg or higher, persisting", description: "Start antihypertensive medicine even when absolute risk is low [r1]." },
      { grade: "180/110 mmHg or higher", description: "Severely raised. Acute organ damage turns this into a hypertensive emergency; the number is a clinical convention, the organ damage defines the emergency [r12]." }
    ]
  },

  timeframes: {
    summary: "A lifelong condition. The phases below describe a rehabilitation course rather than tissue healing; times are typical, not fixed.",
    healing: [
      { phase: "Assessment and safety screen", startDay: 0, endDay: 14, description: "Confirm the reading, check medicines, symptoms and medical clearance." },
      { phase: "Building activity", startDay: 7, endDay: 84, description: "Progress aerobic, resistance and isometric training; blood pressure change builds over weeks." },
      { phase: "Long-term maintenance", startDay: 84, endDay: 365, description: "Gains last only while training and other measures continue (clinical convention)." }
    ],
    milestones: [
      { label: "Safe to start moderate activity", day: 7, note: "Once resting readings and symptoms are acceptable (clinical convention)" },
      { label: "First blood pressure review", day: 56, note: "Home readings often reviewed after about 8 weeks (clinical convention)" },
      { label: "Independent weekly routine", day: 84 }
    ],
    returnToSport: "Most people with controlled blood pressure can take part in sport. Uncontrolled pressure or target organ damage needs medical review before vigorous or heavy strength work (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: [
      "Usually none",
      "Headache, dizziness or blurred vision may occur with very high pressure but are unreliable guides",
      "Symptoms of organ damage: chest pain, breathlessness, ankle swelling, claudication",
      "Side effects of medicines: dizziness on standing, fatigue, cough, ankle swelling, cramps"
    ],
    signs: [
      "Raised blood pressure on repeated correct measurement",
      "Often a higher reading in one arm; use the higher arm thereafter (clinical convention)",
      "Signs of cardiovascular risk: central obesity, reduced foot pulses",
      "Signs of heart failure or previous stroke in advanced disease"
    ]
  },

  assessment: {
    subjective: [
      "Known diagnosis, usual clinic and home readings, and target set by the doctor",
      "Current medicines and doses, timing, missed doses and side effects; note beta-blockers, diuretics and vasodilators",
      "Exertional chest pain, unusual breathlessness, palpitations, fainting, new neurological symptoms",
      "Past stroke, heart disease, kidney disease, diabetes, aortic aneurysm, eye disease or recent eye surgery",
      "Current activity level, salt and alcohol intake, smoking, sleep and snoring"
    ],
    observation: [
      "Body habitus, breathlessness at rest, ankle oedema",
      "Level of anxiety and recent exertion, caffeine, nicotine or pain that could raise the reading"
    ],
    palpation: [
      "Radial pulse rate and rhythm; an irregular pulse makes automated readings less reliable and may indicate atrial fibrillation",
      "Foot pulses and pitting oedema"
    ],
    rangeOfMotion: ["Screen the joints that will carry the exercise program (knee, hip, shoulder) to choose tolerable modes"],
    strength: [
      "Submaximal strength estimate (for example 10-repetition maximum) rather than a one-repetition maximum while pressure is uncontrolled (clinical convention)",
      "Sit-to-stand performance as a simple lower-limb measure"
    ],
    neuro: [
      "If there is severe pressure or new symptoms: face, arm, speech and vision check and call for emergency help if abnormal"
    ],
    functional: [
      "6-minute walk test or graded walk with heart rate, rating of perceived exertion and blood pressure before and after",
      "Cardiopulmonary or ECG-monitored exercise test by a medical team before vigorous exercise in higher-risk people (clinical convention)"
    ],
    specialTests: [
      {
        name: "Standardised seated blood pressure measurement",
        purpose: "Obtain a reading that can be acted on",
        procedure: "Validated device with a correctly sized cuff; rest quietly for 5 minutes seated with back supported, feet flat and arm supported at heart level; no talking; take at least two readings and average them (clinical convention based on published measurement guidance).",
        positive: "Average at or above the clinic threshold; confirm out of clinic rather than diagnosing from one visit [r1,r3].",
        refs: ["r1", "r3"]
      },
      {
        name: "Ambulatory or home blood pressure monitoring",
        purpose: "Confirm diagnosis and detect white-coat or masked hypertension",
        procedure: "A 24-hour cuff worn through daily life, or repeated home readings morning and evening over several days (clinical convention).",
        positive: "Raised out-of-clinic average. Ambulatory monitoring is regarded as the reference standard out of the office [r3].",
        refs: ["r3", "r1"]
      },
      {
        name: "Lying and standing blood pressure",
        purpose: "Detect orthostatic hypotension, especially in older people on several medicines",
        procedure: "Measure after lying quietly, then at 1 and 3 minutes of standing, with symptoms recorded (clinical convention).",
        positive: "A sustained fall on standing, with or without symptoms; see the orthostatic hypotension page.",
        refs: []
      }
    ],
    clinicalRules: [
      { name: "Cardiovascular disease risk (Aus CVD Risk Calculator)", description: "For people without known cardiovascular disease, usually aged 45–79 (35 with diabetes, 30 for First Nations people). High risk is 10% or more over 5 years; blood pressure medicine is advised for high risk and considered for intermediate risk [r13]. Very high pressure and organ damage also guide treatment [r1]." }
    ],
    outcomeMeasures: [
      { name: "Home or ambulatory blood pressure average", use: "Main measure of response" },
      { name: "6-minute walk test", use: "Exercise capacity" },
      { name: "Weekly minutes of moderate activity and resistance sessions", use: "Adherence" },
      { name: "Body mass and waist circumference", use: "Weight-related change" }
    ],
    imaging: [
      { modality: "12-lead ECG", indication: "At diagnosis and before higher-intensity exercise in higher-risk people (clinical convention)", findings: "Left ventricular hypertrophy, ischaemia, atrial fibrillation" },
      { modality: "Echocardiogram", indication: "Suspected organ damage or heart failure", findings: "Wall thickness, diastolic and systolic function" },
      { modality: "Bloods and urine", indication: "Routine medical work-up", findings: "Kidney function, electrolytes (diuretic effects), glucose, lipids, albuminuria" },
      { modality: "Eye examination", indication: "Severe or longstanding hypertension, diabetes or visual symptoms", findings: "Retinopathy; advanced changes matter before straining exercise (clinical convention)" }
    ]
  },

  differentials: [
    { name: "White-coat effect", distinguishing: "High in clinic, normal at home or on ambulatory monitoring [r3]." },
    { name: "Pain, anxiety or poor measurement technique", distinguishing: "Reading falls after rest, pain control and a correct cuff." },
    { name: "Secondary hypertension from obstructive sleep apnoea", id: "obstructive-sleep-apnoea", distinguishing: "Loud snoring, witnessed pauses and daytime sleepiness." },
    { name: "Kidney disease", id: "chronic-kidney-disease", distinguishing: "Abnormal kidney function or urine protein." },
    { name: "Hypertensive emergency", distinguishing: "Very high pressure with acute organ damage: chest pain, breathlessness, neurological signs or vision change [r12]." },
    { name: "Aortic dissection", id: "aortic-aneurysm-dissection", distinguishing: "Sudden severe chest or back pain; call an ambulance." }
  ],
  redFlags: [
    "Very high reading (about 180/110 mmHg or more, clinical convention) with chest or back pain, breathlessness, confusion, severe headache, new weakness, speech or vision change, seizure or collapse: a possible hypertensive emergency. Stop, call an ambulance, keep the person at rest and do not exercise. Acute organ damage is what makes it an emergency [r12].",
    "Very high reading with no symptoms or signs of organ damage: stop exercise, rest and repeat, then arrange same-day medical advice. This is usually managed with tablets rather than emergency admission [r12].",
    "Sudden tearing chest, back or abdominal pain: possible aortic dissection. Call an ambulance.",
    "Face droop, arm weakness or speech change: possible stroke. Call an ambulance and note the time.",
    "Pregnancy or the 6 weeks after birth: 140/90 mmHg or higher is hypertension, and 160/110 mmHg or higher is severe-range and needs emergency care, so the adult 180/110 figure does not apply [r14]. Headache, visual disturbance, pain under the right ribs or upper abdomen, breathlessness or fluid on the lungs suggest pre-eclampsia [r14]. Do not exercise; contact the maternity unit at once, and call an ambulance for severe-range readings, severe symptoms or a seizure (clinical convention)."
  ],

  management: {
    principles: "Treat total cardiovascular risk, not only the number [r1]. Combine accurate measurement, lifestyle change and, when indicated, medicines. Physiotherapists screen, prescribe exercise, monitor the response and refer back when pressure is high or symptoms appear. Agree goals with the person and fit the program to what they will keep doing.",
    medical: [
      { name: "Antihypertensive medicines", description: "Common classes are ACE inhibitors, angiotensin receptor blockers, calcium channel blockers and diuretics, often in combination; beta-blockers are used for particular indications. Physio relevance: dizziness on standing, diuretic-related dehydration and electrolyte loss, ankle oedema with some calcium channel blockers, and a blunted heart rate with beta-blockers. Lowering pressure reduces cardiovascular events [r6].", evidence: "strong", recommendation: "recommended", refs: ["r6", "r1"] },
      { name: "Individualised blood pressure targets", description: "Under 140/90 mmHg or lower if tolerated for uncomplicated hypertension; under 120 mmHg systolic may suit selected high-risk people with close follow-up for hypotension, syncope and kidney injury [r1]. Newer European guidance sets different targets [r5].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r5"] },
      { name: "Investigation for secondary causes", description: "Considered with early, abrupt, severe or resistant hypertension (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Salt substitute (potassium-enriched)", description: "In rural Chinese adults with previous stroke or aged 60 or older with high blood pressure, a 75% sodium chloride and 25% potassium chloride substitute lowered stroke (rate ratio 0.86) and death (0.88) [r10]. Check with the doctor first if there is kidney disease or potassium-raising medicine (clinical convention).", evidence: "moderate", recommendation: "consider", refs: ["r10"] }
    ],
    physio: [
      { name: "Aerobic exercise", description: "Walking, cycling, swimming or dancing at moderate intensity on most days, about 150 minutes a week (a common public health convention). Pooled resting fall 4.49/2.53 mmHg [r4]. With endurance training, falls were larger in people with hypertension than with normal pressure [r11].", evidence: "strong", recommendation: "recommended", refs: ["r4", "r11", "r15"] },
      { name: "Dynamic resistance training", description: "Two or more days a week of moderate loads with steady breathing. Pooled resting fall 4.55/3.04 mmHg [r4]. An American Heart Association statement judges resistance training safe and effective in adults with and without cardiovascular disease [r16].", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r16", "r11"] },
      { name: "Isometric exercise (wall squat, handgrip, leg extension)", description: "Pooled resting fall 8.24/4.00 mmHg, the largest of the training types [r4], though an earlier analysis had only five isometric groups [r11]. A common protocol is 4 holds of 2 minutes with rests, 3 times a week (clinical convention from trial protocols). A small 4-week home pilot in adults without established hypertension used wall squats guided by perceived exertion [r17]. Breathe throughout; pressure rises during each hold. Do not start with uncontrolled pressure, and get medical clearance first with aortic aneurysm or dissection, recent stroke or cardiac event, advanced retinopathy or pregnancy (clinical convention).", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r11", "r17"] },
      { name: "Exercise matched to blood pressure level", description: "A European consensus proposes choosing the leading training type according to the starting pressure, while noting research gaps [r15].", evidence: "limited", recommendation: "consider", refs: ["r15"] },
      { name: "Weight reduction support", description: "About 5.1 kg of weight loss lowered pressure by 4.44/3.57 mmHg in trials [r7]. Refer to a dietitian.", evidence: "strong", recommendation: "recommended", refs: ["r7"] },
      { name: "Diet and alcohol advice", description: "A diet rich in fruit, vegetables and low-fat dairy lowered pressure by 11.4/5.5 mmHg more than a control diet in the trial subgroup with hypertension over 8 weeks [r8]. Cutting alcohol lowers pressure in people drinking more than two drinks a day [r9].", evidence: "strong", recommendation: "recommended", refs: ["r8", "r9"] },
      { name: "Heavy maximal lifting with breath-holding while uncontrolled", description: "Avoid one-repetition maximum testing and maximal Valsalva efforts until pressure is controlled and a doctor has cleared it (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Exercise as a replacement for prescribed medicine", description: "Exercise adds to medical treatment. Never advise stopping or changing a medicine; refer the question to the prescriber (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "High blood pressure usually causes no symptoms, so measure it rather than guess.",
      "Regular activity lowers blood pressure, and the benefit lasts only while you keep going.",
      "Breathe out during the effort; do not hold your breath.",
      "Keep taking your medicines and tell your doctor about side effects.",
      "Call an ambulance for chest pain, breathlessness, new weakness, speech or vision change, or a severe sudden headache."
    ]
  },

  rehab: {
    overview: "Progression depends on resting pressure, symptoms and tolerance, not on the calendar. Prescribe intensity with rating of perceived exertion (about 11–14 out of 20 for moderate work, clinical convention) and the talk test. Beta-blockers lower exercising heart rate, so age-predicted targets mislead; in a study of healthy young adults, perceived exertion stayed a useful guide to relative intensity on a beta-blocker [r18]. Use heart-rate targets only from a test done on the same medicine and dose (clinical convention).",
    stages: [
      {
        name: "Screen and start",
        timeframe: "Weeks 0–2",
        goals: ["Accurate baseline readings", "Medical clearance where needed", "Daily light activity"],
        precautions: ["Do not start a session if resting pressure is above about 180/110 mmHg or above the local limit (clinical convention; follow local policy)", "Screen for chest pain, neurological symptoms and dizziness"],
        exercises: [
          { name: "Comfortable walking", dosage: "10–20 minutes daily, light to moderate", cues: "You can talk in sentences", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2 × 8–10, 3 days a week", cues: "Breathe out as you stand", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Relaxed breathing", dosage: "5 minutes, once or twice a day", cues: "Slow, easy breaths; a supportive habit, not a substitute for exercise", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Resting readings within the agreed limit on two visits", "No exertional symptoms", "Walking 20 minutes comfortably"]
      },
      {
        name: "Build aerobic and strength",
        timeframe: "Weeks 2–12",
        goals: ["Reach about 150 minutes a week of moderate activity", "Strength train at least twice a week", "Introduce isometric work"],
        precautions: ["Stop for chest pain, unusual breathlessness, dizziness or palpitations", "No breath-holding", "Cool down gradually; vasodilators can cause light-headedness after exercise"],
        exercises: [
          { name: "Stationary cycle or brisk walk", dosage: "30 minutes, 5 days a week, RPE 11–14", cues: "Warm up and cool down for 5–10 minutes", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Wall squat hold", dosage: "4 × 1–2 minutes with 2–4 minutes rest, 3 days a week, moderate effort", cues: "Choose a shallow angle at first; count aloud to keep breathing", figure: { pose: "ex-wall-sit", view: "lateral", props: ["wall"] } },
          { name: "Band or cable row", dosage: "2–3 × 10–15, 2–3 days a week", cues: "Breathe out on the pull", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Wall or bench press-up", dosage: "2–3 × 8–12", cues: "Stop before straining", figure: { pose: "ex-press-up", view: "lateral" } },
          { name: "Squat to a comfortable depth", dosage: "2–3 × 10–12", cues: "Steady tempo", figure: { pose: "ex-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Completes sessions without symptoms", "Readings stable or falling", "RPE falls for the same work"]
      },
      {
        name: "Progress and vary",
        timeframe: "Month 3 onwards",
        goals: ["Increase duration or intensity", "Add intervals if low risk", "Choose enjoyable activities"],
        precautions: ["Higher-intensity intervals only after medical clearance when there is heart or kidney disease (clinical convention)"],
        exercises: [
          { name: "Treadmill intervals", dosage: "4 × 3–4 minutes harder (RPE 15–16) with 3 minutes easy, 1–2 days a week", cues: "Only if continuous exercise is well tolerated", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Split squat", dosage: "3 × 8 each side", cues: "Hold a rail if needed", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Wall squat hold, progressed", dosage: "4 × 2 minutes, slightly deeper", cues: "Effort should feel moderate to hard by the final hold, never a breath-hold", figure: { pose: "ex-wall-sit", view: "lateral", props: ["wall"] } }
        ],
        progressionCriteria: ["At target activity for 4 weeks", "Home readings reviewed with the doctor", "Independent with self-monitoring"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Lifelong",
        goals: ["Keep the habit", "Check pressure periodically", "Recognise warning signs"],
        precautions: ["Restart gently after illness or a long break"],
        exercises: [
          { name: "Preferred aerobic activity", dosage: "At least 150 minutes a week", cues: "Break it into short bouts if easier", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Full-body strength routine", dosage: "2 days a week", cues: "Progress load slowly", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Isometric holds", dosage: "3 days a week", cues: "Handgrip or wall squat", figure: { pose: "ex-wall-sit", view: "lateral", props: ["wall"] } }
        ],
        progressionCriteria: ["Readings at agreed target", "Weekly activity maintained", "Annual or more frequent medical review"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Resting pressure controlled and stable (clinical convention)",
      "No exertional symptoms in graded exercise",
      "Target organ damage assessed and any limits set by the doctor",
      "Tested athletes check every medicine against the current Prohibited List: diuretics are banned at all times and beta-blockers in some sports, so a therapeutic use exemption may be needed (World Anti-Doping Agency rules; check before competing)"
    ],
    tests: ["Graded exercise with heart rate, perceived exertion and blood pressure", "Exercise ECG under medical supervision when risk is high"]
  },
  prognosis: "Untreated hypertension raises the risk of heart attack, stroke, heart failure and kidney disease. Treatment reduces that risk roughly in proportion to the fall in systolic pressure [r6]. It is usually lifelong, and control worldwide remains low [r2].",
  prevention: [
    "Keep a healthy body weight [r7]",
    "Eat plenty of fruit and vegetables and limit salt [r8,r10]",
    "Limit alcohol [r9]",
    "Do regular aerobic and strength activity [r4]",
    "Have blood pressure checked periodically, including at physiotherapy visits"
  ],
  clinicalPearls: [
    "Measure properly: wrong cuff size, unsupported arm, talking and a full bladder all distort readings (clinical convention).",
    "A beta-blocker blunts heart rate, so use perceived exertion and the talk test [r18].",
    "Isometric exercise is not automatically off limits: trials of it lowered resting pressure [r4]. Coach breathing and start submaximally.",
    "One high reading is not a diagnosis; one very high reading with symptoms is an emergency.",
    "Ask older people about dizziness on standing, because treatment can overshoot."
  ],
  related: ["stable-coronary-artery-disease", "heart-failure", "peripheral-arterial-disease", "type-2-diabetes", "chronic-kidney-disease", "obstructive-sleep-apnoea"],

  safety: {
    beforeTreatment: [
      "Measure resting blood pressure and heart rate with correct technique; compare with the person's usual readings and any medical limits (clinical convention; follow local policy).",
      "Ask about chest or back pain, breathlessness, severe headache, vision change, new weakness, fainting and dizziness (clinical convention; follow local policy).",
      "Check medicines taken today, including beta-blockers, diuretics and vasodilators, and whether doses were missed (clinical convention).",
      "Check for target organ damage, aortic aneurysm, recent stroke, retinopathy or recent eye surgery, and pregnancy, which change what is safe (clinical convention; follow local policy)."
    ],
    stopCriteria: [
      "Resting pressure above about 180/110 mmHg: do not start exercise; rest, repeat and seek medical advice the same day, or call an ambulance if there are symptoms (clinical convention; follow local policy).",
      "During exercise, systolic pressure above about 250 mmHg or diastolic above about 115 mmHg: stop (clinical exercise testing convention; follow local policy).",
      "A fall in systolic pressure with rising effort, chest pain, unusual breathlessness, dizziness, pallor, confusion or palpitations: stop and get medical help (clinical convention; follow local policy).",
      "Any stroke sign or sudden severe headache: stop and call an ambulance (clinical convention; follow local policy)."
    ],
    precautions: [
      "Avoid maximal lifts, maximal isometric efforts and breath-holding while pressure is uncontrolled (clinical convention; follow local policy).",
      "With beta-blockers, do not prescribe from age-predicted heart rate; use perceived exertion [r18], or heart rate from a test on the same dose (clinical convention).",
      "Rise slowly from the floor and cool down gradually, especially with vasodilators or diuretics; keep fluids up unless the doctor has set a fluid limit (clinical convention).",
      "Defer vigorous exercise and heavy lifting with uncontrolled pressure, known aortic aneurysm or advanced retinopathy until a doctor sets limits (clinical convention; follow local policy)."
    ]
  },

  references: [
    { id: "r1", citation: "Gabb GM, Mangoni AA, Anderson CS, et al. Guideline for the diagnosis and management of hypertension in adults - 2016. Med J Aust. 2016;205(2):85-9.", pmid: "27456450", doi: "10.5694/mja16.00526", type: "clinical-practice-guideline", year: 2016 },
    { id: "r2", citation: "NCD Risk Factor Collaboration (NCD-RisC). Worldwide trends in hypertension prevalence and progress in treatment and control from 1990 to 2019: a pooled analysis of 1201 population-representative studies with 104 million participants. Lancet. 2021;398(10304):957-80.", pmid: "34450083", doi: "10.1016/S0140-6736(21)01330-1", type: "cross-sectional", year: 2021 },
    { id: "r3", citation: "Muntner P, Shimbo D, Carey RM, et al. Measurement of blood pressure in humans: a scientific statement from the American Heart Association. Hypertension. 2019;73(5):e35-e66.", pmid: "30827125", doi: "10.1161/HYP.0000000000000087", type: "consensus-statement", year: 2019 },
    { id: "r4", citation: "Edwards JJ, Deenmamode AHP, Griffiths M, et al. Exercise training and resting blood pressure: a large-scale pairwise and network meta-analysis of randomised controlled trials. Br J Sports Med. 2023;57(20):1317-26.", pmid: "37491419", doi: "10.1136/bjsports-2022-106503", type: "meta-analysis", year: 2023 },
    { id: "r5", citation: "McEvoy JW, McCarthy CP, Bruno RM, et al. 2024 ESC Guidelines for the management of elevated blood pressure and hypertension. Eur Heart J. 2024;45(38):3912-4018.", pmid: "39210715", doi: "10.1093/eurheartj/ehae178", type: "clinical-practice-guideline", year: 2024 },
    { id: "r6", citation: "Ettehad D, Emdin CA, Kiran A, et al. Blood pressure lowering for prevention of cardiovascular disease and death: a systematic review and meta-analysis. Lancet. 2016;387(10022):957-67.", pmid: "26724178", doi: "10.1016/S0140-6736(15)01225-8", type: "meta-analysis", year: 2016 },
    { id: "r7", citation: "Neter JE, Stam BE, Kok FJ, et al. Influence of weight reduction on blood pressure: a meta-analysis of randomized controlled trials. Hypertension. 2003;42(5):878-84.", pmid: "12975389", doi: "10.1161/01.HYP.0000094221.86888.AE", type: "meta-analysis", year: 2003 },
    { id: "r8", citation: "Appel LJ, Moore TJ, Obarzanek E, et al. A clinical trial of the effects of dietary patterns on blood pressure. N Engl J Med. 1997;336(16):1117-24.", pmid: "9099655", doi: "10.1056/NEJM199704173361601", type: "rct", year: 1997 },
    { id: "r9", citation: "Roerecke M, Kaczorowski J, Tobe SW, et al. The effect of a reduction in alcohol consumption on blood pressure: a systematic review and meta-analysis. Lancet Public Health. 2017;2(2):e108-e120.", pmid: "29253389", doi: "10.1016/S2468-2667(17)30003-8", type: "meta-analysis", year: 2017 },
    { id: "r10", citation: "Neal B, Wu Y, Feng X, et al. Effect of salt substitution on cardiovascular events and death. N Engl J Med. 2021;385(12):1067-77.", pmid: "34459569", doi: "10.1056/NEJMoa2105675", type: "rct", year: 2021 },
    { id: "r11", citation: "Cornelissen VA, Smart NA. Exercise training for blood pressure: a systematic review and meta-analysis. J Am Heart Assoc. 2013;2(1):e004473.", pmid: "23525435", doi: "10.1161/JAHA.112.004473", type: "meta-analysis", year: 2013 },
    { id: "r12", citation: "van den Born BH, Lip GYH, Brguljan-Hitij J, et al. ESC Council on hypertension position document on the management of hypertensive emergencies. Eur Heart J Cardiovasc Pharmacother. 2019;5(1):37-46.", pmid: "30165588", doi: "10.1093/ehjcvp/pvy032", type: "consensus-statement", year: 2019 },
    { id: "r13", citation: "Nelson MR, Banks E, Brown A, et al. 2023 Australian guideline for assessing and managing cardiovascular disease risk. Med J Aust. 2024;220(9):482-90.", pmid: "38623719", doi: "10.5694/mja2.52280", type: "clinical-practice-guideline", year: 2024 },
    { id: "r14", citation: "Garovic VD, Dechend R, Easterling T, et al. Hypertension in pregnancy: diagnosis, blood pressure goals, and pharmacotherapy: a scientific statement from the American Heart Association. Hypertension. 2022;79(2):e21-e41.", pmid: "34905954", doi: "10.1161/HYP.0000000000000208", type: "consensus-statement", year: 2022 },
    { id: "r15", citation: "Hanssen H, Boardman H, Deiseroth A, et al. Personalized exercise prescription in the prevention and treatment of arterial hypertension: a Consensus Document from the European Association of Preventive Cardiology (EAPC) and the ESC Council on Hypertension. Eur J Prev Cardiol. 2022;29(1):205-15.", pmid: "33758927", doi: "10.1093/eurjpc/zwaa141", type: "consensus-statement", year: 2022 },
    { id: "r16", citation: "Paluch AE, Boyer WR, Franklin BA, et al. Resistance exercise training in individuals with and without cardiovascular disease: 2023 update: a scientific statement from the American Heart Association. Circulation. 2024;149(3):e217-e231.", pmid: "38059362", doi: "10.1161/CIR.0000000000001189", type: "consensus-statement", year: 2024 },
    { id: "r17", citation: "Lea JWD, O'Driscoll JM, Wiles JD. The implementation of a home-based isometric wall squat intervention using ratings of perceived exertion to select and control exercise intensity: a pilot study in normotensive and pre-hypertensive adults. Eur J Appl Physiol. 2024;124(1):281-93.", pmid: "37458822", doi: "10.1007/s00421-023-05269-2", type: "rct", year: 2024 },
    { id: "r18", citation: "Mitchell BL, Davison K, Parfitt G, et al. Physiological and perceived exertion responses during exercise: effect of β-blockade. Med Sci Sports Exerc. 2019;51(4):782-91.", pmid: "30439785", doi: "10.1249/MSS.0000000000001845", type: "rct", year: 2019 }
  ],

  animation: {
    title: "How high blood pressure harms the heart and arteries",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "person", pose: "stand", root: { x: 0 } },
          { t: 2.5, actor: "person", pose: "sit", root: { x: 0 } },
          { t: 6, actor: "person", pose: "sit", root: { x: 0 } }
        ],
        props: [{ type: "chair" }],
        highlights: [{ t: [3, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Most people with high blood pressure feel completely well." },
          { t: 2.5, text: "It is found by measuring: seated, rested, arm supported." },
          { t: 4.5, text: "Over years the raised pressure loads the heart and arteries." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Looking at the heart and the aorta." }] },
      {
        type: "closeup", label: "Heart under load", duration: 9, scene: "heart-chambers",
        actions: [
          { t: 0, do: "hide", target: "pacingLead" },
          { t: 0, do: "unhighlight", target: "leftVentricleWall", at: 0.95 },
          { t: 0, do: "label", target: "leftVentricleWall", text: "Left ventricle" },
          { t: 0.5, do: "beat", target: "leftVentricleWall" },
          { t: 2, do: "label", target: "aorta", text: "Aorta: higher pressure" },
          { t: 2, do: "pulse", target: "aorta" },
          { t: 4.4, do: "camera", at: "leftVentricleCentre", zoom: 1.7, dur: 1 },
          { t: 4.5, do: "hypertrophy", target: "leftVentricleWall", amount: 0.7, dur: 2.5 },
          { t: 5.9, do: "unhighlight", target: "leftVentricleWall", at: 0.95 },
          { t: 6, do: "label", target: "leftVentricleWall", text: "Wall thickens" }
        ],
        captions: [
          { t: 0, text: "The left ventricle pumps blood into the aorta." },
          { t: 2, text: "Narrow, stiff arteries make it push against a higher pressure." },
          { t: 4.5, text: "Over years the muscle wall thickens and relaxes less well." },
          { t: 7, text: "Lowering blood pressure reduces the risk of heart failure and stroke." }
        ]
      },
      {
        type: "micro", label: "Artery wall", duration: 9, tissue: "artery",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2, stage: "endothelial-injury" }, { t: 4, stage: "fatty-streak" }, { t: 5.5, stage: "plaque" }, { t: 7, stage: "stabilised" }
        ],
        timeLabels: [{ t: 2, text: "Early" }, { t: 4, text: "Years" }, { t: 7, text: "With treatment" }],
        captions: [
          { t: 0, text: "A healthy lining lets the artery widen and keeps blood flowing smoothly." },
          { t: 2, text: "High pressure injures the lining." },
          { t: 4, text: "Fats and inflammatory cells enter the wall." },
          { t: 5.5, text: "A plaque can narrow the artery." },
          { t: 7, text: "Pressure control, activity and medicines lower the chance of an event." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C4" }
};
