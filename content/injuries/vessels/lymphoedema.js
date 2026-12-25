export default {
  id: "lymphoedema",
  name: "Lymphoedema",
  shortName: "Lymphoedema",
  aka: ["lymphedema", "breast cancer-related lymphoedema", "BCRL", "secondary lymphoedema", "primary lymphoedema", "lymphatic swelling"],
  region: "vessels",
  tissues: ["lymphatic", "skin"],
  onset: "gradual",
  mechanismType: ["surgical", "neoplastic", "infective", "genetic", "immobility"],
  populations: ["people treated for breast and other cancers", "people with overweight or obesity", "people with long-standing venous disease", "people born with lymphatic abnormalities", "people in areas with lymphatic filariasis"],
  sports: [],
  urgency: "routine",
  summary: "Long-term swelling caused by a lymphatic system that cannot clear tissue fluid, often after cancer treatment. Compression, exercise and skin care control it, and graded strength training is safe.",
  keyFacts: [
    { label: "Common cause", value: "Cancer treatment, especially axillary node clearance [r1]" },
    { label: "Incidence", value: "About 1 in 6 develop arm lymphoedema after breast cancer (pooled 16.6%) [r1]" },
    { label: "Core care", value: "Compression, exercise and skin care; decongestive therapy for moderate and late disease [r2]" },
    { label: "Exercise", value: "Slowly progressive, supervised weight training did not worsen swelling [r3,r4]" },
    { label: "Key test", value: "Limb volume or bioimpedance, compared over time [r2]" }
  ],
  overview: "Lymphoedema is swelling that happens when protein-rich fluid builds up in the tissues because the lymphatic system cannot carry it away. It can be primary (from how the lymphatics developed) or secondary to damage from cancer surgery, radiotherapy, infection or injury. Most research is in arm lymphoedema after breast cancer [r2].\n\nIt is a long-term condition that can usually be controlled. Physiotherapists with lymphoedema training measure, fit or arrange compression and deliver decongestive therapy. Every physiotherapist can help people stay active, spot early swelling and recognise cellulitis. Old advice to avoid lifting with the affected arm has been overturned by trials [r3,r4].",

  epidemiology: {
    text: "A meta-analysis estimated the incidence of arm lymphoedema after breast cancer at 16.6% (21.4% in prospective cohorts). It was about four times higher after axillary lymph node dissection than after sentinel node biopsy (19.9% versus 5.6%), and rose up to about two years after diagnosis or surgery [r1]. Extensive surgery and overweight or obesity were the risk factors with strong evidence [r1].",
    riskFactors: {
      intrinsic: [
        "Overweight or obesity (modifiable) [r1,r5]",
        "Inherited lymphatic abnormality (primary lymphoedema)",
        "Venous disease adding to lymphatic load"
      ],
      extrinsic: [
        "Axillary lymph node dissection or more nodes removed, and mastectomy [r1]",
        "Regional lymph node radiotherapy [r5]",
        "Cellulitis in the at-risk limb (modifiable through skin care) [r5]",
        "Taxane chemotherapy in some treatment groups [r6]"
      ]
    }
  },

  mechanism: {
    summary: "Lymph nodes and vessels are removed, scarred, infiltrated or poorly formed, so less fluid can leave the tissues than enters them. At first the limb looks normal; swelling appears when the remaining routes can no longer keep up, sometimes years later.",
    sequence: [
      "Surgery, radiotherapy, tumour, infection or a developmental fault reduces lymphatic transport.",
      "Remaining vessels and collateral routes take on the extra load for a time.",
      "Fluid and protein begin to collect; the limb may feel heavy or tight before swelling shows.",
      "Visible pitting swelling appears and at first settles with elevation.",
      "Persisting protein-rich fluid drives inflammation, fat deposition and fibrosis.",
      "Skin thickens, pitting lessens and infections become more likely."
    ],
    variants: [
      { name: "Primary", description: "Developmental lymphatic abnormality; may appear at birth, at puberty or in adulthood, often in the legs." },
      { name: "Secondary after cancer treatment", description: "Arm, breast, trunk, leg, genital or head and neck swelling depending on the nodes treated." },
      { name: "Infective", description: "Lymphatic filariasis in endemic regions, or damage after repeated cellulitis." },
      { name: "Venous or obesity-related", description: "Long-term venous overload or severe obesity overwhelms lymph transport." }
    ]
  },

  anatomy: {
    text: "Lymph capillaries in the skin and fat collect fluid and large molecules that blood capillaries leave behind. They drain into collecting vessels with one-way valves and intrinsic contraction, through regional nodes (axillary, inguinal, cervical) and back to the venous system at the root of the neck. Muscle contraction, breathing and movement help lymph along.",
    structures: [
      { name: "Lymph capillaries", role: "Take up fluid, protein and cells from the tissue." },
      { name: "Collecting lymphatics", role: "Pump lymph centrally through valves." },
      { name: "Regional lymph nodes", role: "Filter lymph and take part in immune defence." },
      { name: "Thoracic and right lymphatic ducts", role: "Return lymph to the veins." },
      { name: "Skin and subcutaneous fat", role: "Where excess fluid, fat and fibrosis accumulate." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Transport capacity falls below the lymph load, so water and protein stay in the interstitium. The protein-rich fluid keeps water in the tissue and provokes chronic inflammation; fat increases and collagen is laid down, which is why long-standing swelling pits less and responds less to elevation or drainage.\n\nThe stagnant tissue also handles bacteria poorly. In a prospective cohort after breast cancer, cellulitis was associated with larger arm volume [r5], and each infection is thought to damage lymphatics further.",
    structures: [
      { name: "Lymph nodes and vessels", effect: "Removed, scarred or obstructed; valves in dilated vessels stop working." },
      { name: "Skin", effect: "Thickening, skin folds and warty change in late disease [r2]." },
      { name: "Subcutaneous tissue", effect: "Fat deposits and fibrosis [r2]." },
      { name: "Joints near the swelling", effect: "Stiffness from bulk, scar and radiotherapy fibrosis." }
    ],
    muscles: [
      { name: "Shoulder girdle or lower-limb muscles", effect: "Deconditioning from avoidance and limb weight; muscle pump works less." },
      { name: "Chest wall and pectoral muscles", effect: "Tightness after surgery and radiotherapy can restrict shoulder movement." }
    ],
    cellular: [
      { phase: "Latent", timing: "Months to years", description: "Transport is impaired but swelling is not visible (ISL stage 0) [r2]." },
      { phase: "Fluid accumulation", timing: "Early", description: "Protein-rich pitting oedema that eases with elevation (stage I) [r2]." },
      { phase: "Fat and fibrosis", timing: "Progressive", description: "Consistent volume, pitting with developing fibrosis (stage II) [r2]." },
      { phase: "Advanced tissue change", timing: "Long term", description: "Fibrotic, non-pitting tissue with skin change (stage III) [r2]." }
    ],
    systems: [
      { system: "Immune", effect: "Poorer local defence and recurrent cellulitis." },
      { system: "Musculoskeletal", effect: "Heaviness, reduced range, altered posture and lower activity." },
      { system: "Integumentary", effect: "Fragile or thickened skin, fungal infection and, rarely, leakage of lymph." },
      { system: "Psychological and social", effect: "Body image, clothing, work and fear of making it worse." }
    ]
  },

  grading: {
    system: "International Society of Lymphology (ISL) staging [r7,r2]",
    grades: [
      { grade: "0 (latent or subclinical)", description: "Transport impaired; no visible swelling, possible symptoms." },
      { grade: "I", description: "Visible swelling that subsides with elevation; may pit." },
      { grade: "II", description: "Consistent volume change, elevation rarely reduces it, fibrosis developing." },
      { grade: "III", description: "Fibrotic, non-pitting tissue with skin thickening, folds, fat and warty overgrowth." }
    ]
  },

  timeframes: {
    summary: "A lifelong condition once established. The phases below are for a course of decongestive therapy followed by self-management.",
    healing: [
      { phase: "Assessment and first-line care", startDay: 0, endDay: 28, description: "Baseline volume, compression, exercise and skin education." },
      { phase: "Intensive decongestive phase (if needed)", startDay: 14, endDay: 56, description: "Frequent sessions with multilayer bandaging until volume stabilises; length varies (clinical convention)." },
      { phase: "Maintenance and self-management", startDay: 56, endDay: 730, description: "Garments, home exercise, self-drainage and monitoring [r2]." }
    ],
    milestones: [
      { label: "Gradual resistance training from about 1 month after surgery", day: 30, note: "Supervised and individualised [r2]." },
      { label: "Volume check", day: 90, note: "Surveillance every 3 months in the first year after surgery is suggested [r2]." },
      { label: "Garment review and replacement", day: 180, note: "Common interval (clinical convention)." },
      { label: "End of closest surveillance", day: 365, note: "Then twice yearly for up to 5 years in the guideline model [r2]." }
    ],
    returnToSport: "Sport and gym work can resume with gradual loading and monitoring; no fixed date. Wear compression if it has been advised."
  },

  clinicalPresentation: {
    symptoms: ["Heaviness, tightness or aching in the limb or trunk", "Rings, sleeves or shoes feeling tighter", "Reduced movement or fatigue of the limb", "Recurrent skin infections"],
    signs: ["Swelling that may include fingers or toes", "Pitting early, firmer non-pitting tissue later", "Positive Stemmer sign", "Deepened skin folds, thickened or warty skin", "Fewer visible veins or tendons than on the other side"]
  },

  assessment: {
    subjective: [
      "Cancer type, nodes removed, radiotherapy, chemotherapy and current treatment or recurrence",
      "Onset, speed, daily pattern and effect of elevation",
      "Previous cellulitis and how it was treated",
      "Heart, kidney, liver and thyroid disease, clot history and medicines that cause oedema",
      "Arterial disease, diabetes and neuropathy before any compression",
      "Goals, work, hand use and ability to apply garments"
    ],
    observation: ["Distribution and symmetry, including hand or foot and trunk", "Skin integrity, colour, folds, fungal infection and scars", "Posture and shoulder movement pattern"],
    palpation: ["Pitting and tissue firmness at standard sites", "Stemmer sign", "Warmth and tenderness (infection or clot)", "Cording in the axilla or arm"],
    rangeOfMotion: ["Shoulder, elbow, wrist and hand, or hip, knee and ankle", "Neck and chest wall mobility after surgery or radiotherapy"],
    strength: ["Grip strength and graded repetition testing of the affected limb", "Sit-to-stand or other whole-body strength measure"],
    neuro: ["Sensation and power for nerve injury or chemotherapy neuropathy; new progressive weakness or pain needs review"],
    functional: ["Dressing, lifting and reaching tasks", "Six-minute walk for general fitness"],
    specialTests: [
      { name: "Limb volume by circumference or water displacement", purpose: "Diagnose and monitor", procedure: "Measure both limbs at fixed points in the same position and calculate volume.", positive: "An increase from baseline or a between-limb difference beyond the agreed local threshold.", refs: [] },
      { name: "Bioimpedance spectroscopy", purpose: "Detect fluid change early", procedure: "Electrodes compare extracellular fluid between limbs.", positive: "A change from the person's baseline. In an interim analysis of a trial, fewer people monitored this way than by tape progressed to needing decongestive therapy, a difference that was not statistically significant [r8]. A later analysis of the same trial reported progression to chronic lymphoedema in 5.9% with bioimpedance and 9.8% with tape [r6].", refs: ["r8", "r6"] },
      { name: "Stemmer sign", purpose: "Bedside support for the diagnosis", procedure: "Try to lift a skin fold on the dorsum of the hand or foot at the base of the digits.", positive: "The skin cannot be pinched. A negative sign does not exclude early disease.", sensitivity: "92% against lymphoscintigraphy", specificity: "57%", refs: ["r9", "r10"] },
      { name: "Lymphoscintigraphy or ICG lymphography", purpose: "Confirm lymphatic impairment", procedure: "Medical imaging of tracer transport.", positive: "Delayed transport or backflow into the skin.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Limb volume", use: "Response to treatment [r2]" },
      { name: "Bioimpedance ratio", use: "Surveillance of fluid change [r2]" },
      { name: "Lymphoedema-specific quality of life questionnaire (for example LYMQOL)", use: "Symptoms and function" },
      { name: "DASH or QuickDASH", use: "Arm function" }
    ],
    imaging: [
      { modality: "Lymphoscintigraphy", indication: "Uncertain diagnosis or primary lymphoedema", findings: "Slow transport, dermal backflow, few nodes [r10]." },
      { modality: "Duplex ultrasound", indication: "New or asymmetric swelling", findings: "Deep vein thrombosis or venous reflux." },
      { modality: "CT, MRI or PET-CT", indication: "Unexplained progression or pain after cancer", findings: "Recurrent tumour obstructing lymph or veins." }
    ]
  },

  differentials: [
    { name: "Deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "Faster onset, pain, warmth and colour change; needs same-day assessment." },
    { name: "Chronic venous insufficiency", id: "chronic-venous-insufficiency", distinguishing: "Pigmentation and ulcers around the ankle, less toe swelling, eases with elevation." },
    { name: "Cancer recurrence", distinguishing: "Rapid progression, pain, new weakness, a mass or swollen neck or chest veins." },
    { name: "Heart failure or kidney disease", id: "heart-failure", distinguishing: "Both legs, breathlessness or weight gain." },
    { name: "Lipoedema", distinguishing: "Symmetrical painful fat of both legs that spares the feet." },
    { name: "Cellulitis", distinguishing: "Hot spreading redness and feeling unwell; can occur on top of lymphoedema." }
  ],
  redFlags: [
    "Hot, red, spreading skin, fever or feeling unwell: possible cellulitis; same-day medical treatment, emergency care if rigors, confusion or low blood pressure.",
    "New or sudden one-sided swelling, pain or colour change: exclude deep vein thrombosis the same day, including arm DVT in people with a central line or port. After cancer, also consider recurrence.",
    "Breathlessness or chest pain: call an ambulance or activate the rapid response team.",
    "Rapidly worsening swelling, new pain, weakness or a lump after cancer: refer back to the oncology team urgently.",
    "Arm, face and neck swelling with distended veins or breathlessness: possible superior vena cava obstruction, emergency."
  ],

  management: {
    principles: "Detect early, control volume, protect the skin and keep people moving. First-line care for early lymphoedema is a fitted compression garment, exercise and education; decongestive therapy is used when that is not enough and for moderate or late disease [r2]. Care is chosen with the person, because the plan only works if they can carry it out.",
    medical: [
      { name: "Antibiotic treatment of cellulitis", description: "Prompt treatment by the medical team; pause bandaging if it is too painful and follow local advice.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Preventive antibiotic for recurrent cellulitis", description: "After two or more episodes of leg cellulitis, low-dose penicillin reduced recurrence during 12 months of use (22% versus 37%); the effect faded after stopping. The trial was in leg cellulitis, not specifically lymphoedema [r11].", evidence: "moderate", recommendation: "consider", refs: ["r11"] },
      { name: "Lymphatic surgery or liposuction", description: "Options in specialist centres for selected people, usually with continued compression.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Diuretics as lymphoedema treatment", description: "They remove water but not the protein that holds it, and are not a treatment for lymphoedema alone.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    physio: [
      { name: "Prospective surveillance", description: "Baseline before surgery then regular volume or bioimpedance checks may improve outcomes [r2].", evidence: "limited", recommendation: "recommended", refs: ["r2", "r8"] },
      { name: "Progressive resistance training", description: "Safe when individualised and supervised from at least 1 month after surgery [r2]. In 141 women with stable arm lymphoedema, twice-weekly lifting in a garment did not increase swelling and reduced exacerbations (14% versus 29%) [r3]; in at-risk women it did not increase onset [r4].", evidence: "strong", recommendation: "recommended", refs: ["r2", "r3", "r4"] },
      { name: "Aerobic exercise", description: "Individualised programs for people at risk or with subclinical disease [r2].", evidence: "strong", recommendation: "recommended", refs: ["r2"] },
      { name: "Compression garments and short-stretch bandaging", description: "Tailored to stage; bandaging with exercise is a key part of decongestive therapy [r2]. Check arterial supply and heart status first [r12].", evidence: "strong", recommendation: "recommended", refs: ["r2", "r12"] },
      { name: "Manual lymphatic drainage", description: "May add volume reduction to bandaging (about 7% more in two small trials) [r13]; shortening or omitting it may give similar long-term results [r2]. It may not prevent lymphoedema after node dissection [r2].", evidence: "conflicting", recommendation: "consider", refs: ["r13", "r2"] },
      { name: "Intermittent pneumatic compression", description: "May be considered for home maintenance [r2].", evidence: "limited", recommendation: "consider", refs: ["r2"] },
      { name: "Low-level laser therapy", description: "May be considered with compression for established arm lymphoedema [r2].", evidence: "moderate", recommendation: "consider", refs: ["r2"] },
      { name: "Kinesiology tape instead of bandaging", description: "Should not replace short-stretch bandaging in stage II–III; monitor the skin if used [r2].", evidence: "moderate", recommendation: "not-recommended", refs: ["r2"] },
      { name: "Blanket advice to avoid lifting with the affected arm", description: "Not supported: graded lifting was safe in trials [r3,r4].", evidence: "strong", recommendation: "not-recommended", refs: ["r3", "r4"] }
    ],
    education: [
      "Keep using the limb and build strength gradually.",
      "Moisturise, treat cuts early and check for fungal infection.",
      "A hot, red limb or fever needs medical care the same day.",
      "Wear and replace garments as advised.",
      "Blood tests, blood pressure cuffs and flights were not linked to arm swelling in one large cohort [r5]; follow your team's advice."
    ]
  },

  rehab: {
    overview: "Progress by limb response and symptoms. Start low, add load slowly, and compare volume and symptoms at set intervals. Effort is guided by RPE out of 10. Use compression during exercise when it has been prescribed for established lymphoedema [r3].",
    stages: [
      {
        name: "Settle, protect and move",
        timeframe: "After surgery or at diagnosis, weeks 0–4",
        goals: ["Restore joint range", "Learn skin care and warning signs", "Record baseline measures"],
        precautions: ["Follow surgical limits on shoulder range while drains and wounds heal", "No compression over a wound or infected skin without medical advice"],
        exercises: [
          { name: "Diaphragmatic breathing", dosage: "5–10 slow breaths, 3 times a day (clinical convention)", cues: "Belly and lower ribs move", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Active shoulder or ankle range", dosage: "2 × 10, twice daily", cues: "Comfortable range only", figure: { pose: "ex-shoulder-flexion", view: "lateral" } },
          { name: "Wall slides", dosage: "2 × 8–10 daily", cues: "Stop at a gentle stretch", figure: { pose: "ex-wall-slide", view: "lateral", props: ["wall"] } },
          { name: "Daily walking", dosage: "10–20 min, RPE 3–4", cues: "Swing the arms naturally", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Wounds healed and medically cleared", "Functional range returning", "No infection or rapid volume change"]
      },
      {
        name: "Start resistance training",
        timeframe: "About weeks 4–12",
        goals: ["Introduce progressive loading safely", "Stable or reducing volume"],
        precautions: ["Supervised start, weekly monitoring [r2]", "Drop back a level if heaviness or volume rises and does not settle"],
        exercises: [
          { name: "Band or dumbbell row", dosage: "2 × 10–15, twice a week, light load", cues: "Shoulder blades back and down", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Scaption raise", dosage: "2 × 10–15, twice a week, start with 0.5–1 kg", cues: "Thumb up, smooth", figure: { pose: "ex-scaption", view: "lateral", props: ["dumbbell"] } },
          { name: "Grip squeeze", dosage: "2 × 10–15", cues: "Squeeze then fully open", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Sit-to-stand or squat", dosage: "2 × 10–12, twice a week", cues: "Breathe out on effort", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Two to three weeks of loading without a sustained rise in volume or symptoms", "Good technique at current load"]
      },
      {
        name: "Build strength and fitness",
        timeframe: "Months 3–6",
        goals: ["Meet activity guidelines", "Restore capacity for work and leisure"],
        precautions: ["Restart lower after infection or a break of more than a week (clinical convention)"],
        exercises: [
          { name: "Progressive whole-body strength", dosage: "2 days a week, 2–3 × 8–12, increase by the smallest step", cues: "Progress only when symptoms are steady", figure: { pose: "ex-overhead-press", view: "lateral", props: ["dumbbell"] } },
          { name: "Push-up progression", dosage: "2–3 × 6–12 from wall to bench to floor", cues: "Trunk straight", figure: { pose: "ex-press-up", view: "lateral" } },
          { name: "Aerobic training", dosage: "Towards 150 min moderate activity a week", cues: "Talk in sentences" }
        ],
        progressionCriteria: ["Strength symmetrical enough for daily demands", "Independent with volume self-monitoring"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Keep volume stable", "Stay active and infection free"],
        precautions: ["Review promptly for new swelling, pain or infection"],
        exercises: [
          { name: "Strength maintenance", dosage: "2 days a week", cues: "In the garment if advised" },
          { name: "Preferred aerobic activity", dosage: "Most days, 30 min", cues: "Swimming and walking are popular; cover skin breaks" },
          { name: "Self-lymphatic drainage", dosage: "Daily if taught, as part of the home program [r2]; often 10–20 min (clinical convention)", cues: "Gentle skin stretch, not deep massage" }
        ],
        progressionCriteria: ["Knows cellulitis and recurrence warning signs", "Garment fits and is replaced on schedule"]
      }
    ]
  },

  safety: {
    beforeTreatment: [
      "Rule out active infection, new deep vein thrombosis and untreated or suspected cancer recurrence; discuss with the team (clinical convention; follow local policy).",
      "Screen arterial supply before compression: check pulses and measure ABPI if weak [r12].",
      "Ask about heart failure, neuropathy, diabetes, kidney disease and material allergy [r12].",
      "After surgery check wound, drains, seroma, range restrictions and blood counts during chemotherapy (clinical convention; follow local policy)."
    ],
    stopCriteria: [
      "Fever, rigors or spreading hot redness: stop, remove pressure if painful and get same-day medical care.",
      "New breathlessness, chest pain or coughing blood: call an ambulance or the rapid response team.",
      "Numbness, colour change, coldness or increasing pain under compression: remove it and review [r12].",
      "New sudden swelling, severe pain or new weakness: stop and refer urgently."
    ],
    precautions: [
      "Do not use sustained compression with ABPI below 0.6, ankle pressure below 60 mmHg, toe pressure below 30 mmHg or transcutaneous oxygen below 20 mmHg [r12].",
      "Also contraindicated: NYHA IV heart failure, confirmed material allergy, severe diabetic neuropathy or microangiopathy with risk of skin necrosis, and pressure over a superficial arterial bypass; avoid routine use in NYHA III [r12].",
      "Do not use manual drainage or pneumatic compression during acute cellulitis, a suspected clot or decompensated heart failure (clinical convention; follow local policy).",
      "Cellulitis: compression is used only together with antibiotic treatment, at a comfortable pressure; some centres wait until fever and systemic symptoms have settled [r12].",
      "Decompensated heart failure: no bandaging or compression garments until medically stabilised (guidelines summarised in [r12]).",
      "Active cancer in the drainage area: agree manual drainage and pneumatic compression with the oncology team (clinical convention).",
      "Neutropenia and low platelets change load and pressure choices; follow oncology limits."
    ]
  },

  returnToSport: {
    criteria: ["Wounds healed and medical clearance after surgery", "Stable limb volume over several weeks of loading", "Knows how to monitor and when to stop"],
    tests: ["Limb volume or bioimpedance before and after building load", "Repetition strength test of the affected limb"]
  },
  prognosis: "Early swelling may settle with compression, but established lymphoedema usually needs lifelong management. Incidence after breast cancer rises over about the first two years [r1]. In trials, people who kept wearing a fitted sleeve tended to hold their volume reduction [r13].",
  prevention: [
    "Offer baseline measurement and surveillance before and after cancer treatment [r2].",
    "After axillary node dissection, a fitted garment with arm exercise and breathing may reduce risk in high-risk people [r2].",
    "Support healthy body weight and regular exercise.",
    "Protect the skin and treat infection early."
  ],
  clinicalPearls: [
    "Heaviness and tightness often come before visible swelling: measure, don't just look.",
    "A negative Stemmer sign does not rule it out [r9].",
    "Compare with the person's own pre-treatment baseline; dominant arms differ.",
    "If volume rises despite good adherence, think about infection, weight change, garment fit, clot and recurrence."
  ],
  related: ["breast-cancer-surgery", "chronic-venous-insufficiency", "deep-vein-thrombosis", "cancer-related-fatigue"],

  references: [
    { id: "r1", citation: "DiSipio T, Rye S, Newman B, et al. Incidence of unilateral arm lymphoedema after breast cancer: a systematic review and meta-analysis. Lancet Oncol. 2013;14(6):500-15.", pmid: "23540561", doi: "10.1016/S1470-2045(13)70076-7", type: "meta-analysis", year: 2013 },
    { id: "r2", citation: "Davies C, Levenhagen K, Ryans K, et al. Interventions for Breast Cancer-Related Lymphedema: Clinical Practice Guideline From the Academy of Oncologic Physical Therapy of APTA. Phys Ther. 2020;100(7):1163-1179.", pmid: "32589208", doi: "10.1093/ptj/pzaa087", type: "clinical-practice-guideline", year: 2020 },
    { id: "r3", citation: "Schmitz KH, Ahmed RL, Troxel A, et al. Weight lifting in women with breast-cancer-related lymphedema. N Engl J Med. 2009;361(7):664-73.", pmid: "19675330", doi: "10.1056/NEJMoa0810118", type: "rct", year: 2009 },
    { id: "r4", citation: "Schmitz KH, Ahmed RL, Troxel AB, et al. Weight lifting for women at risk for breast cancer-related lymphedema: a randomized trial. JAMA. 2010;304(24):2699-705.", pmid: "21148134", doi: "10.1001/jama.2010.1837", type: "rct", year: 2010 },
    { id: "r5", citation: "Ferguson CM, Swaroop MN, Horick N, et al. Impact of Ipsilateral Blood Draws, Injections, Blood Pressure Measurements, and Air Travel on the Risk of Lymphedema for Patients Treated for Breast Cancer. J Clin Oncol. 2016;34(7):691-8.", pmid: "26644530", doi: "10.1200/JCO.2015.61.5948", type: "cohort", year: 2016 },
    { id: "r6", citation: "Boyages J, Vicini FA, Manavi BA, et al. Axillary Treatment and Chronic Breast Cancer-Related Lymphedema: Implications for Prospective Surveillance and Intervention From a Randomized Controlled Trial. JCO Oncol Pract. 2023;19(12):1116-1124.", pmid: "37816208", doi: "10.1200/OP.23.00060", type: "rct", year: 2023 },
    { id: "r7", citation: "Executive Committee of the International Society of Lymphology. The diagnosis and treatment of peripheral lymphedema: 2020 Consensus Document of the International Society of Lymphology. Lymphology. 2020;53(1):3-19.", pmid: "32521126", type: "consensus-statement", year: 2020 },
    { id: "r8", citation: "Ridner SH, Dietrich MS, Cowher MS, et al. A Randomized Trial Evaluating Bioimpedance Spectroscopy Versus Tape Measurement for the Prevention of Lymphedema Following Treatment for Breast Cancer: Interim Analysis. Ann Surg Oncol. 2019;26(10):3250-3259.", pmid: "31054038", doi: "10.1245/s10434-019-07344-5", type: "rct", year: 2019 },
    { id: "r9", citation: "Goss JA, Greene AK. Sensitivity and Specificity of the Stemmer Sign for Lymphedema: A Clinical Lymphoscintigraphic Study. Plast Reconstr Surg Glob Open. 2019;7(6):e2295.", pmid: "31624689", doi: "10.1097/GOX.0000000000002295", type: "diagnostic-accuracy", year: 2019 },
    { id: "r10", citation: "Jayaraj A, Raju S, May C, et al. The diagnostic unreliability of classic physical signs of lymphedema. J Vasc Surg Venous Lymphat Disord. 2019;7(6):890-897.", pmid: "31281100", doi: "10.1016/j.jvsv.2019.04.013", type: "diagnostic-accuracy", year: 2019 },
    { id: "r11", citation: "Thomas KS, Crook AM, Nunn AJ, et al. Penicillin to prevent recurrent leg cellulitis. N Engl J Med. 2013;368(18):1695-703.", pmid: "23635049", doi: "10.1056/NEJMoa1206300", type: "rct", year: 2013 },
    { id: "r12", citation: "Rabe E, Partsch H, Morrison N, et al. Risks and contraindications of medical compression treatment - A critical reappraisal. An international consensus statement. Phlebology. 2020;35(7):447-460.", pmid: "32122269", doi: "10.1177/0268355520909066", type: "consensus-statement", year: 2020 },
    { id: "r13", citation: "Ezzo J, Manheimer E, McNeely ML, et al. Manual lymphatic drainage for lymphedema following breast cancer treatment. Cochrane Database Syst Rev. 2015;2015(5):CD003475.", pmid: "25994425", doi: "10.1002/14651858.CD003475.pub2", type: "systematic-review", year: 2015 }
  ],

  animation: {
    title: "How lymphoedema develops after node surgery",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "anterior", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 3, pose: "stand" },
          { t: 6, pose: "arm-drift" }
        ],
        highlights: [{ t: [2, 6], at: "armR" }],
        captions: [
          { t: 0, text: "Months or years after cancer treatment, an arm can start to feel heavy." },
          { t: 2.5, text: "A sleeve or ring feels tight before swelling is obvious." },
          { t: 4.5, text: "Comparing both arms shows the difference." }
        ]
      },
      { type: "zoom", label: "Zoom to armpit", duration: 1.5, to: "shoulderR", captions: [{ t: 0, text: "Most of the arm's lymph drains through nodes in the armpit." }] },
      {
        type: "closeup", label: "Armpit nodes", duration: 9, scene: "axilla-lymph",
        actions: [
          { t: 0, do: "camera", at: "nodeCluster", zoom: 2.2, dur: 1 },
          { t: 0, do: "highlight", target: "lymphVessels" },
          { t: 0, do: "flow", target: "lymphVessels" },
          { t: 0.3, do: "arrow", at: "nodeCluster", dir: "left", hold: 1.6, label: "Lymph nodes and vessels" },
          { t: 2, do: "highlight", target: "axillaryNodes" },
          { t: 2.5, do: "arrow", at: "nodeCluster", dir: "left", hold: 2.2, label: "Nodes treated" },
          { t: 3, do: "resect", target: "axillaryNodes", amount: 0.7 },
          { t: 4.5, do: "occlude", target: "lymphVessels", at: 0.7 },
          { t: 5, do: "camera", zoom: 1, dur: 1 },
          { t: 5.5, do: "swell", target: "armSoftTissue", amount: 0.7 },
          { t: 5.5, do: "label", target: "armSoftTissue", at: "upperArm", text: "Fluid builds up" }
        ],
        captions: [
          { t: 0, text: "Lymph vessels carry fluid and protein from the arm towards the neck." },
          { t: 2.5, text: "Surgery and radiotherapy can remove or scar the nodes." },
          { t: 4.5, text: "The remaining routes may not keep up with the load." },
          { t: 6, text: "Protein-rich fluid collects in the arm." }
        ]
      },
      {
        type: "micro", label: "In the tissue", duration: 9, tissue: "lymphatic",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "obstruction" }, { t: 3, stage: "protein-rich-oedema" },
          { t: 4.5, stage: "inflammation" }, { t: 6, stage: "fibrosis" }, { t: 7.5, stage: "decongestion" }
        ],
        captions: [
          { t: 0, text: "Small lymph vessels take up fluid the blood capillaries leave behind." },
          { t: 1.5, text: "When drainage is blocked, fluid and protein stay in the tissue." },
          { t: 4.5, text: "Long-term inflammation leads to fat and scar tissue." },
          { t: 7.5, text: "Compression and movement help move fluid out and keep it out." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C6" }
};
