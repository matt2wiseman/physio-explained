export default {
  id: "transient-ischaemic-attack",
  name: "Transient ischaemic attack (TIA)",
  shortName: "TIA",
  aka: ["TIA", "mini-stroke", "transient stroke symptoms", "warning stroke", "transient monocular blindness", "amaurosis fugax"],
  region: "brain",
  tissues: ["brain", "vascular"],
  onset: "acute",
  mechanismType: ["vascular"],
  populations: ["older adults", "people with high blood pressure, diabetes or atrial fibrillation", "people who smoke", "people with carotid artery disease"],
  sports: [],
  urgency: "emergency",
  summary: "Brief stroke-like symptoms from temporary loss of blood flow, with no infarct on imaging. It warns of a high early stroke risk, so it needs same-day medical assessment even after symptoms go.",
  keyFacts: [
    { label: "Definition", value: "Temporary neurological dysfunction from focal brain, spinal cord or retinal ischaemia, without acute infarction" },
    { label: "Early stroke risk", value: "Highest in the first days; in a modern specialist registry it was 1.5% at 2 days and 5.1% at 1 year" },
    { label: "Key test", value: "Urgent specialist assessment with brain and vessel imaging and ECG; a normal examination does not rule it out" },
    { label: "Treatment", value: "Urgent preventive medicines, started the same day where appropriate, cut early stroke risk markedly in one population study" },
    { label: "Physio role", value: "Recognise, send for urgent care, then exercise and risk-factor support once cleared" }
  ],
  overview: "If symptoms of stroke appear, even if they have already stopped, treat it as an emergency: call an ambulance or go straight to an emergency department. Do not drive yourself. Do not wait and do not exercise [r1,r2].\n\nA transient ischaemic attack (TIA) is a short episode of neurological dysfunction from ischaemia of the brain, spinal cord or retina without infarction on imaging [r3]. Symptoms often last minutes. The risk of a stroke is concentrated in the first days, and it can be lowered greatly by fast assessment and treatment [r4,r5].\n\nPhysiotherapists meet TIA in two ways: recognising it in a clinic or gym, and helping people reduce long-term risk through exercise after medical clearance [r6].",

  epidemiology: {
    text: "At least 240 000 people each year in the United States have a TIA, and the 90-day stroke risk has been reported as high as 17.8% in some series, with almost half within 2 days [r2]. In the TIAregistry.org cohort of 4789 people with TIA or minor stroke seen in specialist services, stroke occurred in 1.5% by 2 days, 2.1% by 7 days, 3.7% by 90 days and 5.1% by 1 year, with 33.4% showing an acute infarct on imaging [r5]. The cohorts differ, which partly explains the different risk figures.",
    riskFactors: {
      intrinsic: ["Older age (60 or over scores on ABCD2) [r7]", "Previous TIA or stroke", "Diabetes (also an ABCD2 item) [r7]", "Atrial fibrillation, found in 10.4% of the registry [r5]"],
      extrinsic: ["High blood pressure (modifiable) [r7,r8]", "Smoking (modifiable)", "Physical inactivity and poor diet (modifiable)", "Large-artery atherosclerosis, linked to a higher recurrence risk [r5]"]
    }
  },

  mechanism: {
    summary: "A small clot or a sudden fall in flow past a narrowed artery briefly starves part of the brain or retina. Flow returns before lasting infarction, so symptoms resolve.",
    sequence: [
      "A small embolus breaks from a carotid plaque or the heart, or flow falls past a tight narrowing.",
      "A brain or eye artery is briefly blocked.",
      "Cells stop working and a focal symptom appears suddenly.",
      "The clot breaks up or collateral vessels take over.",
      "Function returns, but the source of the clot is still there.",
      "Without treatment, a full stroke may follow, mostly in the first days [r2,r5]."
    ],
    variants: [
      { name: "Carotid territory", description: "One-sided weakness or speech disturbance, or loss of vision in one eye." },
      { name: "Vertebrobasilar territory", description: "Dizziness, double vision, imbalance, slurred speech, often with other brainstem signs." },
      { name: "Retinal", description: "Painless temporary loss of vision in one eye (amaurosis fugax) [r3]." },
      { name: "Cardioembolic", description: "Commonly from atrial fibrillation, which is usually treated with anticoagulation rather than antiplatelet therapy [r8]." }
    ]
  },

  anatomy: {
    text: "The carotid arteries supply the front of the brain and the eyes, and the vertebrobasilar system supplies the brainstem and cerebellum. Narrowing at the carotid bifurcation is a classic source of small clots.",
    structures: [
      { name: "Internal carotid artery", role: "Main supply to the front and side of each hemisphere and the eye" },
      { name: "Middle cerebral artery", role: "Movement, sensation and language areas" },
      { name: "Vertebral and basilar arteries", role: "Brainstem, cerebellum and back of the brain" },
      { name: "Retinal artery", role: "Supplies the retina" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Ischaemia disrupts neuronal function within minutes, but flow returns before infarction is visible [r3]. Some brief events leave a small infarct on diffusion MRI, so the definition is now based on tissue rather than time [r3]. The underlying disease, usually atherosclerosis, cardiac embolism or small-vessel disease, remains active.",
    structures: [
      { name: "Artery wall plaque", effect: "Can shed further clots" },
      { name: "Heart (atrial fibrillation)", effect: "Forms clots that travel to the brain" },
      { name: "Brain or retina", effect: "Temporary loss of function without infarction" }
    ],
    muscles: [
      { name: "Limb and face muscles", effect: "Temporarily weak; strength returns fully in a TIA" },
      { name: "Cardiorespiratory system", effect: "Low fitness is common after cerebrovascular events [r9]" }
    ],
    cellular: [
      { phase: "Flow failure", timing: "Seconds to minutes", description: "Neurones lose function as supply drops." },
      { phase: "Reperfusion", timing: "Minutes (usually well under an hour)", description: "Flow is restored and function returns (clinical convention)." },
      { phase: "Persisting risk", timing: "Days to years", description: "Unstable plaque or cardiac clots can cause stroke [r5]." }
    ],
    systems: [
      { system: "Vascular", effect: "Signals widespread artery disease and cardiovascular risk [r5]" },
      { system: "Cardiac", effect: "Rhythm problems may be found on monitoring [r3]" },
      { system: "Psychological", effect: "Anxiety, fatigue and fear of another event are common" }
    ]
  },

  grading: {
    system: "ABCD2 early risk score (0–7) [r7]; it assists triage and does not replace urgent assessment",
    grades: [
      { grade: "Age 60 or over: 1; blood pressure 140/90 or higher: 1", description: "History at presentation [r7]" },
      { grade: "One-sided weakness: 2; speech problem without weakness: 1", description: "Clinical features [r7]" },
      { grade: "Duration 60 minutes or more: 2; 10–59 minutes: 1; diabetes: 1", description: "Duration and diabetes [r7]" },
      { grade: "0–3 low, 4–5 moderate, 6–7 high", description: "2-day stroke risk in the original validation: 1.0%, 4.1% and 8.1% [r7]", prognosis: "Low scores do not exclude serious causes such as a tight carotid stenosis or atrial fibrillation" }
    ]
  },

  timeframes: {
    summary: "Symptoms resolve quickly, but the risk window is the first days and the prevention job is lifelong.",
    healing: [
      { phase: "Urgent assessment", startDay: 0, endDay: 2, description: "Imaging, ECG, bloods and preventive treatment; highest risk period [r2]" },
      { phase: "Early prevention", startDay: 1, endDay: 90, description: "Medicines, carotid treatment if needed; recurrent risk still raised [r5]" },
      { phase: "Long-term risk reduction", startDay: 90, endDay: 365, description: "Exercise, blood pressure, smoking and diet support [r6,r8]" }
    ],
    milestones: [
      { label: "Specialist review", day: 1, note: "Imaging within 24 hours recommended [r3]" },
      { label: "Exercise planning after clearance", day: 14, note: "Timing set by the doctor (clinical convention)" },
      { label: "Review of risk factors", day: 90, note: "Blood pressure, lipids, activity (clinical convention)" }
    ],
    returnToSport: "Only after medical assessment and treatment of the cause. Then build activity gradually. Driving restrictions after TIA vary: follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Sudden weakness or numbness of face, arm or leg on one side", "Sudden speech or language difficulty", "Temporary loss of vision in one eye or one side", "Sudden imbalance, double vision or dizziness with other signs", "Symptoms gone by the time of review"],
    signs: ["Often a normal examination after recovery [r2]", "Raised blood pressure", "Irregular pulse suggesting atrial fibrillation", "Carotid bruit in some (not reliable)"]
  },

  assessment: {
    subjective: ["Exact onset time, duration and whether symptoms are still present (if so, call an ambulance)", "Which body parts, speech or vision were affected, and whether onset was sudden", "Vascular history, medicines and adherence", "Previous similar episodes", "Headache, neck pain or recent trauma (think dissection)"],
    observation: ["Face, speech and posture", "Gait and balance", "General distress"],
    palpation: ["Radial pulse rhythm and rate", "Calf swelling only if relevant to history"],
    rangeOfMotion: ["Neck movement is not tested for diagnosis after sudden neurological symptoms; send for assessment first"],
    strength: ["Compare limb strength and grip on both sides to detect residual deficit"],
    neuro: ["Brief screen of face, arm, speech, vision, coordination and gait; any residual deficit means treat as stroke"],
    functional: ["After clearance: walking tolerance and fitness baseline"],
    specialTests: [
      { name: "BE-FAST check", purpose: "Recognise current stroke symptoms", procedure: "Check Balance, Eyes, Face, Arm, Speech and Time.", positive: "Any new abnormality: call an ambulance. Adding balance and eye symptoms to FAST reduced missed ischaemic strokes in one series.", refs: ["r1"] },
      { name: "ABCD2 score", purpose: "Triage early stroke risk", procedure: "Add points for age, blood pressure, clinical features, duration and diabetes.", positive: "Higher scores carry higher short-term risk; predictive ability was moderate (c statistic 0.62–0.83), so do not use it alone.", refs: ["r7"] }
    ],
    clinicalRules: [{ name: "Admit or assess urgently", description: "An older AHA statement said it is reasonable to admit people seen within 72 hours with ABCD2 of 3 or more, or where work-up cannot be done quickly [r3]." }],
    outcomeMeasures: [
      { name: "Blood pressure", use: "Main modifiable target; changes with exercise [r6]" },
      { name: "6-minute walk test", use: "Fitness and walking tolerance" },
      { name: "Physical activity diary or step count", use: "Behaviour change" }
    ],
    imaging: [
      { modality: "MRI with diffusion imaging (or CT)", indication: "Within 24 hours of symptoms [r3]", findings: "No infarct in TIA; an infarct means stroke" },
      { modality: "Neck and head vessel imaging", indication: "All suspected TIA [r2,r3]", findings: "Stenosis, dissection" },
      { modality: "ECG and longer rhythm monitoring, echocardiography", indication: "Find a cardiac source [r3]", findings: "Atrial fibrillation or other source" }
    ]
  },

  differentials: [
    { name: "Ischaemic stroke", id: "ischaemic-stroke", distinguishing: "Persisting deficit or infarct on imaging." },
    { name: "Migraine with aura", id: "migraine", distinguishing: "Symptoms spread gradually, often positive (zigzags, tingling), with headache." },
    { name: "Seizure", id: "epilepsy", distinguishing: "Jerking, altered awareness, post-event confusion." },
    { name: "Benign paroxysmal positional vertigo", id: "bppv", distinguishing: "Brief vertigo triggered by head position, no other signs." },
    { name: "Hypoglycaemia or syncope", distinguishing: "Check glucose; syncope causes global, not focal, loss." },
    { name: "Intracerebral haemorrhage", id: "haemorrhagic-stroke", distinguishing: "Imaging; headache and vomiting." },
    { name: "Functional neurological disorder", id: "functional-neurological-disorder", distinguishing: "Positive functional signs; diagnose only after vascular causes are excluded." }
  ],
  redFlags: [
    "Symptoms present now: call an ambulance immediately and record the time.",
    "Any recent episode of one-sided weakness, speech or vision loss: same-day emergency assessment, even if fully resolved [r2].",
    "Repeated or crescendo episodes: emergency.",
    "Sudden severe headache, neck pain after trauma, or falling consciousness: possible haemorrhage or dissection."
  ],

  management: {
    principles: "Speed matters: rapid assessment and immediate preventive treatment [r4]. Then address the cause and risk factors over the long term with shared goals, including physical activity [r8,r6]. In Australia, check the current online version of the living Clinical Guidelines for Stroke Management [r10]. Physiotherapy does not treat the acute TIA; its role is recognition, referral and later exercise-based risk reduction.",
    medical: [
      { name: "Urgent specialist assessment and treatment", description: "In a population study of TIA or minor stroke, cutting the median wait for clinic assessment from 3 days to under 1 day, with immediate treatment, lowered 90-day stroke from 10.3% to 2.1% [r4]. This was a before-and-after study.", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r2"] },
      { name: "Short-course dual antiplatelet therapy for high-risk TIA", description: "In the POINT trial of minor stroke or high-risk TIA, clopidogrel plus aspirin reduced major ischaemic events (5.0% versus 6.5%) but increased major bleeding (0.9% versus 0.4%) over 90 days [r11]. The doctor selects the medicines and duration.", evidence: "strong", recommendation: "recommended", refs: ["r11"] },
      { name: "Anticoagulation, carotid surgery or stenting, blood pressure and lipid control", description: "Chosen according to the cause [r8]. Watch for bleeding and dizziness.", evidence: "strong", recommendation: "recommended", refs: ["r8"] }
    ],
    physio: [
      { name: "Recognise and refer urgently", description: "Stop the session and send for emergency care if symptoms occur or are reported; do not reassure or continue [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Supervised aerobic and strength exercise after clearance", description: "Meta-analysis of 20 trials after stroke or TIA: exercise lowered systolic pressure by 4.30 mmHg and diastolic by 2.58 mmHg, with bigger falls when started within 6 months and when combined with education [r6]. Effect on recurrent events is unproven [r6]. Screen first [r9].", evidence: "moderate", recommendation: "recommended", refs: ["r6", "r9"] },
      { name: "Education and behaviour change", description: "Cover warning signs, medicine adherence, smoking, activity and sitting time [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r8", "r6"] },
      { name: "Waiting to see whether symptoms return", description: "Delay loses the window when stroke risk is highest [r2,r5].", evidence: "moderate", recommendation: "not-recommended", refs: ["r2", "r5"] }
    ],
    education: ["A TIA is a warning, not a minor event.", "If symptoms return, call an ambulance straight away; do not drive yourself.", "Take prevention medicines and do not stop them without advice.", "Regular exercise helps lower blood pressure.", "Ask when you can drive and return to heavier exercise."]
  },

  rehab: {
    overview: "There is usually no deficit to rehabilitate, so the programme builds fitness and lowers risk. Start only after medical clearance, progress with blood pressure and symptom monitoring, and stop for any new neurological symptom. Dosages are typical public health or clinical ranges.",
    stages: [
      {
        name: "Cleared to start: easy activity",
        timeframe: "First weeks after medical clearance",
        goals: ["Resume daily walking safely", "Learn warning signs"],
        precautions: ["No exercise while symptoms are present or work-up is incomplete", "Check blood pressure before sessions"],
        exercises: [
          { name: "Easy walking", dosage: "10–20 minutes, 1–2 times a day, RPE 9–11", cues: "Comfortable conversation", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2 × 10, daily", cues: "Breathe out as you stand", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Break up sitting", dosage: "Stand or march for 2–3 minutes each half hour", cues: "Set a reminder", figure: { pose: "ex-march", view: "lateral" } }
        ],
        progressionCriteria: ["No symptoms during or after activity", "Blood pressure acceptable to the treating doctor"]
      },
      {
        name: "Structured fitness",
        timeframe: "Weeks 2–12 after clearance",
        goals: ["Improve aerobic fitness and strength", "Lower blood pressure"],
        precautions: ["Screen using AEROBICS guidance [r9]", "Watch for dizziness with blood pressure medicines and bruising with antithrombotics"],
        exercises: [
          { name: "Cycling or brisk walking", dosage: "20–40 minutes, 3–5 days a week, RPE 11–14", cues: "Warm up and cool down 5 minutes", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Strength circuit", dosage: "2 days a week, 2 sets of 10–15 per major group", cues: "No breath-holding", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Step-ups", dosage: "2 × 10 each leg", cues: "Hold a rail if unsure", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } }
        ],
        progressionCriteria: ["Completes sessions at moderate effort", "Self-monitors symptoms and effort"]
      },
      {
        name: "Lifelong activity",
        timeframe: "Beyond 3 months",
        goals: ["Meet activity targets", "Keep risk factors controlled"],
        precautions: ["Seek review for new symptoms"],
        exercises: [
          { name: "Aerobic activity", dosage: "At least 150 minutes a week of moderate intensity (public health convention)", cues: "Any activity you enjoy", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Strength work", dosage: "2 days a week", cues: "Progress load gradually", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Balance for older adults", dosage: "3 days a week", cues: "Safe support", figure: { pose: "ex-single-leg-balance", view: "lateral" } }
        ],
        progressionCriteria: ["Routine established", "Follow-up with GP or stroke service in place"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Cause investigated and treatment started", "Doctor clearance for intensity planned", "No ongoing symptoms"],
    tests: []
  },
  prognosis: "Prognosis depends on the cause and how fast it is treated. Early risk fell markedly with urgent care [r4], and contemporary specialist services report lower rates than older estimates, though the risk continues through the first year [r5]. Multiple infarcts on imaging, large-artery atherosclerosis and ABCD2 of 6–7 more than doubled the risk [r5].",
  prevention: ["Treat blood pressure, lipids, diabetes and atrial fibrillation [r8]", "Exercise regularly [r6]", "Stop smoking", "Take antithrombotic medicines as prescribed [r11]"],
  clinicalPearls: ["A patient who says it has passed is still an emergency.", "Do not let ABCD2 talk you out of referral; a low score is not zero [r7].", "An irregular pulse found in clinic is worth reporting the same day.", "Blood pressure is a useful thing to check at every session."],
  related: ["ischaemic-stroke", "haemorrhagic-stroke", "subarachnoid-haemorrhage", "migraine"],

  safety: {
    beforeTreatment: ["Confirm the episode has been medically assessed and clearance given", "Ask about new symptoms since the last visit", "Check blood pressure, pulse rhythm and medicines"],
    stopCriteria: ["Any new weakness, speech, vision or balance change: stop and call an ambulance", "Chest pain, severe breathlessness, fainting or new irregular pulse (clinical convention; follow local policy)", "Severe sudden headache"],
    precautions: ["Falls and bleeding risk if on antithrombotics; a head knock on anticoagulants or antiplatelets needs medical review", "No neck manipulation or forceful neck techniques after recent unexplained neurological symptoms or new neck pain until dissection is excluded (clinical convention)", "Blood pressure monitoring; defer hard exercise when very high (follow local policy)"]
  },

  references: [
    { id: "r1", citation: "Aroor S, Singh R, Goldstein LB. BE-FAST (Balance, Eyes, Face, Arm, Speech, Time): Reducing the Proportion of Strokes Missed Using the FAST Mnemonic. Stroke. 2017;48(2):479-481.", pmid: "28082668", doi: "10.1161/STROKEAHA.116.015169", type: "cross-sectional", year: 2017 },
    { id: "r2", citation: "Amin HP, Madsen TE, Bravata DM, et al. Diagnosis, Workup, Risk Reduction of Transient Ischemic Attack in the Emergency Department Setting: A Scientific Statement From the American Heart Association. Stroke. 2023;54(3):e109-e121.", pmid: "36655570", doi: "10.1161/STR.0000000000000418", type: "consensus-statement", year: 2023 },
    { id: "r3", citation: "Easton JD, Saver JL, Albers GW, et al. Definition and evaluation of transient ischemic attack: a scientific statement for healthcare professionals from the American Heart Association/American Stroke Association Stroke Council. Stroke. 2009;40(6):2276-93.", pmid: "19423857", doi: "10.1161/STROKEAHA.108.192218", type: "consensus-statement", year: 2009 },
    { id: "r4", citation: "Rothwell PM, Giles MF, Chandratheva A, et al. Effect of urgent treatment of transient ischaemic attack and minor stroke on early recurrent stroke (EXPRESS study): a prospective population-based sequential comparison. Lancet. 2007;370(9596):1432-42.", pmid: "17928046", doi: "10.1016/S0140-6736(07)61448-2", type: "cohort", year: 2007 },
    { id: "r5", citation: "Amarenco P, Lavallée PC, Labreuche J, et al. One-Year Risk of Stroke after Transient Ischemic Attack or Minor Stroke. N Engl J Med. 2016;374(16):1533-42.", pmid: "27096581", doi: "10.1056/NEJMoa1412981", type: "cohort", year: 2016 },
    { id: "r6", citation: "Wang C, Redgrave J, Shafizadeh M, et al. Aerobic exercise interventions reduce blood pressure in patients after stroke or transient ischaemic attack: a systematic review and meta-analysis. Br J Sports Med. 2019;53(24):1515-1525.", pmid: "29743171", doi: "10.1136/bjsports-2017-098903", type: "meta-analysis", year: 2019 },
    { id: "r7", citation: "Johnston SC, Rothwell PM, Nguyen-Huynh MN, et al. Validation and refinement of scores to predict very early stroke risk after transient ischaemic attack. Lancet. 2007;369(9558):283-92.", pmid: "17258668", doi: "10.1016/S0140-6736(07)60150-0", type: "cohort", year: 2007 },
    { id: "r8", citation: "Kleindorfer DO, Towfighi A, Chaturvedi S, et al. 2021 Guideline for the Prevention of Stroke in Patients With Stroke and Transient Ischemic Attack: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2021;52(7):e364-e467.", pmid: "34024117", doi: "10.1161/STR.0000000000000375", type: "clinical-practice-guideline", year: 2021 },
    { id: "r9", citation: "MacKay-Lyons M, Billinger SA, Eng JJ, et al. Aerobic Exercise Recommendations to Optimize Best Practices in Care After Stroke: AEROBICS 2019 Update. Phys Ther. 2020;100(1):149-156.", pmid: "31596465", doi: "10.1093/ptj/pzz153", type: "clinical-practice-guideline", year: 2020 },
    { id: "r10", citation: "Hill K, English C, Campbell BCV, McDonald S, Pattuwage L, Bates P, et al. Feasibility of national living guideline methods: The Australian Stroke Guidelines. J Clin Epidemiol. 2022;142:184-193.", pmid: "34785347", doi: "10.1016/j.jclinepi.2021.11.020", type: "other", year: 2022 },
    { id: "r11", citation: "Johnston SC, Easton JD, Farrant M, et al. Clopidogrel and Aspirin in Acute Ischemic Stroke and High-Risk TIA. N Engl J Med. 2018;379(3):215-225.", pmid: "29766750", doi: "10.1056/NEJMoa1800410", type: "rct", year: 2018 }
  ],

  animation: {
    title: "How a TIA happens",
    phases: [
      { type: "moi", label: "Warning episode", duration: 6, view: "anterior", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "person", pose: "stand" },
          { t: 1.8, actor: "person", pose: "arm-drift" },
          { t: 3.6, actor: "person", pose: "arm-drift" },
          { t: 5.3, actor: "person", pose: "stand" }
        ],
        highlights: [{ t: [1.5, 3.8], at: "armR" }],
        captions: [
          { t: 0, text: "Stroke signs appear suddenly." },
          { t: 2, text: "An arm feels weak and drifts, or words will not come." },
          { t: 4.2, text: "It passes, but this is still an emergency." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "The cause lies in the arteries that supply the brain." }] },
      { type: "closeup", label: "Passing clot", duration: 9, scene: "brain-lateral",
        actions: [
          { t: 0, do: "highlight", target: "internalCarotidArtery" },
          { t: 0.3, do: "flow", target: "middleCerebralArtery" },
          { t: 1.8, do: "embolise", target: "middleCerebralArtery", at: "mcaTrunk" },
          { t: 2.4, do: "label", target: "middleCerebralArtery", text: "Small clot lodges briefly" },
          { t: 3, do: "highlight", target: "motorCortex" },
          { t: 5.5, do: "reset", target: "middleCerebralArtery" },
          { t: 5.6, do: "label", target: "middleCerebralArtery", text: "Flow returns" },
          { t: 6, do: "unhighlight", target: "motorCortex" },
          { t: 6.5, do: "highlight", target: "internalCarotidArtery" },
          { t: 6.6, do: "label", target: "internalCarotidArtery", text: "Source still present" }
        ],
        captions: [
          { t: 0, text: "A small clot can break from a diseased neck artery or the heart." },
          { t: 2, text: "It blocks a branch and the movement area stops working." },
          { t: 5.5, text: "Flow returns and function comes back." },
          { t: 7, text: "The source remains, so another clot can follow." }
        ] },
      { type: "micro", label: "Cells recover", duration: 8, tissue: "brain-ischaemia",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2, stage: "occlusion" }, { t: 3.8, stage: "energy-failure" }, { t: 5.8, stage: "healthy" }
        ],
        captions: [
          { t: 0, text: "Neurones depend on a steady blood supply." },
          { t: 2, text: "A brief blockage cuts it." },
          { t: 3.8, text: "Cells stop working as energy runs low." },
          { t: 5.8, text: "Flow returns before lasting damage shows." }
        ] }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N1" }
};
