export default {
  id: "aortic-aneurysm-dissection",
  name: "Aortic aneurysm and dissection",
  shortName: "Aortic aneurysm/dissection",
  aka: ["AAA", "abdominal aortic aneurysm", "thoracic aortic aneurysm", "aortic dissection", "acute aortic syndrome", "Type A dissection", "Type B dissection", "EVAR"],
  region: "vessels",
  tissues: ["vascular"],
  onset: "acute-or-gradual",
  mechanismType: ["vascular", "degenerative", "genetic"],
  populations: ["older men who smoke or used to smoke", "people with high blood pressure", "people with a family history of aneurysm", "people with inherited connective tissue conditions"],
  sports: [],
  urgency: "emergency",
  summary: "A widened (aneurysm) or torn (dissection) aorta. Sudden severe chest, back or abdominal pain or collapse is an emergency. Physios help before and after repair and guide safe activity.",
  keyFacts: [
    { label: "Aneurysm", value: "A dilated aorta, often silent; abdominal aneurysm is usually defined as 3 cm or more across" },
    { label: "Dissection", value: "A tear lets blood split the aortic wall; often sudden severe sharp pain, but presentations vary" },
    { label: "Imaging", value: "Ultrasound for abdominal screening and surveillance; CT angiography for acute symptoms and planning" },
    { label: "Main risk factor", value: "Smoking is the strongest association with abdominal aortic aneurysm" },
    { label: "Physio role", value: "Prehabilitation, ward care after repair, cardiac rehabilitation and confident, blood-pressure-aware activity" }
  ],
  overview: "An aortic aneurysm is a permanent widening of the body's main artery. In an aortic dissection, a tear in the inner lining lets blood track within the wall. Both belong to aortic disease, which guidelines manage across stable, surveillance and acute presentations [r1,r2].\n\nAneurysms are often silent until they leak or rupture, so small ones are followed with ultrasound surveillance [r3]. Dissection is a life-threatening emergency whose classic signs are often absent [r4]. Physiotherapists need to recognise warning signs, treat people safely with known disease, and support recovery after repair, where fear often limits activity [r5].",

  epidemiology: {
    text: "In screening of 73,451 US veterans aged 50 to 79, an abdominal aneurysm of 4 cm or larger was found in 1.4%. Smoking was the strongest association (odds ratio 5.57), rising with years smoked and falling after quitting; family history also raised the odds, while female sex and diabetes were associated with lower odds. A veteran population may not reflect the general community, especially women [r6]. In an international registry of 464 people with acute dissection, the mean age was 63 and about two thirds were men [r4].",
    riskFactors: {
      intrinsic: [
        "Male sex and increasing age [r6]",
        "Family history of aneurysm [r6]",
        "Inherited aortopathies such as Marfan or Loeys-Dietz syndrome, and bicuspid aortic valve [r1]"
      ],
      extrinsic: [
        "Smoking, the most important modifiable factor for abdominal aneurysm [r6]",
        "High blood pressure and high cholesterol (modifiable) [r6]"
      ]
    }
  },

  mechanism: {
    summary: "An aneurysm develops slowly as the wall loses strength and widens under blood pressure; larger aneurysms grow and rupture more often. A dissection starts suddenly with a tear in the inner layer, and blood under pressure splits the wall, sometimes blocking branch arteries or bursting through.",
    sequence: [
      "Age, smoking, blood pressure or inherited weakness damage the aortic wall.",
      "The wall slowly stretches, forming an aneurysm with few or no symptoms.",
      "As the diameter increases, wall stress and the chance of further growth rise.",
      "In dissection, the inner lining tears and blood forces a false channel along the wall.",
      "Branches to the brain, spine, gut, kidneys or limbs may lose blood flow.",
      "Rupture causes severe internal bleeding, collapse and often death without rapid surgery."
    ],
    variants: [
      { name: "Abdominal aortic aneurysm", description: "Usually below the kidneys." },
      { name: "Thoracic or thoracoabdominal aneurysm", description: "Involves the chest aorta; more often linked with inherited disease [r1]." },
      { name: "Type A dissection", description: "Involves the ascending aorta; usually needs emergency surgery." },
      { name: "Type B dissection", description: "Does not involve the ascending aorta; often treated medically first." },
      { name: "Other acute aortic syndromes", description: "Intramural haematoma and penetrating atherosclerotic ulcer [r1]." }
    ]
  },

  anatomy: {
    text: "The aorta leaves the left ventricle as the ascending aorta, arches to give the arteries to the head and arms, descends through the chest, and passes through the diaphragm to become the abdominal aorta, which splits into the two iliac arteries. Its wall has an inner lining (intima), a muscular and elastic middle layer (media) and a tough outer coat (adventitia). Branches to the spinal cord, kidneys and gut arise along the way.",
    structures: [
      { name: "Ascending aorta and arch", role: "Take the full force of each beat and supply the head and arms." },
      { name: "Descending thoracic aorta", role: "Gives segmental branches that help supply the spinal cord." },
      { name: "Abdominal aorta", role: "Supplies gut, kidneys and legs; the commonest aneurysm site." },
      { name: "Media", role: "Elastic fibres and smooth muscle that give the wall strength and recoil." }
    ]
  },

  pathophysiology: {
    tissueDamage: "In aneurysm the media loses elastic fibres and smooth muscle and the wall is remodelled by inflammation and enzymes, so it widens. In small abdominal aneurysms, each 0.5 cm increase in diameter raised the average growth rate and multiplied the rupture rate about 1.9 times [r3].\n\nIn dissection a tear in the intima lets blood split the media, creating a true and a false channel. The false channel can compress the true one, extend to branch arteries, disrupt the aortic valve or rupture.",
    structures: [
      { name: "Aortic wall", effect: "Weakened, dilated or split." },
      { name: "Aortic valve and pericardium (type A)", effect: "Valve leak or bleeding around the heart." },
      { name: "Branch arteries", effect: "Stroke, spinal cord, gut, kidney or limb ischaemia." }
    ],
    muscles: [
      { name: "Trunk muscles", effect: "Pain and an open incision after repair limit coughing, bed mobility and lifting." },
      { name: "Skeletal muscles generally", effect: "Loss of strength and fitness after surgery, critical care or prolonged self-restriction." },
      { name: "Diaphragm", effect: "Function falls after open abdominal or chest surgery, raising chest complication risk." }
    ],
    cellular: [
      { phase: "Wall degeneration", timing: "Years", description: "Inflammation, enzyme breakdown of elastin and collagen, and loss of smooth muscle cells." },
      { phase: "Expansion", timing: "Months to years", description: "Larger diameters grow and rupture faster [r3]." },
      { phase: "Acute tear or rupture", timing: "Seconds", description: "Intimal tear and dissection, or full-thickness failure and bleeding." },
      { phase: "Healing after repair", timing: "Weeks to months", description: "Wounds heal; a stent graft or surgical graft needs ongoing imaging [r1]." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Shock, valve leak or tamponade in emergencies; lifelong blood pressure control afterwards." },
      { system: "Nervous", effect: "Stroke or spinal cord ischaemia can follow dissection or aortic surgery." },
      { system: "Respiratory", effect: "Basal collapse and infection after open repair." },
      { system: "Renal and gut", effect: "Ischaemia if branches are compromised." },
      { system: "Psychological", effect: "New anxiety and depression were each reported by 32% of dissection survivors surveyed [r5]." }
    ]
  },

  grading: {
    system: "Stanford dissection type, and abdominal aneurysm size",
    grades: [
      { grade: "Stanford A", description: "Involves the ascending aorta.", prognosis: "Surgical emergency; in an early registry, in-hospital mortality was 26% with surgery and 58% without [r4]." },
      { grade: "Stanford B", description: "Spares the ascending aorta.", prognosis: "In-hospital mortality 10.7% with medical treatment in the same registry [r4]." },
      { grade: "Small abdominal aneurysm", description: "3.0–5.4 cm diameter; ultrasound surveillance [r3]." },
      { grade: "Large abdominal aneurysm", description: "Repair is recommended at 5.5 cm or more in men and 5.0 cm or more in women, or if the aneurysm causes symptoms [r1]. Rapid growth also prompts surgical review. Thresholds differ between guidelines." },
      { grade: "Thoracic aneurysm", description: "Repair of the root, ascending or descending aorta is generally recommended at 5.5 cm, and earlier with inherited disease or other high-risk features [r1]." }
    ]
  },

  timeframes: {
    summary: "Surveillance can run for years. Recovery after repair depends on the operation; open repair takes longer than endovascular repair. Phases are clinical conventions.",
    healing: [
      { phase: "Acute care", startDay: 0, endDay: 10, description: "Emergency or elective repair, critical care and early mobility as cleared." },
      { phase: "Early recovery", startDay: 7, endDay: 42, description: "Home walking, wound healing, lifting limits set by the surgeon." },
      { phase: "Rehabilitation", startDay: 42, endDay: 180, description: "Graded cardiac rehabilitation and return to roles." },
      { phase: "Lifelong follow-up", startDay: 180, endDay: 365, description: "Imaging, blood pressure and risk factor care." }
    ],
    milestones: [
      { label: "Sitting out and walking", day: 2, note: "When the team clears it; varies with repair type." },
      { label: "Start outpatient cardiac rehabilitation", day: 42, note: "Timing set by the surgical team (clinical convention)." },
      { label: "Imaging review", day: 180, note: "Schedule varies with repair and guideline." }
    ],
    returnToSport: "Light to moderate aerobic activity is usually encouraged after specialist clearance. Heavy lifting, straining, burst exertion and collision sport are advised against long term; follow the treating team on competitive sport."
  },

  clinicalPresentation: {
    symptoms: ["Often none (aneurysm found on screening or other imaging)", "Sudden severe chest, back or abdominal pain (dissection or rupture)", "Fainting, weakness or collapse", "Numbness, limb weakness or a cold limb", "Deep, persistent back or abdominal ache with an expanding aneurysm"],
    signs: ["Pulsatile abdominal mass in some people", "Low blood pressure and pale clammy skin in rupture", "Pulse or blood pressure difference between limbs in some dissections", "New heart murmur or neurological deficit", "After repair: wound, lines and reduced lung expansion"]
  },

  assessment: {
    subjective: [
      "Known aneurysm size, site, last scan, planned surveillance or repair and activity advice",
      "Any new or changed chest, back, abdominal or flank pain, faintness or limb symptoms",
      "Blood pressure history, medicines, smoking and family history",
      "After repair: operation type, complications, pain, breathing and lifting limits",
      "Fears about exertion, coughing, sex and exercise"
    ],
    observation: ["Colour, alertness, work of breathing and distress", "Wounds, drains, lines and groin puncture sites", "Lower limb colour and movement"],
    palpation: ["Peripheral pulses and limb temperature; do not press on a known or suspected aneurysm", "Chest expansion after surgery"],
    rangeOfMotion: ["Shoulder, trunk and hip movement within wound precautions"],
    strength: ["Sit-to-stand and functional strength without breath holding"],
    neuro: ["Baseline and repeat lower limb power and sensation after thoracic repair (spinal cord ischaemia)", "Speech, face and arm if stroke is possible"],
    functional: ["Bed mobility, transfers, walking distance", "Six-minute walk or supervised exercise test in rehabilitation"],
    specialTests: [
      { name: "Aortic dissection detection risk score with D-dimer", purpose: "Emergency medical rule-out of acute aortic syndromes", procedure: "A 0–3 score from high-risk history, pain and examination features, combined with D-dimer (negative below 500 ng/mL).", positive: "A score above 1 or a positive D-dimer needs imaging.", sensitivity: "96.7% (D-dimer alone) [r8]", specificity: "64% (D-dimer alone) [r8]", refs: ["r8"] },
      { name: "Abdominal ultrasound", purpose: "Screen for and monitor abdominal aneurysm", procedure: "Measures the maximum aortic diameter.", positive: "3 cm or more [r9].", refs: ["r9"] },
      { name: "Abdominal palpation", purpose: "Not a screening test a physio should rely on", procedure: "A pulsatile mass may be felt in some people; a normal examination does not exclude aneurysm.", positive: "Any pulsatile mass with pain: emergency referral.", refs: [] }
    ],
    clinicalRules: [
      { name: "Low-risk dissection rule-out (medical)", description: "A detection risk score of 1 or less with a negative D-dimer missed 3 of 924 patients (failure rate 0.3%) [r8]." }
    ],
    outcomeMeasures: [
      { name: "Six-minute walk test", use: "Walking capacity before and after repair" },
      { name: "Borg RPE scale", use: "Keeping effort moderate" },
      { name: "SF-36 or other quality of life measure", use: "Recovery; physical scores are lower after type A dissection [r10]" },
      { name: "Anxiety and depression screen", use: "Common after dissection [r5]" }
    ],
    imaging: [
      { modality: "Ultrasound", indication: "Screening and surveillance of abdominal aneurysm", findings: "Diameter and growth." },
      { modality: "CT angiography", indication: "Acute symptoms, repair planning and follow-up", findings: "Dissection flap, rupture, branch involvement or endoleak." },
      { modality: "Echocardiography or MRI", indication: "Thoracic aorta and valve", findings: "Aortic root size, valve leak and pericardial fluid." }
    ]
  },

  differentials: [
    { name: "Acute coronary syndrome", distinguishing: "Central heavy chest pain with ECG and troponin change; dissection can also involve the coronaries." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Breathlessness, pleuritic pain, low saturation and DVT signs." },
    { name: "Mechanical low back pain", distinguishing: "Varies with movement and posture; new severe unrelenting pain in an older smoker is not mechanical until proven." },
    { name: "Renal colic", distinguishing: "Colicky flank pain with urinary features; a first episode in an older person needs aneurysm excluded." },
    { name: "Peripheral arterial disease", id: "peripheral-arterial-disease", distinguishing: "Exertional leg pain; often coexists." }
  ],
  redFlags: [
    "Sudden severe chest, back or abdominal pain, especially with faintness, collapse or pallor: call an ambulance. Do not exercise, mobilise or give manual therapy.",
    "Known aneurysm with new or worsening back or abdominal pain: emergency assessment for rupture.",
    "New leg weakness, numbness, speech change or a cold pulseless limb after dissection or repair: activate the rapid response team.",
    "Fever, wound breakdown, groin swelling or expanding haematoma after repair: urgent surgical review."
  ],

  management: {
    principles: "The medical team decides between surveillance, medicines and repair. Physiotherapy keeps people fit and confident while limiting large blood pressure surges: moderate effort, regular breathing and gradual progression. Very tight restriction may itself reduce function and quality of life [r11].",
    medical: [
      { name: "Blood pressure, lipid and smoking management", description: "Core care for all aortic disease [r1].", evidence: "strong", recommendation: "recommended", refs: ["r1"] },
      { name: "Screening and surveillance", description: "Screening men aged 65–74 reduced aneurysm-related death (0.19% v 0.33%) [r9]. Small aneurysms are rescanned at intervals set by size; several years may be acceptable for the smallest [r3].", evidence: "strong", recommendation: "recommended", refs: ["r9", "r3"] },
      { name: "Elective open or endovascular repair", description: "For abdominal aneurysms of 5.5 cm or more in men or 5.0 cm or more in women, symptomatic aneurysms, and thoracic aneurysms at site-specific thresholds [r1].", evidence: "strong", recommendation: "recommended", refs: ["r1"] },
      { name: "Emergency care for dissection or rupture", description: "Type A usually needs urgent surgery; type B is managed medically or with a stent graft depending on complications [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Preoperative supervised exercise", description: "A trial of 124 people found 6 weeks reduced combined heart, lung and kidney complications (22.6% v 41.9%) [r12]. A Cochrane review rated the overall evidence low to very low certainty [r7]. Clear it with the vascular team and keep effort moderate without straining.", evidence: "limited", recommendation: "consider", refs: ["r12", "r7"] },
      { name: "Exercise for people on surveillance", description: "Moderate exercise may improve some fitness measures in people not yet needing surgery; reviewers judged the evidence premature for firm recommendations [r13].", evidence: "limited", recommendation: "consider", refs: ["r13"] },
      { name: "Early mobility and breathing exercise after repair", description: "Sit out, walk, deep breathe and cough with wound support as cleared.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Cardiac rehabilitation after aortic surgery or dissection", description: "Recommended after surgery for aneurysm or dissection, on expert consensus with limited data [r1]. Intensity of 3–5 METs, avoiding strenuous or exhaustive lifting and maximal effort [r1]. 36% of type A survivors surveyed had not attended [r10].", evidence: "limited", recommendation: "recommended", refs: ["r1", "r10"] },
      { name: "Regular mild to moderate aerobic activity", description: "With blood pressure adequately controlled, 30–60 minutes at least 3–4 days a week is reasonable for thoracic or abdominal aneurysm [r1]. Build up gradually from current fitness.", evidence: "limited", recommendation: "recommended", refs: ["r1"] },
      { name: "Heavy lifting, straining, burst exertion and collision sport", description: "Guidelines advise avoiding intense isometric exercise, Valsalva efforts, burst activities and collision sports [r1]. Heavy lifting with breath holding can push systolic pressure above 300 mmHg [r1]. Light weights are accepted by consensus [r1]; there is no agreed safe weight limit, and direct data are sparse [r11].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r1", "r11"] }
    ],
    education: [
      "Call an ambulance for sudden severe chest, back or tummy pain or collapse.",
      "Regular moderate activity is usually good for you; ask your team what limits apply.",
      "Avoid heavy lifting, straining, sudden all-out efforts and collision sport [r1].",
      "Breathe out as you lift or stand, and avoid straining.",
      "Take blood pressure medicines and attend every scan.",
      "Ask whether your relatives should be screened."
    ]
  },

  rehab: {
    overview: "Progress by surgical clearance, wound healing and blood pressure response. Keep effort light to moderate (about RPE 11–13 on the 6–20 scale, a common clinical convention) and follow any set systolic pressure ceiling. Long-term blood pressure goals are usually below 130/80 mmHg [r1].",
    stages: [
      {
        name: "Ward phase after repair",
        timeframe: "Days 0–7",
        goals: ["Clear lungs", "Safe transfers and walking"],
        precautions: ["Follow surgical orders, blood pressure limits and line and drain care", "No breath holding"],
        exercises: [
          { name: "Deep breathing", dosage: "5–10 breaths every waking hour (clinical convention)", cues: "Slow in, relaxed out", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Supported cough", dosage: "2–3 huffs or coughs after breathing", cues: "Hold a pillow over the wound", figure: { pose: "ex-splint-cough", view: "lateral", props: ["chair"] } },
          { name: "Ankle pumps", dosage: "10–20 each waking hour", cues: "Full range", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Walking", dosage: "2–5 min, 3–4 times daily, building daily", cues: "Aid if needed", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Observations within ordered limits", "Independent or assisted-safe walking", "Chest clearing"]
      },
      {
        name: "Early home recovery",
        timeframe: "Weeks 1–6",
        goals: ["Walk 20–30 minutes", "Resume light daily tasks"],
        precautions: ["Surgeon's lifting and driving limits"],
        exercises: [
          { name: "Daily walking", dosage: "Build to 30 min, RPE 11–12 of 20", cues: "Able to talk comfortably" },
          { name: "Sit-to-stand", dosage: "2 × 8–10, 3 days a week", cues: "Breathe out on the way up", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Gentle shoulder and trunk mobility", dosage: "5–10 reps daily", cues: "Within comfort and wound limits" }
        ],
        progressionCriteria: ["Wound healed", "Medical clearance for rehabilitation"]
      },
      {
        name: "Cardiac rehabilitation",
        timeframe: "Weeks 6–16",
        goals: ["Improve fitness and strength", "Restore confidence"],
        precautions: ["Monitor blood pressure before, during and after", "Avoid maximal efforts and isometric straining"],
        exercises: [
          { name: "Static cycling", dosage: "20–30 min, 3 days a week, RPE 11–13", cues: "Steady, light resistance", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Treadmill walking", dosage: "20–30 min, moderate", cues: "Low incline first", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Light resistance circuit", dosage: "2 days a week, 1–3 × 12–15, light loads", cues: "Breathe on every repetition" }
        ],
        progressionCriteria: ["Blood pressure response within target", "Tolerates 30 minutes"]
      },
      {
        name: "Long-term activity",
        timeframe: "4 months onward",
        goals: ["Stay active for life", "Return to work and leisure"],
        precautions: ["Team-set limits on lifting and sport", "Report new pain at once"],
        exercises: [
          { name: "Aerobic activity", dosage: "Toward 150 min moderate a week", cues: "Regular beats hard" },
          { name: "Strength maintenance", dosage: "2 days a week, submaximal", cues: "No straining" },
          { name: "Home blood pressure checks", dosage: "As advised by the doctor", cues: "Record the values" }
        ],
        progressionCriteria: ["Self-manages intensity", "Surveillance booked"]
      }
    ]
  },

  safety: {
    beforeTreatment: [
      "Confirm aneurysm size or dissection type, repair status and the team's activity and blood pressure orders. If no exercise ceiling or lifting limit is written, ask for one.",
      "Compare resting blood pressure with the target (usually below 130/80 mmHg long term [r1]); if it is well above, defer exercise and contact the team (clinical convention; follow local policy).",
      "Ask about new chest, back, abdominal or limb symptoms.",
      "Check blood pressure (both arms if advised), heart rate and saturation.",
      "After repair: check wounds, puncture sites, drains, pulses and leg movement."
    ],
    stopCriteria: [
      "Sudden or severe pain, collapse or confusion: stop, call an ambulance or rapid response team.",
      "Blood pressure above the team's ceiling or a sharp fall (clinical convention; follow local policy): stop and escalate.",
      "New leg weakness, numbness or cold limb: emergency review."
    ],
    precautions: [
      "No exercise for a symptomatic or leaking aneurysm or an untreated acute aortic syndrome.",
      "Medically managed acute dissection: mobilise only on a specific medical order with heart rate and blood pressure limits (clinical convention; follow local policy).",
      "After thoracic or thoracoabdominal repair: check spinal drain orders before moving, and avoid low as well as high blood pressure because of spinal cord ischaemia (clinical convention; follow local policy).",
      "Avoid heavy or maximal lifting, breath holding, straining, burst exertion and collision sport [r1].",
      "No deep abdominal massage or forceful pressure over an aneurysm.",
      "Follow sternal precautions after open chest surgery and wound limits after abdominal surgery."
    ]
  },

  returnToSport: {
    criteria: ["Specialist clearance", "Controlled blood pressure at rest and on exercise", "Healed wounds and stable imaging", "Understands limits and warning signs"],
    tests: ["Supervised exercise test with blood pressure monitoring", "Six-minute walk distance"]
  },
  prognosis: "Screen-detected aneurysms can be watched and repaired electively; in the MASS trial 30-day mortality was 6% after elective and 37% after emergency surgery [r9]. In an early registry, in-hospital mortality for acute dissection was 27.4% [r4]. Some survivors become less active, and sexual activity often falls, mostly from fear [r5].",
  prevention: [
    "Do not smoke; stopping lowers the association over time [r6].",
    "Control blood pressure and lipids.",
    "Screen eligible people and families at risk according to local programs [r1].",
    "Keep surveillance appointments."
  ],
  clinicalPearls: [
    "New severe back pain in an older smoker is not for hands-on treatment until the aorta is considered.",
    "A missing pulse deficit or murmur does not rule out dissection [r4].",
    "Survivors often need permission to move: give specific, written activity advice.",
    "Teach exhalation with effort before the first sit-to-stand."
  ],
  related: ["peripheral-arterial-disease", "pulmonary-embolism", "deep-vein-thrombosis"],

  references: [
    { id: "r1", citation: "Isselbacher EM, Preventza O, Hamilton Black J, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease: A Report of the American Heart Association/American College of Cardiology Joint Committee on Clinical Practice Guidelines. Circulation. 2022;146(24):e334-e482.", pmid: "36322642", doi: "10.1161/CIR.0000000000001106", type: "clinical-practice-guideline", year: 2022 },
    { id: "r2", citation: "Mazzolai L, Teixido-Tura G, Lanzi S, et al. 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases. Eur Heart J. 2024;45(36):3538-3700.", pmid: "39210722", doi: "10.1093/eurheartj/ehae179", type: "clinical-practice-guideline", year: 2024 },
    { id: "r3", citation: "RESCAN Collaborators, Bown MJ, Sweeting MJ, et al. Surveillance intervals for small abdominal aortic aneurysms: a meta-analysis. JAMA. 2013;309(8):806-13.", pmid: "23443444", doi: "10.1001/jama.2013.950", type: "meta-analysis", year: 2013 },
    { id: "r4", citation: "Hagan PG, Nienaber CA, Isselbacher EM, et al. The International Registry of Acute Aortic Dissection (IRAD): new insights into an old disease. JAMA. 2000;283(7):897-903.", pmid: "10685714", doi: "10.1001/jama.283.7.897", type: "cohort", year: 2000 },
    { id: "r5", citation: "Chaddha A, Kline-Rogers E, Braverman AC, et al. Survivors of Aortic Dissection: Activity, Mental Health, and Sexual Function. Clin Cardiol. 2015;38(11):652-9.", pmid: "26769699", doi: "10.1002/clc.22418", type: "cross-sectional", year: 2015 },
    { id: "r6", citation: "Lederle FA, Johnson GR, Wilson SE, et al. Prevalence and associations of abdominal aortic aneurysm detected through screening. Aneurysm Detection and Management (ADAM) Veterans Affairs Cooperative Study Group. Ann Intern Med. 1997;126(6):441-9.", pmid: "9072929", doi: "10.7326/0003-4819-126-6-199703150-00004", type: "cross-sectional", year: 1997 },
    { id: "r7", citation: "Fenton C, Tan AR, Abaraogu UO, et al. Prehabilitation exercise therapy before elective abdominal aortic aneurysm repair. Cochrane Database Syst Rev. 2021;7(7):CD013662.", pmid: "34236703", doi: "10.1002/14651858.CD013662.pub2", type: "systematic-review", year: 2021 },
    { id: "r8", citation: "Nazerian P, Mueller C, Soeiro AM, et al. Diagnostic Accuracy of the Aortic Dissection Detection Risk Score Plus D-Dimer for Acute Aortic Syndromes: The ADvISED Prospective Multicenter Study. Circulation. 2018;137(3):250-258.", pmid: "29030346", doi: "10.1161/CIRCULATIONAHA.117.029457", type: "diagnostic-accuracy", year: 2018 },
    { id: "r9", citation: "Ashton HA, Buxton MJ, Day NE, et al. The Multicentre Aneurysm Screening Study (MASS) into the effect of abdominal aortic aneurysm screening on mortality in men: a randomised controlled trial. Lancet. 2002;360(9345):1531-9.", pmid: "12443589", doi: "10.1016/s0140-6736(02)11522-4", type: "rct", year: 2002 },
    { id: "r10", citation: "Pasadyn SR, Roselli EE, Artis AS, et al. From Court to Couch: Exercise and Quality of Life after Acute Type A Aortic Dissection. Aorta (Stamford). 2021;9(5):171-179.", pmid: "34610642", doi: "10.1055/s-0041-1731403", type: "cross-sectional", year: 2021 },
    { id: "r11", citation: "Chaddha A, Eagle KA, Braverman AC, et al. Exercise and Physical Activity for the Post-Aortic Dissection Patient: The Clinician's Conundrum. Clin Cardiol. 2015;38(11):647-51.", pmid: "26769698", doi: "10.1002/clc.22481", type: "narrative-review", year: 2015 },
    { id: "r12", citation: "Barakat HM, Shahin Y, Khan JA, et al. Preoperative Supervised Exercise Improves Outcomes After Elective Abdominal Aortic Aneurysm Repair: A Randomized Controlled Trial. Ann Surg. 2016;264(1):47-53.", pmid: "26756766", doi: "10.1097/SLA.0000000000001609", type: "rct", year: 2016 },
    { id: "r13", citation: "Wee IJY, Choong AMTL. A systematic review of the impact of preoperative exercise for patients with abdominal aortic aneurysm. J Vasc Surg. 2020;71(6):2123-2131.e1.", pmid: "30606665", doi: "10.1016/j.jvs.2018.09.039", type: "systematic-review", year: 2020 }
  ],

  animation: {
    title: "Aortic dissection and aneurysm",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 2, pose: "stand" },
          { t: 2.8, pose: "chest-clutch", ease: "in" },
          { t: 4.4, pose: "faint" },
          { t: 6, pose: "faint" }
        ],
        highlights: [{ t: [2.4, 6], at: "chest" }],
        impacts: [{ t: 2.6, at: "chest" }],
        captions: [
          { t: 0, text: "An older person is going about the day with no warning." },
          { t: 2.4, text: "Sudden severe pain strikes the chest or back." },
          { t: 4.4, text: "Faintness or collapse may follow. Call an ambulance." }
        ]
      },
      { type: "zoom", label: "Zoom to chest", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Look at the body's main artery." }] },
      {
        type: "closeup", label: "Dissection", duration: 7, scene: "heart-anterior",
        actions: [
          { t: 0, do: "hide", target: "sternum" },
          { t: 0, do: "camera", at: "ascendingAorta", zoom: 1.6, dur: 1 },
          { t: 0.3, do: "label", target: "aorta", at: "ascendingAorta", text: "Aorta" },
          { t: 2, do: "impact", at: "ascendingAorta" },
          { t: 2.2, do: "dissect", target: "aorta", at: "ascendingAorta", amount: 0.9, dur: 2.6 },
          { t: 2.4, do: "label", target: "aorta", at: "ascendingAorta", text: "Inner lining tears" },
          { t: 4.2, do: "label", target: "aorta", at: "ascendingAorta", text: "Blood splits the wall" },
          { t: 5.2, do: "camera", zoom: 1, dur: 1 },
          { t: 5.4, do: "bleed", target: "pericardium", dur: 1 },
          { t: 5.6, do: "label", target: "pericardium", at: "apex", text: "Blood around the heart" }
        ],
        captions: [
          { t: 0, text: "The aorta carries all the blood pumped out to the body." },
          { t: 2, text: "A tear in the inner lining lets blood into the wall." },
          { t: 4.2, text: "The split can spread and cut off branch arteries." },
          { t: 5.5, text: "Near the heart, it can leak around the heart or through the valve." }
        ]
      },
      {
        type: "closeup", label: "Aneurysm", duration: 8, scene: "abdomen-anterior",
        actions: [
          { t: 0, do: "hide", target: "smallBowel" },
          { t: 0, do: "hide", target: "largeBowel" },
          { t: 0, do: "hide", target: "stomach" },
          { t: 0, do: "hide", target: "pancreas" },
          { t: 0, do: "hide", target: "liver" },
          { t: 0, do: "camera", at: "infrarenalAorta", zoom: 1.8, dur: 1 },
          { t: 0.3, do: "label", target: "abdominalAorta", at: "infrarenalAorta", text: "Abdominal aorta (bowel hidden)" },
          { t: 2, do: "dilate", target: "abdominalAorta", at: "infrarenalAorta", type: "fusiform", amount: 1, dur: 2 },
          { t: 2, do: "label", target: "abdominalAorta", at: "infrarenalAorta", text: "Aneurysm" },
          { t: 5, do: "rupture", target: "abdominalAorta", at: "infrarenalAorta" },
          { t: 5.2, do: "label", target: "abdominalAorta", at: "infrarenalAorta", text: "Rupture" }
        ],
        captions: [
          { t: 0, text: "An aneurysm is a different problem: the wall slowly widens." },
          { t: 2, text: "Below the kidneys is a common site, often with no symptoms." },
          { t: 5, text: "Rupture causes severe internal bleeding and needs emergency surgery." }
        ]
      },
      {
        type: "micro", label: "Artery wall", duration: 7, tissue: "artery",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.8, stage: "endothelial-injury" }, { t: 3.6, stage: "plaque" }, { t: 5.4, stage: "stabilised" }],
        captions: [
          { t: 0, text: "The aortic wall has a lining, an elastic middle layer and a tough outer coat." },
          { t: 1.8, text: "Smoking and high blood pressure injure the wall." },
          { t: 3.6, text: "Inflammation and disease weaken the elastic layer over years." },
          { t: 5.4, text: "Stopping smoking and controlling blood pressure protect the wall." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C5" }
};
