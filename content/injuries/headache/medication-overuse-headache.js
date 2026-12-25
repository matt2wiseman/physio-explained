export default {
  id: "medication-overuse-headache",
  name: "Medication-overuse headache",
  shortName: "Medication-overuse headache",
  aka: ["MOH", "rebound headache", "analgesic-overuse headache"],
  region: "headache",
  tissues: ["nerve", "brain"],
  onset: "gradual",
  mechanismType: ["insidious", "functional"],
  populations: ["adults with migraine or tension-type headache", "people using acute pain medicines often"],
  sports: [],
  urgency: "routine",
  summary: "Headache on 15 or more days a month in someone with a headache disorder who has used acute medicines too often for over 3 months. Usually improves with education and a medically guided plan.",
  keyFacts: [
    { label: "Definition", value: "Headache on ≥15 days a month plus medicine overuse for more than 3 months [r1]" },
    { label: "Thresholds", value: "Simple analgesics ≥15 days a month; triptans, opioids or combinations ≥10 [r2]" },
    { label: "Prevalence", value: "About 1–2% of the general population [r2]" },
    { label: "First step", value: "Education and counselling [r3]" },
    { label: "Outlook", value: "All three strategies tested in a trial reduced headache days [r4]" }
  ],
  overview: "Medication-overuse headache (MOH) is a secondary headache: a person with an existing headache disorder, usually migraine or tension-type headache, takes acute medicines so often that headache becomes frequent [r1,r2].\n\nThe diagnosis needs headache on 15 or more days a month and regular overuse for more than 3 months [r1]. It does not require proof that the medicine caused the headache, and more frequent headache can itself drive more medicine use [r2].\n\nPhysiotherapists often see these people for neck pain or headache. The role is to ask about medicine days without blame, refer to the doctor or pharmacist, and support non-drug care. Changing medicines is a medical decision.",

  epidemiology: {
    text: "A review estimates that MOH affects 1–2% of the general population and up to half of people with chronic headache [r2]. In a Norwegian population study, remission from chronic headache over 11 years was more likely in those without medication overuse at baseline [r5].",
    riskFactors: {
      intrinsic: ["Existing migraine or tension-type headache [r2,r1]", "Anxiety and low mood, linked to poorer long-term outcome [r6]", "History of substance use, suggested as a relapse factor [r2]"],
      extrinsic: ["Frequent use of acute headache medicines [r1]", "Low awareness of the risk [r2]", "Opioid or barbiturate use linked with progression in migraine [r2]"]
    }
  },

  mechanism: {
    summary: "Repeated acute medicine use in a headache-prone person is thought to make pain pathways more sensitive, so attacks come more often. The biology is not well understood [r2].",
    sequence: [
      "A person with migraine or tension-type headache has more frequent attacks [r2].",
      "Acute medicines are taken on more days each week.",
      "Over months the threshold for headache is proposed to fall.",
      "Headache becomes present on 15 or more days a month [r1].",
      "Each dose gives shorter relief, encouraging further use (clinical observation).",
      "Withdrawal or reduction, often with a preventive, usually lowers headache days [r4]."
    ],
    variants: [
      { name: "Triptan or ergot overuse", description: "10 or more days a month [r2]." },
      { name: "Simple analgesic overuse", description: "Paracetamol or non-steroidal anti-inflammatory drugs on 15 or more days a month [r2]." },
      { name: "Opioid, combination or mixed-class overuse", description: "10 or more days a month [r2]. Opioids, barbiturates and tranquillisers need slow, medically supervised tapering [r3]." }
    ]
  },

  anatomy: {
    text: "No structure is injured. The pain is produced by the same trigeminovascular and brainstem pathways involved in the underlying headache, together with brain networks that modulate pain.",
    structures: [
      { name: "Trigeminal nerve and trigeminocervical complex", role: "Carry head and neck pain signals." },
      { name: "Thalamus and pain-modulating cortex", role: "Show functional changes that largely reverse after withdrawal [r2]." },
      { name: "Upper neck and jaw muscles", role: "Often tender; a possible contributor to symptoms, not the cause of the overuse." }
    ]
  },

  pathophysiology: {
    tissueDamage: "No tissue damage from the headache itself. Imaging studies show reversible changes in pain-processing areas, and changes in reward circuits have led to suggested overlap with dependence, but no explanation is established [r2]. Overused medicines can carry their own risks to stomach, kidneys or liver, which the doctor should check (clinical convention).",
    structures: [
      { name: "Pain-processing network", effect: "Altered activity that partly resolves after stopping the overuse [r2]." },
      { name: "Reward circuitry", effect: "Dysfunction reported in some studies [r2]." },
      { name: "Trigeminal pathway", effect: "Sensitisation is proposed from laboratory work with triptans [r2]." }
    ],
    muscles: [
      { name: "Neck muscles", effect: "Tenderness and stiffness are common with frequent headache (clinical observation)." },
      { name: "Jaw muscles", effect: "May be tender with clenching." },
      { name: "General muscles", effect: "Inactivity from frequent headache can lead to deconditioning." }
    ],
    cellular: [
      { phase: "Frequent use", timing: "More than 3 months [r1]", description: "Repeated dosing in a susceptible nervous system." },
      { phase: "Sensitisation", timing: "Months", description: "Lower headache threshold (proposed)." },
      { phase: "Recovery", timing: "Weeks to months after reduction", description: "Early worsening may occur, then headache days fall [r2,r4]." }
    ],
    systems: [
      { system: "Psychological", effect: "Anxiety and dependence behaviours; complete withdrawal reduced headache-related anxiety more than restriction [r7]." },
      { system: "Sleep", effect: "Often disturbed (clinical observation)." },
      { system: "Digestive and renal", effect: "Possible medicine side effects; medical monitoring (clinical convention)." },
      { system: "Work and social", effect: "Frequent headache causes disability [r4]." }
    ]
  },

  grading: {
    system: "By overused medicine class (guideline approach to withdrawal) [r3]",
    grades: [
      { grade: "Simple", description: "Simple analgesics, ergots or triptans.", prognosis: "Abrupt stopping or restriction is usually possible, often as an outpatient [r3]." },
      { grade: "Complicated", description: "Long-term opioids, barbiturates or tranquillisers.", prognosis: "Needs slow, medically supervised tapering; setting (outpatient, day or inpatient) is a medical decision [r3]." }
    ]
  },

  timeframes: {
    summary: "Builds over months. After medicines are reduced, headache may worsen for days before improving; trial outcomes were measured at 6 months [r2,r4].",
    healing: [
      { phase: "Withdrawal symptoms", startDay: 0, endDay: 10, description: "Early worsening; headache worsening averages about 4 days for triptans, and opioid withdrawal symptoms can last about 10 days [r2]." },
      { phase: "Early improvement", startDay: 10, endDay: 60, description: "Headache days start to fall (clinical convention)." },
      { phase: "Consolidation", startDay: 60, endDay: 180, description: "Trial reductions of about 8.5–12.3 headache days a month at 6 months [r4]." }
    ],
    milestones: [
      { label: "Education and medicine diary", day: 0 },
      { label: "Withdrawal and/or preventive plan started", day: 14 },
      { label: "Review of headache and medicine days", day: 60, note: "Two-month withdrawal period used in a Danish trial [r7]." },
      { label: "Six-month review for relapse", day: 180 }
    ],
    returnToSport: "Exercise can usually continue at reduced intensity during withdrawal and be built up as headaches settle (clinical convention)."
  },

  clinicalPresentation: {
    symptoms: ["Headache on most days, often present on waking", "A background headache with attacks of the original type on top", "Acute medicines giving less or shorter relief", "Poor sleep, low mood or irritability"],
    signs: ["Normal neurological examination", "Neck and jaw tenderness is common but non-specific", "Signs of tiredness or distress from frequent headache"]
  },

  assessment: {
    subjective: ["Headache days and acute medicine days per month, including over-the-counter and combination products [r1]", "Original headache type and history [r1]", "Caffeine, opioid, sedative and alcohol use", "Previous withdrawal attempts and relapse", "Mood and anxiety, which relate to outcome [r6]", "Red flags and any change in headache pattern [r8]"],
    observation: ["General wellbeing, signs of distress or sedation"],
    palpation: ["Pericranial, neck and jaw muscle tenderness"],
    rangeOfMotion: ["Cervical and jaw range; note whether it reproduces the familiar headache"],
    strength: ["Deep neck flexor and shoulder girdle endurance if neck symptoms"],
    neuro: ["Cranial nerves and upper and lower limb screen to exclude another cause"],
    functional: ["Headache and medicine diary", "Activity, work and sleep", "Exercise tolerance"],
    specialTests: [
      { name: "Headache and medication diary", purpose: "Confirm the frequency thresholds", procedure: "Record every headache day and every acute medicine, ideally for 4 weeks, alongside the history over 3 months.", positive: "15 or more headache days and overuse at or above class thresholds [r1,r2].", refs: ["r1","r2"] },
      { name: "Severity of Dependence Scale", purpose: "Gauge dependence-like behaviour towards medicines", procedure: "Short questionnaire used within the brief intervention trial [r9].", positive: "Higher scores suggest more dependence; interpret with the diary.", refs: ["r9"] }
    ],
    clinicalRules: [ { name: "SNNOOP10", description: "Screen for secondary headache; painkiller overuse is itself listed as a flag to consider [r8]." } ],
    outcomeMeasures: [ { name: "Headache days per month", use: "Main outcome" }, { name: "Acute medication days per month", use: "Overuse monitoring" }, { name: "Headache Impact Test (HIT-6)", use: "Impact" }, { name: "Hospital Anxiety and Depression Scale", use: "Mood [r6]" } ],
    imaging: [ { modality: "None routinely", indication: "Only for red flags or atypical features [r8]", findings: "Not diagnostic" } ]
  },

  differentials: [
    { name: "Chronic migraine", id: "migraine", distinguishing: "Frequent headache with migraine features; can coexist with MOH and is separated by history and response to withdrawal [r1]." },
    { name: "Chronic tension-type headache", id: "tension-type-headache", distinguishing: "Mild to moderate, pressing, without medicine overuse." },
    { name: "Cervicogenic headache", id: "cervicogenic-headache", distinguishing: "Side-locked pain reproduced by neck movement or segmental testing." },
    { name: "Obstructive sleep apnoea", id: "obstructive-sleep-apnoea", distinguishing: "Morning headache with snoring and daytime sleepiness." },
    { name: "Raised intracranial pressure or brain tumour", id: "brain-tumour", distinguishing: "Progressive pattern, neurological signs, worse with straining or lying." },
    { name: "Giant cell arteritis", distinguishing: "Older age, scalp tenderness, jaw claudication, visual symptoms." }
  ],
  redFlags: [
    "Thunderclap headache: call an ambulance [r8].",
    "New weakness, speech or vision change, confusion or fever with neck stiffness: emergency care [r8].",
    "New headache after age 50 or a clear change in pattern: medical review [r1,r8]; with scalp tenderness, jaw pain on chewing or visual symptoms, same day for giant cell arteritis.",
    "Headache that is positional, progressive or brought on by cough or exertion, papilloedema, or new headache in pregnancy or after birth, with cancer or immune compromise: urgent medical review [r8].",
    "New or unusual neck pain or headache, even without other signs: emergency assessment for cervical artery dissection before any neck treatment.",
    "Black stools, jaundice, reduced urine or signs of medicine overdose: urgent medical care.",
    "Severe withdrawal symptoms, seizures or thoughts of self-harm: urgent medical or mental health care."
  ],

  management: {
    principles: "Education first. If it is not enough, the doctor withdraws the overused medicine, starts a preventive, or both [r3]. A Danish trial favoured withdrawal plus preventive treatment from the start [r4]. Physiotherapy adds non-drug support and relapse prevention; never tell someone to stop a prescribed medicine yourself.",
    medical: [
      { name: "Education and counselling", description: "The first step in the European guideline [r3]. In primary care, brief advice about individual risk and reducing use lowered headache and medicine days by 7.3 and 7.9 a month more than usual care at 3 months, with benefit still present at 6 months [r9,r10].", evidence: "moderate", recommendation: "recommended", refs: ["r3","r9","r10"] },
      { name: "Withdrawal of the overused medicine", description: "Can be abrupt for simple analgesics, ergots and triptans; opioids, barbiturates and tranquillisers such as benzodiazepines must be tapered slowly under medical supervision [r3]. Stopping barbiturates or benzodiazepines suddenly can cause seizures, and opioid tolerance falls after withdrawal, raising overdose risk if the old dose is resumed (standard pharmacology; follow the prescriber). A complete stop was rated more feasible than restriction to 2 days a week in an open-label trial of people with migraine or tension-type headache [r7].", evidence: "moderate", recommendation: "recommended", refs: ["r3","r7"] },
      { name: "Preventive medicine for the underlying headache", description: "Use proven agents [r3]. In a trial, 96.8% of completers on withdrawal plus prevention no longer met MOH criteria at 6 months, versus 74.3% on prevention alone and 88.9% on withdrawal alone; the primary outcome, change in headache days, did not differ significantly between groups [r4]. Trial patients were suitable for outpatient care and had no other addiction [r4].", evidence: "moderate", recommendation: "recommended", refs: ["r3","r4"] },
      { name: "Multidisciplinary and behavioural care", description: "Guideline advises a team including a behavioural psychologist [r3].", evidence: "limited", recommendation: "consider", refs: ["r3"] }
    ],
    physio: [
      { name: "Ask about medicine days and refer", description: "Screen everyone with frequent headache and pass findings to the doctor or pharmacist [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Reinforce education and diary use", description: "Consistent, non-judgemental messages in line with the medical plan.", evidence: "limited", recommendation: "recommended", refs: ["r3"] },
      { name: "Graded aerobic exercise and relaxation", description: "Extrapolated from migraine research, where aerobic exercise was comparable with relaxation and a preventive medicine [r11]; not tested specifically for MOH.", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Neck and jaw care where examination supports it", description: "Physiotherapy is part of multidisciplinary headache care [r12], with no trial evidence that it treats medication overuse itself.", evidence: "very-limited", recommendation: "consider", refs: ["r12"] },
      { name: "Passive treatment as a substitute for addressing overuse", description: "Clinical opinion: repeated passive care without a medicine plan is unlikely to resolve MOH.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: ["Frequent use of headache medicines can itself keep headache going.", "Count days, not tablets: aim to keep well under your doctor's limit.", "Headache may feel worse for a few days when you cut down; plan support.", "Do not stop or cut down opioids (including codeine), barbiturates, benzodiazepines or other prescribed medicines on your own: sudden stopping can be dangerous and needs medical supervision."]
  },

  rehab: {
    overview: "A supporting programme alongside the medical plan. Keep the dose gentle during withdrawal and build as headaches settle. Dosages are typical clinical ranges, not MOH-specific trial protocols.",
    stages: [
      { name: "Prepare", timeframe: "Weeks 0–2", goals: ["Understand the plan", "Start diary", "Set up support"], precautions: ["Medical plan confirmed before any medicine change", "Opioids, barbiturates and benzodiazepines are tapered only under medical supervision [r3]"],
        exercises: [
          { name: "Diaphragmatic breathing", dosage: "5 minutes, 2–3 times a day", cues: "Slow out-breath", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } },
          { name: "Easy walking", dosage: "10–20 minutes daily", cues: "Conversational pace", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Supine relaxation", dosage: "10 minutes daily", cues: "Soften jaw and shoulders", figure: { pose: "lie-supine", view: "lateral", props: ["mat","pillow"] } }
        ],
        progressionCriteria: ["Diary kept", "Knows withdrawal symptoms and who to call"] },
      { name: "Through withdrawal", timeframe: "Weeks 2–4", goals: ["Stay gently active", "Cope with early worsening"], precautions: ["Reduce intensity on bad days", "Escalate severe symptoms"],
        exercises: [
          { name: "Gentle neck movement", dosage: "10 each direction, 2 times a day", cues: "Comfortable range", figure: { pose: "ex-chin-tuck", view: "lateral" } },
          { name: "Short walks", dosage: "2–3 bouts of 10 minutes", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Seated breathing with shoulder release", dosage: "5 minutes, as needed", figure: { pose: "sit", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Early worsening settling", "Sleep improving"] },
      { name: "Build capacity", timeframe: "Weeks 4–12", goals: ["Aerobic fitness", "Neck and shoulder endurance"], precautions: ["Do not add new painkillers to cover exercise soreness"],
        exercises: [
          { name: "Cycling or brisk walking", dosage: "20–40 minutes, 3 times a week, moderate", cues: "Warm up gradually", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Band row", dosage: "3 × 10–12, 2–3 times a week", cues: "Neck relaxed", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Deep neck flexor nods", dosage: "10 × 5–10 s", cues: "Small movement", figure: { pose: "ex-chin-tuck", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Exercising 3 times a week", "Medicine days within agreed limit"] },
      { name: "Maintain and prevent relapse", timeframe: "Month 3 onwards", goals: ["Stay within limits", "Self-manage flares"], precautions: ["Review if medicine days climb"],
        exercises: [
          { name: "Preferred aerobic activity", dosage: "About 150 minutes a week (general public health convention)", figure: { pose: "run-midstance", view: "lateral" } },
          { name: "Strength circuit", dosage: "2 sessions a week", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Flare plan practice", dosage: "Breathing, walk and pacing at first sign", figure: { pose: "ex-deep-breathing", view: "lateral" } }
        ],
        progressionCriteria: ["Stable diary for 3 months", "Plan for relapse known"] }
    ]
  },

  returnToSport: { criteria: ["Able to train without routine pre-emptive painkillers", "Withdrawal symptoms resolved", "No red flags"], tests: [] },
  prognosis: "Usually good with treatment: each of three strategies reduced headache days substantially in a trial [r4]. Relapse happens; a cited study found about 22% had returned to overuse at one year [r2]. In a 4-year follow-up of 50 people, about one-third had at least a 50% fall in headache frequency and about one-third met MOH criteria [r6].",
  prevention: ["Explain medicine-day limits to everyone with frequent headache [r2]", "Treat the underlying headache, including preventive care when attacks are frequent [r3]", "Review over-the-counter use regularly"],
  clinicalPearls: ["Ask 'How many days a month do you take something for headache?' and include pharmacy products.", "Use neutral language: overuse is common and usually unintentional.", "Daily headache with regular painkillers should prompt this diagnosis [r1].", "A diary often reveals more than recall."],
  related: ["migraine", "tension-type-headache", "cervicogenic-headache", "cluster-headache"],

  safety: {
    beforeTreatment: ["Screen for red flags and a change in headache pattern [r8]", "Confirm which medicines are prescribed and who manages withdrawal", "Ask about opioids, sedatives, mood and self-harm risk", "Check for medicine side effects such as stomach pain or dizziness"],
    stopCriteria: ["Thunderclap headache or new neurological sign: call an ambulance", "Confusion, seizure or severe withdrawal symptoms: call an ambulance", "Signs of gastrointestinal bleeding or overdose: emergency care", "Thoughts of self-harm: stay with the person and get urgent help"],
    precautions: ["Never advise stopping or reducing opioids, barbiturates, benzodiazepines or other prescribed medicines; these need medically supervised tapering [r3]", "Keep exertion gentle during early withdrawal", "Neck techniques only after cervical arterial and neurological screening"]
  },

  references: [
    {"id": "r1", "citation": "Eigenbrodt AK, Ashina H, Khan S, et al. Diagnosis and management of migraine in ten steps. Nat Rev Neurol. 2021;17(8):501-514.", "pmid": "34145431", "doi": "10.1038/s41582-021-00509-5", "type": "consensus-statement", "year": 2021},
    {"id": "r2", "citation": "Gosalia H, Moreno-Ajona D, Goadsby PJ. Medication-overuse headache: a narrative review. J Headache Pain. 2024;25(1):89.", "pmid": "38816828", "doi": "10.1186/s10194-024-01755-w", "type": "narrative-review", "year": 2024},
    {"id": "r3", "citation": "Diener HC, Antonaci F, Braschinsky M, et al. European Academy of Neurology guideline on the management of medication-overuse headache. Eur J Neurol. 2020;27(7):1102-1116.", "pmid": "32430926", "doi": "10.1111/ene.14268", "type": "clinical-practice-guideline", "year": 2020},
    {"id": "r4", "citation": "Carlsen LN, Munksgaard SB, Nielsen M, et al. Comparison of 3 treatment strategies for medication overuse headache: a randomized clinical trial. JAMA Neurol. 2020;77(9):1069-1078.", "pmid": "32453406", "doi": "10.1001/jamaneurol.2020.1179", "type": "rct", "year": 2020},
    {"id": "r5", "citation": "Hagen K, Kristoffersen ES, Winsvold BS, et al. Remission of chronic headache: an 11-year follow-up study. Data from the Nord-Trondelag Health Surveys 1995-1997 and 2006-2008. Cephalalgia. 2018;38(14):2026-2034.", "pmid": "29629599", "doi": "10.1177/0333102418769940", "type": "cohort", "year": 2018},
    {"id": "r6", "citation": "Hagen K, Albretsen C, Vilming ST, et al. A 4-year follow-up of patients with medication-overuse headache previously included in a randomized multicentre study. J Headache Pain. 2011;12(3):315-322.", "pmid": "21207237", "doi": "10.1007/s10194-010-0285-1", "type": "cohort", "year": 2011},
    {"id": "r7", "citation": "Engelstoft IMS, Carlsen LN, Munksgaard SB, et al. Complete withdrawal is the most feasible treatment for medication-overuse headache: a randomized controlled open-label trial. Eur J Pain. 2019;23(6):1162-1170.", "pmid": "30793412", "doi": "10.1002/ejp.1383", "type": "rct", "year": 2019},
    {"id": "r8", "citation": "Do TP, Remmers A, Schytz HW, et al. Red and orange flags for secondary headaches in clinical practice: SNNOOP10 list. Neurology. 2019;92(3):134-144.", "pmid": "30587518", "doi": "10.1212/WNL.0000000000006697", "type": "narrative-review", "year": 2019},
    {"id": "r9", "citation": "Kristoffersen ES, Straand J, Vetvik KG, et al. Brief intervention for medication-overuse headache in primary care. The BIMOH study: a double-blind pragmatic cluster randomised parallel controlled trial. J Neurol Neurosurg Psychiatry. 2015;86(5):505-512.", "pmid": "25112307", "doi": "10.1136/jnnp-2014-308548", "type": "rct", "year": 2015},
    {"id": "r10", "citation": "Kristoffersen ES, Straand J, Vetvik KG, et al. Brief intervention by general practitioners for medication-overuse headache, follow-up after 6 months: a pragmatic cluster-randomised controlled trial. J Neurol. 2016;263(2):344-353.", "pmid": "26645391", "doi": "10.1007/s00415-015-7975-1", "type": "rct", "year": 2016},
    {"id": "r11", "citation": "Varkey E, Cider A, Carlsson J, et al. Exercise as migraine prophylaxis: a randomized study using relaxation and topiramate as controls. Cephalalgia. 2011;31(14):1428-1438.", "pmid": "21890526", "doi": "10.1177/0333102411419681", "type": "rct", "year": 2011},
    {"id": "r12", "citation": "Gaul C, Visscher CM, Bhola R, et al. Team players against headache: multidisciplinary treatment of primary headaches and medication overuse headache. J Headache Pain. 2011;12(5):511-519.", "pmid": "21779789", "doi": "10.1007/s10194-011-0364-y", "type": "narrative-review", "year": 2011}
  ],

  animation: {
    title: "How frequent painkiller use can keep headache going",
    phases: [
      { type: "moi", label: "Habit", duration: 6, view: "lateral", environment: "office",
        keyframes: [
          { t: 0, pose: "sit-desk", root: { x: -40 } },
          { t: 2, pose: "sit-head-hold", root: { x: -40 } },
          { t: 3.6, pose: "sit-desk", root: { x: -40 } },
          { t: 4.8, pose: "sit-desk", root: { x: -40 } },
          { t: 6, pose: "sit-head-hold", root: { x: -40 } }
        ],
        props: [{ id: "chair", type: "chair" }, { type: "table" }],
        highlights: [{ t: [1.6, 3.4], at: "head" }, { t: [5, 6], at: "head" }],
        captions: [
          { t: 0, text: "A person with a headache disorder is working at a desk." },
          { t: 1.8, text: "Headache starts and they take an acute medicine, as on many other days." },
          { t: 4.8, text: "Relief wears off and the headache returns." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Looking at the pain pathways." }] },
      { type: "closeup", label: "Pain pathway", duration: 8, scene: "head-trigeminal",
        actions: [
          { t: 0, do: "highlight", target: "ophthalmicNerve" },
          { t: 0.4, do: "label", target: "ophthalmicNerve", text: "Trigeminal pain signals" },
          { t: 2.4, do: "highlight", target: "brainstem" },
          { t: 2.6, do: "label", target: "brainstem", text: "Relay station" },
          { t: 3, do: "pain", at: "trigeminalNucleus" },
          { t: 5, do: "highlight", target: "cerebrum" },
          { t: 5.2, do: "label", target: "cerebrum", text: "Pain processing changes" }
        ],
        captions: [
          { t: 0, text: "Head pain travels along the trigeminal nerve." },
          { t: 2.4, text: "With frequent attacks and medicines, relay cells appear to become easier to trigger." },
          { t: 5, text: "Brain pain networks change too. The exact mechanism is not yet known." }
        ] },
      { type: "micro", label: "Sensitivity", duration: 8, tissue: "trigeminovascular",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "cgrp-release" }, { t: 4, stage: "sensitisation" }, { t: 6, stage: "recovery" }],
        captions: [
          { t: 0, text: "Nerve endings around blood vessels, between headaches." },
          { t: 2, text: "Each attack releases signalling chemicals such as CGRP." },
          { t: 4, text: "Proposed: repeated medicine use keeps the system sensitised." },
          { t: 6, text: "After a planned reduction, sensitivity can settle and headache days fall." }
        ] }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N6" }
};
