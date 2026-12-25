export default {
  id: "guillain-barre-syndrome",
  name: "Guillain–Barré syndrome",
  shortName: "Guillain–Barré",
  aka: ["GBS", "acute inflammatory demyelinating polyradiculoneuropathy", "AIDP", "acute polyradiculoneuropathy", "AMAN", "Miller Fisher syndrome", "acute flaccid paralysis"],
  region: "nerve-muscle",
  tissues: ["nerve", "immune"],
  onset: "acute",
  mechanismType: ["autoimmune", "infective"],
  populations: ["any age, with incidence rising with age", "men slightly more often than women", "people with a recent respiratory or gastrointestinal infection"],
  sports: [],
  urgency: "emergency",
  summary: "An immune attack on peripheral nerves and nerve roots causing rapidly progressive, fairly symmetrical weakness. Breathing, swallowing and blood pressure can fail, so early admission and monitoring matter.",
  keyFacts: [
    { label: "Incidence", value: "About 1–2 per 100,000 person-years worldwide" },
    { label: "Course", value: "Weakness progresses over days to 4 weeks (usually under 2), then plateaus, then recovers" },
    { label: "Key danger", value: "Respiratory failure affects 20–30%; serial vital capacity and cough and swallow checks are essential" },
    { label: "Treatment", value: "Intravenous immunoglobulin or plasma exchange, plus supportive care and rehabilitation" },
    { label: "Typical recovery", value: "About 60–80% walk independently 6 months after onset; fatigue and pain can last years" }
  ],
  overview: "Guillain–Barré syndrome (GBS) is an inflammatory disease of the peripheral nerves and nerve roots, usually triggered by an infection, and the most common cause of acute flaccid paralysis [r1]. Weakness starts over days, often in the legs, spreads to the arms and sometimes the face, throat and breathing muscles, and reflexes become reduced or absent [r1]. About 20–30% of people develop respiratory failure [r2].\n\nGBS is usually monophasic: a progressive phase, a plateau lasting days to months, then recovery [r1]. Physiotherapy starts in intensive care or on the ward with breathing, positioning and protection of paralysed limbs, and continues for months with graded activity. Recovery is often good, but fatigue, pain and weakness can persist [r1].",

  epidemiology: {
    text: "The global incidence is about 1–2 per 100,000 person-years; it is more common in males and rises with age, although any age can be affected [r1]. A review estimated about 100,000 new cases worldwide each year [r2]. About two-thirds of people report symptoms of an infection in the preceding 6 weeks, and Campylobacter jejuni, cytomegalovirus, hepatitis E virus, Mycoplasma pneumoniae, Epstein–Barr virus and Zika virus have been associated in case–control studies [r1]. Incidence can rise during infectious outbreaks [r1].",
    riskFactors: {
      intrinsic: ["Increasing age [r1]", "Male sex [r1]"],
      extrinsic: ["Recent infection, including Campylobacter jejuni gastroenteritis (partly modifiable through food hygiene) [r1]", "Outbreaks of triggering infections such as Zika virus [r1]"]
    }
  },

  mechanism: {
    summary: "An aberrant immune response, usually after an infection, damages peripheral nerves and roots [r1]. Demyelinating or axonal injury slows or blocks conduction, producing flaccid, fairly symmetrical weakness with sensory change and lost reflexes [r1].",
    sequence: [
      "A respiratory or gastrointestinal infection, often settled by the time weakness starts.",
      "Immune responses directed at components of nerve begin to damage myelin or axons.",
      "Tingling, pain or weakness begin, often in the feet and legs.",
      "Weakness spreads upwards over days, with reduced or absent reflexes.",
      "In some people the facial, swallowing and breathing muscles and the autonomic nerves are involved.",
      "A plateau follows, then recovery as remyelination and regeneration proceed."
    ],
    variants: [
      { name: "Acute inflammatory demyelinating polyradiculoneuropathy (AIDP)", description: "Demyelinating subtype identified on nerve conduction studies [r1]." },
      { name: "Axonal subtypes (AMAN, AMSAN)", description: "Primary axonal injury, motor or motor and sensory. Axonal features are linked to longer mechanical ventilation [r1]." },
      { name: "Miller Fisher syndrome", description: "A variant involving the eye movements and balance, associated with anti-GQ1b antibodies [r3]." },
      { name: "Paraparetic, pure motor and other variants", description: "Weakness may stay mainly in the legs, or sensory signs may be absent [r1]." }
    ]
  },

  anatomy: {
    text: "Motor neurone cell bodies sit in the anterior horn of the spinal cord. Their axons leave through ventral roots, join sensory fibres from the dorsal roots and travel as peripheral nerves. Schwann cells wrap the larger axons in myelin, which lets the impulse jump between nodes of Ranvier and travel quickly. Autonomic fibres controlling heart rate, blood pressure, bowel and bladder run in the same nerves.",
    structures: [
      { name: "Nerve roots", role: "Carry motor output and sensory input in and out of the spinal cord." },
      { name: "Myelin and nodes of Ranvier", role: "Allow fast saltatory conduction." },
      { name: "Axon", role: "The conducting core; if it degenerates it must regrow." },
      { name: "Cranial nerves", role: "Control the face, eyes, swallowing and voice." },
      { name: "Phrenic and intercostal nerves", role: "Drive the diaphragm and chest wall." },
      { name: "Autonomic fibres", role: "Regulate blood pressure, heart rate, sweating, bowel and bladder." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Affected nerves and roots show complement activation, macrophage infiltration and oedema [r1]. In a subgroup of people, serum antibodies target gangliosides, which are dense in the axolemma and other nerve components [r1]. Damage may mainly strip myelin (demyelination) or injure the axon itself [r1].\n\nConduction block causes weakness quickly and can reverse as myelin is repaired. Where axons degenerate, recovery depends on regrowth and sprouting and is slower and often less complete (general nerve biology).",
    structures: [
      { name: "Motor roots and nerves", effect: "Conduction slows or blocks: flaccid weakness and lost reflexes [r1]." },
      { name: "Sensory fibres", effect: "Paraesthesia, sensory loss, ataxia and pain [r1]." },
      { name: "Cranial nerves", effect: "Facial weakness, swallowing difficulty and eye movement problems [r1]." },
      { name: "Autonomic fibres", effect: "Arrhythmias, unstable blood pressure or heart rate, bowel and bladder dysfunction [r1]." }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Flaccid weakness that may reach tetraplegia; wasting if axons are lost or immobility is long." },
      { name: "Diaphragm, intercostals and abdominals", effect: "Falling vital capacity and a weak cough, which can progress to ventilatory failure [r1,r4]." },
      { name: "Bulbar muscles", effect: "Unsafe swallow and reduced airway protection [r1]." },
      { name: "Facial muscles", effect: "Incomplete eye closure with a risk of corneal ulceration [r1]." }
    ],
    cellular: [
      { phase: "Immune triggering", timing: "Days to weeks before weakness", description: "Infection provokes an immune response that cross-reacts with nerve in some people [r1]." },
      { phase: "Acute inflammation", timing: "Progressive phase, up to about 4 weeks", description: "Antibody and complement deposition, macrophages and oedema damage myelin or axons [r1]." },
      { phase: "Plateau", timing: "Days to months", description: "Active damage settles; deficits are stable [r1]." },
      { phase: "Repair", timing: "Weeks to years", description: "Schwann cells remyelinate; damaged axons regrow and surviving units sprout (general nerve biology)." }
    ],
    systems: [
      { system: "Nervous", effect: "Neuropathic and muscular pain, sensory loss and fatigue that can outlast motor recovery [r1]." },
      { system: "Respiratory", effect: "Ventilatory failure, retained secretions and aspiration pneumonia [r1]." },
      { system: "Cardiovascular", effect: "Dysautonomia contributes to mortality, and immobility adds a risk of deep vein thrombosis [r1]." },
      { system: "Skin and musculoskeletal", effect: "Pressure injuries, contractures, ossification and pressure palsies in weak limbs [r1]." },
      { system: "Psychological", effect: "Anxiety, depression, hallucinations and distress, particularly in intensive care or when communication is limited [r1]." }
    ]
  },

  grading: {
    system: "GBS disability score (Hughes scale), as commonly used (clinical convention)",
    grades: [
      { grade: "0–1", description: "Healthy, or minor symptoms and able to run." },
      { grade: "2", description: "Walks 10 m or more without help but cannot run." },
      { grade: "3", description: "Walks 10 m with help." },
      { grade: "4", description: "Bed or chair bound." },
      { grade: "5–6", description: "5 needs assisted ventilation for part of the day; 6 is death." }
    ]
  },

  timeframes: {
    summary: "Progression lasts days to 4 weeks, a plateau days to months, and recovery mostly occurs in the first year [r1]. Day ranges below are typical and vary widely.",
    healing: [
      { phase: "Progression", startDay: 0, endDay: 28, description: "Weakness increases; usually nadir within 2 weeks [r1]." },
      { phase: "Plateau", startDay: 14, endDay: 90, description: "Stable deficits, lasting days to weeks or months [r1]." },
      { phase: "Main recovery", startDay: 28, endDay: 365, description: "Most gains occur, especially in the first year [r1]." },
      { phase: "Late recovery and residual effects", startDay: 365, endDay: 1095, description: "Slower gains; fatigue, pain and weakness may persist [r1]." }
    ],
    milestones: [
      { label: "Nadir usually reached", day: 14, note: "Usual figure; progression may continue to 4 weeks [r1]" },
      { label: "Review diagnosis if still progressing", day: 56, note: "Consider acute-onset CIDP beyond 8 weeks [r3]" },
      { label: "Independent walking for most", day: 180, note: "About 60–80% at 6 months [r1]" }
    ],
    returnToSport: "No fixed timeline. Return to work, driving and sport follows strength, balance, endurance and fatigue rather than weeks (clinical convention); follow local driving rules."
  },

  clinicalPresentation: {
    symptoms: ["Weakness of legs, then arms, progressing over days", "Tingling or numbness in feet and hands", "Back, limb or radicular pain, which can precede weakness [r1]", "Difficulty swallowing, speaking or closing the eyes", "Breathlessness, especially lying flat"],
    signs: ["Fairly symmetrical flaccid weakness", "Reduced or absent tendon reflexes [r1]", "Facial weakness", "Tachycardia, labile blood pressure or arrhythmia", "Falling vital capacity and weak cough"]
  },

  assessment: {
    subjective: [
      "Date of first symptom and speed of progression.",
      "Recent infection, diarrhoea or respiratory illness [r3].",
      "Breathlessness, choking, cough strength, voice change.",
      "Pain: site, type and what positions ease it.",
      "Bladder, bowel, dizziness or palpitations.",
      "Previous function, home set-up and goals."
    ],
    observation: ["Work of breathing, accessory muscle use, paradoxical abdominal movement.", "Ability to speak in full sentences and clear secretions.", "Facial symmetry and eye closure.", "Resting position, skin and pressure areas."],
    palpation: ["Basal chest expansion, symmetry and palpable secretions.", "Calf warmth, swelling and tenderness (screen for DVT).", "Muscle tenderness, which can be marked with handling."],
    rangeOfMotion: ["Passive range of ankles, knees, hips, shoulders and hands, with care around weak joints.", "Watch for shortening of calf, hamstrings and long finger flexors."],
    strength: ["Medical Research Council (MRC) sum score of six muscle groups on each side, repeated at intervals.", "Neck flexor strength and the ability to lift the arms off the bed; being unable to do so 1 week after intubation predicts longer ventilation [r1].", "Hand-held dynamometry and grip in recovery."],
    neuro: ["Tendon reflexes.", "Sensation including joint position sense.", "Cranial nerves: face, eye movements, palate and cough."],
    functional: ["Bed mobility, sitting balance and transfers.", "10 m walk, timed up and go and 6-minute walk when safe.", "Functional Independence Measure or similar, and a fatigue questionnaire."],
    specialTests: [
      { name: "Serial forced vital capacity", refs: ["r4"], purpose: "Detect ventilatory decline", procedure: "Consistent position, best of repeated efforts; use a mask if the face is weak (clinical convention).", positive: "Below 20 mL/kg or a fall of more than 30% is associated with progression to respiratory failure [r4].", note: "Trend matters more than one value." },
      { name: "Maximal inspiratory and expiratory pressures", refs: ["r1", "r4"], purpose: "Respiratory muscle strength", procedure: "Mouth pressure manometry with a good seal.", positive: "MIP under 30 cmH2O or MEP under 40 cmH2O suggest risk; with vital capacity this is the 20/30/40 rule [r1,r4]." },
      { name: "Single breath count", refs: ["r1"], purpose: "Bedside screen when spirometry is unavailable", procedure: "Full inspiration, then count aloud on one breath.", positive: "A count of 19 or less predicts a need for mechanical ventilation [r1]." },
      { name: "mEGRIS", refs: ["r3"], purpose: "Estimate the risk of needing ventilation", procedure: "Clinical score recorded by the medical team.", positive: "Higher score means higher risk; the European guideline advises its use [r3]." }
    ],
    clinicalRules: [
      { name: "20/30/40 rule", description: "Consider a person at risk of respiratory failure if vital capacity is under 20 mL/kg, MIP under 30 cmH2O or MEP under 40 cmH2O [r1]." },
      { name: "ICU admission criteria", description: "Imminent respiratory insufficiency, severe autonomic cardiovascular dysfunction, severe swallowing dysfunction or weak cough, or rapid progression of weakness [r1]." }
    ],
    outcomeMeasures: [
      { name: "MRC sum score", use: "Serial limb strength to detect progression and recovery." },
      { name: "GBS disability score", use: "Overall walking and ventilation status." },
      { name: "Functional Independence Measure", use: "Activity limitation in rehabilitation; used in the chronic-phase trial [r7]." },
      { name: "Fatigue Severity Scale and 6-minute walk test", use: "Track fatigue and endurance in recovery." }
    ],
    imaging: [
      { modality: "Cerebrospinal fluid", indication: "Initial evaluation and exclusion of mimics", findings: "Raised protein with normal cell count, but protein is normal in 30–50% in the first week [r1]." },
      { modality: "Nerve conduction studies", indication: "Support the diagnosis and classify subtype", findings: "Peripheral nerve dysfunction; may be normal early [r1]." },
      { modality: "MRI of spine or brain", indication: "Atypical features or suspected mimic", findings: "Helps exclude cord, brainstem or root compression and other causes [r1]." },
      { modality: "Bloods, ECG and blood gases", indication: "Monitoring and differential diagnosis", findings: "Electrolytes, infection, rhythm and gas exchange; gas changes can be late." }
    ]
  },

  differentials: [
    { name: "Acute-onset CIDP", id: "cidp", distinguishing: "Progression beyond 8 weeks from onset [r3]." },
    { name: "Transverse myelitis or cord lesion", id: "transverse-myelitis", distinguishing: "Sensory level, early bladder involvement and upper motor neurone signs (though reflexes can be absent early)." },
    { name: "Metastatic spinal cord compression", id: "metastatic-spinal-cord-compression", distinguishing: "Cancer history, spinal pain and a sensory level; needs urgent MRI." },
    { name: "Myasthenia gravis", id: "myasthenia-gravis", distinguishing: "Fatigable weakness, prominent ocular signs, normal sensation and reflexes." },
    { name: "ICU-acquired weakness", id: "icu-acquired-weakness", distinguishing: "Develops during critical illness rather than causing the admission." },
    { name: "Electrolyte disorder, toxins or infection causing flaccid paralysis", distinguishing: "Blood results and exposure history [r1]." }
  ],
  redFlags: [
    "Breathlessness at rest or when talking, inability to count to 15 on one breath, accessory muscle use or vital capacity under 15–20 mL/kg or under 1 L: activate the medical emergency team for possible ICU care [r1].",
    "Arrhythmia or marked swings in blood pressure or heart rate: urgent medical review and ICU consideration [r1].",
    "Choking, wet voice or weak cough: stop oral intake and get urgent speech pathology and medical review (clinical convention).",
    "Worsening after stabilising or improving on treatment: urgent neurology review, as this can be a treatment-related fluctuation or acute-onset CIDP [r1,r3]; recheck breathing and swallow.",
    "Rapidly progressing weakness in someone at home: call an ambulance.",
    "Calf swelling, or sudden chest pain or breathlessness: possible venous thromboembolism; call for emergency review."
  ],

  management: {
    principles: "Admit, monitor breathing, swallowing and autonomic function, give immunotherapy early when indicated, prevent complications and rehabilitate from the start at an intensity the person can tolerate. The level of monitoring depends on the speed of deterioration, autonomic involvement and phase of illness [r1].",
    medical: [
      { name: "Intravenous immunoglobulin (IVIg)", description: "Recommended for people unable to walk unaided within 2 weeks of onset (good practice point to 4 weeks) [r3]. A Cochrane review found that in severe disease, started within 2 weeks, it hastens recovery as much as plasma exchange [r5]. Physio note: ask about headache and report chest pain or calf swelling.", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r5"] },
      { name: "Plasma exchange", description: "Recommended within 4 weeks for people unable to walk unaided [r3]. Compared with supportive care it shortened median time to walk with aid from 44 to 30 days in one trial and reduced the need for ventilation [r6]. A central line and blood pressure changes affect session timing.", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r6"] },
      { name: "Corticosteroids", description: "The guideline recommends against oral corticosteroids and weakly against intravenous ones [r3].", evidence: "moderate", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Second IVIg course in poor prognosis, or plasma exchange followed by IVIg", description: "Not recommended [r3].", evidence: "moderate", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Pain medicines", description: "Gabapentinoids, tricyclic antidepressants or carbamazepine are weakly recommended [r3]. They can cause sedation and dizziness.", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Ventilation, airway, feeding and thromboprophylaxis", description: "ICU care, intubation or tracheostomy, enteral feeding, DVT prevention, eye protection and bladder and bowel care [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Respiratory monitoring and airway clearance", description: "Serial vital capacity and cough assessment, positioning, deep breathing, assisted cough and suction as needed, coordinated with ICU. Inspiratory muscle loading is avoided while weakness is progressing (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Positioning, passive movement and pressure care", description: "Protect paralysed joints, heels and nerves at risk of compression to prevent contractures and pressure palsies [r1]; splint ankles and hands where needed and move gently if painful.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Higher-intensity rehabilitation in the chronic phase", description: "In an Australian trial of 79 people in the chronic phase, a 12-month higher-intensity individualised programme reduced disability more than a lower-intensity one (68% versus 32% improved on the FIM) [r7]. A Cochrane review found no controlled trials of multidisciplinary care itself [r8].", evidence: "limited", recommendation: "recommended", refs: ["r7", "r8"] },
      { name: "Supervised graded strength, aerobic and functional training", description: "Systematic reviews of small, mixed studies report better function, fitness and fatigue [r9,r10].", evidence: "limited", recommendation: "recommended", refs: ["r9", "r10"] },
      { name: "Aerobic cycling for persistent fatigue", description: "A 12-week cycle programme in 20 people (16 with GBS, 4 with CIDP) seemed well tolerated and fatigue scores fell 20%, without a control group [r11]. Changes in fatigue appeared unrelated to fitness gains [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r11", "r12"] },
      { name: "Exhaustive or maximal-effort exercise in the progressive phase", description: "Overwork can cause fatigue, so intensity needs close monitoring [r1]. Avoid strengthening to failure while weakness is advancing (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r1"] }
    ],
    education: [
      "Recovery usually happens, but it is measured in months and is uneven.",
      "Tell staff at once about breathing, swallowing, palpitations, faintness or new weakness.",
      "Fatigue is common and real: plan the day, pace, and build up gradually.",
      "A return of weakness after improvement needs prompt medical review."
    ]
  },

  rehab: {
    overview: "Progress by the phase of illness and measured response, not by the calendar. Start protective and frequent, then add load once weakness has stopped advancing. Check strength, function and fatigue the next day; if they drop, reduce the dose. Doses below are clinical conventions, not trial prescriptions.",
    stages: [
      {
        name: "Acute: protect and monitor",
        timeframe: "Progressive and plateau phases (ICU or ward)",
        goals: ["Keep the airway clear and breathing monitored", "Prevent pressure injury, contracture and thrombosis", "Manage pain and communication"],
        precautions: ["No fatiguing strengthening while weakness is advancing (clinical convention)", "Check blood pressure and heart rate before and during position changes"],
        exercises: [
          { name: "Deep breathing with inspiratory holds", dosage: "5 breaths, hourly while awake if tolerated", cues: "Slow breath in, hold briefly, relax out.", figure: { pose: "ex-deep-breathing", view: "lateral" } },
          { name: "Assisted huff and cough", dosage: "Short sets as secretions require", cues: "Support the lower ribs or abdomen if safe.", figure: { pose: "ex-huff", view: "lateral" } },
          { name: "Positioning and turning", dosage: "About 2-hourly, adjusted to skin and comfort", cues: "Support feet, hands and shoulders; protect elbows and fibular heads.", figure: { pose: "bed-side", view: "lateral", props: ["hospital-bed", "pillow"] } },
          { name: "Passive and active-assisted range of motion", dosage: "5–10 slow reps per joint, 1–2 times daily", cues: "Move gently within pain limits.", figure: { pose: "bed-supine", view: "lateral", props: ["hospital-bed"] } },
          { name: "Ankle pumps (active if able)", dosage: "10 reps each waking hour", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["No further loss of strength over several days", "Vital capacity stable or rising and above ICU concern levels", "Blood pressure and heart rate stable with head-up positioning"]
      },
      {
        name: "Early recovery: sit, stand, move",
        timeframe: "Early recovery (ward or inpatient rehabilitation)",
        goals: ["Upright tolerance and sitting balance", "Assisted transfers and standing", "Active strengthening in available range"],
        precautions: ["Graduate tilt and sitting with blood pressure checks", "Protect weak knees, shoulders and ankles with splints or supports"],
        exercises: [
          { name: "Edge-of-bed sitting balance", dosage: "5–20 minutes, 1–2 times daily as tolerated", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Gravity-reduced then anti-gravity limb strengthening", dosage: "1–2 × 5–8 reps with rests, moderate effort (RPE about 3–4 of 10)", cues: "Stop before the movement loses quality.", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand with help", dosage: "1–3 × 3–8 reps from a raised seat", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supported walking", dosage: "Short bouts several times daily with rests", cues: "Frame, parallel bars or two helpers as needed.", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["Stands with minimal help", "No next-day loss of strength or unusual fatigue", "Walks short distances with an aid"]
      },
      {
        name: "Strength, balance and endurance",
        timeframe: "Weeks to months (outpatient or community)",
        goals: ["Independent walking", "Rebuild strength and aerobic fitness", "Return to daily roles"],
        precautions: ["Increase one variable at a time", "Muscles below anti-gravity strength are exercised with support, not heavy load (clinical convention)"],
        exercises: [
          { name: "Static cycling", dosage: "10–30 minutes, 3 times weekly, comfortable to somewhat hard (RPE 3–5 of 10)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Progressive resistance training (for example step-ups)", dosage: "2–3 × 8–12 reps, 2–3 times weekly", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Tandem stance and weight shift", dosage: "3 × 30 s each, daily, beside a stable support", figure: { pose: "ex-tandem-stand", view: "anterior" } },
          { name: "Treadmill or overground gait practice", dosage: "10–20 minutes, 3 times weekly", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } }
        ],
        progressionCriteria: ["Walks independently in the community", "Exercise tolerated without fatigue carrying into the next day", "Balance measures improving"]
      },
      {
        name: "Participation and self-management",
        timeframe: "Months to years",
        goals: ["Work, sport, driving and family roles", "Self-managed activity and fatigue plan"],
        precautions: ["Review promptly if weakness returns"],
        exercises: [
          { name: "Preferred aerobic activity", dosage: "Build toward about 150 minutes a week of moderate activity if tolerated", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Whole-body strength programme", dosage: "2 × weekly, 2–3 × 8–12 reps", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Task and sport-specific practice", dosage: "1–3 sessions weekly, graded by fatigue", figure: { pose: "ex-task-reach", view: "lateral" } }
        ],
        progressionCriteria: ["Meets role demands with stable fatigue and pain", "Can adjust own programme"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Neurologically stable with no recent deterioration", "Strength, balance and walking adequate for the activity", "Tolerates sport-level effort without delayed fatigue", "Medical clearance where autonomic or cardiac involvement occurred"],
    tests: ["MRC sum score and dynamometry", "6-minute walk test", "Balance measure such as the Berg Balance Scale", "Fatigue severity questionnaire"]
  },
  prognosis: "About 60–80% walk independently 6 months after onset, and most recover extensively, especially in the first year, even after ventilation [r1]. About 40% do not improve in the first 4 weeks after immunotherapy, which does not necessarily mean it failed [r1]. Death occurs in an estimated 3–10%, with older age and severe disease at onset as risk factors [r1]. Fatigue unrelated to residual weakness is reported in 60–80%, and severe pain in at least one-third at 1 year [r1].",
  prevention: ["No proven way to prevent GBS; good food hygiene reduces Campylobacter infection (general public health advice)", "Prevent complications: pressure care, thromboprophylaxis, airway and swallow monitoring [r1]"],
  clinicalPearls: [
    "Trend vital capacity; oxygen saturation and blood gases can stay normal until late, so a normal SpO2 is not reassurance (clinical convention).",
    "Severe back and limb pain may come before weakness and can be mistaken for a musculoskeletal problem [r1].",
    "Facial weakness can spoil the mouthpiece seal and give falsely low spirometry; use a mask.",
    "Passive movements and turns can trigger blood pressure or heart rate swings in unstable people (clinical convention).",
    "A normal cerebrospinal fluid protein early on does not rule GBS out [r1]."
  ],
  related: ["cidp", "myasthenia-gravis", "icu-acquired-weakness", "transverse-myelitis", "motor-neurone-disease"],

  safety: {
    beforeTreatment: [
      "Latest vital capacity, MIP/MEP or single breath count and their trend; agree an escalation threshold with the medical team [r1,r4]. Do not be reassured by a normal SpO2: oxygen levels and blood gases can change late (clinical convention).",
      "Heart rhythm, heart rate and blood pressure, including lability over the past day [r1].",
      "Swallow status, oral intake orders, airway, tracheostomy, lines (including apheresis or central line) and ventilator settings.",
      "DVT prophylaxis and any signs of thrombosis [r1]; skin and eye protection.",
      "Do not relax monitoring once the person improves or leaves ICU: up to two-thirds of deaths occur in the recovery phase, mostly from cardiovascular and respiratory causes [r1].",
      "Pain level, analgesia timing and whether strength has changed since the last session."
    ],
    stopCriteria: [
      "Vital capacity under 20 mL/kg, MIP under 30 cmH2O, MEP under 40 cmH2O or a fall of more than 30%: stop loading and call the medical team urgently [r1,r4].",
      "Breathlessness at rest, accessory muscle use, inability to count to 15 on one breath, new bulbar weakness or weak cough: activate the rapid response team [r1].",
      "New arrhythmia, marked swing in blood pressure or heart rate, faintness or pallor: lie flat if safe and call for help (clinical convention; follow local policy).",
      "SpO2 below the prescribed target or a fall of 4 points or more from baseline: stop and escalate (clinical convention; follow local policy). This is a late sign; act on falling vital capacity or distress even if SpO2 is normal.",
      "New calf swelling or pain, chest pain, sudden breathlessness or unexplained tachycardia: do not exercise or massage the limb; arrange urgent review for DVT or pulmonary embolism (clinical convention; follow local policy).",
      "New loss of strength, or increased weakness and fatigue the next day: reduce the dose and report it (clinical convention)."
    ],
    precautions: [
      "Autonomic instability: change position slowly, monitor continuously when unstable, and expect exaggerated responses to suction and handling, including sudden bradycardia or hypotension; suction only with cardiac monitoring and staff able to respond (clinical convention; follow local policy).",
      "Do not use non-invasive ventilation or a cough-assist device to delay escalation or intubation; with bulbar weakness or unstable blood pressure these need a medical decision (clinical convention).",
      "Aspiration risk: keep the head up for and after feeding; follow the speech pathology plan.",
      "Support flaccid shoulders and avoid pulling on the arms during transfers.",
      "Avoid fatiguing or eccentric-heavy exercise while weakness is progressing (clinical convention).",
      "Ensure a way to call for help and to communicate that does not rely on a weak hand or voice."
    ]
  },

  references: [
    { id: "r1", citation: "Leonhard SE, Mandarakas MR, Gondim FAA, et al. Diagnosis and management of Guillain-Barré syndrome in ten steps. Nat Rev Neurol. 2019;15(11):671-683.", pmid: "31541214", doi: "10.1038/s41582-019-0250-9", type: "consensus-statement", year: 2019 },
    { id: "r2", citation: "Willison HJ, Jacobs BC, van Doorn PA. Guillain-Barré syndrome. Lancet. 2016;388(10045):717-727.", pmid: "26948435", doi: "10.1016/S0140-6736(16)00339-1", type: "narrative-review", year: 2016 },
    { id: "r3", citation: "van Doorn PA, Van den Bergh PYK, Hadden RDM, et al. European Academy of Neurology/Peripheral Nerve Society Guideline on diagnosis and treatment of Guillain-Barré syndrome. Eur J Neurol. 2023;30(12):3646-3674.", pmid: "37814552", doi: "10.1111/ene.16073", type: "clinical-practice-guideline", year: 2023 },
    { id: "r4", citation: "Lawn ND, Fletcher DD, Henderson RD, et al. Anticipating mechanical ventilation in Guillain-Barré syndrome. Arch Neurol. 2001;58(6):893-898.", pmid: "11405803", doi: "10.1001/archneur.58.6.893", type: "cohort", year: 2001 },
    { id: "r5", citation: "Hughes RAC, Swan AV, van Doorn PA. Intravenous immunoglobulin for Guillain-Barré syndrome. Cochrane Database Syst Rev. 2014;2014(9):CD002063.", pmid: "25238327", doi: "10.1002/14651858.CD002063.pub6", type: "systematic-review", year: 2014 },
    { id: "r6", citation: "Chevret S, Hughes RAC, Annane D. Plasma exchange for Guillain-Barré syndrome. Cochrane Database Syst Rev. 2017;2(2):CD001798.", pmid: "28241090", doi: "10.1002/14651858.CD001798.pub3", type: "systematic-review", year: 2017 },
    { id: "r7", citation: "Khan F, Pallant JF, Amatya B, et al. Outcomes of high- and low-intensity rehabilitation programme for persons in chronic phase after Guillain-Barré syndrome: a randomized controlled trial. J Rehabil Med. 2011;43(7):638-646.", pmid: "21667009", doi: "10.2340/16501977-0826", type: "rct", year: 2011 },
    { id: "r8", citation: "Khan F, Ng L, Amatya B, et al. Multidisciplinary care for Guillain-Barré syndrome. Cochrane Database Syst Rev. 2010;2010(10):CD008505.", pmid: "20927774", doi: "10.1002/14651858.CD008505.pub2", type: "systematic-review", year: 2010 },
    { id: "r9", citation: "Simatos Arsenault N, Vincent PO, Yu BHS, et al. Influence of exercise on patients with Guillain-Barré syndrome: a systematic review. Physiother Can. 2016;68(4):367-376.", pmid: "27904236", doi: "10.3138/ptc.2015-58", type: "systematic-review", year: 2016 },
    { id: "r10", citation: "De León-Muñoz A, Ávila-Gandía V, Andreu-Caravaca L. Impact of physical exercise programs on fatigue and functional capacity in people with Guillain-Barré syndrome and chronic inflammatory demyelinating polyneuropathy: a systematic review. Arch Phys Med Rehabil. 2026;107(5):1067-1078.", pmid: "41038424", doi: "10.1016/j.apmr.2025.09.013", type: "systematic-review", year: 2026 },
    { id: "r11", citation: "Garssen MPJ, Bussmann JBJ, Schmitz PIM, et al. Physical training and fatigue, fitness, and quality of life in Guillain-Barré syndrome and CIDP. Neurology. 2004;63(12):2393-2395.", pmid: "15623709", doi: "10.1212/01.wnl.0000148589.87107.9c", type: "cohort", year: 2004 },
    { id: "r12", citation: "Bussmann JBJ, Garssen MP, van Doorn PA, et al. Analysing the favourable effects of physical exercise: relationships between physical fitness, fatigue and functioning in Guillain-Barré syndrome and chronic inflammatory demyelinating polyneuropathy. J Rehabil Med. 2007;39(2):121-125.", pmid: "17351693", doi: "10.2340/16501977-0007", type: "cohort", year: 2007 }
  ],

  animation: {
    title: "How Guillain–Barré syndrome develops",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "person", pose: "walk-heel-strike", root: { x: 15 } },
          { t: 1.8, actor: "person", pose: "foot-drop-walk", root: { x: 35 } },
          { t: 3.4, actor: "person", pose: "stand", joints: { kneeR: 20, kneeL: 20, trunk: 14 }, root: { x: 40 } },
          { t: 5, actor: "person", pose: "sit", root: { x: 0 } },
          { t: 7, actor: "person", pose: "sit", joints: { neck: 18, trunk: 12 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.2, 7], at: "calfR" }, { t: [3.5, 7], at: "thighR" }],
        captions: [
          { t: 0, text: "Days to weeks after an infection, walking starts to feel heavy." },
          { t: 1.8, text: "The feet drag and tingle as the legs weaken." },
          { t: 3.6, text: "Over days the weakness climbs, and standing up becomes hard." },
          { t: 5.4, text: "This is an emergency: go to hospital now, because breathing muscles can weaken too." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "lowBack", captions: [{ t: 0, text: "Zooming in to where the nerve roots leave the spinal cord." }] },
      {
        type: "closeup", label: "Nerve roots", duration: 9, scene: "spinal-cord",
        actions: [
          { t: 0, do: "highlight", target: "ventralRoot" },
          { t: 0.3, do: "label", target: "ventralRoot", at: "rootExit", text: "Motor and sensory roots join" },
          { t: 1.6, do: "highlight", target: "dorsalRoot" },
          { t: 2.8, do: "irritate", target: "ventralRoot" },
          { t: 2.8, do: "irritate", target: "dorsalRoot" },
          { t: 2.8, do: "label", target: "ventralRoot", at: "rootExit", text: "Immune attack on the roots" },
          { t: 4.4, do: "demyelinate", target: "ventralRoot" },
          { t: 4.4, do: "label", target: "ventralRoot", at: "rootExit", text: "Myelin stripped: signals fail" },
          { t: 6.6, do: "irritate", target: "dorsalRoot" },
          { t: 6.6, do: "label", target: "ventralRoot", at: "rootExit", text: "Tingling and pain" }
        ],
        captions: [
          { t: 0, text: "Motor signals leave the cord through the front roots." },
          { t: 1.6, text: "Sensory signals enter through the back roots." },
          { t: 2.8, text: "The immune system inflames roots and nerves." },
          { t: 4.4, text: "Damaged myelin or axons block motor signals, so muscles go weak and floppy." },
          { t: 6.6, text: "Sensory fibres produce tingling and pain." }
        ]
      },
      {
        type: "micro", label: "Damage & repair", duration: 9, tissue: "nerve", variant: "immune",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.6, stage: "immune-attack" }, { t: 3.2, stage: "demyelination" }, { t: 5.1, stage: "axonal-injury" }, { t: 7, stage: "remyelination" }],
        captions: [
          { t: 0, text: "Myelin lets the impulse jump quickly along the axon." },
          { t: 1.6, text: "Antibodies and immune cells attack the nerve." },
          { t: 3.2, text: "Macrophages strip myelin and conduction slows or blocks." },
          { t: 5.1, text: "In some forms the axon itself is injured, and recovery is slower." },
          { t: 7, text: "Repair takes weeks to years; graded activity rebuilds function without exhaustion." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N10" }
};
