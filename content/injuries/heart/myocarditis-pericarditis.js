export default {
  id: "myocarditis-pericarditis",
  name: "Myocarditis and pericarditis",
  shortName: "Myocarditis, pericarditis",
  aka: ["myocarditis", "pericarditis", "myopericarditis", "perimyocarditis", "heart inflammation", "inflammation of the heart muscle", "inflammation of the sac around the heart"],
  region: "heart",
  tissues: ["heart", "immune"],
  onset: "acute",
  mechanismType: ["infective", "autoimmune"],
  populations: ["adolescents and young adults", "athletes after viral illness", "people with autoimmune disease", "people receiving immune checkpoint inhibitor cancer treatment"],
  sports: ["running", "soccer", "australian football", "cycling", "swimming", "rowing"],
  urgency: "emergency",
  summary: "Inflammation of the heart muscle, its surrounding sac, or both, often after a viral illness. Needs medical assessment; exercise is stopped during active disease and rebuilt gradually afterwards.",
  keyFacts: [
    { label: "Myocarditis", value: "About 4–14 per 100 000 people a year" },
    { label: "Usual symptom", value: "Chest pain (82–95% of adults with acute myocarditis)" },
    { label: "Key tests", value: "ECG, troponin, CRP, echocardiogram, cardiac MRI" },
    { label: "Pericarditis recurrence", value: "Colchicine added to anti-inflammatories roughly halves it" },
    { label: "Exercise", value: "Stop during active inflammation; return only after medical review" }
  ],
  overview: "**Myocarditis** is inflammation of the heart muscle; **pericarditis** is inflammation of the two-layered sac around it. They share causes and often overlap (myopericarditis). Viruses are the most common cause of myocarditis, with autoimmune disease, some medicines and vaccines among the others [r1]. Pericarditis is usually self-limiting but can cause effusion, tamponade and repeated attacks [r2].\n\nPhysiotherapists need to recognise it (for example, chest pain or a new drop in fitness after a virus), stop exercise and refer, and later guide a graded, monitored return. Current European and US documents cover diagnosis, treatment and return to activity [r3,r4]; the direct trial evidence for exercise timing and dose is very thin.",

  epidemiology: {
    text: "Acute myocarditis affects about 4–14 people per 100 000 a year, with a mortality of about 1–7% [r1]. Myopericarditis after mRNA COVID-19 vaccination in 12–17 year olds was very rare (43.5 per million doses), more common in males and after the second dose, and much lower than after COVID-19 infection in that age group [r5].",
    riskFactors: {
      intrinsic: [
        "Male sex and younger age",
        "Autoimmune disease such as lupus [r1]",
        "Previous pericarditis (recurrence)",
        "Genetic susceptibility to heart muscle disease"
      ],
      extrinsic: [
        "Viral infections including influenza and coronavirus [r1]",
        "Immune checkpoint inhibitors and some other medicines [r1]",
        "Vaccination, rarely [r1,r5]",
        "Cardiac surgery or injury (post-cardiac injury pericarditis)",
        "Training through a febrile illness (avoid)"
      ]
    }
  },

  mechanism: {
    summary: "An infection, immune reaction, drug or injury starts inflammation in the heart muscle or pericardium. Inflamed muscle can contract poorly and become electrically unstable; inflamed pericardial layers rub and may collect fluid. Most people recover, some develop recurrence, scar or heart failure.",
    sequence: [
      "A trigger, often a viral illness, activates the immune system.",
      "Inflammatory cells enter the myocardium, the pericardium or both.",
      "Pericardial layers become irritated: sharp pain that eases on sitting forward.",
      "Muscle swelling and injury raise troponin and can weaken pumping.",
      "Irritable areas may cause palpitations, fainting or dangerous rhythms.",
      "Inflammation settles over weeks to months, sometimes leaving scar.",
      "Returning to hard exercise is timed around recovery, not the calendar."
    ],
    variants: [
      { name: "Acute pericarditis", description: "Chest pain with ECG, rub or effusion features; usually self-limiting [r2]." },
      { name: "Recurrent pericarditis", description: "Return of symptoms after a symptom-free period." },
      { name: "Uncomplicated myocarditis", description: "Preserved function and stable rhythm; most admitted patients [r1]." },
      { name: "Complicated or fulminant myocarditis", description: "Heart failure, arrhythmia or shock needing intensive care [r1]." }
    ]
  },

  anatomy: {
    text: "The myocardium is the pumping muscle. Around it the pericardium forms a thin sac with a film of fluid that lets the heart move smoothly. Because the sac stretches little in the short term, fluid that collects quickly can compress the heart.",
    structures: [
      { name: "Myocardium", role: "Contracts and relaxes to move blood" },
      { name: "Pericardium", role: "Protective, low-friction sac" },
      { name: "Pericardial space", role: "Normally holds a small amount of lubricating fluid" },
      { name: "Conduction tissue", role: "Coordinates rhythm; vulnerable to inflammation" },
      { name: "Phrenic nerves", role: "Run beside the pericardium; irritation can refer pain to the shoulder" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In myocarditis, direct infection and the immune response damage myocytes, with oedema and sometimes necrosis; later fibrosis can remain. In pericarditis the layers thicken and exude fluid or fibrin. Large or rapid effusions cause tamponade, and repeated or chronic inflammation can rarely produce a stiff, constricting pericardium.",
    structures: [
      { name: "Myocardium", effect: "Oedema, cell injury, reduced contraction, possible scar" },
      { name: "Pericardium", effect: "Inflamed, rubbing layers; effusion; rarely constriction" },
      { name: "Conduction system", effect: "Heart block or ventricular arrhythmia in some" },
      { name: "Lungs", effect: "Congestion if pumping fails" }
    ],
    muscles: [
      { name: "Skeletal muscle", effect: "Rapid deconditioning during rest; myalgia from the viral illness" },
      { name: "Respiratory muscles", effect: "Shallow breathing from pain" },
      { name: "After intensive care", effect: "Weakness and reduced breathing muscle strength after severe illness" }
    ],
    cellular: [
      { phase: "Trigger and innate response", timing: "Days", description: "Virus or other insult; early immune activation." },
      { phase: "Adaptive inflammation", timing: "Days to weeks", description: "Lymphocytes and other cells infiltrate; oedema and injury." },
      { phase: "Resolution or repair", timing: "Weeks to months", description: "Inflammation settles; scar replaces lost cells." },
      { phase: "Persistent or recurrent disease", timing: "Months", description: "Autoinflammatory recurrence or chronic cardiomyopathy in a minority." }
    ],
    systems: [
      { system: "Cardiovascular", effect: "Reduced output, arrhythmia or tamponade in severe cases." },
      { system: "Immune", effect: "Systemic inflammation with fever, raised CRP and fatigue." },
      { system: "Respiratory", effect: "Breathlessness from congestion, effusion or pain." },
      { system: "Psychological", effect: "Anxiety about chest sensations, lost training and uncertainty." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Recovery ranges from weeks to many months. The phases below are typical clinical ranges; symptoms, blood tests, imaging and rhythm decide progression.",
    healing: [
      { phase: "Acute inflammation", startDay: 0, endDay: 14, description: "Medical treatment, rest from exercise, monitoring" },
      { phase: "Settling", startDay: 14, endDay: 30, description: "Daily activity within symptoms; markers and imaging followed; no training until remission and at least 1 month [r3,r10]" },
      { phase: "Reassessment and graded return", startDay: 30, endDay: 180, description: "Testing once in remission, then progressive training; often much later than the 1-month minimum" },
      { phase: "Surveillance", startDay: 180, endDay: 365, description: "Watch for recurrence or late dysfunction" }
    ],
    milestones: [
      { label: "Gentle daily walking once stable", day: 14, note: "If the treating team agrees (clinical convention)" },
      { label: "Earliest review before training", day: 30, note: "At least 1 month and clinical remission; 3–6 months is older advice some still use for athletes; the cardiologist decides [r3,r6,r10]" },
      { label: "Follow-up review", day: 180, note: "For myocarditis, follow-up cardiac MRI within 6 months [r3]" }
    ],
    returnToSport: "Exercise is restricted until clinical remission, and for at least 1 month, in athletes and non-athletes; return is then guided by clinical and imaging remission, not a fixed timeframe (ESC 2025) [r3,r10]. The older advice of 3–6 months off sport after myocarditis [r6] is still used for some athletes. The cardiologist decides which applies."
  },

  clinicalPresentation: {
    symptoms: [
      "Chest pain: sharp, worse with breathing in or lying flat and eased leaning forward in pericarditis",
      "Breathlessness",
      "Palpitations, light-headedness or fainting",
      "Fatigue and a sudden drop in exercise tolerance",
      "Recent fever, cold or gut illness"
    ],
    signs: [
      "Fever and resting tachycardia out of proportion",
      "Pericardial friction rub",
      "Irregular pulse",
      "Signs of heart failure or low blood pressure",
      "ECG changes and raised troponin or CRP (medical tests)"
    ]
  },

  assessment: {
    subjective: [
      "Pain character, position effect and breathing effect",
      "Recent infection, fever, vaccination or new medicine (including cancer immunotherapy)",
      "Fainting, palpitations, breathlessness at rest or lying flat",
      "Previous episodes, autoimmune disease, family heart history",
      "Training load before and during the illness, goals and competition dates"
    ],
    observation: ["Breathing, colour, sweating and posture", "Neck vein distension", "Oedema"],
    palpation: ["Resting pulse rate and rhythm", "Chest wall: reproducible tenderness does not exclude heart disease", "Calves"],
    rangeOfMotion: ["Thoracic and shoulder movement after cardiac causes are excluded"],
    strength: ["Submaximal functional strength once cleared", "Grip and sit-to-stand after severe illness"],
    neuro: [],
    functional: ["Six-minute walk or submaximal test in the recovery phase", "Symptom-limited exercise test before training (medical)"],
    specialTests: [
      { name: "Positional pain history", purpose: "Suggest pericardial irritation", procedure: "Compare symptoms lying flat and sitting leaning forward. A clue only, not a test to rule disease in or out.", positive: "Worse lying, eased leaning forward.", refs: [] },
      { name: "Auscultation", purpose: "Listen for a pericardial rub (trained examiners)", procedure: "Listen at the left sternal edge with the person leaning forward.", positive: "Scratching rub; its absence does not exclude pericarditis.", refs: [] },
      { name: "Exercise test with ECG (medical)", purpose: "Check rhythm and capacity before return to sport", procedure: "Graded test only after symptoms and markers have settled; not during active myocarditis or pericarditis.", positive: "Arrhythmia, ECG change, blood pressure fall or symptoms.", refs: ["r6"] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Resting heart rate and symptom diary", use: "Early warning during progression" },
      { name: "Six-minute walk distance", use: "Recovery of capacity" },
      { name: "Peak oxygen uptake", use: "Readiness for athletes" },
      { name: "Fatigue and Hospital Anxiety and Depression scales", use: "Recovery and mood" }
    ],
    imaging: [
      { modality: "ECG and troponin, CRP", indication: "Any suspected case, urgently", findings: "Diffuse ST changes, arrhythmia; raised markers [r1]" },
      { modality: "Echocardiogram", indication: "All suspected cases", findings: "Function, wall thickening, effusion or tamponade [r1]" },
      { modality: "Cardiac MRI", indication: "Confirm myocarditis and follow up", findings: "Oedema and scar; MRI or biopsy is needed for definitive diagnosis [r1]" },
      { modality: "Endomyocardial biopsy", indication: "Severe or unexplained disease", findings: "Type of inflammatory infiltrate [r1]" },
      { modality: "Rhythm monitoring", indication: "Palpitations, syncope or before return to sport", findings: "Ventricular or atrial arrhythmia, heart block" }
    ]
  },

  differentials: [
    { name: "Acute coronary syndrome", id: "acute-coronary-syndrome", distinguishing: "Exertional or crushing pain, risk factors, regional ECG change; exclude first." },
    { name: "Pulmonary embolism", id: "pulmonary-embolism", distinguishing: "Sudden breathlessness, pleuritic pain, leg swelling." },
    { name: "Pneumonia or pleurisy", id: "pneumonia", distinguishing: "Cough, sputum and lung signs." },
    { name: "Costochondritis or chest wall pain", distinguishing: "Local tenderness with normal ECG and bloods; do not assume this in an unwell young person." },
    { name: "Hypertrophic or other cardiomyopathy", id: "hypertrophic-cardiomyopathy", distinguishing: "Family history and structural findings without acute inflammation." },
    { name: "Post-viral fatigue or deconditioning", distinguishing: "No pain, rhythm, marker or imaging abnormality." }
  ],
  redFlags: [
    "Fainting, sustained palpitations, breathlessness at rest or chest pain with sweating: call an ambulance.",
    "Low blood pressure, fast pulse and distended neck veins, often with worsening breathlessness, faintness or inability to lie flat: possible tamponade, emergency: activate the rapid response team or call an ambulance.",
    "New breathlessness, weakness, drooping eyelids or chest symptoms in someone on immune checkpoint inhibitor treatment: emergency medical review for possible myocarditis (clinical convention).",
    "Chest pain or new breathlessness after a recent virus or vaccine: stop exercise and arrange same-day medical assessment.",
    "Return of pain or fever during graded return: stop and refer back."
  ],

  management: {
    principles: "Confirm the diagnosis, find the cause, watch for heart failure and arrhythmia, treat inflammation and stop strenuous exercise until recovery is shown. Then rebuild activity gradually with symptom and rhythm checks.",
    medical: [
      { name: "Aspirin or NSAID for pericarditis", description: "Anti-inflammatory drugs are the mainstay, with gastric protection as needed [r2]. Pain relief is not clearance to train.", evidence: "moderate", recommendation: "recommended", refs: ["r2", "r3"] },
      { name: "Colchicine for acute pericarditis", description: "Added to aspirin or ibuprofen, incessant or recurrent disease fell from 37.5% to 16.7% in 240 adults [r7].", evidence: "strong", recommendation: "recommended", refs: ["r7"] },
      { name: "Colchicine for multiple recurrences", description: "Recurrence 21.6% versus 42.5% with placebo in 240 adults [r8].", evidence: "strong", recommendation: "recommended", refs: ["r8"] },
      { name: "Supportive, heart failure and rhythm care for myocarditis", description: "Depends on severity and cause; shock may need mechanical support [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1", "r4"] },
      { name: "Immunosuppression for specific myocarditis types", description: "Used for eosinophilic, giant cell or autoimmune disease; based on limited evidence [r1].", evidence: "limited", recommendation: "consider", refs: ["r1"] }
    ],
    physio: [
      { name: "Stop strenuous exercise during active inflammation", description: "Restrict exercise until clinical remission and for at least 1 month, in athletes and non-athletes (ESC 2025) [r3,r10]; older 3–6 month advice may still be applied to athletes [r6], as the cardiologist decides. Keep essential daily movement unless told otherwise.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3", "r6"] },
      { name: "Hospital mobility after severe disease", description: "Bed exercise, sitting and short walks as stability allows, to limit weakness.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Graded exercise rehabilitation after recovery", description: "Rehabilitation guidelines note likely benefit in other heart conditions but with weak evidence [r9].", evidence: "very-limited", recommendation: "consider", refs: ["r9"] },
      { name: "Return-to-sport testing and shared decision", description: "Symptoms, markers, heart function and rhythm reviewed before vigorous training [r4,r6].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4", "r6"] },
      { name: "Training through fever or chest pain", description: "Risk of worsening injury and arrhythmia.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Rest from sport is treatment, not failure",
      "Finish the medicines even when pain has gone",
      "Return of pain, fever, palpitations or breathlessness means stop and contact your doctor",
      "Build back gradually; fitness returns",
      "Ask your team before using anti-inflammatory drugs on your own, especially with myocarditis"
    ]
  },

  rehab: {
    overview: "Begin only when the treating team confirms stability. Keep intensity low until tests clear more, progress one variable at a time and monitor resting heart rate and symptoms. All doses are common clinical conventions.",
    stages: [
      {
        name: "Active disease",
        timeframe: "Days to weeks",
        goals: ["Protect the heart", "Prevent complications of rest"],
        precautions: ["No strenuous or resistance training", "Monitored mobility only if unstable or in hospital"],
        exercises: [
          { name: "Supported upright rest and relaxed breathing", dosage: "As comfortable through the day", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Ankle pumps", dosage: "10 each waking hour", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Short walks for daily tasks", dosage: "A few minutes at a very light effort, several times daily" }
        ],
        progressionCriteria: ["Pain and fever settled", "Markers improving and rhythm stable", "Treating doctor agrees"]
      },
      {
        name: "Settling",
        timeframe: "Until remission and medical review (at least 1 month)",
        goals: ["Comfortable daily activity", "Maintain mood and routine"],
        precautions: ["Effort no more than light (rating 9–11 on the 6–20 scale)", "Stop for any chest symptom"],
        exercises: [
          { name: "Easy walking", dosage: "10–30 minutes daily, built slowly" },
          { name: "Gentle mobility", dosage: "5–10 minutes daily", figure: { pose: "ex-cat-camel", view: "lateral", props: ["mat"] } },
          { name: "Sit to stand", dosage: "1–2 × 8, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Symptom-free daily activity", "Follow-up tests reviewed and clearance given"]
      },
      {
        name: "Graded conditioning",
        timeframe: "After clearance, over several weeks",
        goals: ["Rebuild aerobic base and strength"],
        precautions: ["Check resting heart rate and symptoms before each session", "Stop and refer if pain or palpitations return"],
        exercises: [
          { name: "Cycle or walk", dosage: "20–40 minutes, 3–5 days weekly, rating 11–13", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Squat and step-up", dosage: "2 × 10, 2 days weekly, light to moderate", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Band row", dosage: "2 × 12", figure: { pose: "ex-row", view: "lateral" } },
          { name: "Calf raises", dosage: "2 × 12", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["2–3 weeks without symptoms", "Heart rate response appropriate and stable"]
      },
      {
        name: "Return to sport",
        timeframe: "Once specialist clears vigorous exercise",
        goals: ["Restore sport fitness and confidence"],
        precautions: ["Add intensity, then contact and competition", "Keep follow-up appointments"],
        exercises: [
          { name: "Intervals", dosage: "Start 4 × 2 minutes moderately hard, progress weekly", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Sport drills", dosage: "Non-contact first, then full training" },
          { name: "Hopping and jumping", dosage: "Low volume, build over 2–3 weeks", figure: { pose: "ex-hop", view: "lateral" } }
        ],
        progressionCriteria: ["Full training without symptoms", "Specialist sign-off"]
      }
    ]
  },

  returnToSport: {
    criteria: ["No symptoms and off activity restrictions per cardiology", "Troponin and CRP normal", "Heart function and ECG acceptable; no significant arrhythmia on monitoring and exercise test [r6]", "Shared decision documented, with an emergency plan"],
    tests: ["Exercise test", "Ambulatory rhythm monitoring", "Echocardiogram or cardiac MRI as directed"]
  },

  prognosis: "About 75% of people admitted with myocarditis have an uncomplicated course with mortality near 0%, but with acute heart failure or ventricular arrhythmia about 12% die in hospital or need transplant [r1]. Acute pericarditis is generally self-limited but recurrence is a significant risk [r2], reduced by colchicine [r7,r8].",
  prevention: [
    "Do not train hard with fever or systemic viral illness",
    "Add colchicine as prescribed after pericarditis to reduce recurrence [r7]",
    "Report chest symptoms after infection or vaccination early"
  ],
  clinicalPearls: [
    "A runner with chest pain or a sudden fall in fitness after a virus needs an ECG and troponin, not a stretching program",
    "Pain that eases leaning forward points towards the pericardium, but never excludes muscle involvement",
    "Feeling better on anti-inflammatories is not the same as healed",
    "Ask cancer patients on immunotherapy about new breathlessness, weakness or chest symptoms"
  ],
  related: ["heart-failure", "hypertrophic-cardiomyopathy", "acute-coronary-syndrome", "cardiac-surgery"],

  safety: {
    beforeTreatment: [
      "Diagnosis, current activity restriction and treating doctor's clearance",
      "Chest pain, breathlessness, palpitations, fainting or fever since last contact",
      "Heart rate, rhythm, blood pressure, temperature and saturation",
      "Latest troponin, CRP, echocardiogram and medicines (including anticoagulant)",
      "Lines, telemetry, drains or mechanical support in intensive care"
    ],
    stopCriteria: [
      "Chest pain, faintness, new palpitations or breathlessness: stop and call medical or emergency help (clinical convention; follow local policy)",
      "Fall in blood pressure, rising heart rate at rest or new irregular pulse (clinical convention; follow local policy)",
      "Fever or return of pericarditic pain during progression: pause and refer"
    ],
    precautions: [
      "No strenuous exercise or exercise testing during active myocarditis or pericarditis [r3]",
      "Infection control while the viral illness is active",
      "Emergency equipment and defibrillator access during early rehabilitation"
    ]
  },

  references: [
    { id: "r1", citation: "Ammirati E, Moslehi JJ. Diagnosis and Treatment of Acute Myocarditis: A Review. JAMA. 2023;329(13):1098-1113.", pmid: "37014337", doi: "10.1001/jama.2023.3371", type: "narrative-review", year: 2023 },
    { id: "r2", citation: "Chiabrando JG, Bonaventura A, Vecchié A, et al. Management of Acute and Recurrent Pericarditis: JACC State-of-the-Art Review. J Am Coll Cardiol. 2020;75(1):76-92.", pmid: "31918837", doi: "10.1016/j.jacc.2019.11.021", type: "narrative-review", year: 2020 },
    { id: "r3", citation: "Schulz-Menger J, Collini V, Gröschel J, et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J. 2025;46(40):3952-4041.", pmid: "40878297", doi: "10.1093/eurheartj/ehaf192", type: "clinical-practice-guideline", year: 2025 },
    { id: "r4", citation: "Drazner MH, Bozkurt B, Cooper LT, et al. 2024 ACC Expert Consensus Decision Pathway on Strategies and Criteria for the Diagnosis and Management of Myocarditis. J Am Coll Cardiol. 2025;85(4):391-431.", pmid: "39665703", doi: "10.1016/j.jacc.2024.10.080", type: "consensus-statement", year: 2025 },
    { id: "r5", citation: "Guo BQ, Li HB, Yang LQ. Incidence of myopericarditis after mRNA COVID-19 vaccination: A meta-analysis with focus on adolescents aged 12-17 years. Vaccine. 2023;41(28):4067-4080.", pmid: "37246067", doi: "10.1016/j.vaccine.2023.05.049", type: "meta-analysis", year: 2023 },
    { id: "r6", citation: "Pelliccia A, Sharma S, Gati S, et al. 2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease. Eur Heart J. 2021;42(1):17-96.", pmid: "32860412", doi: "10.1093/eurheartj/ehaa605", type: "clinical-practice-guideline", year: 2021 },
    { id: "r7", citation: "Imazio M, Brucato A, Cemin R, et al. A randomized trial of colchicine for acute pericarditis. N Engl J Med. 2013;369(16):1522-8.", pmid: "23992557", doi: "10.1056/NEJMoa1208536", type: "rct", year: 2013 },
    { id: "r8", citation: "Imazio M, Belli R, Brucato A, et al. Efficacy and safety of colchicine for treatment of multiple recurrences of pericarditis (CORP-2): a multicentre, double-blind, placebo-controlled, randomised trial. Lancet. 2014;383(9936):2232-7.", pmid: "24694983", doi: "10.1016/S0140-6736(13)62709-9", type: "rct", year: 2014 },
    { id: "r9", citation: "Rauch B, Salzwedel A, Bjarnason-Wehrens B, et al. Cardiac Rehabilitation in German Speaking Countries of Europe-Evidence-Based Guidelines from Germany, Austria and Switzerland LLKardReha-DACH-Part 1. J Clin Med. 2021;10(10):2192.", pmid: "34069561", doi: "10.3390/jcm10102192", type: "clinical-practice-guideline", year: 2021 },
    { id: "r10", citation: "Hayat A, Tuiskunen Bäck A. New European Society of Cardiology guidelines covering the spectrum of myocarditis and pericardial disease [in Swedish]. Lakartidningen. 2026;123.", pmid: "42026924", type: "narrative-review", year: 2026 }
  ],

  animation: {
    title: "Inflammation around and inside the heart",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "cough", root: { x: 0 } },
          { t: 2.0, pose: "sit-chest-clutch", root: { x: 0 } },
          { t: 2.8, pose: "sit-chest-clutch", root: { x: 0 } },
          { t: 4.2, pose: "bed-supine", root: { x: 0 } },
          { t: 5.0, pose: "bed-supine", root: { x: 0 } },
          { t: 6.4, pose: "tripod-sit", root: { x: 0 } }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [2.0, 7], at: "chest" }],
        captions: [
          { t: 0, text: "It often follows a viral illness." },
          { t: 2.0, text: "Then comes chest pain, tiredness or breathlessness." },
          { t: 4.2, text: "Pericardial pain is often worse lying flat and eases leaning forward." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "chest", captions: [{ t: 0, text: "The heart sits inside a thin protective sac." }] },
      {
        type: "closeup", label: "Heart and sac", duration: 10, scene: "heart-anterior",
        actions: [
          { t: 0, do: "hide", target: "sternum" },
          { t: 0, do: "beat", target: "leftVentricle" },
          { t: 0.2, do: "effuse", target: "pericardium", amount: 0.1, dur: 0.6 },
          { t: 0.5, do: "label", target: "pericardium", text: "Pericardium" },
          { t: 1.8, do: "inflame", target: "pericardium", amount: 1, dur: 1.5 },
          { t: 2.0, do: "label", target: "pericardium", text: "Inflamed sac" },
          { t: 4.0, do: "effuse", target: "pericardium", amount: 0.6, dur: 1.5 },
          { t: 4.2, do: "label", target: "pericardium", text: "Fluid collects" },
          { t: 5.8, do: "camera", at: "anteriorWall", zoom: 1.4, dur: 1 },
          { t: 6.0, do: "inflame", target: "leftVentricle", amount: 0.8, dur: 1.5 },
          { t: 6.2, do: "label", target: "leftVentricle", at: "apex", text: "Inflamed muscle" },
          { t: 8.2, do: "fibrillate", target: "leftVentricle" }
        ],
        captions: [
          { t: 0, text: "The pericardium lets the heart move smoothly as it beats." },
          { t: 1.8, text: "In pericarditis the layers become inflamed and rub." },
          { t: 4.0, text: "Fluid can gather; a large or rapid build-up squeezes the heart." },
          { t: 6.0, text: "In myocarditis the muscle itself is inflamed and may pump poorly." },
          { t: 8.2, text: "Inflamed muscle can set off dangerous rhythms, so hard exercise stops." }
        ]
      },
      {
        type: "micro", label: "Heart muscle", duration: 10, tissue: "myocardium",
        stages: [
          { t: 0, stage: "healthy" }, { t: 2.5, stage: "inflammation" }, { t: 5.0, stage: "scar" }, { t: 7.5, stage: "training-adaptation" }
        ],
        captions: [
          { t: 0, text: "Healthy muscle cells contract together." },
          { t: 2.5, text: "Immune cells and fluid move in, injuring some cells." },
          { t: 5.0, text: "Most inflammation settles; some people are left with scar." },
          { t: 7.5, text: "Once cleared, graded exercise rebuilds fitness." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C2" }
};
