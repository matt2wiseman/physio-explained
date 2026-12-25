export default {
  id: "delirium",
  name: "Delirium",
  shortName: "Delirium",
  aka: ["acute confusional state", "ICU delirium", "acute brain failure", "post-operative delirium", "hypoactive delirium", "hyperactive delirium"],
  region: "critical-care",
  tissues: ["brain"],
  onset: "acute",
  mechanismType: ["metabolic", "infective", "surgical"],
  populations: ["older hospital inpatients", "people in intensive care", "people with dementia or frailty", "people after major surgery or hip fracture"],
  sports: [],
  urgency: "emergency",
  summary: "A sudden, fluctuating change in attention and thinking caused by illness, drugs or withdrawal. It is a medical emergency, often preventable, and movement, sleep, senses and family help.",
  keyFacts: [
    { label: "Emergency", value: "New or sudden confusion needs same-day urgent medical assessment; sudden drowsiness or new focal signs need an emergency call" },
    { label: "Key test", value: "4AT on wards (under 2 minutes); CAM-ICU in intensive care" },
    { label: "Typical recovery", value: "Often days to weeks, but some people have lasting cognitive change" },
    { label: "Imaging", value: "Not routine; brain imaging for head injury, focal signs or no clear cause" },
    { label: "ICU frequency", value: "Pooled prevalence about 32% of ICU patients, higher in those ventilated" }
  ],
  overview: "Delirium is an acute disturbance of attention, awareness and thinking that fluctuates and is caused by a medical condition, a drug or withdrawal. It can be hyperactive (restless, agitated), hypoactive (quiet, sleepy, withdrawn) or mixed. The hypoactive form is easily missed [r1].\n\nIt is linked to later death, admission to residential care and dementia: in a meta-analysis of older inpatients, delirium roughly doubled the hazard of death during follow-up [r2].\n\nMany episodes can be prevented. Non-drug, multicomponent care reduced delirium in hospitalised adults outside intensive care, from 18.4% to 10.5% in pooled trials [r3]. Physiotherapists contribute through mobility, orientation, sensory aids and falls safety, while the medical team finds and treats the cause.",

  epidemiology: {
    text: "Reported pooled prevalence in intensive care is about 32%, rising to roughly 50 to 70% in mechanically ventilated patients [r1]. In a study of ventilated patients assessed with CAM-ICU, delirium developed in 83% [r4]. Rates depend heavily on the population and how often screening is done.",
    riskFactors: {
      intrinsic: ["Older age and frailty [r1]", "Dementia or earlier cognitive impairment [r1]", "Visual or hearing impairment [r1]", "Depression, alcohol use and malnutrition [r1]"],
      extrinsic: ["Infection, sepsis, surgery or organ failure (precipitants) [r1]", "Benzodiazepines, some antihistamines, opioids and other drugs; untreated pain also raises risk [r1]", "Sleep disruption, immobility and dehydration (modifiable) [r5]", "Restraints, catheters and lack of glasses or hearing aids (modifiable)"]
    }
  },

  mechanism: {
    summary: "A vulnerable brain meets an acute stressor. Inflammation, altered blood vessel and energy supply, drug effects and disturbed brain signalling upset the networks that hold attention [r1].",
    sequence: [
      "A person has some vulnerability, such as age, dementia or frailty.",
      "A trigger arrives: infection, surgery, drugs, withdrawal, pain, low oxygen or metabolic upset.",
      "Brain signalling and network connectivity are disrupted [r1].",
      "Attention and awareness change over hours to days and fluctuate.",
      "Treating triggers and supporting sleep, senses and movement help recovery."
    ],
    variants: [
      { name: "Hypoactive", description: "Quiet, sleepy, slow; the most frequent type in one large ICU trial (89%) [r6]." },
      { name: "Hyperactive", description: "Restless, agitated, may pull at lines or try to get up." },
      { name: "Mixed", description: "Swings between the two." },
      { name: "Withdrawal delirium", description: "From alcohol or sedative withdrawal; needs specific urgent medical treatment." }
    ]
  },

  anatomy: {
    text: "Attention and consciousness depend on networks linking the brainstem arousal system, thalamus and cortex. Delirium is a failure of these networks rather than damage to one spot.",
    structures: [
      { name: "Brainstem arousal system", role: "Keeps us awake and alert" },
      { name: "Thalamus", role: "Relays and filters information to the cortex" },
      { name: "Frontal and parietal cortex", role: "Attention, planning and awareness of surroundings" },
      { name: "Hippocampus", role: "Forming new memories" },
      { name: "White matter connections", role: "Link distant brain areas" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Proposed mechanisms include neuroinflammation, vascular dysfunction, altered brain energy metabolism, neurotransmitter imbalance and impaired network connectivity; no single pathway explains all cases [r1].\n\nIn critically ill patients, longer delirium was associated with worse thinking and executive function at 3 and 12 months [r7].",
    structures: [
      { name: "Brain networks", effect: "Poor communication between regions [r1]" },
      { name: "Blood–brain barrier and vessels", effect: "Vascular dysfunction [r1]" }
    ],
    muscles: [
      { name: "Limb muscles", effect: "Deconditioning from immobility during the episode" }
    ],
    cellular: [
      { phase: "Trigger", timing: "Hours", description: "Inflammatory and metabolic stress on neurones [r1]." },
      { phase: "Established", timing: "Days", description: "Fluctuating network failure." },
      { phase: "Recovery", timing: "Days to months", description: "Often improves as causes resolve; some cognitive change can persist [r7]." }
    ],
    systems: [
      { system: "Nervous", effect: "Impaired attention, awareness, memory and sleep–wake cycle [r1]." },
      { system: "Musculoskeletal", effect: "Falls, reduced mobility and weakness." },
      { system: "Respiratory", effect: "Poor cooperation, weak cough and aspiration risk." },
      { system: "Psychological", effect: "Fear, distressing memories for patient and family." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Course is variable; persisting confusion needs review for unresolved causes or underlying dementia.",
    healing: [
      { phase: "Acute episode", startDay: 0, endDay: 7, description: "Find and treat causes; safety and prevention measures." },
      { phase: "Resolution", startDay: 2, endDay: 30, description: "Attention and sleep improve." },
      { phase: "Recovery follow-up", startDay: 30, endDay: 365, description: "Monitor cognition, function and mood [r7]." }
    ],
    milestones: [
      { label: "Screen on admission", day: 0, note: "And at any change" },
      { label: "Daily re-screen", day: 1, note: "At least once a shift in high-risk areas (local policy)" },
      { label: "Cognitive follow-up", day: 90, note: "Service dependent (clinical convention)" }
    ],
    returnToSport: "Return to usual activity when attention, balance and judgement have recovered and the medical team is satisfied. Do not drive until cleared under local rules."
  },

  clinicalPresentation: {
    symptoms: ["New confusion or not making sense", "Unable to follow a conversation", "Sleepy by day, awake at night", "Seeing or hearing things that are not there", "Family says 'this is not like them'"],
    signs: ["Acute onset and fluctuating course [r1]", "Inattention: cannot list months backwards or follow simple tasks", "Altered level of arousal", "Disorganised thinking", "Agitation or unusual withdrawal"]
  },

  assessment: {
    subjective: [
      "Baseline cognition and mobility from family, carers or records",
      "When the change started and whether it fluctuates",
      "Alcohol, sedative and medicine history",
      "Pain, sleep, thirst, hearing and vision needs"
    ],
    observation: ["Arousal (for example RASS) before anything else", "Vital signs, oxygen saturation, temperature and glucose from the chart", "Glasses, hearing aids, clock and daylight", "Lines, catheters and restraints", "Fall risk and environment"],
    palpation: ["Bladder or abdominal discomfort reported to nursing", "Calf swelling or tenderness, painful joints after a fall"],
    rangeOfMotion: ["Quick functional check of limbs, looking for pain that suggests injury"],
    strength: ["Functional strength through sit to stand; formal testing when attention allows"],
    neuro: ["Face, arm and speech check for stroke", "New focal weakness, neck stiffness or pupil change are emergencies"],
    functional: ["Bed mobility, transfers, walking and balance with the usual aid"],
    specialTests: [
      { name: "4AT", purpose: "Rapid delirium detection in older adults", procedure: "Four items: alertness, short orientation questions, months backwards and acute or fluctuating change; under 2 minutes.", positive: "A score of 4 or more indicates delirium is likely [r1]; a lower score does not exclude fluctuating delirium, so repeat if behaviour changes.", sensitivity: "88%", specificity: "88%", refs: ["r1", "r8"] },
      { name: "CAM-ICU", purpose: "Delirium assessment in ICU, including ventilated patients", procedure: "Checks acute change or fluctuation, inattention, level of consciousness and disorganised thinking; about 2 minutes.", positive: "Acute change or fluctuation and inattention, plus either altered level of consciousness or disorganised thinking [r1]. Not assessable if the person responds only to physical stimulation or not at all (RASS −4 or −5); reassess later.", sensitivity: "93–100%", specificity: "98–100%", refs: ["r1", "r4"] }
    ],
    clinicalRules: [
      { name: "Assume delirium until shown otherwise", description: "Treat a new change in thinking as delirium and escalate, even in someone with dementia (clinical convention)." }
    ],
    outcomeMeasures: [
      { name: "4AT or CAM-ICU trend", use: "Track resolution [r4,r8]" },
      { name: "Highest mobility level or de Morton Mobility Index", use: "Functional change" },
      { name: "Cognitive screen after resolution", use: "Detect persisting impairment [r7]" }
    ],
    imaging: [
      { modality: "CT or MRI of the brain", indication: "Head injury, anticoagulation with a fall, new focal signs, or no clear cause (medical decision)", findings: "Stroke, bleeding or other lesion." },
      { modality: "Blood tests, urine and chest imaging", indication: "Search for triggers", findings: "Infection, electrolyte, glucose or organ disturbance." }
    ]
  },

  differentials: [
    { name: "Dementia", id: "dementia", distinguishing: "Slow onset over months with usually preserved alertness; delirium often occurs on top of it." },
    { name: "Stroke", distinguishing: "Sudden focal weakness, speech or visual loss; activate the stroke pathway." },
    { name: "Meningitis or encephalitis", id: "meningitis-encephalitis", distinguishing: "Fever, headache, neck stiffness, seizures or rash." },
    { name: "Depression", distinguishing: "Gradual, attention relatively intact; can resemble hypoactive delirium." },
    { name: "Hypoglycaemia or hypoxia", distinguishing: "Check glucose and saturation immediately; corrects with treatment." },
    { name: "Non-convulsive seizures", distinguishing: "Fluctuating responsiveness, subtle twitching; needs EEG." }
  ],
  redFlags: [
    "New or worsening confusion or drowsiness, including a quiet withdrawn change, can be the first sign of sepsis, hypoxia, hypoglycaemia or another acute illness: escalate through the deteriorating patient or rapid response process the same day, urgently if observations are abnormal.",
    "Sudden face, arm or speech change: call emergency services or the stroke team immediately.",
    "Reduced or falling consciousness, seizure, new oxygen need or low blood pressure: rapid response or emergency call.",
    "Head strike, especially on blood thinners: urgent medical review.",
    "Tremor, sweating, hallucinations in someone who drinks heavily: possible alcohol withdrawal, a medical emergency.",
    "Fever with confusion: possible sepsis or meningitis. Escalate at once.",
    "Thoughts of harm, or risk to self or others: get help from the nurse in charge immediately."
  ],

  management: {
    principles: "Find and treat the cause, make the person safe, and apply non-drug care consistently: orientation, sleep, glasses and hearing aids, fluids and food, pain relief, family presence and movement [r1]. The 2018 ICU guideline addresses delirium, sedation, immobility and sleep together [r9]. Involve family and carers, who often notice the change first and help with orientation [r14]. Avoid restraints [r14]. Speak calmly, one instruction at a time. In ICU, delirium care sits within a bundle that also covers awakening and breathing trials, early mobility and family engagement [r1].",
    medical: [
      { name: "Identify and treat precipitating causes", description: "Infection, drugs, withdrawal, pain, retention, constipation, hypoxia and metabolic upset.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Review medicines", description: "Reduce or stop deliriogenic drugs where possible; benzodiazepines raise risk, but are needed for alcohol withdrawal.", evidence: "limited", recommendation: "recommended", refs: ["r1"] },
      { name: "Routine antipsychotics to treat delirium", description: "In critical illness, haloperidol or ziprasidone did not increase days free of delirium or coma; the 2025 ICU guideline could not recommend for or against. The Australian standard does not recommend them to treat delirium. Short-term use for severe distress or risk of harm, after non-drug measures, is a medical decision. Use with caution or not at all in Parkinson's disease or dementia with Lewy bodies. Watch for drowsiness, falls, low blood pressure and new stiffness.", evidence: "moderate", recommendation: "not-recommended", refs: ["r6", "r10", "r14", "r15"] },
      { name: "Lighter sedation; dexmedetomidine preferred over propofol in ICU", description: "Conditional ICU guideline recommendation for sedation choice.", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Melatonin in ICU", description: "Conditionally suggested in the 2025 ICU guideline update.", evidence: "limited", recommendation: "consider", refs: ["r10"] }
    ],
    physio: [
      { name: "Multicomponent non-drug prevention", description: "Orientation, mobility, sleep, sensory aids, hydration and nutrition delivered as a team.", evidence: "moderate", recommendation: "recommended", refs: ["r3", "r5"] },
      { name: "Early mobilisation", description: "Reduced delirium in pooled ICU studies, but high-quality analyses were not significant. One trial with sedation breaks shortened delirium.", evidence: "conflicting", recommendation: "recommended", refs: ["r11", "r12"] },
      { name: "Physical restraints to stop wandering or pulling", description: "Avoid; treat causes of distress such as pain or retention, and use supervision, family and environment changes.", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r14"] },
      { name: "Falls prevention and safe mobility plan", description: "Low bed, aid within reach, supervised walking, toileting routine.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "Tell families that delirium is usually a medical complication, not sudden dementia, and that their familiar voice and facts help.",
      "Bring glasses, hearing aids, photos and a clock.",
      "Keep day active and light, and night quiet and dark.",
      "Report any new confusion at home promptly."
    ]
  },

  rehab: {
    overview: "Adjust to attention on the day. Short, familiar, purposeful tasks work better than complex exercise programmes (clinical convention). Stop if safety is at risk and return later.",
    stages: [
      {
        name: "Acute, fluctuating", timeframe: "Days",
        goals: ["Keep safe and moving a little", "Support orientation"],
        precautions: ["Two staff if unpredictable (clinical convention)", "Do not force participation"],
        exercises: [
          { name: "Sit out for meals", dosage: "For each meal if tolerated (clinical convention)", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Sit to stand", dosage: "3–5 reps during care, several times daily (clinical convention)", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Assisted walk to toilet or window", dosage: "Short, 2–4 times daily (clinical convention)", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } }
        ],
        progressionCriteria: ["More consistent attention", "Medically stable"]
      },
      {
        name: "Resolving", timeframe: "Days to weeks",
        goals: ["Restore baseline mobility", "Restore day routine"],
        precautions: ["Re-screen for delirium daily"],
        exercises: [
          { name: "Corridor walking", dosage: "3 times daily, extending distance (clinical convention)", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Marching with support", dosage: "2 × 30 s (clinical convention)", figure: { pose: "ex-march", view: "lateral" } },
          { name: "Sit to stand sets", dosage: "2 × 8 (clinical convention)", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Reaching while standing near support", dosage: "2 × 8 each way (clinical convention)", figure: { pose: "ex-reach-forward", view: "lateral" } }
        ],
        progressionCriteria: ["Returns near baseline mobility", "Follows a simple programme with prompts"]
      },
      {
        name: "Home and follow-up", timeframe: "Weeks to months",
        goals: ["Strength, balance and confidence", "Monitor cognition"],
        precautions: ["Carer supervision if memory or judgement remains affected"],
        exercises: [
          { name: "Walking programme", dosage: "Daily, building to 30 minutes total (clinical convention)", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Squats to chair", dosage: "2 × 10, 2–3 days a week (clinical convention)", figure: { pose: "ex-squat", view: "lateral", props: ["chair"] } },
          { name: "Tandem standing", dosage: "3 × 20 s near support daily (clinical convention)", figure: { pose: "ex-tandem-stand", view: "lateral" } }
        ],
        progressionCriteria: ["Personal goals met", "Cognition reviewed, referred if persisting problems"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Delirium resolved on screening", "Balance and judgement adequate for the activity", "Underlying illness treated"],
    tests: ["4AT", "Timed Up and Go", "Sit-to-stand test"]
  },
  prognosis: "Many episodes resolve with treatment of the cause, but outcomes are worse with hypoactive, longer and more severe delirium, older age and frailty [r1]. It is associated with higher later risk of death, institutional care and dementia [r2]; association does not prove that delirium alone causes these.",
  prevention: ["Multicomponent care for at-risk people [r3,r5]", "Keep people moving and sleeping well [r5]", "Provide glasses, hearing aids and fluids [r5]", "Avoid unnecessary benzodiazepines and restraints [r1]", "Screen routinely [r4,r8]"],
  clinicalPearls: [
    "A quiet patient who 'sleeps all day' may be delirious.",
    "Ask family: what is different from last week?",
    "Attention is the best bedside clue.",
    "Mobility is treatment and prevention, but never at the cost of safety."
  ],
  related: ["sepsis", "icu-acquired-weakness", "dementia", "hip-fracture", "post-intensive-care-syndrome", "mechanical-ventilation-weaning"],

  safety: {
    beforeTreatment: [
      "Ask the nurse about today's arousal, behaviour, falls and vital signs; confirm medical causes are being addressed",
      "Screen for delirium and arousal; if newly changed, escalate before treating (clinical convention)",
      "Check oxygen saturation, blood pressure, temperature and glucose are acceptable",
      "Check restrictions: fractures, weight bearing, surgical precautions, spine",
      "Secure lines and catheters, clear the space, have the usual aid, glasses and hearing aids",
      "For ventilated patients use ICU mobility safety criteria [r13]"
    ],
    stopCriteria: [
      "Sudden drop in consciousness, new focal sign or seizure: stop, lower to safety and call an emergency response (clinical convention; follow local policy)",
      "Chest pain, marked breathlessness, SpO2 below target, faintness or unstable observations: stop and tell the nurse or doctor (clinical convention; follow local policy)",
      "Escalating agitation, aggression or attempts to remove lines: stop, give space, call for help (clinical convention; follow local policy)",
      "A fall or new pain: do not move until assessed per local falls protocol (clinical convention; follow local policy)"
    ],
    precautions: [
      "Do not rely on the patient to remember instructions, weight-bearing limits or call bells, or to report pain or breathlessness; watch them",
      "Physical restraint is not a mobility or falls strategy; escalate any use to the nurse in charge and follow the restrictive practice policy [r14]",
      "Never leave an unsteady or confused person alone sitting on the edge of bed or standing",
      "Alcohol or sedative withdrawal and very severe agitation need medical stabilisation first (clinical convention)",
      "Swallow risk when drowsy: check before giving food or drink (clinical convention)"
    ]
  },

  references: [
    { id: "r1", citation: "Wilson JE, Mart MF, Cunningham C, et al. Delirium. Nat Rev Dis Primers. 2020;6(1):90.", pmid: "33184265", doi: "10.1038/s41572-020-00223-4", type: "narrative-review", year: 2020 },
    { id: "r2", citation: "Witlox J, Eurelings LS, de Jonghe JF, et al. Delirium in elderly patients and the risk of postdischarge mortality, institutionalization, and dementia: a meta-analysis. JAMA. 2010;304(4):443-451.", pmid: "20664045", doi: "10.1001/jama.2010.1013", type: "meta-analysis", year: 2010 },
    { id: "r3", citation: "Burton JK, Craig L, Yong SQ, et al. Non-pharmacological interventions for preventing delirium in hospitalised non-ICU patients. Cochrane Database Syst Rev. 2021;11(11):CD013307.", pmid: "34826144", doi: "10.1002/14651858.CD013307.pub3", type: "systematic-review", year: 2021 },
    { id: "r4", citation: "Ely EW, Inouye SK, Bernard GR, et al. Delirium in mechanically ventilated patients: validity and reliability of the confusion assessment method for the intensive care unit (CAM-ICU). JAMA. 2001;286(21):2703-2710.", pmid: "11730446", doi: "10.1001/jama.286.21.2703", type: "diagnostic-accuracy", year: 2001 },
    { id: "r5", citation: "Inouye SK, Bogardus ST, Charpentier PA, et al. A multicomponent intervention to prevent delirium in hospitalized older patients. N Engl J Med. 1999;340(9):669-676.", pmid: "10053175", doi: "10.1056/NEJM199903043400901", type: "cohort", year: 1999 },
    { id: "r6", citation: "Girard TD, Exline MC, Carson SS, et al. Haloperidol and ziprasidone for treatment of delirium in critical illness. N Engl J Med. 2018;379(26):2506-2516.", pmid: "30346242", doi: "10.1056/NEJMoa1808217", type: "rct", year: 2018 },
    { id: "r7", citation: "Pandharipande PP, Girard TD, Jackson JC, et al. Long-term cognitive impairment after critical illness. N Engl J Med. 2013;369(14):1306-1316.", pmid: "24088092", doi: "10.1056/NEJMoa1301372", type: "cohort", year: 2013 },
    { id: "r8", citation: "Tieges Z, Maclullich AMJ, Anand A, et al. Diagnostic accuracy of the 4AT for delirium detection in older adults: systematic review and meta-analysis. Age Ageing. 2021;50(3):733-743.", pmid: "33951145", doi: "10.1093/ageing/afaa224", type: "meta-analysis", year: 2021 },
    { id: "r9", citation: "Devlin JW, Skrobik Y, Gélinas C, et al. Clinical practice guidelines for the prevention and management of pain, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2018;46(9):e825-e873.", pmid: "30113379", doi: "10.1097/CCM.0000000000003299", type: "clinical-practice-guideline", year: 2018 },
    { id: "r10", citation: "Lewis K, Balas MC, Stollings JL, et al. A focused update to the clinical practice guidelines for the prevention and management of pain, anxiety, agitation/sedation, delirium, immobility, and sleep disruption in adult patients in the ICU. Crit Care Med. 2025;53(3):e711-e727.", pmid: "39982143", doi: "10.1097/CCM.0000000000006574", type: "clinical-practice-guideline", year: 2025 },
    { id: "r11", citation: "Nydahl P, Jeitziner MM, Vater V, et al. Early mobilisation for prevention and treatment of delirium in critically ill patients: systematic review and meta-analysis. Intensive Crit Care Nurs. 2023;74:103334.", pmid: "37440187", doi: "10.1016/j.iccn.2022.103334", type: "meta-analysis", year: 2023 },
    { id: "r12", citation: "Schweickert WD, Pohlman MC, Pohlman AS, et al. Early physical and occupational therapy in mechanically ventilated, critically ill patients: a randomised controlled trial. Lancet. 2009;373(9678):1874-1882.", pmid: "19446324", doi: "10.1016/S0140-6736(09)60658-9", type: "rct", year: 2009 },
    { id: "r13", citation: "Hodgson CL, Stiller K, Needham DM, et al. Expert consensus and recommendations on safety criteria for active mobilization of mechanically ventilated critically ill adults. Crit Care. 2014;18(6):658.", pmid: "25475522", doi: "10.1186/s13054-014-0658-y", type: "consensus-statement", year: 2014 },
    { id: "r14", citation: "Australian Commission on Safety and Quality in Health Care. Delirium Clinical Care Standard. Sydney: ACSQHC; 2021.", url: "https://www.safetyandquality.gov.au/sites/default/files/resources/attachments/delirium_clinical_care_standard_2021.pdf", type: "clinical-practice-guideline", year: 2021 },
    { id: "r15", citation: "National Institute for Health and Care Excellence. Delirium: prevention, diagnosis and management in hospital and long-term care. NICE guideline CG103. London: NICE; 2010 (updated 2023).", url: "https://www.nice.org.uk/guidance/cg103/chapter/Recommendations", type: "clinical-practice-guideline", year: 2023 }
  ],

  animation: {
    title: "A sudden change in attention",
    phases: [
      {
        type: "moi", label: "Sudden change", duration: 7, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "patient", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "bed-semi" },
          { t: 2.5, pose: "bed-semi" },
          { t: 4.4, pose: "bed-edge" },
          { t: 6.8, pose: "bed-edge" }
        ],
        props: [{ id: "bed", type: "hospital-bed" }, { id: "drip", type: "drip-stand" }],
        highlights: [{ t: [0.5, 4], at: "head" }],
        captions: [
          { t: 0, text: "Days into a hospital stay, attention suddenly changes." },
          { t: 2.6, text: "They may become restless, or quiet and sleepy, and it comes and goes." },
          { t: 4.6, text: "Trying to get up unaided raises the risk of a fall." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Looking inside the brain." }] },
      {
        type: "closeup", label: "Brain networks", duration: 8, scene: "brain-deep",
        actions: [
          { t: 0, do: "fade", target: "internalCapsule", to: 0.25 },
          { t: 0, do: "camera", at: "ventricleCentre", zoom: 1.25, dur: 1 },
          { t: 0.2, do: "activate", target: "thalamus", at: "leftThalamus" },
          { t: 0.4, do: "label", target: "thalamus", at: "leftThalamus", text: "Relay centre" },
          { t: 1.2, do: "activate", target: "cortex", at: "watershedLeft" },
          { t: 1.4, do: "label", target: "cortex", at: "watershedLeft", text: "Attention networks" },
          { t: 3, do: "recover", target: "cortex", dur: 1.2 },
          { t: 3.2, do: "label", target: "cortex", at: "watershedLeft", text: "Signals fall out of step" },
          { t: 5, do: "activate", target: "hippocampus", at: "hippocampusRight" },
          { t: 5.2, do: "label", target: "hippocampus", at: "hippocampusRight", text: "New memories" }
        ],
        captions: [
          { t: 0, text: "Deep relays pass information to the outer brain." },
          { t: 3, text: "In delirium, these networks stop communicating well." },
          { t: 5, text: "That is why attention and memory fluctuate." }
        ]
      },
      {
        type: "micro", label: "Cell level", duration: 9, tissue: "brain",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "energy-crisis" }, { t: 6, stage: "recovery" }],
        captions: [
          { t: 0, text: "Brain cells need steady oxygen, fuel and balanced chemical signals." },
          { t: 2, text: "Illness, inflammation or drugs can disrupt that balance." },
          { t: 6, text: "Treating the cause lets function return, although not always fully." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "H1" }
};
