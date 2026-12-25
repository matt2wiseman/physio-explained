export default {
  id: "congenital-heart-disease",
  name: "Congenital heart disease",
  shortName: "Congenital heart disease",
  aka: ["congenital heart defect", "CHD", "ACHD", "adult congenital heart disease", "hole in the heart", "Fontan circulation", "cyanotic heart disease", "Eisenmenger syndrome", "tetralogy of Fallot"],
  region: "heart",
  tissues: ["heart", "vascular", "lung"],
  onset: "gradual",
  mechanismType: ["genetic", "environmental"],
  populations: ["infants and children with heart defects", "adolescents moving to adult care", "adults with repaired or palliated defects", "people with cyanotic or Fontan circulation"],
  sports: [],
  urgency: "routine",
  summary: "Heart structure differences present from birth, from small holes to single-ventricle circulations. Most people reach adulthood and benefit from activity matched to their own heart, rhythm and oxygen levels.",
  keyFacts: [
    { label: "How common", value: "About 9 in 1000 live births reported after 1995" },
    { label: "Adults", value: "Two thirds of people with CHD were adults in Quebec by 2010" },
    { label: "Fitness", value: "80% of adults tested had reduced peak oxygen uptake in a large data set" },
    { label: "Lifelong", value: "Repair is often not cure; follow-up with a congenital heart team matters" },
    { label: "Higher care", value: "Cyanosis, Fontan circulation, pulmonary hypertension and arrhythmia" }
  ],
  overview: "**Congenital heart disease** covers structural problems of the heart and great vessels that are present at birth. Simple lesions include septal defects, patent ductus arteriosus and valve narrowing. Complex ones include tetralogy of Fallot, transposition of the great arteries and hearts with only one working ventricle. Adult care is covered by European and American guidelines [r1,r2].\n\nPhysiotherapists meet these people in paediatric wards, after heart surgery, in rehabilitation and in ordinary sports and musculoskeletal clinics. Exercise is usually helpful, but the advice for a repaired small ventricular septal defect is very different from that for someone who is blue at rest or has a **Fontan circulation**. Know the lesion, the operations, the current haemodynamics and the usual oxygen saturation before you start.",

  epidemiology: {
    text: "A meta-analysis reported a total birth prevalence of 9.1 per 1000 live births after 1995 [r3]; ventricular septal defects are the commonest, up to 40% of malformations [r4]. In Quebec in 2010, adult prevalence was 6.12 per 1000 and adults made up 66% of the congenital heart population [r5].",
    riskFactors: {
      intrinsic: ["Genetic conditions such as trisomy 21 and 22q11.2 deletion", "Family history of congenital heart disease"],
      extrinsic: ["Maternal diabetes", "Some infections in pregnancy such as rubella", "Some medicines and alcohol in pregnancy"]
    }
  },

  mechanism: {
    summary: "The heart forms in early pregnancy. A change in septation, valve or vessel development alters pressures and flow, and the heart and lungs adapt over years.",
    sequence: [
      "A wall, valve or great vessel forms differently before birth.",
      "Circulation changes at birth reveal the problem, or it stays silent for years.",
      "Blood may shunt between sides, meet an obstruction or lack a second pumping ventricle.",
      "Heart chambers enlarge or thicken and the lungs may see too much or too little flow.",
      "Catheter or surgical treatment repairs or reroutes the circulation.",
      "Scars, leaking valves, arrhythmia or heart failure can appear later."
    ],
    variants: [
      { name: "Left-to-right shunt", description: "Atrial or ventricular septal defect or patent ductus; extra lung flow." },
      { name: "Obstruction", description: "Coarctation of the aorta, aortic or pulmonary stenosis." },
      { name: "Cyanotic lesions", description: "Deoxygenated blood reaches the body, for example unrepaired tetralogy of Fallot." },
      { name: "Eisenmenger syndrome", description: "A large shunt has caused lung vessel disease and reversed flow [r6]." },
      { name: "Fontan circulation", description: "Systemic venous blood flows to the lungs without a pumping ventricle [r7]." }
    ]
  },

  anatomy: {
    text: "Two atria and two ventricles normally pump in series: right side to the lungs, left side to the body, separated by the atrial and ventricular septa. Defects, narrowings or surgical rerouting change which blood goes where.",
    structures: [
      { name: "Atrial and ventricular septa", role: "Keep oxygen-rich and oxygen-poor blood apart" },
      { name: "Heart valves", role: "Keep flow moving one way" },
      { name: "Aorta and pulmonary arteries", role: "Carry blood to body and lungs" },
      { name: "Conduction system", role: "May be abnormal or injured at surgery" },
      { name: "Respiratory and calf muscle pumps", role: "Return venous blood, crucial after Fontan" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Effects depend on the lesion: volume load enlarges chambers, obstruction thickens them, chronic low oxygen raises red cell mass, and surgical scars can start arrhythmias.\n\nAfter Fontan operation, venous pressure is chronically raised and cardiac output reduced. Complications include arrhythmia, ventricular dysfunction, protein-losing enteropathy, plastic bronchitis and liver fibrosis [r7].",
    structures: [
      { name: "Ventricles", effect: "Dilate, thicken or fail" },
      { name: "Pulmonary vessels", effect: "Remodelling and hypertension with long-standing shunts [r6]" },
      { name: "Conduction tissue", effect: "Atrial and ventricular arrhythmias, heart block" },
      { name: "Liver and kidneys", effect: "Fontan-related fibrosis and dysfunction [r7]" }
    ],
    muscles: [
      { name: "Leg muscles", effect: "In Fontan physiology filling depends on the muscle pump, so low leg muscle mass is thought to limit it [r8]" },
      { name: "Inspiratory muscles", effect: "Breathing helps fill the Fontan lungs" },
      { name: "Chest wall and trunk", effect: "Stiffness or scoliosis after childhood chest surgery" }
    ],
    cellular: [
      { phase: "Adaptation to load", timing: "Months to years", description: "Heart muscle thickens or stretches." },
      { phase: "Response to low oxygen", timing: "Ongoing in cyanosis", description: "Secondary erythrocytosis and multiorgan effects [r6]." },
      { phase: "Scar and fibrosis", timing: "After surgery and with time", description: "Substrate for arrhythmia and reduced function." }
    ],
    systems: [
      { system: "Cardiorespiratory", effect: "Reduced exercise capacity, even with simple lesions on average [r9]." },
      { system: "Neurodevelopment and cognition", effect: "Higher risk of developmental delay or disorder, with effects across life [r10]." },
      { system: "Musculoskeletal and growth", effect: "Body composition, bone and growth differences are described after Fontan [r7]." },
      { system: "Psychosocial", effect: "Anxiety, over-protection and avoidance of activity." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "This is a lifelong condition. Timing of rehabilitation follows the latest procedure or event: sternal healing after open surgery takes about 6–12 weeks (clinical convention).",
    healing: [
      { phase: "Acute after intervention", startDay: 0, endDay: 7, description: "Ward care, breathing, mobility; catheter access site or chest wound" },
      { phase: "Wound and sternal healing", startDay: 7, endDay: 90, description: "Graded activity; chest precautions per surgeon" },
      { phase: "Lifelong follow-up", startDay: 90, endDay: 3650, description: "Surveillance for late complications" }
    ],
    milestones: [
      { label: "Out of bed", day: 1, note: "If haemodynamically stable" },
      { label: "Surgical review and activity clearance", day: 42, note: "Clinical convention" },
      { label: "Exercise test to guide activity", day: 90 },
      { label: "Annual or planned specialist review", day: 365 }
    ],
    returnToSport: "Based on current haemodynamic, rhythm and functional findings rather than the lesion name alone [r11]."
  },

  clinicalPresentation: {
    symptoms: [
      "Often none with small defects",
      "Infants: poor feeding, fast breathing, sweating, slow weight gain",
      "Breathlessness, fatigue or lower exercise tolerance",
      "Palpitations, fainting or chest pain",
      "Headache, dizziness or visual symptoms in cyanosis"
    ],
    signs: [
      "Murmur",
      "Cyanosis and finger clubbing in cyanotic disease",
      "Median or side chest scars",
      "Oedema, ascites or prominent veins",
      "Low resting saturation that may be the person's usual"
    ]
  },

  assessment: {
    subjective: [
      "Diagnosis, operations and catheter procedures with dates",
      "Latest specialist letter: ventricle function, pulmonary pressure, aorta, arrhythmia, activity advice",
      "Usual resting and exercise saturation",
      "Anticoagulant, antiarrhythmic and pulmonary hypertension medicines; pacemaker or ICD",
      "Fainting, palpitations, haemoptysis, fever, pregnancy"
    ],
    observation: ["Colour, work of breathing, scars", "Posture, scoliosis, chest wall", "Oedema, abdominal swelling"],
    palpation: ["Pulse rate and rhythm", "Peripheral pulses; blood pressure in the right arm and a leg if coarctation is relevant"],
    rangeOfMotion: ["Shoulder and thoracic mobility after sternotomy or thoracotomy"],
    strength: ["Calf, quadriceps and grip", "Inspiratory muscle pressure where appropriate"],
    neuro: ["Stroke signs, especially with cyanosis or shunt", "Developmental and cognitive screening in children [r10]"],
    functional: ["Six-minute walk with saturation", "Play, school, work and sport participation"],
    specialTests: [
      { name: "Cardiopulmonary exercise test", purpose: "Capacity, saturation, blood pressure and rhythm under load", procedure: "Supervised test by the specialist team; compare with diagnosis-specific values.", positive: "Low peak oxygen uptake for diagnosis and age, desaturation, arrhythmia or abnormal blood pressure.", refs: ["r9"] },
      { name: "Six-minute walk test with oximetry", purpose: "Submaximal function", procedure: "Standard course; record distance, saturation, heart rate and symptoms.", positive: "Distance or saturation worse than the person's previous results.", refs: [] },
      { name: "Sit-to-stand and calf raise counts", purpose: "Muscle pump endurance", procedure: "Count repetitions with regular breathing.", positive: "Lower than peers or earlier values.", refs: ["r8"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Peak VO2", use: "Fitness and prognosis [r9,r12]" },
      { name: "PedsQL Cardiac Module or adult quality-of-life measure", use: "Participation and wellbeing" },
      { name: "Six-minute walk distance", use: "Change over time" },
      { name: "Borg rating of perceived exertion", use: "Guiding effort" }
    ],
    imaging: [
      { modality: "Echocardiogram", indication: "Routine follow-up", findings: "Anatomy, valves, function, pressures" },
      { modality: "Cardiac MRI or CT", indication: "Complex anatomy, right ventricle, aorta", findings: "Volumes, flow, vessels" },
      { modality: "ECG and Holter", indication: "Palpitations or surveillance", findings: "Arrhythmia, block" }
    ]
  },

  differentials: [
    { name: "Acquired valve disease", id: "valvular-heart-disease", distinguishing: "Develops later in life, although bicuspid valves are congenital." },
    { name: "Hypertrophic cardiomyopathy", id: "hypertrophic-cardiomyopathy", distinguishing: "Inherited muscle disease with thickened wall, without septal or vessel defect." },
    { name: "Asthma", id: "asthma", distinguishing: "Wheeze and variable airflow; does not explain cyanosis or clubbing." },
    { name: "Infective endocarditis", id: "infective-endocarditis", distinguishing: "Fever and new signs in someone with a known defect or prosthetic material." },
    { name: "Pulmonary hypertension from other causes", id: "pulmonary-hypertension", distinguishing: "No causative shunt on imaging." }
  ],
  redFlags: [
    "Fainting, especially during exercise, or sustained palpitations: emergency assessment; arrhythmia can be dangerous.",
    "New stroke signs, severe headache or painful pale limb, particularly with cyanosis or a shunt: call emergency services (paradoxical embolism or abscess).",
    "Coughing up blood in someone with Eisenmenger syndrome or pulmonary hypertension: emergency.",
    "Saturation clearly below the person's usual, or new severe breathlessness or chest pain: stop and escalate.",
    "Fever without clear cause in someone with a defect, shunt or prosthetic material: same-day review for endocarditis, with blood cultures before any antibiotics [r13].",
    "Fontan or other complex circulation with a new fast or irregular rhythm, even if the person looks well: emergency assessment (clinical convention).",
    "Swollen, painful leg or sudden breathlessness, especially with cyanosis, a shunt or Fontan: urgent assessment for clot; a clot can cross to the brain.",
    "Breathlessness lying flat, new swelling or rapid weight gain: possible heart failure; same-day medical review.",
    "Fontan: new swelling, diarrhoea, abdominal distension or coughing up casts: prompt specialist review [r7].",
    "Infant with poor feeding, grey or blue colour or fast breathing: emergency."
  ],

  management: {
    principles: "Individualise by current physiology, not just the diagnosis. Encourage physical activity for nearly everyone, involve the congenital heart team for complex lesions, and support development, confidence and transition to adult care.",
    medical: [
      { name: "Lifelong specialist follow-up", description: "Surveillance and timing of re-intervention in congenital heart centres [r1,r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r2"] },
      { name: "Catheter or surgical repair and rhythm treatment", description: "Lesion-specific closure, valve replacement, conduits, pacemaker or ICD [r1,r2].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r2"] },
      { name: "Pulmonary arterial hypertension therapy in Eisenmenger syndrome", description: "Targeted medicines improve function; long-term survival remains poor [r6].", evidence: "moderate", recommendation: "recommended", refs: ["r6"] },
      { name: "Endocarditis prevention and oral care", description: "Antibiotic prophylaxis for high-risk groups as guidelines direct, plus dental hygiene [r13].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r13"] }
    ],
    physio: [
      { name: "Exercise training and physical activity promotion", description: "A Cochrane review of 15 trials found fitness may increase slightly (mean 1.89 mL/kg/min, interval includes no effect), with no serious intervention-related adverse events; certainty moderate to very low [r12].", evidence: "moderate", recommendation: "recommended", refs: ["r12"] },
      { name: "Resistance training in Fontan circulation", description: "A small non-randomised study (6 trained) found gains in strength, muscle mass, filling and peak oxygen uptake [r8]. Avoid breath-holding.", evidence: "very-limited", recommendation: "consider", refs: ["r8"] },
      { name: "Aerobic and inspiratory muscle training after Fontan", description: "A trial of ages 12–30 reported higher peak oxygen uptake with both, more with aerobic training [r14]. A home inspiratory trial in children did not significantly improve exercise capacity [r15].", evidence: "limited", recommendation: "consider", refs: ["r14", "r15"] },
      { name: "Sport participation assessment", description: "Base advice on haemodynamic, rhythm and functional findings rather than the lesion name alone [r11].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r11"] },
      { name: "Developmental care for infants and children", description: "Screen, refer and support motor development and family confidence [r10].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r10"] },
      { name: "Heavy maximal lifting or forced isometric holds in high-risk lesions", description: "Avoid with severe obstruction, dilated aorta, pulmonary hypertension or cyanosis unless the specialist clears it.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Know the name of your condition and your operations, and carry a summary",
      "Move most days at an effort where you can still talk; rest when unwell",
      "Know your usual oxygen level if you have cyanosis or a Fontan",
      "Drink regularly, especially in heat or illness, within any fluid limit",
      "Look after teeth and skin and report unexplained fever",
      "Discuss pregnancy, travel, altitude, diving and new sports with your team",
      "Get specialist contraception and pregnancy advice early, especially with a Fontan circulation [r7], Eisenmenger syndrome or pulmonary hypertension, where pregnancy can be very dangerous"
    ]
  },

  rehab: {
    overview: "For stable people cleared by their team. Start low, use perceived exertion and saturation, breathe out on effort and build slowly. Doses are common clinical conventions; children learn through play.",
    stages: [
      {
        name: "Settle and baseline",
        timeframe: "Weeks 0–2",
        goals: ["Record usual vital signs", "Safe daily movement", "Confidence"],
        precautions: ["After surgery follow sternal or wound instructions", "No breath-holding", "Stop for symptoms"],
        exercises: [
          { name: "Easy walking", dosage: "5–15 minutes, 1–2 times daily", figure: { pose: "ex-treadmill-walk", view: "lateral", props: ["treadmill"] } },
          { name: "Deep breathing", dosage: "5–10 slow breaths, several times daily", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Seated marching", dosage: "2 × 1 minute" }
        ],
        progressionCriteria: ["Stable rhythm, saturation and symptoms", "Specialist advice confirmed"]
      },
      {
        name: "Build aerobic base",
        timeframe: "Weeks 2–8",
        goals: ["Longer continuous activity", "Start strength"],
        precautions: ["Rating 11–13 on the 6–20 scale", "Avoid heat and dehydration"],
        exercises: [
          { name: "Stationary cycle", dosage: "15–30 minutes, 3 days weekly", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sit to stand", dosage: "2 × 8–12, 2–3 days weekly", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Calf raise", dosage: "2 × 10–15, breathing steadily", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Band row", dosage: "2 × 10–15, light", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Completes sessions without abnormal signs", "Recovers to baseline within minutes"]
      },
      {
        name: "Stay active",
        timeframe: "Ongoing",
        goals: ["Meet activity guidance as able", "Join sport, school and community activity"],
        precautions: ["Reassess after illness, arrhythmia or intervention", "Contact sport caution with anticoagulants, pacemaker or recent sternotomy"],
        exercises: [
          { name: "Chosen aerobic activity", dosage: "Toward 150 minutes weekly; children 60 minutes of play daily if cleared" },
          { name: "Squat pattern", dosage: "2 × 10–12, moderate load", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step up", dosage: "2 × 8–12 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } }
        ],
        progressionCriteria: ["Regular activity kept up", "Knows own warning signs"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Recent specialist assessment of haemodynamics, rhythm and functional capacity [r11]", "Exercise test for competitive or complex cases", "Wound and sternum healed", "Emergency plan and nearby defibrillator"],
    tests: ["Cardiopulmonary exercise test", "Echocardiogram and rhythm monitoring"]
  },

  prognosis: "Most children now reach adulthood. Outlook varies widely: many simple repaired defects have near-ordinary lives, while Fontan and Eisenmenger circulations carry substantial long-term risk [r7,r6]. An AHA statement suggested Fontan patients operated on today may hope for 30-year survival above 80% [r7].",
  prevention: [
    "Good control of maternal diabetes and rubella immunity before pregnancy",
    "Review medicines and avoid alcohol in pregnancy",
    "Endocarditis prevention with oral and skin care [r13]",
    "Do not smoke or vape"
  ],
  clinicalPearls: [
    "A saturation of 80% may be usual for one person and an emergency for another: ask first",
    "A midline scar in a young adult should prompt questions about rhythm and exercise advice",
    "In Fontan circulation the legs and breathing act as the missing pump",
    "Some lesions make one arm's blood pressure or pulse unreliable after shunt or coarctation surgery"
  ],
  related: ["cardiac-surgery", "pacemaker-icd", "infective-endocarditis", "pulmonary-hypertension", "heart-failure", "cardiac-arrest"],

  safety: {
    beforeTreatment: [
      "Lesion, operations, latest specialist activity advice",
      "Usual saturation, heart rate, rhythm and blood pressure, and which limb to use",
      "Cyanosis, Fontan, pulmonary hypertension, obstruction or dilated aorta",
      "Anticoagulation, device, arrhythmia history, fainting",
      "Temperature, hydration and recent illness",
      "Pregnancy or recent birth: get specialist advice before exercise if the lesion is complex or pulmonary pressure is high"
    ],
    stopCriteria: [
      "Chest pain, fainting or near-fainting, sustained palpitations or irregular pulse (clinical convention; follow local policy)",
      "Saturation falling clearly below the individual target set by the team; do not apply a standard 90% limit to cyanotic lesions (clinical convention)",
      "Marked breathlessness, grey or worsening blue colour, haemoptysis or neurological signs",
      "Fall in blood pressure with rising effort (clinical convention; follow local policy)"
    ],
    precautions: [
      "Cyanotic or shunt lesions: use air filters and remove all bubbles on intravenous lines; watch for thrombosis and stroke (clinical convention; follow local policy)",
      "Eisenmenger or pulmonary hypertension: gentle effort only as advised; avoid strenuous and isometric work, hot pools, saunas and dehydration (clinical convention)",
      "Fontan, other cavopulmonary circulations and pulmonary hypertension: positive pressure can reduce blood return and cardiac output, so use non-invasive ventilation, IPPB, manual hyperinflation or PEP only with medical agreement; never delay emergency ventilation or oxygen (clinical convention)",
      "Fontan: avoid dehydration and long static standing",
      "Continuous pulmonary hypertension infusion: never interrupt, flush or use that line, and protect it during mobilisation (clinical convention)",
      "Infants at risk of pulmonary hypertensive crisis: suction and handling only with medical and nursing agreement (clinical convention)",
      "No scuba diving with cyanosis or a shunt unless a specialist clears it (clinical convention)",
      "Anticoagulants: avoid falls and contact risk; check before soft tissue or needling techniques",
      "Device or prosthetic material: skin asepsis, endocarditis vigilance, and no diathermy or electrotherapy near devices"
    ]
  },

  references: [
    { id: "r1", citation: "Baumgartner H, De Backer J, Babu-Narayan SV, et al. 2020 ESC Guidelines for the management of adult congenital heart disease. Eur Heart J. 2021;42(6):563-645.", pmid: "32860028", doi: "10.1093/eurheartj/ehaa554", type: "clinical-practice-guideline", year: 2021 },
    { id: "r2", citation: "Gurvitz M, Krieger EV, Fuller S, et al. 2025 ACC/AHA/HRS/ISACHD/SCAI Guideline for the Management of Adults With Congenital Heart Disease: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines. J Am Coll Cardiol. 2026;87(7):822-976.", pmid: "41411480", doi: "10.1016/j.jacc.2025.09.006", type: "clinical-practice-guideline", year: 2026 },
    { id: "r3", citation: "van der Linde D, Konings EE, Slager MA, et al. Birth prevalence of congenital heart disease worldwide: a systematic review and meta-analysis. J Am Coll Cardiol. 2011;58(21):2241-7.", pmid: "22078432", doi: "10.1016/j.jacc.2011.08.025", type: "meta-analysis", year: 2011 },
    { id: "r4", citation: "Penny DJ, Vick GW. Ventricular septal defect. Lancet. 2011;377(9771):1103-12.", pmid: "21349577", doi: "10.1016/S0140-6736(10)61339-6", type: "narrative-review", year: 2011 },
    { id: "r5", citation: "Marelli AJ, Ionescu-Ittu R, Mackie AS, et al. Lifetime prevalence of congenital heart disease in the general population from 2000 to 2010. Circulation. 2014;130(9):749-56.", pmid: "24944314", doi: "10.1161/CIRCULATIONAHA.113.008396", type: "cohort", year: 2014 },
    { id: "r6", citation: "Arvanitaki A, Giannakoulas G, Baumgartner H, et al. Eisenmenger syndrome: diagnosis, prognosis and clinical management. Heart. 2020;106(21):1638-1645.", pmid: "32690623", doi: "10.1136/heartjnl-2020-316665", type: "narrative-review", year: 2020 },
    { id: "r7", citation: "Rychik J, Atz AM, Celermajer DS, et al. Evaluation and Management of the Child and Adult With Fontan Circulation: A Scientific Statement From the American Heart Association. Circulation. 2019;140(6):e234-e284.", pmid: "31256636", doi: "10.1161/CIR.0000000000000696", type: "consensus-statement", year: 2019 },
    { id: "r8", citation: "Cordina RL, O'Meagher S, Karmali A, et al. Resistance training improves cardiac output, exercise capacity and tolerance to positive airway pressure in Fontan physiology. Int J Cardiol. 2013;168(2):780-8.", pmid: "23154055", doi: "10.1016/j.ijcard.2012.10.012", type: "cohort", year: 2013 },
    { id: "r9", citation: "Kempny A, Dimopoulos K, Uebing A, et al. Reference values for exercise limitations among adults with congenital heart disease. Relation to activities of daily life--single centre experience and review of published data. Eur Heart J. 2012;33(11):1386-96.", pmid: "22199119", doi: "10.1093/eurheartj/ehr461", type: "cohort", year: 2012 },
    { id: "r10", citation: "Sood E, Newburger JW, Anixt JS, et al. Neurodevelopmental Outcomes for Individuals With Congenital Heart Disease: Updates in Neuroprotection, Risk-Stratification, Evaluation, and Management: A Scientific Statement From the American Heart Association. Circulation. 2024;149(13):e997-e1022.", pmid: "38385268", doi: "10.1161/CIR.0000000000001211", type: "consensus-statement", year: 2024 },
    { id: "r11", citation: "Budts W, Pieles GE, Roos-Hesselink JW, et al. Recommendations for participation in competitive sport in adolescent and adult athletes with Congenital Heart Disease (CHD): position statement of the Sports Cardiology & Exercise Section of the European Association of Preventive Cardiology (EAPC), the European Society of Cardiology (ESC) Working Group on Adult Congenital Heart Disease and the Sports Cardiology, Physical Activity and Prevention Working Group of the Association for European Paediatric and Congenital Cardiology (AEPC). Eur Heart J. 2020;41(43):4191-4199.", pmid: "32845299", doi: "10.1093/eurheartj/ehaa501", type: "consensus-statement", year: 2020 },
    { id: "r12", citation: "Williams CA, Wadey C, Pieles G, et al. Physical activity interventions for people with congenital heart disease. Cochrane Database Syst Rev. 2020;10(10):CD013400.", pmid: "33112424", doi: "10.1002/14651858.CD013400.pub2", type: "systematic-review", year: 2020 },
    { id: "r13", citation: "Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948-4042.", pmid: "37622656", doi: "10.1093/eurheartj/ehad193", type: "clinical-practice-guideline", year: 2023 },
    { id: "r14", citation: "Turquetto ALR, Dos Santos MR, Agostinho DR, et al. Aerobic exercise and inspiratory muscle training increase functional capacity in patients with univentricular physiology after Fontan operation: A randomized controlled trial. Int J Cardiol. 2021;330:50-58.", pmid: "33571562", doi: "10.1016/j.ijcard.2021.01.058", type: "rct", year: 2021 },
    { id: "r15", citation: "Neidenbach R, Freilinger S, Stöcker F, et al. Clinical aspects and targeted inspiratory muscle training in children and adolescents with Fontan circulation: a randomized controlled trial. Cardiovasc Diagn Ther. 2023;13(1):11-24.", pmid: "36864956", doi: "10.21037/cdt-22-308", type: "rct", year: 2023 }
  ],

  animation: {
    title: "How a hole between the pumping chambers changes blood flow",
    phases: [
      {
        type: "moi", label: "Everyday effect", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "child" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.6, pose: "walk-heel-strike", root: { x: 0 } },
          { t: 3.2, pose: "walk-push-off", root: { x: 0 } },
          { t: 5.0, pose: "tripod-stand", root: { x: 0 } }
        ],
        captions: [
          { t: 0, text: "The difference in the heart is there from birth." },
          { t: 2, text: "Many children play and grow with little trouble." },
          { t: 4.2, text: "Larger or complex defects can cause early tiredness and breathlessness." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "Inside, a wall normally separates the two sides." }] },
      {
        type: "closeup", label: "Septal defect", duration: 9, scene: "heart-chambers",
        actions: [
          { t: 0, do: "beat", target: "leftVentricleWall" },
          { t: 0, do: "hide", target: "pacingLead" },
          { t: 0.3, do: "camera", at: "ventricularSeptum", zoom: 1.8, dur: 1 },
          { t: 0.8, do: "highlight", target: "septum" },
          { t: 1.2, do: "label", target: "septum", at: "septumMid", text: "Ventricular septum" },
          { t: 2.4, do: "unhighlight", target: "septum" },
          { t: 2.6, do: "camera", at: "ventricularSeptum", zoom: 2.4, dur: 0.8 },
          { t: 2.8, do: "bleed", target: "septum", at: "ventricularSeptum", amount: 0.3, radius: 0.35 },
          { t: 3.0, do: "arrow", at: "ventricularSeptum", dir: "left", label: "Blood crosses" },
          { t: 3.2, do: "label", target: "septum", at: "ventricularSeptum", text: "Hole in the septum" },
          { t: 5.0, do: "camera", zoom: 1.2, at: "ventricularSeptum", dur: 1 },
          { t: 5.2, do: "dilate", target: "pulmonaryTrunk" },
          { t: 5.6, do: "label", target: "pulmonaryTrunk", text: "Extra flow to the lungs" },
          { t: 7.0, do: "dilate", target: "leftAtrium" },
          { t: 7.4, do: "label", target: "leftAtrium", at: "leftAtrialAppendage", text: "Extra blood returns" }
        ],
        captions: [
          { t: 0, text: "The septum keeps oxygen-rich and oxygen-poor blood apart." },
          { t: 2.8, text: "Through a hole, blood usually crosses from left to right." },
          { t: 5.2, text: "Over years, a large shunt loads the lungs and left heart." }
        ]
      },
      {
        type: "micro", label: "Heart muscle", duration: 7, tissue: "myocardium",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "hypertrophy" }, { t: 4, stage: "failing" }, { t: 5.5, stage: "training-adaptation" }],
        captions: [
          { t: 0, text: "Healthy muscle matches the body's needs." },
          { t: 2, text: "Extra load can thicken or stretch the muscle." },
          { t: 4, text: "Long-standing strain may weaken the pump." },
          { t: 5.5, text: "Suitable activity helps fitness; it does not close a defect." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C3" }
};
