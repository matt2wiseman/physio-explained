export default {
  id: "chronic-venous-insufficiency",
  name: "Chronic venous insufficiency and venous leg ulcers",
  shortName: "Venous insufficiency",
  aka: ["CVI", "chronic venous disease", "venous leg ulcer", "VLU", "stasis ulcer", "venous hypertension", "venous eczema"],
  region: "vessels",
  tissues: ["vascular", "skin"],
  onset: "gradual",
  mechanismType: ["vascular", "degenerative", "immobility"],
  populations: ["older adults", "people with a previous deep vein thrombosis", "people with a family history of varicose veins", "people with overweight", "people with reduced mobility or a stiff ankle"],
  sports: [],
  urgency: "routine",
  summary: "Leaking or blocked leg veins keep pressure high at the ankle, causing swelling, skin change and ulcers. Compression is the mainstay; calf and ankle exercise helps the muscle pump.",
  keyFacts: [
    { label: "Main driver", value: "High pressure in the leg veins from leaking valves or blockage [r1]" },
    { label: "Mainstay", value: "Compression, after the arterial supply has been checked [r2,r3]" },
    { label: "Exercise", value: "Added to compression, exercise was associated with more ulcers healed at 12 weeks (imprecise estimate) [r4]" },
    { label: "Imaging", value: "Duplex ultrasound for reflux and obstruction" },
    { label: "Key test", value: "Ankle–brachial pressure index before compression" }
  ],
  overview: "Chronic venous insufficiency (CVI) is the more advanced end of chronic venous disease: the veins of the leg cannot return blood well, so pressure in them stays high. It shows as oedema, pigmentation, eczema, hardened skin and, at the worst, a venous leg ulcer around the ankle. High venous pressure from blocked or damaged valves causes most leg ulcers [r1].\n\nPhysiotherapists see it on wards, in wound and lymphoedema clinics and in people referred for other problems. The job is to spot it, make sure the arterial supply has been assessed, support compression, and rebuild ankle movement, calf strength and walking.",

  epidemiology: {
    text: "Signs of chronic venous disease are very common. In an international survey of 91,545 adults attending general practice, 63.9% had visible signs (CEAP C1–C6) and a further 19.7% had symptoms without signs; severe stages (C4–C6) did not differ between men and women [r5]. Up to 1% of adults have a leg ulcer at some time, most of them venous [r1]. In the population-based Edinburgh Vein Study, chronic venous disease progressed in 57.8% of 334 people with varicose veins or CVI over about 13 years [r6].",
    riskFactors: {
      intrinsic: [
        "Increasing age [r6]",
        "Family history of varicose veins (linked to progression) [r6]",
        "Previous deep vein thrombosis (linked to progression) [r6]",
        "Superficial reflux, especially when combined with deep reflux [r6]"
      ],
      extrinsic: [
        "Overweight (modifiable; linked to CVI in people with varicose veins) [r6]",
        "Long periods of standing or sitting with little calf activity (modifiable)",
        "Reduced mobility or ankle stiffness, which limits the calf pump (modifiable)"
      ]
    }
  },

  mechanism: {
    summary: "Valves in the leg veins leak, or a vein is blocked, often after a deep vein thrombosis. The calf muscle pump can then no longer lower the pressure at the ankle during walking, and that sustained pressure damages the skin from within over months to years.",
    sequence: [
      "Valves in the superficial, deep or perforating veins become incompetent, or a deep vein stays narrowed after a clot.",
      "Blood falls back down the leg each time the calf relaxes.",
      "Pressure in the ankle veins stays high during standing and walking.",
      "Fluid and cells leak into the tissues, and the ankle swells as the day goes on.",
      "Inflammation leads to pigmentation, eczema and hardening of the skin.",
      "A minor knock or scratch, or no clear trigger, opens an ulcer that is slow to heal."
    ],
    variants: [
      { name: "Primary venous disease", description: "Vein wall and valve changes without a previous clot." },
      { name: "Post-thrombotic", description: "Obstruction and valve damage after a deep vein thrombosis." },
      { name: "Pump failure", description: "Immobility, a fused or stiff ankle, paralysis or calf weakness, with or without leaking valves." },
      { name: "Mixed arterial and venous ulcer", description: "Venous disease with peripheral arterial disease; compression must be modified or withheld [r3]." }
    ]
  },

  anatomy: {
    text: "Superficial veins such as the great saphenous vein drain through perforating veins into the deep veins of the calf, popliteal fossa and thigh. One-way valves direct blood upwards and inwards. When the calf contracts it squeezes the deep veins and ejects blood towards the heart; when it relaxes, competent valves stop it falling back, so pressure at the ankle drops. This pump needs a working calf and a moving ankle.",
    structures: [
      { name: "Venous valves", role: "Keep blood moving towards the heart." },
      { name: "Great and small saphenous veins", role: "Superficial drainage of the skin and fat." },
      { name: "Perforating veins", role: "Carry blood from superficial to deep veins." },
      { name: "Deep calf and popliteal veins", role: "Main chambers and outflow of the calf pump." },
      { name: "Calf muscles and ankle joint", role: "Drive the pump during walking." },
      { name: "Gaiter skin", role: "Skin of the lower third of the leg, under the greatest venous pressure." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Obstruction or damaged valves keep venous pressure high [r1]. The raised pressure is passed to the capillaries, which leak fluid, protein and red cells. Inflammation in the vein wall and skin follows: iron pigment stains the skin, the fat and dermis become fibrotic (lipodermatosclerosis), and the tissue becomes fragile.\n\nA venous ulcer is a shallow wound, usually above the medial malleolus, in this poorly nourished skin. Healing stalls while the pressure remains high, which explains why dressings alone do not fix it and compression does more.",
    structures: [
      { name: "Vein valves and wall", effect: "Reflux and dilatation; reflux was linked to progression of disease [r6]." },
      { name: "Skin and subcutaneous tissue", effect: "Oedema, pigmentation, eczema, fibrosis, atrophie blanche and ulceration." },
      { name: "Lymphatics", effect: "Long-standing overload can add a lymphatic component to the swelling." },
      { name: "Ankle joint", effect: "Pain, fibrosis and swelling can reduce range, which weakens the pump further." }
    ],
    muscles: [
      { name: "Calf muscles", effect: "Weakness and poor pump function accompany progression of CVI [r7]." },
      { name: "Ankle dorsiflexors and plantarflexors", effect: "Less movement through range during gait, often a flat-footed, short-step pattern." }
    ],
    cellular: [
      { phase: "Pressure and leak", timing: "Months to years", description: "Capillary pressure rises and fluid, protein and red cells move into the tissue." },
      { phase: "Inflammation", timing: "Ongoing", description: "White cells and inflammatory mediators damage the vein wall, valves and skin." },
      { phase: "Fibrosis and skin change", timing: "Years", description: "Dermis and fat harden; the skin loses its reserve against minor trauma." },
      { phase: "Ulceration and repair", timing: "Weeks to many months", description: "The wound stays in a prolonged inflammatory state until venous pressure is controlled." }
    ],
    systems: [
      { system: "Vascular", effect: "Venous hypertension; arterial disease may coexist and changes what is safe [r3]." },
      { system: "Lymphatic and immune", effect: "Swelling and broken skin raise the risk of cellulitis." },
      { system: "Musculoskeletal", effect: "Pain and bandaging reduce activity, with loss of calf strength, ankle range and walking tolerance." },
      { system: "Nervous", effect: "Ulcer pain is common and can disturb sleep and movement." },
      { system: "Psychological and social", effect: "Exudate, odour and footwear problems can lead to low mood and isolation." }
    ]
  },

  grading: {
    system: "CEAP clinical classes (2020 update) [r8]",
    grades: [
      { grade: "C0–C1", description: "No visible signs, or spider and reticular veins." },
      { grade: "C2", description: "Varicose veins (C2r if recurrent)." },
      { grade: "C3", description: "Oedema." },
      { grade: "C4", description: "Skin changes: C4a pigmentation or eczema, C4b lipodermatosclerosis or atrophie blanche, C4c corona phlebectatica." },
      { grade: "C5", description: "Healed venous ulcer." },
      { grade: "C6", description: "Active venous ulcer (C6r if recurrent)." }
    ]
  },

  timeframes: {
    summary: "A long-term condition. Phases below follow the course of treating an active ulcer; times vary widely with ulcer size, age and how long it has been open.",
    healing: [
      { phase: "Assessment and compression started", startDay: 0, endDay: 14, description: "Arterial check, diagnosis, wound care and a compression level the person can wear." },
      { phase: "Oedema control and ulcer healing", startDay: 14, endDay: 180, description: "Regular dressing and compression review with calf and walking exercise." },
      { phase: "Long-term maintenance", startDay: 180, endDay: 730, description: "Hosiery, skin care and exercise to prevent recurrence." }
    ],
    milestones: [
      { label: "Arterial supply checked and compression fitted", day: 7, note: "Aim; depends on local services (clinical convention)." },
      { label: "Median healing with early ablation in one trial", day: 56, note: "Trial of people with treatable superficial reflux, all in compression [r9]." },
      { label: "Median healing with deferred ablation in the same trial", day: 82, note: "[r9]" },
      { label: "Specialist review if healing stalls", day: 84, note: "Commonly around 12 weeks (clinical convention)." }
    ],
    returnToSport: "Keep active throughout with compression on. Swimming waits until the skin is closed (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Aching, heaviness or tired legs, worse after standing and eased by raising the leg", "Swelling that builds through the day", "Itching, burning or night cramps", "Painful or weeping ulcer near the ankle"],
    signs: ["Varicose veins or a flare of fine veins around the ankle", "Pitting oedema", "Brown pigmentation, eczema or hard tight skin in the gaiter area", "White scar-like patches (atrophie blanche)", "Shallow, irregular, exuding ulcer, often above the medial malleolus"]
  },

  assessment: {
    subjective: [
      "Previous DVT, leg fracture, surgery, pregnancy or vein treatment",
      "Ulcer history: onset, duration, previous ulcers and what compression was tolerated",
      "Claudication, rest pain or night pain eased by hanging the leg down (suggests arterial disease)",
      "Heart failure, kidney disease, diabetes, neuropathy and current medicines",
      "Daily standing and sitting time, walking distance, footwear and who helps with hosiery"
    ],
    observation: ["Skin colour, eczema, pigmentation, ulcer site, size and exudate", "Oedema pattern, including whether the foot and toes are involved", "Gait: heel strike, push-off and step length", "Signs of infection: spreading redness, heat, new odour"],
    palpation: ["Foot pulses and capillary refill, noting that palpable pulses do not replace pressure measurement", "Pitting depth, skin temperature and firmness", "Calf tenderness or sudden asymmetry (refer to exclude DVT)"],
    rangeOfMotion: ["Ankle dorsiflexion and plantarflexion, active and passive", "Knee and hip range needed to reach the feet and apply hosiery"],
    strength: ["Single-leg heel raise count and height, or seated plantarflexion if unsafe", "Sit-to-stand for lower-limb strength", "Hand grip and reach, which decide whether the person can manage hosiery"],
    neuro: ["Protective sensation with a monofilament, especially with diabetes", "Power and sensation if foot drop or neuropathy is suspected"],
    functional: ["Six-minute walk or usual walking distance", "Timed Up and Go in older people", "Ability to elevate the legs in bed or a chair"],
    specialTests: [
      { name: "Ankle–brachial pressure index (ABPI)", purpose: "Screen for arterial disease before compression", procedure: "Doppler ankle systolic pressure divided by brachial systolic pressure, measured by a trained clinician.", positive: "Below 0.9 indicates impaired perfusion needing careful monitoring; below 0.6 rules out sustained compression [r3]. Falsely high readings occur with calcified arteries, where toe pressure is used.", refs: ["r3"] },
      { name: "Venous duplex ultrasound", purpose: "Show where reflux or obstruction is", procedure: "A sonographer assesses compressibility and flow direction, usually with the person standing for reflux.", positive: "Reflux or obstruction in superficial, deep or perforating veins.", refs: [] },
      { name: "Stemmer sign", purpose: "Screen for a lymphatic component", procedure: "Try to pinch a fold of skin at the base of the second toe.", positive: "A fold that cannot be lifted suggests lymphoedema as well.", refs: [] },
      { name: "Heel raise capacity", purpose: "Practical measure of calf pump capacity", procedure: "Repeated single-leg heel raises at a set rhythm, holding a wall lightly.", positive: "Fewer or lower raises than the other side or than at baseline.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Ulcer area or tracing", use: "Healing progress" },
      { name: "Venous Clinical Severity Score", use: "Severity of venous disease over time" },
      { name: "Disease-specific quality of life (for example CIVIQ or VEINES-QOL)", use: "Patient-reported impact" },
      { name: "Calf and ankle circumference at fixed points", use: "Oedema change" }
    ],
    imaging: [
      { modality: "Venous duplex ultrasound", indication: "CVI or leg ulcer, and before any vein procedure", findings: "Reflux, obstruction and post-thrombotic change [r2]." },
      { modality: "Arterial pressures and arterial duplex", indication: "Before compression; further imaging if ABPI is abnormal", findings: "Peripheral arterial disease." },
      { modality: "Wound swab, biopsy and bloods", indication: "Clinical infection, atypical or non-healing ulcer", findings: "Infection, malignancy, vasculitis, diabetes, anaemia or low protein." }
    ]
  },

  differentials: [
    { name: "Peripheral arterial disease and arterial ulcer", id: "peripheral-arterial-disease", distinguishing: "Cool pale foot, weak pulses, punched-out ulcer on toes or pressure points, pain worse with elevation." },
    { name: "Lymphoedema", id: "lymphoedema", distinguishing: "Swelling includes the toes, thickened skin, positive Stemmer sign; less pigmentation." },
    { name: "Deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "New one-sided swelling and pain over hours to days; needs same-day assessment." },
    { name: "Diabetic foot ulcer", id: "diabetic-foot-disease", distinguishing: "Ulcer on the plantar surface or toes with loss of sensation." },
    { name: "Pressure injury", id: "pressure-injury", distinguishing: "Over a bony point such as the heel after time lying still." },
    { name: "Cardiac or renal oedema", id: "heart-failure", distinguishing: "Both legs, with breathlessness, weight gain or kidney disease." },
    { name: "Cellulitis or skin cancer", distinguishing: "Spreading hot redness with fever, or a raised, rolled or bleeding edge that does not heal; refer." }
  ],
  redFlags: [
    "Cold, pale or dusky foot, new rest pain or loss of pulses: remove compression and seek emergency vascular assessment.",
    "Sudden one-sided swelling or calf pain: possible deep vein thrombosis, arrange same-day medical review.",
    "Breathlessness, chest pain, coughing blood or fainting: call an ambulance or activate the rapid response team.",
    "Spreading redness, heat, fever or feeling unwell: possible cellulitis or sepsis, same-day medical review.",
    "Heavy bleeding from a varicose vein: lie the person flat, raise the leg, apply firm direct pressure and call an ambulance.",
    "Ulcer that is atypical, enlarging or not healing despite compression: refer for biopsy and specialist review."
  ],

  management: {
    principles: "Confirm the diagnosis and the arterial supply, control venous pressure with compression the person can actually wear, treat reflux where a vascular specialist advises it, care for the wound and skin, and keep the calf pump working. Decisions are shared: the best bandage is one that is worn [r2].",
    medical: [
      { name: "Compression bandaging or stockings", description: "Compression probably shortens time to healing (hazard ratio 2.17) and reduces pain compared with no compression [r10]. Applied by trained staff after arterial assessment.", evidence: "moderate", recommendation: "recommended", refs: ["r10", "r3"] },
      { name: "Early endovenous ablation of superficial reflux", description: "In 450 people with venous ulcers, early ablation plus compression healed ulcers faster than deferred ablation (median 56 versus 82 days); pain and deep vein thrombosis were the most common complications [r9].", evidence: "strong", recommendation: "recommended", refs: ["r9"] },
      { name: "Saphenous surgery to prevent recurrence", description: "Surgery plus compression did not improve healing but lowered four-year recurrence (31% versus 56%) [r11].", evidence: "moderate", recommendation: "consider", refs: ["r11"] },
      { name: "Pentoxifylline", description: "A medicine that added to healing with compression; gastrointestinal effects are the usual problem [r12]. A medical decision.", evidence: "moderate", recommendation: "consider", refs: ["r12"] },
      { name: "Advanced topical products", description: "Evidence for particular dressings and topical treatments is weak and scattered [r13]. Dressings are chosen for exudate, comfort and skin protection.", evidence: "very-limited", recommendation: "consider", refs: ["r13"] },
      { name: "Antibiotics for colonised ulcers without infection", description: "Not given for colonisation alone; systemic treatment is for cellulitis or systemic illness [r3].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r3"] }
    ],
    physio: [
      { name: "Progressive calf exercise and physical activity with compression", description: "Across 5 trials (190 people) exercise added 14 more healed ulcers per 100 at 12 weeks; resistance exercise plus activity looked best (27 per 100), both imprecise [r4].", evidence: "limited", recommendation: "recommended", refs: ["r4"] },
      { name: "Structured calf strengthening for CVI", description: "Six months of supervised exercise improved calf pump measures and strength in a small trial (31 people, CEAP C4–C6) without changing reflux, quality of life or severity scores [r7]. A 2023 Cochrane review of non-ulcerated CVI (5 trials, 146 people) found too little evidence to judge benefit or harm [r14].", evidence: "limited", recommendation: "consider", refs: ["r7", "r14"] },
      { name: "Compression education and long-term wear", description: "After healing, compression may reduce recurrence; higher pressure may work better but is worn less [r1]. Teach donning aids and skin checks.", evidence: "limited", recommendation: "recommended", refs: ["r1"] },
      { name: "Ankle mobility and gait retraining", description: "Restore dorsiflexion and a heel-to-toe pattern so the pump works with each step.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Leg elevation and activity planning", description: "Elevate above heart level during rests and break up standing and sitting. Elevation is not for a limb with arterial insufficiency.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Compression without an arterial check", description: "Do not apply or advise compression until arterial status is known; measure ABPI first if foot or ankle pulses are weak [r3].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r3"] },
      { name: "Vigorous massage over ulcers or fragile skin", description: "Risk of skin injury; no benefit shown for healing.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Wear compression as prescribed; it treats the cause of the swelling, the dressing does not.",
      "Walking and calf exercises are safe and useful with compression on.",
      "Moisturise, check the skin daily and protect the shins from knocks.",
      "Take compression off and seek help if the foot turns cold, pale, blue or numb, or pain becomes severe.",
      "Ulcers often come back, so keep up hosiery and reviews after healing."
    ]
  },

  rehab: {
    overview: "Progress by wound status, tolerance of compression and function, not by dates. All exercise is done in the prescribed compression where possible. Intensity is guided by rating of perceived exertion (RPE) out of 10.",
    stages: [
      {
        name: "Settle and start moving",
        timeframe: "Weeks 0–2",
        goals: ["Confirm arterial assessment and tolerate compression", "Begin frequent ankle movement and short walks"],
        precautions: ["No compression or elevation changes until arterial status is known", "Stop and check the foot if pain or colour changes"],
        exercises: [
          { name: "Ankle pumps with legs raised", dosage: "10–20 reps, 3–5 times a day (clinical convention)", cues: "Full range, slow; raise the legs only once the arterial supply has been checked", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Seated ankle range circles", dosage: "2 × 10 each way, twice daily", cues: "Move from the ankle, not the hip", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: ["chair"] } },
          { name: "Seated heel raises", dosage: "2–3 × 15, twice daily", cues: "Lift high, pause, lower slowly", figure: { pose: "ex-seated-calf-raise", view: "lateral", props: ["chair"] } },
          { name: "Short walks", dosage: "5–10 min, 3 times a day, RPE 3–4", cues: "Heel first, push off the toes", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Compression worn for the prescribed hours without skin damage", "Walking and seated exercise tolerated without increased pain or exudate"]
      },
      {
        name: "Build the calf pump",
        timeframe: "Weeks 2–12",
        goals: ["Increase heel raise capacity and ankle dorsiflexion", "Build walking towards 30 minutes on most days"],
        precautions: ["Check the dressing and bandage position after exercise", "Avoid shear or knocks to the lower leg"],
        exercises: [
          { name: "Standing double-leg heel raises", dosage: "3 × 10–20, 3 days a week, add load when 20 is easy", cues: "Hold a bench, rise through the big toes", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2–3 × 8–12, 3 days a week", cues: "Feet back to load the ankles", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Progressive walking", dosage: "Add a few minutes each week to 30 min, RPE 3–5", cues: "Longer steps with push-off" },
          { name: "Static cycling", dosage: "10–20 min, RPE 3–4", cues: "Ankle moving through the pedal stroke", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Ulcer area reducing or closed", "Higher heel raise count than baseline", "Walking tolerance improved without loss of skin integrity"]
      },
      {
        name: "Strength and endurance",
        timeframe: "Months 3–6",
        goals: ["Near-symmetrical calf capacity", "Meet activity guidelines"],
        precautions: ["If the ulcer is still open, keep loads tolerable and continue specialist review"],
        exercises: [
          { name: "Single-leg heel raises", dosage: "3 × 8–15, 3 days a week", cues: "Compare sides", figure: { pose: "ex-single-leg-calf-raise", view: "lateral" } },
          { name: "Lower-limb resistance training", dosage: "2 days a week, 2–3 × 8–12 at moderate effort", cues: "Breathe out on effort", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Aerobic exercise", dosage: "Towards 150 min moderate activity a week", cues: "Able to talk in sentences" }
        ],
        progressionCriteria: ["Skin closed and stable", "Independent with program and compression"]
      },
      {
        name: "Prevent recurrence",
        timeframe: "Long term",
        goals: ["Keep the skin intact", "Sustain activity and compression"],
        precautions: ["Recheck arterial supply periodically while compression continues (clinical convention; follow local policy)"],
        exercises: [
          { name: "Daily walking", dosage: "30 min or more on most days", cues: "In compression hosiery" },
          { name: "Calf pump breaks", dosage: "20 heel raises or ankle pumps each hour of sitting or standing", cues: "Set a reminder" },
          { name: "Heel raise maintenance", dosage: "2–3 × 15–20, 2–3 days a week", cues: "Full height", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["Knows warning signs and who to contact", "Hosiery replaced and reviewed on schedule"]
      }
    ]
  },

  safety: {
    beforeTreatment: [
      "Confirm an arterial assessment: measure ABPI first if foot or ankle pulses are weak [r3].",
      "Screen for heart failure (breathlessness, orthopnoea, rapid weight gain), neuropathy, diabetes, previous bypass surgery and compression material allergy [r3].",
      "Suspected DVT (new one-sided swelling or pain): do not start exercise or compression; arrange same-day assessment. Once DVT is confirmed and treated, compression is not in itself contraindicated; follow the treating team [r3].",
      "Cellulitis or fever: get same-day medical review first. In infection, compression is used only together with antibacterial treatment [r3].",
      "Check the leg for new swelling, spreading redness, heat or calf pain, and the dressing and bandage position.",
      "Check observations on the ward, and glucose in people with diabetes (clinical convention; follow local policy)."
    ],
    stopCriteria: [
      "Foot turns cold, pale, blue or numb, or pain increases sharply under compression: remove it and get urgent medical review.",
      "New breathlessness, chest pain or coughing blood: stop and activate the rapid response team or call an ambulance.",
      "Bleeding from the ulcer or a varix: lie flat, raise the leg, press firmly and call for help (clinical convention; follow local policy).",
      "New numbness, foot weakness or skin breakdown under a bandage: remove pressure and review (nerve and tissue injury can follow poorly fitted compression [r3])."
    ],
    precautions: [
      "Contraindications to sustained compression: ABPI below 0.6, ankle pressure below 60 mmHg, toe pressure below 30 mmHg or transcutaneous oxygen below 20 mmHg [r3].",
      "Also contraindicated: suspected compression of a superficial (epifascial) arterial bypass, severe (NYHA IV) heart failure and confirmed allergy to the material [r3].",
      "Severe diabetic neuropathy with sensory loss, or microangiopathy, is a contraindication to sustained compression; modified low-pressure inelastic compression may differ [r3].",
      "NYHA III heart failure: no routine compression; only for a strict indication with monitoring [r3].",
      "Decompensated heart failure or pulmonary oedema: do not apply compression or intermittent pneumatic compression; get medical review first (guidelines summarised in [r3]).",
      "Pad bony points and the fibular head, especially with frail skin or neuropathy [r3].",
      "Infected or colonised wounds: hand hygiene and local infection control; do not exercise in a pool with an open ulcer (clinical convention)."
    ]
  },

  returnToSport: {
    criteria: ["Ulcer closed, or covered and stable with medical agreement", "Compression tolerated during activity", "Walking and calf capacity sufficient for the chosen activity"],
    tests: ["Single-leg heel raise capacity", "Six-minute walk distance", "Ankle dorsiflexion range"]
  },
  prognosis: "Most venous ulcers heal with compression, but recurrence is common [r1]. Four-year recurrence was 56% with compression alone and 31% with compression plus saphenous surgery in people with superficial reflux [r11]. Chronic venous disease tends to progress over years [r6].",
  prevention: [
    "Prevent deep vein thrombosis in hospital and after surgery.",
    "Stay active and work the calf; manage body weight.",
    "Wear compression hosiery after an ulcer heals [r1].",
    "Refer people with skin changes for vascular assessment before an ulcer forms."
  ],
  clinicalPearls: [
    "A warm foot with palpable pulses is not the same as a measured ABPI, particularly in diabetes.",
    "A stiff ankle can undo a good exercise program: measure dorsiflexion.",
    "If hosiery stays in the drawer, find out why: hands, hips, heat, pain or fit.",
    "New breathlessness in someone starting compression deserves a heart failure check."
  ],
  related: ["deep-vein-thrombosis", "lymphoedema", "peripheral-arterial-disease", "diabetic-foot-disease"],

  references: [
    { id: "r1", citation: "de Moraes Silva MA, Nelson A, Bell-Syer SE, et al. Compression for preventing recurrence of venous ulcers. Cochrane Database Syst Rev. 2024;3(3):CD002303.", pmid: "38451842", doi: "10.1002/14651858.CD002303.pub4", type: "systematic-review", year: 2024 },
    { id: "r2", citation: "De Maeseneer MG, Kakkos SK, Aherne T, et al. Editor's Choice - European Society for Vascular Surgery (ESVS) 2022 Clinical Practice Guidelines on the Management of Chronic Venous Disease of the Lower Limbs. Eur J Vasc Endovasc Surg. 2022;63(2):184-267.", pmid: "35027279", doi: "10.1016/j.ejvs.2021.12.024", type: "clinical-practice-guideline", year: 2022 },
    { id: "r3", citation: "Rabe E, Partsch H, Morrison N, et al. Risks and contraindications of medical compression treatment - A critical reappraisal. An international consensus statement. Phlebology. 2020;35(7):447-460.", pmid: "32122269", doi: "10.1177/0268355520909066", type: "consensus-statement", year: 2020 },
    { id: "r4", citation: "Jull A, Slark J, Parsons J. Prescribed Exercise With Compression vs Compression Alone in Treating Patients With Venous Leg Ulcers: A Systematic Review and Meta-analysis. JAMA Dermatol. 2018;154(11):1304-1311.", pmid: "30285080", doi: "10.1001/jamadermatol.2018.3281", type: "meta-analysis", year: 2018 },
    { id: "r5", citation: "Rabe E, Guex JJ, Puskas A, et al. Epidemiology of chronic venous disorders in geographically diverse populations: results from the Vein Consult Program. Int Angiol. 2012;31(2):105-15.", pmid: "22466974", type: "cross-sectional", year: 2012 },
    { id: "r6", citation: "Lee AJ, Robertson LA, Boghossian SM, et al. Progression of varicose veins and chronic venous insufficiency in the general population in the Edinburgh Vein Study. J Vasc Surg Venous Lymphat Disord. 2015;3(1):18-26.", pmid: "26993676", doi: "10.1016/j.jvsv.2014.09.008", type: "cohort", year: 2015 },
    { id: "r7", citation: "Padberg FT, Johnston MV, Sisto SA. Structured exercise improves calf muscle pump function in chronic venous insufficiency: a randomized trial. J Vasc Surg. 2004;39(1):79-87.", pmid: "14718821", doi: "10.1016/j.jvs.2003.09.036", type: "rct", year: 2004 },
    { id: "r8", citation: "Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8(3):342-352.", pmid: "32113854", doi: "10.1016/j.jvsv.2019.12.075", type: "consensus-statement", year: 2020 },
    { id: "r9", citation: "Gohel MS, Heatley F, Liu X, et al. A Randomized Trial of Early Endovenous Ablation in Venous Ulceration. N Engl J Med. 2018;378(22):2105-2114.", pmid: "29688123", doi: "10.1056/NEJMoa1801214", type: "rct", year: 2018 },
    { id: "r10", citation: "Shi C, Dumville JC, Cullum N, et al. Compression bandages or stockings versus no compression for treating venous leg ulcers. Cochrane Database Syst Rev. 2021;7(7):CD013397.", pmid: "34308565", doi: "10.1002/14651858.CD013397.pub2", type: "systematic-review", year: 2021 },
    { id: "r11", citation: "Gohel MS, Barwell JR, Taylor M, et al. Long term results of compression therapy alone versus compression plus surgery in chronic venous ulceration (ESCHAR): randomised controlled trial. BMJ. 2007;335(7610):83.", pmid: "17545185", doi: "10.1136/bmj.39216.542442.BE", type: "rct", year: 2007 },
    { id: "r12", citation: "Jull AB, Arroll B, Parag V, et al. Pentoxifylline for treating venous leg ulcers. Cochrane Database Syst Rev. 2012;12(12):CD001733.", pmid: "23235582", doi: "10.1002/14651858.CD001733.pub3", type: "systematic-review", year: 2012 },
    { id: "r13", citation: "Shaydakov ME, Ting W, Sadek M, et al. Review of the current evidence for topical treatment for venous leg ulcers. J Vasc Surg Venous Lymphat Disord. 2022;10(1):241-247.e15.", pmid: "34171531", doi: "10.1016/j.jvsv.2021.06.010", type: "narrative-review", year: 2022 },
    { id: "r14", citation: "Araujo DN, Ribeiro CT, Maciel AC, et al. Physical exercise for the treatment of non-ulcerated chronic venous insufficiency. Cochrane Database Syst Rev. 2023;6(6):CD010637.", pmid: "37314059", doi: "10.1002/14651858.CD010637.pub3", type: "systematic-review", year: 2023 }
  ],

  animation: {
    title: "How venous insufficiency leads to a leg ulcer",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 3, pose: "stand" },
          { t: 4.5, pose: "sit" },
          { t: 6, pose: "sit" }
        ],
        props: [{ id: "seat", type: "chair" }],
        highlights: [{ t: [2, 6], at: "ankleR" }],
        captions: [
          { t: 0, text: "Long periods of standing or sitting give the calf pump little to do." },
          { t: 2.5, text: "Legs ache and the ankles swell as the day goes on." },
          { t: 4.5, text: "Over years the skin above the ankle can change and break down." }
        ]
      },
      { type: "zoom", label: "Zoom to lower leg", duration: 1.5, to: "calfR", captions: [{ t: 0, text: "Look at the veins that carry blood back up the leg." }] },
      {
        type: "closeup", label: "Leg veins", duration: 9, scene: "leg-vessels",
        actions: [
          { t: 0, do: "camera", at: "midCalf", zoom: 2.4, dur: 1 },
          { t: 0, do: "fade", target: "calfMuscles", to: 0.1 },
          { t: 0, do: "fade", target: "tibia", to: 0.25 },
          { t: 0, do: "fade", target: "tibialArteries", to: 0.15 },
          { t: 0, do: "highlight", target: "calfVeins" },
          { t: 0.2, do: "arrow", at: "calfVeinSinus", dir: "up", hold: 1.5, label: "Calf veins carry blood up" },
          { t: 1.9, do: "unhighlight", target: "calfVeins" },
          { t: 2, do: "dilate", target: "calfVeins", amount: 0.8 },
          { t: 2, do: "dilate", target: "greatSaphenousVein", amount: 0.9 },
          { t: 2.3, do: "arrow", at: "calfVeinSinus", dir: "down", label: "Leaking valves: backflow" },
          { t: 4.2, do: "camera", at: "medialMalleolus", zoom: 2.5, dur: 1 },
          { t: 4.5, do: "swell", target: "skin", amount: 0.6 },
          { t: 4.7, do: "label", target: "skin", at: "medialMalleolus", text: "Fluid leaks" },
          { t: 6.4, do: "ulcerate", target: "skin", at: "medialMalleolus", amount: 0.8 },
          { t: 6.8, do: "label", target: "skin", at: "medialMalleolus", text: "Venous ulcer" }
        ],
        captions: [
          { t: 0, text: "Calf muscles squeeze the veins and push blood towards the heart." },
          { t: 2, text: "Leaking valves let blood fall back, so ankle pressure stays high." },
          { t: 4.5, text: "Fluid and cells leak into the tissues and the skin hardens." },
          { t: 6.5, text: "An ulcer opens in the weakened skin, often above the inner ankle." }
        ]
      },
      {
        type: "micro", label: "Skin healing", duration: 9, tissue: "skin",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.5, stage: "necrosis" }, { t: 3.2, stage: "inflammation" },
          { t: 4.8, stage: "granulation" }, { t: 6.4, stage: "epithelialisation" }, { t: 7.8, stage: "scar" }
        ],
        captions: [
          { t: 0, text: "Healthy skin depends on capillaries that drain well." },
          { t: 1.5, text: "Under high venous pressure, skin tissue can die and leave a wound." },
          { t: 3.2, text: "The wound can stay inflamed while the pressure remains." },
          { t: 4.8, text: "Compression lowers the pressure and new tissue can fill the wound." },
          { t: 7.8, text: "Healed skin stays fragile, so compression and exercise continue." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C6" }
};
