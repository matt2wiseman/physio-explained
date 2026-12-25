export default {
  id: "me-cfs",
  name: "Myalgic encephalomyelitis/chronic fatigue syndrome (ME/CFS)",
  shortName: "ME/CFS",
  aka: ["ME", "CFS", "chronic fatigue syndrome", "myalgic encephalomyelitis", "ME/CFS", "post-viral fatigue syndrome"],
  region: "medical",
  tissues: ["multiple"],
  onset: "acute-or-gradual",
  mechanismType: ["infective", "insidious"],
  populations: ["adults, more often women", "adolescents and children", "people after an infection", "housebound and bedbound people with severe disease"],
  sports: [],
  urgency: "routine",
  summary: "A long-term, multi-system illness in which activity can trigger a delayed flare (post-exertional malaise). Care centres on pacing within limits; fixed, graded exercise is advised against by NICE (2021).",
  keyFacts: [
    { label: "Hallmark", value: "Post-exertional malaise (PEM): worsening symptoms and function after even small physical, cognitive or emotional effort [r4]" },
    { label: "Exercise", value: "NICE (2021) advises against graded exercise therapy; this is disputed by some researchers [r1,r8]. Manage energy and avoid PEM" },
    { label: "Prevalence", value: "Pooled prevalence about 0.68% (95% CI 0.48–0.97), higher in women; estimates vary widely with case definition [r3]" },
    { label: "Severity", value: "About a quarter of people are estimated to be homebound or bedbound (reported in a review) [r4]" },
    { label: "Key test", value: "No diagnostic biomarker; diagnosis is clinical, after other causes are excluded [r4]" }
  ],
  overview: "ME/CFS causes profound fatigue, unrefreshing sleep, cognitive difficulty, orthostatic intolerance, pain and sensory sensitivity, with substantial loss of function [r4]. The hallmark is **post-exertional malaise (PEM)**: a worsening that follows effort the person previously tolerated [r4].\n\nSeverity ranges from people who work with adjustments to people who are bedbound and need total care [r4]. The cause is unknown and there is no confirmed cure.\n\nExercise advice is contested. NICE (2021) recommends against graded exercise therapy (GET) and supports energy management; some researchers argue the guideline misread the trial evidence [r8], while NICE authors and others dispute that criticism [r14,r9]. This page follows the cautious position and states the disagreement openly.",
  epidemiology: {
    text: "A meta-analysis of 45 articles found a prevalence of 0.68% (95% CI 0.48–0.97) in meta-analysis, with higher rates in women than men and large differences between case definitions and diagnostic methods [r3].",
    riskFactors: {
      intrinsic: ["Female sex [r3]", "Possible genetic and immune susceptibility (not established)"],
      extrinsic: ["A preceding infection is commonly reported (association, not proof of cause)", "Other stressors reported around onset (weak evidence)"]
    }
  },
  mechanism: {
    summary: "The illness often follows an infection, or comes on gradually. Its cause is unclear; neurological, autonomic, immune and energy-metabolism differences have been reported [r4].",
    sequence: [
      "An infection or other trigger, or a slow onset with no clear trigger.",
      "Fatigue and other symptoms persist instead of resolving.",
      "Physical, mental, emotional, sensory or upright stress exceeds current limits.",
      "Post-exertional malaise follows, sometimes delayed by hours or a day or more.",
      "Repeated overexertion can lead to setbacks and lower function."
    ],
    variants: [
      { name: "Mild", description: "Self-caring and mobile; may work or study with adjustments [r4]." },
      { name: "Moderate", description: "Reduced mobility and activity, frequent rest; usually not working [r4]." },
      { name: "Severe", description: "Mostly homebound; limited self-care; may need a wheelchair [r4]." },
      { name: "Very severe", description: "Bedbound, often extreme sensory sensitivity, may need total care [r4]." }
    ]
  },
  anatomy: {
    text: "No single organ explains ME/CFS. The autonomic nervous system, which adjusts blood vessel tone and heart rate on standing, is of particular interest to physiotherapists, as are the brain, immune system and muscle energy use [r4].",
    structures: [
      { name: "Brain", role: "Attention, memory, sensory processing and sleep regulation" },
      { name: "Autonomic nervous system", role: "Adjusts heart rate and vessel tone with posture" },
      { name: "Cerebral blood vessels", role: "Keep brain blood flow steady when upright" },
      { name: "Skeletal muscle", role: "Uses energy during activity" },
      { name: "Immune system", role: "Responds to infection" }
    ]
  },
  pathophysiology: {
    tissueDamage: "No characteristic tissue damage has been established. During head-up tilt, a Doppler study of 429 people with ME/CFS found cerebral blood flow fell by 26% overall, against 7% in 44 healthy controls, including in many without abnormal heart rate or blood pressure responses [r12]. Recovery after tilt was slower in more severe illness [r13]. These are single-centre findings and need independent confirmation.\n\nOn repeated (two-day) cardiopulmonary exercise testing, people with ME/CFS tend to perform worse on day two while controls improve [r11]. The test itself can trigger PEM, so it is not a routine physiotherapy measure.",
    structures: [
      { name: "Autonomic control", effect: "Orthostatic intolerance, including postural tachycardia in some [r12]" },
      { name: "Brain function", effect: "Slowed thinking, memory and concentration problems [r4]" },
      { name: "Sleep", effect: "Unrefreshing and disrupted [r4]" }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Weakness and fatigability; prolonged bed rest adds wasting and contracture risk [r4]" },
      { name: "Recovery after effort", effect: "Symptoms worsen rather than the usual training response [r4,r11]" }
    ],
    cellular: [
      { phase: "Trigger", timing: "Onset", description: "Often infection-related; mechanism unproven." },
      { phase: "Dysregulation", timing: "Ongoing", description: "Reported immune, autonomic and energy-metabolism differences [r4]." },
      { phase: "Post-exertional flare", timing: "Hours to days after effort", description: "Symptoms and function worsen [r4]." }
    ],
    systems: [
      { system: "Nervous and autonomic", effect: "Orthostatic intolerance, sensory hypersensitivity, pain [r4]" },
      { system: "Immune", effect: "Differences reported; no diagnostic marker" },
      { system: "Gastrointestinal", effect: "Nausea, early satiety and food intolerance, sometimes severe [r4]" },
      { system: "Musculoskeletal", effect: "Deconditioning, pressure injury and osteoporosis risk when bedbound [r4]" },
      { system: "Psychosocial", effect: "Isolation, disbelief and loss of roles; ME/CFS is not a mental illness, though low mood can coexist [r4]" }
    ]
  },
  grading: {
    system: "Severity by functional level",
    grades: [
      { grade: "Mild", description: "Mobile and self-caring; reduced activity [r4]" },
      { grade: "Moderate", description: "Restricted activities of daily living; frequent rest [r4]" },
      { grade: "Severe", description: "Mostly homebound [r4]" },
      { grade: "Very severe", description: "Bedbound; may need total care [r4]" }
    ]
  },
  timeframes: {
    summary: "No predictable healing course. The phases below describe a rehabilitation and support course, not recovery; progress is set by stability, not dates.",
    healing: [
      { phase: "Recognise and protect", startDay: 0, endDay: 42, description: "Confirm diagnosis, learn PEM, stop pushing through." },
      { phase: "Find the baseline", startDay: 14, endDay: 90, description: "Activity and symptom diary; set an energy envelope." },
      { phase: "Stabilise", startDay: 60, endDay: 365, description: "Fewer flares; consider small changes only if stable." },
      { phase: "Long-term management", startDay: 180, endDay: 1095, description: "Review, adapt and support participation." }
    ],
    milestones: [
      { label: "PEM education and safety plan", day: 14 },
      { label: "Baseline and energy envelope agreed", day: 90, note: "Clinical convention" },
      { label: "Review of goals, aids and support", day: 180, note: "Clinical convention" }
    ],
    returnToSport: "No fixed timeline and recovery should not be promised; a review notes recovery is uncommon [r4]. Goals are stability, participation and quality of life."
  },
  clinicalPresentation: {
    symptoms: ["Disabling fatigue not relieved by rest", "Post-exertional malaise", "Unrefreshing sleep", "Cognitive difficulty ('brain fog')", "Dizziness, palpitations or faintness upright", "Pain and sensory sensitivities"],
    signs: ["Often few physical findings", "Posture intolerance: needs to sit or lie during the visit", "Heart rate rise or blood pressure fall on standing in some", "Deconditioning and reduced function in long-standing disease"]
  },
  assessment: {
    subjective: [
      "Ask about PEM: what triggers it, delay, duration, how long to recover",
      "Activity over a typical and a bad day; sleep; cognitive and sensory tolerance",
      "Orthostatic symptoms: dizziness, faintness, palpitations, needing to lie down",
      "Screen for other causes: weight loss, fever, sleep apnoea, low mood, inflammatory, endocrine, neurological or cardiac features",
      "What the person wants help with, and previous experiences of exercise programmes"
    ],
    observation: ["Effort needed to speak, sit or move during the visit", "Sensitivity to light, noise or touch", "Positioning, skin and posture in bed", "Aids in use and home layout"],
    palpation: ["Gentle, consented palpation for pain; skip if touch provokes symptoms", "Calf swelling or tenderness (screen for DVT in immobile people)"],
    rangeOfMotion: ["Functional range only; avoid sustained testing that causes PEM", "Watch for early contracture and joint hypermobility"],
    strength: ["Prefer observed function over maximal testing", "Single effort grip or chair stand only if tolerated"],
    neuro: ["Screen for focal neurological signs, which are not expected and need medical review"],
    functional: ["Activity and symptom diary", "Activities of daily living and mobility interview [r4]", "Brief standing observation with heart rate and blood pressure, stopping early if symptomatic"],
    specialTests: [
      { name: "Active standing observation", purpose: "Orthostatic intolerance", procedure: "Record heart rate, blood pressure and symptoms lying, then standing; sit or lie at once if unwell. Standing can itself trigger PEM: do not do it in severe or very severe disease or without consent.", positive: "Symptoms with heart rate rise or blood pressure fall; local thresholds apply.", refs: [] },
      { name: "PEM history and diary", purpose: "Identify post-exertional malaise and triggers", procedure: "Record activity, rest and symptoms over one to two weeks.", positive: "Delayed, disproportionate worsening after activity [r4].", refs: ["r4"] }
    ],
    clinicalRules: [
      { name: "Diagnostic criteria", description: "A diagnosis needs the hallmark symptoms, including PEM, and exclusion of other causes; published criteria include the 2015 US National Academy of Medicine set [r2]. Duration requirements differ between guidelines, so use the local one." }
    ],
    outcomeMeasures: [
      { name: "Activity and symptom diary", use: "Monitor envelope and flares" },
      { name: "SF-36 physical function", use: "Function, as used in trials [r6]" },
      { name: "Chalder Fatigue Scale", use: "Used in trials [r6]; does not measure PEM" }
    ],
    imaging: [
      { modality: "Bloods", indication: "Exclude other causes", findings: "Usually unremarkable; abnormal results point elsewhere" },
      { modality: "Tilt or standing test", indication: "Orthostatic symptoms", findings: "Postural tachycardia or hypotension in some [r12]" },
      { modality: "Sleep study, ECG, imaging", indication: "When history suggests another condition", findings: "Excludes sleep apnoea, cardiac or neurological disease" }
    ]
  },
  differentials: [
    { name: "Long COVID", distinguishing: "Follows COVID-19; may share PEM and needs the same caution." },
    { name: "Postural tachycardia syndrome", distinguishing: "Can coexist; symptoms mainly upright [r4]." },
    { name: "Depression", distinguishing: "Loss of interest and mood change dominate; lacks typical PEM. Can coexist." },
    { name: "Cancer-related fatigue", id: "cancer-related-fatigue", distinguishing: "Cancer or treatment history." },
    { name: "Heart failure", id: "heart-failure", distinguishing: "Breathlessness, oedema, abnormal cardiac tests." },
    { name: "Type 2 diabetes", id: "type-2-diabetes", distinguishing: "Raised glucose tests." },
    { name: "Inflammatory, endocrine, neurological or sleep disorders", distinguishing: "Specific signs or abnormal tests." }
  ],
  redFlags: [
    "Unexplained weight loss, fever, night sweats, lymph node enlargement or new focal weakness: medical review before accepting the diagnosis.",
    "Chest pain, syncope, breathlessness at rest or calf swelling: urgent assessment; call an ambulance if acute.",
    "Unable to eat, drink or swallow safely, or pressure injury, in severe disease: urgent medical and dietetic review; tube feeding may be needed [r4].",
    "A new or changed symptom: do not assume it is ME/CFS; arrange medical review [r4].",
    "Suicidal thoughts: ask directly, stay with the person and get urgent help; risk can be raised [r4]."
  ],
  management: {
    principles: "Believe the person, identify PEM, and plan activity inside current limits with shared decisions. Do not prescribe fixed incremental exercise [r1,r9]. Start this advice as soon as ME/CFS is suspected; do not wait for a confirmed diagnosis [r4]. Say plainly that the evidence is disputed and that no treatment reliably cures ME/CFS. Treat coexisting problems (sleep, pain, orthostatic intolerance).",
    medical: [
      { name: "Diagnosis and exclusion of other conditions", description: "Full history, examination and basic tests.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Symptom management (sleep, pain, nausea)", description: "Start medicines at low doses because of sensitivity [r4]; no drug cures ME/CFS.", evidence: "very-limited", recommendation: "consider", refs: ["r4"] },
      { name: "Orthostatic intolerance care", description: "Fluids, salt where medically safe, compression and medicines; needs medical review for blood pressure, heart or kidney disease.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Cognitive behavioural therapy", description: "NICE supports it only to manage symptoms and reduce distress, not to cure [r8].", evidence: "conflicting", recommendation: "consider", refs: ["r1", "r8", "r7"] }
    ],
    physio: [
      { name: "Energy management (pacing)", description: "Plan activity and rest to stay within the energy envelope and avoid PEM. Supported by NICE, but trial evidence is mixed: a scoping review of 17 studies judged it insufficient to inform practice [r10].", evidence: "limited", recommendation: "recommended", refs: ["r1", "r10", "r4"] },
      { name: "Graded exercise therapy as fixed incremental increases", description: "Not to be used under NICE 2021, including other programmes built on fixed incremental increases [r1,r9]. The controversy: a Cochrane review (8 trials, 1518 people, older case definitions) found exercise probably reduces fatigue at end of treatment, with uncertain harms (searches end in 2014 and a planned update was discontinued) [r5]; PACE reported moderate benefit [r6]; a protocol-based reanalysis found the gains did not significantly beat control after correcting for multiple comparisons [r7]; critics of NICE say graded therapy was symptom-dependent, not fixed [r8], which NICE authors and others dispute [r14,r9].", evidence: "conflicting", recommendation: "not-recommended", refs: ["r1", "r5", "r6", "r7", "r8", "r9", "r14"] },
      { name: "Gentle, individualised movement and flexibility", description: "Only if the person wants it and it does not trigger PEM; used to reduce effects of inactivity [r4].", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Positioning, pressure care, aids and transfers in severe disease", description: "Wheelchair, shower stool, bed aids, caregiver training; even passive movements can trigger PEM [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Orthostatic strategies", description: "Slow position changes, recline, counter-pressure moves, compression if medically suitable.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Maximal or two-day exercise testing for routine care", description: "Can provoke PEM; keep it to specialist or research settings.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Feeding, hydration and swallowing in severe disease (medical, dietitian, speech pathology)", description: "Oral intake is tried first, but tube feeding or intravenous fluids may be needed; difficulty eating should not be assumed to be an eating disorder or neglect [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] }
    ],
    education: [
      "PEM is real and delayed: plan for it, not through it.",
      "Stop before you are exhausted; rest is part of the plan.",
      "Count thinking, noise, emotion and sitting upright as effort too.",
      "Doing less for a while is not failure.",
      "Ask for adjustments at school or work."
    ]
  },
  rehab: {
    overview: "This is self-management, not a training ladder. Move between stages only when symptoms are stable, and step back after any flare. All dosages are individual, clinical conventions, and not trial-tested; heart rate limits or wearables are an optional aid, not a validated safety line.",
    stages: [
      {
        name: "Protect and understand (including severe disease)",
        timeframe: "From diagnosis",
        goals: ["Fewer flares", "Safe basic care", "Prevent pressure injury and contracture where possible"],
        precautions: ["No set increases", "Skip anything that provokes PEM or sensory overload", "Low light and noise for severe disease"],
        exercises: [
          { name: "Rest positions and gentle breathing", dosage: "A few quiet breaths as tolerated", cues: "No effort or breath-holds", figure: { pose: "lie-supine" } },
          { name: "Ankle pumps", dosage: "A few repetitions, only if tolerated", figure: { pose: "ex-bed-ankle-pump" } },
          { name: "Rolling and repositioning with help", dosage: "On the care schedule, as tolerated", figure: { pose: "ex-bed-roll" } }
        ],
        progressionCriteria: ["Symptom diary understood", "No new flare from daily care over the agreed period"]
      },
      {
        name: "Set the baseline",
        timeframe: "Weeks, at the person's pace",
        goals: ["Define an energy envelope", "Break tasks into parts", "Plan rest before and after effort"],
        precautions: ["Baseline is the level that does not cause PEM, not the best day"],
        exercises: [
          { name: "Planned sit-and-rest breaks", dosage: "Before symptoms rise", figure: { pose: "sit" } },
          { name: "Sit-to-stand for daily function", dosage: "Only as part of daily tasks", figure: { pose: "ex-sit-to-stand" } },
          { name: "Supine stretches", dosage: "Short, comfortable range if wanted", figure: { pose: "ex-knee-to-chest" } }
        ],
        progressionCriteria: ["Stable symptoms for a sustained period agreed with the person", "PEM episodes less frequent or predictable"]
      },
      {
        name: "Expand participation carefully",
        timeframe: "Only when stable",
        goals: ["Do more of what matters to the person", "Keep flares rare"],
        precautions: ["Change one thing at a time, small, and reversible; return to baseline at the first sign of PEM"],
        exercises: [
          { name: "Short walk or wheelchair outing", dosage: "Start well below the envelope", cues: "Stop while still comfortable", figure: { pose: "walk-heel-strike" } },
          { name: "Light floor or bed-based strength", dosage: "A few repetitions, if desired", figure: { pose: "ex-bird-dog" } },
          { name: "Lying leg movements", dosage: "A few repetitions, lying down if upright time is limited", figure: { pose: "ex-heel-slide" } }
        ],
        progressionCriteria: ["No PEM in the following days", "Person chooses to continue"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Review aids, work and study adjustments", "Plan for setbacks"],
        precautions: ["Infections, stress or travel may lower limits"],
        exercises: [
          { name: "Daily energy planning", dosage: "Priorities and rests written down", figure: { pose: "sit-desk" } },
          { name: "Comfortable mobility", dosage: "Within limits", figure: { pose: "ex-cat-camel" } },
          { name: "Planned lying rest after effort", dosage: "Before symptoms build", figure: { pose: "lie-supine" } }
        ],
        progressionCriteria: ["Has a flare plan", "Knows when to seek medical review"]
      }
    ]
  },
  returnToSport: {
    criteria: ["Stable symptoms without PEM from everyday life before any added activity", "Adjusted, phased return to study or work led by the person", "Driving only when attention and reaction are safe; follow local licensing rules"],
    tests: []
  },
  prognosis: "The course varies and relapses occur. A review of severe disease notes recovery is not common and people can be ill for years [r4]. Outlook data are weak, so avoid promises.",
  prevention: ["No proven way to prevent ME/CFS", "Preventing relapses: pacing, rest during infections, planned recovery after unavoidable effort"],
  clinicalPearls: [
    "Ask how the person felt a day or two later, not just at the end of the visit.",
    "A good day is not a reason to double activity.",
    "Upright posture itself costs energy; treat lying down as a legitimate assessment position.",
    "Deconditioning can coexist, but it does not explain the illness [r4].",
    "Home or video visits can spare the energy cost of travel."
  ],
  related: ["cancer-related-fatigue", "type-2-diabetes", "heart-failure"],
  safety: {
    beforeTreatment: [
      "Ask about PEM since the last contact and how today compares with usual; shorten or defer if flaring (clinical convention).",
      "Screen orthostatic symptoms and have a place to lie down; check heart rate and blood pressure when indicated (clinical convention; follow local policy).",
      "In severe disease, ask the person or carer beforehand about light, noise, touch, smell and timing, and how they communicate; keep the room dim and quiet and the visit short [r4].",
      "Ask about sensory triggers, swallowing, pain and mood including suicidal thoughts [r4].",
      "Confirm other causes have been considered and red flags checked; check falls, pressure areas and DVT risk in immobile people."
    ],
    stopCriteria: [
      "Early signs of the person's own flare (for example fogginess, sore throat, heaviness, sensory overload): stop and rest (clinical convention).",
      "Dizziness, near-fainting or marked palpitations upright: lie down and reassess (clinical convention; follow local policy).",
      "Chest pain, syncope, new neurological signs or breathlessness at rest: stop and call an ambulance or rapid response team (clinical convention; follow local policy)."
    ],
    precautions: [
      "Do not prescribe fixed incremental or push-through exercise [r1,r9].",
      "Do not insist on sitting or standing: some people can only be assessed and treated lying flat, and upright effort can trigger PEM [r4].",
      "On hospital admission, ask staff for a low-sensory environment and as few tests and visitors as is safe [r4].",
      "Passive movements and touch can trigger PEM in severe disease; ask first [r4].",
      "Do not test to maximum or repeat exercise testing for routine care (clinical convention).",
      "Take care with fluid or salt advice in heart, kidney or blood pressure disease (clinical convention)."
    ]
  },
  references: [
    { id: "r1", citation: "National Institute for Health and Care Excellence. Myalgic encephalomyelitis (or encephalopathy)/chronic fatigue syndrome: diagnosis and management. NICE guideline NG206. London: NICE; 2021.", url: "https://www.nice.org.uk/guidance/ng206", type: "clinical-practice-guideline", year: 2021 },
    { id: "r2", citation: "Clayton EW. Beyond myalgic encephalomyelitis/chronic fatigue syndrome: an IOM report on redefining an illness. JAMA. 2015;313(11):1101-2.", pmid: "25668027", doi: "10.1001/jama.2015.1346", type: "other", year: 2015 },
    { id: "r3", citation: "Lim EJ, Ahn YC, Jang ES, et al. Systematic review and meta-analysis of the prevalence of chronic fatigue syndrome/myalgic encephalomyelitis (CFS/ME). J Transl Med. 2020;18(1):100.", pmid: "32093722", doi: "10.1186/s12967-020-02269-0", type: "meta-analysis", year: 2020 },
    { id: "r4", citation: "Montoya JG, Dowell TG, Mooney AE, et al. Caring for the Patient with Severe or Very Severe Myalgic Encephalomyelitis/Chronic Fatigue Syndrome. Healthcare (Basel). 2021;9(10):1331.", pmid: "34683011", doi: "10.3390/healthcare9101331", type: "narrative-review", year: 2021 },
    { id: "r5", citation: "Larun L, Brurberg KG, Odgaard-Jensen J, et al. Exercise therapy for chronic fatigue syndrome. Cochrane Database Syst Rev. 2024;12(12):CD003200.", pmid: "39697147", doi: "10.1002/14651858.CD003200.pub9", type: "systematic-review", year: 2024 },
    { id: "r6", citation: "White PD, Goldsmith KA, Johnson AL, et al. Comparison of adaptive pacing therapy, cognitive behaviour therapy, graded exercise therapy, and specialist medical care for chronic fatigue syndrome (PACE): a randomised trial. Lancet. 2011;377(9768):823-36.", pmid: "21334061", doi: "10.1016/S0140-6736(11)60096-2", type: "rct", year: 2011 },
    { id: "r7", citation: "Wilshire CE, Kindlon T, Courtney R, et al. Rethinking the treatment of chronic fatigue syndrome-a reanalysis and evaluation of findings from a recent major trial of graded exercise and CBT. BMC Psychol. 2018;6(1):6.", pmid: "29562932", doi: "10.1186/s40359-018-0218-3", type: "other", year: 2018 },
    { id: "r8", citation: "White P, Abbey S, Angus B, et al. Anomalies in the review process and interpretation of the evidence in the NICE guideline for chronic fatigue syndrome and myalgic encephalomyelitis. J Neurol Neurosurg Psychiatry. 2023;94(12):1056-1063.", pmid: "37434321", doi: "10.1136/jnnp-2022-330463", type: "narrative-review", year: 2023 },
    { id: "r9", citation: "Vink M, Partyka-Vink K. The PACE Trial's GET Manual for Therapists Exposes the Fixed Incremental Nature of Graded Exercise Therapy for ME/CFS. Life (Basel). 2025;15(4):584.", pmid: "40283139", doi: "10.3390/life15040584", type: "narrative-review", year: 2025 },
    { id: "r10", citation: "Sanal-Hayes NEM, Mclaughlin M, Hayes LD, et al. A scoping review of 'Pacing' for management of Myalgic Encephalomyelitis/Chronic Fatigue Syndrome (ME/CFS): lessons learned for the long COVID pandemic. J Transl Med. 2023;21(1):720.", pmid: "37838675", doi: "10.1186/s12967-023-04587-5", type: "systematic-review", year: 2023 },
    { id: "r11", citation: "Lim EJ, Kang EB, Jang ES, et al. The Prospects of the Two-Day Cardiopulmonary Exercise Test (CPET) in ME/CFS Patients: A Meta-Analysis. J Clin Med. 2020;9(12):4040.", pmid: "33327624", doi: "10.3390/jcm9124040", type: "meta-analysis", year: 2020 },
    { id: "r12", citation: "van Campen CLMC, Verheugt FWA, Rowe PC, et al. Cerebral blood flow is reduced in ME/CFS during head-up tilt testing even in the absence of hypotension or tachycardia: A quantitative, controlled study using Doppler echography. Clin Neurophysiol Pract. 2020;5:50-58.", pmid: "32140630", doi: "10.1016/j.cnp.2020.01.003", type: "case-control", year: 2020 },
    { id: "r13", citation: "van Campen CLMC, Rowe PC, Visser FC. Cerebral blood flow remains reduced after tilt testing in myalgic encephalomyelitis/chronic fatigue syndrome patients. Clin Neurophysiol Pract. 2021;6:245-255.", pmid: "34667909", doi: "10.1016/j.cnp.2021.09.001", type: "cohort", year: 2021 },
    { id: "r14", citation: "Barry PW, Kelley K, Tan T, et al. NICE guideline on ME/CFS: robust advice based on a thorough review of the evidence. J Neurol Neurosurg Psychiatry. 2024;95(7):671-674.", pmid: "38418217", doi: "10.1136/jnnp-2023-332731", type: "narrative-review", year: 2024 }
  ],
  animation: {
    title: "Effort and the delayed crash",
    phases: [
      {
        type: "moi", label: "After effort", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "stand" },
          { t: 2, pose: "walk-heel-strike", root: { x: 20 } },
          { t: 3.8, pose: "dizzy-sway", root: { x: 20 } },
          { t: 5.4, pose: "sit", root: { x: 20 } },
          { t: 7, pose: "sit-head-hold", root: { x: 20 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [3.5, 7], at: "head" }],
        captions: [
          { t: 0, text: "An ordinary task can be more than the body's current limit." },
          { t: 3.6, text: "Standing may bring dizziness and fogginess." },
          { t: 5.4, text: "A flare can follow hours or days later: post-exertional malaise." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.4, to: "head", captions: [{ t: 0, text: "Looking at blood flow to the brain." }] },
      {
        type: "closeup", label: "Brain blood flow", duration: 8, scene: "brain-lateral",
        actions: [
          { t: 0, do: "fade", target: "skull", to: 0.2 },
          { t: 0.5, do: "highlight", target: "internalCarotidArtery" },
          { t: 0.8, do: "label", target: "internalCarotidArtery", text: "Blood supply to the brain" },
          { t: 1, do: "flow", target: "internalCarotidArtery" },
          { t: 3, do: "highlight", target: "brainstem" },
          { t: 3.2, do: "label", target: "brainstem", text: "Autonomic control centres" },
          { t: 5.5, do: "pulse", target: "frontalLobe" },
          { t: 5.7, do: "label", target: "frontalLobe", at: "frontalPole", text: "Thinking and attention" }
        ],
        captions: [
          { t: 0, text: "Upright posture asks the body to keep blood flowing to the brain." },
          { t: 3, text: "One research group reports a larger drop in brain blood flow on tilt in ME/CFS." },
          { t: 5.5, text: "This may relate to dizziness and brain fog, but the cause is not settled." }
        ]
      },
      {
        type: "micro", label: "Vessel tone", duration: 9, tissue: "autonomic-vessel",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "standing" }, { t: 3.6, stage: "failed-constriction" },
          { t: 5.4, stage: "pooling" }, { t: 7.2, stage: "tachycardia" }
        ],
        captions: [
          { t: 0, text: "Autonomic nerves set how tight blood vessels are." },
          { t: 1.8, text: "On standing, vessels normally tighten." },
          { t: 3.6, text: "In orthostatic intolerance this response can be inadequate." },
          { t: 5.4, text: "Blood pools in the lower body." },
          { t: 7.2, text: "Heart rate may rise. Sit or lie down, and pace upright time." }
        ]
      }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "H7" }
};
