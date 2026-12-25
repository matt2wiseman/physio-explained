export default {
  id: "dementia",
  name: "Dementia (including Alzheimer's disease)",
  shortName: "Dementia",
  aka: ["Alzheimer's disease", "major neurocognitive disorder", "vascular dementia", "Lewy body dementia", "frontotemporal dementia", "memory loss"],
  region: "brain",
  tissues: ["brain"],
  onset: "gradual",
  mechanismType: ["neurodegenerative", "vascular"],
  populations: ["older adults", "people with vascular risk factors", "people with Down syndrome", "younger people with genetic or frontotemporal forms"],
  sports: [],
  urgency: "routine",
  summary: "A progressive decline in memory, thinking or behaviour that affects daily life. Physiotherapy adapts to cognition to keep people moving, reduce falls, manage pain and support carers.",
  keyFacts: [
    { label: "Prevalence", value: "About 9% of Australians aged 65 and over have a diagnosis of dementia (2016 guideline summary) [r1]" },
    { label: "Key test", value: "Diagnosis is clinical: cognitive or behavioural decline that interferes with usual function; biomarkers are mainly an aid [r2]" },
    { label: "Typical recovery", value: "Progressive. Exercise may help daily activities but has not been shown to slow cognitive decline [r3,r4]" },
    { label: "Imaging", value: "CT or MRI brain to look for other causes and vascular disease (clinical convention)" }
  ],
  overview: "Dementia is a syndrome, not a single disease: a decline in memory, language, judgement, visuospatial skills or behaviour that is large enough to interfere with everyday life. Alzheimer's disease is the commonest cause; vascular disease, Lewy body disease and frontotemporal degeneration are others, and mixed pathology is frequent. Clinical criteria remain the basis of diagnosis in practice [r2].\n\nAustralian guidelines emphasise timely diagnosis, living well, delaying functional decline, non-drug approaches first for symptoms, and training and support for carers [r1]. A sudden change over hours or days is not \"just the dementia\": think delirium, stroke, pain, infection or medicines, and escalate.",

  epidemiology: {
    text: "The Australian clinical practice guideline summary reported that about 9% of Australians aged 65 years and over had a diagnosis of dementia [r1]. Prevalence rises steeply with age. A Lancet Commission reviewed evidence on prevention, intervention and care, including modifiable risks [r5]. Cognitive impairment is very common on orthopaedic wards: over 40% of people with hip fracture have dementia or cognitive impairment [r6].",
    riskFactors: {
      intrinsic: ["Increasing age", "Genetic factors, such as APOE e4 and Down syndrome"],
      extrinsic: ["Physical inactivity (modifiable)", "Vascular risks such as hypertension, diabetes and smoking (modifiable)", "Untreated hearing loss and social isolation (modifiable)", "Repeated or significant head injury"]
    }
  },

  mechanism: {
    summary: "Disease processes damage neurones and their connections over years before symptoms appear. In Alzheimer's disease, amyloid plaques and tau tangles spread, starting around memory areas. Vascular dementia follows strokes or small-vessel damage and may progress in steps.",
    sequence: [
      "Abnormal proteins or vascular injury build up silently over years.",
      "Synapses and neurones are lost, often first in memory or specific cortical networks.",
      "Subtle problems with recall, planning or behaviour appear.",
      "Daily tasks such as finances, cooking and navigation become harder.",
      "Walking, balance, continence and swallowing are affected, early in some types and late in others.",
      "In advanced disease the person needs help with most activities."
    ],
    variants: [
      { name: "Alzheimer's disease", description: "Typically memory-led and gradual; less common presentations start with language, vision or executive problems [r2]." },
      { name: "Vascular dementia", description: "Slowed thinking and gait change, sometimes stepwise, with vascular risk factors." },
      { name: "Lewy body and Parkinson's disease dementia", description: "Fluctuating attention, visual hallucinations, parkinsonism, falls and sensitivity to antipsychotic medicines." },
      { name: "Frontotemporal dementia", description: "Early behaviour or language change, often at a younger age." }
    ]
  },

  anatomy: {
    text: "Memory formation depends on the hippocampus and nearby medial temporal lobe. Attention, planning and behaviour rely on the frontal lobes and their connections, and navigation and visuospatial skills on the parietal lobes. Walking is not fully automatic: it draws on executive and attention networks, which is why talking while walking can expose problems.",
    structures: [
      { name: "Hippocampus", role: "Forms new memories" },
      { name: "Frontal lobes", role: "Planning, attention, judgement and dual-tasking" },
      { name: "Parietal lobes", role: "Spatial awareness and using objects" },
      { name: "Temporal lobes", role: "Language and recognition" },
      { name: "Subcortical white matter", role: "Connections between areas; damaged in small-vessel disease" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Alzheimer's disease is characterised by extracellular amyloid-beta plaques and intraneuronal tau tangles, with loss of synapses and neurones and atrophy that starts around the medial temporal lobe and spreads. Vascular dementia reflects infarcts, haemorrhages and white matter injury. Lewy body disease involves alpha-synuclein deposits. Many older people have a mixture.",
    structures: [
      { name: "Neurones and synapses", effect: "Progressive loss, closely tied to symptoms" },
      { name: "Medial temporal lobe", effect: "Early atrophy in typical Alzheimer's disease" },
      { name: "White matter", effect: "Small-vessel damage that slows thinking and walking" },
      { name: "Ventricles and cortex", effect: "Ventricles enlarge as brain volume falls" }
    ],
    muscles: [
      { name: "Lower limb muscles", effect: "Weakness and sarcopenia from inactivity, which worsen transfers and falls" },
      { name: "Gait control", effect: "Slower, shorter, more variable steps, especially under dual task" },
      { name: "Paratonia", effect: "Involuntary resistance to passive movement in later disease; it is not deliberate" },
      { name: "Swallowing muscles", effect: "Dysphagia in advanced disease raises aspiration risk" }
    ],
    cellular: [
      { phase: "Protein accumulation", timing: "Years before symptoms", description: "Amyloid and tau, or other proteins, collect." },
      { phase: "Synaptic failure", timing: "Early symptoms", description: "Networks communicate less reliably." },
      { phase: "Neurone loss", timing: "Progressive", description: "Atrophy follows; cognitive reserve may delay how much is noticed." }
    ],
    systems: [
      { system: "Nervous", effect: "Memory, executive, language and perceptual change; apraxia in some" },
      { system: "Musculoskeletal", effect: "Deconditioning, falls and fractures" },
      { system: "Psychological and behavioural", effect: "Apathy, anxiety, depression, agitation and sleep disturbance" },
      { system: "Pain processing and communication", effect: "Pain may show as behaviour rather than words, so it is easily missed [r7]" },
      { system: "Nutrition, bladder and skin", effect: "Weight loss, incontinence and pressure injury in advanced disease" }
    ]
  },

  grading: {
    system: "Clinical severity (mild, moderate, severe): a descriptive convention",
    grades: [
      { grade: "Mild", description: "Independent in basic activities; needs help with complex tasks such as finances (clinical convention)." },
      { grade: "Moderate", description: "Needs prompts or help with basic activities; safety supervision (clinical convention)." },
      { grade: "Severe", description: "Dependent for most activities, limited speech, often reduced mobility (clinical convention)." }
    ]
  },

  timeframes: {
    summary: "Dementia progresses over years at very different rates. The phases are disease stages with typical priorities, not fixed durations.",
    healing: [
      { phase: "Mild", startDay: 0, endDay: 730, description: "Build habits, strength and balance while learning is easier (illustrative duration)." },
      { phase: "Moderate", startDay: 730, endDay: 2190, description: "Carer-supported activity, falls prevention and task practice (illustrative duration)." },
      { phase: "Advanced", startDay: 2190, endDay: 2920, description: "Comfort, positioning, transfers and palliative care (illustrative duration)." }
    ],
    milestones: [
      { label: "Baseline mobility and falls review", day: 0 },
      { label: "Home programme with carer established", day: 30, note: "Clinical convention" },
      { label: "Re-assess", day: 180, note: "Or sooner after any change (clinical convention)" }
    ],
    returnToSport: "The goal is continued participation: walking groups, dancing, gardening and familiar sport with supervision. Driving requires medical assessment; follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: ["Forgetting recent events and repeating questions", "Difficulty planning, finding words or finding the way", "Changes in mood, motivation or behaviour", "Falls, or reduced confidence walking"],
    signs: ["Short-term recall deficit and disorientation", "Slow or variable gait that worsens with a second task", "Difficulty following multi-step instructions", "Apraxia or visuospatial errors, such as misjudging a chair", "Weight loss and reduced activity"]
  },

  assessment: {
    subjective: [
      "Take a history from the person and a carer: usual cognition, mobility and daily function, and what has changed and when",
      "Falls, near-falls, fear, footwear, vision, hearing and continence",
      "Pain, sleep, mood, appetite, swallowing advice and medicines (especially sedatives and antipsychotics)",
      "Interests, routines, preferred name and language, and what helps the person cooperate",
      "Goals of care, advance care plan and substitute decision maker"
    ],
    observation: ["Attention and alertness (screen for delirium if changed)", "Facial expression and behaviour during movement", "Transfers, gait, use of aids and hazard awareness"],
    palpation: ["Tenderness, warmth or swelling suggesting an unreported injury, especially hip and wrist after a fall", "Pressure areas in people who sit or lie for long periods"],
    rangeOfMotion: ["Functional range in hips, knees, ankles and shoulders", "Slow passive movement to distinguish paratonia from contracture or pain"],
    strength: ["Sit-to-stand repetitions as a functional measure", "Observed functional strength when formal MRC testing is not reliable"],
    neuro: ["Focal signs, parkinsonism, sensation, vision and coordination as understanding allows"],
    functional: ["Short Physical Performance Battery", "Timed Up and Go, with and without a second task", "Gait speed", "Observed transfers, stairs and bed mobility"],
    specialTests: [
      {
        name: "Pain Assessment in Advanced Dementia (PAINAD)",
        purpose: "Observe pain in people who cannot report it",
        procedure: "Rate five behaviours (such as breathing, vocalisation, facial expression, body language and consolability) at rest and during movement; total 0–10 [r7].",
        positive: "A higher score suggests more pain; re-score after analgesia. The development sample was small and mostly male [r7].",
        refs: ["r7"]
      },
      {
        name: "Delirium screen (e.g. 4AT or CAM)",
        purpose: "Detect acute confusion superimposed on dementia",
        procedure: "Use the local tool whenever attention, alertness or behaviour has changed from baseline.",
        positive: "A positive screen needs same-day medical assessment.",
        refs: []
      }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Gait speed and Timed Up and Go", use: "Mobility and change over time" },
      { name: "Six-minute walk test", use: "Fitness; improved over six weeks of exercise in the DAPA trial [r4]" },
      { name: "Barthel Index or local ADL scale", use: "Daily function" },
      { name: "PAINAD", use: "Pain behaviour in advanced dementia [r7]" }
    ],
    imaging: [
      { modality: "CT or MRI brain", indication: "Diagnostic work-up, or urgently for new focal signs or head injury", findings: "Atrophy, vascular disease, tumour, haematoma or hydrocephalus" },
      { modality: "Blood tests", indication: "Diagnostic work-up and any acute change", findings: "Reversible contributors such as thyroid disease, B12 deficiency, infection or electrolyte disturbance" }
    ]
  },

  differentials: [
    { name: "Delirium", id: "delirium", distinguishing: "Acute onset over hours to days, fluctuating, poor attention. Often superimposed on dementia." },
    { name: "Depression", distinguishing: "Low mood and reduced effort; memory complaints often prominent. Can coexist." },
    { name: "Normal pressure hydrocephalus", id: "normal-pressure-hydrocephalus", distinguishing: "Early gait disturbance with urinary and cognitive change and enlarged ventricles." },
    { name: "Subdural haematoma or brain tumour", id: "brain-tumour", distinguishing: "Change over weeks, headache, focal signs or recent head knock." },
    { name: "Stroke", id: "ischaemic-stroke", distinguishing: "Sudden focal deficit. Call an ambulance." },
    { name: "Parkinson's disease", id: "parkinsons-disease", distinguishing: "Motor signs precede dementia by a year or more (clinical convention)." }
  ],
  redFlags: [
    "Acute or fluctuating confusion, new drowsiness or agitation: possible delirium; same-day medical review.",
    "Sudden weakness, speech or vision change: call an ambulance.",
    "New headache, confusion, visual change, dizziness, weakness or seizure in a person on an anti-amyloid antibody (possible ARIA, which can mimic stroke): call an ambulance if sudden or severe, otherwise same-day specialist review and MRI; make sure the treating team and emergency staff know about the drug [r13].",
    "New rigidity, marked drowsiness, fever, falls or sudden loss of mobility after starting or increasing an antipsychotic, especially in Lewy body disease: urgent medical review; call an ambulance if unresponsive or very unwell [r12].",
    "Fainting, or new dizziness with a slow pulse, in a person on a cholinesterase inhibitor: stop and get same-day medical review (call an ambulance if not recovering) [r11].",
    "Fall with head strike, especially on anticoagulants, or new headache or drowsiness: emergency assessment.",
    "Refusal or inability to bear weight, a shortened or rotated leg: suspect fracture, do not mobilise, get medical review.",
    "Coughing with food or drink, fever or breathlessness: possible aspiration; medical and speech pathology review.",
    "Signs of abuse or neglect: follow mandatory and safeguarding procedures.",
    "Risk of harm to self or others: escalate and use the local safety plan.",
    "A person who is missing: raise the alarm at once, following the local missing-person procedure and calling police."
  ],

  management: {
    principles: "Person-centred care that keeps function and choice as long as possible, with carers as partners [r1]. Use familiar tasks, one instruction at a time, demonstration and repetition, and build activity into routines. Seek consent in a way the person can understand, respect refusal and try again later, and use non-drug approaches first for behavioural symptoms [r1].",
    medical: [
      { name: "Diagnosis and review by memory, geriatric or neurology services", description: "Confirms the type, treats contributors and plans care [r1,r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r2"] },
      { name: "Cholinesterase inhibitors and memantine", description: "Medicines considered for some dementia types. They do not cure the disease. For physiotherapy, watch for nausea, bradycardia, fainting and dizziness: in a population cohort of older adults with dementia, cholinesterase inhibitors were associated with more hospital visits for syncope (hazard ratio 1.76) and more hip fractures (1.18) [r11].", evidence: "expert-opinion", recommendation: "consider", refs: ["r11"] },
      { name: "Anti-amyloid antibodies (e.g. lecanemab, donanemab) in early Alzheimer's disease", description: "Specialist-only, with MRI monitoring; availability and funding differ between countries. They can cause amyloid-related imaging abnormalities (ARIA: brain swelling or bleeding), usually without symptoms but occasionally serious or fatal; anticoagulation raises bleeding risk [r13].", evidence: "expert-opinion", recommendation: "consider", refs: ["r13"] },
      { name: "Antipsychotic and sedative medicines", description: "Used cautiously after non-drug approaches [r1]; they can cause falls and drowsiness, carry regulatory warnings of higher stroke and death risk in dementia and, in Lewy body disease, can cause severe sensitivity reactions [r12].", evidence: "expert-opinion", recommendation: "consider", refs: ["r1", "r12"] }
    ],
    physio: [
      { name: "Exercise to maintain daily function", description: "A Cochrane review found exercise may improve activities of daily living, on very low-quality evidence; no clear effect on cognition, neuropsychiatric symptoms or depression [r3].", evidence: "very-limited", recommendation: "consider", refs: ["r3"] },
      { name: "Aerobic and strength training for fitness", description: "In 494 people with mild to moderate dementia (DAPA), moderate to high intensity training improved fitness but not other clinical outcomes [r4].", evidence: "moderate", recommendation: "consider", refs: ["r4"] },
      { name: "Exercise as a treatment to slow cognitive decline", description: "DAPA found it did not slow cognitive impairment; cognition scores were slightly worse with exercise, with uncertain clinical relevance [r4].", evidence: "moderate", recommendation: "not-recommended", refs: ["r4"] },
      { name: "Balance and strength exercise to prevent falls", description: "Meta-analysis showed fewer falls with exercise in dementia (rate ratio 0.64, 95% CI 0.51–0.82) [r8]. In care facilities it may reduce fall risk in residents with cognitive impairment (low certainty) [r9]. Community evidence on falls themselves is unclear, though balance and mobility improve [r10].", evidence: "limited", recommendation: "recommended", refs: ["r8", "r9", "r10"] },
      { name: "Tailored multifactorial falls prevention in residential care", description: "Assessment of personal and environmental risks, medicines, aids and exercise, tailored and delivered with staff engagement, probably reduces falls [r9].", evidence: "moderate", recommendation: "recommended", refs: ["r9"] },
      { name: "Rehabilitation after hip fracture and other illness", description: "Do not exclude people because of dementia. Enhanced models may reduce delirium and length of stay (low certainty) [r6].", evidence: "limited", recommendation: "recommended", refs: ["r6"] },
      { name: "Carer training", description: "Teach safe transfers, cueing and activity support [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Physical restraint to prevent falls", description: "Physical or chemical restraint (including bed rails, tray tables or low chairs used to stop someone getting up) can add harm such as injury, delirium and deconditioning. Avoid it; any use must follow law and local policy.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Staying active helps fitness and everyday function, even though it has not been shown to stop the dementia.",
      "Keep activities familiar, enjoyable and part of the daily routine.",
      "A sudden change in thinking or walking needs medical attention the same day.",
      "Carers: give one short instruction, show it, and allow time.",
      "Plan ahead for driving, decisions and future care while the person can take part."
    ]
  },

  rehab: {
    overview: "Progress by tolerance and function. Use errorless, repeated, task-specific practice. Effort can be judged with the talk test or a simple picture scale when Borg ratings are not reliable. Dosages are clinical conventions unless cited.",
    stages: [
      {
        name: "Hospital or acute illness",
        timeframe: "During admission",
        goals: ["Early safe mobility", "Prevent delirium, falls and pressure injury", "Return to baseline"],
        precautions: ["Check for delirium and pain each session", "Follow weight-bearing orders even if the person forgets them", "Glasses, hearing aids and familiar aid to hand"],
        exercises: [
          { name: "Sit on the edge of the bed", dosage: "Several times a day, 5–10 min", cues: "Use a familiar purpose such as having a drink", figure: { pose: "ex-edge-sit-balance", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit-to-stand", dosage: "2–3 × 5 repetitions, 2–3 times a day", cues: "Count aloud; demonstrate first", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Walk to the toilet or dining area with aid", dosage: "Every opportunity, with supervision", figure: { pose: "frame-walk-r", view: "lateral", props: ["walking-frame"] } },
          { name: "Ankle pumps", dosage: "10 each, hourly with prompting", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Alert and medically stable", "Transfers with the usual or agreed level of help", "Pain managed"]
      },
      {
        name: "Community: mild to moderate",
        timeframe: "Ongoing, programmes of several months",
        goals: ["Build strength, balance and fitness", "Maintain daily tasks", "Carer confidence"],
        precautions: ["Supervision matched to safety awareness", "Medical clearance if cardiac symptoms"],
        exercises: [
          { name: "Sit-to-stand and squat to chair", dosage: "2–3 × 8–12, 2–3 days a week", figure: { pose: "ex-squat", view: "lateral", props: ["chair"] } },
          { name: "Stationary cycling or brisk walking", dosage: "Build to 20–30 min, 2–3 days a week, able to talk", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Standing balance at the kitchen bench", dosage: "10 min, 3 days a week or more", cues: "Narrow stance, weight shifts, reaching", figure: { pose: "ex-weight-shift", view: "lateral" } },
          { name: "Step-ups on a low step", dosage: "2 × 8 each leg with rail", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Familiar activity such as dancing or ball games", dosage: "20–30 min, weekly or more" }
        ],
        progressionCriteria: ["Attends and completes with cues", "Balance or strength measures stable or better", "Carer can support the programme safely"]
      },
      {
        name: "Advanced dementia",
        timeframe: "Later disease",
        goals: ["Comfort and dignity", "Keep transfers and sitting as long as useful", "Protect skin, joints and chest"],
        precautions: ["Stop for distress or pain behaviour", "Aspiration and pressure injury risk", "Follow goals of care"],
        exercises: [
          { name: "Assisted standing transfers", dosage: "With daily care, using agreed equipment", figure: { pose: "sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Gentle active-assisted limb movement", dosage: "5–10 slow repetitions per joint, daily", cues: "Move slowly; do not force against paratonia", figure: { pose: "ex-heel-slide", view: "lateral", props: ["hospital-bed"] } },
          { name: "Supported sitting and positioning", dosage: "Sit out as tolerated; reposition per pressure care plan", figure: { pose: "wheelchair-sit", view: "lateral", props: ["wheelchair"] } }
        ],
        progressionCriteria: ["Comfort maintained", "Plan reviewed with family and team"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Medically cleared for exercise", "Supervision and environment matched to judgement and wayfinding", "Person enjoys and consents to the activity"],
    tests: ["Gait speed and Timed Up and Go against baseline", "Supervised trial of the activity"]
  },
  prognosis: "Dementia is progressive and life-limiting for most people; the rate varies by type and person. Function can fall quickly after delirium, a hospital stay or a fracture, so early mobility and a return to routine matter.",
  prevention: ["Regular physical activity and management of vascular risks are commonly advised to reduce dementia risk [r5]", "Falls prevention with balance and strength exercise [r8]", "Delirium prevention in hospital: orientation, sleep, hydration, glasses, hearing aids and mobility"],
  clinicalPearls: [
    "Ask the carer what a good day looks like; it is your baseline.",
    "Refusal often means fear, pain or not understanding. Change the approach and come back.",
    "Demonstrate and mirror: it works when long explanations fail.",
    "A new reluctance to walk is pain or injury until proven otherwise.",
    "Offer a forwards-wheeled frame with caution: a new aid needs new learning."
  ],
  related: ["delirium", "normal-pressure-hydrocephalus", "frailty-falls", "parkinsons-disease", "hospital-associated-deconditioning"],

  safety: {
    beforeTreatment: [
      "Check today's cognition and alertness against baseline, delirium screen result and recent falls.",
      "Check observations, pain, medicines given (sedatives, antipsychotics, blood pressure medicines, anticoagulants) and weight-bearing orders.",
      "Check swallow and diet instructions before offering any drink, and continence needs.",
      "Presume capacity: it is specific to each decision and can fluctuate. Where the person lacks it, confirm the substitute decision maker, and still seek the person's assent; check goals of care and the behaviour support plan (follow local law).",
      "Check for cholinesterase inhibitors, antipsychotics or anti-amyloid treatment; take resting heart rate and ask about fainting [r11]."
    ],
    stopCriteria: [
      "New confusion, drowsiness, chest pain, breathlessness, fainting or focal signs: stop and call for medical help (clinical convention; follow local policy).",
      "Pain behaviour or distress that does not settle with pause and reassurance: stop and tell nursing or medical staff.",
      "Agitation that makes handling unsafe: step back, give space and retry later.",
      "A fall or suspected fracture: do not lift until assessed."
    ],
    precautions: [
      "Walking about is not itself a reason to stop or restrain someone: look for unmet needs (toilet, pain, hunger, searching) and make walking safe.",
      "Do not rely on the person remembering hip, weight-bearing or line precautions; supervise and use environmental cues.",
      "Guard closely; new aids and treadmills need careful supervision or may be unsuitable.",
      "Avoid restraint; use low beds, sensors and supervision according to local policy.",
      "In Lewy body disease, check for postural hypotension before standing."
    ]
  },

  references: [
    { id: "r1", citation: "Laver K, Cumming RG, Dyer SM, et al. Clinical practice guidelines for dementia in Australia. Med J Aust. 2016;204(5):191-193.", pmid: "26985848", doi: "10.5694/mja15.01339", type: "clinical-practice-guideline", year: 2016 },
    { id: "r2", citation: "McKhann GM, Knopman DS, Chertkow H, et al. The diagnosis of dementia due to Alzheimer's disease: recommendations from the National Institute on Aging-Alzheimer's Association workgroups on diagnostic guidelines for Alzheimer's disease. Alzheimers Dement. 2011;7(3):263-269.", pmid: "21514250", doi: "10.1016/j.jalz.2011.03.005", type: "consensus-statement", year: 2011 },
    { id: "r3", citation: "Forbes D, Forbes SC, Blake CM, et al. Exercise programs for people with dementia. Cochrane Database Syst Rev. 2015;2015(4):CD006489.", pmid: "25874613", doi: "10.1002/14651858.CD006489.pub4", type: "systematic-review", year: 2015 },
    { id: "r4", citation: "Lamb SE, Sheehan B, Atherton N, et al. Dementia And Physical Activity (DAPA) trial of moderate to high intensity exercise training for people with dementia: randomised controlled trial. BMJ. 2018;361:k1675.", pmid: "29769247", doi: "10.1136/bmj.k1675", type: "rct", year: 2018 },
    { id: "r5", citation: "Livingston G, Huntley J, Liu KY, et al. Dementia prevention, intervention, and care: 2024 report of the Lancet standing Commission. Lancet. 2024;404(10452):572-628.", pmid: "39096926", doi: "10.1016/S0140-6736(24)01296-0", type: "consensus-statement", year: 2024 },
    { id: "r6", citation: "Smith TO, Gilbert AW, Sreekanta A, et al. Enhanced rehabilitation and care models for adults with dementia following hip fracture surgery. Cochrane Database Syst Rev. 2020;2(2):CD010569.", pmid: "32031676", doi: "10.1002/14651858.CD010569.pub3", type: "systematic-review", year: 2020 },
    { id: "r7", citation: "Warden V, Hurley AC, Volicer L. Development and psychometric evaluation of the Pain Assessment in Advanced Dementia (PAINAD) scale. J Am Med Dir Assoc. 2003;4(1):9-15.", pmid: "12807591", doi: "10.1097/01.JAM.0000043422.31640.F7", type: "diagnostic-accuracy", year: 2003 },
    { id: "r8", citation: "Feng F, Xu H, Sun Y, et al. Exercise for prevention of falls and fall-related injuries in neurodegenerative diseases and aging-related risk conditions: a meta-analysis. Front Endocrinol (Lausanne). 2023;14:1187325.", pmid: "37534209", doi: "10.3389/fendo.2023.1187325", type: "meta-analysis", year: 2023 },
    { id: "r9", citation: "Dyer SM, Kwok WS, Suen J, et al. Interventions for preventing falls in older people in care facilities. Cochrane Database Syst Rev. 2025;8(8):CD016064.", pmid: "40832852", doi: "10.1002/14651858.CD016064", type: "systematic-review", year: 2025 },
    { id: "r10", citation: "Racey M, Markle-Reid M, Fitzpatrick-Lewis D, et al. Fall prevention in community-dwelling adults with mild to moderate cognitive impairment: a systematic review and meta-analysis. BMC Geriatr. 2021;21(1):689.", pmid: "34893027", doi: "10.1186/s12877-021-02641-9", type: "meta-analysis", year: 2021 },
    { id: "r11", citation: "Gill SS, Anderson GM, Fischer HD, et al. Syncope and its consequences in patients with dementia receiving cholinesterase inhibitors: a population-based cohort study. Arch Intern Med. 2009;169(9):867-873.", pmid: "19433698", doi: "10.1001/archinternmed.2009.43", type: "cohort", year: 2009 },
    { id: "r12", citation: "Tousi B. Diagnosis and management of cognitive and behavioral changes in dementia with Lewy bodies. Curr Treat Options Neurol. 2017;19(11):42.", pmid: "28990131", doi: "10.1007/s11940-017-0478-x", type: "narrative-review", year: 2017 },
    { id: "r13", citation: "Cummings J, Apostolova L, Rabinovici GD, et al. Lecanemab: appropriate use recommendations. J Prev Alzheimers Dis. 2023;10(3):362-377.", pmid: "37357276", doi: "10.14283/jpad.2023.30", type: "consensus-statement", year: 2023 }
  ],

  animation: {
    title: "How dementia affects moving through the day",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: -60 } },
          { t: 1.4, pose: "walk-heel-strike", root: { x: -40 } },
          { t: 2.6, pose: "walk-push-off", root: { x: -20 } },
          { t: 3.8, pose: "stand", joints: { neck: 15 }, root: { x: -10 } },
          { t: 6.6, pose: "stand", joints: { neck: -10 }, root: { x: -10 } }
        ],
        highlights: [{ t: [3.8, 7], at: "head" }],
        captions: [
          { t: 0, text: "Walking may look normal early on." },
          { t: 3.8, text: "The person stops partway, unsure what they set out to do." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Changes in the brain build up over years." }] },
      {
        type: "closeup", label: "Memory areas", duration: 9, scene: "brain-deep",
        actions: [
          { t: 0, do: "highlight", target: "hippocampus" },
          { t: 0.2, do: "camera", at: "midbrainCentre", zoom: 1.6, dur: 1.2 },
          { t: 0.4, do: "label", target: "hippocampus", at: "hippocampusLeft", text: "Forms new memories" },
          { t: 2.4, do: "atrophy", target: "hippocampus", amount: 0.9, dur: 1.5 },
          { t: 2.8, do: "label", target: "hippocampus", at: "hippocampusLeft", text: "Shrinks early" },
          { t: 4.6, do: "camera", zoom: 1, dur: 1 },
          { t: 4.8, do: "atrophy", target: "cortex", amount: 0.7, dur: 2 },
          { t: 5.0, do: "label", target: "cortex", at: "watershedLeft", text: "Damage spreads" },
          { t: 6.8, do: "highlight", target: "lateralVentricles" },
          { t: 7.0, do: "label", target: "lateralVentricles", at: "ventricleCentre", text: "Ventricles enlarge" }
        ],
        captions: [
          { t: 0, text: "The hippocampus helps store new memories." },
          { t: 2.4, text: "In typical Alzheimer's disease it is affected early." },
          { t: 4.8, text: "Over time the wider cortex is involved, affecting planning and movement." },
          { t: 6.8, text: "As brain tissue is lost, the fluid spaces become larger." }
        ]
      },
      {
        type: "micro", label: "Neurones", duration: 10, tissue: "neurodegeneration",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "protein-build-up" }, { t: 3.4, stage: "tangles" },
          { t: 5.0, stage: "synapse-loss" }, { t: 6.6, stage: "neurone-loss" }, { t: 8.2, stage: "reserve" }
        ],
        captions: [
          { t: 0, text: "Healthy neurones pass messages across synapses." },
          { t: 1.6, text: "In Alzheimer's disease, amyloid collects between cells." },
          { t: 3.4, text: "Tau forms tangles inside neurones." },
          { t: 5.0, text: "Synapses are lost." },
          { t: 6.6, text: "Neurones die." },
          { t: 8.2, text: "Familiar routines and repeated practice use the abilities that remain." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N4" }
};
