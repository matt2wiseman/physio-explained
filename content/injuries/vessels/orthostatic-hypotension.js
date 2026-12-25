export default {
  id: "orthostatic-hypotension",
  name: "Orthostatic hypotension",
  shortName: "Orthostatic hypotension",
  aka: ["postural hypotension", "OH", "postural drop", "neurogenic orthostatic hypotension", "low blood pressure on standing"],
  region: "vessels",
  tissues: ["vascular", "nerve"],
  onset: "acute-or-gradual",
  mechanismType: ["neurodegenerative", "immobility", "metabolic", "functional"],
  populations: ["older adults, especially on several medicines", "hospital inpatients after bed rest, surgery or acute illness", "people with Parkinson disease, multiple system atrophy or diabetic neuropathy", "people with spinal cord injury"],
  sports: [],
  urgency: "urgent",
  summary: "An unusually large fall in blood pressure on standing that can cause dizziness, fainting and falls, sometimes without warning. Measure lying and standing, review medicines, and use counter-measures.",
  keyFacts: [
    { label: "Definition", value: "Sustained fall of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes of standing or head-up tilt [r1]" },
    { label: "Key test", value: "Blood pressure after at least 5 minutes lying, then at 1 and 3 minutes standing [r1]" },
    { label: "Falls", value: "Associated with falls in older adults (odds ratio 1.73) [r2]" },
    { label: "Main split", value: "Neurogenic (autonomic nerve failure) versus non-neurogenic (volume, medicines, deconditioning) [r3]" },
    { label: "Watch for", value: "Supine hypertension, common in neurogenic cases [r3]" }
  ],
  overview: "Standing moves blood into the legs and abdomen. Normally reflexes tighten the vessels and raise heart rate within seconds. In orthostatic hypotension this response fails, or there is too little blood volume to work with, and blood pressure falls [r3].\n\nSymptoms range from light-headedness, blurred vision, neck and shoulder ache and slowed thinking to sudden fainting. Some people have no warning, and falls may be the only clue. A fall in pressure matters even without symptoms [r3].\n\nPhysiotherapists meet it daily on wards, in rehabilitation and in the community. The role is to detect it, get the cause reviewed, keep mobilisation safe, and teach counter-measures and exercise the person can tolerate.",

  epidemiology: {
    text: "Orthostatic hypotension is common in older people and in neurological disease, and it can limit rehabilitation [r4]. In a meta-analysis of people with a mean or median age of 65 years or more, it was positively associated with falls (odds ratio 1.73, 95% CI 1.50–1.99) [r2]. Neurogenic forms may be an early sign of Parkinson disease or related disorders [r3].",
    riskFactors: {
      intrinsic: ["Older age (non-modifiable)", "Parkinson disease, multiple system atrophy, pure autonomic failure, Lewy body dementia [r1]", "Diabetic or amyloid neuropathy [r1]", "Spinal cord injury (clinical convention)"],
      extrinsic: ["Medicines: beta-blockers, tricyclic antidepressants, alpha-blockers, antipsychotics and SGLT-2 inhibitors (modifiable by the prescriber) [r5]", "Also watch nitrates, opioids, levodopa and dopamine agonists (clinical convention)", "Low fluid intake, blood loss, vomiting, diarrhoea, diuretics (clinical convention)", "Prolonged bed rest and deconditioning (modifiable)", "Large carbohydrate meals, hot environments and alcohol (modifiable; clinical convention)"]
    }
  },

  mechanism: {
    summary: "Blood pressure on standing is defended by the baroreflex, sympathetic vasoconstriction, the muscle pump and an adequate blood volume. Failure of any of these lets pressure fall and reduces blood flow to the brain.",
    sequence: [
      "The person sits up or stands after lying.",
      "Blood shifts into the legs and splanchnic veins.",
      "Venous return and cardiac output fall.",
      "Baroreceptors signal for vasoconstriction and a faster heart.",
      "The response is weak, blocked by medicines, or cannot compensate for low volume.",
      "Blood pressure falls and brain blood flow drops.",
      "Dizziness, visual dimming or collapse follows; lying down restores pressure."
    ],
    variants: [
      { name: "Classic", description: "Sustained fall within 3 minutes of standing [r1]." },
      { name: "Initial", description: "Very brief fall immediately on standing; needs beat-to-beat monitoring to detect [r3]." },
      { name: "Delayed", description: "Fall after more than 3 minutes of standing [r1,r3]." },
      { name: "Neurogenic", description: "Autonomic failure; heart rate rises little for the size of the fall (rise in heart rate divided by systolic fall below 0.5). Not interpretable with atrial fibrillation or beta-blockers [r3]." },
      { name: "Non-neurogenic", description: "Low volume, medicines, acute illness or deconditioning; heart rate usually rises by more than 15 beats/min [r1]." }
    ]
  },

  anatomy: {
    text: "Baroreceptors in the carotid sinus and aortic arch sense pressure and relay to the brainstem, which increases sympathetic outflow to the heart and vessels. The leg and splanchnic veins hold most of the pooled blood. Calf, thigh, buttock and abdominal muscle contraction squeezes it back, and the brain autoregulates its own blood flow only within limits.",
    structures: [
      { name: "Baroreceptors and brainstem", role: "Detect and correct pressure changes" },
      { name: "Sympathetic nerves", role: "Constrict arterioles and veins" },
      { name: "Splanchnic and leg veins", role: "Capacity vessels where blood pools" },
      { name: "Muscle pump", role: "Returns blood to the heart" },
      { name: "Kidneys", role: "Maintain blood volume" },
      { name: "Brain", role: "The organ most sensitive to the fall in pressure" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In neurogenic disease, sympathetic nerves do not release enough noradrenaline on standing, so vessels fail to constrict [r1]. In non-neurogenic cases the reflex is intact but overwhelmed by low volume, vasodilating or cardio-inhibitory medicines, or deconditioning [r5].\n\nRepeated low pressure reduces brain perfusion. It is linked to falls, and drug-induced orthostatic hypotension has been linked to strokes, cognitive impairment and mortality [r5]; these are associations.",
    structures: [
      { name: "Autonomic nerves", effect: "Failed vasoconstriction in neurogenic forms" },
      { name: "Veins", effect: "Pooling in abdomen and legs" },
      { name: "Heart", effect: "Inadequate or blunted rate response" },
      { name: "Brain", effect: "Low perfusion causing symptoms or syncope" }
    ],
    muscles: [
      { name: "Calf, thigh and gluteal muscles", effect: "Weakness and disuse reduce venous return" },
      { name: "Abdominal muscles", effect: "Low tone allows splanchnic pooling" },
      { name: "Neck and shoulder muscles", effect: "Aching in a coat-hanger pattern from low perfusion (clinical convention)" }
    ],
    cellular: [
      { phase: "Reflex failure", timing: "Seconds after standing", description: "Too little vasoconstriction to hold pressure." },
      { phase: "Volume depletion", timing: "Hours to days", description: "Illness, poor intake or diuretics reduce circulating volume." },
      { phase: "Deconditioning", timing: "Days of bed rest", description: "Blood volume falls and reflexes and muscle pump weaken." },
      { phase: "Autonomic degeneration", timing: "Years", description: "Progressive loss of autonomic neurones in synucleinopathies and neuropathies." }
    ],
    systems: [
      { system: "Nervous", effect: "Autonomic failure; bladder, bowel, sweating and sexual symptoms may accompany it" },
      { system: "Cardiovascular", effect: "Supine hypertension and post-meal hypotension may coexist [r1]" },
      { system: "Renal", effect: "Overnight salt and water loss when supine pressure is high (clinical convention)" },
      { system: "Musculoskeletal", effect: "Falls and fractures; fear of falling and inactivity" },
      { system: "Psychological", effect: "Loss of confidence and independence" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Acute causes may resolve within days once treated; neurogenic disease is long term. Phases describe a rehabilitation course.",
    healing: [
      { phase: "Detect and correct reversible causes", startDay: 0, endDay: 7, description: "Fluids, illness, medicines (medical team)." },
      { phase: "Graded mobilisation", startDay: 0, endDay: 28, description: "Sitting, standing and walking with monitoring and counter-measures." },
      { phase: "Long-term management", startDay: 28, endDay: 365, description: "Self-management, exercise and review." }
    ],
    milestones: [
      { label: "Sits out of bed safely", day: 2, note: "Typical for inpatients; criteria override" },
      { label: "Walks with a plan", day: 7 },
      { label: "Uses counter-measures independently", day: 28 }
    ],
    returnToSport: "Return to usual activity depends on the cause and symptom control. Driving and work at height need medical advice after syncope (follow local licensing rules)."
  },

  clinicalPresentation: {
    symptoms: [
      "Light-headedness, faintness or visual dimming on standing",
      "Weakness, legs giving way, slowed thinking",
      "Neck and shoulder ache when upright",
      "Worse in the morning and after meals [r1]",
      "Unexplained falls or syncope, sometimes without warning [r3]"
    ],
    signs: [
      "Fall in blood pressure on standing meeting the definition [r1]",
      "Pallor, sweating, swaying or slumping",
      "Little rise in pulse in neurogenic cases [r3]",
      "Signs of dehydration or neurological disease"
    ]
  },

  assessment: {
    subjective: [
      "Symptoms on standing that ease on sitting or lying, timing of day, relation to meals, heat and exercise [r1]",
      "Falls and blackouts: circumstances, warning, injury",
      "Full medicine list with timing, including recent starts and doses",
      "Fluid intake, recent illness, bleeding, vomiting, diarrhoea",
      "Neurological history, diabetes, bladder, bowel, sweating or erectile changes; heart and kidney disease"
    ],
    observation: ["Colour, sweating, alertness and speech as the person changes position", "Gait and balance once safe", "Lines, drains, wounds and monitoring on the ward"],
    palpation: ["Pulse rate and rhythm lying and standing", "Ankle and sacral oedema, calf tenderness"],
    rangeOfMotion: ["Lower limb range needed for sit-to-stand and counter-manoeuvres"],
    strength: ["Quadriceps, gluteal, calf and abdominal strength; sit-to-stand ability and assistance level"],
    neuro: ["Parkinsonism, cerebellar signs, peripheral sensory loss", "Cognition, because it affects ability to use strategies"],
    functional: ["Bed mobility, sit on edge of bed, sit-to-stand, walking with aid", "Falls risk assessment for those at high risk [r6]"],
    specialTests: [
      {
        name: "Lying and standing blood pressure",
        purpose: "Diagnose classic orthostatic hypotension",
        procedure: "Rest supine at least 5 minutes, measure blood pressure and heart rate, stand (with help and a bed or chair behind), then measure at 1 and 3 minutes with the arm supported at heart level, recording symptoms [r1]. Some advise readings at 1, 2 and 3 minutes [r3].",
        positive: "Sustained fall of at least 20 mmHg systolic or 10 mmHg diastolic within 3 minutes [r1]. With supine hypertension, a 30 mmHg systolic or 15 mmHg diastolic fall may be a better criterion in neurogenic cases [r1].",
        refs: ["r1", "r3"]
      },
      {
        name: "Early reading immediately on standing",
        purpose: "Catch early drops that a later cuff reading may miss",
        procedure: "Start a cuff reading as soon as the person stands, then continue at 1 and 3 minutes. Beat-to-beat monitoring is needed to define true initial orthostatic hypotension [r3].",
        positive: "In adults of mean age about 84, a drop measured immediately after standing was associated with more orthostatic symptoms and a higher fall rate [r7].",
        refs: ["r7", "r3"]
      },
      {
        name: "Sit-to-stand measurement",
        purpose: "Screen when lying is not practical",
        procedure: "Sit for at least 5 minutes, measure, then stand and measure at 1 and 3 minutes [r1].",
        positive: "A fall is meaningful, but a negative result does not exclude the problem because the change is smaller than from lying (clinical convention).",
        refs: ["r1"]
      },
      {
        name: "Supine blood pressure check",
        purpose: "Detect supine hypertension, which affects positioning and treatment",
        procedure: "Measure after quiet lying, and in the person's usual sleeping position.",
        positive: "Thresholds differ: at least 140/90 mmHg systolic or diastolic in one review [r3], at least 150/90 mmHg in a consensus panel [r1].",
        refs: ["r3", "r1"]
      }
    ],
    clinicalRules: [
      { name: "Neurogenic ratio", description: "Rise in heart rate divided by fall in systolic pressure below 0.5 beats/min per mmHg suggests a neurogenic cause; not valid with atrial fibrillation or beta-blockers [r3]." }
    ],
    outcomeMeasures: [
      { name: "Orthostatic symptom ratings (for example the Orthostatic Hypotension Questionnaire)", use: "Symptom burden and impact" },
      { name: "Standing time before symptoms", use: "Function and response" },
      { name: "Falls diary", use: "Safety" },
      { name: "Lying and standing blood pressure log", use: "Home monitoring [r1]" }
    ],
    imaging: [
      { modality: "ECG", indication: "Syncope, falls or irregular pulse (clinical convention)", findings: "Arrhythmia or conduction disease" },
      { modality: "Bloods", indication: "Acute or unexplained cases (clinical convention)", findings: "Anaemia, kidney function, electrolytes, glucose, B12" },
      { modality: "Tilt-table and autonomic testing", indication: "Suspected autonomic failure or negative bedside tests with typical symptoms [r3]", findings: "Delayed or neurogenic patterns" },
      { modality: "Ambulatory blood pressure monitoring with diary", indication: "Symptoms after meals or exercise, or supine hypertension [r3]", findings: "Daytime drops and night-time pressures" }
    ]
  },

  differentials: [
    { name: "POTS", id: "postural-orthostatic-tachycardia-syndrome", distinguishing: "Large heart rate rise without a significant blood pressure fall." },
    { name: "Vasovagal syncope", distinguishing: "Triggered episodes with prodrome; pressure and heart rate fall." },
    { name: "Arrhythmia including atrial fibrillation", id: "atrial-fibrillation", distinguishing: "Sudden, not tied to posture, irregular or very fast or slow pulse." },
    { name: "Benign paroxysmal positional vertigo", id: "bppv", distinguishing: "Spinning with head movement, including rolling in bed; blood pressure normal." },
    { name: "Hypoglycaemia or anaemia", distinguishing: "Check glucose and blood count." },
    { name: "Pulmonary embolism or internal bleeding", id: "pulmonary-embolism", distinguishing: "New hypotension with tachycardia, breathlessness, pain or falling haemoglobin: emergency." },
    { name: "Multiple system atrophy and Parkinson disease", id: "atypical-parkinsonism", distinguishing: "Look for motor and autonomic features behind neurogenic cases [r1]." }
  ],
  redFlags: [
    "Fainting with no warning, during exercise or while lying, with palpitations or chest pain, or with known heart disease or a family history of sudden death at a young age: possible cardiac cause. Call for urgent medical help (clinical convention; cardiac red flags must be excluded before blaming posture [r3]).",
    "A first-ever faint or unexplained blackout: do not assume it is orthostatic even if the standing pressure falls. Arrange same-day medical review with an ECG before further exercise (clinical convention).",
    "New hypotension with chest pain, breathlessness, black stools, bleeding, fever or confusion: activate the rapid response team or call an ambulance.",
    "Head strike, hip pain or new inability to bear weight after a fall: urgent medical assessment, more so on anticoagulants.",
    "New face, arm or speech change: possible stroke. Call an ambulance.",
    "Severe headache or very high lying blood pressure with symptoms in a person on pressor medicines: urgent medical review. In spinal cord injury at T6 or above, consider autonomic dysreflexia (clinical convention)."
  ],

  management: {
    principles: "Find and treat reversible causes first, especially medicines, then use lifestyle measures and add drugs only if needed [r3]. The aim is fewer symptoms and falls and better function, not a normal standing pressure. Balance against supine hypertension. Mobilise early and safely rather than keeping the person in bed.",
    medical: [
      { name: "Medicine review", description: "Stop or reduce pressure-lowering and other offending drugs where safe [r3]. Beta-blockers and tricyclic antidepressants had the highest odds in placebo-controlled trials; alpha-blockers, antipsychotics and SGLT-2 inhibitors up to 2-fold [r5]. Physiotherapists report symptoms and readings and do not stop medicines.", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r5"] },
      { name: "Continuing appropriate blood pressure treatment", description: "In trials of hypertensive adults, more intensive treatment slightly lowered the risk of orthostatic hypotension (odds ratio 0.93, seated-to-standing measurement) [r8]. A postural drop is not by itself a reason to stop antihypertensives; the prescriber weighs each drug and symptom.", evidence: "moderate", recommendation: "consider", refs: ["r8"] },
      { name: "Fluid and salt loading", description: "About 2–3 L of water a day and 2.3–4.6 g of added salt are suggested for neurogenic cases [r1]. Do not advise without medical approval in heart failure, severe oedema, kidney disease, liver disease with fluid retention, uncontrolled or supine hypertension, or a fluid restriction (heart failure and oedema caution from [r1]; the rest is clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: ["r1"] },
      { name: "Pressor and volume medicines (midodrine, droxidopa, fludrocortisone)", description: "Midodrine carries a risk of supine hypertension; avoid lying flat for 4–5 hours after a dose and do not take it within 5 hours of bed [r1]. Fludrocortisone at high dose long term increases risk of heart failure and kidney harm [r3].", evidence: "limited", recommendation: "consider", refs: ["r1", "r3"] },
      { name: "Lying flat by day in people with supine hypertension", description: "Avoid; rest reclined with the head up [r1,r3].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r1", "r3"] }
    ],
    physio: [
      { name: "Education and staged position changes", description: "Sit on the edge of the bed before standing and avoid standing still in provoking settings [r3].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3"] },
      { name: "Physical counter-manoeuvres", description: "Leg crossing, buttock and abdominal tensing, muscle pumping and bending forward. They can stop an episode or be used before standing; they need warning symptoms and enough balance [r3,r4].", evidence: "limited", recommendation: "recommended", refs: ["r3", "r4"] },
      { name: "Bolus water drinking before triggers", description: "About 500 mL drunk in 2–3 minutes raises blood pressure within 5–10 minutes, for roughly 30–45 minutes [r3]. Only if fluids are unrestricted and swallowing is safe.", evidence: "limited", recommendation: "consider", refs: ["r3", "r1", "r4"] },
      { name: "Abdominal binder and waist-high compression", description: "The abdomen is the most effective site; thigh-length stockings alone have a marginal effect [r3]. Compression bandaging of the lower limbs showed no significant pooled effect [r4].", evidence: "limited", recommendation: "consider", refs: ["r3", "r4", "r1"] },
      { name: "Recumbent, seated and water-based exercise", description: "Exercise that is not gravitationally challenging, such as a recumbent cycle or rower, is advised [r1]. A review found no significant pooled effect of resistance exercise on the blood pressure drop [r4], so train for strength and function rather than promising a pressure change. Watch getting out of the pool [r3].", evidence: "very-limited", recommendation: "consider", refs: ["r1", "r3", "r4"] },
      { name: "Head-up sleeping", description: "Raise the head of the whole bed by 15–23 cm; stacked pillows are not adequate [r1]. It was more effective combined with medicine than alone [r4].", evidence: "limited", recommendation: "consider", refs: ["r1", "r4"] },
      { name: "Small frequent meals", description: "Helpful where pressure drops after meals; schedule therapy away from large meals [r1,r4].", evidence: "limited", recommendation: "consider", refs: ["r1", "r4"] }
    ],
    education: [
      "Stand up in stages and wait before walking.",
      "If you feel faint, sit or squat down straight away.",
      "Mornings, after meals, after a hot shower and on hot days are riskier.",
      "Ask your doctor before adding salt or extra fluid.",
      "Tell someone about falls and blackouts."
    ]
  },

  rehab: {
    overview: "Progression is by symptoms and measurements, moving from lying to sitting to standing to walking. Do not keep people in bed to avoid drops. Check blood pressure at changes of level until the response is known, use assistance and equipment to suit frailty, and time sessions away from meals and soon after counter-measures.",
    stages: [
      {
        name: "Acute ward mobilisation",
        timeframe: "Days 0–3",
        goals: ["Measure lying and standing pressure", "Sit out of bed safely", "Prevent falls"],
        precautions: ["Two people or a hoist if unreliable", "Have the bed or chair directly behind", "Stop and lie flat if symptomatic (head up if supine hypertension once symptoms resolve)"],
        exercises: [
          { name: "Ankle pumps and leg squeezes", dosage: "20 pumps and 5 × 5 s squeezes before each change of position", cues: "Keep breathing", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Raise the head of bed, then sit on the edge", dosage: "Hold each level 2–5 minutes, checking symptoms", cues: "Feet flat on the floor", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand with support", dosage: "3–5 reps, resting between", cues: "Tense thighs and buttocks as you rise", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Stand and march on the spot by the bed", dosage: "30–60 seconds as tolerated", cues: "Sit at the first warning sign", figure: { pose: "ex-march", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Sits out for 30 minutes without symptoms", "Stands for 3 minutes safely with stable observations", "Cause under medical review"]
      },
      {
        name: "Early rehabilitation",
        timeframe: "Week 1–4",
        goals: ["Walk safely", "Learn counter-manoeuvres", "Start exercise in low-gravity-stress positions"],
        precautions: ["Keep a chair within reach on walks", "Avoid breath-holding and Valsalva efforts, which can drop pressure"],
        exercises: [
          { name: "Recumbent or seated cycle", dosage: "10–20 minutes, RPE 11–13, most days", cues: "Cool down while seated", figure: { pose: "ex-bed-cycle", view: "lateral", props: ["hospital-bed"] } },
          { name: "Seated knee extension", dosage: "2–3 × 10", cues: "Exhale on the lift", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Bridge", dosage: "2 × 8–10", cues: "Smooth breathing", figure: { pose: "ex-bed-bridge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Supported walking", dosage: "Short walks several times a day", cues: "Rest sitting", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Recognises symptoms and acts on them", "Uses counter-manoeuvres correctly", "No falls in the past week"]
      },
      {
        name: "Community strength and tolerance",
        timeframe: "Weeks 4–12",
        goals: ["Increase standing tolerance and daily activity", "Strengthen the muscle pump", "Reduce falls risk"],
        precautions: ["Balance work beside a rail or counter", "Exercise in a cool room"],
        exercises: [
          { name: "Calf raise with support", dosage: "2–3 × 10–15, 3 days a week", cues: "Stop before symptoms", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Squat to a chair", dosage: "2–3 × 8–12", cues: "Pause seated if dizzy", figure: { pose: "ex-squat", view: "lateral", props: ["chair"] } },
          { name: "Tandem and weight-shift balance", dosage: "3 × 30 s, 3 days a week", cues: "Hand near support", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Recumbent cycle or rowing", dosage: "20–30 minutes, 3 days a week", cues: "Drink as agreed", figure: { pose: "ex-row", view: "lateral" } }
        ],
        progressionCriteria: ["Stands long enough for daily tasks", "Home readings reviewed", "Balance improved"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Keep active", "Manage flares and illness", "Review medicines periodically"],
        precautions: ["Reassess after illness, admission or medicine change"],
        exercises: [
          { name: "Preferred seated or water exercise", dosage: "Several days a week", cues: "Care when leaving the water", figure: { pose: "ex-arm-cycle", view: "lateral", props: ["chair"] } },
          { name: "Leg strength routine", dosage: "2 days a week", cues: "Progress slowly", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Daily walking with a plan", dosage: "Short frequent bouts", cues: "Water before known triggers if allowed", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Stable symptoms", "Falls plan in place", "Family or carers know the actions"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Cause identified and managed",
      "No syncope; warning symptoms recognised and counter-measures used",
      "Driving and hazardous work cleared by a doctor (follow local licensing rules)"
    ],
    tests: ["Repeat lying and standing blood pressure", "Functional walk or exercise test with observations"]
  },
  prognosis: "Depends on the cause. Volume and medicine causes are often reversible. Neurogenic forms are long term and may progress with the underlying disease [r3].",
  prevention: [
    "Check lying and standing pressure in older people with falls, dizziness or relevant medicines [r5]",
    "Mobilise inpatients early and keep them hydrated (clinical convention)",
    "Offer multifactorial falls assessment to those at high risk [r6]"
  ],
  clinicalPearls: [
    "A normal sitting reading tells you nothing about the standing one; measure lying first.",
    "No symptoms does not mean no problem [r3].",
    "A small heart rate rise with a big drop suggests a neurogenic cause, unless a beta-blocker or atrial fibrillation blurs it [r3].",
    "Check supine pressure before recommending lying flat or fluid loading.",
    "Ask what time tablets were taken and when the last meal was."
  ],
  related: ["postural-orthostatic-tachycardia-syndrome", "parkinsons-disease", "atypical-parkinsonism", "frailty-falls", "diabetic-peripheral-neuropathy", "hospital-associated-deconditioning"],

  safety: {
    beforeTreatment: [
      "Read the latest observations, fluid balance or restriction, haemoglobin and medicine chart, including timing of antihypertensives and pressors (clinical convention; follow local policy).",
      "Measure lying then standing blood pressure and heart rate at 1 and 3 minutes, and note symptoms [r1].",
      "Check for supine hypertension, heart failure, kidney disease and oedema before any head-down positioning, salt or fluid advice (clinical convention; follow local policy).",
      "Check falls history, lines and drains, and available assistance and equipment (clinical convention; follow local policy)."
    ],
    stopCriteria: [
      "Faintness, visual change, confusion, pallor or buckling: sit or lie the person down at once, recheck observations and inform nursing or medical staff (clinical convention; follow local policy).",
      "Syncope, chest pain, breathlessness, new irregular pulse or new neurological signs: call the rapid response team or an ambulance (clinical convention; follow local policy).",
      "Fall of at least 20 mmHg systolic or 10 mmHg diastolic [r1] with symptoms: do not progress the mobility level that session (clinical convention; follow local policy)."
    ],
    precautions: [
      "Do not leave an unassessed person standing alone; keep a seat behind (clinical convention).",
      "With supine hypertension, avoid flat lying and head-down positions when not treating an acute faint, and avoid supine rest for 4–5 hours after midodrine or droxidopa [r1].",
      "Pressure can drop after exercise: cool down seated, watch closely for the first minutes after stopping, and take care getting out of a pool [r3].",
      "Salt and fluid loading only with medical approval, never against a fluid restriction (clinical convention; follow local policy).",
      "In spinal cord injury, watch for both hypotension and autonomic dysreflexia (clinical convention; follow local policy)."
    ]
  },

  references: [
    { id: "r1", citation: "Gibbons CH, Schmidt P, Biaggioni I, et al. The recommendations of a consensus panel for the screening, diagnosis, and treatment of neurogenic orthostatic hypotension and associated supine hypertension. J Neurol. 2017;264(8):1567-82.", pmid: "28050656", doi: "10.1007/s00415-016-8375-x", type: "consensus-statement", year: 2017 },
    { id: "r2", citation: "Mol A, Bui Hoang PTS, Sharmin S, et al. Orthostatic hypotension and falls in older adults: a systematic review and meta-analysis. J Am Med Dir Assoc. 2019;20(5):589-97.e5.", pmid: "30583909", doi: "10.1016/j.jamda.2018.11.003", type: "meta-analysis", year: 2019 },
    { id: "r3", citation: "Wieling W, Kaufmann H, Claydon VE, et al. Diagnosis and treatment of orthostatic hypotension. Lancet Neurol. 2022;21(8):735-46.", pmid: "35841911", doi: "10.1016/S1474-4422(22)00169-7", type: "narrative-review", year: 2022 },
    { id: "r4", citation: "Logan A, Freeman J, Pooler J, et al. Effectiveness of non-pharmacological interventions to treat orthostatic hypotension in elderly people and people with a neurological condition: a systematic review. JBI Evid Synth. 2020;18(12):2556-617.", pmid: "32773495", doi: "10.11124/JBISRIR-D-18-00005", type: "systematic-review", year: 2020 },
    { id: "r5", citation: "Bhanu C, Nimmons D, Petersen I, et al. Drug-induced orthostatic hypotension: a systematic review and meta-analysis of randomised controlled trials. PLoS Med. 2021;18(11):e1003821.", pmid: "34752479", doi: "10.1371/journal.pmed.1003821", type: "meta-analysis", year: 2021 },
    { id: "r6", citation: "Montero-Odasso M, van der Velde N, Martin FC, et al. World guidelines for falls prevention and management for older adults: a global initiative. Age Ageing. 2022;51(9).", pmid: "36178003", doi: "10.1093/ageing/afac205", type: "clinical-practice-guideline", year: 2022 },
    { id: "r7", citation: "Khan MM, Larbi Kwapong F, Col H, et al. Timing of orthostatic blood pressure changes and its association with orthostatic symptoms and falls at very old ages: findings from the ARIC study. Hypertension. 2026;83(10):e27053.", pmid: "42554057", doi: "10.1161/HYPERTENSIONAHA.126.27053", type: "cohort", year: 2026 },
    { id: "r8", citation: "Juraschek SP, Hu JR, Cluett JL, et al. Effects of intensive blood pressure treatment on orthostatic hypotension: a systematic review and individual participant-based meta-analysis. Ann Intern Med. 2021;174(1):58-68.", pmid: "32909814", doi: "10.7326/M20-4298", type: "meta-analysis", year: 2021 }
  ],

  animation: {
    title: "Why pressure falls on standing",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, actor: "person", pose: "bed-edge", root: { x: 0 } },
          { t: 2, actor: "person", pose: "sit-to-stand", root: { x: 0 } },
          { t: 3.5, actor: "person", pose: "dizzy-sway", root: { x: 0 } },
          { t: 5.5, actor: "person", pose: "bed-edge", root: { x: 0 } },
          { t: 7, actor: "person", pose: "bed-edge", root: { x: 0 } }
        ],
        props: [{ type: "hospital-bed" }],
        highlights: [{ t: [2.8, 5.5], at: "head" }],
        captions: [
          { t: 0, text: "An older person sits on the edge of the bed." },
          { t: 2, text: "Soon after standing they feel faint and sway." },
          { t: 5, text: "Sitting down again brings the symptoms under control." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "calfR", captions: [{ t: 0, text: "Blood shifts into veins below the heart." }] },
      {
        type: "closeup", label: "Venous pooling", duration: 9, scene: "leg-vessels",
        actions: [
          { t: 0, do: "camera", at: "midCalf", zoom: 2.5, dur: 1 },
          { t: 0, do: "fade", target: "calfMuscles", to: 0.1 },
          { t: 0, do: "fade", target: "tibia", to: 0.25 },
          { t: 0, do: "fade", target: "fibula", to: 0.25 },
          { t: 0, do: "fade", target: "tibialArteries", to: 0.15 },
          { t: 0, do: "label", target: "calfVeins", at: "calfVeinSinus", text: "Deep calf veins" },
          { t: 1.5, do: "dilate", target: "calfVeins", amount: 1, dur: 2 },
          { t: 2, do: "dilate", target: "poplitealVein", amount: 1, dur: 2 },
          { t: 3.5, do: "label", target: "calfVeins", at: "calfVeinSinus", text: "Pooled blood" },
          { t: 3.5, do: "highlight", target: "calfVeins" },
          { t: 5.7, do: "fade", target: "calfMuscles", to: 1 },
          { t: 5.7, do: "unhighlight", target: "calfVeins" },
          { t: 6, do: "contract", target: "calfMuscles", amount: 0.9 },
          { t: 6.2, do: "label", target: "calfMuscles", text: "Squeeze it back" }
        ],
        captions: [
          { t: 0, text: "Gravity pulls blood into the veins of the legs and abdomen." },
          { t: 3.5, text: "Without enough vessel tightening, blood pressure falls." },
          { t: 6, text: "Tensing leg, buttock and tummy muscles can push blood back." }
        ]
      },
      {
        type: "micro", label: "Vessel reflex", duration: 8, tissue: "autonomic-vessel",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "standing" }, { t: 3, stage: "failed-constriction" }, { t: 4.8, stage: "pooling" }, { t: 6.4, stage: "compression-and-training" }
        ],
        captions: [
          { t: 0, text: "Nerves keep a background tone in the vessel wall." },
          { t: 1.5, text: "Standing should trigger quick tightening." },
          { t: 3, text: "In autonomic failure the signal is weak." },
          { t: 4.8, text: "Blood pools and less reaches the brain." },
          { t: 6.4, text: "Compression and muscle tensing support the return of blood." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C4" }
};
