export default {
  id: "breast-cancer-surgery",
  name: "Breast cancer surgery",
  shortName: "Breast surgery",
  aka: ["mastectomy", "lumpectomy", "wide local excision", "breast-conserving surgery", "axillary clearance", "sentinel node biopsy", "axillary lymph node dissection"],
  region: "surgery",
  tissues: ["lymphatic", "skin", "muscle", "nerve"],
  onset: "acute",
  mechanismType: ["surgical", "neoplastic"],
  populations: ["mostly women with breast cancer", "some men with breast cancer", "people having risk-reducing mastectomy"],
  sports: [],
  urgency: "routine",
  summary: "Surgery to remove breast cancer and check or remove armpit nodes. Physiotherapy restores shoulder movement and strength, and manages seroma, cording, pain and lymphoedema risk.",
  keyFacts: [
    { label: "Early exercise", value: "A structured programme from 7–10 days improved arm function at 1 year in high-risk women" },
    { label: "Lymphoedema", value: "Pooled incidence about 17%; about 6% after sentinel node biopsy and 20% after axillary clearance" },
    { label: "Strength training", value: "Slowly progressive weight lifting did not worsen stable arm lymphoedema" },
    { label: "Seroma", value: "Delaying shoulder exercise reduced seroma in trials" },
    { label: "Red flags", value: "Hot red breast or arm with fever, a rapidly enlarging swelling, sudden arm swelling, calf pain or breathlessness" }
  ],
  overview: "Breast cancer surgery is either breast-conserving (wide local excision or lumpectomy) or mastectomy, with or without reconstruction. The armpit is staged by sentinel node biopsy (removing one or a few nodes) or treated by axillary lymph node dissection (clearance). Radiotherapy, chemotherapy and hormone therapy often follow and add their own effects.\n\nThe physiotherapist's job is to protect healing while restoring shoulder range, strength and fitness, and to watch for wound and lymphatic problems. In the UK PROSPER trial of women at high risk of arm problems after non-reconstructive surgery, a physiotherapy-led programme starting 7–10 days after surgery improved arm function at 12 months without more complications or lymphoedema [r1].",

  epidemiology: {
    text: "A meta-analysis estimated arm lymphoedema in 16.6% of people after breast cancer, higher (21.4%) in prospective cohorts, and about four times more often after axillary dissection (19.9%) than sentinel node biopsy (5.6%) [r2]. Persistent pain after breast surgery affects up to 60%; axillary dissection, radiotherapy, younger age and greater acute or pre-operative pain are associated with it [r3].",
    riskFactors: {
      intrinsic: [
        "Overweight or obesity, linked to lymphoedema [r2]",
        "Younger age and pre-operative pain, linked to persistent pain [r3]",
        "Previous shoulder pain or stiffness",
        "Diabetes and smoking, which impair wound healing (modifiable)"
      ],
      extrinsic: [
        "Axillary dissection, more nodes removed and mastectomy [r2]",
        "Regional lymph node radiotherapy [r4]",
        "Cellulitis in the at-risk arm [r4]",
        "Reconstruction with implant or flap, which adds restrictions"
      ]
    }
  },

  mechanism: {
    summary: "Surgery removes the tumour with a margin, or the whole breast, and samples or clears armpit nodes. The cut tissues, divided lymph channels and irritated nerves explain most early problems.",
    sequence: [
      "Cancer is diagnosed and the operation is planned with the person.",
      "The tumour or breast is removed, sometimes with immediate reconstruction.",
      "Sentinel nodes are sampled, or the axillary nodes are cleared.",
      "Lymph and tissue fluid collect in the space; a drain may be used.",
      "Pain and guarding limit shoulder movement; cords can appear in the armpit.",
      "Radiotherapy, if given, can stiffen the chest wall and add lymphoedema risk months later."
    ],
    variants: [
      { name: "Breast-conserving surgery with sentinel node biopsy", description: "Smallest operation; usually quick recovery." },
      { name: "Mastectomy with or without axillary dissection", description: "Larger wound, more often drains and seroma." },
      { name: "Implant or tissue-expander reconstruction", description: "Surgeon may limit arm elevation and chest loading." },
      { name: "Flap reconstruction (abdomen or back)", description: "Protects the donor site and the flap blood supply; follow surgical protocol." }
    ]
  },

  anatomy: {
    text: "The breast lies on pectoralis major. Lymph drains mainly to the axillary nodes, which also receive lymph from the arm. Near the nodes run the axillary vessels, the long thoracic nerve to serratus anterior, the thoracodorsal nerve to latissimus dorsi and the intercostobrachial nerve supplying skin of the inner arm.",
    structures: [
      { name: "Axillary lymph nodes and vessels", role: "Drain the arm, chest wall and breast" },
      { name: "Pectoralis major and minor", role: "Lie under the breast; tighten with guarding and radiotherapy" },
      { name: "Long thoracic nerve", role: "Drives serratus anterior; injury causes winging" },
      { name: "Intercostobrachial nerve", role: "Inner arm sensation; often stretched or cut" },
      { name: "Glenohumeral joint and scapula", role: "Need to move freely for radiotherapy positioning and daily tasks" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Removing tissue leaves a space that fills with serous fluid (seroma). Removing nodes and dividing lymph channels reduces the arm's drainage capacity; lymphoedema develops when the remaining pathways cannot cope, sometimes years later. Protein-rich fluid causes inflammation and later fibrosis and fat deposition.\n\nAxillary web syndrome (cording) is one or more tight, palpable bands from the armpit down the arm that limit abduction. Disrupted lymphatic and venous channels are a proposed cause. Management ranges from reassurance that it will resolve to active physical therapy [r5].",
    structures: [
      { name: "Lymphatic system", effect: "Reduced transport capacity; risk of arm, breast or chest oedema" },
      { name: "Wound and flap", effect: "Haematoma, seroma, infection or skin necrosis" },
      { name: "Nerves", effect: "Numbness, neuropathic pain, scapular winging if the long thoracic nerve is affected" },
      { name: "Chest wall and shoulder", effect: "Tight scar and pectorals; stiffness and altered scapular control" }
    ],
    muscles: [
      { name: "Pectorals", effect: "Guarding and shortening, especially after mastectomy or implant reconstruction" },
      { name: "Serratus anterior and rotator cuff", effect: "Weakness and altered rhythm" },
      { name: "Latissimus dorsi or abdominals", effect: "Donor-site weakness after flap reconstruction" }
    ],
    cellular: [
      { phase: "Inflammation and fluid collection", timing: "Days 0–14", description: "Exudate and lymph fill the dead space; drains and aspiration may be used." },
      { phase: "Proliferation", timing: "Weeks 2–6", description: "Wound closes and collagen is laid down; cords often show in this period (clinical convention)." },
      { phase: "Remodelling", timing: "Weeks 6 to 12+ months", description: "Scar matures; radiotherapy fibrosis may progress." }
    ],
    systems: [
      { system: "Immune and lymphatic", effect: "The at-risk arm handles infection and fluid less well." },
      { system: "Nervous", effect: "Persistent neuropathic pain and sensitisation." },
      { system: "Endocrine", effect: "Hormone therapy can cause joint pain, hot flushes and bone loss." },
      { system: "Cardiorespiratory and energy", effect: "Chemotherapy and some targeted drugs can affect the heart, blood counts and fatigue." },
      { system: "Psychological", effect: "Body image, fear of recurrence and low mood affect activity." }
    ]
  },

  grading: {
    system: "International Society of Lymphology staging of lymphoedema (summary; wording is a clinical convention)",
    grades: [
      { grade: "Stage 0", description: "Impaired transport without visible swelling; symptoms may be present." },
      { grade: "Stage I", description: "Soft swelling that reduces with elevation; may pit." },
      { grade: "Stage II", description: "Elevation alone rarely reduces it; fibrosis develops." },
      { grade: "Stage III", description: "Marked tissue change, with skin thickening and fat deposition." }
    ]
  },

  timeframes: {
    summary: "Most daily movement returns over weeks; lymphoedema and pain can appear or persist for years. Ranges vary with operation and adjuvant treatment.",
    healing: [
      { phase: "Wound protection", startDay: 0, endDay: 14, description: "Gentle movement, drain care, watch for haematoma and infection" },
      { phase: "Restore range", startDay: 7, endDay: 56, description: "Progressive shoulder exercise and cording management" },
      { phase: "Strength, fitness and surveillance", startDay: 42, endDay: 730, description: "Loading, activity and lymphoedema monitoring" }
    ],
    milestones: [
      { label: "Start structured shoulder programme", day: 7, note: "7–10 days in the PROSPER programme [r1]" },
      { label: "Near full shoulder range", day: 42, note: "Often around radiotherapy planning (clinical convention)" },
      { label: "Lymphoedema risk rising period", day: 730, note: "Incidence increased up to 2 years [r2]" }
    ],
    returnToSport: "Work, driving and sport return as wound, range, strength and treatment allow; often weeks after breast-conserving surgery and longer after reconstruction. Follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Wound, chest wall and armpit pain", "Numbness or burning of the inner arm", "Tight pulling band on lifting the arm", "Heaviness, fullness or tight sleeves", "Fatigue and worry"],
    signs: ["Reduced shoulder flexion and abduction", "Fluctuant swelling under the wound (seroma)", "Visible or palpable cords", "Arm or breast oedema", "Scapular winging in some"]
  },

  assessment: {
    subjective: [
      "Operation, nodes removed, reconstruction, drains and surgeon restrictions",
      "Chemotherapy, radiotherapy and hormone or targeted therapy, with dates",
      "Pain, sensory change, heaviness or swelling, previous shoulder problems",
      "Dominant hand, work, caring roles, sport and goals",
      "Fever, wound discharge, calf or chest symptoms"
    ],
    observation: ["Wound, drain output, bruising and skin colour (with consent and privacy)", "Arm, hand, breast and trunk swelling", "Posture and scapular position"],
    palpation: ["Fluctuance, warmth and tense swelling", "Cords in the axilla and arm on abduction", "Pitting and tissue texture of the arm"],
    rangeOfMotion: ["Shoulder flexion, abduction and external rotation, compared with pre-operative values", "Cervical and thoracic movement"],
    strength: ["Grip and shoulder strength once cleared", "Serratus anterior (wall press for winging)"],
    neuro: ["Sensation inner arm and chest wall", "Screen for chemotherapy neuropathy in hands and feet"],
    functional: ["Dressing, hair care, reaching a shelf", "Walking or step capacity and fatigue"],
    specialTests: [
      { name: "Arm circumference or volume measurement", purpose: "Detect and monitor lymphoedema", procedure: "Measure both arms at marked levels, or by perometry, at baseline before surgery and at follow-up.", positive: "An increase relative to baseline and the other arm; thresholds differ between services (clinical convention).", refs: [] },
      { name: "Abduction inspection for cording", purpose: "Identify axillary web syndrome", procedure: "Abduct the shoulder with elbow extended and look and feel along the axilla and medial arm.", positive: "A tight, visible or palpable band that limits movement (clinical convention).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "DASH or QuickDASH", use: "Upper limb function [r1]" },
      { name: "Numerical pain rating", use: "Pain intensity [r1]" },
      { name: "FACT-B+4", use: "Quality of life including arm symptoms [r1]" },
      { name: "6-minute walk test", use: "Aerobic capacity" }
    ],
    imaging: [
      { modality: "Ultrasound", indication: "Suspected collection, or new arm swelling to exclude venous thrombosis", findings: "Seroma, haematoma, abscess or thrombus" },
      { modality: "Bioimpedance or perometry", indication: "Lymphoedema surveillance where available", findings: "Early rise in fluid or volume" }
    ]
  },

  differentials: [
    { name: "Lymphoedema", id: "lymphoedema", distinguishing: "Gradual heaviness and swelling of the arm, hand or chest." },
    { name: "Deep vein thrombosis of the arm", id: "deep-vein-thrombosis", distinguishing: "Fairly rapid swelling, discolouration, pain or distended veins, especially with a central line or port." },
    { name: "Frozen shoulder", id: "frozen-shoulder", distinguishing: "Global active and passive loss, marked external rotation loss." },
    { name: "Long thoracic nerve palsy", id: "long-thoracic-nerve-palsy", distinguishing: "Scapular winging and weak overhead reach." },
    { name: "Rotator cuff related shoulder pain", id: "rotator-cuff-related-shoulder-pain", distinguishing: "Pain with resisted movement and loading rather than scar tightness." },
    { name: "Recurrent or metastatic disease", id: "metastatic-spinal-cord-compression", distinguishing: "New unremitting bone or night pain, weight loss, neurological change." }
  ],
  redFlags: [
    "Red, hot, painful breast, chest or arm with fever or feeling unwell: suspect cellulitis or wound infection; same-day medical review (contact the surgeon the same day if there is an implant or expander)",
    "Rapidly enlarging, tense or bruised swelling after surgery: possible haematoma; urgent surgical review",
    "Sudden arm swelling or discolouration, calf swelling, chest pain or breathlessness: possible clot; urgent care or ambulance",
    "Dusky, pale or cold reconstruction flap, or sudden change in it: immediate surgical call",
    "New severe back or neck pain, leg weakness, numbness or bladder change in someone with breast cancer: emergency assessment for spinal cord compression",
    "New persistent bone pain (spine, ribs, pelvis, hip or thigh), especially at rest, at night or on weight-bearing: possible bone metastasis or impending fracture; stop loading that area and arrange urgent medical review",
    "New or worsening breathlessness or persistent cough, even weeks or years later: possible pleural effusion, lung metastasis, radiotherapy lung injury or heart damage from treatment; medical review, emergency if sudden or severe",
    "New persistent headache with vomiting, confusion, seizure, unsteadiness or marked thirst and constipation: possible brain metastasis or high blood calcium; urgent medical assessment",
    "Fever during chemotherapy: possible neutropenic sepsis; emergency assessment"
  ],

  management: {
    principles: "Start education before surgery and record baseline shoulder and arm measures. Move the arm early and gently within surgical orders, progress range and then load, and keep monitoring. Balance the early seroma trade-off against stiffness, and give accurate, non-frightening lymphoedema advice.",
    medical: [
      { name: "Drains and seroma aspiration", description: "Drains may stay for days; symptomatic seromas are aspirated by the surgical team (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Sentinel node biopsy rather than clearance where appropriate", description: "Lymphoedema was about four times more common after dissection than sentinel biopsy [r2]; the choice is oncological.", evidence: "moderate", recommendation: "consider", refs: ["r2"] },
      { name: "Antibiotics for cellulitis", description: "Prompt treatment; cellulitis was associated with larger arm volumes [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Pain management", description: "Multimodal analgesia, then neuropathic pain care if needed.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Structured, physiotherapy-led shoulder and activity programme", description: "Stretching, strengthening, physical activity and behaviour support from 7–10 days for high-risk people: in PROSPER (392 women), mean DASH at 12 months was 16.3 versus 23.7 with usual care (lower is better), with less pain [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Timing of range exercises", description: "A review of 12 trials found delaying shoulder exercise reduced seroma, without clear conclusions about movement [r6]. Common practice: gentle below-shoulder movement in the first week, then progress (clinical convention; follow the surgeon).", evidence: "moderate", recommendation: "consider", refs: ["r6"] },
      { name: "Progressive resistance training, including with stable lymphoedema", description: "In 141 people with stable arm lymphoedema, slowly progressive twice-weekly lifting with compression did not increase swelling, reduced exacerbations (14% versus 29%) and improved strength [r7].", evidence: "moderate", recommendation: "recommended", refs: ["r7"] },
      { name: "Exercise and stretching for cording", description: "A small body of trials suggests exercise and stretching help range and pain, with manual therapy as an adjunct [r8].", evidence: "limited", recommendation: "recommended", refs: ["r8"] },
      { name: "Lymphoedema surveillance and early referral", description: "Measure from baseline and refer promptly for compression and complex decongestive care.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Telling people never to lift, or to avoid all blood tests and flights", description: "Heavy-handed restriction is not supported: lifting was safe in stable lymphoedema [r7], and a cohort found no association between ipsilateral blood draws, injections, blood pressure readings or flights and arm volume [r4]. Many services still prefer the other arm where easy.", evidence: "moderate", recommendation: "not-recommended", refs: ["r7", "r4"] }
    ],
    education: [
      "Moving your arm and staying active are safe when built up gradually.",
      "Report heaviness, tight rings or sleeves, or swelling early.",
      "Look after skin: treat cuts, and get help fast for redness, heat or fever.",
      "A tight cord in the armpit is common and usually settles; do not force it through sharp pain.",
      "Numbness in the inner arm is common; check the skin for injury."
    ]
  },

  rehab: {
    overview: "Progress by wound healing, drain and seroma status, pain and surgical orders, especially after reconstruction. Doses are clinical conventions.",
    stages: [
      {
        name: "First week",
        timeframe: "Days 0–7",
        goals: ["Comfortable daily use of the arm", "Clear chest and circulation", "Know warning signs"],
        precautions: ["Follow surgical limits on arm elevation; many restrict to shoulder height while drains are in", "No heavy lifting or push-up loading", "Stop if wound gapes, bleeds or swells"],
        exercises: [
          { name: "Hand, wrist and elbow pumping", dosage: "10 reps, several times daily", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Pendulum", dosage: "1–2 min, 3 times daily", figure: { pose: "ex-pendulum", view: "lateral" } },
          { name: "Assisted flexion to shoulder height", dosage: "10 reps, 2–3 times daily", figure: { pose: "ex-shoulder-flexion", view: "lateral" } },
          { name: "Deep breathing and walking", dosage: "Hourly breaths; short walks, building up", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Wound intact", "Drain removed or output acceptable to the surgeon", "Pain controlled with movement"]
      },
      {
        name: "Restore range",
        timeframe: "Weeks 1–6",
        goals: ["Full or pre-operative shoulder range", "Manage cording and scar tightness", "Radiotherapy position comfortably"],
        precautions: ["Watch for a new or enlarging seroma", "Protect reconstruction and donor sites as ordered", "Do not force or manually snap a cord"],
        exercises: [
          { name: "Wall slide", dosage: "10 × 5 s holds, 2–3 times daily", cues: "Ease to a comfortable stretch", figure: { pose: "ex-wall-slide", view: "lateral", props: ["wall"] } },
          { name: "Scaption raise", dosage: "2 × 10, daily", figure: { pose: "ex-scaption", view: "lateral" } },
          { name: "Band external rotation", dosage: "2 × 10, 3 times a week when cleared", figure: { pose: "ex-shoulder-er-band", view: "lateral", props: ["resistance-band"] } },
          { name: "Cord stretch with elbow and wrist extension", dosage: "5 × 20–30 s, 2–3 times daily, within comfort" },
          { name: "Walking", dosage: "Build to 30 min on most days" }
        ],
        progressionCriteria: ["Range close to baseline", "Wound healed", "No increasing swelling"]
      },
      {
        name: "Strength and fitness",
        timeframe: "Weeks 6 onwards",
        goals: ["Arm and trunk strength", "150 minutes a week of moderate activity", "Confidence loading the arm"],
        precautions: ["Start light and add load slowly", "After reconstruction, start chest, back and abdominal loading only with surgical clearance", "With lymphoedema, wear prescribed compression while lifting [r7]", "Adjust for blood counts, bone metastases and cardiac toxicity"],
        exercises: [
          { name: "Row", dosage: "2–3 × 10–15, twice weekly", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Overhead press with light weight", dosage: "2–3 × 8–12, adding the smallest increment when easy", figure: { pose: "ex-overhead-press", view: "lateral", props: ["dumbbell"] } },
          { name: "Sit-to-stand or squat", dosage: "3 × 10, twice weekly", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Cycling", dosage: "20–30 min, RPE 11–13, 3–5 days a week", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Independent programme", "Symptoms stable with higher load", "Back to valued activities"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Healed wounds and surgical clearance", "Range and strength sufficient for the task", "Stable arm volume and symptoms"],
    tests: ["DASH or QuickDASH", "Task-specific lifting or reaching"]
  },
  prognosis: "Most people recover good arm function, but persistent pain is common [r3] and lymphoedema can develop later [r2]. Cording often settles [r5]. Whether cording raises lymphoedema risk is unclear: pooled evidence was of very low certainty, and the review authors advise treating it as a possible risk factor until better data exist [r9].",
  prevention: [
    "Baseline measures and education before surgery",
    "Early supported exercise for people at higher risk [r1]",
    "Healthy weight and regular activity",
    "Skin care and prompt treatment of cellulitis"
  ],
  clinicalPearls: [
    "Ask which nodes came out: it changes surveillance and counselling.",
    "Radiotherapy needs the arm held overhead, so range is time-critical.",
    "A cord may only show with elbow and wrist extended.",
    "Don't frighten people away from using the arm.",
    "Sudden swelling is a clot until excluded; gradual swelling suggests lymphoedema."
  ],
  related: ["lymphoedema", "frozen-shoulder", "long-thoracic-nerve-palsy", "cancer-related-fatigue", "deep-vein-thrombosis"],

  safety: {
    beforeTreatment: [
      "Operation, node surgery, reconstruction type, drain orders and movement limits",
      "Wound, drain output, swelling, temperature and pain",
      "Current treatment: blood counts, platelets, heart function, bone metastases",
      "Calf, chest and new arm swelling symptoms"
    ],
    stopCriteria: [
      "Wound opening, fresh bleeding or a rapidly growing swelling: stop and contact the surgical team (clinical convention; follow local policy)",
      "Fever, spreading redness or heat: stop and arrange same-day medical review (clinical convention; follow local policy)",
      "Chest pain, breathlessness, fainting or new palpitations: stop and call emergency services (clinical convention; follow local policy)",
      "Sudden arm swelling or colour change: no massage or exercise of that limb until thrombosis is excluded (clinical convention)",
      "Change in flap colour or temperature: call the surgeon immediately (clinical convention; follow local policy)"
    ],
    precautions: [
      "Surgeon's limits after implant, expander or flap reconstruction",
      "No massage or compression over infection, suspected thrombosis or untreated local recurrence",
      "Implant or expander: no chest-loading (push-ups, chest press, heavy resisted adduction) or lying on the front until the surgeon clears it (clinical convention)",
      "Flap reconstruction: no pressure or tight clothing over the flap; protect the donor site (abdomen: avoid straining and heavy lifting; back: grade resisted shoulder extension and adduction) as the surgeon orders (clinical convention)",
      "Many tissue expanders contain a magnetic port that is unsafe in MRI: make sure referrals for scans record it",
      "Do not use therapeutic ultrasound, diathermy or electrical stimulation over the tumour site, nodal areas, implant or expander (clinical convention)",
      "Screen for bone metastases before loading if there is new bone pain",
      "Irradiated skin: avoid aggressive friction and heat"
    ]
  },

  references: [
    { id: "r1", citation: "Bruce J, Mazuquin B, Canaway A, et al. Exercise versus usual care after non-reconstructive breast cancer surgery (UK PROSPER): multicentre randomised controlled trial and economic evaluation. BMJ. 2021;375:e066542.", pmid: "34759002", doi: "10.1136/bmj-2021-066542", type: "rct", year: 2021 },
    { id: "r2", citation: "DiSipio T, Rye S, Newman B, et al. Incidence of unilateral arm lymphoedema after breast cancer: a systematic review and meta-analysis. Lancet Oncol. 2013;14(6):500-515.", pmid: "23540561", doi: "10.1016/S1470-2045(13)70076-7", type: "meta-analysis", year: 2013 },
    { id: "r3", citation: "Wang L, Guyatt GH, Kennedy SA, et al. Predictors of persistent pain after breast cancer surgery: a systematic review and meta-analysis of observational studies. CMAJ. 2016;188(14):E352-E361.", pmid: "27402075", doi: "10.1503/cmaj.151276", type: "meta-analysis", year: 2016 },
    { id: "r4", citation: "Ferguson CM, Swaroop MN, Horick N, et al. Impact of ipsilateral blood draws, injections, blood pressure measurements, and air travel on the risk of lymphedema for patients treated for breast cancer. J Clin Oncol. 2016;34(7):691-698.", pmid: "26644530", doi: "10.1200/JCO.2015.61.5948", type: "cohort", year: 2016 },
    { id: "r5", citation: "Harris SR. Axillary web syndrome in breast cancer: a prevalent but under-recognized postoperative complication. Breast Care (Basel). 2018;13(2):132-135.", pmid: "29887791", doi: "10.1159/000485023", type: "narrative-review", year: 2018 },
    { id: "r6", citation: "Shamley DR, Barker K, Simonite V, et al. Delayed versus immediate exercises following surgery for breast cancer: a systematic review. Breast Cancer Res Treat. 2005;90(3):263-271.", pmid: "15830140", doi: "10.1007/s10549-004-4727-9", type: "systematic-review", year: 2005 },
    { id: "r7", citation: "Schmitz KH, Ahmed RL, Troxel A, et al. Weight lifting in women with breast-cancer-related lymphedema. N Engl J Med. 2009;361(7):664-673.", pmid: "19675330", doi: "10.1056/NEJMoa0810118", type: "rct", year: 2009 },
    { id: "r8", citation: "González-Rubino JB, Vinolo-Gil MJ, Martín-Valero R. Effectiveness of physical therapy in axillary web syndrome after breast cancer: a systematic review and meta-analysis. Support Care Cancer. 2023;31(5):257.", pmid: "37043039", doi: "10.1007/s00520-023-07666-x", type: "meta-analysis", year: 2023 },
    { id: "r9", citation: "Brunelle CL, Serig A. Is axillary web syndrome a risk factor for breast cancer-related lymphedema of the upper extremity? A systematic review and meta-analysis. Breast Cancer Res Treat. 2024;208(3):471-490.", pmid: "39414730", doi: "10.1007/s10549-024-07518-0", type: "meta-analysis", year: 2024 }
  ],

  animation: {
    title: "Shoulder movement after breast surgery",
    phases: [
      {
        type: "moi", label: "Guarding", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "patient", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 2, pose: "stand", joints: { shoulderR: 40, elbowR: 30 } },
          { t: 3.5, pose: "stand", joints: { shoulderR: 80, elbowR: 25 } },
          { t: 5, pose: "stand", joints: { shoulderR: 80, elbowR: 25 } }
        ],
        highlights: [{ t: [2.5, 6], at: "shoulderR" }],
        captions: [
          { t: 0, text: "After surgery on the right side, people often hold the arm close." },
          { t: 2, text: "Gentle, gradual lifting restores movement while the wound heals." },
          { t: 4, text: "A tight band or heaviness is worth reporting early." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "shoulderR", captions: [{ t: 0, text: "Zooming into the chest wall and armpit." }] },
      {
        type: "closeup", label: "Armpit nodes", duration: 11, scene: "axilla-lymph",
        actions: [
          { t: 0, do: "highlight", target: "axillaryNodes" },
          { t: 0.4, do: "label", target: "axillaryNodes", at: "nodeCluster", text: "Armpit lymph nodes" },
          { t: 2.4, do: "fade", target: "breast", to: 0.2, dur: 1 },
          { t: 2.6, do: "label", target: "breast", at: "tumourSite", text: "Tumour or breast removed" },
          { t: 4.2, do: "hide", target: "axillaryNodes", dur: 1 },
          { t: 4.2, do: "occlude", target: "lymphVessels", at: 0.6 },
          { t: 4.6, do: "label", target: "axillaryNodes", at: "nodeCluster", text: "Drainage interrupted" },
          { t: 6.4, do: "pain", at: "cordingSite", hold: 1.8 },
          { t: 6.4, do: "label", target: "lymphVessels", at: "cordingSite", text: "Cording can tighten" },
          { t: 8.3, do: "fade", target: "armSoftTissue", to: 0.7, dur: 0.1 },
          { t: 8.4, do: "swell", target: "armSoftTissue", amount: 0.7 },
          { t: 8.6, do: "label", target: "armSoftTissue", at: "upperArm", text: "Lymphoedema" }
        ],
        captions: [
          { t: 0, text: "Lymph from the breast and arm passes through nodes in the armpit." },
          { t: 2.4, text: "The tumour, or the whole breast, is removed." },
          { t: 4.2, text: "Removing nodes leaves fewer routes for fluid to return." },
          { t: 6.4, text: "Some people develop tight cords that limit lifting the arm." },
          { t: 8.4, text: "If the remaining channels cannot cope, the arm swells." }
        ]
      },
      {
        type: "micro", label: "Lymph fluid", duration: 9, tissue: "lymphatic",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "obstruction" }, { t: 3.2, stage: "protein-rich-oedema" }, { t: 4.8, stage: "inflammation" }, { t: 6.2, stage: "fibrosis" }, { t: 7.6, stage: "decongestion" }
        ],
        captions: [
          { t: 0, text: "Healthy lymph vessels carry fluid and proteins back to the blood." },
          { t: 1.6, text: "Surgery or radiotherapy can block or remove channels." },
          { t: 3.2, text: "Protein-rich fluid builds up in the tissue." },
          { t: 4.8, text: "Persisting fluid drives inflammation." },
          { t: 6.2, text: "Long-standing oedema can become firm and fibrotic." },
          { t: 7.6, text: "Early compression, care and activity help keep it controlled." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H4" }
};
