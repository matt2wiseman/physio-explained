export default {
  id: "motor-neurone-disease",
  name: "Motor neurone disease (ALS)",
  shortName: "Motor neurone disease",
  aka: ["MND", "ALS", "amyotrophic lateral sclerosis", "Lou Gehrig's disease", "progressive bulbar palsy", "progressive muscular atrophy", "primary lateral sclerosis"],
  region: "nerve-muscle",
  tissues: ["nerve", "brain", "spinal-cord", "muscle"],
  onset: "gradual",
  mechanismType: ["neurodegenerative", "genetic"],
  populations: ["mostly middle-aged and older adults, incidence highest around 60–79 years", "a minority with familial or genetic disease"],
  sports: [],
  urgency: "urgent",
  summary: "A progressive, fatal loss of upper and lower motor neurones causing weakness, stiffness, and in time problems with speech, swallowing and breathing. Care aims to maintain function, comfort, breathing and quality of life.",
  keyFacts: [
    { label: "Incidence", value: "About 1.68 per 100,000 person-years (global, standardised); lifetime risk about 1 in 350" },
    { label: "Peak age", value: "About 60–79 years" },
    { label: "Survival", value: "Median about 2–4 years, with wide variation between people" },
    { label: "Key danger", value: "Respiratory failure and aspiration; monitor breathing, cough and swallow regularly" },
    { label: "Treatment", value: "Riluzole, multidisciplinary care, non-invasive ventilation, cough support, gastrostomy and symptom care" }
  ],
  overview: "Motor neurone disease (MND), most often amyotrophic lateral sclerosis (ALS), is a neurodegenerative disease that damages both upper and lower motor neurones [r1]. It usually starts in a limb or in the bulbar muscles that control speech and swallowing, and spreads to other regions, eventually affecting breathing [r1]. Cognitive or behavioural change is also common [r1].\n\nThere is no cure. Riluzole modestly prolongs survival [r1,r2], and coordinated multidisciplinary care, ventilation and nutritional support are central [r2]. The physiotherapist helps with movement, comfort, breathing and cough, equipment and safety, and adjusts goals as needs change. Plan ahead rather than waiting for a crisis.",

  epidemiology: {
    text: "The standardised global incidence is about 1.68 per 100,000 person-years, higher in populations of European descent, and the lifetime risk is about 1 in 350 [r1]. Incidence rises with age and is highest around 60–79 years [r1]. Cognitive or behavioural changes occur in about 35–50%, and about 15% meet criteria for frontotemporal dementia [r1].",
    riskFactors: {
      intrinsic: ["Increasing age [r1]", "Genetic variants such as C9orf72 expansions, SOD1, TARDBP and FUS [r1]"],
      extrinsic: ["Environmental exposures are being studied; none is established as a modifiable cause [r1]", "No proven prevention for sporadic disease"]
    }
  },

  mechanism: {
    summary: "Motor neurones in the brain and spinal cord degenerate progressively. Loss of upper motor neurones causes stiffness and brisk reflexes; loss of lower motor neurones causes weakness, wasting, cramps and fasciculation.",
    sequence: [
      "Disease begins in one region, often a hand, a foot or the speech muscles.",
      "Abnormal protein accumulates and motor neurones fail and die [r1].",
      "Surviving neurones sprout to adopt orphaned muscle fibres, hiding the loss for a while.",
      "Sprouting can no longer keep pace, so weakness and wasting become obvious.",
      "Weakness spreads to other regions, affecting walking, hand use, speech and swallowing.",
      "Breathing and cough muscles weaken, leading to respiratory failure."
    ],
    variants: [
      { name: "Limb (spinal) onset ALS", description: "Weakness starts in an arm or leg [r1]." },
      { name: "Bulbar onset ALS", description: "Speech or swallowing change comes first [r1]." },
      { name: "Respiratory onset", description: "Less common; breathlessness or orthopnoea first [r1]." },
      { name: "Progressive muscular atrophy and primary lateral sclerosis", description: "Mainly lower or mainly upper motor neurone forms, on a spectrum with ALS [r1]." },
      { name: "Flail arm and flail leg variants", description: "Weakness stays mainly in one pair of limbs for longer [r1]." }
    ]
  },

  anatomy: {
    text: "Upper motor neurones run from the motor cortex through the brainstem and the corticospinal tracts of the spinal cord. They connect with lower motor neurones in the brainstem nuclei and the anterior horns of the cord, whose axons travel to skeletal muscle and end at neuromuscular junctions. Each lower motor neurone and the fibres it supplies form a motor unit. Eye movement and sphincter neurones are often spared until late.",
    structures: [
      { name: "Motor cortex and corticospinal tracts", role: "Plan and transmit voluntary movement and modulate tone and reflexes." },
      { name: "Brainstem motor nuclei", role: "Control the face, tongue, swallowing and voice." },
      { name: "Anterior horn cells", role: "Final output to limb and trunk muscles." },
      { name: "Phrenic motor neurones (C3–C5)", role: "Drive the diaphragm." },
      { name: "Abdominal and intercostal motor neurones", role: "Power an effective cough." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Aggregates of TDP-43 protein are found in about 97% of cases [r1]. Several processes contribute, including disordered RNA handling, failed protein clearance, transport defects and mitochondrial dysfunction [r1]. Degeneration can spread along connected networks [r1].\n\nIn muscle, loss of nerve supply causes atrophy. Reinnervation from surviving neurones enlarges motor units, so strength can look near normal until many neurones are lost (general neurophysiology).",
    structures: [
      { name: "Upper motor neurones", effect: "Spasticity, brisk reflexes, slow clumsy movement and pseudobulbar affect." },
      { name: "Lower motor neurones", effect: "Weakness, wasting, fasciculation and cramps." },
      { name: "Frontal and temporal networks", effect: "Executive, language or behaviour change [r1]." },
      { name: "Bulbar system", effect: "Dysarthria, dysphagia, drooling and aspiration risk." }
    ],
    muscles: [
      { name: "Hand, forearm and shoulder", effect: "Loss of grip and reach; painful or unstable shoulder." },
      { name: "Ankle dorsiflexors and proximal legs", effect: "Foot drop, falls, difficulty rising." },
      { name: "Neck extensors", effect: "Head drop and neck pain." },
      { name: "Diaphragm, abdominals and intercostals", effect: "Orthopnoea, hypoventilation and weak cough." }
    ],
    cellular: [
      { phase: "Protein handling failure", timing: "Before and throughout symptoms", description: "Misfolded TDP-43 and other proteins accumulate [r1]." },
      { phase: "Denervation and compensatory sprouting", timing: "Early disease", description: "Surviving neurones take over fibres (general neurophysiology)." },
      { phase: "Motor unit loss", timing: "Progressive", description: "Atrophy and weakness as reserve runs out." },
      { phase: "Spread", timing: "Months to years", description: "Further regions become involved [r1]." }
    ],
    systems: [
      { system: "Respiratory", effect: "Weak inspiratory and cough muscles cause sleep hypoventilation, chest infection and respiratory failure." },
      { system: "Nutrition", effect: "Dysphagia and weight loss; early gastrostomy discussion is advised [r2]." },
      { system: "Cognitive and emotional", effect: "Cognitive change, apathy, anxiety, depression and emotional lability [r1,r2]." },
      { system: "Musculoskeletal and skin", effect: "Contracture, pain from immobility, shoulder subluxation and pressure risk." },
      { system: "Vascular", effect: "Immobility raises thrombosis risk, which the guideline asks teams to consider [r2]." }
    ]
  },

  grading: {
    system: "King's clinical staging (summary as commonly used; clinical convention)",
    grades: [
      { grade: "Stage 1", description: "One body region involved." },
      { grade: "Stage 2", description: "Two regions involved." },
      { grade: "Stage 3", description: "Three regions involved." },
      { grade: "Stage 4", description: "Needs gastrostomy or ventilatory support." }
    ]
  },

  timeframes: {
    noDays: true,
    summary: "Progression is continuous and varies greatly; median survival is about 2–4 years [r1]. The stages below overlap and come at different times for everyone.",
    healing: [
      { phase: "Diagnosis and planning", startDay: 0, endDay: 180, description: "Baseline function and breathing, riluzole and team set-up." },
      { phase: "Maintaining independence", startDay: 90, endDay: 540, description: "Exercise within tolerance, aids, falls prevention." },
      { phase: "Increasing support", startDay: 360, endDay: 1080, description: "Ventilation, cough support, nutrition and mobility equipment." },
      { phase: "Advanced and end-of-life care", startDay: 720, endDay: 1460, description: "Comfort, positioning, carer support and advance care planning." }
    ],
    milestones: [
      { label: "Baseline respiratory and function review", day: 14, note: "Clinical convention" },
      { label: "Regular multidisciplinary review", day: 90, note: "Every 2–3 months is a common clinical convention" },
      { label: "Advance care planning revisited", day: 180, note: "Early and repeated, at the person's pace (clinical convention)" }
    ],
    returnToSport: "Recovery is not expected. Goals are participation, comfort and safety; review driving early and follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Dropping objects, tripping or difficulty with buttons", "Slurred speech or coughing when drinking", "Cramps and twitching", "Fatigue, poor sleep or morning headache", "Breathlessness lying flat"],
    signs: ["Mixed upper and lower motor neurone signs", "Wasting and fasciculation including the tongue", "Brisk reflexes in wasted limbs", "Sensation usually normal", "Weak cough, paradoxical breathing"]
  },

  assessment: {
    subjective: [
      "What matters most to the person and family now.",
      "Falls, tasks that have become hard, pain and cramps.",
      "Sleep, orthopnoea, morning headache and daytime sleepiness.",
      "Choking, weight loss and chest infections.",
      "Advance care wishes and who is involved in care."
    ],
    observation: ["Breathing pattern lying and sitting, speech in phrases.", "Head and trunk posture.", "Wasting, fasciculation and shoulder position.", "Skin and seating."],
    palpation: ["Chest expansion and abdominal motion.", "Shoulder subluxation and tenderness.", "Muscle stiffness and spasm."],
    rangeOfMotion: ["Shoulders, hands, hips, knees and ankles; note pain and contracture.", "Neck range with care if head drop."],
    strength: ["MRC grades in key muscles, avoiding repeated maximal testing that fatigues (clinical convention).", "Neck, trunk and respiratory function."],
    neuro: ["Tone, reflexes and plantar responses.", "Bulbar function with speech pathology.", "Cognition and behaviour, for example with the Edinburgh Cognitive and Behavioural ALS Screen [r1]."],
    functional: ["Transfers, walking and stairs.", "Hand tasks and self-care.", "ALSFRS-R with the multidisciplinary team."],
    specialTests: [
      { name: "Forced vital capacity (sitting and supine)", purpose: "Track respiratory weakness", procedure: "Spirometry with a mask if lip seal is poor.", positive: "A fall from baseline, or lower supine than sitting values, suggests diaphragm weakness and needs respiratory referral (clinical convention).", refs: [] },
      { name: "Maximal inspiratory pressure", purpose: "Detect inspiratory weakness", procedure: "Mouth or sniff nasal pressure.", positive: "Orthopnoea with MIP below 60% predicted, or symptomatic hypercapnia, were the trial criteria for starting non-invasive ventilation [r3].", refs: ["r3"] },
      { name: "Peak cough flow", purpose: "Judge need for cough support", procedure: "Peak flow meter through a mask while coughing.", positive: "Below about 270 L/min is a common threshold to start cough augmentation (clinical convention; follow local policy).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "ALSFRS-R", use: "Function and progression; used by the multidisciplinary team [r2]." },
      { name: "Forced vital capacity, MIP, MEP and peak cough flow", use: "Respiratory trend." },
      { name: "Weight and swallowing review", use: "Nutrition and aspiration risk [r2]." },
      { name: "Fatigue and quality of life measures", use: "Guide the load of therapy and priorities." }
    ],
    imaging: [
      { modality: "Electromyography and nerve conduction", indication: "Diagnosis", findings: "Widespread denervation and reinnervation with preserved sensory responses." },
      { modality: "MRI brain and spine", indication: "Exclude mimics such as cord compression", findings: "No compressive cause." },
      { modality: "Blood gases, overnight oximetry and capnography", indication: "Suspected hypoventilation", findings: "Night-time or daytime carbon dioxide retention." }
    ]
  },

  differentials: [
    { name: "Degenerative cervical myelopathy", id: "degenerative-cervical-myelopathy", distinguishing: "Sensory change, neck pain and MRI compression; no bulbar signs." },
    { name: "CIDP and multifocal motor neuropathy", id: "cidp", distinguishing: "Conduction block on testing, no upper motor neurone signs, treatable." },
    { name: "Myasthenia gravis", id: "myasthenia-gravis", distinguishing: "Fluctuating fatigable weakness, ocular signs, no wasting or brisk reflexes." },
    { name: "Spinal muscular atrophy", id: "spinal-muscular-atrophy", distinguishing: "Genetic, lower motor neurone only, usually slower." },
    { name: "Post-polio syndrome", id: "post-polio-syndrome", distinguishing: "History of polio and slow change." }
  ],
  redFlags: [
    "New or worse breathlessness, orthopnoea, confusion or drowsiness: urgent medical or respiratory review; call an ambulance if severe.",
    "Choking, fever or new crackles: possible aspiration pneumonia; same-day medical review.",
    "Secretions that cannot be cleared despite cough support: call an ambulance and follow the person's advance care plan.",
    "A sensory level, severe spinal pain or new bladder dysfunction: consider another diagnosis; urgent review.",
    "Swollen painful calf or sudden chest pain: possible thrombosis; emergency review."
  ],

  management: {
    principles: "Care is delivered by a coordinated multidisciplinary team, with anticipatory planning for breathing, nutrition, communication, mobility and end of life [r2]. Raise advance care planning early, especially if speech or cognition is likely to worsen, and revisit it when breathing changes or when gastrostomy or ventilation is being considered [r2]. Assess cognition and capacity when treatment decisions are made [r2]. Intensity of activity is set by fatigue and next-day recovery.",
    medical: [
      { name: "Riluzole", description: "The European guideline advises offering it to all people with ALS from diagnosis, lifelong [r2]. Its effect on survival is modest, a few months [r1]. Ask about dizziness and fatigue.", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r2"] },
      { name: "Non-invasive ventilation", description: "Offer to all with symptoms, signs or tests showing respiratory insufficiency, including with bulbar weakness where possible [r2]. In a trial it improved quality of life and, without severe bulbar dysfunction, gave a median survival benefit of 205 days; with poor bulbar function it helped some symptoms but showed no survival benefit [r3].", evidence: "limited", recommendation: "recommended", refs: ["r2", "r3"] },
      { name: "Gastrostomy and nutrition support", description: "Discuss early and repeatedly, weighing swallowing, weight loss, breathing and choking risk. Explain the benefits of early placement and the risks of leaving it late; if there is respiratory insufficiency, start non-invasive ventilation first and place the tube on it. Refer without delay once chosen [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Medicines for cramps, spasticity, saliva and breathlessness", description: "Options for cramps and spasticity, and opioids or benzodiazepines for breathlessness when ventilation is not working or not wanted [r2]. Watch for sedation and weakness.", evidence: "limited", recommendation: "consider", refs: ["r2"] },
      { name: "Tofersen for SOD1 disease", description: "For people with a pathogenic SOD1 variant only; the European guideline advises offering it first line [r2]. In its trial it lowered biomarkers but did not improve clinical end points at 28 weeks; open-label follow-up suggested a possible benefit of an earlier start [r4]. Given by lumbar puncture; availability and funding vary.", evidence: "limited", recommendation: "recommended", refs: ["r2", "r4"] }
    ],
    physio: [
      { name: "Range of motion, stretching and positioning programme", description: "Consider a programme to keep joint range, prevent contractures, reduce stiffness and discomfort and support function, involving willing carers [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Moderate aerobic and resistance exercise in early disease", description: "Trials are small. A Cochrane review of two trials could not determine benefit or harm, although function scores favoured exercise [r5]. A 6-month trial found resistance, endurance and range exercise tolerated without faster progression [r6]. A 12-week trial in 32 ambulatory people found combined training preserved function better than stretching [r7].", evidence: "limited", recommendation: "consider", refs: ["r5", "r6", "r7"] },
      { name: "Cough augmentation", description: "Offer to people who cannot cough effectively: breath stacking and manual assisted cough first, then assisted breath stacking with a lung volume recruitment bag, then a mechanical cough assist [r2]. Manual assistance raised cough flow by about 11–13% and mechanical insufflation-exsufflation by 26–28% in one physiological study [r8].", evidence: "limited", recommendation: "recommended", refs: ["r2", "r8"] },
      { name: "Expiratory (and inspiratory) muscle training in early disease", description: "A trial in 45 people found 12 weeks of training raised expiratory but not inspiratory pressure [r9]. A meta-analysis found no clear overall benefit on lung capacity or function [r10], and a Cochrane review found no clear clinical meaning [r11].", evidence: "conflicting", recommendation: "consider", refs: ["r9", "r10", "r11"] },
      { name: "Aids, orthoses, seating and transfer training", description: "Ankle-foot orthoses, neck collars for head drop, walking aids, hoists and wheelchairs ordered ahead of need.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Spasticity management with physiotherapy", description: "Non-drug approaches, including physical therapy, can be considered [r2].", evidence: "expert-opinion", recommendation: "consider", refs: ["r2"] },
      { name: "Exhaustive or eccentric-heavy strengthening", description: "Avoid work that leaves weakness, cramps or fatigue lasting into the next day (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Gentle regular activity is usually fine; stop before exhaustion and watch how you feel the next day.",
      "Learn cough and breathing techniques before you need them.",
      "Report new breathlessness lying flat, morning headaches or choking promptly.",
      "Order equipment early and tell the team what matters most to you."
    ]
  },

  rehab: {
    overview: "Stages follow need, not healing. Reassess at each visit and adjust for weakness, breathing and fatigue. Doses are clinical conventions; do not push to failure.",
    stages: [
      {
        name: "Early: maintain fitness and function",
        timeframe: "Ambulant, with good breathing",
        goals: ["Keep strength, range and fitness", "Plan breathing and cough care", "Prevent falls"],
        precautions: ["Stop before exhaustion", "Exercise muscles that still move well against gravity; rest very weak ones (clinical convention)"],
        exercises: [
          { name: "Static cycle or walking", dosage: "10–20 minutes, 2–3 times weekly, light to moderate (RPE 3–4 of 10)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sit-to-stand", dosage: "1–2 × 8–10 reps, 2–3 times weekly", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Light resistance for stronger muscles", dosage: "1–2 × 8–12 reps at submaximal load, 2–3 times weekly", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Stretching", dosage: "3 × 30 s for calves, hamstrings, chest and hands, daily", figure: { pose: "long-sit", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Recovers by the next day", "Change in function or breathing triggers move to the next stage"]
      },
      {
        name: "Mobility and cough support",
        timeframe: "Weakness affecting daily tasks or cough",
        goals: ["Safe transfers and walking", "Effective secretion clearance", "Comfortable joints"],
        precautions: ["Check breathing lying flat before supine work", "Support weak shoulders"],
        exercises: [
          { name: "Breath stacking with manual assisted cough", dosage: "3–5 stacked breaths then cough, 3–5 cycles, daily and when congested", cues: "Practise with the carer; stop if dizzy or chest pain.", figure: { pose: "ex-splint-cough", view: "lateral" } },
          { name: "Supported walking", dosage: "Short distances with frame or stick, several times daily", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Active-assisted range of motion", dosage: "5–10 reps per joint, daily", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Transfer practice with equipment", dosage: "A few quality repetitions, as needed", figure: { pose: "sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Carers confident with techniques", "Need for wheelchair, hoist or ventilation identified early"]
      },
      {
        name: "Advanced: comfort and care support",
        timeframe: "Largely dependent, often ventilated or with gastrostomy",
        goals: ["Comfort and skin protection", "Clear airway", "Dignity, communication and carer safety"],
        precautions: ["Follow the advance care plan", "Keep head up for bulbar weakness", "Use a hoist rather than manual lifting"],
        exercises: [
          { name: "Passive range of motion", dosage: "5 slow reps per joint, daily", figure: { pose: "bed-supine", view: "lateral", props: ["hospital-bed"] } },
          { name: "Positioning and turning", dosage: "About every 2–4 hours, adjusted to comfort and skin", figure: { pose: "bed-side", view: "lateral", props: ["hospital-bed", "pillow"] } },
          { name: "Cough assist or suction with trained carers", dosage: "When secretions require", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Supported sitting and seating review", dosage: "As tolerated daily", figure: { pose: "wheelchair-sit", view: "lateral", props: ["wheelchair"] } }
        ],
        progressionCriteria: ["Comfort and skin checked daily", "Plan reviewed when needs change"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Activity matches breathing, strength and falls risk", "Adapted options and support in place", "Person wishes to continue"],
    tests: ["ALSFRS-R", "Forced vital capacity", "Falls review"]
  },
  prognosis: "ALS is progressive and fatal. Median survival is about 2–4 years with wide variation [r1]. Bulbar onset and C9orf72 expansions are linked to cognitive impairment, and some studies link C9orf72 to shorter survival [r1]. Multidisciplinary care and non-invasive ventilation can improve survival and quality of life [r1,r3].",
  prevention: ["No proven prevention", "Prevent complications: falls, aspiration, chest infection, contracture, pressure injury"],
  clinicalPearls: [
    "Orthopnoea and morning headache can be the first clue to diaphragm weakness.",
    "Poor lip seal in bulbar weakness gives falsely low spirometry; use a mask.",
    "Cramps and fatigue the next day mean the dose was too high.",
    "Ask early about cognition and behaviour; it changes how you teach and plan [r1].",
    "Order wheelchairs and hoists before they are needed, as delivery takes time."
  ],
  related: ["cidp", "myasthenia-gravis", "spinal-muscular-atrophy", "degenerative-cervical-myelopathy", "guillain-barre-syndrome"],

  safety: {
    beforeTreatment: [
      "Latest respiratory tests, ventilator use and hours, and any recent chest infection.",
      "Swallow status, feeding route, recent choking and the agreed suction plan.",
      "Falls, skin, pain, shoulder status and equipment in place.",
      "Advance care plan and resuscitation status; cognition and who consents [r2]."
    ],
    stopCriteria: [
      "Breathlessness that does not settle with rest, new cyanosis, confusion or drowsiness: stop, sit upright, apply prescribed ventilation and call for urgent help (clinical convention; follow local policy and the care plan).",
      "Choking or uncleared secretions: stop, use the cough and suction plan and call emergency services if not resolved (clinical convention).",
      "Chest pain, dizziness or haemoptysis during cough augmentation: stop and seek medical review (clinical convention).",
      "Cramps, lasting fatigue or new weakness after a session: reduce the dose (clinical convention)."
    ],
    precautions: [
      "Oxygen alone does not treat weak breathing muscles and can worsen carbon dioxide retention; ventilation support is needed. For neuromuscular disease a target SpO2 of 88–92% is advised until blood gases are available; follow the prescribed target and the care plan [r13].",
      "A normal SpO2 does not exclude hypoventilation or a weak cough (clinical convention).",
      "Check before mechanical insufflation-exsufflation for untreated pneumothorax, recent chest, upper airway or abdominal surgery, haemoptysis or haemodynamic instability (clinical convention; follow local policy).",
      "Bulbar weakness can make mechanical cough assist close the upper airway or cause distress; adjust settings with a specialist [r12].",
      "Lying flat may be unsafe with diaphragm weakness; keep the head raised (clinical convention).",
      "Support flaccid shoulders and never lift under the arms."
    ]
  },

  references: [
    { id: "r1", citation: "Feldman EL, Goutman SA, Petri S, et al. Amyotrophic lateral sclerosis. Lancet. 2022;400(10360):1363-1380.", pmid: "36116464", doi: "10.1016/S0140-6736(22)01272-7", type: "narrative-review", year: 2022 },
    { id: "r2", citation: "Van Damme P, Al-Chalabi A, Andersen PM, et al. European Academy of Neurology (EAN) guideline on the management of amyotrophic lateral sclerosis in collaboration with European Reference Network for Neuromuscular Diseases (ERN EURO-NMD). Eur J Neurol. 2024;31(6):e16264.", pmid: "38470068", doi: "10.1111/ene.16264", type: "clinical-practice-guideline", year: 2024 },
    { id: "r3", citation: "Bourke SC, Tomlinson M, Williams TL, et al. Effects of non-invasive ventilation on survival and quality of life in patients with amyotrophic lateral sclerosis: a randomised controlled trial. Lancet Neurol. 2006;5(2):140-147.", pmid: "16426990", doi: "10.1016/S1474-4422(05)70326-4", type: "rct", year: 2006 },
    { id: "r4", citation: "Miller TM, Cudkowicz ME, Genge A, et al. Trial of antisense oligonucleotide tofersen for SOD1 ALS. N Engl J Med. 2022;387(12):1099-1110.", pmid: "36129998", doi: "10.1056/NEJMoa2204705", type: "rct", year: 2022 },
    { id: "r5", citation: "Dal Bello-Haas V, Florence JM. Therapeutic exercise for people with amyotrophic lateral sclerosis or motor neuron disease. Cochrane Database Syst Rev. 2013;2013(5):CD005229.", pmid: "23728653", doi: "10.1002/14651858.CD005229.pub3", type: "systematic-review", year: 2013 },
    { id: "r6", citation: "Clawson LL, Cudkowicz M, Krivickas L, et al. A randomized controlled trial of resistance and endurance exercise in amyotrophic lateral sclerosis. Amyotroph Lateral Scler Frontotemporal Degener. 2018;19(3-4):250-258.", pmid: "29191052", doi: "10.1080/21678421.2017.1404108", type: "rct", year: 2018 },
    { id: "r7", citation: "Kalron A, Mahameed I, Weiss I, et al. Effects of a 12-week combined aerobic and strength training program in ambulatory patients with amyotrophic lateral sclerosis: a randomized controlled trial. J Neurol. 2021;268(5):1857-1866.", pmid: "33388929", doi: "10.1007/s00415-020-10354-z", type: "rct", year: 2021 },
    { id: "r8", citation: "Mustfa N, Aiello M, Lyall RA, et al. Cough augmentation in amyotrophic lateral sclerosis. Neurology. 2003;61(9):1285-1287.", pmid: "14610141", doi: "10.1212/01.wnl.0000092018.56823.02", type: "cohort", year: 2003 },
    { id: "r9", citation: "Plowman EK, Gray LT, Chapin J, et al. Respiratory strength training in amyotrophic lateral sclerosis: a double-blind, randomized, multicenter, sham-controlled trial. Neurology. 2023;100(15):e1634-e1642.", pmid: "36805435", doi: "10.1212/WNL.0000000000206830", type: "rct", year: 2023 },
    { id: "r10", citation: "Mendes Araújo L, Chianca T, Persaud C, et al. Respiratory strength training for patients with amyotrophic lateral sclerosis: a meta-analysis of randomized controlled trials. Respir Med. 2026;251:108560.", pmid: "41354105", doi: "10.1016/j.rmed.2025.108560", type: "meta-analysis", year: 2026 },
    { id: "r11", citation: "Silva IS, Pedrosa R, Azevedo IG, et al. Respiratory muscle training in children and adults with neuromuscular disease. Cochrane Database Syst Rev. 2019;9(9):CD011711.", pmid: "31487757", doi: "10.1002/14651858.CD011711.pub2", type: "systematic-review", year: 2019 },
    { id: "r12", citation: "Andersen T, Fondenes O, Røksund OD, et al. From bedside to bench - in vivo and in vitro evaluation of mechanically assisted cough treatment in a patient with bulbar amyotrophic lateral sclerosis. Respir Med Case Rep. 2022;37:101649.", pmid: "35480384", doi: "10.1016/j.rmcr.2022.101649", type: "other", year: 2022 },
    { id: "r13", citation: "O'Driscoll BR, Howard LS, Earis J, et al. British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings. BMJ Open Respir Res. 2017;4(1):e000170.", pmid: "28883921", doi: "10.1136/bmjresp-2016-000170", type: "clinical-practice-guideline", year: 2017 }
  ],

  animation: {
    title: "How motor neurone disease develops",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "person", pose: "walk-heel-strike", root: { x: 15 } },
          { t: 2, actor: "person", pose: "foot-drop-walk", root: { x: 30 } },
          { t: 4, actor: "person", pose: "stick-walk", root: { x: 45 } },
          { t: 5.5, actor: "person", pose: "sit", root: { x: 0 } },
          { t: 7, actor: "person", pose: "sit", joints: { neck: 30, trunk: 16 } }
        ],
        props: [{ id: "chair", type: "chair" }, { id: "stick", type: "walking-stick" }],
        highlights: [{ t: [0.8, 3.5], at: "handR" }, { t: [2, 7], at: "footR" }, { t: [5.5, 7], at: "chest" }],
        captions: [
          { t: 0, text: "It often starts quietly in one hand, one foot or the voice." },
          { t: 2, text: "Over months, tripping and clumsiness spread." },
          { t: 4, text: "Walking needs support as more muscles weaken." },
          { t: 5.5, text: "Later the neck and breathing muscles tire, so support must be planned early." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "neck", captions: [{ t: 0, text: "Zooming in to the spinal cord in the neck." }] },
      {
        type: "closeup", label: "Motor neurones", duration: 9, scene: "spinal-cord",
        actions: [
          { t: 0, do: "highlight", target: "corticospinalTract" },
          { t: 0.2, do: "camera", at: "cordCentre", zoom: 1.5, dur: 1.2 },
          { t: 0.3, do: "label", target: "corticospinalTract", at: "corticospinalLeft", text: "Upper motor neurone path" },
          { t: 1.8, do: "label", target: "anteriorHorn", at: "anteriorHornRight", text: "Lower motor neurone cells" },
          { t: 3.4, do: "degenerate", target: "corticospinalTract" },
          { t: 3.4, do: "label", target: "corticospinalTract", at: "corticospinalLeft", text: "Stiffness, brisk reflexes" },
          { t: 5.4, do: "atrophy", target: "anteriorHorn", amount: 0.8 },
          { t: 5.4, do: "label", target: "anteriorHorn", at: "anteriorHornRight", text: "Weakness and wasting" },
          { t: 7.0, do: "camera", zoom: 1, dur: 1 },
          { t: 7.2, do: "degenerate", target: "ventralRoot" }
        ],
        captions: [
          { t: 0, text: "Upper motor neurones carry commands down from the brain." },
          { t: 1.8, text: "Lower motor neurones in the front of the cord drive the muscles." },
          { t: 3.4, text: "In ALS the upper neurones degenerate, causing stiffness." },
          { t: 5.4, text: "The lower neurones die too, causing weakness, wasting and twitching." },
          { t: 7.2, text: "Sensory pathways are usually spared." }
        ]
      },
      {
        type: "micro", label: "Muscle supply", duration: 9, tissue: "neuromuscular-junction",
        stages: [{ t: 0, stage: "healthy" }, { t: 2.2, stage: "denervation" }, { t: 4.6, stage: "fibre-atrophy" }, { t: 6.8, stage: "reinnervation" }],
        captions: [
          { t: 0, text: "Each nerve ending signals its muscle fibre to contract." },
          { t: 2.2, text: "As the motor neurone fails, the ending withdraws." },
          { t: 4.6, text: "Without a nerve supply the fibre shrinks." },
          { t: 6.8, text: "Surviving nerves sprout to adopt fibres for a time, so avoid exhausting them." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N10" }
};
