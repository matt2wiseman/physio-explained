export default {
  id: "obstructive-sleep-apnoea",
  name: "Obstructive sleep apnoea",
  shortName: "Sleep apnoea",
  aka: ["OSA", "sleep apnea", "obstructive sleep apnoea hypopnoea syndrome", "OSAHS", "snoring and pauses in breathing", "sleep-disordered breathing"],
  region: "lungs",
  tissues: ["airway"],
  onset: "gradual",
  mechanismType: ["functional", "metabolic", "degenerative"],
  populations: ["adults with obesity", "men and postmenopausal women", "older adults", "people with heart disease, stroke or hypertension", "surgical inpatients"],
  sports: [],
  urgency: "routine",
  summary: "The upper airway repeatedly narrows or closes during sleep, causing oxygen dips, broken sleep and daytime sleepiness. Positive airway pressure is the main treatment; exercise helps as an add-on.",
  keyFacts: [
    { label: "How common", value: "About 936 million adults aged 30–69 worldwide estimated to have mild to severe OSA [r1]" },
    { label: "Key test", value: "Overnight polysomnography or home sleep apnoea testing; questionnaires only screen [r2]" },
    { label: "Main treatment", value: "Positive airway pressure, especially with excessive sleepiness [r3]" },
    { label: "Exercise", value: "Aerobic and resistance training lowered the apnoea–hypopnoea index by about 7 events an hour [r4]" },
    { label: "Safety", value: "Sleepiness raises road crash risk [r5]" }
  ],
  overview: "Obstructive sleep apnoea (OSA) is repeated collapse of the upper airway during sleep, with oxygen desaturation and disrupted sleep [r5]. People may snore, stop breathing as others watch, wake unrefreshed or doze in the day. Severity is usually given as the apnoea–hypopnoea index (AHI), the number of pauses or shallow breaths per hour of sleep.\n\nPhysiotherapists meet it in cardiac, stroke, weight management and surgical settings, often undiagnosed. They can screen and refer, deliver exercise and activity programs, support adherence to treatment and keep people safe around sedation and surgery.",

  epidemiology: {
    text: "A literature-based estimate put the number of adults aged 30–69 with mild to severe OSA (AHI 5 or more) at 936 million, and with moderate to severe OSA (AHI 15 or more) at 425 million [r1]. Obesity, male sex, age, menopause, fluid retention, enlarged tonsils and smoking are recognised risk factors [r5].",
    riskFactors: {
      intrinsic: [
        "Male sex, increasing age and menopause [r5]",
        "Small or crowded upper airway, including large tonsils [r5]",
        "Unstable breathing control, easy arousal and weak airway dilator response [r5]"
      ],
      extrinsic: [
        "Obesity (modifiable) [r5]",
        "Smoking (modifiable) [r5]",
        "Fluid retention [r5]",
        "Alcohol, sedatives and opioids before sleep (modifiable; review with the prescriber)"
      ]
    }
  },

  mechanism: {
    summary: "During sleep the muscles that hold the throat open relax. In a narrow or collapsible airway, the suction of each breath pulls the soft palate and tongue base inwards, so airflow falls or stops while the effort to breathe continues. The brain briefly arouses, the airway reopens, and the cycle repeats.",
    sequence: [
      "Sleep reduces the activity of the upper airway dilator muscles.",
      "The airway behind the soft palate or tongue narrows or closes.",
      "Breathing effort continues but little air moves; oxygen falls and carbon dioxide rises.",
      "A brief arousal restores muscle tone and the airway opens, often with a snort.",
      "Sleep resumes and the cycle repeats, sometimes many times an hour."
    ],
    variants: [
      { name: "Positional", description: "Much worse when lying on the back." },
      { name: "REM-predominant", description: "Events cluster in rapid eye movement sleep, when muscle tone is lowest." },
      { name: "Central or mixed apnoea", description: "A different problem where the drive to breathe pauses; common in heart failure and with opioids, and needs specialist assessment." },
      { name: "Obesity hypoventilation", description: "Raised daytime carbon dioxide with obesity, often with OSA; needs medical management and may need non-invasive ventilation." }
    ]
  },

  anatomy: {
    text: "The pharynx is a soft tube with no rigid support between the back of the nose and the larynx. Its size depends on the bony frame (mandible, hyoid), the soft tissue inside it (tongue, soft palate, tonsils, fat) and the dilator muscles, mainly genioglossus, which stiffen it with each breath. Lung volume also pulls on the airway and helps hold it open.",
    structures: [
      { name: "Soft palate", role: "Separates nose and mouth; a common site of collapse." },
      { name: "Tongue and genioglossus", role: "The main dilator of the airway behind the tongue." },
      { name: "Pharyngeal walls", role: "Collapsible muscular tube." },
      { name: "Mandible and hyoid", role: "Frame that sets airway space and muscle angles." },
      { name: "Diaphragm and chest wall", role: "Generate the breathing effort and lung volume." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Pathogenesis differs between people. A small airway lumen, unstable respiratory control, a low arousal threshold, small lung volume and poor dilator muscle function each contribute in different mixes [r5]. Nothing tears: the harm comes from the repeated cycle of obstruction, oxygen dips, pressure swings in the chest and arousals.\n\nOSA causes sleepiness and road crashes and probably raises blood pressure; links with heart attack, heart failure, stroke and diabetes are reported but not definitively causal [r5].",
    structures: [
      { name: "Pharynx", effect: "Narrows or closes; vibration causes snoring." },
      { name: "Soft palate and tongue base", effect: "Move backwards into the airway." },
      { name: "Cardiovascular system", effect: "Surges in sympathetic activity and blood pressure with each arousal." }
    ],
    muscles: [
      { name: "Genioglossus and other pharyngeal dilators", effect: "Lose activity at sleep onset and may not respond enough to obstruction [r5]." },
      { name: "Inspiratory muscles", effect: "Work against a closed airway." },
      { name: "Limb muscles", effect: "Fatigue and sleepiness reduce activity and exercise capacity." }
    ],
    cellular: [
      { phase: "Each event", timing: "Seconds", description: "Obstruction, falling oxygen and rising carbon dioxide until arousal." },
      { phase: "Each night", timing: "Hours", description: "Fragmented sleep with repeated sympathetic surges." },
      { phase: "Over years", timing: "Months to years", description: "Probable effect on blood pressure and possible effects on blood vessels and glucose control [r5]." }
    ],
    systems: [
      { system: "Nervous and cognitive", effect: "Sleepiness, poorer attention and mood; higher crash risk [r5]." },
      { system: "Cardiovascular", effect: "Associated with hypertension, heart disease and stroke [r5]." },
      { system: "Metabolic", effect: "Associated with diabetes and obesity [r5]." },
      { system: "Musculoskeletal", effect: "Low energy limits activity, which can feed weight gain." }
    ]
  },

  grading: {
    system: "Apnoea–hypopnoea index (events per hour of sleep) [r6]",
    grades: [
      { grade: "Mild", description: "AHI 5 to under 15." },
      { grade: "Moderate", description: "AHI 15 to under 30." },
      { grade: "Severe", description: "AHI 30 or more." }
    ]
  },

  timeframes: {
    summary: "A long-term condition. Phases describe starting treatment and building an exercise habit, not healing.",
    healing: [
      { phase: "Diagnosis", startDay: 0, endDay: 42, description: "Screening, referral and sleep testing; local waiting times vary." },
      { phase: "Starting treatment", startDay: 42, endDay: 90, description: "Fitting and troubleshooting airway pressure or an oral appliance, with follow-up [r3]." },
      { phase: "Lifestyle and exercise", startDay: 42, endDay: 365, description: "Aerobic and resistance training and weight management." }
    ],
    milestones: [
      { label: "Sleep study", day: 42, note: "Varies by service." },
      { label: "Treatment review including usage data", day: 90, note: "Follow-up of use and effect is recommended [r3]; timing is a convention." },
      { label: "Re-test after large weight change", day: 365, note: "Common practice (clinical convention)." }
    ],
    returnToSport: "Exercise can start straight away if there is no other medical limit. Driving depends on sleepiness and treatment: follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Loud habitual snoring", "Witnessed pauses, choking or gasping", "Unrefreshing sleep and daytime sleepiness or fatigue", "Morning headache, poor concentration, low mood", "Getting up at night to pass urine"],
    signs: ["Raised body mass index or large neck circumference", "Small or set-back jaw, crowded throat, large tongue or tonsils", "Raised or hard-to-control blood pressure", "Observed apnoeas or snoring on the ward"]
  },

  assessment: {
    subjective: [
      "Snoring, witnessed apnoeas, choking awakenings and who has noticed them",
      "Sleepiness while reading, sitting or driving; near misses at the wheel",
      "Heart disease, atrial fibrillation, stroke, heart failure, diabetes, opioid or sedative use",
      "Current treatment, hours of use each night and what gets in the way",
      "Activity, weight history, goals and occupation (especially driving or machinery)"
    ],
    observation: ["Body habitus, neck, jaw and mouth breathing", "Alertness during the session", "Mask marks, nasal obstruction", "Resting breathing pattern"],
    palpation: ["Neck circumference by tape at the level of the cricothyroid membrane", "Ankle oedema as a sign of fluid retention or heart failure"],
    rangeOfMotion: ["Neck, thoracic and temporomandibular movement if posture or mask fit is an issue"],
    strength: ["Lower-limb strength (sit-to-stand) as a baseline for training", "Maximal inspiratory pressure if inspiratory muscle training is considered"],
    neuro: ["New weakness, speech or swallow change suggests neurological disease and needs medical review"],
    functional: ["Six-minute walk test or cardiopulmonary exercise test", "Blood pressure, heart rate and oxygen saturation at rest and during exercise"],
    specialTests: [
      { name: "STOP-Bang questionnaire", purpose: "Screen for OSA risk", procedure: "Eight yes/no items on snoring, tiredness, observed apnoea, blood pressure, BMI, age, neck size and sex.", positive: "3 or more is the usual threshold for raised risk (clinical convention). It cannot diagnose OSA [r2].", sensitivity: "90% for moderate OSA (AHI 15 or more)", specificity: "36%", refs: ["r6", "r2"] },
      { name: "Epworth Sleepiness Scale", purpose: "Rate daytime sleepiness", procedure: "Eight everyday situations scored 0–3 for chance of dozing.", positive: "Above 10 is commonly read as excessive sleepiness (clinical convention). It is a poor screen for OSA itself.", sensitivity: "47% for moderate OSA", refs: ["r6"] },
      { name: "Polysomnography or home sleep apnoea test", purpose: "Diagnose and grade", procedure: "Overnight recording of breathing, oxygen and, for polysomnography, sleep stages.", positive: "An AHI above the diagnostic threshold. A negative or inadequate home test should be followed by polysomnography [r2].", refs: ["r2"] }
    ],
    clinicalRules: [
      { name: "When home testing is not enough", description: "Guidance recommends polysomnography rather than home testing with significant heart or lung disease, possible neuromuscular weakness, hypoventilation, chronic opioid use, previous stroke or severe insomnia [r2]." }
    ],
    outcomeMeasures: [
      { name: "Epworth Sleepiness Scale", use: "Change in sleepiness with treatment" },
      { name: "Apnoea–hypopnoea index", use: "Severity and response" },
      { name: "Airway pressure usage data", use: "Hours of use each night" },
      { name: "Six-minute walk distance or VO2peak", use: "Fitness response to training" }
    ],
    imaging: [
      { modality: "Overnight sleep study", indication: "Symptoms suggesting moderate to severe OSA [r2]", findings: "Repeated apnoeas and hypopnoeas with desaturation." },
      { modality: "Arterial or capillary blood gas", indication: "Suspected daytime hypoventilation", findings: "Raised carbon dioxide." },
      { modality: "ECG, blood pressure monitoring and bloods", indication: "Heart rhythm, hypertension and metabolic risk", findings: "Atrial fibrillation, raised blood pressure, diabetes, thyroid disease." }
    ]
  },

  differentials: [
    { name: "Insufficient sleep, shift work or insomnia", distinguishing: "Sleep diary shows short or broken sleep without witnessed apnoeas." },
    { name: "Depression, hypothyroidism or medicine side effects", distinguishing: "Fatigue without snoring or apnoeas; history and bloods." },
    { name: "Central sleep apnoea", distinguishing: "Pauses without breathing effort, often with heart failure or opioids; needs sleep study." },
    { name: "Primary snoring", distinguishing: "Snoring with a normal sleep study." },
    { name: "Nocturnal asthma, COPD or reflux", id: "copd", distinguishing: "Wheeze, cough or heartburn waking the person." },
    { name: "Narcolepsy", distinguishing: "Sudden sleep attacks, sometimes with sudden muscle weakness on emotion." }
  ],
  redFlags: [
    "Falling asleep while driving or a near miss: advise not to drive (or operate machinery) until medically reviewed, arrange urgent review and document the advice. Licensing and notification duties vary by jurisdiction and are stricter for commercial drivers.",
    "Drowsy, confused or hard to rouse, especially after sedation, opioids or surgery: activate the rapid response team (possible hypercapnia).",
    "Chest pain, new irregular pulse or new neurological signs: stop and call for emergency help.",
    "Low daytime oxygen saturation, morning confusion or ankle swelling: refer promptly for hypoventilation or heart failure."
  ],

  management: {
    principles: "Confirm the diagnosis with a sleep test, treat according to symptoms, severity and preference, and tackle weight, activity, alcohol and sleep position alongside. Exercise is an add-on, not a replacement for prescribed airway pressure.",
    medical: [
      { name: "Positive airway pressure (CPAP or auto-adjusting)", description: "Recommended for adults with OSA and excessive sleepiness, and suggested with impaired sleep-related quality of life or hypertension, with education and follow-up [r3].", evidence: "strong", recommendation: "recommended", refs: ["r3"] },
      { name: "CPAP solely to prevent cardiovascular events", description: "In 2717 people with moderate to severe OSA and cardiovascular disease, CPAP (mean use 3.3 hours a night) did not reduce events, though it improved sleepiness, mood and quality of life [r7].", evidence: "moderate", recommendation: "not-recommended", refs: ["r7"] },
      { name: "Custom mandibular advancement appliance", description: "An option for people who cannot tolerate CPAP or prefer an alternative, made and reviewed by a dentist with sleep physician follow-up [r8].", evidence: "moderate", recommendation: "consider", refs: ["r8"] },
      { name: "Tirzepatide for OSA with obesity", description: "In two 52-week trials it lowered AHI by about 20–24 events an hour more than placebo; gastrointestinal effects were common [r9].", evidence: "strong", recommendation: "consider", refs: ["r9"] },
      { name: "Upper airway or jaw surgery, weight-loss surgery, nerve stimulation", description: "For selected people after specialist assessment.", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    physio: [
      { name: "Aerobic and resistance exercise", description: "In 12 trials (526 people) exercise lowered AHI by 7.1 events an hour and sleepiness score by 2.4, and raised VO2peak; in people adherent to CPAP it improved fitness but not AHI or sleepiness [r4].", evidence: "moderate", recommendation: "recommended", refs: ["r4"] },
      { name: "Oropharyngeal (myofunctional) exercises", description: "Compared with sham, probably reduces sleepiness and may improve sleep quality and AHI in the short term; less effective for AHI than CPAP [r10].", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Positional therapy", description: "For supine-predominant OSA it improved AHI and sleepiness against no positional therapy; CPAP lowered AHI more [r11].", evidence: "limited", recommendation: "consider", refs: ["r11"] },
      { name: "Inspiratory muscle training", description: "A network meta-analysis suggested less sleepiness and better sleep quality; further high-quality work is needed [r12].", evidence: "limited", recommendation: "consider", refs: ["r12"] },
      { name: "Screening, education and adherence support", description: "Screen at-risk people, refer for testing, and troubleshoot airway pressure use with the sleep team [r3].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3"] },
      { name: "Exercise or throat exercises in place of prescribed CPAP", description: "Do not advise stopping prescribed treatment; effects of exercise are smaller and some people still need airway pressure [r10].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r10"] }
    ],
    education: [
      "Use the prescribed device whenever you sleep, including naps and hospital stays.",
      "Do not drive when sleepy, and follow licensing rules.",
      "Regular exercise helps even before the scales change.",
      "Cut back alcohol near bedtime and tell prescribers and anaesthetists you have sleep apnoea.",
      "Report a poor mask fit, leaks or dry mouth: these can usually be fixed."
    ]
  },

  rehab: {
    overview: "Build aerobic and strength capacity gradually, support treatment use and review sleepiness. Intensity is set by RPE and the talk test; people with heart disease follow their cardiac limits.",
    stages: [
      {
        name: "Baseline and safe start",
        timeframe: "Weeks 0–2",
        goals: ["Screen and refer", "Record blood pressure, activity and fitness", "Start regular walking"],
        precautions: ["Check for unstable heart disease before exercise", "No exercise on equipment when dangerously sleepy"],
        exercises: [
          { name: "Walking", dosage: "10–20 min, 5 days a week, RPE 3–4 of 10", cues: "Able to talk in full sentences", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "2 × 8–12, 2 days a week", cues: "Breathe out as you stand", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Deep breathing with lower rib expansion", dosage: "5–10 breaths, daily", cues: "Slow, through the nose", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Exercise tolerated with stable blood pressure and symptoms", "Diagnostic pathway under way"]
      },
      {
        name: "Build aerobic and strength",
        timeframe: "Weeks 3–12",
        goals: ["Reach about 150 min moderate activity a week", "Twice-weekly resistance training"],
        precautions: ["Adjust for joint pain and body size: seated or water options"],
        exercises: [
          { name: "Static cycling or treadmill", dosage: "30–40 min, 3–5 days a week, RPE 4–6", cues: "Add 5 min a week", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Lower-limb resistance", dosage: "2–3 × 8–12 at moderate to hard effort, 2 days a week", cues: "No breath holding", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Upper-limb and trunk resistance", dosage: "2–3 × 8–12, 2 days a week", cues: "Controlled tempo", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Tongue and soft palate exercises", dosage: "A few minutes, several times a day, as taught by a trained clinician", cues: "Press tongue to palate; say vowels strongly" }
        ],
        progressionCriteria: ["150 minutes a week achieved for 2 weeks", "Using prescribed device consistently", "Sleepiness not worsening"]
      },
      {
        name: "Consolidate",
        timeframe: "Months 3–6",
        goals: ["Improve fitness and body composition", "Problem-solve barriers"],
        precautions: ["Review if symptoms return"],
        exercises: [
          { name: "Interval walking or cycling", dosage: "4–6 × 2–4 min hard (RPE 6–7) with equal easy, 2 days a week", cues: "Only if medically cleared" },
          { name: "Progressive strength", dosage: "3 × 8–10, 2–3 days a week", cues: "Increase load when the top set feels manageable", figure: { pose: "ex-rdl", view: "lateral", props: ["dumbbell"] } },
          { name: "Inspiratory muscle training", dosage: "30 breaths once or twice daily at a clinician-set load (clinical convention)", cues: "Full, quick breath in through the trainer", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Fitness improved from baseline", "Independent weekly plan"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Keep activity and treatment use going"],
        precautions: ["Re-assess after major weight change or new heart or brain disease"],
        exercises: [
          { name: "Preferred aerobic activity", dosage: "150–300 min moderate a week", cues: "Choose what you enjoy" },
          { name: "Strength maintenance", dosage: "2 days a week", cues: "Whole body" },
          { name: "Sitting breaks", dosage: "Stand or walk 2–3 min every hour", cues: "Helps with leg fluid" }
        ],
        progressionCriteria: ["Knows when to seek review", "Has follow-up with the sleep service"]
      }
    ]
  },

  safety: {
    beforeTreatment: [
      "Check diagnosis, prescribed airway pressure or appliance, and whether it is with the person in hospital (clinical convention; follow local policy).",
      "Check blood pressure, heart rate and rhythm, oxygen saturation and any cardiac limits on exercise.",
      "Ask about sleepiness today and recent sedatives or opioids; check level of consciousness on the ward.",
      "Screen for diabetes, joint and balance problems before choosing equipment."
    ],
    stopCriteria: [
      "Chest pain, fainting, new arrhythmia or marked breathlessness: stop and activate emergency help (clinical convention; follow local policy).",
      "Drowsiness or confusion that is new or worsening: stop, keep the person sitting up and call the rapid response team.",
      "Oxygen saturation or blood pressure outside the limits set for the person (clinical convention; follow local policy)."
    ],
    precautions: [
      "Treat OSA, diagnosed or suspected, as a higher risk for complications with general or neuraxial anaesthesia and sedation; make sure the surgical and anaesthetic teams know before any procedure [r13].",
      "Opioids, sedatives and sleeping tablets can worsen airway obstruction and breathing during sleep; watch for drowsiness and remember that oxygen can keep SpO2 normal while carbon dioxide rises (clinical convention; follow local policy).",
      "After surgery or sedation, keep the head up and use the person's airway pressure device when asleep if the team agrees (clinical convention; follow local policy).",
      "Do not fit or continue airway pressure without medical advice after recent skull base, facial, sinus, upper airway or upper gut surgery, facial trauma, vomiting, reduced consciousness or an undrained pneumothorax (clinical convention; follow local policy).",
      "Very sleepy people should not use a treadmill unsupervised or drive home after a session.",
      "Inspiratory muscle training needs clearance with pneumothorax history, recent thoracic or abdominal surgery or unstable heart disease (clinical convention)."
    ]
  },

  returnToSport: {
    criteria: ["Sleepiness controlled enough for safe participation", "Heart and blood pressure cleared for the intensity", "Treatment used consistently"],
    tests: ["Epworth score", "Six-minute walk or graded exercise test"]
  },
  prognosis: "Symptoms usually improve with treatment that is used [r3]. Adherence to CPAP is about 60–70% [r5]. Exercise gives a modest fall in AHI [r4]. CPAP improved sleepiness and quality of life but did not prevent cardiovascular events in a large trial with low average use [r7].",
  prevention: ["Healthy body weight and regular activity.", "Limit alcohol and review sedating medicines.", "Stop smoking.", "Screen high-risk groups and before major surgery."],
  clinicalPearls: [
    "Ask the bed partner: they often give the clearest history.",
    "Stroke, heart failure and atrial fibrillation patients are worth screening.",
    "A STOP-Bang score raises or lowers suspicion; it does not diagnose [r2].",
    "In hospital, a CPAP machine left at home is a safety problem: arrange one."
  ],
  related: ["heart-failure", "atrial-fibrillation", "hypertension", "copd"],

  references: [
    { id: "r1", citation: "Benjafield AV, Ayas NT, Eastwood PR, et al. Estimation of the global prevalence and burden of obstructive sleep apnoea: a literature-based analysis. Lancet Respir Med. 2019;7(8):687-698.", pmid: "31300334", doi: "10.1016/S2213-2600(19)30198-5", type: "systematic-review", year: 2019 },
    { id: "r2", citation: "Kapur VK, Auckley DH, Chowdhuri S, et al. Clinical Practice Guideline for Diagnostic Testing for Adult Obstructive Sleep Apnea: An American Academy of Sleep Medicine Clinical Practice Guideline. J Clin Sleep Med. 2017;13(3):479-504.", pmid: "28162150", doi: "10.5664/jcsm.6506", type: "clinical-practice-guideline", year: 2017 },
    { id: "r3", citation: "Patil SP, Ayappa IA, Caples SM, et al. Treatment of Adult Obstructive Sleep Apnea with Positive Airway Pressure: An American Academy of Sleep Medicine Clinical Practice Guideline. J Clin Sleep Med. 2019;15(2):335-343.", pmid: "30736887", doi: "10.5664/jcsm.7640", type: "clinical-practice-guideline", year: 2019 },
    { id: "r4", citation: "Lin CF, Ho NH, Hsu WL, et al. Effects of aerobic exercise and resistance training on obstructive sleep apnea: a systematic review and meta-analysis. J Clin Sleep Med. 2024;20(11):1839-1849.", pmid: "39150699", doi: "10.5664/jcsm.11310", type: "meta-analysis", year: 2024 },
    { id: "r5", citation: "Jordan AS, McSharry DG, Malhotra A. Adult obstructive sleep apnoea. Lancet. 2014;383(9918):736-47.", pmid: "23910433", doi: "10.1016/S0140-6736(13)60734-5", type: "narrative-review", year: 2014 },
    { id: "r6", citation: "Chiu HY, Chen PY, Chuang LP, et al. Diagnostic accuracy of the Berlin questionnaire, STOP-BANG, STOP, and Epworth sleepiness scale in detecting obstructive sleep apnea: A bivariate meta-analysis. Sleep Med Rev. 2017;36:57-70.", pmid: "27919588", doi: "10.1016/j.smrv.2016.10.004", type: "meta-analysis", year: 2017 },
    { id: "r7", citation: "McEvoy RD, Antic NA, Heeley E, et al. CPAP for Prevention of Cardiovascular Events in Obstructive Sleep Apnea. N Engl J Med. 2016;375(10):919-31.", pmid: "27571048", doi: "10.1056/NEJMoa1606599", type: "rct", year: 2016 },
    { id: "r8", citation: "Ramar K, Dort LC, Katz SG, et al. Clinical Practice Guideline for the Treatment of Obstructive Sleep Apnea and Snoring with Oral Appliance Therapy: An Update for 2015. J Clin Sleep Med. 2015;11(7):773-827.", pmid: "26094920", doi: "10.5664/jcsm.4858", type: "clinical-practice-guideline", year: 2015 },
    { id: "r9", citation: "Malhotra A, Grunstein RR, Fietze I, et al. Tirzepatide for the Treatment of Obstructive Sleep Apnea and Obesity. N Engl J Med. 2024;391(13):1193-1205.", pmid: "38912654", doi: "10.1056/NEJMoa2404881", type: "rct", year: 2024 },
    { id: "r10", citation: "Rueda JR, Mugueta-Aguinaga I, Vilaró J, et al. Myofunctional therapy (oropharyngeal exercises) for obstructive sleep apnoea. Cochrane Database Syst Rev. 2020;11(11):CD013449.", pmid: "33141943", doi: "10.1002/14651858.CD013449.pub2", type: "systematic-review", year: 2020 },
    { id: "r11", citation: "Srijithesh PR, Aghoram R, Goel A, et al. Positional therapy for obstructive sleep apnoea. Cochrane Database Syst Rev. 2019;5(5):CD010990.", pmid: "31041813", doi: "10.1002/14651858.CD010990.pub2", type: "systematic-review", year: 2019 },
    { id: "r12", citation: "Castellanos MFI, da Costa JL, Oliveira LM, et al. Comparative effectiveness of CPAP and isolated or combined non-invasive therapies for obstructive sleep apnea: A network meta-analysis. Sleep Med. 2026;141:108795.", pmid: "41679243", doi: "10.1016/j.sleep.2026.108795", type: "meta-analysis", year: 2026 },
    { id: "r13", citation: "Chung F, Memtsoudis SG, Ramachandran SK, et al. Society of Anesthesia and Sleep Medicine Guidelines on Preoperative Screening and Assessment of Adult Patients With Obstructive Sleep Apnea. Anesth Analg. 2016;123(2):452-73.", pmid: "27442772", doi: "10.1213/ANE.0000000000001416", type: "clinical-practice-guideline", year: 2016 }
  ],

  animation: {
    title: "How obstructive sleep apnoea interrupts breathing",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "bed-supine" },
          { t: 3, pose: "bed-supine" },
          { t: 4.5, pose: "bed-semi" },
          { t: 6, pose: "bed-supine" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [1.5, 4], at: "neck" }],
        captions: [
          { t: 0, text: "Asleep on the back, the person snores loudly." },
          { t: 2, text: "Snoring stops: the chest still works but little air moves." },
          { t: 4, text: "A snort and a brief wake-up restart breathing, then it repeats." }
        ]
      },
      { type: "zoom", label: "Zoom to throat", duration: 1.5, to: "neck", captions: [{ t: 0, text: "The problem is in the soft part of the throat." }] },
      {
        type: "closeup", label: "Upper airway", duration: 9, scene: "upper-airway",
        actions: [
          { t: 0, do: "camera", at: "retropalatal", zoom: 1.7, dur: 1 },
          { t: 0.3, do: "label", target: "pharynx", at: "tongueBase", text: "Airway" },
          { t: 2, do: "label", target: "tongue", text: "Tongue relaxes back" },
          { t: 2, do: "label", target: "softPalate", text: "Soft palate" },
          { t: 2.6, do: "collapse", target: "pharynx", at: "retropalatal", amount: 0.9, dur: 1.6 },
          { t: 3.8, do: "label", target: "pharynx", at: "retropalatal", text: "Airway closes" },
          { t: 7, do: "reset", target: "pharynx" },
          { t: 7.3, do: "label", target: "pharynx", at: "tongueBase", text: "Airway opens" }
        ],
        captions: [
          { t: 0, text: "Awake, throat muscles hold the airway open." },
          { t: 2, text: "In sleep they relax, and the tongue and soft palate sink back." },
          { t: 3.5, text: "The airway narrows or closes and oxygen levels fall." },
          { t: 7, text: "A brief arousal restores muscle tone and the airway opens." }
        ]
      },
      {
        type: "micro", label: "Blood vessels", duration: 7, tissue: "artery",
        stages: [{ t: 0, stage: "healthy" }, { t: 2.5, stage: "endothelial-injury" }, { t: 5, stage: "fatty-streak" }],
        captions: [
          { t: 0, text: "Each arousal brings a surge in blood pressure." },
          { t: 2.5, text: "Over years the surges and oxygen dips may strain artery linings." },
          { t: 5, text: "The link with artery disease is reported but not proven to be causal." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "C6" }
};
