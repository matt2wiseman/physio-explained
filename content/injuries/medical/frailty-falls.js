export default {
  id: "frailty-falls",
  name: "Frailty and falls",
  shortName: "Frailty and falls",
  aka: ["frailty syndrome", "physical frailty", "recurrent falls", "falls in older people", "falls risk"],
  region: "medical",
  tissues: ["multiple", "muscle"],
  onset: "gradual",
  mechanismType: ["degenerative", "fall", "immobility", "metabolic"],
  populations: ["older adults living in the community", "residents of aged care homes", "older hospital inpatients", "people with multiple long-term conditions"],
  sports: [],
  urgency: "routine",
  summary: "Loss of reserve across body systems that leaves an older person vulnerable to small stressors, with falls a common result. Targeted balance and strength exercise reduces falls in community dwellers.",
  keyFacts: [
    { label: "Frailty phenotype", value: "3 or more of weight loss, exhaustion, weak grip, slow walking and low activity" },
    { label: "Key test", value: "Gait speed (below 0.8 m/s flags higher falls risk)" },
    { label: "Exercise dose", value: "Balance and functional training at least 3 times a week for at least 12 weeks" },
    { label: "Exercise effect", value: "About 23% lower rate of falls in community dwellers" },
    { label: "Imaging", value: "None for frailty; after a fall, image according to injury and head injury protocol" }
  ],
  overview: "**Frailty** is a state of vulnerability in which cumulative decline across many body systems leaves little reserve, so a minor stressor (an infection, a new medicine, a few days in bed) can cause a disproportionate loss of function [r1]. One widely used physical definition, the frailty phenotype, requires three or more of: unintentional weight loss, self-reported exhaustion, weak grip, slow walking speed and low physical activity [r2]. Frailty is not the same as disability or multimorbidity, although they overlap [r2].\n\nFalls are a common consequence and are also a marker of frailty. The World Guidelines for Falls Prevention advise asking older people about falls, sorting them by risk, and offering those at high risk a multifactorial assessment with a plan built around their priorities [r3]. The physiotherapist's main tools are gait and balance assessment, progressive strength and balance training, walking aid prescription, and teaching what to do after a fall.",

  epidemiology: {
    text: "In the Cardiovascular Health Study (5,317 people aged 65 years and over) 6.9% met the frailty phenotype; it was more common with age and in women, and predicted incident falls, disability, hospitalisation and death [r2]. At least one third of community-dwelling people over 65 fall each year [r4].",
    riskFactors: {
      intrinsic: [
        "Older age and female sex (frailty) [r2]",
        "Frailty, a previous fall (especially 2 or more in 12 months) or a fall with injury [r3]",
        "Slow gait, poor balance and lower-limb weakness (modifiable) [r3]",
        "Orthostatic hypotension, syncope, cognitive impairment and delirium [r3]",
        "Comorbid chronic disease [r2]"
      ],
      extrinsic: [
        "Opioids, antiepileptics and polypharmacy [r5]",
        "Psychotropic medicines such as sedatives, antidepressants and antipsychotics (ask a prescriber to review) [r3]",
        "Loop diuretics [r6]",
        "Home hazards, unsuitable footwear and poorly fitted walking aids [r3]",
        "Physical inactivity and bed rest (modifiable)",
        "Unfamiliar environments such as a new hospital ward"
      ]
    }
  },

  mechanism: {
    summary: "Frailty builds slowly as muscle, nervous, hormonal and immune reserves decline together [r1]. A fall usually happens when a demand such as standing up, turning or reaching exceeds what balance, strength and blood pressure control can deliver on that day.",
    sequence: [
      "Activity falls over months, often after illness, pain or loss of confidence.",
      "Leg strength and power decline, and walking slows.",
      "Balance reactions become slower and smaller, so a stumble is harder to correct.",
      "A trigger arrives: infection, a new medicine, dehydration, low blood pressure on standing or a hazard underfoot.",
      "The person loses balance while rising, turning or walking and cannot recover.",
      "They may be unable to get up, and fear of falling then reduces activity further."
    ],
    variants: [
      { name: "Trip or slip", description: "An obstacle or wet surface that a fitter person would recover from." },
      { name: "Dizziness or syncope on standing", description: "Orthostatic hypotension or a cardiac rhythm problem; unexplained or repeated falls need a cardiovascular assessment [r3]." },
      { name: "Acute illness", description: "A new fall can be the first sign of infection, stroke, delirium or a medicine effect." }
    ]
  },

  anatomy: {
    text: "Staying upright depends on the sensory systems (vision, vestibular organs, proprioception from the feet and ankles), central processing and attention, and a fast, strong motor response from the hips, knees and ankles. Blood pressure reflexes keep the brain perfused when rising. Frailty reduces reserve in several of these at once [r1].",
    structures: [
      { name: "Quadriceps and hip extensors", role: "Raise the body from a chair and control lowering." },
      { name: "Hip abductors and ankle muscles", role: "Catch and correct sideways and forward sway." },
      { name: "Vestibular organs, eyes and foot sensation", role: "Tell the brain where the body is in space." },
      { name: "Brain (attention and executive function)", role: "Plans steps and divides attention while walking." },
      { name: "Autonomic cardiovascular reflexes", role: "Hold blood pressure when changing posture." },
      { name: "Proximal femur, wrist and vertebrae", role: "Common sites of fragility fracture when a fall occurs." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Frailty is a failure of homoeostasis: decline accumulates across many physiological systems until a small stressor produces a large and slow-to-recover change in health [r1]. In muscle this shows as sarcopenia (low strength with low muscle quantity or quality). A fall is then the result of a system working close to its limit, and the injury that follows depends on bone strength, the direction of the fall and protective reactions.",
    structures: [
      { name: "Skeletal muscle", effect: "Loss of fibre size, especially fast fibres, with fat infiltration and reduced power." },
      { name: "Nervous system", effect: "Slower conduction and processing, fewer motor units and poorer balance strategies." },
      { name: "Bone", effect: "Osteoporosis often coexists and turns a low-energy fall into a fracture." }
    ],
    muscles: [
      { name: "Quadriceps and gluteals", effect: "Weakness makes rising, stairs and step recovery difficult." },
      { name: "Plantarflexors and dorsiflexors", effect: "Reduced ankle power and foot clearance raise trip risk." },
      { name: "Trunk muscles", effect: "Poorer control of the centre of mass during reaching and turning." }
    ],
    cellular: [
      { phase: "Anabolic resistance", timing: "Months to years", description: "Muscle responds less to feeding and loading, so more stimulus and protein are needed [r7]." },
      { phase: "Low-grade inflammation and hormonal change", timing: "Long term", description: "Immune and endocrine changes contribute to the decline in reserve [r1]." },
      { phase: "Fibre loss and atrophy", timing: "Faster during illness or bed rest", description: "Motor units are lost and remaining fibres shrink." }
    ],
    systems: [
      { system: "Musculoskeletal", effect: "Lower strength, power and bone density." },
      { system: "Nervous", effect: "Slower reactions, cognitive vulnerability and delirium risk." },
      { system: "Cardiovascular", effect: "Reduced aerobic capacity and blunted blood pressure responses on standing." },
      { system: "Endocrine, immune and nutrition", effect: "Weight loss, undernutrition and inflammation accelerate muscle loss [r1,r8]." },
      { system: "Psychological", effect: "Concern about falling leads to activity restriction and deconditioning [r3]." }
    ]
  },

  grading: {
    system: "Frailty phenotype (Fried) [r2]; the Clinical Frailty Scale is a judgement-based alternative [r9]",
    grades: [
      { grade: "Not frail (0 criteria)", description: "None of weight loss, exhaustion, weakness, slowness or low activity." },
      { grade: "Intermediate or pre-frail (1–2)", description: "Higher risk of becoming frail over 3–4 years [r2].", prognosis: "A good target for prevention." },
      { grade: "Frail (3–5)", description: "Clinical syndrome with higher risk of falls, disability, hospitalisation and death [r2].", prognosis: "Needs a multifactorial plan." },
      { grade: "Clinical Frailty Scale", description: "Originally a 7-point scale of fitness to frailty; each step raised risk of death and institutional care [r9]. A 9-point version is in common use (clinical convention)." }
    ]
  },

  timeframes: {
    summary: "Frailty is long term and can improve or worsen. The phases below describe a course of rehabilitation after a fall, not tissue healing; fractures follow their own timelines.",
    healing: [
      { phase: "After a fall or new decline", startDay: 0, endDay: 14, description: "Exclude injury and acute illness, restore safe mobility and start simple strength work." },
      { phase: "Active strength and balance training", startDay: 7, endDay: 84, description: "Progressive, individualised sessions; guideline dose is at least 12 weeks [r3]." },
      { phase: "Consolidation and maintenance", startDay: 84, endDay: 365, description: "Continue longer for greater effect [r3]; gains are lost if training stops." }
    ],
    milestones: [
      { label: "Safe transfers with the right aid", day: 3, note: "Often earlier; depends on injury and medical state." },
      { label: "Reassess gait, balance and goals", day: 42, note: "Clinical convention." },
      { label: "First 12-week block complete", day: 84, note: "Guideline minimum programme length [r3]." },
      { label: "Ongoing community exercise", day: 180 }
    ],
    returnToSport: "Return to usual life is the goal: walking, community access, hobbies and, where relevant, driving (follow local licensing rules). There is no fixed time."
  },

  clinicalPresentation: {
    symptoms: ["Tiredness and reduced endurance", "Unsteadiness, near-falls or falls", "Difficulty rising from a chair, climbing stairs or walking distances", "Worry about falling and avoiding activity", "Dizziness on standing"],
    signs: ["Slow walking speed", "Weak grip and poor chair-rise performance", "Unintentional weight loss", "Using furniture to steady (\"furniture walking\")", "Bruises or unexplained injuries"]
  },

  assessment: {
    subjective: [
      "Ask about falls in the past year, unsteadiness when standing or walking, and worry about falling (three key questions) [r3].",
      "For each fall: what they were doing, warning symptoms, loss of consciousness, head strike, time on the floor and injury [r3].",
      "Medicines, with attention to opioids, antiepileptics, sedatives, diuretics and anticoagulants.",
      "Nutrition, weight loss, continence, vision, hearing, cognition and mood.",
      "Baseline function two weeks before the current illness, home set-up, supports and personal goals."
    ],
    observation: ["Footwear and feet", "Sit-to-stand strategy and use of arms", "Gait pattern, turning and aid use", "Bruising, skin tears and pressure areas"],
    palpation: ["Tenderness over the hip, pelvis, wrist, ribs and spine after any fall", "Calf tenderness or swelling after reduced mobility", "Muscle bulk of thighs and calves"],
    rangeOfMotion: ["Ankle dorsiflexion (limits step recovery and rising)", "Hip and knee extension in standing", "Cervical range before vestibular testing"],
    strength: ["Handgrip dynamometry", "Chair stand (five times or 30 seconds)", "Knee extensor and hip abductor strength", "Calf raise capacity"],
    neuro: ["Lower-limb sensation and proprioception", "Tone, coordination and new focal weakness", "Cognition and delirium screen (for example 4AT) [r3]", "Vestibular screen if dizziness is described"],
    functional: ["4 m gait speed [r3]", "Timed Up and Go (TUG)", "Tandem and single-leg stance [r3]", "Short Physical Performance Battery (SPPB)", "Floor transfer when safe and appropriate"],
    specialTests: [
      { name: "Gait speed", purpose: "Falls risk stratification.", procedure: "Time usual-pace walking over 4 m with the usual aid.", positive: "Below 0.8 m/s [r3].", refs: ["r3"] },
      { name: "Timed Up and Go", purpose: "Mobility screen; poor at ruling falls out.", procedure: "Rise from a chair, walk 3 m, turn, return and sit.", positive: "The guideline uses more than 15 s; a meta-analysis used 13.5 s or more.", sensitivity: "31% (95% CI 13–57%) at 13.5 s", specificity: "74% (95% CI 52–88%) at 13.5 s", refs: ["r3", "r10"] },
      { name: "Lying and standing blood pressure", purpose: "Detect orthostatic hypotension.", procedure: "Measure after at least 5 minutes lying, then repeatedly on standing for up to 3 minutes [r3].", positive: "A sustained fall of 20 mmHg or more systolic or 10 mmHg or more diastolic within 3 minutes of standing (consensus definition [r19]; follow local policy). Note symptoms on standing even without this drop.", refs: ["r3", "r19"] }
    ],
    clinicalRules: [
      { name: "Features of high falls risk", description: "A fall with injury, 2 or more falls in 12 months, known frailty, unable to get up without help for at least an hour, or suspected loss of consciousness: offer a multifactorial assessment [r3]." }
    ],
    outcomeMeasures: [
      { name: "Short Physical Performance Battery", use: "Balance, gait speed and chair rise in one score." },
      { name: "Falls Efficacy Scale International (short or full)", use: "Concern about falling." },
      { name: "Berg Balance Scale or Mini-BESTest", use: "Detailed balance profile to target exercise." },
      { name: "Falls diary", use: "Rate of falls and near-falls over time." }
    ],
    imaging: [
      { modality: "X-ray (then CT or MRI if negative and still suspicious)", indication: "Hip, groin, wrist, rib or spine pain after a fall, or inability to weight bear", findings: "Fragility fracture." },
      { modality: "CT head", indication: "Head strike or possible head strike, especially with anticoagulant or antiplatelet use, per local head injury protocol", findings: "Intracranial haemorrhage." },
      { modality: "ECG and bloods", indication: "Unexplained fall, syncope or new decline", findings: "Arrhythmia, anaemia, electrolyte or kidney disturbance, infection." },
      { modality: "Bone density (DXA)", indication: "Fracture risk assessment", findings: "Osteoporosis." }
    ]
  },

  differentials: [
    { name: "Sarcopenia", id: "sarcopenia", distinguishing: "Muscle disease defined by low strength and muscle quantity or quality; often part of frailty but narrower." },
    { name: "Hospital-associated deconditioning", id: "hospital-associated-deconditioning", distinguishing: "Recent step down in function after admission." },
    { name: "Orthostatic hypotension", id: "orthostatic-hypotension", distinguishing: "Symptoms on standing with a measurable blood pressure drop." },
    { name: "BPPV", id: "bppv", distinguishing: "Brief positional vertigo with a positive positional test." },
    { name: "Parkinson's disease", id: "parkinsons-disease", distinguishing: "Bradykinesia, rigidity, tremor, shuffling and freezing." },
    { name: "Delirium", id: "delirium", distinguishing: "Acute, fluctuating inattention; needs urgent medical cause-finding." },
    { name: "Normal pressure hydrocephalus", id: "normal-pressure-hydrocephalus", distinguishing: "Magnetic gait with cognitive change and urinary symptoms." }
  ],

  redFlags: [
    "Head strike, new confusion, drowsiness, vomiting, severe headache, seizure or focal weakness after a fall: urgent medical review or ambulance. Intracranial bleeding was found in about 5% of older people attending emergency departments after a fall [r11].",
    "Head strike or possible head strike in anyone taking an anticoagulant or antiplatelet medicine: arrange same-day emergency assessment and start neurological observations, even if they seem well. A normal first impression does not exclude a bleed. NICE advises considering a CT head scan within 8 hours of injury for people on these medicines, other than aspirin alone [r18].",
    "Do not be reassured by study averages: one meta-analysis of older emergency department patients with head injury found raised odds of bleeding with dual antiplatelet therapy but no significant rise with anticoagulants [r12]. This is observational evidence and does not replace urgent assessment.",
    "Unwitnessed fall, head strike or new confusion: neurological observations, repeated at the frequency set by the medical team and local policy [r17].",
    "Hip, groin or thigh pain, a shortened or externally rotated leg, or inability to weight bear: suspect a hip or pelvic fracture. Do not stand, sit or walk them; keep them still and warm and call an ambulance (on a ward, urgent medical review) for imaging.",
    "Neck or back pain, or new limb weakness or numbness after a fall: suspect spinal injury. Do not move them unless in immediate danger; keep the head and neck still and call an ambulance or the medical emergency team.",
    "Collapse with loss of consciousness, chest pain, palpitations or unexplained breathlessness: call an ambulance.",
    "Long lie (an hour or more on the floor): medical review for dehydration, kidney injury, hypothermia, pressure damage and pneumonia [r3]."
  ],

  management: {
    principles: "Treat frailty as a whole-person problem: find what matters to the person, identify modifiable contributors and combine exercise, nutrition, medicine review, vision, footwear, home safety and social support in one plan [r3,r8]. Restricting activity to prevent falls causes further loss of strength, so aim for safe movement, not no movement.",
    medical: [
      { name: "Comprehensive geriatric assessment", description: "Multidisciplinary review of medical, functional, cognitive and social needs, followed by a coordinated plan [r3,r8].", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r8"] },
      { name: "Medication review and deprescribing", description: "Withdraw or reduce fall-risk-increasing drugs where appropriate, as a prescriber decision [r3,r5]. In care facilities, general medication review alone may make little or no difference [r13].", evidence: "limited", recommendation: "recommended", refs: ["r3", "r5", "r13"] },
      { name: "Manage orthostatic hypotension and arrhythmia", description: "Include orthostatic hypotension treatment in the plan for fallers; investigate suspected syncope [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Nutrition support", description: "Protein and energy supplements when there is weight loss or undernutrition; dietitian referral [r8].", evidence: "limited", recommendation: "recommended", refs: ["r8"] },
      { name: "Vitamin D", description: "In care facility residents with low levels it probably reduces the rate of falls [r13]; otherwise reserve it for those at risk of deficiency [r3].", evidence: "moderate", recommendation: "consider", refs: ["r3", "r13"] },
      { name: "Drug treatment for frailty itself", description: "No current medicine is recommended for frailty [r8].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r8"] }
    ],
    physio: [
      { name: "Balance and functional exercise", description: "Sit-to-stand, stepping, reaching and reducing support, progressed in difficulty. In community dwellers, exercise reduced the rate of falls by 23% and balance and functional training by 24% [r4]. Guideline dose: 3 or more sessions a week for at least 12 weeks [r3].", evidence: "strong", recommendation: "recommended", refs: ["r3", "r4"] },
      { name: "Multicomponent exercise including progressive resistance", description: "First-line therapy for frailty [r8]; combined exercise types probably reduce falls rate [r4].", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r8"] },
      { name: "Tai chi", description: "A group option that may reduce falls [r4].", evidence: "moderate", recommendation: "consider", refs: ["r4"] },
      { name: "Walking or resistance training on their own", description: "Effects on falls are uncertain for walking, dance or mainly resistance programmes, so do not rely on them without balance work [r4].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r4"] },
      { name: "Multifactorial intervention after assessment", description: "May lower the rate of falls compared with usual care but not the number of people falling, and showed no extra benefit over falls advice or education [r14]. The guideline advises it for high-risk people [r3].", evidence: "limited", recommendation: "consider", refs: ["r3", "r14"] },
      { name: "Individualised falls education in hospital", description: "For cognitively able rehabilitation inpatients, one-to-one education plus staff training reduced falls and injurious falls in an Australian trial [r15].", evidence: "moderate", recommendation: "recommended", refs: ["r15"] },
      { name: "Bed or chair alarms as the main strategy", description: "Effect on hospital falls is very uncertain [r13].", evidence: "very-limited", recommendation: "not-recommended", refs: ["r13"] },
      { name: "Walking aid, footwear and home safety", description: "Fit and teach the aid, review footwear and involve occupational therapy for home hazards as part of the plan [r3].", evidence: "limited", recommendation: "recommended", refs: ["r3"] },
      { name: "Getting up from the floor and calling for help", description: "Practise floor transfers where safe, and set up an alarm and a plan. Many people over 90 cannot get up after a fall and alarms are often not used [r16].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r16"] }
    ],
    education: [
      "Falls are not an inevitable part of ageing; many risk factors can be changed.",
      "Balance has to be challenged to improve. Keep practising for months, not weeks.",
      "Stand up in stages if you feel dizzy, and tell your doctor.",
      "Keep a phone or alarm on your body, not across the room.",
      "Tell someone about any fall, even without injury. If you hit your head, get medical care the same day, and urgently if you take blood-thinning medicine or feel drowsy, confused or sick."
    ]
  },

  rehab: {
    overview: "Progress by ability and symptoms, not by date. Challenge balance close to the limit of safety with a support within reach, and load muscles hard enough to feel effortful. Frail people can train at moderate to high effort when medically stable.",
    stages: [
      {
        name: "Make safe and start moving",
        timeframe: "Days 0–14 after a fall or illness (inpatient or home)",
        goals: ["Exclude fracture, head injury and acute illness", "Safe transfers and walking with the right aid", "Sit out of bed and walk every day"],
        precautions: ["Follow weight-bearing orders after any fracture", "Stand by with a gait belt until safe (clinical convention)", "Check lying and standing blood pressure if dizzy"],
        exercises: [
          { name: "Sit-to-stand", dosage: "2–3 × 5–8, raise the seat if needed, daily", cues: "Nose over toes, push through heels", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Ankle pumps and bed or chair marching", dosage: "20 reps, several times a day", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Supported standing weight shift", dosage: "2 × 10 each way with a bench or frame", cues: "Move the hips over each foot", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Short, frequent walks", dosage: "3 or more walks a day, gradually longer", cues: "Use the prescribed aid" }
        ],
        progressionCriteria: ["Stable observations and no new red flags", "Transfers with at most supervision", "Walks to the toilet safely with the aid"]
      },
      {
        name: "Build strength and balance",
        timeframe: "Weeks 2–12",
        goals: ["Faster, stronger sit-to-stand", "Less arm support in standing tasks", "Gait speed improving"],
        precautions: ["Keep a solid support within reach", "Stop for chest pain, faintness or unusual breathlessness"],
        exercises: [
          { name: "Loaded sit-to-stand or squat", dosage: "2–3 × 8–12, effort about 5–7 out of 10, 2–3 days a week", cues: "Add a weight when 12 reps feel easy", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Step-ups", dosage: "2–3 × 8 each leg, rail if needed", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Double-leg calf raise", dosage: "3 × 10–15", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Standing hip abduction", dosage: "3 × 10 each side", figure: { pose: "ex-hip-abduction-standing", view: "anterior" } },
          { name: "Tandem stance and walking", dosage: "4 × 30 s holds, then 4 lengths of a bench", cues: "Reduce hand support before adding time", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Holds tandem stance 30 s without hands", "Manages heavier loads or more repetitions", "No falls or a falling near-fall trend"]
      },
      {
        name: "Challenge real-life balance",
        timeframe: "Weeks 8–24",
        goals: ["Recover from reaching, turning and stepping", "Walk in community conditions", "Get up from the floor if appropriate"],
        precautions: ["Screen knees, hips and fracture status before floor practice"],
        exercises: [
          { name: "Obstacle stepping", dosage: "10 minutes, 2–3 days a week", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Reaching beyond arm's length", dosage: "3 × 10 in several directions", figure: { pose: "ex-reach-forward", view: "lateral" } },
          { name: "Dual-task walking", dosage: "5–10 minutes while counting or carrying" },
          { name: "Floor-to-stand practice", dosage: "3–5 repetitions with a chair", cues: "Roll, kneel, then use the chair" }
        ],
        progressionCriteria: ["Meets personal mobility goals", "Confidence improved on the Falls Efficacy Scale", "Has an independent or group programme to continue"]
      },
      {
        name: "Keep it going",
        timeframe: "Long term",
        goals: ["Sustain 3 balance-challenging sessions a week [r3]", "Respond quickly to new illness or falls"],
        precautions: [],
        exercises: [
          { name: "Community strength and balance class or Tai chi", dosage: "Weekly class plus home sessions" },
          { name: "Home balance circuit", dosage: "3 times a week, 20–30 minutes", figure: { pose: "ex-single-leg-balance", view: "anterior" } },
          { name: "Walking", dosage: "Most days, in addition to balance work" }
        ],
        progressionCriteria: ["Attends and progresses", "Re-assessed after any fall or hospital stay"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Usual mobility tasks completed safely with the agreed aid and supervision", "Knows what to do and whom to call after a fall", "Has a continuing exercise plan"],
    tests: ["4 m gait speed", "Timed Up and Go", "Chair stand", "Tandem and single-leg stance"]
  },
  prognosis: "Frailty predicts falls, disability, hospital admission and death [r2], but function can improve with exercise and care planning [r8]. A long lie after a fall is associated with serious injury, admission and moves to long-term care [r16].",
  prevention: ["Regular strength and balance activity before frailty sets in", "Adequate protein and energy intake", "Annual falls questions for older people in primary care [r3]", "Early mobility during any hospital stay", "Regular review of medicines, vision and feet"],
  clinicalPearls: [
    "Ask how long they were on the floor and how they got up; it often reveals more than the fall itself.",
    "A new fall in a frail person is an illness until proven otherwise: check temperature, hydration, medicines and cognition.",
    "If balance exercises never wobble, they are too easy.",
    "A walking aid that stays in the cupboard does not reduce risk; agree when and where it will be used."
  ],
  related: ["sarcopenia", "hospital-associated-deconditioning", "hip-fracture", "orthostatic-hypotension", "pressure-injury", "delirium"],

  safety: {
    beforeTreatment: [
      "After any recent fall, confirm a post-fall assessment has been done: conscious state, head strike, pain, fracture signs, neurological changes and observations (local post-fall policy).",
      "Check anticoagulant or antiplatelet use, head strike (or unwitnessed fall) and whether medical review, any imaging and neurological observations are complete; delay exercise until they are.",
      "Check lying and standing blood pressure, heart rate, oxygen saturation and temperature; ask about dizziness.",
      "Screen for delirium (for example 4AT) and note cognition and ability to follow instructions.",
      "Check weight-bearing orders, lines, catheter, footwear, aid and skin, and recent food and fluid intake and blood glucose if diabetic."
    ],
    stopCriteria: [
      "Faintness, loss of consciousness, a significant blood pressure drop with symptoms: sit or lie them down and call for help (clinical convention; follow local policy).",
      "Chest pain, new irregular pulse, marked breathlessness or oxygen saturation below the person's target (clinical convention; follow local policy).",
      "New confusion, drowsiness, headache, vomiting or focal weakness: stop and escalate urgently.",
      "New pain on weight bearing or a fall during the session: do not lift until assessed.",
      "Any head strike during a session, particularly on an anticoagulant or antiplatelet: stop and arrange same-day medical assessment and neurological observations [r18]."
    ],
    precautions: [
      "Never lift a person from the floor before checking conscious state, breathing, head, neck, spine, hip and other injury. If spinal injury or hip fracture is possible, do not sit or stand them or use a sitting lifter; wait for trained help and suitable equipment (follow local policy).",
      "While they wait on the floor, keep them warm, reassure them and record how long they have been down.",
      "Use a gait belt and a second person when balance or weight bearing is uncertain (clinical convention).",
      "Do not use restraints or enforced bed rest to prevent falls; they add to deconditioning (clinical consensus).",
      "Respect fracture, sternal, spinal or hip precautions."
    ]
  },

  references: [
    { id: "r1", citation: "Clegg A, Young J, Iliffe S, et al. Frailty in elderly people. Lancet. 2013;381(9868):752-62.", pmid: "23395245", doi: "10.1016/S0140-6736(12)62167-9", type: "narrative-review", year: 2013 },
    { id: "r2", citation: "Fried LP, Tangen CM, Walston J, et al. Frailty in older adults: evidence for a phenotype. J Gerontol A Biol Sci Med Sci. 2001;56(3):M146-56.", pmid: "11253156", doi: "10.1093/gerona/56.3.m146", type: "cohort", year: 2001 },
    { id: "r3", citation: "Montero-Odasso M, van der Velde N, Martin FC, et al. World guidelines for falls prevention and management for older adults: a global initiative. Age Ageing. 2022;51(9):afac205.", pmid: "36178003", doi: "10.1093/ageing/afac205", type: "clinical-practice-guideline", year: 2022 },
    { id: "r4", citation: "Sherrington C, Fairhall NJ, Wallbank GK, et al. Exercise for preventing falls in older people living in the community. Cochrane Database Syst Rev. 2019;1(1):CD012424.", pmid: "30703272", doi: "10.1002/14651858.CD012424.pub2", type: "systematic-review", year: 2019 },
    { id: "r5", citation: "Seppala LJ, van de Glind EMM, Daams JG, et al. Fall-risk-increasing drugs: a systematic review and meta-analysis: III. Others. J Am Med Dir Assoc. 2018;19(4):372.e1-372.e8.", pmid: "29402646", doi: "10.1016/j.jamda.2017.12.099", type: "meta-analysis", year: 2018 },
    { id: "r6", citation: "de Vries M, Seppala LJ, Daams JG, et al. Fall-risk-increasing drugs: a systematic review and meta-analysis: I. Cardiovascular drugs. J Am Med Dir Assoc. 2018;19(4):371.e1-371.e9.", pmid: "29396189", doi: "10.1016/j.jamda.2017.12.013", type: "meta-analysis", year: 2018 },
    { id: "r7", citation: "Bauer J, Biolo G, Cederholm T, et al. Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group. J Am Med Dir Assoc. 2013;14(8):542-59.", pmid: "23867520", doi: "10.1016/j.jamda.2013.05.021", type: "consensus-statement", year: 2013 },
    { id: "r8", citation: "Dent E, Morley JE, Cruz-Jentoft AJ, et al. Physical frailty: ICFSR international clinical practice guidelines for identification and management. J Nutr Health Aging. 2019;23(9):771-787.", pmid: "31641726", doi: "10.1007/s12603-019-1273-z", type: "clinical-practice-guideline", year: 2019 },
    { id: "r9", citation: "Rockwood K, Song X, MacKnight C, et al. A global clinical measure of fitness and frailty in elderly people. CMAJ. 2005;173(5):489-95.", pmid: "16129869", doi: "10.1503/cmaj.050051", type: "cohort", year: 2005 },
    { id: "r10", citation: "Barry E, Galvin R, Keogh C, et al. Is the Timed Up and Go test a useful predictor of risk of falls in community dwelling older adults: a systematic review and meta-analysis. BMC Geriatr. 2014;14:14.", pmid: "24484314", doi: "10.1186/1471-2318-14-14", type: "meta-analysis", year: 2014 },
    { id: "r11", citation: "de Wit K, Merali Z, Kagoma YK, et al. Incidence of intracranial bleeding in seniors presenting to the emergency department after a fall: a systematic review. Injury. 2020;51(2):157-163.", pmid: "31901331", doi: "10.1016/j.injury.2019.12.036", type: "systematic-review", year: 2020 },
    { id: "r12", citation: "Dubucs X, Gingras V, Boucher V, et al. Risk factors for traumatic intracranial hemorrhage in older adults sustaining a head injury in ground-level falls: a systematic review and meta-analysis. Ann Emerg Med. 2026;87(2):181-191.", pmid: "40699169", doi: "10.1016/j.annemergmed.2025.05.021", type: "meta-analysis", year: 2026 },
    { id: "r13", citation: "Cameron ID, Dyer SM, Panagoda CE, et al. Interventions for preventing falls in older people in care facilities and hospitals. Cochrane Database Syst Rev. 2018;9(9):CD005465.", pmid: "30191554", doi: "10.1002/14651858.CD005465.pub4", type: "systematic-review", year: 2018 },
    { id: "r14", citation: "Swarnalatha C, Wood L, Newell P, et al. Multifactorial and multiple component interventions for preventing falls in older people living in the community. Cochrane Database Syst Rev. 2026;9(9):CD012221.", pmid: "42764178", doi: "10.1002/14651858.CD012221.pub3", type: "systematic-review", year: 2026 },
    { id: "r15", citation: "Hill AM, McPhail SM, Waldron N, et al. Fall rates in hospital rehabilitation units after individualised patient and staff education programmes: a pragmatic, stepped-wedge, cluster-randomised controlled trial. Lancet. 2015;385(9987):2592-9.", pmid: "25865864", doi: "10.1016/S0140-6736(14)61945-0", type: "rct", year: 2015 },
    { id: "r16", citation: "Fleming J, Brayne C, Cambridge City over-75s Cohort (CC75C) study collaboration. Inability to get up after falling, subsequent time on floor, and summoning help: prospective cohort study in people over 90. BMJ. 2008;337:a2227.", pmid: "19015185", doi: "10.1136/bmj.a2227", type: "cohort", year: 2008 },
    { id: "r17", citation: "Australian Commission on Safety and Quality in Health Care. Preventing falls and harm from falls in older people: best practice guidelines for Australian residential aged care services. Sydney: ACSQHC; 2025.", url: "https://www.safetyandquality.gov.au/sites/default/files/2025-06/falls-guidelines-for-racs.pdf", type: "clinical-practice-guideline", year: 2025 },
    { id: "r18", citation: "National Institute for Health and Care Excellence. Head injury: assessment and early management. NICE guideline NG232. London: NICE; 2023.", url: "https://www.nice.org.uk/guidance/ng232", type: "clinical-practice-guideline", year: 2023 },
    { id: "r19", citation: "Freeman R, Wieling W, Axelrod FB, et al. Consensus statement on the definition of orthostatic hypotension, neurally mediated syncope and the postural tachycardia syndrome. Clin Auton Res. 2011;21(2):69-72.", pmid: "21431947", doi: "10.1007/s10286-011-0119-5", type: "consensus-statement", year: 2011 }
  ],

  animation: {
    title: "How frailty leads to a fall",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, actor: "person", pose: "sit", root: { x: 0 } },
          { t: 1.4, actor: "person", pose: "sit-to-stand", root: { x: 0 } },
          { t: 2.2, actor: "person", pose: "stand", root: { x: 0 } },
          { t: 3.0, actor: "person", pose: "walk-heel-strike", root: { x: 35 } },
          { t: 3.7, actor: "person", pose: "walk-push-off", root: { x: 65 } },
          { t: 4.5, actor: "person", pose: "dizzy-sway", root: { x: 85 } },
          { t: 5.5, actor: "person", pose: "fall-backward", root: { x: 85 }, ease: "in" },
          { t: 7, actor: "person", pose: "fall-backward", root: { x: 85 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [0.8, 2.4], at: "thighR" }, { t: [3.6, 5.5], at: "head" }],
        impacts: [{ t: 5.5, at: "pelvis" }],
        slowmo: [{ t: [4.4, 5.5], rate: 0.4 }],
        captions: [
          { t: 0, text: "An older person with low reserve rises from a chair." },
          { t: 1.6, text: "Weak thighs make standing up slow and effortful." },
          { t: 3.6, text: "Blood pressure or balance fails to keep up, and they feel unsteady." },
          { t: 5.3, text: "The recovery step is too slow and they fall." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "thighR", captions: [{ t: 0, text: "Looking at the thigh muscles that lift and catch the body." }] },
      {
        type: "closeup", label: "Weak thigh", duration: 8, scene: "thigh-anterior",
        actions: [
          { t: 0, do: "fade", target: "rfCentralTendon", to: 0, dur: 0.1 },
          { t: 0, do: "highlight", target: "vastusLateralis" },
          { t: 0.4, do: "label", target: "vastusLateralis", text: "Quadriceps" },
          { t: 2.0, do: "atrophy", target: "vastusLateralis", amount: 0.8, dur: 2 },
          { t: 2.0, do: "atrophy", target: "vastusMedialis", amount: 0.8, dur: 2 },
          { t: 2.0, do: "atrophy", target: "rectusFemoris", amount: 0.8, dur: 2 },
          { t: 4.5, do: "label", target: "rectusFemoris", text: "Less bulk and power" },
          { t: 6.0, do: "camera", target: "vastusLateralis", zoom: 1.4, dur: 1 }
        ],
        captions: [
          { t: 0, text: "The quadriceps lift you from a chair and control each step." },
          { t: 2.0, text: "With inactivity and ageing the muscle shrinks and loses power." },
          { t: 4.5, text: "Less power leaves little margin to recover from a stumble." }
        ]
      },
      {
        type: "micro", label: "Muscle change", duration: 9, tissue: "muscle-wasting",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.5, stage: "catabolism" }, { t: 3, stage: "atrophy" }, { t: 4.5, stage: "fat-infiltration" }, { t: 6, stage: "resistance-training" }, { t: 7.5, stage: "regrowth" }],
        captions: [
          { t: 0, text: "Healthy muscle has plump fibres with little fat between them." },
          { t: 1.5, text: "Illness and inactivity tip protein balance towards breakdown." },
          { t: 3, text: "Fibres shrink." },
          { t: 4.5, text: "Fat collects between and within fibres, lowering muscle quality." },
          { t: 6, text: "Progressive resistance training gives the muscle a reason to rebuild." },
          { t: 7.5, text: "Strength and function can improve, even in late life." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H5" }
};
