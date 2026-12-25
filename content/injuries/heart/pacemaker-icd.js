export default {
  id: "pacemaker-icd",
  name: "Pacemaker and implantable defibrillator (ICD)",
  shortName: "Pacemaker and ICD",
  aka: ["pacemaker", "PPM", "ICD", "implantable cardioverter defibrillator", "CRT", "cardiac resynchronisation therapy", "CIED", "cardiac implantable electronic device", "leadless pacemaker"],
  region: "heart",
  tissues: ["heart", "joint-capsule", "skin"],
  onset: "acute-or-gradual",
  mechanismType: ["degenerative", "vascular", "genetic", "surgical"],
  populations: ["older adults with slow rhythms or heart block", "people with heart failure or previous heart attack", "survivors of dangerous ventricular rhythms", "young people with inherited heart conditions"],
  sports: [],
  urgency: "urgent",
  summary: "An implanted device that paces a slow heart, resynchronises a failing one or treats dangerous rhythms. Physiotherapy protects the wound and leads, avoids stiff shoulders and builds activity safely.",
  keyFacts: [
    { label: "Complications", value: "9.5% of 5918 patients had at least one in a national Danish cohort" },
    { label: "Shoulder", value: "Early pendulum exercise reduced loss of movement in one randomised trial" },
    { label: "Exercise and ICD", value: "No increase in shocks with training in heart failure (HF-ACTION)" },
    { label: "Key check", value: "Device type, pacing settings and ICD therapy zones before exercise" },
    { label: "Electrotherapy", value: "Can interfere; do not apply without cardiology advice" }
  ],
  overview: "A **pacemaker** senses the heart's own rhythm and paces when it is too slow. **Cardiac resynchronisation therapy (CRT)** paces both ventricles so they squeeze together in some people with heart failure. An **implantable cardioverter defibrillator (ICD)** detects dangerous fast rhythms and treats them with rapid pacing or a shock. Indications for pacing and CRT are set out in European guidelines [r1].\n\nThe physiotherapist sees these people after implantation, in cardiac rehabilitation and when treating unrelated problems. Three questions matter: is the wound and lead safe, what will the device do during exercise, and is the shoulder and the person's confidence recovering?",

  epidemiology: {
    text: "Device implantation is common and rises with age. In a nationwide Danish cohort of 5918 consecutive patients, 9.5% had at least one complication; risk was higher with more complex devices, upgrades or lead revision, low body weight, female sex and lower-volume centres and operators [r2].",
    riskFactors: {
      intrinsic: [
        "Older age and conduction system disease (need for pacing)",
        "Previous heart attack, cardiomyopathy or reduced ejection fraction (need for ICD or CRT)",
        "Inherited rhythm conditions",
        "Low body weight and female sex (procedure complications) [r2]"
      ],
      extrinsic: [
        "Complex device, upgrade or lead revision [r2]",
        "Emergency or out-of-hours procedure [r2]",
        "Anticoagulation management around surgery [r3]"
      ]
    }
  },

  mechanism: {
    summary: "The need usually arises from a failing conduction system or a heart prone to dangerous rhythms. Most devices are a generator under the skin below the collarbone with leads passed through a vein into the heart.",
    sequence: [
      "The rhythm becomes too slow, uncoordinated or dangerously fast.",
      "The person faints, tires, becomes breathless or survives a cardiac arrest.",
      "A generator is placed in a chest pocket, usually on the non-dominant side.",
      "Leads pass through a vein to the right heart, and to a vein over the left ventricle for CRT.",
      "Over the following weeks the wound heals and the leads become anchored.",
      "The device is checked and reprogrammed throughout life; the battery is eventually replaced."
    ],
    variants: [
      { name: "Single or dual chamber pacemaker", description: "One lead, or leads in atrium and ventricle." },
      { name: "CRT-P or CRT-D", description: "Resynchronisation with or without defibrillator function." },
      { name: "Transvenous ICD", description: "Leads in the heart; can pace and shock." },
      { name: "Subcutaneous or extravascular ICD", description: "Lead outside the heart and veins; different wound sites and limited pacing." },
      { name: "Leadless pacemaker", description: "Small capsule placed in the ventricle through the groin; no chest wound or arm restriction, but groin care." }
    ]
  },

  anatomy: {
    text: "The sinus node starts each beat and the atrioventricular node and bundle carry it to the ventricles. Transvenous leads usually enter a vein under the clavicle, close to the first rib, and the generator lies over the pectoral muscle, so shoulder movement is close to the whole system.",
    structures: [
      { name: "Sinoatrial and atrioventricular nodes", role: "Set and relay the normal rhythm" },
      { name: "Right atrium and ventricle", role: "Usual sites for lead tips" },
      { name: "Subclavian or axillary vein", role: "Route for leads" },
      { name: "Pectoral pocket", role: "Holds the generator" },
      { name: "Shoulder complex", role: "Moves over and beside the pocket" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Implantation makes a skin wound and a pocket and passes leads through a vein. Early risks include pocket haematoma, pneumothorax, heart perforation with tamponade and lead dislodgement; later ones include infection, venous thrombosis, lead fracture and inappropriate shocks.\n\nProtective arm holding can stiffen the shoulder. In a cross-sectional study of 176 device recipients, flexion, abduction and internal rotation were reduced on the implant side compared with the other arm. Flexion, abduction and external rotation also differed between those implanted less than and more than 3 months earlier, with more limitation early on [r4].",
    structures: [
      { name: "Skin and pocket", effect: "Healing wound; haematoma, erosion or infection" },
      { name: "Leads and veins", effect: "Displacement, fracture, or arm vein thrombosis" },
      { name: "Glenohumeral capsule", effect: "Loss of movement and frozen shoulder from immobility" },
      { name: "Heart muscle", effect: "The underlying disease usually remains; long-term right ventricular pacing can weaken the pump in some people" }
    ],
    muscles: [
      { name: "Pectoral and shoulder girdle", effect: "Pain, guarding and weakness around the pocket" },
      { name: "Leg muscles", effect: "Deconditioning from heart failure or avoidance of exertion" },
      { name: "Diaphragm or chest wall", effect: "Rhythmic twitching can mean unwanted stimulation and needs device review" }
    ],
    cellular: [
      { phase: "Haemostasis and inflammation", timing: "0–5 days", description: "Clot and inflammatory cells in the pocket." },
      { phase: "Proliferation", timing: "5 days – 3 weeks", description: "Wound closes; tissue forms around pocket and lead tips." },
      { phase: "Capsule and lead anchoring", timing: "Weeks to months", description: "Fibrous tissue encloses generator and leads." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Paced rhythm; heart rate response to exercise depends on settings and medicines." },
      { system: "Musculoskeletal", effect: "Shoulder stiffness and pain [r4]." },
      { system: "Immune", effect: "Foreign material can become infected, including device-related endocarditis [r5]." },
      { system: "Psychological", effect: "Fear of shocks, avoidance of activity, anxiety and low mood." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Wound healing takes about 2 weeks and lead anchoring about 4–6 weeks (clinical convention); local arm and activity advice varies widely.",
    healing: [
      { phase: "Immediate", startDay: 0, endDay: 2, description: "Monitoring for bleeding, pneumothorax, tamponade and lead position" },
      { phase: "Wound healing", startDay: 0, endDay: 14, description: "Keep wound dry and observed as instructed" },
      { phase: "Lead stabilisation", startDay: 0, endDay: 42, description: "Gentle arm use; limit forceful or repeated end-range and heavy loads" },
      { phase: "Return to full activity", startDay: 42, endDay: 90, description: "Progressive strength and sport after device check" }
    ],
    milestones: [
      { label: "Gentle shoulder movement and pendulums", day: 1, note: "If the implanting team agrees" },
      { label: "Wound check", day: 10 },
      { label: "Usual local lifting of arm restrictions", day: 42, note: "Clinical convention" },
      { label: "Full activity review", day: 90 }
    ],
    returnToSport: "Light activity early; upper limb and contact activity after about 6 weeks and a device check (clinical convention). Competitive or high-risk sport with an ICD is a shared specialist decision [r6]. Driving: follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: [
      "Before implant: fainting, light-headedness, fatigue or breathlessness",
      "After implant: wound soreness and shoulder stiffness",
      "Worry about moving the arm, exercising or receiving a shock",
      "New dizziness or palpitations if the device is not working as intended"
    ],
    signs: [
      "Scar and firm generator below a clavicle, or side of chest for subcutaneous ICD",
      "Pacing spikes on ECG",
      "Reduced shoulder range on the implant side",
      "Bruising, swelling, warmth or discharge if complicated"
    ]
  },

  assessment: {
    subjective: [
      "Device type, implant date, side, reason, and any lead revision",
      "Pacing mode, lower and upper rates, rate response; ICD therapy zones",
      "Pacing dependence; shocks or antitachycardia pacing since implant",
      "Implanting team's arm, lifting, wound and driving instructions",
      "Fainting, breathlessness, chest pain, hiccups or muscle twitching"
    ],
    observation: ["Dressing and wound: redness, swelling, discharge, erosion (do not disturb the dressing without orders)", "Arm or neck swelling and prominent veins on the implant side", "Posture and protective arm holding"],
    palpation: ["Pulse rate and rhythm against expected paced rate", "Gentle check around, not over, the pocket for heat or fluctuance", "Arm circumference if swollen"],
    rangeOfMotion: ["Active shoulder flexion, abduction and rotation within pain and team advice, compared with other side", "Neck, thoracic and elbow range"],
    strength: ["Lower limb and grip strength early", "Upper limb resisted testing only once cleared"],
    neuro: ["Brachial plexus symptoms in the implant arm", "Cognition after cardiac arrest"],
    functional: ["Gait and balance if fainting or falls", "Six-minute walk test", "Sit-to-stand"],
    specialTests: [
      { name: "Shoulder range with goniometer", purpose: "Track stiffness", procedure: "Active flexion and abduction, both sides, within allowed range.", positive: "Loss compared with other side or with earlier measures.", refs: ["r7"] },
      { name: "Exercise test with ECG (medical or cardiac rehab)", purpose: "Heart rate response, pacing behaviour and arrhythmia", procedure: "Symptom-limited test with device settings known.", positive: "Inadequate rate rise, symptoms, arrhythmia or heart rate approaching an ICD zone.", refs: [] },
      { name: "Device interrogation (cardiology)", purpose: "Check function", procedure: "Read events, pacing percentage, battery and lead measurements.", positive: "Arrhythmia, therapy delivered or lead fault.", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "QuickDASH", use: "Upper limb disability after implant [r7]" },
      { name: "Shoulder Pain and Disability Index", use: "Shoulder pain and function [r4]" },
      { name: "Peak VO2 or six-minute walk distance", use: "Capacity in rehabilitation [r8]" },
      { name: "Hospital Anxiety and Depression Scale", use: "Mood and shock-related worry" }
    ],
    imaging: [
      { modality: "Chest X-ray", indication: "After implant, or if dislodgement or pneumothorax suspected", findings: "Lead position, pneumothorax" },
      { modality: "ECG and telemetry", indication: "Symptoms, rhythm check", findings: "Pacing spikes, capture, arrhythmia" },
      { modality: "Echocardiogram", indication: "Low blood pressure, breathlessness, infection", findings: "Effusion, pump function, vegetation" },
      { modality: "Venous ultrasound", indication: "Arm or neck swelling", findings: "Thrombosis" },
      { modality: "MRI", indication: "Often possible under a device protocol; never assume [r9]", findings: "Requires device and lead check and programming" }
    ]
  },

  differentials: [
    { name: "Frozen shoulder", id: "frozen-shoulder", distinguishing: "Global loss of passive range, especially external rotation; may follow immobility." },
    { name: "Upper limb deep vein thrombosis", id: "deep-vein-thrombosis", distinguishing: "Arm swelling, heaviness, colour change; needs ultrasound." },
    { name: "Rotator cuff related pain", id: "rotator-cuff-related-shoulder-pain", distinguishing: "Load-related lateral arm pain with preserved passive range." },
    { name: "Pocket haematoma or infection", distinguishing: "Tense swelling, heat, redness, discharge or fever." },
    { name: "Angina or heart failure", id: "heart-failure", distinguishing: "Exertional symptoms and fluid signs, not shoulder movement." }
  ],
  redFlags: [
    "Fainting, new slow pulse or return of pre-implant symptoms: possible device or lead failure; call emergency services.",
    "An ICD shock with chest pain, breathlessness or feeling unwell, or more than one shock: call an ambulance.",
    "Sudden breathlessness, chest pain, low blood pressure or muffled heart signs after implant: possible pneumothorax or tamponade; emergency.",
    "Rapidly enlarging, tense pocket swelling or bleeding: urgent device team review.",
    "Fever, redness, discharge, wound opening or visible device: same-day review for infection [r5].",
    "Unexplained fever or rigors at any time after implant, even if the pocket looks normal: same-day medical review, with blood cultures before any antibiotics (device infection or endocarditis).",
    "A single ICD shock with full, immediate recovery: stop activity and contact the device clinic the same day.",
    "Collapse, unresponsive and not breathing normally: call an ambulance, start CPR and use a defibrillator, whether or not an ICD is fitted.",
    "Swollen, painful or discoloured arm or neck: urgent assessment for thrombosis.",
    "Persistent hiccups or twitching of the diaphragm, chest or pocket muscle: prompt device check."
  ],

  management: {
    principles: "Follow the implanting team's instructions, keep the arm moving gently rather than strapped still, know the device settings, and build aerobic and strength exercise with monitoring. Advice varies between centres and countries; ask rather than assume.",
    medical: [
      { name: "Device implantation according to guideline indications", description: "Pacemaker, CRT or ICD chosen by rhythm, pump function and preferences [r1].", evidence: "strong", recommendation: "recommended", refs: ["r1"] },
      { name: "Continued warfarin rather than heparin bridging at surgery", description: "In high-risk patients, significant pocket haematoma occurred in 3.5% with continued warfarin and 16.0% with bridging [r3]. Anticoagulant plans are a medical decision.", evidence: "moderate", recommendation: "recommended", refs: ["r3"] },
      { name: "Follow-up, remote monitoring and infection care", description: "Regular checks; infected systems usually need removal [r5].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r5"] }
    ],
    physio: [
      { name: "Early gentle shoulder movement", description: "In 200 patients, early pendulum exercise gave less loss of flexion (16.8% vs 40.4%) and abduction (9.9% vs 32.3%) and less disability at 1 month; atrial lead dislodgement the next day occurred in one exercise and two control patients [r7]. Not powered to prove lead safety.", evidence: "moderate", recommendation: "recommended", refs: ["r7"] },
      { name: "Physiotherapy and exercise education to prevent frozen shoulder", description: "A 62-person trial reported adhesive capsulitis in 2 of 28 with therapy and 9 of 34 without at 4 months [r10].", evidence: "limited", recommendation: "recommended", refs: ["r10"] },
      { name: "Prolonged sling or strict arm immobilisation", description: "Routine restriction has little supporting evidence; a large trial of lenient versus strict advice had only published its protocol at the time of searching [r11]. Keep short-term limits on heavy or forceful use that the team orders.", evidence: "limited", recommendation: "not-recommended", refs: ["r7", "r11"] },
      { name: "Cardiac rehabilitation with an ICD", description: "Exercise capacity rose slightly (very low-quality evidence), with no clear difference in shocks or serious adverse events [r8]. In 1053 heart failure patients with ICDs, training was not associated with more shocks [r12].", evidence: "moderate", recommendation: "recommended", refs: ["r12", "r8"] },
      { name: "Electrotherapy near the device", description: "In a body-model study, one-sided stimulation caused no pacemaker interference, but bilateral set-ups did in 47.1% of configurations [r13]; this says nothing about ICDs, which could read the signal as an arrhythmia. A review suggested thigh and gluteal NMES may be possible in selected, checked ICD patients [r14]. Use only with cardiology approval; avoid across the chest.", evidence: "very-limited", recommendation: "consider", refs: ["r13", "r14"] },
      { name: "Diathermy, and electrotherapy or ultrasound over the pocket", description: "Do not apply over or near the generator and leads; avoid shortwave and microwave diathermy altogether.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Move your shoulder gently from early on, within the limits your team gave",
      "Report swelling, redness, discharge, fever or a swollen arm straight away",
      "Know what to do after a shock: stop, sit, get help, and call an ambulance if unwell or shocked again",
      "Keep your device card with you and tell every clinician and scanner operator",
      "Ask before driving after implant or any shock: non-driving periods apply, and commercial licences have stricter rules",
      "Exercise is usually encouraged; fear is worth talking about"
    ]
  },

  rehab: {
    overview: "Combine wound and lead protection with early movement. Confirm device settings before exercise; monitor by exertion rating, symptoms and ECG when needed. With an ICD, keep training heart rate at least 10–20 beats below the lowest therapy zone. Doses are common clinical conventions.",
    stages: [
      {
        name: "Ward, days 0–2",
        timeframe: "Days 0–2",
        goals: ["Safe mobility", "Shoulder starts moving", "Teach wound care"],
        precautions: ["Check orders: chest X-ray, bed rest, sling", "Do not push or pull through the implant arm", "No crutches or frame loading through that arm without clearance"],
        exercises: [
          { name: "Pendulum", dosage: "10 small circles each way, 2–3 times daily", figure: { pose: "ex-pendulum", view: "lateral", props: ["table"] } },
          { name: "Elbow, wrist and hand movement", dosage: "10 reps, hourly while awake" },
          { name: "Ankle pumps", dosage: "10 each waking hour", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Walking", dosage: "Short walks 3 times daily once allowed" }
        ],
        progressionCriteria: ["Stable rhythm and wound", "Device and X-ray checked"]
      },
      {
        name: "Early protection",
        timeframe: "Weeks 0–6",
        goals: ["Keep shoulder range comfortable", "Return to light daily tasks"],
        precautions: ["Usually no lifting above shoulder height with force, no heavy loads (about 5 kg), no swimming, golf or racquet sport (clinical convention; follow the implanter)", "Keep wound dry until cleared"],
        exercises: [
          { name: "Active shoulder flexion", dosage: "10 reps, 2–3 times daily, to comfortable range within orders", figure: { pose: "ex-shoulder-flexion", view: "lateral" } },
          { name: "Wall slide", dosage: "5–10 reps daily, gentle, within orders", figure: { pose: "ex-wall-slide", view: "lateral", props: ["wall"] } },
          { name: "Sit to stand", dosage: "2 × 8–10, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Walking", dosage: "Build to 30 minutes most days, rating 11–13 on the 6–20 scale" }
        ],
        progressionCriteria: ["Wound healed and device check satisfactory", "No new symptoms"]
      },
      {
        name: "Outpatient cardiac rehabilitation",
        timeframe: "Weeks 6–16",
        goals: ["Full shoulder range", "Aerobic and strength capacity", "Confidence"],
        precautions: ["Heart rate below ICD threshold", "Introduce upper limb load gradually", "Avoid exercises that press on the pocket"],
        exercises: [
          { name: "Cycle or treadmill", dosage: "20–40 minutes, 3–5 days weekly, rating 11–14", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Band row", dosage: "2 × 10–15, 2 days weekly", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Scaption raise", dosage: "2 × 10–12, light", figure: { pose: "ex-scaption", view: "lateral" } },
          { name: "Squat pattern", dosage: "2 × 10–12, 2 days weekly", figure: { pose: "ex-squat", view: "lateral" } }
        ],
        progressionCriteria: ["Range matches other side", "No therapies or symptoms during training"]
      },
      {
        name: "Long-term activity",
        timeframe: "Ongoing",
        goals: ["Stay active", "Return to chosen sport and work"],
        precautions: ["Protect device from direct blows", "Very repetitive overhead loading can stress leads: discuss with cardiology"],
        exercises: [
          { name: "Preferred aerobic activity", dosage: "150 minutes or more weekly if cleared", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Whole-body strength", dosage: "2 days weekly", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Press-up progression", dosage: "2 × 8–12 once cleared", figure: { pose: "ex-press-up", view: "lateral" } }
        ],
        progressionCriteria: ["Maintains activity", "Knows shock and symptom plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Wound healed and leads checked", "Full comfortable shoulder range and strength", "Exercise heart rate and device settings reviewed", "Contact, water, height and motor sports discussed individually"],
    tests: ["Exercise test with ECG", "Device interrogation after harder training"]
  },

  prognosis: "Most people return to usual activities. Outlook is set mainly by the underlying heart disease. In a registry of 372 athletes with ICDs in organised or high-risk sport, there were no deaths, resuscitated arrests or shock-related injuries during sport over a median 31 months, although 10% received shocks during competition or practice [r6]. This was a selected group and does not guarantee safety.",
  prevention: [
    "Early gentle shoulder movement [r7,r10]",
    "Wound and hygiene care to reduce infection [r5]",
    "Avoid direct blows to the pocket",
    "Keep follow-up and remote monitoring"
  ],
  clinicalPearls: [
    "A heart rate that will not rise may be the pacing setting or a beta-blocker, so use exertion ratings",
    "Upper rate and ICD zones are numbers you can ask for; ask before the first session",
    "Shoulder stiffness is easy to miss because people think they were told not to move",
    "The groin, not the chest, is the wound after a leadless pacemaker"
  ],
  related: ["cardiac-arrest", "heart-failure", "atrial-fibrillation", "infective-endocarditis", "frozen-shoulder"],

  safety: {
    beforeTreatment: [
      "Implant date, device type, pacing dependence, rate settings and ICD therapy zones",
      "Implanting team's arm, sling, lifting and wound instructions",
      "Recent shocks, fainting or symptoms; latest device check",
      "Wound and pocket, arm swelling, temperature, anticoagulant",
      "Heart rate, rhythm, blood pressure, saturation"
    ],
    stopCriteria: [
      "Shock delivered: stop, sit or lie the person down, stay and arrange same-day device review; call an ambulance if unwell or a second shock occurs, and start CPR if unresponsive and not breathing normally (clinical convention; follow local policy)",
      "Heart rate approaching the ICD zone: reduce or stop and let it settle (clinical convention)",
      "Fainting, chest pain, marked breathlessness, hiccups or twitching with the beat, or an irregular or unexpectedly slow pulse: stop and escalate (clinical convention; follow local policy)",
      "Wound bleeding, opening or expanding swelling: apply gentle pressure if bleeding and call the device team"
    ],
    precautions: [
      "No shortwave or microwave diathermy; no electrotherapy, therapeutic ultrasound or magnets over or near the device; TENS, interferential and other stimulation elsewhere only with cardiology approval [r13]",
      "No massage or deep soft tissue work over the pocket or new scar (clinical convention)",
      "Keep training heart rate at least 10–20 beats below the lowest ICD therapy zone (clinical convention)",
      "Protect new leads: avoid forceful, jerky or weight-bearing arm work early, without immobilising the shoulder",
      "A magnet placed over an ICD can suspend shocks; keep magnetic equipment away (clinical convention)",
      "Cardiopulmonary resuscitation and external defibrillation are still used if needed; place pads away from the generator"
    ]
  },

  references: [
    { id: "r1", citation: "Glikson M, Nielsen JC, Kronborg MB, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-3520.", pmid: "34455430", doi: "10.1093/eurheartj/ehab364", type: "clinical-practice-guideline", year: 2021 },
    { id: "r2", citation: "Kirkfeldt RE, Johansen JB, Nohr EA, et al. Complications after cardiac implantable electronic device implantations: an analysis of a complete, nationwide cohort in Denmark. Eur Heart J. 2014;35(18):1186-94.", pmid: "24347317", doi: "10.1093/eurheartj/eht511", type: "cohort", year: 2014 },
    { id: "r3", citation: "Birnie DH, Healey JS, Wells GA, et al. Pacemaker or defibrillator surgery without interruption of anticoagulation. N Engl J Med. 2013;368(22):2084-93.", pmid: "23659733", doi: "10.1056/NEJMoa1302946", type: "rct", year: 2013 },
    { id: "r4", citation: "Findikoglu G, Yildiz BS, Sanlialp M, et al. Limitation of motion and shoulder disabilities in patients with cardiac implantable electronic devices. Int J Rehabil Res. 2015;38(4):287-93.", pmid: "26164799", doi: "10.1097/MRR.0000000000000122", type: "cross-sectional", year: 2015 },
    { id: "r5", citation: "Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948-4042.", pmid: "37622656", doi: "10.1093/eurheartj/ehad193", type: "clinical-practice-guideline", year: 2023 },
    { id: "r6", citation: "Lampert R, Olshansky B, Heidbuchel H, et al. Safety of sports for athletes with implantable cardioverter-defibrillators: results of a prospective, multinational registry. Circulation. 2013;127(20):2021-30.", pmid: "23690453", doi: "10.1161/CIRCULATIONAHA.112.000447", type: "cohort", year: 2013 },
    { id: "r7", citation: "Wongcharoen W, Petvipusit W, Prasertwitayakij N, et al. Effect of early pendulum exercise on shoulder function after cardiac rhythm management device implantation. J Interv Card Electrophysiol. 2019;55(3):343-347.", pmid: "30945074", doi: "10.1007/s10840-019-00541-y", type: "rct", year: 2019 },
    { id: "r8", citation: "Nielsen KM, Zwisler AD, Taylor RS, et al. Exercise-based cardiac rehabilitation for adult patients with an implantable cardioverter defibrillator. Cochrane Database Syst Rev. 2019;2(2):CD011828.", pmid: "30746679", doi: "10.1002/14651858.CD011828.pub2", type: "systematic-review", year: 2019 },
    { id: "r9", citation: "Indik JH, Gimbel JR, Abe H, et al. 2017 HRS expert consensus statement on magnetic resonance imaging and radiation exposure in patients with cardiovascular implantable electronic devices. Heart Rhythm. 2017;14(7):e97-e153.", pmid: "28502708", doi: "10.1016/j.hrthm.2017.04.025", type: "consensus-statement", year: 2017 },
    { id: "r10", citation: "Jorat MV, Namayandeh SM, Mehdipour Namdar Z, et al. Prevention of adhesive capsulitis following pacemaker implantation: A randomized controlled study. Pacing Clin Electrophysiol. 2020;43(9):1000-1003.", pmid: "32602557", doi: "10.1111/pace.13999", type: "rct", year: 2020 },
    { id: "r11", citation: "Golian M, Sadek MM, Aydin A, et al. A Randomized Trial of Lenient Versus Strict Arm Instruction Post Cardiac Device Surgery (LENIENT). Am Heart J. 2023;259:52-57.", pmid: "36708911", doi: "10.1016/j.ahj.2023.01.016", type: "other", year: 2023 },
    { id: "r12", citation: "Piccini JP, Hellkamp AS, Whellan DJ, et al. Exercise training and implantable cardioverter-defibrillator shocks in patients with heart failure: results from HF-ACTION (Heart Failure and A Controlled Trial Investigating Outcomes of Exercise TraiNing). JACC Heart Fail. 2013;1(2):142-8.", pmid: "23936756", doi: "10.1016/j.jchf.2013.01.005", type: "rct", year: 2013 },
    { id: "r13", citation: "Egger F, Hofer C, Hammerle FP, et al. Influence of electrical stimulation therapy on permanent pacemaker function. Wien Klin Wochenschr. 2019;131(13-14):313-320.", pmid: "31025164", doi: "10.1007/s00508-019-1494-5", type: "basic-science", year: 2019 },
    { id: "r14", citation: "Cenik F, Schoberwalter D, Keilani M, et al. Neuromuscular electrical stimulation of the thighs in cardiac patients with implantable cardioverter defibrillators. Wien Klin Wochenschr. 2016;128(21-22):802-808.", pmid: "27457876", doi: "10.1007/s00508-016-1045-2", type: "systematic-review", year: 2016 }
  ],

  animation: {
    title: "How a pacemaker or ICD protects the rhythm",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.8, pose: "dizzy-sway", root: { x: 0 } },
          { t: 3.4, pose: "faint", root: { x: 0 } },
          { t: 5.0, pose: "sit", root: { x: 0 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        captions: [
          { t: 0, text: "A faulty rhythm can strike during ordinary activity." },
          { t: 1.8, text: "Too slow or too fast a beat starves the brain of blood." },
          { t: 3.4, text: "Light-headedness or fainting is a common reason for a device." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Leads carry signals between the device and the heart." }] },
      {
        type: "closeup", label: "Device in action", duration: 10, scene: "heart-chambers",
        actions: [
          { t: 0, do: "hide", target: "pacingLead" },
          { t: 0.2, do: "beat", target: "leftVentricleWall" },
          { t: 0.3, do: "camera", at: "rightVentricleCentre", zoom: 1.3, dur: 1 },
          { t: 1.5, do: "show", target: "pacingLead" },
          { t: 1.6, do: "insert", target: "pacingLead", dur: 1.5 },
          { t: 1.8, do: "label", target: "pacingLead", at: "rightVentricleCentre", text: "Lead in the right ventricle" },
          { t: 4.2, do: "fibrillate", target: "leftVentricleWall" },
          { t: 4.3, do: "unhighlight", target: "leftVentricleWall", at: 0.95 },
          { t: 4.4, do: "label", target: "leftVentricleWall", text: "Dangerous fast rhythm" },
          { t: 6.6, do: "impact", at: "rightVentricleCentre" },
          { t: 7.0, do: "reset", target: "leftVentricleWall" },
          { t: 7.1, do: "beat", target: "leftVentricleWall" },
          { t: 7.2, do: "unhighlight", target: "leftVentricleWall", at: 0.95 },
          { t: 7.3, do: "label", target: "leftVentricleWall", text: "Rhythm restored" }
        ],
        captions: [
          { t: 0, text: "Normally the heart's own wiring times each beat." },
          { t: 1.5, text: "A lead senses the rhythm and paces when the beat is too slow." },
          { t: 4.2, text: "An ICD detects a dangerous fast rhythm." },
          { t: 6.6, text: "It treats it with rapid pacing or a shock." }
        ]
      },
      {
        type: "micro", label: "Heart muscle", duration: 8, tissue: "myocardium",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "scar" }, { t: 4, stage: "arrhythmia" }, { t: 6, stage: "training-adaptation" }],
        captions: [
          { t: 0, text: "Healthy cells pass the signal evenly." },
          { t: 2, text: "Scar after damage can interrupt the pathway." },
          { t: 4, text: "Signals can circle around scar and race." },
          { t: 6, text: "The device guards the rhythm while supervised training rebuilds fitness." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C3" }
};
