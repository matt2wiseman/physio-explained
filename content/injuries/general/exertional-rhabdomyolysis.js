export default {
  id: "exertional-rhabdomyolysis",
  name: "Exertional rhabdomyolysis",
  shortName: "Exertional rhabdomyolysis",
  aka: ["rhabdo", "exercise-induced rhabdomyolysis", "ER", "exertional muscle breakdown", "myoglobinuria", "cola-coloured urine", "spinning rhabdomyolysis", "gym rhabdomyolysis"],
  region: "general",
  tissues: ["muscle"],
  onset: "acute",
  mechanismType: ["overuse", "non-contact"],
  populations: ["untrained people starting intense exercise", "military recruits", "athletes with a sudden increase in training", "people with sickle cell trait or a metabolic myopathy", "people taking statins or antipsychotics"],
  sports: ["weight training", "running", "ultra-endurance running", "spinning", "high-intensity training", "military training", "football"],
  urgency: "emergency",
  summary: "Muscle breakdown after unaccustomed or extreme exertion (often with heat, sickle cell trait, drugs or supplements): pain, swelling, weakness, dark urine and raised CK. Suspected cases need same-day medical review.",
  keyFacts: [
    { label: "Typical recovery", value: "Most cases are mild and resolve without sequelae; in endurance-event reports CK and kidney markers usually returned to baseline after about 5.9 days (a pooled review with inconsistent diagnostic criteria)" },
    { label: "Return to sport", value: "Individual and guided by symptoms, CK and risk of recurrence; the guidance rests on consensus statements and case series, not trials" },
    { label: "Key test", value: "Serum CK of at least 5 times normal, or a urine dipstick positive for blood with no red cells on microscopy (one sports-medicine definition); definitions vary, with CK above 1000 IU/L the other commonest cut-off" },
    { label: "Imaging", value: "Not needed to diagnose; blood and urine tests decide. MRI shows muscle oedema that can resemble DOMS" },
    { label: "Incidence", value: "22.2 cases per 100,000 per year in US military trainees; recurrence 0.08% per person per year in a small cohort" },
    { label: "Complications", value: "Acute kidney injury, compartment syndrome, electrolyte abnormalities and arrhythmias" }
  ],
  overview: "Exertional rhabdomyolysis (ER) is muscle cell injury caused by exertion, with release of muscle contents into the blood [r1,r2]. The classic picture is exercise-related muscle pain, a raised serum creatine kinase (CK) and cola-coloured urine, although early, uncomplicated cases can be subtle [r1,r3]. It follows intense, repetitive exercise, or a sudden increase in exercise in an untrained person, but also occurs in trained athletes, and heat, sickle cell trait, drugs and viral illness raise the risk [r3,r4]. Serious complications include acute kidney injury (AKI), compartment syndrome and arrhythmias [r3,r4].\n\nThe physiotherapist's role is to recognise it, stop the exercise, and arrange same-day medical assessment for CK and urinalysis, because athletes often believe it is simply delayed-onset muscle soreness (DOMS) [r5]. After medical clearance, the physiotherapist guides a graded return. Be honest about the evidence: there is no single accepted definition [r6], diagnosis and management rest on consensus and experience, and a military practice guideline notes a paucity of evidence-based guidance for diagnosis, treatment and return to duty or play [r7]. Most cases do well; in one military series, exertional cases had less renal failure than rhabdomyolysis from other causes (odds ratio 0.45) [r8].",

  epidemiology: {
    text: "In a retrospective military series, 44 cases of ER occurred among 198,399 military trainees over the study period, or 22.2 cases per 100,000 per year; 63 of 177 rhabdomyolysis patients were exertional, and they had less renal failure than those with other causes (odds ratio 0.45, 95% CI 0.22–0.95) [r8]. ER is the most common cause of exercise-related myoglobinuric acute kidney injury in athletes, although most cases are asymptomatic and resolve without sequelae [r1]. In a systematic review of endurance events (43 publications, 813 individuals, with diagnostic criteria that varied between studies), 130 people (16.39%) had ER with AKI and 96.92% of those were ultra-endurance runners; these pooled reports are not incidence figures [r9]. Case series describe ER after spinning classes in deconditioned people [r10]. In 47,944 Black US Army soldiers, sickle cell trait carried an adjusted hazard ratio of 1.54 (95% CI 1.12–2.12) for ER [r11].",
    riskFactors: {
      intrinsic: [
        "Sickle cell trait: adjusted hazard ratio 1.54 (95% CI 1.12–2.12) for ER, similar to tobacco use (1.54) and a BMI of 30 or more (1.39) in a large army cohort [r11]",
        "Lack of conditioning: strenuous, unaccustomed exercise in an untrained person [r3,r1]",
        "Genetic susceptibility such as McArdle disease and other polymorphisms; viral infection [r4]",
        "Recurrent episodes or a very high CK for the exercise should prompt a search for an underlying myopathy (clinical convention) [r7]"
      ],
      extrinsic: [
        "Strenuous, unaccustomed, prolonged and repetitive exercise, particularly in a hot and humid climate [r1,r4]",
        "Statin use (adjusted hazard ratio 2.89, 95% CI 1.51–5.55) and antipsychotic use (3.02, 95% CI 1.34–6.82) in the same army cohort [r11]",
        "Drug and alcohol abuse [r4]",
        "Exercise that is improperly prescribed or used as punishment; creatine monohydrate does not appear to be a precipitating factor [r2]"
      ]
    }
  },

  mechanism: {
    summary: "ER follows exercise that exceeds what the muscle is conditioned to do, such as high-volume, repetitive loading in a person unaccustomed to it, prolonged endurance exercise, or ordinary exercise combined with heat, sickle cell trait, certain drugs or an underlying myopathy [r1,r4,r2]. The exact mechanism has not been clearly established, but most studies suggest a cascade of ATP depletion, failure of the sodium–potassium pump, calcium overload and sarcolemma damage that lets intracellular proteins leak into the blood [r1].",
    sequence: [
      "Muscle is loaded by strenuous, unaccustomed, prolonged or repetitive exercise, often with heat or another risk factor [r1].",
      "Energy supply falls and ATP is depleted, impairing the Na+/K+ ATPase pump (proposed mechanism) [r1].",
      "Calcium accumulates inside the muscle cell [r1].",
      "The sarcolemma (the cell membrane) is damaged and the fibre is injured [r1].",
      "CK, myoglobin, potassium and other cell contents leak into the circulation, causing a high CK, myoglobinuria and electrolyte disturbance [r1,r4].",
      "The damaged muscle swells, and in a tight fascial compartment the rise in pressure can cause compartment syndrome [r3,r12].",
      "Myoglobin filtered at the glomerulus can cause myoglobinuric acute kidney injury [r1]."
    ],
    variants: [
      { name: "Unaccustomed resistance or eccentric exercise", description: "A first or much heavier session of high-repetition lowering or squatting in an untrained person; likely in gym and military training (clinical convention); the cited reviews describe intense, repetitive exercise in untrained people [r3]." },
      { name: "Group fitness and high-intensity classes", description: "Described after spinning classes in deconditioned people, with admission for rhabdomyolysis in a case series [r10]." },
      { name: "Endurance and ultra-endurance events", description: "Raised muscle and kidney markers after endurance events that usually return to baseline after a few days; AKI is rare but concentrated in ultra-endurance runners [r9]." },
      { name: "Heat-associated", description: "Exercise in intensely hot and humid environments raises the risk [r4,r1]." },
      { name: "Sickle cell trait, drug-related or myopathy-related", description: "Sickle cell trait, statins, antipsychotics and inherited metabolic myopathies such as McArdle disease increase susceptibility [r11,r4,r13]." }
    ]
  },

  anatomy: {
    text: "A skeletal muscle fibre is a long multinucleated cell enclosed by a sarcolemma. Inside it sit the contractile sarcomeres, mitochondria that make ATP, the sarcoplasmic reticulum that stores calcium, and enzymes and proteins such as creatine kinase and myoglobin (standard anatomy). The Na+/K+ ATPase pump in the sarcolemma maintains the ionic balance of the fibre, and failure of this system is part of the proposed injury cascade [r1]. Muscles lie in fascial compartments with limited room to swell [r12]. Myoglobin released from damaged fibres is filtered by the glomerulus and can injure the renal tubules [r1].",
    structures: [
      { name: "Sarcolemma (muscle cell membrane)", role: "Contains the cell contents; damage lets CK, myoglobin and potassium leak into the blood [r1]" },
      { name: "Na+/K+ ATPase and the energy supply", role: "Maintain ionic balance; ATP depletion and pump failure lead to calcium accumulation (proposed) [r1]" },
      { name: "Sarcoplasmic reticulum and intracellular calcium", role: "Calcium excess is part of the proposed injury cascade [r1]" },
      { name: "Muscle compartment and fascia", role: "Limited space for swelling; raised pressure can cause compartment syndrome [r12,r3]" },
      { name: "Kidney (glomerulus and tubules)", role: "Filter myoglobin, which can cause myoglobinuric acute kidney injury [r1]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Skeletal muscle breakdown occurs normally with exercise, followed by repair and adaptation; ER occurs when strenuous, unaccustomed, prolonged and repetitive exercise, particularly with other risk factors such as a hot and humid climate or sickle cell trait, produces clinically significant muscle damage [r1]. The proposed cascade is depletion of adenosine triphosphate, impaired Na+/K+ ATPase function, intracellular calcium accumulation, sarcolemma damage and release of intracellular proteins and other substances into the blood [r1]. The exact mechanism has not been clearly established [r1].\n\nThe release produces the clinical picture. CK rises in the blood, myoglobin appears in the urine and can cause acute kidney injury, and electrolyte abnormalities and arrhythmias can follow [r4]. Swelling of damaged muscle within a closed compartment can also cause acute exertional compartment syndrome with rhabdomyolysis, which needs emergency fasciotomy [r12]. CK also rises after ordinary strenuous exercise, so its value as a marker of damage is debated, and normal upper limits differ by ethnicity, age and sex [r14].",
    structures: [
      { name: "Muscle fibres", effect: "Sarcolemma damage and leak of CK, myoglobin and potassium; severity ranges from asymptomatic to life-threatening [r1,r4]" },
      { name: "Kidney", effect: "Myoglobinuric acute kidney injury in the most severe cases; 130 of 813 individuals (16.39%) in pooled endurance-event reports had ER with AKI, mostly ultra-endurance runners (not an incidence figure) [r9,r1]" },
      { name: "Fascial compartment", effect: "Swelling and raised pressure can cause compartment syndrome with neurovascular compromise; foot drop was the presenting sign in one case [r12]" },
      { name: "Heart and electrolytes", effect: "Electrolyte abnormalities and arrhythmias can complicate severe cases [r4,r3]" }
    ],
    muscles: [
      { name: "Damaged muscle groups", effect: "Pain, swelling, tenderness and weakness out of proportion to usual soreness, often in the muscles that did the unaccustomed work (clinical convention) [r5]." },
      { name: "Compartment muscles", effect: "Tense swelling and pain on stretch if a compartment syndrome develops [r12]." },
      { name: "Recovering muscle", effect: "Repair and satellite-cell regeneration, with strength returning over weeks; adaptation protects against later bouts (standard teaching; compare DOMS) [r1]." }
    ],
    cellular: [
      { phase: "Energy failure and ionic imbalance", timing: "During exercise", description: "ATP depletion and impaired Na+/K+ ATPase function, with calcium accumulation [r1]." },
      { phase: "Sarcolemma damage and leak", timing: "Hours (clinical convention)", description: "Intracellular proteins and other substances are released into the blood [r1]." },
      { phase: "Systemic effects", timing: "First days (clinical convention)", description: "Myoglobin is filtered at the glomerulus, with a risk of AKI; electrolyte disturbance and arrhythmia can occur [r1,r4]." },
      { phase: "Marker recovery", timing: "About 5.9 days in endurance-event reports", description: "Muscle and kidney markers usually returned to baseline after about 5.86 days in the systematic review of endurance sport; this pooled figure came from studies with different criteria [r9]." },
      { phase: "Muscle repair and adaptation", timing: "Weeks", description: "Repair, regeneration and graded reconditioning; the pace is individual and guided by symptoms and CK [r1,r5]." }
    ],
    systems: [
      { system: "Renal", effect: "Myoglobin-related acute kidney injury; ER is the most common cause of exercise-related myoglobinuric AKI in athletes [r1]." },
      { system: "Musculoskeletal and fascial", effect: "Muscle swelling can cause compartment syndrome [r12,r3]." },
      { system: "Cardiac and metabolic", effect: "Electrolyte abnormalities and arrhythmias [r4]." },
      { system: "Thermoregulatory and hydration", effect: "Heat and humidity raise the risk; dehydration and heat illness may coexist (clinical convention) [r1,r4]." },
      { system: "Genetic and metabolic", effect: "Sickle cell trait and metabolic myopathies such as McArdle disease increase susceptibility [r11,r4]." }
    ]
  },

  grading: {
    system: "Mild versus severe rhabdomyolysis (systematic-review recommendation; no universal grading)",
    grades: [
      { grade: "Mild", description: "Acute muscle weakness, myalgia and muscle swelling with CK above 1000 IU/L or more than 5 times the upper limit of normal [r6].", prognosis: "Most cases are asymptomatic or mild and resolve without sequelae [r1]" },
      { grade: "Severe", description: "As above with measured myoglobinuria and acute kidney injury [r6].", prognosis: "130 of 813 individuals (16.39%) in pooled endurance-event reports had ER with AKI, mostly in ultra-endurance runners; these are pooled reports, not an incidence [r9]" },
      { grade: "Complicated by compartment syndrome", description: "Tense compartment with pain on stretch and neurovascular change, in addition to rhabdomyolysis; managed surgically [r12].", prognosis: "Delay risks irreversible muscle and nerve damage [r12]" }
    ]
  },

  timeframes: {
    summary: "Symptoms usually appear within hours to days of the exertion (clinical convention). In endurance-event reports, CK and kidney markers usually returned to baseline after about 5.9 days [r9]. The return to training is individual and has no validated time frame [r5,r7].",
    healing: [
      { phase: "Injury and release", startDay: 0, endDay: 2, description: "Muscle damage and leak of cell contents; symptoms, dark urine and high CK appear (clinical convention) [r1]" },
      { phase: "Medical monitoring and fluids", startDay: 0, endDay: 7, description: "Fluid therapy within the first 6 hours is advised; markers typically return to baseline after about 5.9 days in endurance reports [r15,r9]" },
      { phase: "Relative rest and recovery", startDay: 1, endDay: 14, description: "Cessation of activity and relative rest during clinical recovery [r1]" },
      { phase: "Graded return to activity", startDay: 10, endDay: 56, description: "Staged and individual; guided by symptoms, CK and risk of recurrence (clinical convention) [r5,r1]" }
    ],
    milestones: [
      { label: "Same-day CK and urinalysis", day: 0, note: "CK at least 5 times normal, or a urine dipstick positive for blood with no red cells on microscopy, confirms the diagnosis in one sports-medicine definition [r5]" },
      { label: "Intravenous fluids started", day: 0, note: "Preferably within the first 6 hours after muscle injury [r15]" },
      { label: "Markers back to baseline (endurance reports)", day: 6, note: "About 5.86 days in the pooled review [r9]" },
      { label: "Medical clearance for light activity", day: 10, note: "A clinical convention; individual and set by the treating doctor" },
      { label: "Return to normal training", day: 42, note: "A clinical convention; criteria-based, not time-based" }
    ],
    returnToSport: "Individual and criteria-based, usually over weeks (clinical convention). It follows medical clearance, resolution of symptoms and normalisation of CK and kidney function, and an assessment of the risk of recurrence. The guidance rests on consensus statements, a military practice guideline and case series, not on trials [r5,r7,r1]."
  },

  clinicalPresentation: {
    symptoms: [
      "Muscle pain that is more severe than usual soreness, with swelling and weakness, in the muscles that did the unaccustomed work [r5,r3]",
      "Cola-coloured or dark urine (myoglobinuria), which may be absent in mild cases [r4,r1]",
      "Early uncomplicated cases can be subtle, and the athlete often thinks it is DOMS [r3,r5]",
      "Reduced urine output, nausea, malaise or fatigue (clinical convention)",
      "Severe cases: palpitations or breathlessness from electrolyte disturbance, or confusion with heat illness (clinical convention) [r4]"
    ],
    signs: [
      "Swollen, tender muscles with pain on contraction; firmness and pain on stretch are common clinical findings (clinical convention) [r5]",
      "Weakness out of proportion to the apparent injury (clinical convention)",
      "Dehydration, tachycardia or fever (clinical convention)",
      "Tense compartment, pain on passive stretch, altered sensation or foot drop if compartment syndrome develops [r12]",
      "Dark urine on direct inspection (clinical convention)"
    ]
  },

  assessment: {
    subjective: [
      "Exercise history: type, volume and novelty of the session, eccentric or repetitive work, whether it was used as punishment, and time since onset [r5,r2]",
      "Environment and hydration: heat and humidity, fluid and food intake, sleep, concurrent illness [r1,r4]",
      "Medicines and substances: statins, antipsychotics, stimulants, supplements (creatine is not a precipitant), alcohol and drugs [r11,r2,r4]",
      "Susceptibility: sickle cell trait, family history of muscle disease or previous episodes of dark urine or severe soreness [r11,r4,r13]",
      "Symptoms: pain compared with usual DOMS, swelling, weakness, urine colour and volume (ask the patient to look at the next sample) [r5,r4]",
      "Red-flag screen: palpitations, confusion, severe swelling, sensory change, and any possible compartment syndrome (clinical convention)"
    ],
    observation: [
      "Swelling of the affected limb or muscle group compared with the other side",
      "Urine colour on inspection if a sample is available [r4]",
      "General appearance: distress, sweating, heat intolerance or signs of dehydration (clinical convention)"
    ],
    palpation: [
      "Tenderness and firmness of the muscle bellies, comparing sides (clinical convention)",
      "Tension of each compartment and pain on passive stretch, which indicate a possible compartment syndrome [r12]",
      "Distal pulses and capillary refill (clinical convention)"
    ],
    rangeOfMotion: [
      "Active and passive range of motion of the adjacent joints, noting pain and swelling limits",
      "Do not force range or stretch a swollen muscle (clinical convention)"
    ],
    strength: [
      "Test the affected muscle groups gently; weakness out of proportion to pain is a concern (clinical convention)",
      "Record a baseline for later comparison; avoid maximal testing while the diagnosis is open (clinical convention)"
    ],
    neuro: [
      "Sensation and motor function distal to the swelling, including dorsiflexion and great toe extension, because compartment syndrome can present with foot drop [r12]",
      "Reflexes and neurological screen to exclude other causes (clinical convention)"
    ],
    functional: [
      "Gait, stairs and sit-to-stand; the ability to walk without marked pain (clinical convention)",
      "Observe whether pain and swelling out of proportion to the effort prevent normal tasks"
    ],
    specialTests: [
      { name: "Urine dipstick and microscopy (arranged by a doctor)", purpose: "Detect myoglobinuria", procedure: "A dipstick test of urine, followed by microscopy if positive for blood.", positive: "A dipstick positive for blood with no red cells on microscopy confirms the diagnosis in one sports-medicine definition; a urine or serum myoglobin is more definitive when quickly available. No accuracy figures were identified in the sources read.", refs: ["r5"] },
      { name: "Serum creatine kinase (CK) (arranged by a doctor)", purpose: "Diagnose rhabdomyolysis and track recovery", procedure: "Blood test, repeated to follow the trend.", positive: "CK at least 5 times normal confirms the diagnosis in one sports-medicine definition [r5]; a systematic review recommends CK above 1000 IU/L or more than 5 times the upper limit of normal with the clinical syndrome for mild rhabdomyolysis [r6]. Accuracy figures for predicting AKI (pooled sensitivity and specificity from traumatic and disaster rhabdomyolysis, not exertional cases) are listed here as indirect evidence; CK alone had only fair discrimination.", sensitivity: "0.68 (95% CI 0.55–0.78) for predicting AKI", specificity: "0.68 (95% CI 0.54–0.78) for predicting AKI", refs: ["r5", "r6", "r16"] },
      { name: "Compartment assessment (palpation and passive stretch)", purpose: "Screen for acute exertional compartment syndrome", procedure: "Palpate each compartment for tension and passively stretch the muscles, with a neurovascular check.", positive: "Tense swelling, pain on passive stretch and neurovascular change; diagnosis is clinical and can be supported by direct pressure measurement [r12]. No accuracy figures were identified in the sources read.", refs: ["r12"] }
    ],
    clinicalRules: [
      { name: "CK at least 5 times normal or dipstick positive for blood with no red cells", description: "A sports-medicine definition for confirming ER in a patient with exertional muscle pain, swelling and weakness, with myoglobin more definitive when available [r5]." },
      { name: "Definitions vary", description: "A systematic review of 614 papers found that a definition was stated in 231 (37.6%), most often with a CK cut-off: more than 5 times the upper limit of normal in 22.9% and above 1000 IU/L in 27.7% of the 231; the review recommends CK above 1000 IU/L or more than 5 times the upper limit with the clinical syndrome for mild rhabdomyolysis, and myoglobinuria and AKI for severe [r6]. An endurance-sport review used CK above 5000 IU/L for ER [r9]. Quote the definition when you quote a number." }
    ],
    outcomeMeasures: [
      { name: "Serum CK trend", use: "Medical monitoring of recovery and a guide to return to activity [r1,r5]" },
      { name: "Creatinine, electrolytes and urinalysis", use: "Medical monitoring for kidney injury and electrolyte disturbance [r1,r9]" },
      { name: "Pain (0–10), swelling and urine colour diary", use: "Daily symptom tracking during recovery and graded return (clinical convention)" },
      { name: "Strength (dynamometry) and functional tests", use: "Track recovery against the other side (clinical convention)" }
    ],
    imaging: [
      { modality: "Blood and urine tests (not imaging; medical)", indication: "Any suspected ER", findings: "Raised CK, myoglobinuria, creatinine and electrolyte changes [r5,r1]" },
      { modality: "MRI or ultrasound", indication: "Uncertain cases, or to exclude a muscle tear or other structural injury", findings: "Muscle oedema can resemble DOMS, which shows diffuse oedema without fibre discontinuity; rhabdomyolysis is listed as a mimic on imaging, so correlate with CK and clinical findings [r17]" },
      { modality: "Intracompartmental pressure measurement", indication: "Suspected compartment syndrome", findings: "Supports a clinical diagnosis [r12]" }
    ]
  },

  differentials: [
    { name: "Delayed-onset muscle soreness", id: "delayed-onset-muscle-soreness", distinguishing: "Soreness that typically develops 24 to 72 hours after unaccustomed or intense eccentric exercise, with diffuse muscle oedema on MRI [r17]; athletes with ER often think it is simply DOMS [r5]. In ER, pain, swelling and weakness are more severe, urine may be dark and CK is much higher (clinical convention)." },
    { name: "Acute compartment syndrome", id: "acute-compartment-syndrome", distinguishing: "Tense compartment, pain on passive stretch and neurovascular change, sometimes with foot drop; can coexist with ER and needs emergency surgery [r12]." },
    { name: "Chronic exertional compartment syndrome", id: "chronic-exertional-compartment-syndrome", distinguishing: "Reproducible exercise-induced pain that settles within minutes of stopping, with no systemic features or myoglobinuria (clinical convention)." },
    { name: "Calf or other muscle strain", id: "calf-strain", distinguishing: "Sudden onset of focal pain during a specific effort, with a palpable defect or bruising; no diffuse swelling, dark urine or systemic upset (clinical convention)." },
    { name: "Exertional heat illness", distinguishing: "Raised core temperature with confusion or collapse; may coexist with ER, and heat is a risk factor for it [r1,r4]." },
    { name: "Drug- or statin-related myopathy and inherited metabolic myopathy", distinguishing: "Statins and antipsychotics increase the risk of ER [r11], and metabolic myopathies such as McArdle disease cause recurrent episodes [r4]; recurrent or low-threshold ER should be investigated." },
    { name: "Viral myositis or other infection", distinguishing: "Preceding viral illness can raise the risk of ER [r4]; fever and systemic illness favour infection (clinical convention)." }
  ],
  redFlags: [
    "Dark or cola-coloured urine, or reduced urine output, after exertion: same-day emergency assessment for myoglobinuria and acute kidney injury (clinical convention; myoglobinuria and AKI are described in [r4,r1]).",
    "Severe muscle pain, swelling and weakness out of proportion to the exercise, particularly in the first days after unaccustomed or extreme exertion: stop exercise and arrange same-day medical review with CK and urinalysis; do not wait to see whether it settles (clinical convention) [r5,r3].",
    "Tense compartment, pain on passive stretch, sensory change, pallor or foot drop: emergency, because acute exertional compartment syndrome can coexist with rhabdomyolysis and needs surgery [r12].",
    "Confusion, collapse, hot skin, palpitations, chest pain or marked weakness: emergency, for heat illness, electrolyte disturbance or an arrhythmia [r4,r3].",
    "Recurrent episodes, an unexpectedly high CK for the exercise, or known sickle cell trait, statin or antipsychotic use: arrange medical evaluation for an underlying cause before any return to hard exercise [r11,r4,r7].",
    "Do not give vigorous massage, stretching or a hard training session as treatment while ER is possible (clinical convention)."
  ],

  management: {
    principles: "ER is a medical problem first. Management is cessation of physical activity, relative rest during clinical recovery and early, aggressive fluid replacement, with inpatient monitoring for kidney function, electrolytes and compartment syndrome in more severe cases [r1,r7]. The physiotherapist's job is recognition, referral and a later graded return. A military practice guideline addresses outpatient versus inpatient care, discharge criteria, recurrence risk and rehabilitation, but the evidence is limited and consensus based [r7]. There are no controlled trials of return-to-exercise programmes, so staged progression is a clinical convention [r5,r3].",
    medical: [
      { name: "Same-day assessment, CK, urinalysis and renal function", description: "Confirm the diagnosis and risk-stratify; blood and urine tests decide outpatient versus inpatient care [r5,r7].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r5", "r7"] },
      { name: "Early intravenous fluids", description: "A systematic review of 27 studies concluded that intravenous fluids should be started as soon as possible, preferably within the first 6 hours, at a rate that keeps adult urine output at 300 mL/h or more for at least the first 24 hours; eight investigations found that delayed fluids increased the risk of AKI. No controlled study compared volumes or fluid types, and most studies were not of exertional cases [r15].", evidence: "limited", recommendation: "recommended", refs: ["r15", "r1"] },
      { name: "Sodium bicarbonate and mannitol", description: "No evidence supported sodium bicarbonate with or without mannitol as superior to fluids alone; use bicarbonate only to correct systemic acidosis and mannitol only to maintain urine output despite adequate fluids; routine use is not supported (reviewer's reading of the absence of evidence) [r15].", evidence: "limited", recommendation: "not-recommended", refs: ["r15"] },
      { name: "Monitoring and treatment of electrolytes, kidney function and arrhythmia", description: "Severe cases can have renal failure, electrolyte abnormalities and arrhythmias and need admission and monitoring [r4,r10].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4", "r10"] },
      { name: "Fasciotomy for acute exertional compartment syndrome", description: "Emergent fluid resuscitation and fasciotomy were required in a high-level athlete with compartment syndrome and rhabdomyolysis; diagnosis is clinical and can be supported by pressure measurement [r12].", evidence: "very-limited", recommendation: "recommended", refs: ["r12"] },
      { name: "Risk assessment for recurrence", description: "Review sickle cell trait status, medicines and possible metabolic myopathy; a military guideline addresses identifying and assessing athletes at risk of recurrence [r7,r13,r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r7", "r13", "r4"] }
    ],
    physio: [
      { name: "Recognise, stop exercise and refer the same day", description: "Stop the session, avoid further loading, and arrange CK and urinalysis rather than treating it as DOMS [r5,r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r5", "r1"] },
      { name: "Cessation of activity and relative rest during medical recovery", description: "Cessation of physical activity and relative rest are mainstays of treatment [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Education on fluids, symptoms and when to seek care", description: "Explain the warning signs (dark urine, reduced urine output, worsening swelling) and how to return safely (clinical convention) [r4,r5].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4", "r5"] },
      { name: "Staged return to exercise after medical clearance", description: "Return to play after recovery is influenced by associated risk factors and is guided by signs, symptoms and CK levels; the athlete is risk-stratified before deciding when and under what conditions to return [r1,r5]. There are no controlled trials, so it rests on consensus and case series [r3,r7].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r5", "r3", "r7"] },
      { name: "Screen for modifiable risks and plan conditioning", description: "Review heat exposure, hydration, medication and the rate of progression of training; build exercise tolerance gradually [r2,r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2", "r4"] },
      { name: "Exercising through symptoms or using exercise as punishment", description: "Improperly prescribed exercise, or exercise used as punishment, is a recognised cause of ER [r2]; do not push through symptoms.", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r2"] },
      { name: "Treating as DOMS with massage, deep stretching or a heavy session", description: "Athletes often believe ER is simply DOMS [r5]; vigorous massage or loading while the diagnosis is open is not supported (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r5"] },
      { name: "Return to full training by calendar alone", description: "Return is guided by signs, symptoms and CK levels, not by days [r1,r5].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r1", "r5"] }
    ],
    education: [
      "Rhabdomyolysis is muscle breakdown. It is different from normal soreness: it can injure the kidneys, so dark urine or severe swelling after exercise needs same-day medical care.",
      "Stop the session if the pain, swelling or weakness is much worse than you expect, and tell someone.",
      "Avoid starting very hard training suddenly, particularly in heat, and build up over weeks. If you already have dark urine, severe pain or swelling, do not manage it with fluids at home: get medical care the same day.",
      "After an episode, return to exercise gradually with medical clearance and keep an eye on your urine colour and symptoms.",
      "Tell your doctor about statins, antipsychotics or supplements, and about any family history of sickle cell trait or muscle disease."
    ]
  },

  rehab: {
    overview: "Rehabilitation starts only after medical clearance and follows symptoms, CK and risk of recurrence, not dates. The staged plan below is a clinical convention built from consensus guidance; no trial has compared return-to-exercise programmes [r5,r7,r3]. Ask the doctor for CK and kidney-function targets before each step, review urine colour and symptoms the next day, and step back after any recurrence of swelling, severe pain or dark urine. Doses are conventions, not prescriptions from a trial.",
    stages: [
      {
        name: "Medical recovery and relative rest",
        timeframe: "Until medical clearance (days; individual)",
        goals: ["Complete medical monitoring and fluids", "Avoid further muscle damage", "Educate on warning signs", "Maintain normal daily activity within comfort"],
        precautions: ["No exercise until a doctor clears it [r1,r7]", "Dark urine, worsening swelling or pain, or reduced urine output: urgent medical review", "Avoid vigorous massage or stretching of swollen muscle (clinical convention)"],
        exercises: [
          { name: "Light daily activity only as the treating doctor allows (for example ankle pumps, walking around the house)", dosage: "Only with the doctor's agreement; short and pain-free (clinical convention)", cues: "No resistance or fatigue; stop and seek review if pain, swelling or dark urine", figure: { pose: "ex-ankle-alphabet", view: "lateral" } },
          { name: "Symptom, hydration and urine-colour diary", dosage: "Daily", cues: "Record pain, swelling, urine colour and fluid intake" },
          { name: "Education session on warning signs and risk factors", dosage: "20–30 min, once", cues: "Agree who to call and when" }
        ],
        progressionCriteria: ["Doctor has cleared activity and CK is normal or clearly falling (medical decision)", "Swelling and pain settling, normal urine colour and normal kidney function", "Able to walk normally around the home without symptoms"]
      },
      {
        name: "Light activity and re-introduction",
        timeframe: "Typically the first 1–2 weeks after clearance",
        goals: ["Restore everyday movement and walking tolerance", "Re-introduce muscle loading gently", "Check the response over 24 hours"],
        precautions: ["Use low intensity, short duration and no heat or dehydration", "Stop if pain, swelling, weakness or dark urine returns", "No eccentric or high-repetition work yet (clinical convention)"],
        exercises: [
          { name: "Easy walking", dosage: "10–20 min, once or twice a day, conversational pace", cues: "Cool conditions, fluids available", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Quadriceps isometric (quad set)", dosage: "2 × 10 holds of 5 s, daily", cues: "Gentle contraction, no pain", figure: { pose: "ex-quad-set", view: "lateral", props: ["mat"] } },
          { name: "Glute bridge, light", dosage: "2 × 8–10, once a day", cues: "Smooth, controlled; stop before fatigue", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Heel slide", dosage: "2 × 10, once a day", cues: "Comfortable range", figure: { pose: "ex-heel-slide", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["No recurrence of swelling, severe pain or dark urine for at least 24–48 hours after each increase", "CK remains normal or low on the doctor's schedule", "Pain-free daily walking for 20–30 minutes"]
      },
      {
        name: "Low-load strength and aerobic progression",
        timeframe: "Typically weeks 2–4 after clearance",
        goals: ["Rebuild strength gradually", "Restore aerobic base", "Reintroduce concentric-dominant loading", "Reinforce hydration and pacing habits"],
        precautions: ["Increase one variable at a time and allow 24–48 hours to judge the response", "Avoid exercise in heat and humidity", "Keep sessions well below the level that caused the episode"],
        exercises: [
          { name: "Bodyweight squat, limited depth", dosage: "2 × 8–10, twice a week, slow lowering avoided", cues: "Stand up smoothly; stop well short of fatigue", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Calf raise", dosage: "2 × 10, twice a week", cues: "Smooth up and down", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Step-up", dosage: "2 × 8 each leg, twice a week", cues: "Low box, steady tempo", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Stationary cycling or easy jog", dosage: "15–30 min, 2–3 times a week at easy intensity", cues: "Keep the intensity conversational; fluids and cool environment" }
        ],
        progressionCriteria: ["Strength and function back to about 80% of the other side or pre-episode level (clinical convention)", "No symptoms or dark urine after sessions", "Doctor agrees that CK and kidney function allow progress"]
      },
      {
        name: "Progressive loading and return to full training",
        timeframe: "Typically weeks 4–8+ (criteria-based)",
        goals: ["Return to full training volume and intensity", "Rebuild eccentric tolerance gradually", "Build heat and fatigue tolerance", "Monitor for recurrence"],
        precautions: ["Increase volume by small steps and avoid a sudden jump in eccentric work", "Keep a flare-up plan and a low threshold for medical review", "Take extra care in heat and when taking statins or antipsychotics"],
        exercises: [
          { name: "Split squat", dosage: "3 × 8–10 each leg, 2 times a week", cues: "Controlled lowering with gradual load increase", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Romanian deadlift", dosage: "3 × 8–10, 2 times a week, light load", cues: "Hip hinge; progress load slowly", figure: { pose: "ex-rdl", view: "lateral" } },
          { name: "Single-leg balance and step-down", dosage: "3 × 8 each leg, 2 times a week", cues: "Low step, slow lowering introduced gradually", figure: { pose: "ex-step-down", view: "lateral", props: ["step"] } },
          { name: "Interval running or training-specific work", dosage: "Short intervals, building weekly, once or twice a week", cues: "Keep volume well below the original episode and increase by no more than about 10% a week (clinical convention)" },
          { name: "Heat-acclimatised sessions", dosage: "Gradual exposure over 1–2 weeks (clinical convention; only with medical agreement)", cues: "Fluids available and a buddy system; stop if unwell" }
        ],
        progressionCriteria: ["Full-volume training completed without symptoms, swelling or dark urine", "CK remains normal after sessions on the doctor's schedule", "Athlete understands risk factors and warning signs, and a monitoring plan is in place"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No validated return-to-sport (RTS) criteria exist for ER. Return is guided by symptoms, CK and risk of recurrence, after medical clearance [r1,r5]",
      "No dark urine, swelling or unusual pain at rest or after training sessions",
      "CK and kidney function normal on the doctor's schedule",
      "Strength and function close to pre-episode or the other side (about 90%; clinical convention)",
      "Risk factors reviewed: heat, hydration, medicines, sickle cell trait and possible myopathy, with recurrent or unexplained episodes investigated [r13,r4,r7]",
      "Gradual build-up of volume with a monitoring plan and an agreed low threshold for medical review"
    ],
    tests: ["CK and renal function on the doctor's schedule", "Urine colour diary", "Strength testing against the other side or baseline", "Graded sport-specific tolerance sessions with 24–48 hour symptom review", "Heat tolerance assessment when relevant"]
  },
  prognosis: "Most cases are asymptomatic or mild and resolve without sequelae [r1]. In a military population, exertional cases had a lower rate of renal failure than other causes of rhabdomyolysis (odds ratio 0.45), and among 22 followed for a mean of 31.2 months there was 1 recurrence (0.08% per person per year); that was a small retrospective cohort in young, fit trainees [r8]. In endurance-event reports, muscle and kidney markers usually returned to baseline after about 5.9 days, but severe cases with AKI occur and the long-term kidney effect of repeated ER and AKI is not known [r9]. Complicated cases with compartment syndrome can cause irreversible muscle and nerve damage if treatment is delayed [r12]. Prognostic and return-to-play guidance rests on consensus and case series [r3,r7].",
  prevention: [
    "Progress exercise gradually and avoid sudden large increases in volume, particularly unaccustomed eccentric or repetitive work in untrained people [r3,r1].",
    "Do not use exercise as punishment or prescribe it improperly; exercise testing and prescription should follow professional standards [r2].",
    "Hot, humid exercise raises the risk [r1,r4]; acclimatising and keeping fluids available are sensible clinical convention.",
    "Review medicines and risk factors: statins and antipsychotics, sickle cell trait, viral illness, drug and alcohol use [r11,r4,r13].",
    "Teach athletes to recognise the warning signs and stop early: severe pain, swelling, weakness and dark urine [r5,r4].",
    "Creatine monohydrate does not appear to be a precipitating factor, so it is not a reason to avoid it for this purpose [r2]."
  ],
  clinicalPearls: [
    "Dark urine plus a swollen, weak, painful muscle after unaccustomed exercise is same-day medical care, not DOMS. Athletes often mislabel ER as DOMS, so ask about urine colour [r5].",
    "Always quote the CK definition. A systematic review found that more than 5 times the upper limit of normal and above 1000 IU/L were the commonest cut-offs, and endurance studies used above 5000 IU/L [r6,r9].",
    "CK alone is only a fair predictor of AKI (pooled AUC 0.73, from traumatic rhabdomyolysis), so judge the whole picture: urine, kidney function, hydration and symptoms [r16].",
    "Ask about statins and antipsychotics. In a large army cohort their hazard ratios for ER (2.89 and 3.02) exceeded that of sickle cell trait (1.54) [r11].",
    "Return to exercise rests on consensus and case series, not trials. Be open about that, document the plan and use a low threshold for review [r3,r7].",
    "Remember compartment syndrome: foot drop and a tense compartment after hard exercise are an emergency [r12]."
  ],
  related: ["delayed-onset-muscle-soreness", "acute-compartment-syndrome", "chronic-exertional-compartment-syndrome", "calf-strain", "bone-stress-injury", "peripheral-nerve-injury"],

  references: [
    { id: "r1", citation: "Patel DR, Gyamfi R, Torres A. Exertional rhabdomyolysis and acute kidney injury. Phys Sportsmed. 2009;37(1):71-9.", pmid: "20048490", doi: "10.3810/psm.2009.04.1685", type: "narrative-review", year: 2009 },
    { id: "r2", citation: "Rawson ES, Clarkson PM, Tarnopolsky MA. Perspectives on exertional rhabdomyolysis. Sports Med. 2017;47(Suppl 1):33-49.", pmid: "28332112", doi: "10.1007/s40279-017-0689-z", type: "narrative-review", year: 2017 },
    { id: "r3", citation: "Furman J. When exercise causes exertional rhabdomyolysis. JAAPA. 2015;28(4):38-43.", pmid: "25802939", doi: "10.1097/01.JAA.0000458861.78559.3b", type: "narrative-review", year: 2015 },
    { id: "r4", citation: "Carneiro A, Viana-Gomes D, Macedo-da-Silva J, et al. Risk factors and future directions for preventing and diagnosing exertional rhabdomyolysis. Neuromuscul Disord. 2021;31(7):583-95.", pmid: "34193371", doi: "10.1016/j.nmd.2021.04.007", type: "narrative-review", year: 2021 },
    { id: "r5", citation: "O'Connor FG, Brennan FH Jr, Campbell W, et al. Return to physical activity after exertional rhabdomyolysis. Curr Sports Med Rep. 2008;7(6):328-31.", pmid: "19005354", doi: "10.1249/JSR.0b013e31818f0317", type: "narrative-review", year: 2008 },
    { id: "r6", citation: "Stahl K, Rastelli E, Schoser B. A systematic review on the definition of rhabdomyolysis. J Neurol. 2020;267(4):877-82.", pmid: "30617905", doi: "10.1007/s00415-019-09185-4", type: "systematic-review", year: 2020 },
    { id: "r7", citation: "Nye NS, Kasper K, Madsen CM, et al. Clinical practice guidelines for exertional rhabdomyolysis: a military medicine perspective. Curr Sports Med Rep. 2021;20(3):169-78.", pmid: "33655999", doi: "10.1249/JSR.0000000000000822", type: "clinical-practice-guideline", year: 2021 },
    { id: "r8", citation: "Alpers JP, Jones LK. Natural history of exertional rhabdomyolysis: a population-based analysis. Muscle Nerve. 2010;42(4):487-91.", pmid: "20730874", doi: "10.1002/mus.21740", type: "cohort", year: 2010 },
    { id: "r9", citation: "Rojas-Valverde D, Sánchez-Ureña B, Crowe J, et al. Exertional rhabdomyolysis and acute kidney injury in endurance sports: a systematic review. Eur J Sport Sci. 2021;21(2):261-74.", pmid: "32202487", doi: "10.1080/17461391.2020.1746837", type: "systematic-review", year: 2021 },
    { id: "r10", citation: "Ramme AJ, Vira S, Alaia MJ, et al. Exertional rhabdomyolysis after spinning: case series and review of the literature. J Sports Med Phys Fitness. 2016;56(6):789-93.", pmid: "25665750", type: "other", year: 2016 },
    { id: "r11", citation: "Nelson DA, Deuster PA, Carter R, et al. Sickle cell trait, rhabdomyolysis, and mortality among U.S. Army soldiers. N Engl J Med. 2016;375(5):435-42.", pmid: "27518662", doi: "10.1056/NEJMoa1516257", type: "cohort", year: 2016 },
    { id: "r12", citation: "McKinney B, Gaunder C, Schumer R. Acute exertional compartment syndrome with rhabdomyolysis: case report and review of literature. Am J Case Rep. 2018;19:145-9.", pmid: "29415981", doi: "10.12659/ajcr.907304", type: "other", year: 2018 },
    { id: "r13", citation: "O'Connor FG, Bergeron MF, Cantrell J, et al. ACSM and CHAMP summit on sickle cell trait: mitigating risks for warfighters and athletes. Med Sci Sports Exerc. 2012;44(11):2045-56.", pmid: "22811029", doi: "10.1249/MSS.0b013e31826851c2", type: "consensus-statement", year: 2012 },
    { id: "r14", citation: "Baird MF, Graham SM, Baker JS, et al. Creatine-kinase- and exercise-related muscle damage implications for muscle performance and recovery. J Nutr Metab. 2012;2012:960363.", pmid: "22288008", doi: "10.1155/2012/960363", type: "narrative-review", year: 2012 },
    { id: "r15", citation: "Scharman EJ, Troutman WG. Prevention of kidney injury following rhabdomyolysis: a systematic review. Ann Pharmacother. 2013;47(1):90-105.", pmid: "23324509", doi: "10.1345/aph.1R215", type: "systematic-review", year: 2013 },
    { id: "r16", citation: "Ahmadzadeh K, Roshdi Dizaji S, Dasdar S, et al. The value of serum CK in predicting traumatic rhabdomyolysis induced acute kidney injury: a systematic review and meta-analysis. Arch Acad Emerg Med. 2026;14(1):e47.", pmid: "42836049", doi: "10.22037/aaem.v14i1.3042", type: "meta-analysis", year: 2026 },
    { id: "r17", citation: "Mágero NRL, Helito PVP, Bordalo M. Imaging characterization and differential diagnosis of delayed-onset muscle soreness (DOMS) in athletes. Skeletal Radiol. 2026.", pmid: "42390527", doi: "10.1007/s00256-026-05292-2", type: "narrative-review", year: 2026 }
  ],

  animation: {
    title: "How exertional rhabdomyolysis develops",
    phases: [
      {
        type: "moi", label: "Unaccustomed load", duration: 6.5, view: "lateral", environment: "gym",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.5, pose: "ex-squat", root: { x: 0 }, ease: "in" },
          { t: 2.5, pose: "stand", root: { x: 0 }, ease: "out" },
          { t: 3.6, pose: "ex-squat", root: { x: 0 }, ease: "in" },
          { t: 4.5, pose: "stand", root: { x: 0 }, ease: "out" },
          { t: 5.5, pose: "ex-squat", root: { x: 0 }, ease: "in" },
          { t: 6.3, pose: "ex-squat", root: { x: 0 } }
        ],
        forces: [
          { t: [0.4, 6.3], at: "thighR", dir: "down", label: "Repeated, unaccustomed load", size: "m" }
        ],
        highlights: [{ t: [0.3, 6.5], at: "thighR" }],
        captions: [
          { t: 0, text: "An untrained person starts a very hard session with many repetitions." },
          { t: 1.5, text: "The thigh muscles work again and again, lengthening under load." },
          { t: 3.6, text: "Heat, dehydration, sickle cell trait, some drugs or an underlying myopathy raise the risk." },
          { t: 5.5, text: "The muscle is pushed past what it is conditioned to do." },
          { t: 6.2, text: "Pain, swelling and weakness are worse than normal soreness." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "thighR",
        captions: [{ t: 0, text: "Zooming into the working muscle. The drawing is schematic." }]
      },
      {
        type: "closeup", label: "Inside the muscle", duration: 11, scene: "muscle-tendon-unit",
        actions: [
          { t: 0, do: "highlight", target: "muscleBelly" },
          { t: 0.3, do: "label", target: "muscleBelly", text: "Muscle belly (for example quadriceps)" },
          { t: 1.0, do: "arrow", at: "distalMTJ", dir: "distal", label: "Repeated load", size: "m" },
          { t: 1.4, do: "stretch", target: "muscleBelly", amount: 0.3, dur: 1.0 },
          { t: 2.8, do: "strain", target: "muscleBelly", grade: 2, at: 0.5 },
          { t: 3.2, do: "label", target: "muscleBelly", text: "Fibres fail: the cell membrane is damaged" },
          { t: 4.2, do: "label", target: "bloodVessel", text: "CK and myoglobin leak into the blood" },
          { t: 4.4, do: "swell", target: "muscleBelly", amount: 0.5 },
          { t: 5.0, do: "inflame", target: "muscleBelly", amount: 0.4 },
          { t: 5.8, do: "pressure", target: "compartment", amount: 0.6 },
          { t: 6.0, do: "label", target: "compartment", text: "Swelling in a tight compartment: compartment syndrome risk" },
          { t: 7.0, do: "compress", target: "bloodVessel", at: 0.5 },
          { t: 7.8, do: "pain", at: "muscleBellyCentre", hold: 2.5 },
          { t: 8.6, do: "camera", at: "muscleBellyCentre", zoom: 1.4, dur: 1.0 }
        ],
        captions: [
          { t: 0, text: "The muscle belly is doing far more work than it is used to." },
          { t: 1.1, text: "Repeated, lengthening load stretches the active fibres." },
          { t: 2.9, text: "Fibres are injured and their membrane leaks. This is more than DOMS-type micro-damage." },
          { t: 4.2, text: "CK and myoglobin escape into the blood. Myoglobin can injure the kidney." },
          { t: 5.0, text: "The muscle swells and becomes inflamed, painful and weak." },
          { t: 6.0, text: "In a closed compartment, pressure can rise and squeeze the vessels and nerves." },
          { t: 7.9, text: "Dark urine, severe swelling or a tense compartment need same-day medical care." }
        ]
      },
      {
        type: "micro", label: "Muscle response", duration: 10, tissue: "muscle",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "contracting" }, { t: 2.2, stage: "eccentric-overstretch" },
          { t: 3.6, stage: "sarcomere-disruption" }, { t: 5.2, stage: "inflammation" },
          { t: 6.7, stage: "satellite-activation" }, { t: 8.2, stage: "regeneration" }
        ],
        timeLabels: [{ t: 3.6, text: "During and just after exercise" }, { t: 5.2, text: "Hours to days" }, { t: 6.7, text: "Days" }, { t: 8.2, text: "Days to weeks" }],
        captions: [
          { t: 0, text: "Healthy muscle: ordered sarcomeres in a fibre with an intact membrane." },
          { t: 1.0, text: "Contraction: the fibres produce force and use ATP." },
          { t: 2.2, text: "Overload: repeated lengthening load strains the fibre. Energy supply and ion pumps start to fail (proposed)." },
          { t: 3.6, text: "Disruption: calcium builds up, the membrane is damaged and the contents leak out." },
          { t: 5.2, text: "Inflammation: immune cells arrive and clear debris. CK and myoglobin are in the blood." },
          { t: 6.7, text: "Satellite cells activate to repair the damaged fibres." },
          { t: 8.2, text: "Regeneration: the fibres recover over weeks, and the return to exercise is gradual." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "SP6" }
};
