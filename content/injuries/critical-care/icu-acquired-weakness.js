export default {
  id: "icu-acquired-weakness",
  name: "ICU-acquired weakness",
  shortName: "ICU-acquired weakness",
  aka: ["ICUAW", "ICU-AW", "critical illness myopathy", "critical illness polyneuropathy", "critical illness neuromyopathy", "intensive care weakness"],
  region: "critical-care",
  tissues: ["muscle", "nerve"],
  onset: "acute",
  mechanismType: ["immobility", "metabolic"],
  populations: ["adults ventilated in intensive care", "people with sepsis or multiple organ failure", "people with a long ICU stay", "older or frail ICU patients"],
  sports: [],
  urgency: "urgent",
  summary: "Generalised, symmetrical limb and breathing-muscle weakness that develops during critical illness. It slows ventilator weaning and recovery. Prevent what you can, assess early and rehabilitate within safety limits.",
  keyFacts: [
    { label: "Typical recovery", value: "Weeks to months for many; some people have weakness and reduced walking years later" },
    { label: "Return to activity", value: "Criteria and goal based; no fixed date can be promised" },
    { label: "Key test", value: "MRC sum score in an awake, cooperative patient: below 48/60 indicates weakness, below 36 severe weakness" },
    { label: "Imaging", value: "Not needed for routine diagnosis; ultrasound can track muscle size; nerve conduction and EMG when the picture is atypical" },
    { label: "Incidence", value: "Median prevalence 43% (interquartile range 25–75%) across 31 studies, with wide variation" }
  ],
  overview: "ICU-acquired weakness (ICUAW) is muscle weakness that develops during critical illness with no likely cause other than the illness and its treatment. It is typically generalised and symmetrical, affects the limbs (proximal more than distal) and the respiratory muscles, and spares the face and eyes; tone is almost always reduced [r1]. It may come from nerve damage (critical illness polyneuropathy), muscle damage (critical illness myopathy) or both [r1].\n\nIt matters. Among long-stay ICU patients, weak patients were less likely to be weaned and discharged early and had higher 1-year mortality than matched patients without weakness [r2]. No treatment is proven to reverse it, but avoiding hyperglycaemia, not starting parenteral nutrition early and minimising sedation reduce risk [r1].\n\nThe physiotherapist screens strength once the patient can follow commands, protects joints and breathing muscles, and progresses active mobility within explicit safety limits [r3]. More is not always better: a large trial of extra early mobilisation in ventilated adults did not improve days alive and out of hospital and caused more adverse events [r4].",

  epidemiology: {
    text: "A systematic review reported a median prevalence of 43% (interquartile range 25–75%) across 31 studies, with the figure depending on the population, when and how strength was tested and whether pre-admission function was considered [r1]. In a study of 415 assessable patients staying 8 days or more, mostly surgical, 55% were weak at first assessment [r2]. Frailty and pre-existing disability may make weakness more severe [r1].",
    riskFactors: {
      intrinsic: ["Older age [r1]", "Female sex may carry a higher risk [r1]", "Frailty or pre-existing disability [r1]", "Severity of illness, sepsis, inflammation and multiple organ failure [r1]"],
      extrinsic: ["Hyperglycaemia (modifiable) [r1,r5]", "Early parenteral nutrition (modifiable) [r1]", "Deep or continued sedation and immobility (modifiable) [r1]", "Long mechanical ventilation and ICU stay [r1]", "Corticosteroids, neuromuscular blocking agents and some antibiotics such as aminoglycosides; the links are not consistent [r1]"]
    }
  },

  mechanism: {
    summary: "Weakness builds during the illness itself: inflammation, organ failure and a catabolic state break down muscle protein, while immobility and sedation unload the muscles and nerves and muscle membranes become less excitable [r1]. It is often noticed only when sedation is lifted.",
    sequence: [
      "A severe illness such as sepsis, respiratory failure or major trauma leads to ICU admission.",
      "Sedation and bed rest unload the limbs; the ventilator takes over part of the work of breathing.",
      "Muscle protein breakdown outpaces synthesis, and muscle size falls within days [r6].",
      "Microcirculatory, mitochondrial and membrane changes impair muscle and nerve function [r1].",
      "As the patient wakes, weakness of limbs, cough and breathing becomes visible.",
      "Weakness slows weaning, transfers and walking, and can persist after discharge [r1]."
    ],
    variants: [
      { name: "Critical illness myopathy", description: "Primary muscle damage with reduced direct muscle excitability; may have a better prognosis than a nerve-and-muscle picture [r1]." },
      { name: "Critical illness polyneuropathy", description: "Axonal degeneration of peripheral nerves, including sensory fibres [r1]." },
      { name: "Critical illness neuromyopathy", description: "Both together, which is common [r1]." },
      { name: "Disuse atrophy", description: "Severe wasting without electrophysiological abnormality, proposed as a separate entity [r1]." }
    ]
  },

  anatomy: {
    text: "Strength depends on the whole chain from the motor cortex through the spinal motor neurone, peripheral nerve, neuromuscular junction, muscle membrane and contractile proteins. In critical illness several links can fail at once [r1]. The diaphragm and abdominal muscles belong to the same problem, so weakness shows as poor weaning and a weak cough as well as limb weakness [r1].",
    structures: [
      { name: "Proximal limb muscles (quadriceps, hip flexors, shoulder abductors)", role: "Transfers, standing and reaching" },
      { name: "Diaphragm", role: "Main muscle of inspiration; needed to breathe without the ventilator" },
      { name: "Abdominal muscles", role: "Generate the expiratory force for coughing" },
      { name: "Peripheral motor and sensory nerves", role: "Carry commands to muscle and sensation back" },
      { name: "Swallowing muscles", role: "Protect the airway after extubation" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In 63 critically ill adults, rectus femoris cross-sectional area on ultrasound had fallen by 17.7% at day 10, with greater loss in multiple organ failure than in single organ failure; muscle fibre necrosis was seen in 20 of 37 biopsied patients [r6].\n\nLoss of mass is only part of the weakness. Muscle also loses function through inflammation and fat infiltration, microvascular leak and oedema, impaired oxygen use by mitochondria, too little clearance of damaged cell parts (autophagy), inactivation of sodium channels and, in nerve, axonal degeneration [r1].",
    structures: [
      { name: "Skeletal muscle", effect: "Atrophy, necrosis, fat and fibrous tissue infiltration [r1,r6]" },
      { name: "Peripheral nerves", effect: "Axonal degeneration and membrane inexcitability [r1]" },
      { name: "Diaphragm", effect: "Dysfunction, which may be more frequent than limb weakness, and slows liberation from the ventilator [r1]" }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Symmetrical weakness, proximal more than distal, with low tone [r1]" },
      { name: "Respiratory muscles", effect: "Prolonged ventilation and weaning failure [r1]" },
      { name: "Abdominals", effect: "Weak cough, retained secretions [r1]" },
      { name: "Swallowing muscles", effect: "Dysphagia after extubation [r1]" }
    ],
    cellular: [
      { phase: "Catabolism", timing: "From the first days", description: "Protein breakdown stays high while synthesis is depressed early on [r6]." },
      { phase: "Injury", timing: "First week and beyond", description: "Necrosis, inflammation, mitochondrial damage and membrane dysfunction [r1,r6]." },
      { phase: "Recovery", timing: "Weeks to months", description: "Regrowth and reinnervation; in people with lasting atrophy, fewer muscle stem (satellite) cells may limit repair [r1]." }
    ],
    systems: [
      { system: "Respiratory", effect: "Ventilator dependence, weak cough and higher extubation failure [r1]." },
      { system: "Metabolic and endocrine", effect: "Less anabolic and more catabolic hormone signalling, with stress hyperglycaemia [r1]." },
      { system: "Vascular", effect: "Capillary leak, oedema and impaired perfusion of muscle and nerve [r1]." },
      { system: "Nervous", effect: "Reduced firing of motor neurones can occur early, alongside nerve changes [r1]." },
      { system: "Psychological and functional", effect: "Loss of independence and reduced quality of life after discharge [r1]." }
    ]
  },

  grading: {
    system: "MRC sum score (six muscle groups on both sides, each 0–5; total 0–60)",
    grades: [
      { grade: "48–60", description: "Below the usual threshold for ICUAW. Mild weakness can still matter for long-term outcome [r1]." },
      { grade: "36–47", description: "Clinically significant weakness [r1]." },
      { grade: "Below 36", description: "Severe weakness [r1].", prognosis: "Persisting severe weakness at ICU discharge was linked to higher later mortality [r1,r2]." }
    ]
  },

  timeframes: {
    summary: "Phases of the illness and recovery rather than tissue healing. Timing differs widely; criteria matter more than days.",
    healing: [
      { phase: "Acute critical illness", startDay: 0, endDay: 10, description: "Rapid muscle loss, sedation, organ support [r6]." },
      { phase: "Waking and liberation", startDay: 3, endDay: 28, description: "Weakness becomes testable; weaning and early mobility." },
      { phase: "Ward and inpatient rehabilitation", startDay: 14, endDay: 90, description: "Strength, transfers and walking." },
      { phase: "Community recovery", startDay: 30, endDay: 365, description: "Endurance and participation; some deficits persist [r1]." }
    ],
    milestones: [
      { label: "First strength screen", day: 3, note: "As soon as awake and following commands (clinical convention)" },
      { label: "Sitting on edge of bed", day: 5, note: "When safety criteria allow; illustrative only" },
      { label: "Post-ICU follow-up review", day: 90, note: "Timing varies between services (clinical convention)" }
    ],
    returnToSport: "Return to activity, work and driving is goal based and may take months or longer. In survivors of acute respiratory distress syndrome, median 6-minute walk distance was still 76% of predicted at 5 years [r7]. Follow local licensing rules for driving."
  },

  clinicalPresentation: {
    symptoms: ["Difficulty lifting limbs, rolling or sitting up", "Breathlessness or fatigue when the ventilator support is reduced", "Weak voice and cough", "Numbness if sensory nerves are involved", "Fatigue out of proportion to effort"],
    signs: ["Symmetrical flaccid weakness, proximal more than distal, sparing the face and eyes [r1]", "Reduced or normal tendon reflexes [r1]", "MRC sum score below 48 [r1]", "Failed spontaneous breathing trials or slow weaning", "Visible muscle wasting, sometimes hidden by oedema"]
  },

  assessment: {
    subjective: [
      "Pre-admission mobility, falls, frailty, cognition and home set-up (from family if needed)",
      "Admission diagnosis, days ventilated, sedation and neuromuscular blocker history",
      "Glucose control, nutrition route and steroid exposure",
      "Current goals, pain, sleep and fears about moving"
    ],
    observation: ["Alertness and delirium status first (RASS and CAM-ICU)", "Ventilator mode and settings, breathing pattern, work of breathing", "Spontaneous limb movement, wasting and oedema", "Lines, drains, wounds and pressure areas"],
    palpation: ["Low muscle tone and soft muscle bulk", "Chest expansion and secretions felt on the chest wall", "Calf tenderness, warmth or swelling (screen for venous thrombosis)"],
    rangeOfMotion: ["Passive range of ankles, knees, hips, shoulders and hands; watch for ankle plantarflexion and finger flexion tightness", "Shoulder protection in a flaccid upper limb"],
    strength: ["MRC sum score: shoulder abduction, elbow flexion, wrist extension, hip flexion, knee extension, ankle dorsiflexion, both sides [r1]", "Handgrip dynamometry: weakness cut-offs below 11 kg for men and 7 kg for women are used in this setting [r1]", "Maximal inspiratory pressure where available for respiratory muscle strength [r1]"],
    neuro: ["Tendon reflexes and sensation (sensory loss suggests a neuropathy component)", "Cranial nerves: face and eye weakness is not typical and needs another explanation [r1]"],
    functional: ["ICU Mobility Scale or highest level of mobility each day", "Bed mobility, sitting balance, sit to stand, marching, walking distance with aids"],
    specialTests: [
      { name: "MRC sum score", purpose: "Detect and grade weakness", procedure: "Confirm the patient follows commands, position consistently and grade six muscle groups on each side from 0 to 5.", positive: "Total below 48; below 36 is severe [r1].", refs: ["r1"] },
      { name: "Handgrip dynamometry", purpose: "Quick quantitative screen", procedure: "Seated or supported semi-recumbent, elbow at the side, best of repeated maximal efforts (clinical convention).", positive: "Below 11 kg (men) or 7 kg (women) [r1].", refs: ["r1"] },
      { name: "Nerve conduction studies and EMG", purpose: "Separate neuropathy from myopathy and find other diagnoses", procedure: "Performed by a neurophysiologist; direct muscle stimulation can help when the patient cannot cooperate.", positive: "Patterns of reduced motor and, in neuropathy, sensory responses [r1].", refs: ["r1"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Physical Function in ICU Test (PFIT-s)", use: "Strength, sit-to-stand assistance and stepping in ICU [r1]" },
      { name: "Functional Status Score for the ICU", use: "Rolling, sitting, standing and walking [r1]" },
      { name: "Chelsea Critical Care Physical Assessment Tool", use: "Broad bedside physical function in ICU [r1]" },
      { name: "6-minute walk test", use: "Endurance in later recovery [r1]" }
    ],
    imaging: [
      { modality: "Muscle ultrasound", indication: "Tracking muscle size or diaphragm function where skills exist", findings: "Operator dependent; cannot on its own diagnose weakness [r1]." },
      { modality: "Electrophysiology", indication: "Asymmetric, atypical, persisting or unexplained weakness", findings: "Neuropathy, myopathy or mixed pattern [r1]." },
      { modality: "Brain or spine MRI", indication: "Focal, upper motor neurone or sensory-level signs", findings: "Looks for stroke, cord compression or another cause (clinical convention)." }
    ]
  },

  differentials: [
    { name: "Guillain–Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Often starts before admission, progresses, with absent reflexes; face and breathing may be involved. Needs urgent neurology review." },
    { name: "Myasthenia gravis", id: "myasthenia-gravis", distinguishing: "Fatigable weakness with drooping eyelids, double vision or bulbar signs; ICUAW spares the eyes [r1]." },
    { name: "Stroke", distinguishing: "One-sided or focal signs, upper motor neurone features. Activate the stroke pathway." },
    { name: "Spinal cord compression or injury", distinguishing: "Sensory level, bladder or bowel change, back pain or trauma. Emergency imaging." },
    { name: "Electrolyte disturbance or residual sedation or blockade", distinguishing: "Low potassium, phosphate or magnesium, or recent drugs; weakness changes as these are corrected." },
    { name: "Hospital-associated deconditioning", id: "hospital-associated-deconditioning", distinguishing: "Milder loss after bed rest without critical illness or neuropathy and myopathy features." }
  ],
  redFlags: [
    "New asymmetric, focal or upper motor neurone signs: possible stroke or cord lesion. Alert the medical team immediately.",
    "Rapidly progressing or ascending weakness, or new eye or bulbar weakness: possible neuromuscular disease. Urgent medical and neurology review.",
    "New breathlessness, rising oxygen need, weak cough with retained secretions or low saturation: call the nurse and medical team; activate the rapid response team if acutely deteriorating.",
    "Swollen painful calf, sudden breathlessness or chest pain: possible venous thromboembolism. Stop and escalate at once.",
    "Coughing or wet voice on eating or drinking after extubation: stop oral intake and refer for swallow assessment."
  ],

  management: {
    principles: "Prevent first: the team limits sedation, controls glucose, avoids early parenteral nutrition and manages sepsis [r1]. Then assess strength and function early and repeatedly, and dose activity to the patient's physiology that day, not to a target. Coordinate with sedation breaks and breathing trials, involve family and set meaningful goals. Extra early mobilisation is not automatically better [r4].",
    medical: [
      { name: "Minimise sedation and interrupt it daily where safe", description: "Lighter sedation allows active participation. Daily interruption reduced ventilation and ICU time. The 2018 ICU guideline covers sedation, immobility, delirium and sleep together.", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r8", "r9"] },
      { name: "Glucose control that avoids marked hyperglycaemia", description: "Insulin to the locally agreed target, not intensive control. Intensive insulin reduced critical illness neuropathy and myopathy in older trials but raised hypoglycaemia, and in a large ICU trial a target of 4.5–6.0 mmol/L increased 90-day mortality compared with 10 mmol/L or less. Check glucose before exercise.", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r5", "r16"] },
      { name: "Delay parenteral nutrition in the first ICU week", description: "Early supplemental parenteral nutrition led to more weakness and slower recovery in trials. Feeding decisions belong to the medical and dietetic team.", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Drug treatment to reverse weakness", description: "No medicine is proven to treat ICUAW.", evidence: "limited", recommendation: "not-recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Progressive active mobilisation with daily safety screening", description: "In-bed exercise, sitting on the edge of the bed, standing, stepping and walking. A trial combining this with sedation interruption improved independence at discharge, and a surgical ICU trial improved mobility level and shortened ICU stay. The 2025 ICU guideline update conditionally recommends enhanced over usual mobilisation. The later TEAM results limit the dose, not the case for moving: progress to what the patient tolerates that day.", evidence: "conflicting", recommendation: "recommended", refs: ["r10", "r11", "r12"] },
      { name: "Higher-dose early mobilisation for every ventilated patient", description: "In the TEAM trial of 750 ventilated adults, more daily mobilisation did not improve days alive and out of hospital and increased adverse events that may have been due to mobilisation (arrhythmias, altered blood pressure, desaturation: 9.2% versus 4.1%). Usual care also included some mobilisation, so this does not support bed rest. Watch heart rhythm, blood pressure and SpO2, and do not chase minutes.", evidence: "moderate", recommendation: "not-recommended", refs: ["r4"] },
      { name: "Protocolised daily rehabilitation in acute respiratory failure", description: "Passive range, therapy and resistance exercise did not shorten hospital stay, though some 6-month function scores were higher.", evidence: "conflicting", recommendation: "consider", refs: ["r13"] },
      { name: "Neuromuscular electrical stimulation", description: "For patients unable to take part actively. A 2023 meta-analysis found less ICUAW; an earlier Cochrane review and a narrative review were not convinced.", evidence: "conflicting", recommendation: "consider", refs: ["r1", "r5", "r14"] },
      { name: "Inspiratory muscle training", description: "Threshold loading for inspiratory weakness once able to cooperate. It improves inspiratory pressure; effects on patient outcomes are less certain.", evidence: "limited", recommendation: "consider", refs: ["r15"] },
      { name: "Passive range of motion, positioning and joint protection", description: "For sedated or very weak patients, to protect joints, skin and the flaccid shoulder.", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    education: [
      "Weakness after critical illness is common and not your fault; improvement is usually gradual and uneven.",
      "Short, frequent bouts of activity with rests are safer than one exhausting session.",
      "Tell us about breathlessness, dizziness, pain or choking; these change the plan.",
      "Recovery can take months; ask for follow-up and help with work, mood, memory and driving."
    ]
  },

  rehab: {
    overview: "Progress by physiology and function, not by day. Screen safety before every session [r3], and re-screen if the condition changes. Intensity is usually guided by observation and a low to moderate Borg rating (clinical convention).",
    stages: [
      {
        name: "Protect and activate (ICU)", timeframe: "While unstable, sedated or minimally responsive",
        goals: ["Protect joints, skin and airway", "Begin active movement as soon as the patient can follow commands"],
        precautions: ["Passive work only during neuromuscular blockade or marked instability (clinical convention; follow local policy)"],
        exercises: [
          { name: "Passive and active-assisted range of motion", dosage: "5–10 reps per joint, once or twice daily (clinical convention)", cues: "Support the shoulder and lines" },
          { name: "Ankle pumps", dosage: "10 reps hourly while awake (clinical convention)", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Assisted bed cycling", dosage: "10–20 min, low resistance, stop for instability (clinical convention)", figure: { pose: "ex-bed-cycle", view: "lateral", props: ["hospital-bed"] } },
          { name: "Deep breathing with supported positioning", dosage: "5 slow breaths, several times a day (clinical convention)", figure: { pose: "ex-deep-breathing", view: "lateral" } }
        ],
        progressionCriteria: ["Follows one-step commands", "Respiratory, cardiovascular and neurological safety screen passed [r3]"]
      },
      {
        name: "Sit and stand", timeframe: "ICU and early ward",
        goals: ["Tolerate upright posture", "Stand with help"],
        precautions: ["One person assigned to the airway and lines during mobility (clinical convention)", "Use a hoist or standing aid if the patient cannot take weight"],
        exercises: [
          { name: "Bed bridging and rolling", dosage: "5 reps each, 1–2 sets (clinical convention)", figure: { pose: "ex-bed-bridge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Edge-of-bed sitting balance", dosage: "5–15 min with reaching as tolerated (clinical convention)", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit to stand", dosage: "1–3 sets of 3–5 from a raised seat (clinical convention)", cues: "Nose over toes, push through heels", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Seated arm raises", dosage: "1–2 sets of 8, light or no load (clinical convention)", figure: { pose: "ex-scaption", view: "anterior" } }
        ],
        progressionCriteria: ["Sits unsupported for several minutes with stable observations", "Stands with no more than one or two helpers"]
      },
      {
        name: "Walk and strengthen (ward and rehabilitation)", timeframe: "Weeks 2–12, highly variable",
        goals: ["Independent transfers", "Walk functional distances", "Build strength"],
        precautions: ["Monitor SpO2, heart rate and exertion, especially after lung or heart disease"],
        exercises: [
          { name: "Walking practice with frame", dosage: "Several short bouts daily; add distance before speed (clinical convention)", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Sit to stand, progressing", dosage: "2–3 sets of 8–10 at moderate effort, 3 days a week (clinical convention)", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Step-ups with rail", dosage: "2 sets of 5–10 each leg (clinical convention)", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Inspiratory muscle training", dosage: "For example 5 sets of 6 breaths at a threshold load, 5 days a week (clinical convention)", figure: { pose: "ex-imt", view: "lateral" } }
        ],
        progressionCriteria: ["Walks with the planned aid safely", "MRC sum score and function improving on repeat testing"]
      },
      {
        name: "Community reconditioning", timeframe: "Months 3–12 and beyond",
        goals: ["Regain endurance and participation", "Self-manage fatigue"],
        precautions: ["Screen heart, lung and mood problems before higher-intensity work"],
        exercises: [
          { name: "Walking or static cycling", dosage: "20–30 min, Borg 3–4 of 10, 3–5 days a week (clinical convention)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Band rows", dosage: "2–3 sets of 8–12, twice weekly (clinical convention)", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Supported squats", dosage: "2–3 sets of 8–12, twice weekly (clinical convention)", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Tandem standing balance", dosage: "3 × 20–30 s daily near support (clinical convention)", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Personal activity goals met", "Able to progress own programme and pace fatigue"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Daily activities and walking distance match the person's goals", "Heart and lung response to exercise is stable and cleared by the medical team where needed", "Strength allows the tasks required for work or recreation", "Cognition and attention are adequate for work and driving; follow local licensing rules"],
    tests: ["MRC sum score", "Handgrip strength", "6-minute walk test", "Sit-to-stand test"]
  },
  prognosis: "Outcome depends on the illness, age, frailty and severity of weakness. Weakness predicts longer ventilation and stay and higher mortality, and persisting weakness at ICU discharge raises later mortality risk further [r2]. Many people improve over months, but weakness, walking limitation and reduced quality of life can persist for years [r1,r7]. A myopathy pattern may recover better than a combined neuropathy and myopathy, based on small studies [r1].",
  prevention: ["Treat the underlying illness promptly", "Minimise sedation and check wakefulness daily [r1,r9]", "Avoid marked hyperglycaemia and early parenteral nutrition [r1]", "Start appropriate movement early, within safety criteria [r3]"],
  clinicalPearls: [
    "Test strength only once the patient reliably follows commands; a low score in a drowsy patient means little.",
    "Weakness that is asymmetric or involves the eyes is not ICUAW until proven otherwise.",
    "Intubation alone is not a reason to stay in bed [r3].",
    "Record highest mobility level every day so the whole team sees the trend."
  ],
  related: ["post-intensive-care-syndrome", "mechanical-ventilation-weaning", "sepsis", "delirium", "hospital-associated-deconditioning"],

  safety: {
    beforeTreatment: [
      "Read the day's plan, medical orders, diagnosis, restrictions (spine, weight bearing, sternal, open abdomen) and agree with the bedside nurse",
      "Artificial airway secure and position noted; enough oxygen for longer than the planned activity [r3]",
      "Consensus green-light respiratory values for mobilising ventilated adults: FiO2 below 0.6, SpO2 above 90% and respiratory rate below 30, with no other contraindication; if several are at the limit, get senior medical advice first [r3]",
      "Blood pressure, heart rate and rhythm, and vasopressor dose and trend. There is no agreed safe vasopressor dose: decide case by case with the ICU team, and be cautious with rising doses or poor perfusion [r3]",
      "Level of arousal, delirium, intracranial pressure concerns, seizures",
      "Lines, drains, dialysis catheters, haemoglobin and platelets, DVT/PE status and anticoagulation",
      "Use the full consensus traffic-light figures, not only the values above: the most cautious single item decides, and check the trend over the preceding hours as well as the current value [r3]",
      "On vasoactive drugs, a structured risk assessment from a later Delphi study can support the team decision; it is not a validated dose threshold [r18]",
      "Potassium, magnesium, phosphate and glucose: correct marked disturbance first, as it can cause weakness and arrhythmia (no consensus cut-offs; follow local policy)",
      "Neuromuscular blocker running or not fully worn off: no active exercise or strength testing, passive care only (clinical convention; follow local policy)"
    ],
    stopCriteria: [
      "SpO2 falling below the prescribed target (often 90%; some people with chronic carbon dioxide retention have a lower target) despite pacing and agreed oxygen changes, or marked rise in work of breathing or ventilator asynchrony: stop, return to a safe position, call nurse or doctor (clinical convention; follow local policy)",
      "New arrhythmia, chest pain, ischaemic changes, or large rise or fall in heart rate or blood pressure (for example mean arterial pressure below the prescribed target, often 65 mm Hg): stop and call the medical team (clinical convention; follow local policy)",
      "Displacement or loss of an airway, line or drain, or new bleeding: emergency call as local protocol (clinical convention; follow local policy)",
      "New agitation, drop in consciousness, syncope, or new focal signs: stop and escalate (clinical convention; follow local policy)",
      "Patient distress, severe pain or request to stop (clinical convention; follow local policy)"
    ],
    precautions: [
      "Usually defer active mobilisation with active myocardial ischaemia, active bleeding, unstable fracture or spine, uncontrolled raised intracranial pressure, uncontrolled seizures or escalating organ support (clinical convention; follow local policy)",
      "New, untreated deep vein thrombosis or pulmonary embolism: confirm anticoagulation and clearance before mobilising (clinical convention)",
      "Femoral venous, arterial and dialysis catheters are not in themselves a contraindication (few adverse events in a systematic review), but intra-aortic balloon pumps had more [r17]; agree femoral lines and ECMO cannulae with the team, check securement and name a person to protect them (clinical convention; follow local policy)",
      "Neuromuscular electrical stimulation: check contraindications first, such as a pacemaker or implanted defibrillator, known thrombosis under the electrodes or broken skin (clinical convention; follow local policy)",
      "Inspiratory muscle training: defer with instability, severe hypoxaemia, undrained pneumothorax or unstable chest wall injury (clinical convention; follow local policy)",
      "Protect the weak shoulder; never pull on a flaccid arm",
      "Follow infection-control precautions and clean shared equipment"
    ]
  },

  references: [
    { id: "r1", citation: "Vanhorebeek I, Latronico N, Van den Berghe G. ICU-acquired weakness. Intensive Care Med. 2020;46(4):637-653.", pmid: "32076765", doi: "10.1007/s00134-020-05944-4", type: "narrative-review", year: 2020 },
    { id: "r2", citation: "Hermans G, Van Mechelen H, Clerckx B, et al. Acute outcomes and 1-year mortality of intensive care unit-acquired weakness. A cohort study and propensity-matched analysis. Am J Respir Crit Care Med. 2014;190(4):410-420.", pmid: "24825371", doi: "10.1164/rccm.201312-2257OC", type: "cohort", year: 2014 },
    { id: "r3", citation: "Hodgson CL, Stiller K, Needham DM, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18(6):658.", pmid: "25475522", doi: "10.1186/s13054-014-0658-y", type: "consensus-statement", year: 2014 },
    { id: "r4", citation: "TEAM Study Investigators and the ANZICS Clinical Trials Group, Hodgson CL, Bailey M, et al. Early active mobilization during mechanical ventilation in the ICU. N Engl J Med. 2022;387(19):1747-1758.", pmid: "36286256", doi: "10.1056/NEJMoa2209083", type: "rct", year: 2022 },
    { id: "r5", citation: "Hermans G, De Jonghe B, Bruyninckx F, et al. Interventions for preventing critical illness polyneuropathy and critical illness myopathy. Cochrane Database Syst Rev. 2014;2014(1):CD006832.", pmid: "24477672", doi: "10.1002/14651858.CD006832.pub3", type: "systematic-review", year: 2014 },
    { id: "r6", citation: "Puthucheary ZA, Rawal J, McPhail M, et al. Acute skeletal muscle wasting in critical illness. JAMA. 2013;310(15):1591-1600.", pmid: "24108501", doi: "10.1001/jama.2013.278481", type: "cohort", year: 2013 },
    { id: "r7", citation: "Herridge MS, Tansey CM, Matté A, et al. Functional disability 5 years after acute respiratory distress syndrome. N Engl J Med. 2011;364(14):1293-1304.", pmid: "21470008", doi: "10.1056/NEJMoa1011802", type: "cohort", year: 2011 },
    { id: "r8", citation: "Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825-e873.", pmid: "30113379", doi: "10.1097/CCM.0000000000003299", type: "clinical-practice-guideline", year: 2018 },
    { id: "r9", citation: "Girard TD, Kress JP, Fuchs BD, et al. Efficacy and safety of a paired sedation and ventilator weaning protocol for mechanically ventilated patients in intensive care (Awakening and Breathing Controlled trial): a randomised controlled trial. Lancet. 2008;371(9607):126-134.", pmid: "18191684", doi: "10.1016/S0140-6736(08)60105-1", type: "rct", year: 2008 },
    { id: "r10", citation: "Schweickert WD, Pohlman MC, Pohlman AS, et al. Early physical and occupational therapy in mechanically ventilated, critically ill patients: a randomised controlled trial. Lancet. 2009;373(9678):1874-1882.", pmid: "19446324", doi: "10.1016/S0140-6736(09)60658-9", type: "rct", year: 2009 },
    { id: "r11", citation: "Schaller SJ, Anstey M, Blobner M, et al. Early, goal-directed mobilisation in the surgical intensive care unit: a randomised controlled trial. Lancet. 2016;388(10052):1377-1388.", pmid: "27707496", doi: "10.1016/S0140-6736(16)31637-3", type: "rct", year: 2016 },
    { id: "r12", citation: "Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2025;53(3):e711-e727.", pmid: "39982143", doi: "10.1097/CCM.0000000000006574", type: "clinical-practice-guideline", year: 2025 },
    { id: "r13", citation: "Morris PE, Berry MJ, Files DC, et al. Standardized rehabilitation and hospital length of stay among patients with acute respiratory failure: a randomized clinical trial. JAMA. 2016;315(24):2694-2702.", pmid: "27367766", doi: "10.1001/jama.2016.7201", type: "rct", year: 2016 },
    { id: "r14", citation: "Nakanishi N, Yoshihiro S, Kawamura Y, et al. Effect of neuromuscular electrical stimulation in patients with critical illness: an updated systematic review and meta-analysis of randomized controlled trials. Crit Care Med. 2023;51(10):1386-1396.", pmid: "37232695", doi: "10.1097/CCM.0000000000005941", type: "meta-analysis", year: 2023 },
    { id: "r15", citation: "Vorona S, Sabatini U, Al-Maqbali S, et al. Inspiratory muscle rehabilitation in critically ill adults. A systematic review and meta-analysis. Ann Am Thorac Soc. 2018;15(6):735-744.", pmid: "29584447", doi: "10.1513/AnnalsATS.201712-961OC", type: "meta-analysis", year: 2018 },
    { id: "r16", citation: "NICE-SUGAR Study Investigators, Finfer S, Chittock DR, et al. Intensive versus conventional glucose control in critically ill patients. N Engl J Med. 2009;360(13):1283-1297.", pmid: "19318384", doi: "10.1056/NEJMoa0810625", type: "rct", year: 2009 },
    { id: "r17", citation: "Caceres-Parra AV, Martini S, Medeiros AR, et al. Femoral catheter-related adverse events during physical rehabilitation of patients with critical illness: a systematic review. Nurs Crit Care. 2026;31(2):e70397.", pmid: "41693357", doi: "10.1111/nicc.70397", type: "systematic-review", year: 2026 },
    { id: "r18", citation: "Woodbridge HR, McCarthy CJ, Jones M, et al. Assessing the safety of physical rehabilitation in critically ill patients: a Delphi study. Crit Care. 2024;28(1):144.", pmid: "38689372", doi: "10.1186/s13054-024-04919-x", type: "consensus-statement", year: 2024 }
  ],

  animation: {
    title: "How weakness develops in intensive care",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "icu",
        actors: [{ id: "patient", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "bed-supine" },
          { t: 2.5, pose: "bed-supine" },
          { t: 4.2, pose: "bed-semi" },
          { t: 6.8, pose: "bed-semi" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "vent", type: "ventilator" }, { id: "mon", type: "monitor" }],
        highlights: [{ t: [2, 7], at: "thighR" }],
        captions: [
          { t: 0, text: "Critically ill, sedated and ventilated, the person barely moves for days." },
          { t: 2.5, text: "Muscles waste quickly, even though swelling can hide it." },
          { t: 4.4, text: "On waking, lifting an arm or leg against gravity may be too hard." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "thighR", captions: [{ t: 0, text: "Looking at the front of the thigh." }] },
      {
        type: "closeup", label: "Wasting muscle", duration: 9, scene: "thigh-anterior",
        actions: [
          { t: 0, do: "fade", target: "rfCentralTendon", to: 0, dur: 0.1 },
          { t: 0, do: "highlight", target: "rectusFemoris" },
          { t: 0.4, do: "label", target: "rectusFemoris", text: "Rectus femoris" },
          { t: 1.8, do: "atrophy", target: "rectusFemoris", amount: 0.85, dur: 2 },
          { t: 2.4, do: "atrophy", target: "vastusLateralis", amount: 0.8, dur: 2 },
          { t: 2.4, do: "atrophy", target: "vastusMedialis", amount: 0.8, dur: 2 },
          { t: 4.6, do: "label", target: "vastusLateralis", text: "Quadriceps wastes" },
          { t: 5.6, do: "irritate", target: "femoralNerve", at: 0.75 },
          { t: 5.8, do: "label", target: "femoralNerve", text: "Nerve may fail too" }
        ],
        captions: [
          { t: 0, text: "The quadriceps lifts the knee and helps you stand." },
          { t: 1.8, text: "In critical illness protein breakdown outpaces building, and fibres shrink." },
          { t: 5.6, text: "Nerves can be damaged as well, so signals to muscle weaken." }
        ]
      },
      {
        type: "micro", label: "Inside the fibre", duration: 10, tissue: "muscle-wasting",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "catabolism" }, { t: 3.4, stage: "necrosis" },
          { t: 5.2, stage: "atrophy" }, { t: 7.2, stage: "resistance-training" }, { t: 8.6, stage: "regrowth" }
        ],
        captions: [
          { t: 0, text: "Healthy fibres are packed with contractile proteins." },
          { t: 1.6, text: "Illness and unloading switch on protein breakdown." },
          { t: 3.4, text: "Some fibres are injured and die." },
          { t: 5.2, text: "Surviving fibres are thinner and weaker." },
          { t: 7.2, text: "Graded loading gives muscle a reason to rebuild." },
          { t: 8.6, text: "Regrowth takes months and may be incomplete." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H1" }
};
