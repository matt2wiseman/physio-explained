export default {
  id: "deep-vein-thrombosis",
  name: "Deep vein thrombosis",
  shortName: "Deep vein thrombosis",
  aka: ["DVT", "venous thromboembolism", "VTE", "blood clot in the leg", "proximal DVT", "calf vein thrombosis"],
  region: "vessels",
  tissues: ["vascular"],
  onset: "acute-or-gradual",
  mechanismType: ["vascular", "immobility", "surgical"],
  populations: ["people in hospital for surgery or acute illness", "people with active cancer", "people with leg paresis after stroke or spinal injury", "older adults", "women in pregnancy and after birth"],
  sports: [],
  urgency: "emergency",
  summary: "A clot in a deep vein, usually of the leg. It can break off and cause pulmonary embolism, so suspected cases need same-day medical assessment. Physios screen, prevent and mobilise safely.",
  keyFacts: [
    { label: "Main danger", value: "Part of the clot can travel to the lungs (pulmonary embolism); long term, post-thrombotic syndrome" },
    { label: "Key test", value: "Clinical probability (Wells score) plus D-dimer, then compression ultrasound" },
    { label: "Treatment", value: "Anticoagulation; early walking once treatment is under way is not linked to more pulmonary embolism" },
    { label: "Imaging", value: "Compression (duplex) ultrasound of the leg veins" },
    { label: "Long-term risk", value: "Post-thrombotic syndrome is reported in 20–50% of people after DVT" }
  ],
  overview: "Deep vein thrombosis (DVT) is a clot in a deep vein, most often in the leg or pelvis. Together with pulmonary embolism (PE) it is called venous thromboembolism (VTE). Thrombosis is thought to be triggered by a mix of slow blood flow, a more clot-prone state of the blood and a disturbed vessel lining, and it often starts in the pockets behind the valves of large veins [r1].\n\nPhysiotherapists meet DVT in three ways: preventing it in people who are unwell or immobile, spotting it and sending the person for same-day assessment, and helping the person move, exercise and recover once treatment has started. An American Physical Therapy Association guideline sets out the physiotherapist's role in all three [r2].",

  epidemiology: {
    text: "VTE is a fairly common disease, particularly in older age, and it carries a high rate of recurrence and reduced survival [r3]. It is a multifactorial disease in which inherited tendencies and acquired risks interact [r3]. Major risk factors include hospital admission for surgery or acute illness, active cancer, neurological disease with leg weakness, nursing-home care, trauma or fracture and superficial vein thrombosis, and in women pregnancy, the period after birth, oral contraception and hormone therapy [r3].",
    riskFactors: {
      intrinsic: [
        "Older age [r3,r1]",
        "Active cancer [r3]",
        "Inherited clotting tendencies such as factor V Leiden, and non-O blood group [r1]",
        "Previous venous thromboembolism, since recurrence is common [r3]"
      ],
      extrinsic: [
        "Surgery, hospital admission or acute medical illness (partly modifiable with prophylaxis) [r3]",
        "Immobility, including leg paresis after neurological injury [r3]",
        "Trauma or fracture [r3]",
        "Oral contraception or hormone replacement therapy (modifiable, a medical decision) [r1,r3]",
        "Long-haul travel [r1]"
      ]
    }
  },

  mechanism: {
    summary: "Blood pools in deep veins when the calf muscle pump is idle, the blood is more ready to clot after surgery or illness, and the vein lining may be irritated or injured. A clot forms, often in a valve pocket, and can grow towards the thigh and pelvis or break off to the lungs.",
    sequence: [
      "Illness, surgery, trauma or bed rest reduces leg movement, so the calf muscle pump does little work.",
      "Blood slows and pools around the valve pockets of the deep veins.",
      "Inflammation and clotting activation make the blood and vein wall more clot-prone.",
      "A thrombus forms in a valve pocket or calf vein sinus.",
      "The clot may extend up into the popliteal, femoral or iliac veins.",
      "Venous outflow is blocked, and the leg can swell, ache and feel warm; some clots cause no symptoms.",
      "A fragment can break off and lodge in the pulmonary arteries."
    ],
    variants: [
      { name: "Proximal DVT", description: "Popliteal vein or higher. Of most concern for embolism and post-thrombotic syndrome; iliac involvement raises later risk [r4]." },
      { name: "Distal (calf vein) DVT", description: "Confined to the calf veins. The medical team decides between anticoagulation and repeat ultrasound." },
      { name: "Upper-limb DVT", description: "Often linked to central venous lines or pacing leads; the APTA guideline update added guidance on it [r2]." }
    ]
  },

  anatomy: {
    text: "Deep veins run with the arteries inside the muscle compartments: the calf veins drain into the popliteal vein, then the femoral and iliac veins and the inferior vena cava. One-way valves keep blood moving towards the heart. Each contraction of the calf squeezes the deep veins and pumps blood upwards, which is why walking and ankle movement matter. The superficial veins, such as the great saphenous vein, drain into the deep system.",
    structures: [
      { name: "Deep calf veins and soleal sinuses", role: "Hold blood that the calf pump expels with each step; a common starting site." },
      { name: "Popliteal, femoral and iliac veins", role: "Main outflow route from the leg to the heart." },
      { name: "Venous valves", role: "Stop backflow; damage leads to long-term venous hypertension." },
      { name: "Calf muscles", role: "The muscle pump for venous return." },
      { name: "Pulmonary arteries", role: "Where a detached clot lodges." }
    ]
  },

  pathophysiology: {
    tissueDamage: "A venous clot is rich in fibrin and red cells and builds where flow is slow. A combination of blood stasis, plasma hypercoagulability and endothelial dysfunction is thought to trigger it, often starting in valve pockets; animal studies implicate leucocytes, platelets, tissue factor-carrying microvesicles, neutrophil extracellular traps and factors XI and XII [r1].\n\nThe clot and the inflammation around it can damage valves. Persisting obstruction and leaking valves raise venous pressure, which underlies post-thrombotic syndrome, a chronic complication reported in 20–50% of people after DVT [r4].",
    structures: [
      { name: "Vein lumen", effect: "Partly or fully blocked by thrombus, raising pressure below the clot." },
      { name: "Venous valves", effect: "Scarred or left incompetent, allowing reflux." },
      { name: "Lungs", effect: "Embolism can block pulmonary arteries; chronic pulmonary hypertension can follow [r1]." }
    ],
    muscles: [
      { name: "Calf muscles", effect: "Pain and swelling limit use, so the pump weakens further and deconditions." },
      { name: "Whole lower limb", effect: "Bed rest and guarding reduce strength, ankle range and walking tolerance." }
    ],
    cellular: [
      { phase: "Initiation", timing: "Hours to days", description: "Stasis and endothelial activation recruit leucocytes and platelets and start fibrin formation [r1]." },
      { phase: "Propagation", timing: "Days", description: "Without anticoagulation the thrombus can extend up the vein or embolise [r1]." },
      { phase: "Organisation and resolution", timing: "Weeks to months", description: "The body breaks down and reorganises the clot; some veins reopen and some stay narrowed or scarred." }
    ],
    systems: [
      { system: "Respiratory and cardiovascular", effect: "Embolism can cause breathlessness, chest pain, low oxygen levels and right heart strain." },
      { system: "Vascular", effect: "Obstruction and valve damage cause venous hypertension, swelling and skin change." },
      { system: "Immune and coagulation", effect: "Inflammation and clotting amplify each other [r1]." },
      { system: "Musculoskeletal", effect: "Reduced activity leads to loss of strength and fitness." },
      { system: "Psychological", effect: "Fear of dislodging the clot often limits activity; clear advice helps." }
    ]
  },

  grading: {
    system: "Location-based classification (clinical convention)",
    grades: [
      { grade: "Distal", description: "Calf veins below the popliteal vein." },
      { grade: "Proximal", description: "Popliteal, femoral or iliac veins." },
      { grade: "Iliofemoral", description: "Involves the iliac or common femoral veins.", prognosis: "Iliac vein involvement predicts post-thrombotic syndrome [r4]." },
      { grade: "Provoked or unprovoked", description: "With or without a clear temporary trigger; guides how long anticoagulation continues." }
    ]
  },

  timeframes: {
    summary: "Phases are a clinical guide. Anticoagulation usually lasts months, and leg symptoms can take months to settle or become persistent.",
    healing: [
      { phase: "Acute: anticoagulation established", startDay: 0, endDay: 10, description: "Highest concern for extension or embolism; monitor symptoms and mobilise as cleared." },
      { phase: "Subacute: clot organising", startDay: 7, endDay: 90, description: "Pain and swelling usually ease; rebuild walking and strength." },
      { phase: "Long term: recovery or post-thrombotic syndrome", startDay: 90, endDay: 730, description: "Watch for persisting heaviness, swelling and skin change." }
    ],
    milestones: [
      { label: "Walking on the ward or at home", day: 1, note: "Once anticoagulation is started and medically cleared (clinical convention)." },
      { label: "Usual daily activity and graded exercise", day: 14, note: "Guided by symptoms." },
      { label: "Medical review of anticoagulation", day: 90, note: "Timing varies with local practice." }
    ],
    returnToSport: "Walking and light activity early; vigorous exercise over weeks as symptoms allow. Contact and collision sport is usually avoided while anticoagulated because of bleeding risk (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Aching, cramping or tight pain in the calf or thigh, often worse on standing or walking", "Swelling of one leg", "A feeling of warmth or heaviness", "Sometimes no symptoms at all", "Sudden breathlessness, chest pain, coughing blood or collapse suggests embolism"],
    signs: ["Unilateral calf or whole-leg swelling", "Pitting oedema in the affected leg", "Tenderness along the deep veins", "Warmth, redness or dusky discolouration", "Prominent superficial veins"]
  },

  assessment: {
    subjective: [
      "Recent surgery, fracture, plaster cast, hospital stay or immobility",
      "Cancer, previous DVT or PE, clotting disorder, pregnancy or recent birth, oestrogen therapy",
      "Onset and course of leg pain and swelling",
      "Breathlessness, chest pain, coughing blood, dizziness or fainting",
      "Current anticoagulant or prophylaxis, missed doses and any bleeding"
    ],
    observation: ["Compare calf and thigh girth, colour and vein filling", "Resting respiratory rate, work of breathing and oxygen saturation", "Skin condition and any wound or cast"],
    palpation: ["Gentle palpation for warmth, pitting and tenderness along the deep veins; no deep massage", "Measure both calves at a fixed distance below the tibial tuberosity"],
    rangeOfMotion: ["Active ankle, knee and hip range as pain allows; dorsiflexion often limited by calf pain", "Avoid forceful passive calf stretching as a test"],
    strength: ["Functional strength through sit-to-stand and heel raises once cleared", "Screen limb strength where immobility follows neurological illness"],
    neuro: ["Sensation and power if a cast, compartment problem or nerve injury is possible"],
    functional: ["Bed mobility, transfers and walking distance with observations", "Timed walk and breathlessness rating in outpatient recovery"],
    specialTests: [
      { name: "Wells DVT score with D-dimer", purpose: "Estimate probability and decide who needs ultrasound", procedure: "Score risk features and leg signs, class as DVT likely or unlikely, then add D-dimer (a medical test).", positive: "DVT likely, or a positive D-dimer, leads to ultrasound. Unlikely with negative D-dimer allows ultrasound to be omitted [r5].", lrPositive: "5.2 (high-probability Wells group) [r6]", lrNegative: "0.25 (low-probability Wells group) [r6]", refs: ["r5", "r6"] },
      { name: "Calf circumference comparison", purpose: "Quantify unilateral swelling", procedure: "Measure both calves at the same level below the tibial tuberosity.", positive: "A clear side-to-side difference; on its own it changes probability only modestly.", lrPositive: "1.80 [r6]", lrNegative: "0.57 [r6]", refs: ["r6"] },
      { name: "Compression duplex ultrasound", purpose: "Confirm or exclude DVT", procedure: "A sonographer presses the vein with the probe and assesses flow.", positive: "The vein does not fully compress.", refs: [] },
      { name: "Homans sign", purpose: "Historical test; not useful for diagnosis", procedure: "Passive dorsiflexion for calf pain. Not recommended.", positive: "Neither a positive nor a negative result should change management.", refs: [] }
    ],
    clinicalRules: [
      { name: "Two-level Wells DVT strategy", description: "Features such as active cancer, recent immobilisation or surgery, deep vein tenderness, swelling and previous DVT are scored, with points removed if another diagnosis is likely. DVT unlikely plus a negative D-dimer rules it out in outpatients [r5]. The score seems to stratify risk for proximal clots only [r6]." }
    ],
    outcomeMeasures: [
      { name: "Villalta scale", use: "Severity of post-thrombotic syndrome from symptoms and leg signs [r7]" },
      { name: "VEINES-QOL", use: "Venous disease-specific quality of life [r7]" },
      { name: "Six-minute walk test", use: "Exercise tolerance during recovery" }
    ],
    imaging: [
      { modality: "Compression duplex ultrasound", indication: "Suspected DVT that is likely clinically or D-dimer positive", findings: "Non-compressible vein with reduced flow; repeat scanning is used for some calf clots." },
      { modality: "Blood tests", indication: "Before and during treatment", findings: "D-dimer (diagnosis), full blood count and platelets, kidney function and coagulation as the team requires." },
      { modality: "CT pulmonary angiogram or V/Q scan", indication: "Symptoms of pulmonary embolism", findings: "Filling defects or mismatched perfusion." }
    ]
  },

  differentials: [
    { name: "Calf muscle strain", id: "calf-strain", distinguishing: "Clear onset during effort, focal muscle tenderness and pain on resisted plantarflexion. Swelling with risk factors still needs DVT excluded." },
    { name: "Cellulitis", distinguishing: "Spreading hot red skin, often with fever and a portal of entry." },
    { name: "Ruptured Baker's cyst", distinguishing: "Knee history, sudden calf pain and swelling, sometimes bruising at the ankle; ultrasound separates them." },
    { name: "Chronic venous insufficiency", id: "chronic-venous-insufficiency", distinguishing: "Long-standing swelling, skin changes and ulcers, often both legs." },
    { name: "Lymphoedema", id: "lymphoedema", distinguishing: "Gradual swelling involving the foot and toes, skin thickening, little colour change." },
    { name: "Peripheral arterial disease or acute arterial block", id: "peripheral-arterial-disease", distinguishing: "Pale or cool limb, weak pulses; an acute cold painful limb is an emergency." }
  ],
  redFlags: [
    "Sudden breathlessness, chest pain, coughing blood, fast heart rate or fainting: suspect pulmonary embolism. Stop, call an ambulance or the rapid response team.",
    "New one-sided leg swelling or pain in an at-risk person: stop treatment and arrange same-day medical assessment.",
    "A very swollen, painful, blue or white leg with weak pulses: possible massive iliofemoral clot threatening the limb. Emergency.",
    "On anticoagulants: head strike, new severe headache, black stools, blood in urine or unexplained back or flank pain: urgent medical review."
  ],

  management: {
    principles: "Prevent clots in people at risk, act the same day on suspicion, and once anticoagulation is under way get the person moving. The medical team sets the anticoagulant, its duration and any limits on activity. Physiotherapists confirm these, watch for embolism and bleeding, and rebuild activity and confidence [r2].",
    medical: [
      { name: "Anticoagulation", description: "The core treatment: it limits extension and recurrence [r1]. CHEST guidance covers choice and duration [r8]. For physio this means bleeding and falls precautions.", evidence: "strong", recommendation: "recommended", refs: ["r1", "r8"] },
      { name: "Catheter-directed thrombolysis", description: "Added to anticoagulation for proximal DVT it did not lower post-thrombotic syndrome (47% v 48%) and caused more major bleeding (1.7% v 0.3%); moderate-to-severe cases were fewer [r9]. Selected cases only.", evidence: "moderate", recommendation: "not-recommended", refs: ["r9"] },
      { name: "Inferior vena cava filter", description: "Considered by the medical team when anticoagulation cannot be given. It does not treat the leg clot.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Intermittent pneumatic compression for prevention", description: "In immobile people after stroke it reduced proximal DVT (8.5% v 12.1%), with more skin breaks [r10]. Check the arterial supply first, and do not apply to a leg with known DVT without medical advice.", evidence: "strong", recommendation: "recommended", refs: ["r10"] }
    ],
    physio: [
      { name: "Screening and risk assessment", description: "Check risk and symptoms in every setting [r2], and refer the same day when DVT is possible.", evidence: "moderate", recommendation: "recommended", refs: ["r2"] },
      { name: "Early mobility for prevention", description: "Walking, sitting out and active leg exercise alongside prescribed mechanical or drug prophylaxis, as the APTA guideline addresses prevention [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Early ambulation once anticoagulated", description: "Compared with bed rest, early walking was not associated with more new PE, clot progression or DVT-related death in 13 studies, and helped acute pain in those with moderate or severe pain [r11]. Start once anticoagulation has reached a therapeutic level and the person is haemodynamically stable with no signs of PE (clinical convention; follow local policy).", evidence: "moderate", recommendation: "recommended", refs: ["r11", "r2"] },
      { name: "Exercise training for post-thrombotic syndrome", description: "A six-month supervised program improved venous quality of life in a pilot trial of 43 people; the change in Villalta score was not significant [r7].", evidence: "limited", recommendation: "consider", refs: ["r7"] },
      { name: "Routine elastic compression stockings to prevent post-thrombotic syndrome", description: "A placebo-controlled trial found no prevention after a first proximal DVT [r12]. Compression may still be used for pain and swelling; a consensus statement holds that acute DVT itself is not a contraindication, but severe arterial disease is [r13].", evidence: "moderate", recommendation: "not-recommended", refs: ["r12", "r13"] },
      { name: "Massage of the affected leg", description: "Avoid deep massage over a suspected or recent clot because of concern about dislodging it.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Take the anticoagulant exactly as prescribed and do not stop it without medical advice.",
      "Walking is usually safe and helpful once treatment has started.",
      "Call an ambulance for sudden breathlessness, chest pain, coughing blood or fainting.",
      "Report bleeding, black stools or a knock to the head.",
      "Tell any clinician you have had a clot before surgery, long immobility, pregnancy or hormone therapy."
    ]
  },

  rehab: {
    overview: "Progress by safety and symptoms, not dates: anticoagulation active, observations stable, no signs of embolism or bleeding. Then rebuild walking, calf pump strength and fitness. Effort is guided by breathlessness and RPE.",
    stages: [
      {
        name: "Acute: cleared to move",
        timeframe: "Days 0–7",
        goals: ["Move safely once anticoagulation is established", "Restore bed mobility, transfers and short walks"],
        precautions: ["Confirm anticoagulant timing with the team", "No deep massage of the leg", "Falls prevention while anticoagulated"],
        exercises: [
          { name: "Ankle pumps", dosage: "10–20 reps every waking hour (clinical convention)", cues: "Full, comfortable range", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "2 × 5–10, 2–3 times daily", cues: "Stand fully, sit slowly", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Short frequent walks", dosage: "2–10 min, 3–6 times daily, RPE 2–3 of 10", cues: "Walk, rest, walk again; use an aid if needed", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["No new chest or breathing symptoms", "Observations stable and leg symptoms not worsening", "Walking safely with or without an aid"]
      },
      {
        name: "Early recovery",
        timeframe: "Weeks 1–6",
        goals: ["Build walking to about 30 minutes", "Restore calf strength and ankle range"],
        precautions: ["Avoid activities with a high risk of falls or blows while anticoagulated"],
        exercises: [
          { name: "Walking program", dosage: "Build to 30 min on most days, RPE 3–4 of 10", cues: "Add a few minutes every few days" },
          { name: "Double-leg calf raises", dosage: "2–3 × 10–15, 3–4 days a week", cues: "Slow up and down", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Static cycling", dosage: "10–20 min, light to moderate", cues: "Comfortable resistance", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Gentle calf stretch", dosage: "3 × 30 s, daily, once pain is settling", cues: "Mild stretch only" }
        ],
        progressionCriteria: ["30 minutes of walking without a marked rise in pain or swelling", "Comfortable double-leg calf raises"]
      },
      {
        name: "Conditioning and community",
        timeframe: "Weeks 6–12",
        goals: ["Meet general activity guidelines", "Return to work and usual roles"],
        precautions: ["Continue bleeding precautions"],
        exercises: [
          { name: "Aerobic exercise", dosage: "Toward 150 min moderate activity a week", cues: "Talk in sentences while working" },
          { name: "Single-leg calf raises", dosage: "3 × 8–12, 2–3 days a week", cues: "Compare sides" },
          { name: "Lower-limb resistance training", dosage: "2 days a week, 2–3 × 8–12 at moderate effort", cues: "No breath holding", figure: { pose: "ex-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Calf strength near the other side", "Stable symptoms across a week of activity"]
      },
      {
        name: "Long-term self-management",
        timeframe: "3 months onward",
        goals: ["Stay active and reduce recurrence risk factors", "Detect post-thrombotic syndrome early"],
        precautions: ["Plan prevention for surgery, illness and long travel with the doctor"],
        exercises: [
          { name: "Regular walking or cycling", dosage: "Most days, 30 min or more", cues: "Break up long sitting" },
          { name: "Calf pump breaks", dosage: "10–20 ankle pumps or heel raises each hour of sitting", cues: "Especially when travelling" },
          { name: "Strength maintenance", dosage: "2 days a week, whole body", cues: "Progress load slowly" }
        ],
        progressionCriteria: ["Independent program", "Knows warning signs of recurrence and embolism"]
      }
    ]
  },

  safety: {
    beforeTreatment: [
      "Check the diagnosis, clot site, imaging and any activity orders.",
      "Confirm the anticoagulant has been given and has reached a therapeutic level, with no missed doses; the waiting time differs between drugs (clinical convention; follow local policy).",
      "If anticoagulation is not being given or is interrupted (for example with a vena cava filter or active bleeding), get a specific medical decision before mobilising (clinical convention; follow local policy).",
      "Check respiratory rate, heart rate, blood pressure, oxygen saturation and new chest symptoms.",
      "Check platelets, haemoglobin, coagulation and bleeding signs as relevant."
    ],
    stopCriteria: [
      "New or worse breathlessness, chest pain, coughing blood, dizziness or fainting: stop and activate the rapid response team or call an ambulance.",
      "A clear fall in oxygen saturation or rise in heart rate from baseline (clinical convention; follow local policy): stop and escalate.",
      "Sudden increase in leg pain, swelling or colour change: stop and call the medical team.",
      "Any significant bleeding or head strike: stop and call the medical team."
    ],
    precautions: [
      "Anticoagulation: manage falls risk and avoid forceful or high-impact techniques.",
      "No deep massage or vigorous passive stretching of an acutely affected leg.",
      "Do not apply pneumatic compression to a leg with known or suspected DVT without medical agreement.",
      "Check arterial circulation before any compression. Do not apply sustained compression stockings or elastic bandages with an ankle-brachial index below 0.6, ankle pressure below 60 mmHg or toe pressure below 30 mmHg [r13]."
    ]
  },

  returnToSport: {
    criteria: ["Medical clearance, including a plan for anticoagulation and contact risk", "Symptoms stable with exercise", "No breathlessness or chest symptoms out of keeping with fitness", "Calf strength and endurance near the other side"],
    tests: ["Single-leg calf raise capacity compared with the other side", "Six-minute walk or graded run tolerance", "Calf girth and Villalta score"]
  },
  prognosis: "Most people recover well with anticoagulation, but VTE often recurs [r3]. Post-thrombotic syndrome is reported in 20–50% of people after DVT [r4]; a clot in the iliac vein, a body mass index of 35 or more and moderate or severe leg symptoms at diagnosis predict higher risk, in a score that still needs external validation [r4].",
  prevention: [
    "Assess VTE risk on admission and use prescribed drug or mechanical prophylaxis.",
    "Mobilise early after surgery and acute illness.",
    "Use intermittent pneumatic compression where ordered for immobile patients, checking skin [r10].",
    "Break up long sitting and keep the calf pump working."
  ],
  clinicalPearls: [
    "You cannot rule DVT in or out by examining the calf; individual signs are weak [r6].",
    "Calf swelling after an injury or in a cast still needs a probability assessment.",
    "Ask about breathing and chest symptoms in every person with a leg clot.",
    "Fear is common: say plainly that walking on treatment is encouraged."
  ],
  related: ["pulmonary-embolism", "calf-strain", "chronic-venous-insufficiency", "peripheral-arterial-disease"],

  references: [
    { id: "r1", citation: "Wolberg AS, Rosendaal FR, Weitz JI, et al. Venous thrombosis. Nat Rev Dis Primers. 2015;1:15006.", pmid: "27189130", doi: "10.1038/nrdp.2015.6", type: "narrative-review", year: 2015 },
    { id: "r2", citation: "Hillegass E, Lukaszewicz K, Puthoff M. Role of Physical Therapists in the Management of Individuals at Risk for or Diagnosed With Venous Thromboembolism: Evidence-Based Clinical Practice Guideline 2022. Phys Ther. 2022;102(8).", pmid: "35567347", doi: "10.1093/ptj/pzac057", type: "clinical-practice-guideline", year: 2022 },
    { id: "r3", citation: "Heit JA. Epidemiology of venous thromboembolism. Nat Rev Cardiol. 2015;12(8):464-74.", pmid: "26076949", doi: "10.1038/nrcardio.2015.83", type: "narrative-review", year: 2015 },
    { id: "r4", citation: "Rabinovich A, Ducruet T, Kahn SR. Development of a clinical prediction model for the postthrombotic syndrome in a prospective cohort of patients with proximal deep vein thrombosis. J Thromb Haemost. 2018;16(2):262-270.", pmid: "29193770", doi: "10.1111/jth.13909", type: "cohort", year: 2018 },
    { id: "r5", citation: "Wells PS, Anderson DR, Rodger M, et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. N Engl J Med. 2003;349(13):1227-35.", pmid: "14507948", doi: "10.1056/NEJMoa023153", type: "rct", year: 2003 },
    { id: "r6", citation: "Goodacre S, Sutton AJ, Sampson FC. Meta-analysis: The value of clinical assessment in the diagnosis of deep venous thrombosis. Ann Intern Med. 2005;143(2):129-39.", pmid: "16027455", doi: "10.7326/0003-4819-143-2-200507190-00012", type: "meta-analysis", year: 2005 },
    { id: "r7", citation: "Kahn SR, Shrier I, Shapiro S, et al. Six-month exercise training program to treat post-thrombotic syndrome: a randomized controlled two-centre trial. CMAJ. 2011;183(1):37-44.", pmid: "21098066", doi: "10.1503/cmaj.100248", type: "rct", year: 2011 },
    { id: "r8", citation: "Stevens SM, Woller SC, Baumann Kreuziger L, et al. Antithrombotic Therapy for VTE Disease: Compendium and Review of CHEST Guidelines 2012-2021. Chest. 2024;166(2):388-404.", pmid: "38458430", doi: "10.1016/j.chest.2024.03.003", type: "clinical-practice-guideline", year: 2024 },
    { id: "r9", citation: "Vedantham S, Goldhaber SZ, Julian JA, et al. Pharmacomechanical Catheter-Directed Thrombolysis for Deep-Vein Thrombosis. N Engl J Med. 2017;377(23):2240-2252.", pmid: "29211671", doi: "10.1056/NEJMoa1615066", type: "rct", year: 2017 },
    { id: "r10", citation: "CLOTS (Clots in Legs Or sTockings after Stroke) Trials Collaboration, Dennis M, Sandercock P, et al. Effectiveness of intermittent pneumatic compression in reduction of risk of deep vein thrombosis in patients who have had a stroke (CLOTS 3): a multicentre randomised controlled trial. Lancet. 2013;382(9891):516-24.", pmid: "23727163", doi: "10.1016/S0140-6736(13)61050-8", type: "rct", year: 2013 },
    { id: "r11", citation: "Liu Z, Tao X, Chen Y, et al. Bed rest versus early ambulation with standard anticoagulation in the management of deep vein thrombosis: a meta-analysis. PLoS One. 2015;10(4):e0121388.", pmid: "25860350", doi: "10.1371/journal.pone.0121388", type: "meta-analysis", year: 2015 },
    { id: "r12", citation: "Kahn SR, Shapiro S, Wells PS, et al. Compression stockings to prevent post-thrombotic syndrome: a randomised placebo-controlled trial. Lancet. 2014;383(9920):880-8.", pmid: "24315521", doi: "10.1016/S0140-6736(13)61902-9", type: "rct", year: 2014 },
    { id: "r13", citation: "Rabe E, Partsch H, Morrison N, et al. Risks and contraindications of medical compression treatment - A critical reappraisal. An international consensus statement. Phlebology. 2020;35(7):447-460.", pmid: "32122269", doi: "10.1177/0268355520909066", type: "consensus-statement", year: 2020 }
  ],

  animation: {
    title: "How a deep vein thrombosis forms",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "bed-supine" },
          { t: 2.5, pose: "bed-supine" },
          { t: 4, pose: "bed-semi" },
          { t: 6, pose: "bed-semi" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [2.5, 6], at: "calfR" }],
        captions: [
          { t: 0, text: "After surgery or illness, a person lies still and the calf pump does little work." },
          { t: 2.5, text: "Blood slows in the deep veins of the leg." },
          { t: 4, text: "The calf may ache and swell, or there may be no symptoms at all." }
        ]
      },
      { type: "zoom", label: "Zoom to calf", duration: 1.5, to: "calfR", captions: [{ t: 0, text: "Look inside the deep veins of the calf." }] },
      {
        type: "closeup", label: "Deep veins", duration: 9, scene: "leg-vessels",
        actions: [
          { t: 0, do: "camera", at: "midCalf", zoom: 2.7, dur: 1 },
          { t: 0, do: "fade", target: "tibia", to: 0.3 },
          { t: 0.3, do: "label", target: "calfVeins", at: "calfVeinSinus", text: "Deep calf veins" },
          { t: 1.8, do: "clot", target: "calfVeins", at: "calfVeinSinus", amount: 1 },
          { t: 2, do: "label", target: "calfVeins", at: "calfVeinSinus", text: "Clot forms" },
          { t: 3.5, do: "swell", target: "calfMuscles", amount: 0.6 },
          { t: 4.8, do: "camera", at: "popliteal", zoom: 2.4, dur: 1 },
          { t: 5.2, do: "clot", target: "poplitealVein", amount: 1 },
          { t: 5.4, do: "label", target: "poplitealVein", text: "Clot extends" },
          { t: 6.8, do: "camera", at: "femoralVeinMid", zoom: 1.6, dur: 1 },
          { t: 7, do: "highlight", target: "femoralVein" },
          { t: 7, do: "arrow", at: "femoralVeinMid", dir: "up", label: "Path to the lungs" }
        ],
        captions: [
          { t: 0, text: "Deep veins in the calf return blood towards the heart." },
          { t: 2, text: "A clot forms where flow is slow and blocks the vein." },
          { t: 3.5, text: "Pressure backs up, and the calf can swell and ache." },
          { t: 5, text: "The clot can grow up into the veins behind the knee and in the thigh." },
          { t: 7, text: "A piece that breaks off can travel to the lungs." }
        ]
      },
      {
        type: "micro", label: "Inside the vein", duration: 9, tissue: "vein",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.2, stage: "stasis" }, { t: 2.6, stage: "thrombus" }, { t: 4, stage: "propagation" },
          { t: 5.6, stage: "anticoagulated" }, { t: 7, stage: "recanalised" }, { t: 8, stage: "valve-failure" }
        ],
        captions: [
          { t: 0, text: "Valves keep blood moving one way." },
          { t: 1.2, text: "Still blood collects in the valve pockets." },
          { t: 2.6, text: "Fibrin and red cells build a clot, which can then grow." },
          { t: 5.6, text: "Anticoagulants limit growth while the body works on the clot." },
          { t: 7, text: "Flow may return over weeks to months." },
          { t: 8, text: "Damaged valves can leak, causing long-term swelling and aching." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C5" }
};
