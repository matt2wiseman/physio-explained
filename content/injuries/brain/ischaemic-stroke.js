export default {
  id: "ischaemic-stroke",
  name: "Ischaemic stroke",
  shortName: "Ischaemic stroke",
  aka: ["stroke", "cerebral infarction", "CVA", "cerebrovascular accident", "brain attack", "large vessel occlusion", "lacunar stroke", "MCA stroke"],
  region: "brain",
  tissues: ["brain", "vascular"],
  onset: "acute",
  mechanismType: ["vascular"],
  populations: ["older adults", "people with high blood pressure, diabetes or atrial fibrillation", "people who smoke", "younger adults with arterial dissection or cardiac causes"],
  sports: [],
  urgency: "emergency",
  summary: "A blocked brain artery starves tissue of blood, causing sudden weakness, speech, vision or balance loss. It is a time-critical emergency, followed by staged, task-specific rehabilitation.",
  keyFacts: [
    { label: "Typical recovery", value: "Fastest change is usually in the first weeks to months, with slower gains continuing afterwards; the course varies widely with stroke size and site (clinical convention)" },
    { label: "Key test", value: "Sudden face, arm or speech change (FAST). Adding balance and eye symptoms (BE-FAST) reduced missed strokes from 14.1% to 4.4% in one hospital series" },
    { label: "Imaging", value: "Urgent CT or MRI of the brain and arteries before any reperfusion treatment" },
    { label: "Incidence", value: "Ischaemic stroke made up 65.3% of 11.9 million new strokes worldwide in 2021" },
    { label: "Acute treatment", value: "Clot-dissolving medicine and, for large-vessel blockage, thrombectomy: earlier treatment gives better odds" }
  ],
  overview: "Any sudden face, arm, leg, speech, vision or balance change is a medical emergency: call an ambulance and note the time the person was last known well [r1,r2].\n\nAn ischaemic stroke happens when a clot or narrowed artery cuts blood flow to part of the brain. The core of the area dies quickly, while surrounding tissue (the penumbra) is at risk for hours through excitotoxicity, spreading depolarisations, inflammation and programmed cell death [r3]. Ischaemic stroke was 65.3% of 11.9 million incident strokes worldwide in 2021, when stroke was the third most common cause of death [r4].\n\nCare starts with rapid reperfusion where suitable, then organised stroke unit care, which improves survival and independence compared with general wards [r5]. Physiotherapy begins on the stroke unit with short, frequent mobilisation, avoiding intensive high-dose activity in the first 24 hours [r6], and continues as repetitive, task-specific, fitness and walking training for months or longer [r6,r7,r8].",

  epidemiology: {
    text: "Stroke was the third most common Global Burden of Disease level 3 cause of death in 2021 (7.3 million deaths). There were 93.8 million people living with stroke and 11.9 million new strokes, of which ischaemic stroke made up 65.3%, intracerebral haemorrhage 28.8% and subarachnoid haemorrhage 5.8% [r4]. High systolic blood pressure, high body mass index, high fasting glucose, sugar-sweetened drinks and low physical activity were among the attributable risks, and stroke rates were rising in people under 70 in some regions [r4].",
    riskFactors: {
      intrinsic: ["Older age", "Previous stroke or transient ischaemic attack (TIA)", "Atrial fibrillation and other cardiac sources of clots", "Family history and some inherited conditions"],
      extrinsic: ["High blood pressure (modifiable) [r4]", "Smoking (modifiable)", "High fasting glucose and high body mass index (modifiable) [r4]", "Low physical activity and poor diet (modifiable) [r4]"]
    }
  },

  mechanism: {
    summary: "A thrombus forming on an atherosclerotic artery, a clot travelling from the heart or neck arteries, or small-vessel disease blocks blood flow. Downstream neurones lose oxygen and glucose within minutes, and the deficit reflects the territory supplied.",
    sequence: [
      "A clot forms on a diseased artery or travels from the heart or carotid artery.",
      "It lodges in a brain artery, often the middle cerebral artery, and flow beyond it falls sharply.",
      "Cells in the core run out of energy and lose their ion gradients.",
      "Glutamate is released and injury spreads into the surrounding penumbra [r3].",
      "Sudden weakness, numbness, speech, vision or balance loss appears, often without pain.",
      "Restoring flow early can save penumbral tissue; delay lets the infarct grow [r9,r10]."
    ],
    variants: [
      { name: "Large-artery atherosclerosis", description: "Thrombosis or artery-to-artery embolism from a carotid or intracranial plaque." },
      { name: "Cardioembolic", description: "A clot from the heart, commonly with atrial fibrillation; often large and sudden." },
      { name: "Small-vessel (lacunar)", description: "A tiny deep artery blocks, causing pure motor, pure sensory or mixed deficits with preserved cortical functions." },
      { name: "Arterial dissection", description: "A tear in the carotid or vertebral artery wall, an important cause in younger adults; may follow neck trauma or occur spontaneously." },
      { name: "Posterior circulation", description: "Brainstem or cerebellar stroke causing dizziness, double vision, swallowing difficulty or ataxia; easy to miss [r2]." }
    ]
  },

  anatomy: {
    text: "The internal carotid arteries supply most of the front and middle of each hemisphere through the anterior and middle cerebral arteries; the vertebral and basilar arteries supply the brainstem, cerebellum and back of the brain. The left hemisphere usually holds language, and each motor cortex controls the opposite side of the body.",
    structures: [
      { name: "Middle cerebral artery", role: "Supplies the lateral surface of the hemisphere, including face and arm motor areas and language areas on the left" },
      { name: "Anterior cerebral artery", role: "Supplies the medial frontal lobe, including the leg area" },
      { name: "Vertebrobasilar system", role: "Supplies brainstem, cerebellum, occipital lobes and thalamus" },
      { name: "Lenticulostriate arteries", role: "Small deep branches supplying the basal ganglia and internal capsule, the site of many lacunes" },
      { name: "Motor cortex and corticospinal tract", role: "Start and carry voluntary movement commands to the opposite side" },
      { name: "Cerebellum", role: "Coordination and balance; damage causes ataxia on the same side" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Loss of blood flow causes energy failure, ionic pump failure, glutamate release and calcium overload in the core. In the penumbra, excitotoxicity, repeated peri-infarct depolarisations, inflammation and apoptosis continue to damage tissue over hours to days [r3]. In a typical large-vessel ischaemic stroke, about 1.9 million neurones are estimated to be lost each minute without treatment [r9].\n\nSurviving networks then reorganise. This plasticity is the basis of rehabilitation: practice that is task-specific and repeated drives functional gains, although the size of recovery depends heavily on how much of the corticospinal tract survives [r8,r11].",
    structures: [
      { name: "Infarct core", effect: "Cells die rapidly and are not recovered" },
      { name: "Ischaemic penumbra", effect: "Under-perfused tissue that can be saved if flow returns early [r3]" },
      { name: "Corticospinal tract", effect: "Damage predicts upper limb outcome; motor evoked potentials and lesion load help prediction [r11]" },
      { name: "Surrounding oedema", effect: "Swelling in the first days; large strokes can raise intracranial pressure and need urgent surgery" }
    ],
    muscles: [
      { name: "Paretic limb muscles", effect: "Weakness is usually the main limit on function; muscles lose activation, then waste with disuse" },
      { name: "Spastic muscle groups", effect: "Velocity-dependent tone often develops over weeks, classically in arm flexors and leg extensors; contracture can follow" },
      { name: "Shoulder girdle and rotator cuff", effect: "A weak arm can allow the glenohumeral joint to sublux and become painful" },
      { name: "Respiratory and swallowing muscles", effect: "Weakness raises aspiration and chest infection risk" }
    ],
    cellular: [
      { phase: "Energy failure and excitotoxicity", timing: "Minutes to hours", description: "Loss of ATP, glutamate release and calcium influx [r3]." },
      { phase: "Peri-infarct depolarisation and penumbra loss", timing: "Hours to days", description: "Waves of depolarisation and apoptosis enlarge the injury [r3]." },
      { phase: "Inflammation", timing: "Hours to weeks", description: "Immune cells enter the damaged area and clear debris; this contributes to delayed injury [r3]." },
      { phase: "Repair and reorganisation", timing: "Days to months and longer", description: "Sprouting, new synapses and remapping of spared networks support relearning (clinical convention for timing)." }
    ],
    systems: [
      { system: "Nervous", effect: "Motor, sensory, language, vision, attention and cognitive deficits depending on the artery involved" },
      { system: "Cardiovascular", effect: "Low fitness and high recurrence risk; many stroke survivors have very low cardiorespiratory fitness [r12]" },
      { system: "Respiratory and swallowing", effect: "Dysphagia and weak cough raise the risk of aspiration pneumonia" },
      { system: "Vascular and skin", effect: "Immobility raises venous thromboembolism risk [r13] and pressure injury risk" },
      { system: "Psychological", effect: "Depression, anxiety, apathy and fatigue are common and affect participation" }
    ]
  },

  grading: {
    system: "National Institutes of Health Stroke Scale (NIHSS), 15 items [r14]; severity bands are a common clinical convention",
    grades: [
      { grade: "0", description: "No measurable deficit on the scale (does not exclude stroke, especially in the posterior circulation)" },
      { grade: "1–4", description: "Minor stroke" },
      { grade: "5–15", description: "Moderate stroke" },
      { grade: "16–20", description: "Moderate to severe stroke" },
      { grade: "21–42", description: "Severe stroke" }
    ]
  },

  timeframes: {
    summary: "Recovery is usually fastest early and slows over months, but useful gains with practice can continue long after. Day values are typical phases, not limits.",
    healing: [
      { phase: "Hyperacute and acute care", startDay: 0, endDay: 7, description: "Reperfusion, stroke unit monitoring, swallow screen, prevention of complications and gentle mobilisation (clinical convention for timing)" },
      { phase: "Early rehabilitation", startDay: 1, endDay: 90, description: "Period of most rapid spontaneous and training-related recovery for most people (clinical convention)" },
      { phase: "Later rehabilitation", startDay: 90, endDay: 180, description: "Continued gains with intensive, task-specific and fitness training (clinical convention)" },
      { phase: "Long-term living with stroke", startDay: 180, endDay: 730, description: "Maintenance, fitness, secondary prevention and participation; further gains remain possible" }
    ],
    milestones: [
      { label: "Upper limb prognosis assessment", day: 3, note: "PREP2 used measures taken within days of stroke to predict arm function at 3 months [r11]" },
      { label: "Out of bed (if stable)", day: 2, note: "Short, frequent sessions; avoid very high dose in the first 24 hours [r6]" },
      { label: "Review of arm function and goals", day: 90, note: "Common 3-month outcome point [r11]" },
      { label: "Six-month review", day: 180, note: "Review goals, mood, driving and secondary prevention (clinical convention)" }
    ],
    returnToSport: "There is no set timeline. Return to home, work, driving and sport is decided by function, cognition, vision, fitness and local licensing rules; some people do not return to all previous roles."
  },

  clinicalPresentation: {
    symptoms: ["Sudden weakness or numbness of the face, arm or leg, usually on one side", "Sudden speech or language difficulty", "Sudden loss of vision, double vision or a visual field loss", "Sudden dizziness, unsteadiness or inability to walk", "Severe headache is less typical and suggests haemorrhage or dissection"],
    signs: ["Facial droop and arm drift", "Dysarthria or aphasia", "Hemiparesis and sensory loss", "Neglect, gaze preference or homonymous field loss", "Ataxia, nystagmus or swallowing difficulty in posterior circulation strokes"]
  },

  assessment: {
    subjective: ["Time last known well and how symptoms began (ward staff and family help)", "Previous function, walking aids, home layout, work and goals", "Vascular history, medicines including anticoagulants, and falls history", "Fatigue, mood, pain (especially the shoulder), vision, continence and swallowing concerns", "Communication needs: use aphasia-friendly questions and involve the speech pathologist"],
    observation: ["Alertness, orientation and attention", "Posture in bed and sitting; neglect of one side", "Arm position and shoulder alignment (subluxation)", "Skin, swelling or colour change in the legs"],
    palpation: ["Glenohumeral gap below the acromion for subluxation", "Calf warmth, tenderness or swelling (possible DVT; report before mobilising)", "Muscle tone at rest and during slow passive movement"],
    rangeOfMotion: ["Passive range of shoulder external rotation, elbow, wrist, fingers and ankle dorsiflexion (contracture risk)", "Active movement available against gravity"],
    strength: ["Manual testing of key muscle groups on both sides (MRC scale)", "Shoulder abduction and finger extension, used in the PREP2 prediction [r11]", "Hand-held dynamometry and grip where practical"],
    neuro: ["Tone and reflexes, including the Modified Ashworth Scale", "Sensation and proprioception", "Coordination (finger-nose, heel-shin) and cranial nerves", "Vision, visual fields and neglect screening"],
    functional: ["Bed mobility, sitting balance and transfers", "Sit-to-stand and standing balance", "Walking with level of assistance and aid; 10-metre walk and 6-minute walk when able", "Upper limb tasks such as reaching, grasping and dressing"],
    specialTests: [
      { name: "BE-FAST screen", purpose: "Recognise possible stroke, including posterior circulation signs", procedure: "Check Balance, Eyes, Face, Arm, Speech and note the Time last well.", positive: "Any new abnormality: call an emergency response immediately. Adding gait/leg and visual symptoms to FAST cut missed strokes from 14.1% to 4.4% in a retrospective series.", refs: ["r2"] },
      { name: "NIHSS", purpose: "Quantify neurological deficit and track change", procedure: "A trained clinician scores consciousness, gaze, visual fields, face, limbs, ataxia, sensation, language, speech and neglect.", positive: "Higher scores mean greater deficit; report a rise promptly. Interrater reliability in the original study was high (mean kappa 0.69).", refs: ["r14"] },
      { name: "PREP2 upper limb prediction", purpose: "Forecast arm function at 3 months to set realistic goals", procedure: "Combine a shoulder abduction and finger extension score with age and, where needed, motor evoked potentials and NIHSS.", positive: "Assigns a predicted outcome category; correct in about 75% of patients in the original study.", refs: ["r11"] }
    ],
    clinicalRules: [{ name: "Reperfusion eligibility", description: "Decided by the stroke team from time since onset, imaging and contraindications; physiotherapists record the onset time and escalate quickly [r1]." }],
    outcomeMeasures: [
      { name: "Modified Rankin Scale", use: "Global disability, used as the main outcome in reperfusion and mobilisation trials [r6,r10]" },
      { name: "10-metre walk test and 6-minute walk test", use: "Walking speed and endurance" },
      { name: "Berg Balance Scale", use: "Balance and falls risk (clinical convention)" },
      { name: "Action Research Arm Test or Fugl-Meyer Assessment", use: "Arm and motor function" },
      { name: "Barthel Index or Functional Independence Measure", use: "Activities of daily living" }
    ],
    imaging: [
      { modality: "Non-contrast CT brain", indication: "Immediately on suspected stroke", findings: "Excludes haemorrhage; early ischaemic change may be subtle" },
      { modality: "CT angiography or MR angiography", indication: "Find a large-vessel occlusion and assess neck arteries", findings: "Site of occlusion or stenosis, dissection" },
      { modality: "MRI with diffusion-weighted imaging", indication: "Uncertain diagnosis or posterior circulation symptoms", findings: "Bright area of restricted diffusion" },
      { modality: "ECG, echocardiography and bloods", indication: "Find the cause", findings: "Atrial fibrillation, cardiac source, glucose, lipids, coagulation" }
    ]
  },

  differentials: [
    { name: "Intracerebral haemorrhage", id: "haemorrhagic-stroke", distinguishing: "Cannot be separated reliably without CT; headache, vomiting and falling consciousness are more typical." },
    { name: "Transient ischaemic attack", id: "transient-ischaemic-attack", distinguishing: "Symptoms resolve fully and imaging shows no infarct; still urgent." },
    { name: "Hypoglycaemia", distinguishing: "Check glucose first; deficits reverse with correction." },
    { name: "Seizure with post-ictal (Todd's) weakness", id: "epilepsy", distinguishing: "Witnessed convulsion or prior epilepsy." },
    { name: "Migraine with aura", id: "migraine", distinguishing: "Gradual spreading positive symptoms with headache history." },
    { name: "Bell's palsy", id: "bells-palsy", distinguishing: "Lower motor neurone weakness involving the forehead, without limb or speech signs." },
    { name: "Brain tumour", id: "brain-tumour", distinguishing: "Progressive course over weeks." },
    { name: "Vestibular neuritis", id: "vestibular-neuritis", distinguishing: "Isolated vertigo with a peripheral pattern; new inability to stand or other signs suggest stroke." }
  ],
  redFlags: [
    "New or worsening weakness, speech, vision, balance or drowsiness: stop, activate the rapid response team (or call an ambulance) and note the time.",
    "Sudden severe headache, repeated vomiting or falling consciousness, especially after thrombolysis: emergency, possible haemorrhage.",
    "Unilateral calf swelling or pain, or new breathlessness or chest pain: suspect DVT or pulmonary embolism and escalate before mobilising.",
    "Coughing on swallowing, wet voice, fever or falling oxygen saturation: possible aspiration; keep the person nil by mouth and alert the team.",
    "After thrombolysis, swelling of the lips or tongue, noisy breathing or new bleeding: emergency, call the rapid response team."
  ],

  management: {
    principles: "Time-critical reperfusion comes first [r1]. After that, organised stroke unit care reduces death and dependency [r5]. Rehabilitation is goal-centred, coordinated across the team, and built on repetition, task-specific practice and progressive intensity, adapted to tolerance, cognition and fatigue [r7,r8]. Agree goals with the person and family, and review them as recovery changes. In Australia, check the current online version of the living Clinical Guidelines for Stroke Management [r15].",
    medical: [
      { name: "Intravenous thrombolysis", description: "A clot-dissolving medicine for eligible patients. In pooled trials of alteplase, good outcome was 32.9% versus 23.1% when given within 3 hours, with a higher risk of symptomatic bleeding [r10]. Current guidance also covers other thrombolytic choices [r1]. Physiotherapists watch for bleeding, neurological change and swelling of the lips or tongue, and follow the ordered bed-rest and blood pressure limits.", evidence: "strong", recommendation: "recommended", refs: ["r1", "r10"] },
      { name: "Endovascular thrombectomy", description: "Catheter removal of a large proximal clot. In five pooled trials, treatment within 12 hours reduced disability (adjusted common odds ratio 2.49), with a number needed to treat of 2.6 to improve by at least one disability level [r16]. Current guidance covers wider selection [r1]. Check the groin or wrist access site before and after moving. After successful thrombectomy, lowering systolic pressure below 120 mmHg worsened outcome in one trial [r17], so report low readings.", evidence: "strong", recommendation: "recommended", refs: ["r16", "r1"] },
      { name: "Stroke unit care", description: "Coordinated multidisciplinary ward care; compared with alternatives, it gave more people living independently and at home at about one year [r5].", evidence: "moderate", recommendation: "recommended", refs: ["r5"] },
      { name: "Secondary prevention", description: "Antiplatelet or anticoagulant therapy, blood pressure and lipid lowering, diabetes care, and carotid surgery or stenting where indicated [r18]. Antithrombotics raise bruising and bleeding risk.", evidence: "strong", recommendation: "recommended", refs: ["r18", "r1"] },
      { name: "Intermittent pneumatic compression for immobile patients", description: "In CLOTS 3, proximal DVT occurred in 8.5% with compression versus 12.1% without; check skin [r13].", evidence: "moderate", recommendation: "recommended", refs: ["r13"] }
    ],
    physio: [
      { name: "Early, short and frequent mobilisation", description: "Begin out-of-bed activity once medically stable, in short sessions repeated through the day. In AVERT analysis more frequent sessions were linked to better outcome, while more total minutes were linked to worse outcome. This was a secondary dose-response analysis, not a randomised comparison of doses [r19].", evidence: "limited", recommendation: "recommended", refs: ["r19", "r6"] },
      { name: "Very high-dose mobilisation within 24 hours", description: "In AVERT, favourable outcome (modified Rankin 0–2) at 3 months was less likely with intensive very early mobilisation than usual care (46% versus 50%) [r6].", evidence: "strong", recommendation: "not-recommended", refs: ["r6"] },
      { name: "Task-specific and repetitive practice", description: "Practise the real tasks that matter (sit-to-stand, walking, reaching) with many repetitions. Physical rehabilitation likely improves function and mobility, and functional task training may be useful; no named approach clearly wins, and neurophysiological approaches may be no better or less effective [r8].", evidence: "moderate", recommendation: "recommended", refs: ["r8"] },
      { name: "Constraint-induced movement therapy", description: "For people with some wrist and finger movement. In the EXCITE trial, 2 weeks of therapy 3–9 months after stroke improved arm function more than usual care over 12 months [r20].", evidence: "moderate", recommendation: "consider", refs: ["r20", "r21"] },
      { name: "Higher-intensity walking training", description: "For people who can walk, offer moderate to high intensity walking practice or virtual reality training; guidance (chronic, more than 6 months) advises against relying on body-weight-supported treadmill, robotic or non-virtual-reality balance training to improve walking speed [r22].", evidence: "strong", recommendation: "recommended", refs: ["r22"] },
      { name: "Cardiorespiratory and mixed fitness training", description: "Walking-based aerobic training, with strength work, improves fitness, balance and walking; reviewers judged it safe on the available data [r23]. Screen first and monitor [r12].", evidence: "moderate", recommendation: "recommended", refs: ["r23", "r12"] },
      { name: "Shoulder care and positioning", description: "Support the weak arm in lying, sitting and standing. Never pull on it or lift the person under the armpit, support the scapula and arm during movement, and teach staff and family safe handling.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Overhead pulley exercise for the hemiplegic arm", description: "In a small controlled trial, shoulder pain developed in 62% with overhead pulleys versus 8% with therapist-performed range of motion [r24].", evidence: "limited", recommendation: "not-recommended", refs: ["r24"] },
      { name: "Falls reduction with exercise", description: "Exercise may reduce the rate of falls but the certainty is low, and it did not clearly reduce the number of people falling [r25].", evidence: "limited", recommendation: "consider", refs: ["r25"] }
    ],
    education: ["Stroke is an emergency: learn BE-FAST and call an ambulance.", "Recovery happens with practice, so do your activity plan between therapy sessions.", "Fatigue is common; spread activity through the day.", "Take prevention medicines and control blood pressure; ask before stopping anything.", "Family members can learn safe ways to help with transfers and the weak arm."]
  },

  rehab: {
    overview: "Progress by criteria, not dates. Use intensity the person tolerates and monitor blood pressure, heart rate, oxygen saturation and symptoms. Aim for high repetition and, once safe, moderate to high intensity [r22,r12]. Dosages below are typical clinical ranges unless cited.",
    stages: [
      {
        name: "Acute ward",
        timeframe: "Days 0–7 (once medically stable)",
        goals: ["Safe mobilisation and prevent complications", "Protect the shoulder and skin", "Start sitting, standing and task practice"],
        precautions: ["Follow medical orders after thrombolysis or thrombectomy", "No intensive or prolonged out-of-bed activity in the first 24 hours [r6]", "Short, frequent sessions rather than long ones [r19]", "Nil by mouth until a swallow screen is passed [r26]", "Do not pull on the weak arm"],
        exercises: [
          { name: "Edge-of-bed sitting balance with reaching", dosage: "2–5 minutes, several times a day (clinical convention)", cues: "Support as needed; watch for dizziness or blood pressure change", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand with assistance", dosage: "3–5 repetitions, 3 or more times a day", cues: "Feet back, weight through both legs; use two staff if needed", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Active and assisted limb movement", dosage: "10 repetitions per movement, 2–3 times a day", cues: "Encourage the person to try; support the shoulder", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Breathing and cough practice", dosage: "5 deep breaths hourly while awake if chest risk is high (clinical convention)", cues: "Sit upright; check swallow precautions", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Observations stable during and after sitting out", "Tolerates sitting out and repeated standing", "Swallow and safety plan in place"]
      },
      {
        name: "Early inpatient rehabilitation",
        timeframe: "Week 1 to about 3 months",
        goals: ["Regain transfers, standing and walking", "Build arm and hand use", "Raise daily activity and fitness"],
        precautions: ["Screen heart and blood pressure before harder exercise [r12]", "Protect a subluxed or painful shoulder"],
        exercises: [
          { name: "Repetitive sit-to-stand", dosage: "3 × 10, daily, lower seat height as able", cues: "Equal weight, slow lowering", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Overground walking practice", dosage: "20–30 minutes total a day in bouts, progressing speed and distance", cues: "Use the least support that is safe", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Task-specific reaching and grasping", dosage: "Many repetitions, such as 100 or more per session if tolerated (clinical convention)", cues: "Reach for real objects such as a cup", figure: { pose: "ex-task-reach", view: "lateral", props: ["table", "cup", "chair"] } },
          { name: "Standing weight shift and stepping", dosage: "3 × 10 each way, daily", cues: "Near a rail; weight fully onto the weaker leg", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Recumbent or upright cycling", dosage: "10–30 minutes, RPE 11–14, 3–5 times a week (clinical convention)", cues: "Stop for chest pain, unusual breathlessness or new neurological signs", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Safe transfers with no more than supervision, or a clear carer plan", "Walks a household distance with agreed aid", "Home safety and support planned"]
      },
      {
        name: "Community rehabilitation",
        timeframe: "About 3–6 months",
        goals: ["Walk outdoors and manage stairs", "Increase arm use in daily tasks", "Improve fitness and balance"],
        precautions: ["Review medicines that lower blood pressure or cause dizziness", "Watch fatigue and mood"],
        exercises: [
          { name: "Moderate to high intensity walking", dosage: "20–40 minutes, 3 times a week, progressing intensity [r22]; heart rate or RPE targets set after screening", cues: "Warm up; monitor symptoms", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Lower limb strengthening", dosage: "2–3 sets of 8–12, 2–3 times a week", cues: "Progress load when 12 are easy", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Balance and stepping over obstacles", dosage: "3 × 30 seconds per task, most days", cues: "Keep a support in reach", figure: { pose: "ex-step-over", view: "lateral" } },
          { name: "Constraint or bimanual arm practice", dosage: "Daily structured practice; constraint programmes follow a set protocol [r20]", cues: "Only where some hand movement exists", figure: { pose: "ex-task-reach", view: "lateral", props: ["table", "cup", "chair"] } }
        ],
        progressionCriteria: ["Exercise tolerated at target intensity without adverse signs", "Personal mobility goals met or revised"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Beyond 6 months",
        goals: ["Stay active and reduce recurrence risk", "Return to meaningful roles", "Maintain gains"],
        precautions: ["Re-refer for new decline, falls or worsening spasticity"],
        exercises: [
          { name: "Brisk walking or cycling", dosage: "Build towards about 150 minutes a week at moderate intensity (public health convention)", cues: "Talk test: can talk but not sing", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Strength circuit", dosage: "2 times a week, 8–12 repetitions per exercise", cues: "Include both sides", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Balance practice", dosage: "3 times a week, 10 minutes", cues: "Challenge safely", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Independent or supported exercise routine established", "Knows stroke warning signs and prevention plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Medically cleared with blood pressure and heart rhythm managed", "Safe balance, vision, cognition and judgement for the activity", "Exercise tolerance adequate without symptoms", "Driving only when the local licensing rules and the treating doctor allow"],
    tests: ["6-minute walk test", "10-metre walk test", "Balance measure such as Berg or Mini-BESTest", "Graded exercise test if vigorous activity is planned"]
  },
  prognosis: "Outcome varies with stroke size and location, age, initial severity and access to reperfusion and stroke unit care [r5,r10]. Upper limb function at 3 months can be predicted within days for many people [r11]. Falls are common, with reported incidence from 7% in the first week to 73% in the first year [r25]. Recurrence is a continuing risk that prevention reduces [r18].",
  prevention: ["Control blood pressure, lipids and glucose (with the medical team) [r18]", "Stop smoking and stay physically active [r4]", "Take antithrombotic medicine as prescribed", "Treat atrial fibrillation and carotid disease"],
  clinicalPearls: ["Record the time last known well, not the time found.", "Posterior circulation strokes can hide behind dizziness and balance loss: use BE-FAST [r2].", "Little and often suits the first days; save high volume for later [r19].", "A shoulder that is not protected early is often painful later.", "Fatigue and apathy can look like poor motivation: screen mood."],
  related: ["haemorrhagic-stroke", "transient-ischaemic-attack", "subarachnoid-haemorrhage", "traumatic-brain-injury"],

  safety: {
    beforeTreatment: ["Read medical orders: thrombolysis or thrombectomy, activity restrictions, blood pressure targets", "Blood pressure ceiling after alteplase is commonly below 180 mmHg systolic (the guideline arm of ENCHANTED [r27]) and 105 mmHg diastolic (clinical convention); use the written limit", "After thrombolysis, confirm that the team has cleared mobilising; many units wait for 24-hour follow-up imaging (clinical convention; follow local policy)", "Check blood pressure, heart rate and rhythm, SpO2, temperature, glucose and latest neurological score", "Check swallow status, DVT signs, lines, drains, access-site bleeding and anticoagulation"],
    stopCriteria: ["New or worse neurological signs or drowsiness: stop and call the rapid response team", "Blood pressure above or below ordered limits, or a marked drop with symptoms (clinical convention; follow local policy)", "Chest pain, new arrhythmia, SpO2 below the ordered target or severe breathlessness (clinical convention; follow local policy)", "Severe headache or vomiting", "Swelling of the lips or tongue, or bleeding from an access site or elsewhere"],
    precautions: ["Protect the hemiplegic shoulder and the neglected side; no overhead pulleys [r24]", "Falls precautions and appropriate manual handling", "No food, drink (including water during exercise) or oral medicines until a swallow screen is passed; early screening is linked with less pneumonia [r26]. Then follow the speech pathologist's diet and fluid texture", "After decompressive craniectomy, protect the side without bone and use a helmet out of bed as ordered (clinical convention)", "Suspected or known neck artery dissection: no neck manipulation, forceful neck movement or heavy straining until the team clears it (clinical convention)", "Bleeding precautions while on thrombolytics or anticoagulants"]
  },

  references: [
    { id: "r1", citation: "Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2026;57(8):e316-e436.", pmid: "41582814", doi: "10.1161/STR.0000000000000513", type: "clinical-practice-guideline", year: 2026 },
    { id: "r2", citation: "Aroor S, Singh R, Goldstein LB. BE-FAST (Balance, Eyes, Face, Arm, Speech, Time): Reducing the Proportion of Strokes Missed Using the FAST Mnemonic. Stroke. 2017;48(2):479-481.", pmid: "28082668", doi: "10.1161/STROKEAHA.116.015169", type: "cross-sectional", year: 2017 },
    { id: "r3", citation: "Dirnagl U, Iadecola C, Moskowitz MA. Pathobiology of ischaemic stroke: an integrated view. Trends Neurosci. 1999;22(9):391-7.", pmid: "10441299", doi: "10.1016/s0166-2236(99)01401-0", type: "narrative-review", year: 1999 },
    { id: "r4", citation: "GBD 2021 Stroke Risk Factor Collaborators. Global, regional, and national burden of stroke and its risk factors, 1990-2021: a systematic analysis for the Global Burden of Disease Study 2021. Lancet Neurol. 2024;23(10):973-1003.", pmid: "39304265", doi: "10.1016/S1474-4422(24)00369-7", type: "cross-sectional", year: 2024 },
    { id: "r5", citation: "Langhorne P, Ramachandra S, Stroke Unit Trialists' Collaboration. Organised inpatient (stroke unit) care for stroke: network meta-analysis. Cochrane Database Syst Rev. 2020;4(4):CD000197.", pmid: "32324916", doi: "10.1002/14651858.CD000197.pub4", type: "meta-analysis", year: 2020 },
    { id: "r6", citation: "AVERT Trial Collaboration group. Efficacy and safety of very early mobilisation within 24 h of stroke onset (AVERT): a randomised controlled trial. Lancet. 2015;386(9988):46-55.", pmid: "25892679", doi: "10.1016/S0140-6736(15)60690-0", type: "rct", year: 2015 },
    { id: "r7", citation: "Winstein CJ, Stein J, Arena R, et al. Guidelines for Adult Stroke Rehabilitation and Recovery: A Guideline for Healthcare Professionals From the American Heart Association/American Stroke Association. Stroke. 2016;47(6):e98-e169.", pmid: "27145936", doi: "10.1161/STR.0000000000000098", type: "clinical-practice-guideline", year: 2016 },
    { id: "r8", citation: "Todhunter-Brown A, Sellers CE, Baer GD, et al. Physical rehabilitation approaches for the recovery of function and mobility following stroke. Cochrane Database Syst Rev. 2025;2(2):CD001920.", pmid: "39932103", doi: "10.1002/14651858.CD001920.pub4", type: "systematic-review", year: 2025 },
    { id: "r9", citation: "Saver JL. Time is brain--quantified. Stroke. 2006;37(1):263-6.", pmid: "16339467", doi: "10.1161/01.STR.0000196957.55928.ab", type: "other", year: 2006 },
    { id: "r10", citation: "Emberson J, Lees KR, Lyden P, et al. Effect of treatment delay, age, and stroke severity on the effects of intravenous thrombolysis with alteplase for acute ischaemic stroke: a meta-analysis of individual patient data from randomised trials. Lancet. 2014;384(9958):1929-35.", pmid: "25106063", doi: "10.1016/S0140-6736(14)60584-5", type: "meta-analysis", year: 2014 },
    { id: "r11", citation: "Stinear CM, Byblow WD, Ackerley SJ, et al. PREP2: A biomarker-based algorithm for predicting upper limb function after stroke. Ann Clin Transl Neurol. 2017;4(11):811-820.", pmid: "29159193", doi: "10.1002/acn3.488", type: "cohort", year: 2017 },
    { id: "r12", citation: "MacKay-Lyons M, Billinger SA, Eng JJ, et al. Aerobic Exercise Recommendations to Optimize Best Practices in Care After Stroke: AEROBICS 2019 Update. Phys Ther. 2020;100(1):149-156.", pmid: "31596465", doi: "10.1093/ptj/pzz153", type: "clinical-practice-guideline", year: 2020 },
    { id: "r13", citation: "CLOTS (Clots in Legs Or sTockings after Stroke) Trials Collaboration, Dennis M, Sandercock P, et al. Effectiveness of intermittent pneumatic compression in reduction of risk of deep vein thrombosis in patients who have had a stroke (CLOTS 3): a multicentre randomised controlled trial. Lancet. 2013;382(9891):516-24.", pmid: "23727163", doi: "10.1016/S0140-6736(13)61050-8", type: "rct", year: 2013 },
    { id: "r14", citation: "Brott T, Adams HP, Olinger CP, et al. Measurements of acute cerebral infarction: a clinical examination scale. Stroke. 1989;20(7):864-70.", pmid: "2749846", doi: "10.1161/01.str.20.7.864", type: "cohort", year: 1989 },
    { id: "r15", citation: "Hill K, English C, Campbell BCV, McDonald S, Pattuwage L, Bates P, et al. Feasibility of national living guideline methods: The Australian Stroke Guidelines. J Clin Epidemiol. 2022;142:184-193.", pmid: "34785347", doi: "10.1016/j.jclinepi.2021.11.020", type: "other", year: 2022 },
    { id: "r16", citation: "Goyal M, Menon BK, van Zwam WH, et al. Endovascular thrombectomy after large-vessel ischaemic stroke: a meta-analysis of individual patient data from five randomised trials. Lancet. 2016;387(10029):1723-31.", pmid: "26898852", doi: "10.1016/S0140-6736(16)00163-X", type: "meta-analysis", year: 2016 },
    { id: "r17", citation: "Yang P, Song L, Zhang Y, et al. Intensive blood pressure control after endovascular thrombectomy for acute ischaemic stroke (ENCHANTED2/MT): a multicentre, open-label, blinded-endpoint, randomised controlled trial. Lancet. 2022;400(10363):1585-1596.", pmid: "36341753", doi: "10.1016/S0140-6736(22)01882-7", type: "rct", year: 2022 },
    { id: "r18", citation: "Kleindorfer DO, Towfighi A, Chaturvedi S, et al. 2021 Guideline for the Prevention of Stroke in Patients With Stroke and Transient Ischemic Attack: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2021;52(7):e364-e467.", pmid: "34024117", doi: "10.1161/STR.0000000000000375", type: "clinical-practice-guideline", year: 2021 },
    { id: "r19", citation: "Bernhardt J, Churilov L, Ellery F, et al. Prespecified dose-response analysis for A Very Early Rehabilitation Trial (AVERT). Neurology. 2016;86(23):2138-45.", pmid: "26888985", doi: "10.1212/WNL.0000000000002459", type: "rct", year: 2016 },
    { id: "r20", citation: "Wolf SL, Winstein CJ, Miller JP, et al. Effect of constraint-induced movement therapy on upper extremity function 3 to 9 months after stroke: the EXCITE randomized clinical trial. JAMA. 2006;296(17):2095-104.", pmid: "17077374", doi: "10.1001/jama.296.17.2095", type: "rct", year: 2006 },
    { id: "r21", citation: "Pollock A, Farmer SE, Brady MC, et al. Interventions for improving upper limb function after stroke. Cochrane Database Syst Rev. 2014;(11):CD010820.", pmid: "25387001", doi: "10.1002/14651858.CD010820.pub2", type: "systematic-review", year: 2014 },
    { id: "r22", citation: "Hornby TG, Reisman DS, Ward IG, et al. Clinical Practice Guideline to Improve Locomotor Function Following Chronic Stroke, Incomplete Spinal Cord Injury, and Brain Injury. J Neurol Phys Ther. 2020;44(1):49-100.", pmid: "31834165", doi: "10.1097/NPT.0000000000000303", type: "clinical-practice-guideline", year: 2020 },
    { id: "r23", citation: "Saunders DH, Sanderson M, Hayes S, et al. Physical fitness training for stroke patients. Cochrane Database Syst Rev. 2020;3(3):CD003316.", pmid: "32196635", doi: "10.1002/14651858.CD003316.pub7", type: "systematic-review", year: 2020 },
    { id: "r24", citation: "Kumar R, Metter EJ, Mehta AJ, Chew T. Shoulder pain in hemiplegia. The role of exercise. Am J Phys Med Rehabil. 1990;69(4):205-8.", pmid: "2383382", doi: "10.1097/00002060-199008000-00007", type: "other", year: 1990 },
    { id: "r25", citation: "Denissen S, Staring W, Kunkel D, et al. Interventions for preventing falls in people after stroke. Cochrane Database Syst Rev. 2019;10(10):CD008728.", pmid: "31573069", doi: "10.1002/14651858.CD008728.pub3", type: "systematic-review", year: 2019 },
    { id: "r26", citation: "Eltringham SA, Kilner K, Gee M, et al. Impact of Dysphagia Assessment and Management on Risk of Stroke-Associated Pneumonia: A Systematic Review. Cerebrovasc Dis. 2018;46(3-4):99-107.", pmid: "30199856", doi: "10.1159/000492730", type: "systematic-review", year: 2018 },
    { id: "r27", citation: "Anderson CS, Huang Y, Lindley RI, et al. Intensive blood pressure reduction with intravenous thrombolysis therapy for acute ischaemic stroke (ENCHANTED): an international, randomised, open-label, blinded-endpoint, phase 3 trial. Lancet. 2019;393(10174):877-888.", pmid: "30739745", doi: "10.1016/S0140-6736(19)30038-8", type: "rct", year: 2019 }
  ],

  animation: {
    title: "How an ischaemic stroke happens",
    phases: [
      { type: "moi", label: "Onset", duration: 6, view: "anterior", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "person", pose: "stand" },
          { t: 2, actor: "person", pose: "arm-drift" },
          { t: 4, actor: "person", pose: "arm-drift" },
          { t: 5.5, actor: "person", pose: "hemi-stand" }
        ],
        highlights: [{ t: [2, 5.8], at: "armR" }, { t: [3, 5.8], at: "head" }],
        captions: [
          { t: 0, text: "Stroke usually starts suddenly, often without pain." },
          { t: 2, text: "One arm drifts down, the face may droop and speech may change." },
          { t: 4.2, text: "Call an ambulance and note when the person was last well." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Inside the skull, one artery is about to block." }] },
      { type: "closeup", label: "Blocked artery", duration: 9, scene: "brain-lateral",
        actions: [
          { t: 0, do: "highlight", target: "middleCerebralArtery" },
          { t: 0.3, do: "flow", target: "middleCerebralArtery" },
          { t: 2, do: "clot", target: "middleCerebralArtery", at: "mcaTrunk" },
          { t: 2.4, do: "occlude", target: "middleCerebralArtery", at: "mcaTrunk" },
          { t: 2.4, do: "label", target: "middleCerebralArtery", text: "Clot blocks the artery" },
          { t: 4, do: "infarct", target: "motorCortex", at: "motorHand", amount: 0.7 },
          { t: 4.5, do: "label", target: "motorCortex", text: "Movement area starved" },
          { t: 6, do: "oedema", target: "parietalLobe", amount: 0.5 }
        ],
        captions: [
          { t: 0, text: "Blood reaches the movement and language areas through the middle cerebral artery." },
          { t: 2, text: "A clot blocks it and flow beyond the blockage falls." },
          { t: 4, text: "The starved tissue stops working, and the opposite side of the body weakens." },
          { t: 6.5, text: "Around the core, tissue at risk can be saved if flow returns early." }
        ] },
      { type: "micro", label: "Cells and repair", duration: 10, tissue: "brain-ischaemia",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "occlusion" }, { t: 3, stage: "energy-failure" },
          { t: 4.5, stage: "excitotoxicity" }, { t: 6, stage: "infarct-core" }, { t: 8, stage: "plasticity" }
        ],
        captions: [
          { t: 0, text: "Neurones need a constant supply of oxygen and glucose." },
          { t: 1.5, text: "The blocked vessel cuts that supply." },
          { t: 3, text: "Cells run out of energy and ion balance fails." },
          { t: 4.5, text: "Excess glutamate spreads injury to neighbouring cells." },
          { t: 6, text: "The core dies; surrounding tissue is at risk." },
          { t: 8, text: "Practice helps surviving connections take on new roles." }
        ] }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N1" }
};
