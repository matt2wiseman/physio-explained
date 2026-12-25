export default {
  id: "hospital-associated-deconditioning",
  name: "Hospital-associated deconditioning",
  shortName: "Hospital deconditioning",
  aka: ["hospital-associated disability", "hospital-associated functional decline", "post-hospital syndrome weakness", "bed rest deconditioning", "hospital-acquired deconditioning"],
  region: "medical",
  tissues: ["muscle", "multiple"],
  onset: "acute-or-gradual",
  mechanismType: ["immobility", "metabolic", "degenerative"],
  populations: ["older medical and surgical inpatients", "people who are frail on admission", "people with dementia or delirium", "people with long hospital stays"],
  sports: [],
  urgency: "routine",
  summary: "Loss of strength, mobility and ability to do daily activities during a hospital stay, driven by low activity, illness and poor intake. It affects about a third of older inpatients and is partly preventable.",
  keyFacts: [
    { label: "How common", value: "About 30% of adults aged 65 and over lose independence in daily activities" },
    { label: "Typical ward activity", value: "Older medical inpatients spent 83% of time lying in one study" },
    { label: "Main driver", value: "Low mobility, with illness, delirium, poor nutrition and ward processes" },
    { label: "Key measure", value: "De Morton Mobility Index (DEMMI) or a daily mobility level" },
    { label: "Imaging", value: "None specific; investigate new causes of weakness" }
  ],
  overview: "**Hospital-associated deconditioning** is the decline in physical function that happens around an acute admission. The wider term, hospital-associated disability, means losing the ability to do basic activities of daily living independently. It can occur even when the illness that caused admission is treated successfully, and affects about one third of patients over 70 [r1]. A meta-analysis put the prevalence at 30% in adults aged 65 and over in acute care [r2].\n\nBed rest is not the whole story: illness, inflammation, delirium, poor food intake, continence care and hospital routines all contribute. In a prospective study, low in-hospital mobility was the strongest modifiable predictor of functional decline at discharge [r3]. The physiotherapist's job is to find people at risk early, get them upright and walking, prescribe strength work, and coordinate with the ward so activity happens between sessions.",

  epidemiology: {
    text: "Hospital-associated disability affected 30% (95% CI 24–33%) of older adults in pooled data [r2]. In 684 patients aged 70 and over admitted to internal medicine wards for a non-disabling problem, 41% reported functional decline at discharge and 46% one month later [r3]. Low mobility is common: in 498 medical patients aged 70 and over, 16% were in the lowest mobility group and it was strongly associated with decline in daily activities [r4]. In 45 older male medical inpatients monitored with accelerometers, on average 83% of the measured stay was spent lying in bed, although most could walk [r5].",
    riskFactors: {
      intrinsic: [
        "Older age, frailty and reduced function before admission [r1]",
        "Cognitive impairment, dementia or delirium [r1]",
        "Acute illness severity and multimorbidity",
        "Undernutrition and pain"
      ],
      extrinsic: [
        "Low mobility and bed rest orders, often without a documented medical reason (modifiable) [r4]",
        "Poor food intake (modifiable) [r3]",
        "Suboptimal continence care, for example pads or catheters instead of walking to the toilet (modifiable) [r3]",
        "Longer length of stay [r3]",
        "Lines, drains, restraints and a ward with nowhere to walk"
      ]
    }
  },

  mechanism: {
    summary: "Admission abruptly removes most daily loading. Muscle, heart and lungs, balance and brain all lose stimulus at the same time as illness drives catabolism, so reserve falls fastest in people who had least of it.",
    sequence: [
      "Acute illness or surgery causes fatigue, pain and inflammation.",
      "The person stays in bed or a chair, even if able to walk.",
      "Muscle protein synthesis responds less to food, and strength and power drop.",
      "Aerobic capacity and orthostatic tolerance fall, so standing feels harder.",
      "Delirium, poor sleep and low intake add to the decline.",
      "At discharge, tasks such as rising, walking or washing now need help."
    ],
    variants: [
      { name: "Bed rest", description: "Ordered or default rest, the most marked unloading." },
      { name: "Reduced steps without bed rest", description: "Even moving about much less for two weeks reduced leg lean mass in healthy older people [r6]." },
      { name: "Critical illness", description: "Severe weakness after intensive care needs its own assessment (see ICU-acquired weakness)." }
    ]
  },

  anatomy: {
    text: "Antigravity muscles (quadriceps, gluteals, calf, trunk extensors) are loaded almost continuously in daily life and lose that stimulus first. The cardiovascular system relies on frequent upright posture to keep blood pressure reflexes and blood volume. Balance depends on regular practice of standing and walking.",
    structures: [
      { name: "Quadriceps and gluteal muscles", role: "Rise from a chair, climb stairs, walk." },
      { name: "Calf muscles", role: "Push off, keep balance and help venous return." },
      { name: "Diaphragm and intercostals", role: "Ventilation; lung volumes are lower lying flat." },
      { name: "Heart and blood vessels", role: "Maintain blood pressure when upright and deliver oxygen to muscle." },
      { name: "Skin over bony prominences", role: "Vulnerable to pressure injury when movement stops." },
      { name: "Brain", role: "Orientation, attention and motivation to move." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Unloaded muscle breaks down the balance between protein synthesis and breakdown. In healthy people aged about 67, 10 days of bed rest reduced knee extensor strength by about 13%, stair-climbing power by 14% and maximal aerobic capacity by 12% [r7]. Fourteen days of much reduced steps lowered leg fat-free mass by about 4% and reduced the muscle protein synthesis response to a meal by 26% [r6]. Sick, older inpatients start with less reserve than these volunteers.",
    structures: [
      { name: "Skeletal muscle", effect: "Atrophy, loss of power and insulin resistance." },
      { name: "Cardiovascular system", effect: "Lower aerobic capacity and orthostatic tolerance." },
      { name: "Lungs and skin", effect: "Risk of atelectasis, pneumonia and pressure injury." }
    ],
    muscles: [
      { name: "Quadriceps and hip extensors", effect: "Sit-to-stand becomes the limiting task." },
      { name: "Plantarflexors", effect: "Weaker push-off and slower walking." },
      { name: "Trunk and respiratory muscles", effect: "Poorer sitting balance and cough." }
    ],
    cellular: [
      { phase: "Anabolic resistance", timing: "Within days", description: "Feeding stimulates less muscle protein synthesis [r6]." },
      { phase: "Inflammation and insulin resistance", timing: "Days to weeks", description: "Inflammatory markers and insulin resistance rose with step reduction [r6]; acute illness adds to this." },
      { phase: "Fibre atrophy", timing: "Days to weeks", description: "Muscle fibres shrink and force falls faster than mass." },
      { phase: "Recovery", timing: "Weeks to months", description: "Needs progressive loading, adequate protein and energy; some people do not return to baseline." }
    ],
    systems: [
      { system: "Musculoskeletal", effect: "Weakness, stiffness and bone loading lost." },
      { system: "Cardiorespiratory", effect: "Reduced aerobic capacity [r7], postural dizziness and lower lung volumes." },
      { system: "Nervous and cognitive", effect: "Delirium, poor sleep and reduced balance." },
      { system: "Vascular", effect: "Venous stasis and risk of venous thromboembolism." },
      { system: "Skin", effect: "Pressure injury risk rises with immobility." },
      { system: "Psychological", effect: "Low mood, fear of falling and learned dependence." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Decline begins within days of admission; recovery takes weeks to months and may be incomplete. These phases describe a rehabilitation course, not tissue healing.",
    healing: [
      { phase: "Acute admission: prevent loss", startDay: 0, endDay: 10, description: "Early upright activity, walking and strength work alongside medical care." },
      { phase: "Transition and early recovery", startDay: 7, endDay: 42, description: "Inpatient rehabilitation, transition care or home with a programme." },
      { phase: "Rebuild and maintain", startDay: 42, endDay: 180, description: "Community strength, balance and endurance training." }
    ],
    milestones: [
      { label: "First out of bed and walk", day: 1, note: "As soon as medically safe (clinical convention)." },
      { label: "Return to usual mobility level", day: 30, note: "Variable; compare with the level two weeks before admission." },
      { label: "Community programme established", day: 60, note: "Clinical convention." }
    ],
    returnToSport: "The goal is return to pre-admission function: transfers, walking distance, stairs, self-care and community access. Some people do not regain it; plan supports early and follow local driving licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Feeling weak and tired", "Dizziness on getting up", "Needing help with tasks that were independent before", "Reduced appetite and motivation", "Worry about going home"],
    signs: ["Difficulty rising from the bed or chair", "Slow, short-stepped walking or needing a new aid", "Sitting or lying most of the day", "Postural blood pressure drop", "Fluctuating attention (possible delirium)"]
  },

  assessment: {
    subjective: [
      "Function two weeks before admission: mobility, aids, falls, activities of daily living and help received (ask family or carers).",
      "Current symptoms: pain, breathlessness, dizziness, fatigue, sleep.",
      "Food and fluid intake and recent weight change.",
      "Home layout, stairs, supports and personal goals.",
      "Medical plan, restrictions and reason for any bed rest order."
    ],
    observation: ["Level of activity across the day", "Lines, drains, catheter, oxygen", "Skin over sacrum and heels", "Alertness and attention"],
    palpation: ["Calf tenderness, warmth or swelling", "Peripheral oedema", "Muscle bulk of thighs"],
    rangeOfMotion: ["Ankle dorsiflexion", "Hip and knee extension after long sitting", "Shoulder elevation for reaching and dressing"],
    strength: ["Handgrip dynamometry", "Sit-to-stand ability and number in 30 s", "Manual muscle testing of hips and knees (MRC sum score if ICU-related weakness is suspected)"],
    neuro: ["Delirium screen (for example 4AT or CAM)", "New focal weakness or sensory loss", "Sitting and standing balance"],
    functional: ["Bed mobility", "Transfers", "Walking distance and aid", "Stairs before discharge if needed at home", "Gait speed"],
    specialTests: [
      { name: "De Morton Mobility Index (DEMMI)", purpose: "Mobility from bed to dynamic balance in older acute medical patients.", procedure: "15 items scored from bed mobility through to jumping, converted to a 100-point scale.", positive: "Low scores; a change of about 10 points was the minimal clinically important difference [r8].", refs: ["r8"] },
      { name: "Lying and standing blood pressure", purpose: "Check orthostatic tolerance before mobilising.", procedure: "Measure after at least 5 minutes lying, then repeatedly on standing for up to 3 minutes.", positive: "A sustained fall of 20 mmHg or more systolic or 10 mmHg or more diastolic within 3 minutes of standing (consensus definition [r17]; follow local policy). Note symptoms even without this drop.", refs: ["r17"] },
      { name: "4AT or Confusion Assessment Method", purpose: "Screen for delirium, which changes how to treat and needs medical review.", procedure: "Brief bedside test of alertness, orientation, attention and acute change.", positive: "A positive screen or new inattention.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "De Morton Mobility Index", use: "Mobility change across the admission [r8]." },
      { name: "Short Physical Performance Battery", use: "Balance, gait and chair rise." },
      { name: "Barthel Index or Katz ADL", use: "Independence in daily activities." },
      { name: "Daily steps or highest mobility level", use: "Activity actually achieved on the ward." }
    ],
    imaging: [
      { modality: "Venous ultrasound", indication: "Suspected deep vein thrombosis", findings: "Non-compressible vein." },
      { modality: "Chest imaging and bloods", indication: "New breathlessness, fever or unexplained decline", findings: "Pneumonia, atelectasis, anaemia or electrolyte disturbance." }
    ]
  },

  differentials: [
    { name: "ICU-acquired weakness", id: "icu-acquired-weakness", distinguishing: "Symmetrical limb weakness after critical illness, often severe, with low MRC sum score." },
    { name: "Delirium", id: "delirium", distinguishing: "Acute fluctuating inattention rather than weakness alone; needs cause-finding." },
    { name: "Stroke", id: "ischaemic-stroke", distinguishing: "Sudden focal or one-sided weakness: activate the stroke pathway." },
    { name: "Guillain-Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Progressive symmetrical weakness with reduced reflexes over days." },
    { name: "Frailty", id: "frailty-falls", distinguishing: "Pre-existing low reserve; deconditioning adds acute loss on top." },
    { name: "Sarcopenia", id: "sarcopenia", distinguishing: "A muscle disease with low strength and mass, which may be present before admission." }
  ],

  redFlags: [
    "Sudden one-sided weakness, facial droop or speech change: call for emergency stroke response.",
    "Calf swelling and pain: do not exercise or massage the leg; arrange same-day medical review for DVT.",
    "Chest pain, sudden breathlessness, low oxygen saturation or collapse: stop and call the medical emergency team (or an ambulance at home) for possible pulmonary embolism or cardiac event.",
    "New confusion or drowsiness: screen for delirium and escalate the same day, as it usually has a medical cause such as infection, a medicine or a metabolic disturbance [r9].",
    "Rapidly progressive weakness, new bladder or bowel change or saddle numbness: emergency medical review the same day for spinal cord or nerve compression or Guillain-Barré syndrome.",
    "A fall with head strike or possible head strike, especially on an anticoagulant or antiplatelet, or hip, neck or back pain afterwards: do not move or lift until assessed; urgent medical assessment and neurological observations.",
    "Fever, rising oxygen need or low blood pressure: follow the hospital's deteriorating patient pathway."
  ],

  management: {
    principles: "Make activity part of medical care, not an extra. Every day, agree with the team what the person can safely do and make sure it happens: sit out for meals, walk to the toilet, dress. Combine mobility with delirium prevention, nutrition, sleep, continence care and early discharge planning [r1,r10].",
    medical: [
      { name: "Review bed rest orders, lines and catheters", description: "Remove restrictions and tethers as soon as safe; many bed rest episodes had no documented medical reason [r4].", evidence: "limited", recommendation: "recommended", refs: ["r4"] },
      { name: "Multicomponent delirium prevention", description: "Orientation, sleep, mobility, vision, hearing, hydration and food. In a meta-analysis it cut the odds of delirium (OR 0.47) and of falls [r10].", evidence: "moderate", recommendation: "recommended", refs: ["r10"] },
      { name: "Nutrition", description: "Screen on admission; dietitian referral. Most older people with acute or chronic illness are advised about 1.2–1.5 g protein per kg body weight a day; people with severe kidney disease (eGFR below 30) who are not on dialysis may need to limit protein, so their renal team or dietitian sets the target [r11]. In someone who has eaten very little or is malnourished, restarting nutrition can cause refeeding syndrome (falls in phosphate, potassium or magnesium, or thiamine deficiency), so the medical team and dietitian assess risk and monitor bloods [r16].", evidence: "limited", recommendation: "recommended", refs: ["r11", "r16"] },
      { name: "Acute geriatric care and early discharge planning", description: "Team-based review of function, cognition and home supports [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Drug treatment for deconditioning", description: "There is no established medicine for this; review sedatives and antihypertensives that limit mobility.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    physio: [
      { name: "Individualised in-hospital exercise with resistance, balance and walking", description: "In patients with a mean age of 87, twice-daily moderate exercise improved the Short Physical Performance Battery by 2.2 points and Barthel by 6.9 points over usual care, without adverse effects [r12]. A meta-analysis of 12 trials also found better function and physical performance [r13].", evidence: "moderate", recommendation: "recommended", refs: ["r12", "r13"] },
      { name: "Exercise programmes: certainty of benefit", description: "A larger Cochrane review found exercise may make no clinically important difference to independence at discharge, but probably does not increase falls [r14]. Expect modest, variable gains.", evidence: "conflicting", recommendation: "consider", refs: ["r14"] },
      { name: "Structured walking programme", description: "Assisted walking up to twice daily with encouragement preserved community mobility one month after discharge, though daily activity scores did not change [r15].", evidence: "limited", recommendation: "recommended", refs: ["r15"] },
      { name: "Ward-wide activity: sit out, walk to toilet, self-care", description: "Coordinate with nursing and family so activity happens between sessions.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Range of motion or bed exercises alone for someone who can stand", description: "Passive or supine exercise alone does not load muscle or balance enough.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Resting in bed for long periods weakens you; getting up is part of getting better.",
      "Aim to walk several times a day, even short distances, with the help you need.",
      "Sit out for meals and dress in your own clothes if you can.",
      "Eat and drink well; tell staff if you cannot.",
      "Keep exercising at home; recovery takes weeks to months."
    ]
  },

  rehab: {
    overview: "Progress each day by the person's response, not by a fixed timetable. Use effort ratings (for example Borg 0–10, aiming around 3–6 as a clinical convention) and observations. Do a little often.",
    stages: [
      {
        name: "Acute ward: keep them moving",
        timeframe: "Days 0–5 (typical)",
        goals: ["Sit out of bed daily", "Walk or transfer at least twice daily", "No pressure injury or venous thromboembolism"],
        precautions: ["Check observations and orders first", "Monitor for postural symptoms", "Follow surgical or fracture weight-bearing orders"],
        exercises: [
          { name: "Ankle pumps and deep breathing", dosage: "10–20 reps hourly while awake", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Bed bridge", dosage: "2 × 5–10, if no contraindication", figure: { pose: "ex-bed-bridge", view: "lateral", props: ["hospital-bed"] } },
          { name: "Edge-of-bed sitting with reaching", dosage: "5–10 minutes, progress to unsupported", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "2 × 5, several times a day", cues: "Feet back, lean forward", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Assisted walking", dosage: "2 or more walks a day with aid and assistance as needed" }
        ],
        progressionCriteria: ["Stable observations on standing", "Transfers with one person or less", "Walks a short distance"]
      },
      {
        name: "Build in-hospital strength and endurance",
        timeframe: "Days 3–14",
        goals: ["Return towards pre-admission mobility", "Stairs practice if needed at home", "Safe plan for discharge"],
        precautions: ["Stop for chest pain, faintness or unusual breathlessness"],
        exercises: [
          { name: "Sit-to-stand with increased load or lower seat", dosage: "2–3 × 8–12, once or twice daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Seated knee extension with cuff weight", dosage: "2–3 × 10 at moderate to hard effort", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Standing march and weight shift", dosage: "3 × 30 s with support", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Progressive walking", dosage: "Build to 10–20 minutes total a day", cues: "Count bouts or steps" },
          { name: "Step-ups", dosage: "2 × 5–8 each leg with rail", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } }
        ],
        progressionCriteria: ["Meets discharge mobility needs", "Carer training done if required", "Written home programme"]
      },
      {
        name: "Home or transition programme",
        timeframe: "Weeks 2–12",
        goals: ["Regain pre-admission walking and self-care", "Improve balance and confidence"],
        precautions: ["Re-check after any new illness or fall"],
        exercises: [
          { name: "Strength circuit (sit-to-stand, calf raise, step-up)", dosage: "3 days a week, 2–3 × 8–12", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Balance practice", dosage: "3 days a week, near a bench", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Walking", dosage: "Most days, gradually longer" }
        ],
        progressionCriteria: ["Back to baseline or a stable new level", "Joined a community or home programme"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Transfers and walks at the level needed for home, with the supports arranged", "Stairs safe if required", "Person and carer understand the programme and warning signs"],
    tests: ["DEMMI", "Short Physical Performance Battery", "Gait speed", "Sit-to-stand"]
  },
  prognosis: "Hospital-associated disability is linked with loss of independent living [r1]. Low mobility predicted decline in daily activities, new institutionalisation and death in an observational cohort [r4]; this association is partly confounded by illness severity. Decline often persists one month after discharge [r3].",
  prevention: ["Activity orders that default to mobilising unless there is a stated reason", "Mobility assessed on admission and daily", "Walking to the toilet instead of pads or catheters where safe", "Adequate meals and fluids with help if needed", "Delirium prevention bundles [r10]"],
  clinicalPearls: [
    "Ask the family what the person could do two weeks ago; admission-day function is not baseline.",
    "Lunch out of bed in a chair is a small, repeatable strength session.",
    "Weakness that is one-sided, rapidly progressive or with new bladder change is not deconditioning.",
    "Measure something (steps, sit-to-stands, mobility level) so the team can see change."
  ],
  related: ["frailty-falls", "sarcopenia", "pressure-injury", "delirium", "icu-acquired-weakness"],

  safety: {
    beforeTreatment: [
      "Read the notes and ask the nurse: diagnosis, restrictions, weight-bearing and surgical precautions, falls in hospital and overnight events.",
      "Check observations (heart rate, blood pressure, oxygen saturation, respiratory rate, temperature, early warning score) and relevant results (haemoglobin, potassium, glucose).",
      "Check anticoagulation and any suspected or new deep vein thrombosis or pulmonary embolism; if suspected or newly diagnosed, confirm the medical team has cleared mobilising.",
      "If nutrition has just restarted after very poor intake, check phosphate, potassium and magnesium; delay exercise and ask the medical team if they are low (clinical convention) [r16].",
      "Check lines, drains, catheter and oxygen supply; secure them and plan the route.",
      "Screen for delirium and orthostatic symptoms; check footwear, aid and pain."
    ],
    stopCriteria: [
      "Faintness, symptomatic blood pressure drop or marked change in heart rate: sit or lie down and escalate (clinical convention; follow local policy).",
      "Oxygen saturation below the prescribed target, or new breathlessness or chest pain (clinical convention; follow local policy).",
      "New confusion, neurological signs, or a rise in early warning score: stop and notify nursing and medical staff.",
      "Fall, line dislodgement, bleeding or wound problem. After a fall, check for head strike and hip or spine injury before any lift, and get urgent medical assessment, particularly on an anticoagulant."
    ],
    precautions: [
      "Do not mobilise against a documented medical restriction without discussing it with the treating team.",
      "Use two people or a lifting aid when weakness or cognition makes safety uncertain (follow local manual handling policy).",
      "Infection control: follow ward isolation and equipment cleaning rules.",
      "Protect skin during transfers; avoid dragging."
    ]
  },

  references: [
    { id: "r1", citation: "Covinsky KE, Pierluissi E, Johnston CB. Hospitalization-associated disability: \"She was probably able to ambulate, but I'm not sure\". JAMA. 2011;306(16):1782-93.", pmid: "22028354", doi: "10.1001/jama.2011.1556", type: "narrative-review", year: 2011 },
    { id: "r2", citation: "Loyd C, Markland AD, Zhang Y, et al. Prevalence of hospital-associated disability in older adults: a meta-analysis. J Am Med Dir Assoc. 2020;21(4):455-461.e5.", pmid: "31734122", doi: "10.1016/j.jamda.2019.09.015", type: "meta-analysis", year: 2020 },
    { id: "r3", citation: "Zisberg A, Shadmi E, Gur-Yaish N, et al. Hospital-associated functional decline: the role of hospitalization processes beyond individual risk factors. J Am Geriatr Soc. 2015;63(1):55-62.", pmid: "25597557", doi: "10.1111/jgs.13193", type: "cohort", year: 2015 },
    { id: "r4", citation: "Brown CJ, Friedkin RJ, Inouye SK. Prevalence and outcomes of low mobility in hospitalized older patients. J Am Geriatr Soc. 2004;52(8):1263-70.", pmid: "15271112", doi: "10.1111/j.1532-5415.2004.52354.x", type: "cohort", year: 2004 },
    { id: "r5", citation: "Brown CJ, Redden DT, Flood KL, et al. The underrecognized epidemic of low mobility during hospitalization of older adults. J Am Geriatr Soc. 2009;57(9):1660-5.", pmid: "19682121", doi: "10.1111/j.1532-5415.2009.02393.x", type: "cohort", year: 2009 },
    { id: "r6", citation: "Breen L, Stokes KA, Churchward-Venne TA, et al. Two weeks of reduced activity decreases leg lean mass and induces \"anabolic resistance\" of myofibrillar protein synthesis in healthy elderly. J Clin Endocrinol Metab. 2013;98(6):2604-12.", pmid: "23589526", doi: "10.1210/jc.2013-1502", type: "basic-science", year: 2013 },
    { id: "r7", citation: "Kortebein P, Symons TB, Ferrando A, et al. Functional impact of 10 days of bed rest in healthy older adults. J Gerontol A Biol Sci Med Sci. 2008;63(10):1076-81.", pmid: "18948558", doi: "10.1093/gerona/63.10.1076", type: "basic-science", year: 2008 },
    { id: "r8", citation: "de Morton NA, Davidson M, Keating JL. The de Morton Mobility Index (DEMMI): an essential health index for an ageing world. Health Qual Life Outcomes. 2008;6:63.", pmid: "18713451", doi: "10.1186/1477-7525-6-63", type: "cohort", year: 2008 },
    { id: "r9", citation: "Inouye SK, Westendorp RG, Saczynski JS. Delirium in elderly people. Lancet. 2014;383(9920):911-22.", pmid: "23992774", doi: "10.1016/S0140-6736(13)60688-1", type: "narrative-review", year: 2014 },
    { id: "r10", citation: "Hshieh TT, Yue J, Oh E, et al. Effectiveness of multicomponent nonpharmacological delirium interventions: a meta-analysis. JAMA Intern Med. 2015;175(4):512-20.", pmid: "25643002", doi: "10.1001/jamainternmed.2014.7779", type: "meta-analysis", year: 2015 },
    { id: "r11", citation: "Bauer J, Biolo G, Cederholm T, et al. Evidence-based recommendations for optimal dietary protein intake in older people: a position paper from the PROT-AGE Study Group. J Am Med Dir Assoc. 2013;14(8):542-59.", pmid: "23867520", doi: "10.1016/j.jamda.2013.05.021", type: "consensus-statement", year: 2013 },
    { id: "r12", citation: "Martínez-Velilla N, Casas-Herrero A, Zambom-Ferraresi F, et al. Effect of exercise intervention on functional decline in very elderly patients during acute hospitalization: a randomized clinical trial. JAMA Intern Med. 2019;179(1):28-36.", pmid: "30419096", doi: "10.1001/jamainternmed.2018.4869", type: "rct", year: 2019 },
    { id: "r13", citation: "Valenzuela PL, Morales JS, Castillo-García A, et al. Effects of exercise interventions on the functional status of acutely hospitalised older adults: a systematic review and meta-analysis. Ageing Res Rev. 2020;61:101076.", pmid: "32330558", doi: "10.1016/j.arr.2020.101076", type: "meta-analysis", year: 2020 },
    { id: "r14", citation: "Hartley P, Keating JL, Jeffs KJ, et al. Exercise for acutely hospitalised older medical patients. Cochrane Database Syst Rev. 2022;11(11):CD005955.", pmid: "36355032", doi: "10.1002/14651858.CD005955.pub3", type: "systematic-review", year: 2022 },
    { id: "r15", citation: "Brown CJ, Foley KT, Lowman JD, et al. Comparison of posthospitalization function and community mobility in hospital mobility program and usual care patients: a randomized clinical trial. JAMA Intern Med. 2016;176(7):921-7.", pmid: "27243899", doi: "10.1001/jamainternmed.2016.1870", type: "rct", year: 2016 },
    { id: "r16", citation: "da Silva JSV, Seres DS, Sabino K, et al. ASPEN consensus recommendations for refeeding syndrome. Nutr Clin Pract. 2020;35(2):178-195.", pmid: "32115791", doi: "10.1002/ncp.10474", type: "consensus-statement", year: 2020 },
    { id: "r17", citation: "Freeman R, Wieling W, Axelrod FB, et al. Consensus statement on the definition of orthostatic hypotension, neurally mediated syncope and the postural tachycardia syndrome. Clin Auton Res. 2011;21(2):69-72.", pmid: "21431947", doi: "10.1007/s10286-011-0119-5", type: "consensus-statement", year: 2011 }
  ],

  animation: {
    title: "How hospital deconditioning happens",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "patient", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "patient", pose: "bed-supine", root: { x: 0 } },
          { t: 2.6, actor: "patient", pose: "bed-semi", root: { x: 0 } },
          { t: 4.4, actor: "patient", pose: "bed-edge", root: { x: 0 } },
          { t: 5.8, actor: "patient", pose: "sit-to-stand", root: { x: 0 } },
          { t: 7, actor: "patient", pose: "bed-edge", root: { x: 0 } }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "monitor", type: "monitor" }],
        highlights: [{ t: [4.4, 7], at: "thighR" }],
        captions: [
          { t: 0, text: "An older person is admitted unwell and stays in bed for most of each day." },
          { t: 2.6, text: "Meals and rest happen in bed, although they could walk before admission." },
          { t: 4.4, text: "Days later, sitting up brings dizziness and the legs feel weak." },
          { t: 5.8, text: "Standing now takes help." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "thighR", captions: [{ t: 0, text: "Looking at the thigh, where loading has stopped." }] },
      {
        type: "closeup", label: "Unloaded muscle", duration: 8, scene: "thigh-anterior",
        actions: [
          { t: 0, do: "fade", target: "rfCentralTendon", to: 0, dur: 0.1 },
          { t: 0, do: "highlight", target: "rectusFemoris" },
          { t: 0.3, do: "label", target: "rectusFemoris", text: "Antigravity muscle" },
          { t: 2.0, do: "atrophy", target: "rectusFemoris", amount: 0.8, dur: 2.5 },
          { t: 2.0, do: "atrophy", target: "vastusLateralis", amount: 0.8, dur: 2.5 },
          { t: 2.0, do: "atrophy", target: "vastusMedialis", amount: 0.8, dur: 2.5 },
          { t: 4.8, do: "label", target: "vastusLateralis", text: "Strength and power fall" },
          { t: 6.0, do: "camera", target: "rectusFemoris", zoom: 1.4, dur: 1 }
        ],
        captions: [
          { t: 0, text: "The thigh muscles are built to be loaded many times a day." },
          { t: 2.0, text: "Without that load they lose strength, power and size." },
          { t: 4.8, text: "Rising and walking become the first tasks to fail." }
        ]
      },
      {
        type: "micro", label: "Muscle change", duration: 9, tissue: "muscle-wasting",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "catabolism" }, { t: 4, stage: "atrophy" }, { t: 6, stage: "resistance-training" }, { t: 7.5, stage: "regrowth" }],
        captions: [
          { t: 0, text: "Healthy muscle keeps building and breaking down protein in balance." },
          { t: 2, text: "Illness and inactivity blunt building and favour breakdown." },
          { t: 4, text: "Fibres shrink, so less force is available." },
          { t: 6, text: "Early, progressive loading gives the signal to rebuild." },
          { t: 7.5, text: "With food and training, much function can return." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H5" }
};
