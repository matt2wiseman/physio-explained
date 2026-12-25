export default {
  id: "duchenne-muscular-dystrophy",
  name: "Duchenne muscular dystrophy",
  shortName: "Duchenne (DMD)",
  aka: ["DMD", "Duchenne", "dystrophinopathy", "childhood muscular dystrophy"],
  region: "nerve-muscle",
  tissues: ["muscle", "heart", "lung"],
  onset: "gradual",
  mechanismType: ["genetic"],
  populations: ["boys and young men (X-linked)", "female carriers, who can have muscle weakness and cardiomyopathy"],
  sports: [],
  urgency: "routine",
  summary: "X-linked loss of dystrophin causes progressive muscle, breathing and heart disease. Physiotherapy protects muscle and joints: no eccentric or high-resistance work, submaximal activity, stretching and respiratory care.",
  keyFacts: [
    { label: "Incidence", value: "About 19.8 per 100,000 live male births, with very high variation between studies [r1]" },
    { label: "Exercise rule", value: "Avoid eccentric and high-resistance exercise; use submaximal aerobic activity with rest [r2]" },
    { label: "Heart and lungs", value: "Both fail over time; monitor even when there are no symptoms [r3]" },
    { label: "Steroids", value: "Improve strength and function; never stop them suddenly (adrenal crisis); this includes vamorolone [r2,r4,r20]" },
    { label: "Anaesthesia", value: "Succinylcholine is contraindicated; volatile agents are generally avoided [r5,r6]" },
    { label: "Fracture warning", value: "Breathlessness or confusion after a fracture or fall may be fat embolism: emergency [r7,r8]" }
  ],
  overview: "Duchenne muscular dystrophy (DMD) is caused by variants in the *DMD* gene that stop production of dystrophin, a protein that protects the muscle fibre membrane. Muscles without it are damaged more easily, so weakness progresses and cardiomyopathy develops, leading eventually to assisted ventilation and premature death [r9].\n\nIt usually comes to attention in early childhood with clumsiness, difficulty with stairs, toe walking or Gowers' sign (pushing off the thighs to stand up) [r2]. Care is lifelong and multidisciplinary. Physiotherapy aims to keep function and participation for as long as possible while **not overloading fragile muscle**, and to protect joints, spine, breathing and skin [r2,r3].\n\nThere is no cure. Corticosteroids are part of standard care [r4], and genetic therapies are emerging, with mixed trial results, serious safety risks and country-specific approval [r10,r18,r19].",

  epidemiology: {
    text: "A systematic review and meta-analysis estimated a pooled prevalence of 7.1 per 100,000 males and a birth prevalence of 19.8 per 100,000 live male births, with very high heterogeneity and no high-quality studies [r1]. Inheritance is X-linked, so boys are affected; female carriers are at risk of skeletal muscle disease and cardiomyopathy, and in one study cited by the care considerations 47% of carriers had at least one positive finding on cardiac MRI [r3].",
    riskFactors: {
      intrinsic: ["Pathogenic variant in the *DMD* gene (inherited or new)", "Male sex (X-linked inheritance)"],
      extrinsic: ["Secondary complications are worsened by eccentric or high-resistance loading (modifiable)", "Long-term glucocorticoids increase weight gain and bone fragility (balance with benefit) [r3,r4]"]
    }
  },

  mechanism: {
    summary: "Without dystrophin, the muscle fibre membrane is structurally fragile, so ordinary contraction causes damage that repair cannot keep up with [r9]. Fibres are gradually replaced by fat and fibrous tissue, and the same process affects the heart and breathing muscles.",
    sequence: [
      "A variant in the *DMD* gene stops dystrophin being made [r9]",
      "The muscle fibre membrane is easily damaged when the muscle works [r9]",
      "Fibres break down and regenerate repeatedly, until repair falls behind",
      "Fat and fibrous tissue replace muscle, starting in the hips, thighs and trunk",
      "Weakness changes gait: waddling, toe walking, Gowers' manoeuvre [r2]",
      "Walking is lost; contractures and scoliosis become more likely",
      "Weak breathing and cough muscles, then cardiomyopathy, need active management [r3]"
    ],
    variants: [
      { name: "Becker muscular dystrophy", description: "A milder dystrophinopathy with some functional dystrophin and a slower course; care overlaps but the timeline differs." },
      { name: "Manifesting female carrier", description: "Variable limb weakness or cardiomyopathy; cardiac surveillance every 3–5 years is advised by the care considerations [r3]." }
    ]
  },

  anatomy: {
    text: "Dystrophin links the inside of each muscle fibre (the actin cytoskeleton) through the cell membrane to the surrounding connective tissue, spreading contractile force and protecting the membrane [r9]. It is needed in skeletal and heart muscle. The proximal limb and trunk muscles, the diaphragm and intercostals, and the left ventricle matter most to function and survival.",
    structures: [
      { name: "Sarcolemma and dystrophin complex", role: "Protects the fibre membrane during contraction [r9]" },
      { name: "Hip extensors and quadriceps", role: "Rise from the floor, climb stairs and walk" },
      { name: "Trunk and paraspinal muscles", role: "Hold the spine upright; weakness allows scoliosis" },
      { name: "Diaphragm and expiratory muscles", role: "Ventilate the lungs and produce an effective cough [r3]" },
      { name: "Myocardium", role: "Pumps blood; dystrophin loss causes cardiomyopathy [r3]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Fragile membranes are injured by muscle contraction. Proposed contributors to exercise damage include structural fragility, metabolic abnormalities, nitric oxide abnormalities that reduce blood flow during exercise, and reduced exercise capacity [r2]. Over time, damaged fibres are lost and replaced by fat and fibrous tissue [r9]. **Eccentric and high-resistance exercise should be avoided** [r2].",
    structures: [
      { name: "Skeletal muscle", effect: "Progressive fibre loss, fat and fibrous replacement" },
      { name: "Heart", effect: "Cardiomyopathy and arrhythmia; symptoms are often late because activity is limited [r3]" },
      { name: "Bone", effect: "Low bone strength: 20–60% of boys have low-trauma limb fractures and up to 30% symptomatic vertebral fractures [r3]" },
      { name: "Spine and joints", effect: "Scoliosis and contractures, more so after walking is lost [r2,r3]" }
    ],
    muscles: [
      { name: "Proximal hip and thigh muscles", effect: "Early weakness with Gowers' sign and waddling" },
      { name: "Calf muscles", effect: "Often look enlarged (pseudohypertrophy) and tighten" },
      { name: "Neck flexors and trunk", effect: "Weakness, affecting posture and sitting" },
      { name: "Respiratory muscles", effect: "Weak cough, atelectasis, infections and nocturnal hypoventilation [r3]" }
    ],
    cellular: [
      { phase: "Membrane injury", timing: "From birth, ongoing", description: "Without dystrophin the membrane is damaged by contraction [r9]" },
      { phase: "Necrosis and regeneration", timing: "Early childhood", description: "Repeated breakdown; creatine kinase is raised [r2]" },
      { phase: "Failed regeneration", timing: "Later childhood", description: "Repair falls behind and fibres are lost" },
      { phase: "Fat and fibrous replacement", timing: "Years", description: "Muscle is replaced, stiffening and weakening it" }
    ],
    systems: [
      { system: "Respiratory", effect: "Falling lung volumes, weak cough, then need for assisted ventilation [r3]" },
      { system: "Cardiovascular", effect: "Cardiomyopathy is a leading cause of illness and death [r3]" },
      { system: "Endocrine", effect: "Steroid-related poor growth, delayed puberty and adrenal suppression [r2]" },
      { system: "Gastrointestinal", effect: "Obesity or weight loss, and progressive dysphagia [r2]" },
      { system: "Cognitive and psychosocial", effect: "Learning and behavioural differences can occur; transitions need support [r11]" }
    ]
  },

  grading: {
    system: "Functional stages used in care considerations: early ambulatory, late ambulatory, early non-ambulatory, late non-ambulatory [r2]",
    grades: [
      { grade: "Early ambulatory", description: "Walks; Gowers' sign, waddling, toe walking." },
      { grade: "Late ambulatory", description: "Walking and stairs increasingly difficult." },
      { grade: "Early non-ambulatory", description: "Uses a wheelchair; upper limb and sitting posture still fairly good; scoliosis risk rises." },
      { grade: "Late non-ambulatory", description: "Limited upper limb function; respiratory and cardiac care dominate." }
    ]
  },

  timeframes: {
    summary: "A progressive, lifelong course. The day numbers below are an illustrative guide counted from diagnosis in early childhood; individuals vary widely and steroids delay milestones [r12].",
    healing: [
      { phase: "Walking, early", startDay: 0, endDay: 1500, description: "Diagnosis, steroid start, stretching and safe activity." },
      { phase: "Walking, late", startDay: 1500, endDay: 3000, description: "Falls, fatigue and contracture increase; plan wheeled mobility early." },
      { phase: "Early non-walking", startDay: 3000, endDay: 5000, description: "Spine, arm function and breathing surveillance." },
      { phase: "Late non-walking and adulthood", startDay: 5000, endDay: 9000, description: "Ventilation, cardiac care, positioning and participation." }
    ],
    milestones: [
      { label: "Annual scoliosis check starts from walking stage", day: 0, note: "At least annually [r3]" },
      { label: "Loss of walking without steroids (by about 13 years)", day: 3000, note: "Cochrane background [r4]" },
      { label: "Later with steroids", day: 4200, note: "Mobility milestones reached 2.1–4.4 years later [r12]" }
    ],
    returnToSport: "Not a return-to-sport condition: the goals are ongoing participation at school, leisure and work. Swimming and cycling with assistance suit many [r2]."
  },

  clinicalPresentation: {
    symptoms: ["Frequent falls and trouble keeping up", "Difficulty with stairs, running and getting up from the floor [r2]", "Fatigue and muscle cramps or pain", "Later: morning headache, poor sleep or daytime sleepiness from hypoventilation [r3]"],
    signs: ["Gowers' sign and waddling gait [r2]", "Toe walking and enlarged-looking calves [r2]", "Proximal weakness with lumbar lordosis", "Markedly raised creatine kinase; raised liver enzymes may come from muscle [r2]"]
  },

  assessment: {
    subjective: [
      "Falls, stairs, floor transfers, walking distance, fatigue and pain since last review",
      "Cough, chest infections, morning headache, sleep, swallowing and weight change [r2,r3]",
      "Steroid type, timing and missed doses; recent illness or vomiting; fractures or new back pain",
      "Palpitations, fainting, chest pain or reduced tolerance; date of last cardiac and lung review",
      "School, work, equipment, family goals and carer manual-handling load"
    ],
    observation: ["Posture, lordosis, scoliosis, pelvic obliquity", "Gait, rise from floor and sit-to-stand pattern", "Skin over pressure areas and under orthoses", "Breathing pattern, voice and cough"],
    palpation: ["Chest expansion and secretions", "Calf firmness and tenderness; new limb swelling, warmth or deformity (think fracture)"],
    rangeOfMotion: ["Ankle dorsiflexion, knee extension, hip extension and abduction length", "Elbow, forearm, wrist and finger flexor length, especially after walking is lost [r2]"],
    strength: ["Functional and hand-held dynamometry without maximal eccentric testing", "Neck flexion, trunk and upper limb function"],
    neuro: ["Reflexes may be reduced; sensation is normal (abnormal sensation suggests another diagnosis)"],
    functional: ["North Star Ambulatory Assessment and timed rise from floor, 10 m walk/run and four stairs while walking [r2]", "Performance of the Upper Limb and seating assessment after walking is lost", "6-minute walk test: after age 7, under 325 m was associated with greater decline over the next year [r2]"],
    specialTests: [
      { name: "Gowers' sign", purpose: "Proximal hip and thigh weakness", procedure: "Ask the child to stand up from sitting on the floor.", positive: "Rolls prone and 'walks' the hands up the legs.", refs: ["r2"] },
      { name: "Timed rise from floor", purpose: "Monitor ambulant function and predict decline", procedure: "Time from supine to standing, as fast as safely able.", positive: "After age 7, more than 30 s was associated with greater decline over 12 months.", refs: ["r2"] },
      { name: "Peak cough flow", purpose: "Cough effectiveness", procedure: "Cough into a peak flow meter via mouthpiece or mask after a full breath.", positive: "Below 270 L/min is an indication for assisted coughing.", refs: ["r3"] },
      { name: "Seated forced vital capacity (FVC)", purpose: "Respiratory decline and thresholds", procedure: "Spirometry seated; record absolute and % predicted.", positive: "60% predicted or less: lung volume recruitment; less than 50% predicted: assisted cough and night ventilation.", refs: ["r3"] }
    ],
    clinicalRules: [
      { name: "Respiratory thresholds", description: "Lung volume recruitment at FVC 60% predicted or less; assisted coughing at FVC below 50%, peak cough flow below 270 L/min or maximal expiratory pressure below 60 cm H2O [r3]." },
      { name: "Night ventilation triggers", description: "Start non-invasive ventilation at night when FVC is below 50% predicted or maximal inspiratory pressure is below 60 cm H2O; also if awake CO2 is above 45 mm Hg or baseline SpO2 is below 95% on room air [r3]." },
      { name: "Surveillance", description: "Non-walkers: FVC, maximal pressures, peak cough flow and SpO2 at least every 6 months [r3]." }
    ],
    outcomeMeasures: [
      { name: "North Star Ambulatory Assessment", use: "Ambulant motor function" },
      { name: "Performance of the Upper Limb", use: "Arm function, especially after loss of walking" },
      { name: "Timed function tests and 6-minute walk", use: "Change over time [r2]" },
      { name: "Paediatric quality of life measure", use: "Participation and wellbeing" }
    ],
    imaging: [
      { modality: "Cardiac MRI or echocardiogram and ECG", indication: "From diagnosis; MRI is preferred when the child can cooperate [r3]", findings: "Fibrosis, dilation or reduced ejection fraction" },
      { modality: "Lateral spine radiograph", indication: "Baseline for all, then repeated; do not wait for back pain [r3]", findings: "Vertebral fractures, often silent" },
      { modality: "Sleep study with CO2 monitoring", indication: "Symptoms of hypoventilation or falling lung function [r3]", findings: "Nocturnal hypercapnia or desaturation" },
      { modality: "Genetic testing", indication: "Confirms diagnosis; guides therapy and family counselling [r2]", findings: "Pathogenic *DMD* variant" }
    ]
  },

  differentials: [
    { name: "Becker muscular dystrophy", distinguishing: "Milder, later and slower; some dystrophin present." },
    { name: "Spinal muscular atrophy", id: "spinal-muscular-atrophy", distinguishing: "Lower motor neurone signs, absent reflexes, tongue fasciculation; creatine kinase normal or mildly raised; genetics confirm." },
    { name: "Guillain–Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Acute ascending weakness over days to weeks with areflexia." },
    { name: "Myasthenia gravis", id: "myasthenia-gravis", distinguishing: "Fatigable weakness, ptosis and double vision." },
    { name: "Cerebral palsy", id: "cerebral-palsy", distinguishing: "Upper motor neurone signs from early life; non-progressive brain lesion. A wrong label can delay DMD diagnosis." },
    { name: "Inflammatory myopathy", distinguishing: "Faster onset, rash in dermatomyositis, responds to immunotherapy." }
  ],

  redFlags: [
    "After a fall or fracture (even minor or unnoticed): breathlessness, confusion, drowsiness, rash or fast heart rate. Suspect fat embolism syndrome and call an ambulance [r7,r8,r13]",
    "On steroids (including vamorolone, or recently reduced or stopped) with vomiting, illness, trauma, collapse, unusual lethargy or a missed dose: possible adrenal crisis. Give the prescribed emergency hydrocortisone per the plan and call an ambulance [r2,r11,r20]",
    "Weeks to months after gene therapy: new or worse weakness, difficulty swallowing or breathing, chest pain, jaundice or feeling very unwell may mean immune myositis, myocarditis or liver injury; stop and arrange emergency assessment by the treating team [r18,r19]",
    "SpO2 below 95% on room air, weak cough with secretions, or rising sleepiness or headache: urgent respiratory review. **Do not give oxygen alone**, which can mask or worsen CO2 retention [r3]",
    "Chest pain, palpitations, fainting, new swelling or breathlessness lying flat: possible heart failure or arrhythmia, emergency assessment [r3]",
    "Dark (cola-coloured) urine, severe muscle pain or swelling after activity or anaesthesia: possible rhabdomyolysis, emergency assessment (clinical convention)",
    "New back pain or height loss: possible vertebral fracture, arrange spine imaging [r3]"
  ],

  management: {
    principles: "Coordinated care across neuromuscular, respiratory, cardiac, endocrine, bone, orthopaedic and allied health teams, with anticipation rather than rescue [r2,r3]. Physiotherapy balances activity against damage: keep moving at submaximal effort, stretch daily, position well, support breathing and plan equipment early. Carry an emergency information card covering steroids, heart, breathing and anaesthetic risks [r11].",
    medical: [
      { name: "Glucocorticoids", description: "Prednisone, prednisolone or deflazacort improve strength and function; adverse effects include weight gain, behaviour change and fragile bone. Never stop abruptly: adrenal crisis. Families need an emergency hydrocortisone plan [r2,r4]. Vamorolone, approved in some regions, also suppresses the adrenal glands and needs the same sick-day planning [r20].", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r4", "r12", "r20"] },
      { name: "Cardiac medicines", description: "ACE inhibitors or angiotensin receptor blockers, commonly from about 10 years, and other heart failure therapy guided by the cardiologist. Watch for dizziness and low blood pressure on standing [r3].", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Respiratory support", description: "Lung volume recruitment, assisted coughing, then non-invasive ventilation at night and later by day; tracheostomy for specific indications [r3,r14].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3", "r14"] },
      { name: "Bone health and fractures", description: "Vitamin D and calcium review, spine imaging, intravenous bisphosphonate after vertebral or long-bone fracture, and rapid orthopaedic management to keep standing or walking [r3].", evidence: "limited", recommendation: "recommended", refs: ["r3"] },
      { name: "Scoliosis and contracture surgery", description: "Spinal fusion for progressive scoliosis, with preoperative respiratory and cardiac work-up [r3].", evidence: "expert-opinion", recommendation: "consider", refs: ["r3"] },
      { name: "Anaesthetic precautions", description: "Succinylcholine is contraindicated; volatile anaesthetics are generally avoided (some debate) because of rhabdomyolysis and hyperkalaemia. Tell every anaesthetist and dentist [r5,r6].", evidence: "limited", recommendation: "recommended", refs: ["r5", "r6"] },
      { name: "Gene-targeted therapies", description: "For example AAV micro-dystrophin gene therapy. In a phase 3 trial the primary motor outcome was not significantly different from placebo at 52 weeks, although some secondary measures favoured treatment [r10]. Reported harms of delandistrogene include liver injury, immune myositis, myocarditis and low platelets [r18]. Two non-ambulant teenagers died of acute liver failure after it [r19]. Availability and who may receive it differ by country and have changed with these safety findings; check current regulator advice.", evidence: "conflicting", recommendation: "consider", refs: ["r10", "r18", "r19"] }
    ],
    physio: [
      { name: "Submaximal aerobic activity", description: "Swimming and cycling, with assistance as needed, stopping before exhaustion and resting well. A small RCT of assisted arm and leg cycling over 24 weeks kept motor function stable while controls declined, with no serious adverse events [r2,r15].", evidence: "limited", recommendation: "recommended", refs: ["r2", "r15", "r16"] },
      { name: "Daily stretching and positioning", description: "Home stretching 4–6 times a week at ankles, knees and hips (later wrists, hands, neck), night ankle-foot orthoses, standing devices and serial casting when indicated [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Low-load functional and trunk exercise", description: "Gentle, non-eccentric functional practice. Low-quality evidence suggests trunk-oriented strengthening may help upper limb function and sitting balance [r17]. It must stay well below maximal effort [r2].", evidence: "very-limited", recommendation: "consider", refs: ["r2", "r17"] },
      { name: "Respiratory physiotherapy", description: "Lung volume recruitment once or twice daily from FVC 60% predicted or less; manual and mechanical assisted cough; more often when SpO2 falls below 95% [r3].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3"] },
      { name: "Seating, mobility and equipment", description: "Early manual and powered wheelchairs with tilt, recline and standing features; pressure care and transfers with hoists [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Eccentric or high-resistance training", description: "Including downhill running, plyometrics and heavy weights. Avoid [r2].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r2"] }
    ],
    education: [
      "Move often, but never to exhaustion; avoid heavy, jumping or downhill loading [r2]",
      "Never stop steroids suddenly; know the sick-day and emergency plan [r2]",
      "Carry an emergency card: steroids, heart, breathing, fracture and anaesthetic risks [r5,r11]",
      "Report dark urine, unusual muscle pain, or breathlessness after a fall at once",
      "Use the wheelchair early to save energy and stay involved; it is a tool, not failure"
    ]
  },

  rehab: {
    overview: "Stages follow function, not age. 'Progression' means adapting goals, equipment and respiratory support to prevent complications; increasing resistance is **not** a goal. Effort is kept comfortable (able to talk in sentences) with no lasting pain or weakness the next day (clinical convention).",
    stages: [
      {
        name: "Hospital: chest infection, fracture or surgery",
        timeframe: "Days to weeks",
        goals: ["Clear secretions and support ventilation", "Return to previous mobility or standing as early as safe", "Prevent deconditioning, contracture and pressure injury"],
        precautions: ["Steroid stress dosing may be needed: confirm with the medical team [r2]", "Check cardiac status; no oxygen without ventilatory assessment [r3]", "Watch for fat embolism after fracture [r7]"],
        exercises: [
          { name: "Lung volume recruitment with assisted cough", dosage: "Several cycles each session; repeat often when SpO2 is below 95% (frequency per respiratory team)", cues: "Full breath in, then cough with timed abdominal or chest assistance" },
          { name: "Positioning and supported sitting", dosage: "Change position every 2 hours (clinical convention)", cues: "Protect heels and sacrum", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Gentle passive and active-assisted range", dosage: "5 slow repetitions per joint, 1–2 times daily (clinical convention)", cues: "Never force near a fracture; follow orthopaedic restrictions" },
          { name: "Early supported standing or sitting out", dosage: "Short bouts as tolerated, with ortho clearance", cues: "Early mobilisation after fracture helps keep walking", figure: { pose: "tilt-stand", view: "lateral" } }
        ],
        progressionCriteria: ["SpO2 back to baseline on usual support", "Effective cough with usual aids", "Weight-bearing and range cleared by orthopaedics"]
      },
      {
        name: "Walking: preserve and protect",
        timeframe: "Diagnosis to late walking",
        goals: ["Keep walking, play and school participation", "Maintain range at ankles, knees and hips", "Teach the family safe activity and fatigue pacing"],
        precautions: ["No eccentric or high-resistance work [r2]; avoid trampolining and downhill running (clinical convention)", "Cardiac review before new activity programmes (clinical convention)"],
        exercises: [
          { name: "Assisted or easy cycling", dosage: "10–20 minutes, 3–5 days a week at comfortable effort (clinical convention)", cues: "Stop before tired", figure: { pose: "ex-static-cycle", view: "lateral" } },
          { name: "Swimming or water play", dosage: "1–3 sessions a week, supervised (clinical convention)", cues: "Warm water, easy pace, check breathing" },
          { name: "Calf, hamstring and hip flexor stretches", dosage: "4–6 days a week [r2]; hold 30 s, 3 times each (clinical convention)", cues: "Gentle, no pain" },
          { name: "Prone lying for hip flexors", dosage: "10–15 minutes daily if tolerated (clinical convention)", cues: "Head turned or supported", figure: { pose: "ex-prone-lie", view: "lateral" } },
          { name: "Night ankle-foot orthoses", dosage: "Overnight as tolerated [r2]", cues: "Check skin every morning" }
        ],
        progressionCriteria: ["Family runs the daily programme confidently", "Falls, floor rise and timed tests reviewed at each visit", "Rising falls or fatigue triggers wheelchair and equipment planning"]
      },
      {
        name: "Early non-walking: posture, arms and lungs",
        timeframe: "After walking is lost",
        goals: ["Maintain upper limb function and sitting posture", "Delay contracture and scoliosis", "Start lung volume recruitment at the threshold [r3]"],
        precautions: ["Steroid bone fragility: careful transfers; hoist when needed [r3]", "Check cardiac and lung results before exercise"],
        exercises: [
          { name: "Assisted arm cycling", dosage: "10–15 minutes, 3 days a week, submaximal (clinical convention)", cues: "Motor assistance on, stop before fatigue", figure: { pose: "ex-arm-cycle", view: "lateral" } },
          { name: "Supported standing device", dosage: "30–60 minutes, 5 days a week if alignment and bone allow (clinical convention)", cues: "Build up gradually", figure: { pose: "tilt-stand", view: "lateral" } },
          { name: "Elbow, wrist and finger stretches; hand splints", dosage: "Daily; 3 × 30 s (clinical convention)", cues: "Keep for feeding, keyboard and joystick use" },
          { name: "Lung volume recruitment", dosage: "Once or twice daily [r3]", cues: "Bag or cough-assist inflation", figure: { pose: "ex-deep-breathing", view: "lateral" } },
          { name: "Seated trunk control and reaching", dosage: "2 × 8 reaches, rest between (clinical convention)", cues: "Easy effort, supported if tiring", figure: { pose: "ex-task-reach", view: "lateral" } }
        ],
        progressionCriteria: ["Sitting posture stable or seating adjusted", "Family competent with lung volume recruitment", "Peak cough flow and FVC reviewed every 6 months [r3]"]
      },
      {
        name: "Late non-walking and adult life",
        timeframe: "Ongoing",
        goals: ["Comfort, breathing and effective cough", "Participation in study, work and relationships", "Safe care for the person and carers"],
        precautions: ["Ventilator users: back-up ventilator and manual resuscitator available [r3]", "Cardiac limits set by cardiology [r3]", "Screen swallowing and aspiration risk [r2]"],
        exercises: [
          { name: "Assisted cough routine", dosage: "Daily and whenever secretions or SpO2 below 95% [r3]", cues: "Carers trained; coordinate with mouthpiece ventilation", figure: { pose: "wheelchair-sit", view: "lateral" } },
          { name: "Passive range and positioning", dosage: "Daily, short sessions (clinical convention)", cues: "Support joints; go slowly" },
          { name: "Power tilt and pressure relief", dosage: "Every 30–60 minutes while seated (clinical convention)", cues: "Use chair functions", figure: { pose: "wheelchair-sit", view: "lateral" } },
          { name: "Hand function and device access practice", dosage: "Short bouts with rests", cues: "Adapt switches and arm supports early" }
        ],
        progressionCriteria: ["Care plan and emergency card current", "Equipment fits and skin intact"]
      }
    ]
  },

  returnToSport: { criteria: ["Activity chosen with the neuromuscular team, with cardiac and respiratory status reviewed [r3]", "Effort stays submaximal with no next-day weakness, pain or dark urine"], tests: [] },
  prognosis: "DMD is progressive. Without steroids, wheelchair dependence was typically reached by 13 years [r4]. In a 10-year prospective cohort, glucocorticoid treatment for a year or more was associated with mobility milestones being lost 2.1–4.4 years later; 28 of 311 treated people (9%) died, compared with 11 of 58 never treated (19%), a difference of borderline significance (p=0.05) [r12]. Respiratory and cardiac care has extended survival [r3].",
  prevention: ["Genetic counselling and carrier testing for families [r2]", "Prevent secondary complications: stretching, fracture and fall precautions, vaccinations per local schedule, respiratory and cardiac surveillance [r2,r3]"],
  clinicalPearls: [
    "A boy with delayed walking, big calves and raised liver enzymes needs a creatine kinase test before a liver work-up [r2]",
    "Sudden breathlessness after a trip is a fat embolus until proven otherwise, even if the X-ray was not done [r8,r13]",
    "A normal-looking SpO2 on oxygen can hide rising CO2: check ventilation first [r3]",
    "Ask about the last steroid dose at every acute presentation [r2]",
    "Plan the powered chair before falls force the issue"
  ],
  related: ["spinal-muscular-atrophy", "exertional-rhabdomyolysis", "cerebral-palsy", "myasthenia-gravis"],

  safety: {
    beforeTreatment: [
      "Read the latest cardiac (ECG and echo or MRI) and lung function results, and know the ejection fraction and FVC [r3]",
      "Check SpO2, breathing effort, cough and secretions; below 95% on room air needs action [r3]",
      "Confirm steroid use, last dose, illness or vomiting, and that an emergency hydrocortisone plan exists [r2]",
      "Ask about recent gene therapy; before exercise, confirm activity limits and that liver, heart, muscle enzyme and platelet monitoring is up to date with the treating team [r18]",
      "Ask about falls, fractures, new back or limb pain, and swelling; do not move a painful limb until assessed [r3]",
      "Check ventilator, cough-assist settings, spare equipment and swallowing status"
    ],
    stopCriteria: [
      "SpO2 below 95% or falling, increased work of breathing, or drowsiness: stop exercise, use assisted cough and ventilation, escalate [r3]",
      "Chest pain, palpitations, dizziness, fainting or unusual breathlessness: stop and call emergency services (clinical convention; follow local policy)",
      "Muscle pain, cramps or new weakness that persists, or dark urine: stop and seek same-day medical review (clinical convention; follow local policy)",
      "Sudden breathlessness, confusion or agitation after trauma, a fall, surgery or manual handling, or with no known injury: suspect fat embolism among other emergencies and call an ambulance [r7,r8,r13]"
    ],
    precautions: [
      "No eccentric or high-resistance exercise [r2]",
      "Do not give supplemental oxygen alone for low SpO2 [r3]",
      "Cough assist: check for pneumothorax, barotrauma or haemodynamic instability first (clinical convention; follow local policy)",
      "Gentle manual handling and hoisting because of bone fragility and scoliosis; no forced stretching, especially under sedation or anaesthesia [r3,r8]",
      "Flag anaesthetic risk: no suxamethonium (succinylcholine); volatile agents generally avoided; cardiac and respiratory review before any surgery or sedation [r3,r5,r6]"
    ]
  },

  references: [
    { id: "r1", citation: "Crisafulli S, Sultana J, Fontana A, et al. Global epidemiology of Duchenne muscular dystrophy: an updated systematic review and meta-analysis. Orphanet J Rare Dis. 2020;15(1):141.", pmid: "32503598", doi: "10.1186/s13023-020-01430-8", type: "meta-analysis", year: 2020 },
    { id: "r2", citation: "Birnkrant DJ, Bushby K, Bann CM, et al. Diagnosis and management of Duchenne muscular dystrophy, part 1: diagnosis, and neuromuscular, rehabilitation, endocrine, and gastrointestinal and nutritional management. Lancet Neurol. 2018;17(3):251-267.", pmid: "29395989", doi: "10.1016/S1474-4422(18)30024-3", type: "clinical-practice-guideline", year: 2018 },
    { id: "r3", citation: "Birnkrant DJ, Bushby K, Bann CM, et al. Diagnosis and management of Duchenne muscular dystrophy, part 2: respiratory, cardiac, bone health, and orthopaedic management. Lancet Neurol. 2018;17(4):347-361.", pmid: "29395990", doi: "10.1016/S1474-4422(18)30025-5", type: "clinical-practice-guideline", year: 2018 },
    { id: "r4", citation: "Matthews E, Brassington R, Kuntzer T, et al. Corticosteroids for the treatment of Duchenne muscular dystrophy. Cochrane Database Syst Rev. 2016;2016(5):CD003725.", pmid: "27149418", doi: "10.1002/14651858.CD003725.pub4", type: "systematic-review", year: 2016 },
    { id: "r5", citation: "Segura LG, Lorenz JD, Weingarten TN, et al. Anesthesia and Duchenne or Becker muscular dystrophy: review of 117 anesthetic exposures. Paediatr Anaesth. 2013;23(9):855-64.", pmid: "23919455", doi: "10.1111/pan.12248", type: "cohort", year: 2013 },
    { id: "r6", citation: "Hoang T, Dowdy RAE. A review of muscular dystrophies. Anesth Prog. 2024;71(1):44-52.", pmid: "39503119", doi: "10.2344/673191", type: "narrative-review", year: 2024 },
    { id: "r7", citation: "Feder D, Koch ME, Palmieri B, et al. Fat embolism after fractures in Duchenne muscular dystrophy: an underdiagnosed complication? A systematic review. Ther Clin Risk Manag. 2017;13:1357-1361.", pmid: "29066903", doi: "10.2147/TCRM.S143317", type: "systematic-review", year: 2017 },
    { id: "r8", citation: "Specht S, Zhukova I, Westhoff JH, et al. Fat embolism syndrome in Duchenne muscular dystrophy: report on a novel case and systematic literature review. Eur J Paediatr Neurol. 2024;48:91-100.", pmid: "38096597", doi: "10.1016/j.ejpn.2023.11.012", type: "systematic-review", year: 2024 },
    { id: "r9", citation: "Duan D, Goemans N, Takeda S, et al. Duchenne muscular dystrophy. Nat Rev Dis Primers. 2021;7(1):13.", pmid: "33602943", doi: "10.1038/s41572-021-00248-3", type: "narrative-review", year: 2021 },
    { id: "r10", citation: "Mendell JR, Muntoni F, McDonald CM, et al. AAV gene therapy for Duchenne muscular dystrophy: the EMBARK phase 3 randomized trial. Nat Med. 2025;31(1):332-341.", pmid: "39385046", doi: "10.1038/s41591-024-03304-z", type: "rct", year: 2025 },
    { id: "r11", citation: "Birnkrant DJ, Bushby K, Bann CM, et al. Diagnosis and management of Duchenne muscular dystrophy, part 3: primary care, emergency management, psychosocial care, and transitions of care across the lifespan. Lancet Neurol. 2018;17(5):445-455.", pmid: "29398641", doi: "10.1016/S1474-4422(18)30026-7", type: "clinical-practice-guideline", year: 2018 },
    { id: "r12", citation: "McDonald CM, Henricson EK, Abresch RT, et al. Long-term effects of glucocorticoids on function, quality of life, and survival in patients with Duchenne muscular dystrophy: a prospective cohort study. Lancet. 2018;391(10119):451-461.", pmid: "29174484", doi: "10.1016/S0140-6736(17)32160-8", type: "cohort", year: 2018 },
    { id: "r13", citation: "Wade CA, Villa C, Goldstein LB, et al. Fatal fat embolism syndrome without recognized fracture in patients with Duchenne muscular dystrophy: two case reports. Pediatr Neurol. 2026;181:51-55.", pmid: "42224920", doi: "10.1016/j.pediatrneurol.2026.05.007", type: "other", year: 2026 },
    { id: "r14", citation: "Racca F, Finder JD, Mercuri E, et al. Current standards and future directions of Duchenne muscular dystrophy respiratory care: the PPMD Italy meeting report. Pediatr Pulmonol. 2025;60(5):e71113.", pmid: "40396417", doi: "10.1002/ppul.71113", type: "consensus-statement", year: 2025 },
    { id: "r15", citation: "Jansen M, van Alfen N, Geurts ACH, et al. Assisted bicycle training delays functional deterioration in boys with Duchenne muscular dystrophy: the randomized controlled trial \"no use is disuse\". Neurorehabil Neural Repair. 2013;27(9):816-27.", pmid: "23884013", doi: "10.1177/1545968313496326", type: "rct", year: 2013 },
    { id: "r16", citation: "Hammer S, Toussaint M, Vollsæter M, et al. Exercise training in Duchenne muscular dystrophy: a systematic review and meta-analysis. J Rehabil Med. 2022;54:jrm00250.", pmid: "35642324", doi: "10.2340/jrm.v53.985", type: "meta-analysis", year: 2022 },
    { id: "r17", citation: "Leone E, Pandyan A, Rogers A, et al. Effectiveness of conservative non-pharmacological interventions in people with muscular dystrophies: a systematic review and meta-analysis. J Neurol Neurosurg Psychiatry. 2024;95(5):442-453.", pmid: "38124127", doi: "10.1136/jnnp-2023-331988", type: "meta-analysis", year: 2024 },
    { id: "r18", citation: "Oskoui M, Caller TA, Parsons JA, et al. Delandistrogene moxeparvovec gene therapy in individuals with Duchenne muscular dystrophy: evidence in focus: report of the AAN Guidelines Subcommittee. Neurology. 2025;104(11):e213604.", pmid: "40367405", doi: "10.1212/WNL.0000000000213604", type: "systematic-review", year: 2025 },
    { id: "r19", citation: "Shieh PB, Proud C, Diamond T, et al. Learnings from patient mortality after delandistrogene moxeparvovec administration: a report of two cases and expert committee considerations for future mitigation and management. Hum Gene Ther. 2026;37(5-6):262-279.", pmid: "41681118", doi: "10.1177/10430342261423168", type: "consensus-statement", year: 2026 },
    { id: "r20", citation: "Sbrocchi AM, Kinnett K, Lautatzis ME, et al. Adrenal suppression in Duchenne muscular dystrophy: management strategies incorporating novel steroid vamorolone. J Endocr Soc. 2026;10(2):bvaf181.", pmid: "41509125", doi: "10.1210/jendso/bvaf181", type: "narrative-review", year: 2026 }
  ],

  animation: {
    title: "How Duchenne weakens muscle",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "child", kit: "child" }],
        keyframes: [
          { t: 0, actor: "child", pose: "waddling-gait", root: { x: -70 } },
          { t: 2.0, actor: "child", pose: "waddling-gait", root: { x: -20 } },
          { t: 3.2, actor: "child", pose: "kneel", root: { x: 0 } },
          { t: 4.6, actor: "child", pose: "gowers", root: { x: 0 } },
          { t: 6.4, actor: "child", pose: "stand", root: { x: 0 } }
        ],
        highlights: [{ t: [0.5, 7], at: "thighR" }, { t: [3.2, 7], at: "pelvis" }],
        captions: [
          { t: 0, text: "A young boy walks with a waddle and falls more often than other children." },
          { t: 3.0, text: "Getting up from the floor is hard for weak hips and thighs." },
          { t: 4.6, text: "He pushes on his own legs to rise: Gowers' sign." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "thighR", captions: [{ t: 0, text: "Zooming into the front of the thigh." }] },
      {
        type: "closeup", label: "Thigh muscle", duration: 9, scene: "thigh-anterior",
        actions: [
          { t: 0, do: "highlight", target: "vastusLateralis" },
          { t: 0.3, do: "label", target: "rectusFemoris", text: "Quadriceps lacks dystrophin" },
          { t: 2.0, do: "contract", target: "rectusFemoris", amount: 0.5 },
          { t: 2.4, do: "inflame", target: "vastusLateralis", amount: 0.5 },
          { t: 2.4, do: "label", target: "vastusLateralis", text: "Membranes damaged by use" },
          { t: 4.6, do: "atrophy", target: "vastusLateralis", amount: 0.6, dur: 1.4 },
          { t: 4.8, do: "atrophy", target: "vastusMedialis", amount: 0.6, dur: 1.4 },
          { t: 5.0, do: "atrophy", target: "rectusFemoris", amount: 0.5, dur: 1.4 },
          { t: 6.6, do: "label", target: "vastusMedialis", text: "Muscle is lost and replaced" }
        ],
        captions: [
          { t: 0, text: "Without dystrophin, the muscle fibre membrane is fragile." },
          { t: 2.0, text: "Contraction damages fibres, especially with heavy or lengthening loads." },
          { t: 4.6, text: "Repair falls behind and the muscle wastes." },
          { t: 6.6, text: "Care uses gentle, submaximal activity and avoids eccentric and heavy loading." }
        ]
      },
      {
        type: "micro", label: "Muscle fibres", duration: 10, tissue: "muscle-wasting",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.0, stage: "membrane-fragility" }, { t: 4.2, stage: "necrosis" }, { t: 6.2, stage: "atrophy" }, { t: 8.0, stage: "fat-infiltration" }
        ],
        captions: [
          { t: 0, text: "Healthy fibres have dystrophin bracing the membrane." },
          { t: 2.0, text: "Without it the membrane tears during contraction." },
          { t: 4.2, text: "Damaged fibres die, and regeneration is repeated." },
          { t: 6.2, text: "Fibres shrink and are lost." },
          { t: 8.0, text: "Fat and fibrous tissue take their place." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N11" }
};
