export default {
  id: "pulmonary-embolism",
  name: "Pulmonary embolism",
  shortName: "Pulmonary embolism",
  aka: ["PE", "lung clot", "blood clot on the lung", "venous thromboembolism", "pulmonary thromboembolism", "saddle embolus", "post-PE syndrome"],
  region: "vessels",
  tissues: ["vascular", "lung", "heart"],
  onset: "acute",
  mechanismType: ["vascular", "immobility", "surgical"],
  populations: ["people in hospital after surgery or acute illness", "people with deep vein thrombosis", "people with active cancer", "older adults", "women in pregnancy and after birth"],
  sports: [],
  urgency: "emergency",
  summary: "A clot, usually from a leg vein, blocks arteries in the lungs. Sudden breathlessness, chest pain or collapse is an emergency. After treatment, many people need help to regain fitness and confidence.",
  keyFacts: [
    { label: "Source", value: "Usually a deep vein thrombosis that breaks off and travels to the lungs" },
    { label: "Key test", value: "Clinical probability rule plus D-dimer, then CT pulmonary angiogram (CTPA)" },
    { label: "Treatment", value: "Anticoagulation; clot-dissolving or removal treatment for people who are haemodynamically unstable" },
    { label: "Imaging", value: "CTPA; ventilation/perfusion scan when CTPA is unsuitable" },
    { label: "Typical recovery", value: "Symptoms and walking distance improve on average over a year, but many remain limited" }
  ],
  overview: "A pulmonary embolism (PE) is a blockage of one or more pulmonary arteries, usually by a clot that has travelled from a deep vein in the leg or pelvis. PE and deep vein thrombosis (DVT) together are called venous thromboembolism [r1]. Severity runs from a small clot found by chance to sudden collapse, and European guidelines sort people by early risk to decide how and where they are treated [r2,r15].\n\nFor physiotherapists the job changes with the phase: recognise a possible PE and escalate at once, mobilise safely after anticoagulation has started, and later help the person who is still breathless, deconditioned or anxious. In one cohort, almost half had measurably reduced exercise capacity a year after a first PE [r3].",

  epidemiology: {
    text: "Venous thromboembolism is described as the third leading cause of cardiovascular death in the world [r1]. It is fairly common, becomes more so with age and often recurs [r4]. Major risk factors include hospital admission for surgery or acute illness, active cancer, neurological disease with leg weakness, nursing-home care, trauma or fracture, and in women pregnancy, the period after birth, oral contraception and hormone therapy [r4].",
    riskFactors: {
      intrinsic: [
        "Older age [r4]",
        "Active cancer [r4]",
        "Previous venous thromboembolism, and inherited clotting tendencies such as factor V Leiden [r1]"
      ],
      extrinsic: [
        "Surgery, hospital admission or acute medical illness [r4]",
        "Immobility, trauma or fracture, and leg weakness from neurological disease [r4]",
        "Oral contraception or hormone therapy (modifiable, a medical decision) [r4]",
        "Long-haul travel [r1]"
      ]
    }
  },

  mechanism: {
    summary: "A thrombus, usually from the deep leg or pelvic veins, breaks free, passes through the right side of the heart and lodges in the pulmonary arteries. Blocked lung units are ventilated but not perfused, and a large burden raises the load on the right ventricle.",
    sequence: [
      "A clot forms in a deep vein, often after surgery, illness or immobility.",
      "Part of it breaks away and is carried in the bloodstream.",
      "It travels up the inferior vena cava, through the right heart, into the pulmonary arteries.",
      "Blood flow to part of the lung is blocked, creating wasted ventilation and low oxygen levels.",
      "Breathing rate and heart rate rise; breathlessness or chest pain appears.",
      "With a large clot the right ventricle fails to push past the blockage, and blood pressure can collapse."
    ],
    variants: [
      { name: "Saddle or central embolus", description: "Clot sitting at the division of the pulmonary trunk or in main branches." },
      { name: "Segmental and subsegmental emboli", description: "Smaller branches; may cause pleuritic chest pain and haemoptysis." },
      { name: "Haemodynamically unstable PE", description: "Shock, low blood pressure or cardiac arrest; the highest early risk group in guidelines [r2,r15]." }
    ]
  },

  anatomy: {
    text: "Blood from the body returns through the venae cavae to the right atrium and right ventricle, which pumps it through the pulmonary trunk into the right and left pulmonary arteries and their branches to the alveolar capillaries. The right ventricle is a thin-walled pump built for a low-pressure circuit, so it tolerates a sudden rise in resistance poorly.",
    structures: [
      { name: "Deep veins of the leg and pelvis", role: "Usual source of the clot." },
      { name: "Right ventricle", role: "Pumps blood through the lungs at low pressure." },
      { name: "Pulmonary arteries", role: "Carry blood to the gas-exchange surface." },
      { name: "Alveoli and capillaries", role: "Exchange oxygen and carbon dioxide." },
      { name: "Pleura", role: "Its irritation by peripheral infarction causes sharp pain on breathing." }
    ]
  },

  pathophysiology: {
    tissueDamage: "The venous clot forms where stasis, hypercoagulability and vessel wall dysfunction combine [r1]. Once it lodges in the lung, the affected alveoli receive air but little blood. Small peripheral clots can cause lung infarction. A large clot burden, together with vasoconstriction, raises pulmonary vascular resistance; the right ventricle dilates, the left ventricle fills poorly and cardiac output falls.\n\nMost clot is cleared or reorganised over weeks to months, but some people are left with persistent obstruction. A meta-analysis found chronic thromboembolic pulmonary hypertension in about 3% of people after acute PE [r5].",
    structures: [
      { name: "Pulmonary arteries", effect: "Obstructed; residual scar can cause chronic hypertension [r1,r5]." },
      { name: "Right ventricle", effect: "Acute pressure overload, strain and sometimes failure." },
      { name: "Lung tissue and pleura", effect: "Dead-space ventilation, occasional infarction and pleuritic pain." }
    ],
    muscles: [
      { name: "Skeletal muscles", effect: "Deconditioning after the event may contribute to lasting exercise limitation [r3]." },
      { name: "Breathing muscles", effect: "Rapid, upper-chest breathing with anxiety raises the sense of effort." }
    ],
    cellular: [
      { phase: "Embolisation", timing: "Seconds to minutes", description: "Flow stops beyond the clot and gas exchange becomes mismatched." },
      { phase: "Inflammation and clot remodelling", timing: "Days to weeks", description: "Fibrinolysis and cellular ingrowth act on the clot while anticoagulation limits new formation [r1]." },
      { phase: "Resolution or persistence", timing: "Months", description: "Perfusion returns in most; fibrotic residue persists in some." }
    ],
    systems: [
      { system: "Respiratory", effect: "Ventilation–perfusion mismatch, low oxygen levels and rapid breathing." },
      { system: "Cardiovascular", effect: "Tachycardia, right heart strain, fainting or shock." },
      { system: "Coagulation", effect: "Ongoing clot tendency, and bleeding risk on treatment [r1]." },
      { system: "Psychological", effect: "Fear of recurrence and of exertion can reduce activity; patients value specialist follow-up [r6]." }
    ]
  },

  grading: {
    system: "Early mortality risk categories (European Society of Cardiology approach) [r2,r15]",
    grades: [
      { grade: "High risk", description: "Haemodynamic instability: cardiac arrest, obstructive shock (systolic below 90 mmHg or needing vasopressors, with poor organ perfusion), or systolic below 90 mmHg or a fall of 40 mmHg or more for over 15 minutes without another cause [r15].", prognosis: "Needs immediate reperfusion and critical care [r15]." },
      { grade: "Intermediate risk", description: "Stable, with higher clinical severity scores and/or right ventricular dysfunction or raised cardiac markers.", prognosis: "Monitored in hospital; higher-risk members of this group are watched for decompensation, with rescue reperfusion if it occurs [r15]." },
      { grade: "Low risk", description: "Stable without those features.", prognosis: "May be suitable for early discharge." }
    ]
  },

  timeframes: {
    summary: "Phases are a clinical guide. Recovery of fitness often takes months and is incomplete for some people.",
    healing: [
      { phase: "Acute: stabilise and anticoagulate", startDay: 0, endDay: 7, description: "Monitoring, anticoagulation and, if unstable, reperfusion." },
      { phase: "Early recovery", startDay: 3, endDay: 90, description: "Return of daily activity; clot resolving; symptoms easing." },
      { phase: "Longer-term recovery", startDay: 90, endDay: 365, description: "Fitness continues to improve; persisting breathlessness needs review." }
    ],
    milestones: [
      { label: "Mobilising once cleared", day: 1, note: "Stable people on effective anticoagulation (clinical convention)." },
      { label: "Follow-up review of symptoms and anticoagulation", day: 90 },
      { label: "Reassess function and quality of life", day: 365, note: "Average gains continue through the first year [r7]." }
    ],
    returnToSport: "Light activity early; build aerobic and strength work over weeks to months as symptoms allow. Persisting breathlessness needs medical review before hard training. Contact sport is usually avoided on anticoagulants (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Sudden or unexplained breathlessness", "Sharp chest pain, worse on breathing in", "Coughing blood", "Dizziness, fainting or collapse", "A painful swollen leg", "Sometimes only reduced exercise tolerance"],
    signs: ["Raised respiratory and heart rate", "Low or falling oxygen saturation", "Low blood pressure in large PE", "Signs of DVT in a leg", "Anxiety and sweating", "Mild fever"]
  },

  assessment: {
    subjective: [
      "Onset and pattern of breathlessness, chest pain, fainting or haemoptysis",
      "Recent surgery, fracture, immobility, cancer, pregnancy, oestrogen use or previous clot",
      "Anticoagulant use, timing, missed doses and bleeding",
      "After discharge: exercise tolerance compared with before, fears and daily limits"
    ],
    observation: ["Respiratory rate, work of breathing, colour and alertness", "Oxygen requirement and trend", "Legs for swelling or colour change"],
    palpation: ["Pulse rate and rhythm, peripheral temperature", "Gentle comparison of calf girth; no deep massage"],
    rangeOfMotion: ["Screen lower-limb and thoracic movement that limits walking or breathing"],
    strength: ["Sit-to-stand and functional lower-limb strength", "Grip or lower-limb testing after long admissions"],
    neuro: ["Check conscious level; new neurological signs on anticoagulants need urgent review"],
    functional: ["Walking distance with heart rate, saturation and breathlessness scores", "Six-minute walk or incremental shuttle walk in recovery"],
    specialTests: [
      { name: "PERC rule", purpose: "Avoid testing in people already judged very low risk (medical use)", procedure: "Eight items covering age, pulse, saturation, haemoptysis, oestrogen use, recent surgery or trauma, previous clot and leg swelling.", positive: "If any item is present, PE is not ruled out by this rule.", sensitivity: "97.4% (with low clinical suspicion) [r8]", specificity: "21.9% [r8]", refs: ["r8"] },
      { name: "YEARS algorithm", purpose: "Decide who needs CT", procedure: "Three items (signs of DVT, haemoptysis, PE most likely diagnosis) combined with a D-dimer threshold.", positive: "D-dimer at or above the threshold for the number of items leads to CTPA; below it PE was safely excluded [r9].", refs: ["r9"] },
      { name: "CT pulmonary angiography", purpose: "Confirm PE", procedure: "Contrast CT of the pulmonary arteries.", positive: "Filling defect in a pulmonary artery.", sensitivity: "83% [r10]", specificity: "96% [r10]", refs: ["r10"] }
    ],
    clinicalRules: [
      { name: "YEARS", description: "With no items, PE is excluded if D-dimer is under 1000 ng/mL; with one or more, under 500 ng/mL. Venous thromboembolism occurred in 0.61% over three months after PE was ruled out [r9]." }
    ],
    outcomeMeasures: [
      { name: "Pulmonary Embolism Quality of Life (PEmb-QoL)", use: "Disease-specific quality of life [r7]" },
      { name: "Six-minute walk test", use: "Functional exercise capacity; low early distance flags later limitation [r3]" },
      { name: "Incremental shuttle walk test", use: "Exercise capacity; can show a ceiling effect in fitter people [r11]" },
      { name: "Borg breathlessness and exertion scales", use: "Guide intensity and track symptoms" }
    ],
    imaging: [
      { modality: "CT pulmonary angiogram", indication: "Suspected PE not excluded by probability and D-dimer", findings: "Clot in pulmonary arteries; right ventricular enlargement." },
      { modality: "Ventilation/perfusion scan", indication: "When contrast CT is unsuitable", findings: "Perfusion defects in ventilated lung." },
      { modality: "Echocardiogram", indication: "Unstable or higher-risk people, and persisting breathlessness", findings: "Right ventricular strain or raised pulmonary pressure." },
      { modality: "Bloods, ECG, leg ultrasound", indication: "Acute work-up", findings: "D-dimer, cardiac markers, tachycardia or right heart pattern, and the leg source." }
    ]
  },

  differentials: [
    { name: "Acute coronary syndrome", distinguishing: "Central heavy pain, ECG and troponin changes. Both are emergencies." },
    { name: "Pneumonia", distinguishing: "Fever, productive cough and consolidation." },
    { name: "Pneumothorax", distinguishing: "Sudden pain, reduced breath sounds and hyper-resonance on one side." },
    { name: "Asthma or COPD flare", id: "copd", distinguishing: "Wheeze and known airway disease; a poor response to usual treatment should raise PE." },
    { name: "Anxiety or breathing pattern disorder", id: "breathing-pattern-disorder", distinguishing: "Only after serious causes have been excluded." },
    { name: "Aortic dissection", id: "aortic-aneurysm-dissection", distinguishing: "Abrupt severe tearing chest or back pain, pulse or neurological differences." }
  ],
  redFlags: [
    "Sudden breathlessness, chest pain, coughing blood, fainting or collapse: call an ambulance or activate the rapid response team. Start basic life support if unresponsive and not breathing normally.",
    "Falling blood pressure, rising heart rate or falling saturation in a person with known PE: stop and escalate immediately.",
    "New neurological signs, severe headache, black stools or large bruising on anticoagulants: urgent medical review for bleeding.",
    "Breathlessness or exercise limitation persisting at follow-up: refer back to check for chronic clot and pulmonary hypertension."
  ],

  management: {
    principles: "Treat the acute event as a medical emergency, then restore activity in a graded way. The physiotherapist confirms stability and anticoagulation before moving someone, monitors closely, and follows up function rather than assuming recovery [r12].",
    medical: [
      { name: "Anticoagulation", description: "Core treatment, with choice and length guided by guidelines [r2,r13]. Plan for bleeding and falls precautions.", evidence: "strong", recommendation: "recommended", refs: ["r2", "r13"] },
      { name: "Reperfusion (thrombolysis, catheter or surgical removal)", description: "Treatment of choice for haemodynamically unstable PE, usually systemic thrombolysis; surgery or catheter treatment if thrombolysis is contraindicated. Not routine in stable intermediate-risk PE [r2,r15]. Expect high bleeding risk, lines and bed-based care at first.", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r15"] },
      { name: "Oxygen and circulatory support", description: "Titrated to targets set by the team; critical care for shock.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Follow-up for persisting symptoms", description: "Assessment for residual obstruction and chronic thromboembolic pulmonary hypertension [r2,r5,r15].", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r5", "r15"] }
    ],
    physio: [
      { name: "Early mobility once stable and anticoagulated", description: "Start once the person is haemodynamically stable, anticoagulation has reached a therapeutic level and the team agrees (clinical convention; follow local policy). The APTA guideline update covers mobility after PE [r12]. The supporting comparison is indirect: in people with DVT, early walking on anticoagulation was not linked to more new PE than bed rest [r14].", evidence: "limited", recommendation: "recommended", refs: ["r12", "r14"] },
      { name: "Home-based exercise program after PE", description: "In 140 people, adding an 8-week physiotherapist-guided program to nurse consultations did not significantly improve walking distance or quality of life; it was safe, and the sample was low risk with a ceiling effect [r11].", evidence: "limited", recommendation: "consider", refs: ["r11"] },
      { name: "Targeted rehabilitation for those still limited", description: "Offer graded aerobic and strength training to people with reduced capacity at follow-up after medical causes are checked. Deconditioning may underlie the limitation [r3].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3"] },
      { name: "Education, pacing and reassurance", description: "Clear follow-up, guided return to exercise and peer support were valued by patients and clinicians [r6].", evidence: "very-limited", recommendation: "recommended", refs: ["r6"] },
      { name: "Vigorous chest physiotherapy as a PE treatment", description: "Manual chest techniques do not treat a blocked pulmonary artery and add risk on anticoagulants.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Take the anticoagulant as prescribed and do not stop without advice.",
      "Call an ambulance for sudden breathlessness, chest pain, fainting or coughing blood.",
      "Being breathless during rebuilding is common; new or worsening breathlessness is not and needs review.",
      "Activity is part of recovery; increase it in steps.",
      "Tell clinicians about your PE before surgery, pregnancy, hormone therapy or long immobility."
    ]
  },

  rehab: {
    overview: "Criteria-based: medical stability first, then tolerance of walking, then fitness and strength. Use Borg breathlessness and RPE with heart rate and saturation; heart rate targets need care if the person takes a beta-blocker.",
    stages: [
      {
        name: "Acute ward phase",
        timeframe: "Days 0–5",
        goals: ["Safe transfers and short walks", "Calm breathing and confidence"],
        precautions: ["Mobilise only with medical clearance", "Monitor saturation and heart rate throughout"],
        exercises: [
          { name: "Ankle pumps", dosage: "10–20 reps each waking hour (clinical convention)", cues: "Full range", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sitting out of bed", dosage: "20–60 min, 2–3 times daily as tolerated", cues: "Upright, supported" },
          { name: "Relaxed breathing", dosage: "5 slow breaths, several times a day", cues: "Long easy breath out", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Short walks", dosage: "2–5 min, 3–4 times daily, RPE 2–3 of 10", cues: "Stop for chest pain or dizziness", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Haemodynamically stable with activity", "Saturation within the target set by the team", "No chest pain or dizziness on walking"]
      },
      {
        name: "Early home recovery",
        timeframe: "Weeks 1–6",
        goals: ["Return to daily activities", "Walk 20–30 minutes"],
        precautions: ["Falls and bleeding precautions"],
        exercises: [
          { name: "Walking program", dosage: "Most days, build to 30 min, RPE 3–4 of 10", cues: "Talk in full sentences" },
          { name: "Sit-to-stand", dosage: "2–3 × 8–12, 3 days a week", cues: "Breathe out as you stand", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Static cycling", dosage: "10–20 min, light to moderate", cues: "Easy cadence", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Walks 20 minutes without unusual symptoms", "Breathlessness settling within minutes of rest"]
      },
      {
        name: "Rebuilding fitness",
        timeframe: "Weeks 6–16",
        goals: ["Improve aerobic capacity and strength", "Reduce fear of exertion"],
        precautions: ["Medical review first if breathlessness is out of proportion"],
        exercises: [
          { name: "Interval or continuous aerobic training", dosage: "20–40 min, 3 days a week, RPE 4–6 of 10", cues: "Progress time before intensity", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Resistance training", dosage: "2 days a week, 2–3 × 8–12, major muscle groups", cues: "No breath holding" },
          { name: "Stair or step training", dosage: "5–10 min, 2–3 days a week", cues: "Steady rhythm" }
        ],
        progressionCriteria: ["Improved walk test", "Tolerates moderate exercise 30 minutes"]
      },
      {
        name: "Long-term activity",
        timeframe: "4 months onward",
        goals: ["Meet activity guidelines", "Return to work, sport and travel"],
        precautions: ["Plan clot prevention for high-risk times with the doctor"],
        exercises: [
          { name: "Aerobic activity", dosage: "150 min or more of moderate effort a week", cues: "Choose something enjoyable" },
          { name: "Strength maintenance", dosage: "2 days a week", cues: "Keep progressing gently" },
          { name: "Calf pump breaks", dosage: "Each hour of long sitting", cues: "Especially on journeys" }
        ],
        progressionCriteria: ["Independent program", "Knows recurrence warning signs"]
      }
    ]
  },

  safety: {
    beforeTreatment: [
      "Confirm the diagnosis, risk category, reperfusion treatment and any activity order.",
      "Confirm anticoagulation has been given and has reached a therapeutic level for that drug, with no missed doses; the waiting time differs between drugs (clinical convention; follow local policy).",
      "Confirm haemodynamic stability without new or rising oxygen or vasopressor needs; with right heart strain or raised cardiac markers, get explicit medical clearance first (clinical convention; follow local policy).",
      "After thrombolysis or catheter treatment, mobilise only on a specific medical order that states when bed rest ends (clinical convention; follow local policy).",
      "Check blood pressure, heart rate, rhythm, respiratory rate, saturation, oxygen delivery and trends.",
      "Check platelets, haemoglobin, line or puncture sites after catheter treatment, and leg symptoms."
    ],
    stopCriteria: [
      "Chest pain, fainting, dizziness, new confusion or coughing blood: stop and activate the rapid response team.",
      "Saturation below the ordered target, a marked rise in heart or breathing rate, or systolic pressure below 90 mmHg or a fall of 40 mmHg or more: stop and escalate. These pressures form part of the definition of haemodynamic instability [r15]; other limits follow local policy.",
      "Bleeding from a puncture site or elsewhere: apply pressure and call the team."
    ],
    precautions: [
      "No mobilisation or exercise while haemodynamically unstable [r15] (clinical convention; follow local policy).",
      "After thrombolysis: very high bleeding risk, so no manual chest techniques, resisted or forceful exercise, or unsupervised transfers until cleared; report headache or any new neurological sign at once (clinical convention; follow local policy).",
      "Bleeding and falls precautions; avoid manual chest percussion on anticoagulants without medical agreement.",
      "Avoid breath holding and heavy straining early."
    ]
  },

  returnToSport: {
    criteria: ["Medical clearance including an anticoagulation and contact-risk plan", "No unexplained breathlessness, chest pain or fainting on exertion", "Graded exercise tolerated at the intensity the sport needs", "Specialist review done if symptoms persist"],
    tests: ["Six-minute walk or graded exercise test", "Cardiopulmonary exercise test when limitation is unexplained"]
  },
  prognosis: "On average quality of life, breathlessness and walking distance improve during the year after a first PE; female sex, higher body mass index and exercise limitation at one month predicted less improvement [r7]. In the same cohort 46.5% of those tested had a peak oxygen uptake below 80% of predicted at one year [r3]. About 3% develop chronic thromboembolic pulmonary hypertension [r5].",
  prevention: [
    "Risk-assess every admission and give prescribed thromboprophylaxis.",
    "Mobilise early after surgery and illness.",
    "Recognise and refer possible DVT the same day [r12].",
    "Take anticoagulation for the advised duration [r13]."
  ],
  clinicalPearls: [
    "Unexplained drop in saturation or new tachycardia during a mobility session is PE until proven otherwise.",
    "Normal echocardiogram and lung function can coexist with real exercise limitation [r3].",
    "A short walk test one month on helps pick who may need more support [r3].",
    "Ask about fear: many people avoid exertion that is safe for them."
  ],
  related: ["deep-vein-thrombosis", "pulmonary-hypertension", "breathing-pattern-disorder", "copd"],

  references: [
    { id: "r1", citation: "Wolberg AS, Rosendaal FR, Weitz JI, et al. Venous thrombosis. Nat Rev Dis Primers. 2015;1:15006.", pmid: "27189130", doi: "10.1038/nrdp.2015.6", type: "narrative-review", year: 2015 },
    { id: "r2", citation: "Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society (ERS). Eur Heart J. 2020;41(4):543-603.", pmid: "31504429", doi: "10.1093/eurheartj/ehz405", type: "clinical-practice-guideline", year: 2020 },
    { id: "r3", citation: "Kahn SR, Hirsch AM, Akaberi A, et al. Functional and Exercise Limitations After a First Episode of Pulmonary Embolism: Results of the ELOPE Prospective Cohort Study. Chest. 2017;151(5):1058-1068.", pmid: "27932051", doi: "10.1016/j.chest.2016.11.030", type: "cohort", year: 2017 },
    { id: "r4", citation: "Heit JA. Epidemiology of venous thromboembolism. Nat Rev Cardiol. 2015;12(8):464-74.", pmid: "26076949", doi: "10.1038/nrcardio.2015.83", type: "narrative-review", year: 2015 },
    { id: "r5", citation: "Zhang M, Wang N, Zhai Z, et al. Incidence and risk factors of chronic thromboembolic pulmonary hypertension after acute pulmonary embolism: a systematic review and meta-analysis of cohort studies. J Thorac Dis. 2018;10(8):4751-4763.", pmid: "30233847", doi: "10.21037/jtd.2018.07.106", type: "meta-analysis", year: 2018 },
    { id: "r6", citation: "Rolving N, Bloch-Nielsen JR, Brocki BC, et al. Perspectives of patients and health professionals on important factors influencing rehabilitation following acute pulmonary embolism: A multi-method study. Thromb Res. 2020;196:283-290.", pmid: "32947067", doi: "10.1016/j.thromres.2020.09.016", type: "other", year: 2020 },
    { id: "r7", citation: "Kahn SR, Akaberi A, Granton JT, et al. Quality of Life, Dyspnea, and Functional Exercise Capacity Following a First Episode of Pulmonary Embolism: Results of the ELOPE Cohort Study. Am J Med. 2017;130(8):990.e9-990.e21.", pmid: "28400247", doi: "10.1016/j.amjmed.2017.03.033", type: "cohort", year: 2017 },
    { id: "r8", citation: "Kline JA, Courtney DM, Kabrhel C, et al. Prospective multicenter evaluation of the pulmonary embolism rule-out criteria. J Thromb Haemost. 2008;6(5):772-80.", pmid: "18318689", doi: "10.1111/j.1538-7836.2008.02944.x", type: "diagnostic-accuracy", year: 2008 },
    { id: "r9", citation: "van der Hulle T, Cheung WY, Kooij S, et al. Simplified diagnostic management of suspected pulmonary embolism (the YEARS study): a prospective, multicentre, cohort study. Lancet. 2017;390(10091):289-297.", pmid: "28549662", doi: "10.1016/S0140-6736(17)30885-1", type: "cohort", year: 2017 },
    { id: "r10", citation: "Stein PD, Fowler SE, Goodman LR, et al. Multidetector computed tomography for acute pulmonary embolism. N Engl J Med. 2006;354(22):2317-27.", pmid: "16738268", doi: "10.1056/NEJMoa052367", type: "diagnostic-accuracy", year: 2006 },
    { id: "r11", citation: "Rolving N, Brocki BC, Bloch-Nielsen JR, et al. Effect of a Physiotherapist-Guided Home-Based Exercise Intervention on Physical Capacity and Patient-Reported Outcomes Among Patients With Acute Pulmonary Embolism: A Randomized Clinical Trial. JAMA Netw Open. 2020;3(2):e200064.", pmid: "32108888", doi: "10.1001/jamanetworkopen.2020.0064", type: "rct", year: 2020 },
    { id: "r12", citation: "Hillegass E, Lukaszewicz K, Puthoff M. Role of Physical Therapists in the Management of Individuals at Risk for or Diagnosed With Venous Thromboembolism: Evidence-Based Clinical Practice Guideline 2022. Phys Ther. 2022;102(8).", pmid: "35567347", doi: "10.1093/ptj/pzac057", type: "clinical-practice-guideline", year: 2022 },
    { id: "r13", citation: "Stevens SM, Woller SC, Baumann Kreuziger L, et al. Antithrombotic Therapy for VTE Disease: Compendium and Review of CHEST Guidelines 2012-2021. Chest. 2024;166(2):388-404.", pmid: "38458430", doi: "10.1016/j.chest.2024.03.003", type: "clinical-practice-guideline", year: 2024 },
    { id: "r14", citation: "Liu Z, Tao X, Chen Y, et al. Bed rest versus early ambulation with standard anticoagulation in the management of deep vein thrombosis: a meta-analysis. PLoS One. 2015;10(4):e0121388.", pmid: "25860350", doi: "10.1371/journal.pone.0121388", type: "meta-analysis", year: 2015 },
    { id: "r15", citation: "Konstantinides S, Meyer G. Management of acute pulmonary embolism 2019: what is new in the updated European guidelines? Intern Emerg Med. 2020;15(6):957-966.", pmid: "32458205", doi: "10.1007/s11739-020-02340-0", type: "narrative-review", year: 2020 }
  ],

  animation: {
    title: "How a pulmonary embolism happens",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 1.8, pose: "walk-heel-strike" },
          { t: 3.2, pose: "chest-clutch" },
          { t: 4.8, pose: "tripod-stand" },
          { t: 6, pose: "tripod-stand" }
        ],
        highlights: [{ t: [3, 6], at: "chest" }],
        captions: [
          { t: 0, text: "Recently unwell or inactive, a person gets up and moves about." },
          { t: 3, text: "Sudden chest pain and breathlessness come on without a clear reason." },
          { t: 4.8, text: "They stop and lean forward to breathe. This is an emergency." }
        ]
      },
      { type: "zoom", label: "Zoom to chest", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Look inside the chest." }] },
      {
        type: "closeup", label: "Lung arteries", duration: 9, scene: "lungs-anterior",
        actions: [
          { t: 0, do: "breathe", target: "leftLowerLobe" },
          { t: 0, do: "camera", at: "saddle", zoom: 1.9, dur: 1 },
          { t: 0.3, do: "label", target: "pulmonaryArteries", at: "saddle", text: "Pulmonary arteries" },
          { t: 2, do: "embolise", target: "pulmonaryArteries", at: "saddle", to: "rightPulmonaryArtery", amount: 0.9, dur: 1.8 },
          { t: 2.2, do: "label", target: "pulmonaryArteries", at: "saddle", text: "Clot arrives from a vein" },
          { t: 3.8, do: "label", target: "pulmonaryArteries", at: "rightPulmonaryArtery", text: "Clot lodges" },
          { t: 4.3, do: "camera", zoom: 1, dur: 1 },
          { t: 4.6, do: "label", target: "rightMiddleLobe", text: "Air but little blood" },
          { t: 7, do: "highlight", target: "heart" },
          { t: 7, do: "label", target: "heart", text: "Right heart strain" }
        ],
        captions: [
          { t: 0, text: "The right heart pumps blood through the pulmonary arteries." },
          { t: 2, text: "A clot carried from a deep vein reaches the lungs." },
          { t: 3.5, text: "It blocks flow to part of the lung." },
          { t: 4.5, text: "That lung still fills with air, but oxygen cannot be picked up well." },
          { t: 7, text: "A large blockage forces the right heart to strain." }
        ]
      },
      {
        type: "micro", label: "Air sacs", duration: 7, tissue: "alveolus",
        stages: [{ t: 0, stage: "healthy" }, { t: 2.2, stage: "embolic-dead-space" }, { t: 5, stage: "recovery" }],
        captions: [
          { t: 0, text: "Air and blood meet across the thin alveolar wall." },
          { t: 2.2, text: "Blood supply is cut off, so ventilated air is wasted." },
          { t: 5, text: "With anticoagulation and time, flow returns in most areas." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C5" }
};
