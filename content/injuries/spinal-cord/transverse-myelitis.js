export default {
  id: "transverse-myelitis",
  name: "Transverse myelitis",
  shortName: "Transverse myelitis",
  aka: ["TM", "acute transverse myelitis", "ATM", "myelitis", "inflammation of the spinal cord"],
  region: "spinal-cord",
  tissues: ["spinal-cord", "nerve"],
  onset: "acute",
  mechanismType: ["autoimmune", "infective"],
  populations: ["adults and children of any age", "people with multiple sclerosis, neuromyelitis optica or MOG antibody disease", "people with systemic autoimmune disease"],
  sports: [],
  urgency: "emergency",
  summary: "Inflammation across part of the spinal cord causing weakness, sensory change and bladder or bowel problems over hours to days. Compression must be excluded urgently; rehabilitation starts early.",
  keyFacts: [
    { label: "Incidence", value: "All-cause myelitis 24.9 and idiopathic myelitis 8.0 per million adults a year in Stockholm, 2008–2018" },
    { label: "Imaging", value: "Urgent MRI of the whole spine to exclude compression, plus brain MRI" },
    { label: "Key test", value: "MRI, CSF, and serum AQP4-IgG and MOG-IgG antibodies" },
    { label: "Typical recovery", value: "Variable; poor functional outcome in 11% of one population cohort with myelitis of all causes" },
    { label: "Emergency", value: "Rising weakness or breathlessness: medical emergency. Dysreflexia (level T6 or above): sit up, loosen, check bladder, bowel" }
  ],
  overview: "Transverse myelitis (TM) is a focal inflammatory disorder of the spinal cord that disturbs motor, sensory and autonomic function [r1]. It can be idiopathic or part of another disease, such as multiple sclerosis, neuromyelitis optica spectrum disorder (NMOSD), MOG antibody-associated disease (MOGAD), a systemic autoimmune disease or an infection [r1,r2,r3].\n\nA person with a new, evolving cord picture needs emergency assessment. The first job is to rule out compression, which needs a different and time-critical treatment, and then to find a cause, because this changes treatment and relapse risk [r1,r4].\n\nRecovery ranges from complete to very limited. Physiotherapy protects breathing, skin and joints early, then trains strength, balance, walking or wheelchair skills and fitness. Most rehabilitation methods are borrowed from spinal cord injury and other neurological conditions, because TM-specific trials are lacking: the published physiotherapy evidence found was mainly case reports [r5].",
  epidemiology: {
    text: "In a population-based study of adults in Stockholm County from 2008 to 2018, the crude incidence of myelitis of all causes was 24.9 per million person-years (95% CI 16.7–33.9) and of idiopathic myelitis 8.0 (95% CI 3.8–12.1). Partial myelitis was found in 80% of patients, and 48% of all patients with myelitis received a multiple sclerosis diagnosis during the study period [r6].",
    riskFactors: {
      intrinsic: [
        "AQP4 antibodies, which raise the risk of recurrence [r4]",
        "Lesions extending over more than 3 vertebral segments, which help point to neuromyelitis optica rather than multiple sclerosis [r4]",
        "Systemic autoimmune disease; some myelitis in this group turns out to be NMOSD or MOGAD [r7]"
      ],
      extrinsic: [
        "A preceding infection is reported before some cases (clinical observation)",
        "No proven modifiable environmental risk factor was identified in the sources read"
      ]
    }
  },
  mechanism: {
    summary: "An immune or infective process inflames a segment of the cord, affecting myelin and axons. Symptoms develop over hours to days and often reach their worst between about 4 hours and 21 days (a widely used diagnostic convention).",
    sequence: [
      "Sometimes an infection or other immune trigger comes first.",
      "Back or neck pain, tingling or a tight band around the trunk appears.",
      "Weakness and numbness spread and settle into a level on the body.",
      "Bladder retention, constipation or blood pressure changes follow.",
      "MRI shows a cord lesion and excludes compression.",
      "Treatment damps inflammation, and recovery starts over weeks to months."
    ],
    variants: [
      { name: "Partial myelitis", description: "Incomplete, often asymmetrical signs with a short lesion; more often linked with multiple sclerosis, and associated with a higher relapse risk than complete TM in guideline review [r4]." },
      { name: "Complete transverse myelitis", description: "Moderate to severe, roughly symmetrical loss below a level; AQP4 antibody testing is considered useful [r4]." },
      { name: "Longitudinally extensive myelitis", description: "A long lesion, extending over more than 3 vertebral segments; consider NMOSD and MOGAD. In one Chinese cohort it was linked with worse disability [r8]." },
      { name: "Disease-associated myelitis", description: "Part of NMOSD, MOGAD, multiple sclerosis or rheumatological disease [r2,r3,r7]." }
    ]
  },
  anatomy: {
    text: "The cord carries motor tracts down and sensory tracts up, and contains the sympathetic neurones that regulate blood pressure and the sacral centres for bladder, bowel and sexual function. A lesion across the cord can affect all of these below its level.",
    structures: [
      { name: "Corticospinal tracts", role: "Voluntary movement" },
      { name: "Dorsal columns", role: "Vibration, position and light touch" },
      { name: "Spinothalamic tracts", role: "Pain and temperature" },
      { name: "Myelin", role: "Speeds nerve conduction and supports axons" },
      { name: "Autonomic pathways", role: "Blood pressure, sweating, bladder and bowel" }
    ]
  },
  pathophysiology: {
    tissueDamage: "Immune cells and antibodies cause inflammation, oedema and demyelination; severe attacks also lose axons and neurones. In neuromyelitis optica the target is the aquaporin-4 water channel on astrocytes, and in MOGAD antibodies are directed against myelin oligodendrocyte glycoprotein [r2,r3]. The length and position of the lesion help suggest the cause [r4].\n\nMyelin that is damaged but supported can be repaired; lost axons mostly do not regrow (clinical convention). Surviving pathways can reorganise with practice.",
    structures: [
      { name: "White matter tracts", effect: "Conduction slows or blocks, giving weakness and sensory loss" },
      { name: "Grey matter", effect: "Segmental weakness and wasting if motor neurones are involved" },
      { name: "Autonomic neurones", effect: "Low blood pressure, dysreflexia in high lesions, bladder and bowel dysfunction" },
      { name: "Optic nerves and brain", effect: "May be involved when TM is part of NMOSD, MOGAD or multiple sclerosis [r2,r3]" }
    ],
    muscles: [
      { name: "Leg and trunk muscles", effect: "Weakness, initially often flaccid, later spasticity and spasms (clinical convention)" },
      { name: "Respiratory muscles", effect: "Cervical or high thoracic lesions can weaken breathing and cough (clinical convention)" },
      { name: "Paraspinal muscles", effect: "Weakness and asymmetry can contribute to scoliosis in a growing child, as described in a case report [r9]" },
      { name: "Deconditioned muscle", effect: "Bed rest adds wasting and poor exercise tolerance (clinical convention)" }
    ],
    cellular: [
      { phase: "Immune attack", timing: "Hours to days", description: "Inflammatory cells and antibodies enter the cord." },
      { phase: "Demyelination and oedema", timing: "Days to weeks", description: "Conduction slows or fails; axons may be injured." },
      { phase: "Resolution and repair", timing: "Weeks to months", description: "Inflammation settles and some remyelination occurs." },
      { phase: "Plasticity or persistent loss", timing: "Months", description: "Spared circuits adapt; scarred areas leave residual deficits." }
    ],
    systems: [
      { system: "Nervous", effect: "Weakness, sensory loss, neuropathic pain, spasms and fatigue (clinical convention)" },
      { system: "Autonomic and cardiovascular", effect: "Orthostatic hypotension and, with a level at T6 or above, autonomic dysreflexia [r10]" },
      { system: "Bladder and bowel", effect: "Retention, urgency, constipation and urinary infection" },
      { system: "Skin and vascular", effect: "Pressure injury and venous thromboembolism with immobility (clinical convention)" },
      { system: "Psychological", effect: "Sudden disability and fear of relapse affect mood and confidence (clinical convention)" }
    ]
  },
  grading: null,
  timeframes: {
    summary: "Onset over hours to days, then recovery mostly over months, with further functional gains possible later (clinical convention). Outcome cannot be promised in the first days.",
    healing: [
      { phase: "Acute attack and investigation", startDay: 0, endDay: 21, description: "Worsening reaches a nadir; immunotherapy given; spinal shock may be present" },
      { phase: "Early recovery and inpatient rehabilitation", startDay: 7, endDay: 90, description: "Strength and function start to return" },
      { phase: "Later recovery", startDay: 90, endDay: 365, description: "Continuing gains with task practice and fitness" },
      { phase: "Long-term follow-up", startDay: 365, endDay: 1825, description: "Watch for relapse; median follow-up in the Stockholm study was 5.4 years [r6]" }
    ],
    milestones: [
      { label: "Upright and out of bed", day: 7, note: "When medically stable" },
      { label: "Antibody results reviewed", day: 21, note: "Guides long-term treatment" },
      { label: "Community rehabilitation", day: 90, note: "Typical clinical goal" }
    ],
    returnToSport: "Return to work, study, driving and sport is goal-based and may take months or may need lasting adaptations. Driving follows local licensing rules."
  },
  clinicalPresentation: {
    symptoms: [
      "Back or neck pain, sometimes a band of tightness around the trunk",
      "Numbness, tingling or burning below a level",
      "Leg and sometimes arm weakness",
      "Bladder, bowel or sexual dysfunction",
      "Fatigue"
    ],
    signs: [
      "Sensory level",
      "Weakness in an upper motor neurone pattern, or flaccid early on",
      "Brisk or, in early shock, absent reflexes; extensor plantar response",
      "Urinary retention",
      "Blood pressure instability in higher lesions"
    ]
  },
  assessment: {
    subjective: [
      "Onset and speed of progression, and whether symptoms are still changing",
      "Recent infection, previous neurological episodes, visual loss or eye pain",
      "Cause if known (AQP4, MOG, multiple sclerosis), current immunotherapy and side effects",
      "Pain, spasms, fatigue, heat sensitivity, bladder and bowel routine, falls",
      "Home, work, school and goals"
    ],
    observation: [
      "Breathing pattern and cough",
      "Posture, sitting balance and gait if safe",
      "Skin condition and leg swelling",
      "Central or plasma exchange lines"
    ],
    palpation: [
      "Chest expansion",
      "Muscle tone and spasm",
      "Calf warmth, swelling and tenderness"
    ],
    rangeOfMotion: [
      "Passive and active range of hips, knees and ankles",
      "Spinal alignment, especially in children [r9]"
    ],
    strength: [
      "MRC grades by myotome, repeated to track change",
      "Trunk strength and sitting control"
    ],
    neuro: [
      "Sensory level with light touch, pinprick and joint position",
      "Reflexes, clonus, plantar response",
      "Spasticity (modified Ashworth Scale)"
    ],
    functional: [
      "Bed mobility and transfers",
      "Sitting and standing balance",
      "10 m walk, 6-minute walk, sit-to-stand"
    ],
    specialTests: [
      { name: "Serial neurological level and strength check", purpose: "Detect progression in the acute phase", procedure: "Record the sensory level, myotome strength and breathing at each contact using the same method.", positive: "A rising level or falling strength needs immediate medical review.", refs: [] },
      { name: "Lhermitte sign", purpose: "Suggests cervical cord irritation", procedure: "Ask about it first. If needed, gentle neck flexion in sitting, once only, and only after compression and instability are excluded (clinical convention).", positive: "Electric sensation down the back or limbs. It is not specific to myelitis and does not identify the cause; a new one can signal relapse (clinical convention).", refs: [] },
      { name: "Lying to standing blood pressure", purpose: "Orthostatic hypotension", procedure: "Measure lying and then sitting or standing with symptoms recorded.", positive: "About 20 mmHg systolic or 10 mmHg diastolic fall (general convention).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Functional Independence Measure", use: "Dependence in daily tasks" },
      { name: "Berg Balance Scale", use: "Balance and falls risk" },
      { name: "10 m walk and 6-minute walk tests", use: "Walking speed and endurance" },
      { name: "Fatigue Severity Scale", use: "Impact of fatigue" }
    ],
    imaging: [
      { modality: "MRI whole spine with contrast", indication: "Urgently for any new cord syndrome", findings: "Excludes compression; shows the lesion and its length [r1,r4]" },
      { modality: "MRI brain and optic nerves", indication: "Looking for multiple sclerosis, NMOSD or MOGAD", findings: "Brain features of multiple sclerosis help predict conversion after partial TM [r4]" },
      { modality: "CSF and blood antibodies", indication: "Cause and relapse risk", findings: "Cells, oligoclonal bands, AQP4-IgG, MOG-IgG [r3,r4]" }
    ]
  },
  differentials: [
    { name: "Metastatic spinal cord compression", id: "metastatic-spinal-cord-compression", distinguishing: "Cancer history and progressive pain; MRI shows epidural tumour." },
    { name: "Traumatic spinal cord injury", id: "spinal-cord-injury", distinguishing: "Clear trauma." },
    { name: "Guillain–Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Areflexia, ascending weakness, no true sensory level." },
    { name: "Multiple sclerosis", id: "multiple-sclerosis", distinguishing: "Lesions separated in time and place, often brain involvement." },
    { name: "Degenerative cervical myelopathy", id: "degenerative-cervical-myelopathy", distinguishing: "Slow progression with cord compression from spondylosis." },
    { name: "Spinal cord infarction", distinguishing: "Very sudden onset, often with pain and vascular risk; guideline review notes spinal infarcts more in older patients [r4]." }
  ],
  redFlags: [
    "Rising sensory level or worsening weakness over hours: stop and get urgent medical review",
    "New breathlessness, shallow or paradoxical breathing, rising respiratory rate, falling vital capacity, weak cough or difficulty swallowing or speaking (cervical or brainstem involvement): activate the rapid response team. SpO2 may fall late (clinical convention)",
    "**Autonomic dysreflexia** with a lesion at T6 or above (sudden high blood pressure, headache, flushing, sweating, blocked nose): stop, sit up, lower legs, loosen tight items, check bladder then bowel then skin, recheck blood pressure every 2–5 minutes and call for emergency medical help [r10]",
    "New visual loss or eye pain (possible NMOSD or MOGAD attack): same-day neurology",
    "Calf swelling, chest pain or sudden breathlessness: possible thromboembolism; do not exercise or massage the limb, escalate at once (clinical convention)",
    "Fever in an immunosuppressed person: urgent medical review",
    "Possible relapse: new or returning weakness, numbness, sensory level, Lhermitte sensation, visual change or bladder change, especially if lasting more than 24 hours without fever or infection (usual convention). Contact neurology the same day, and at once if progressing"
  ],
  management: {
    principles: "Treat as an emergency until compression is excluded, find the cause, give immunotherapy early, and start rehabilitation as soon as the person is stable. Plan around the person's goals, adjust load to fatigue and be honest that recovery is uncertain.",
    medical: [
      { name: "Exclude compression and investigate cause", description: "MRI, CSF and antibody testing following a diagnostic framework [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "High-dose intravenous corticosteroids", description: "Usual first treatment by convention; the guideline review found insufficient evidence for therapies other than those it names, such as plasma exchange. Physio watches glucose, blood pressure, mood, sleep, muscle weakness and infection, which steroids can mask. Doses are changed or stopped only by the medical team.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Plasma exchange", description: "May be considered if the person fails to improve after corticosteroids [r4]. Protect the vascular catheter and check for hypotension before mobilising.", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Long-term immunotherapy for relapsing causes", description: "Rituximab may be considered to reduce relapses in TM due to NMO [r4]; other disease-specific agents are chosen by the neurologist.", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Symptom treatment", description: "Neuropathic pain drugs, antispasticity agents, bladder and bowel care, anticoagulant prophylaxis.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Early respiratory care, positioning and pressure care", description: "Chest assessment, assisted cough, turns, heel and sacral protection and upright tolerance. Extrapolated from spinal cord injury care.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Respiratory muscle training for cervical lesions", description: "Improves respiratory muscle strength in cervical spinal cord injury [r11]; not tested in TM.", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Progressive strengthening, balance and task-specific mobility", description: "Repetitive functional practice matched to ability. A case report described large gains with physiotherapy, but it cannot show what would have happened without it [r5].", evidence: "very-limited", recommendation: "recommended", refs: ["r5"] },
      { name: "Aerobic and strength exercise in the longer term", description: "The spinal cord injury guideline (20 minutes aerobic and strength work twice a week) is a reasonable target once stable [r12]; heat and fatigue may limit it.", evidence: "limited", recommendation: "recommended", refs: ["r12"] },
      { name: "Orthoses, walking aids and wheelchair provision", description: "Ankle–foot orthoses, frames or a wheelchair to keep the person safe and active; review as recovery changes.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Stretching alone to prevent contracture", description: "In neurological conditions stretch for up to seven months gave no clinically important gain in joint range [r13]. Use positioning and active use as well.", evidence: "strong", recommendation: "not-recommended", refs: ["r13"] }
    ],
    education: [
      "Know the signs of relapse and who to ring",
      "Recovery often continues for months; pace effort and rest",
      "If injury level is T6 or above, know the dysreflexia steps and carry a card [r10]",
      "Heat or fever can briefly worsen old symptoms; cool down, and report anything lasting more than a day",
      "Check skin daily where feeling is reduced",
      "Infection precautions matter if on immunosuppressants"
    ]
  },
  safety: {
    beforeTreatment: [
      "MRI has excluded compression and instability, and the team has cleared mobilisation",
      "Latest sensory level and strength compared with the previous session",
      "Blood pressure lying and sitting, heart rate, SpO2, respiratory rate and temperature; vital capacity and cough in cervical or high thoracic lesions (clinical convention)",
      "Blood glucose and mood if on high-dose corticosteroids; dialysis-type catheter secure and no active bleeding on plasma exchange",
      "Thromboprophylaxis and any calf symptoms; platelets and clotting if on anticoagulants or after exchange",
      "Bladder and bowel emptied, skin intact, and pain or spasm level"
    ],
    stopCriteria: [
      "Progression of weakness or a rising sensory level: stop and call the medical team",
      "Signs of autonomic dysreflexia, including a systolic rise of 20–40 mmHg above baseline in adults: sit up, loosen, check bladder then bowel then skin and call for medical help [r10]",
      "Symptomatic hypotension on sitting or standing: lie back with legs raised and inform staff. If there is headache or flushing, check pressure first: high pressure means dysreflexia, so stay upright (clinical convention; follow local policy)",
      "SpO2 below the prescribed target, increased work of breathing or chest pain (clinical convention; follow local policy)",
      "Fever, new eye pain or visual loss, or new severe headache: stop and escalate (clinical convention)"
    ],
    precautions: [
      "Avoid overheating: cool room, paced sets; hydrotherapy only with cool water, continence managed and medical clearance",
      "No heat or ice on areas with reduced sensation",
      "Exercise load reduced during an acute attack and built as neurology stabilises (clinical convention)",
      "Infection control for immunosuppressed people",
      "On or recently off corticosteroids: watch glucose, proximal muscle weakness, mood and infection, and progress load gradually (clinical convention)",
      "Keep weight off red or broken skin, and do not pull on a paralysed arm (clinical convention)",
      "Avoid resisted or mobilising work near a plasma exchange catheter, and no abdominal thrusts or manual techniques without checking fractures, lines and platelets",
      "Electrical stimulation is contraindicated with a pacemaker, suspected thrombosis or pregnancy at the site (clinical convention)",
      "Falls risk: use a belt and aids for first stands and walks"
    ]
  },
  rehab: {
    overview: "Stage by neurological stability, strength and task success. Fatigue guides volume. Doses are typical clinical starting points; no TM-specific dose has been tested in the sources read.",
    stages: [
      {
        name: "Acute ward",
        timeframe: "Days 0–14 (typical)",
        goals: ["Protect breathing, skin and joints", "Start sitting upright"],
        precautions: ["Monitor neurological level", "Blood pressure on sitting up"],
        exercises: [
          { name: "Deep breathing and cough", dosage: "5 breaths with holds, hourly while awake", figure: { pose: "bed-semi", props: ["hospital-bed"] } },
          { name: "Ankle pumps or passive ankle movement", dosage: "10 repetitions hourly", figure: { pose: "ex-bed-ankle-pump" } },
          { name: "Assisted rolling", dosage: "5 each side, with 2–4 hourly position changes", figure: { pose: "ex-bed-roll" } },
          { name: "Sitting on the bed edge", dosage: "5–15 minutes as tolerated", figure: { pose: "bed-edge", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["No neurological worsening for 24–48 hours", "Sits upright without symptomatic hypotension"]
      },
      {
        name: "Early rehabilitation",
        timeframe: "Weeks 2–8 (typical)",
        goals: ["Safe transfers", "Sitting and standing balance", "Start stepping or wheelchair skills"],
        precautions: ["Pace for fatigue", "Protect numb skin"],
        exercises: [
          { name: "Sit-to-stand", dosage: "3 × 5–10, daily, with support as needed", figure: { pose: "ex-sit-to-stand", props: ["chair"] } },
          { name: "Seated reaching balance", dosage: "3 × 10 each direction", figure: { pose: "ex-edge-sit-balance" } },
          { name: "Supported walking", dosage: "Short bouts totalling 10–20 minutes, RPE 11–13", figure: { pose: "frame-walk-r", props: ["walking-frame"] } },
          { name: "Bridging", dosage: "3 × 8–10, 3 days a week", figure: { pose: "ex-bed-bridge" } }
        ],
        progressionCriteria: ["Transfers safely with agreed help", "Recovers from a session by the next day"]
      },
      {
        name: "Community rehabilitation",
        timeframe: "Months 2–6 (typical)",
        goals: ["Independent mobility with the right aid", "Build strength and endurance"],
        precautions: ["Screen for relapse symptoms"],
        exercises: [
          { name: "Stationary cycling", dosage: "10–30 minutes, RPE 11–13, 2–3 days a week", figure: { pose: "ex-static-cycle", props: ["static-cycle"] } },
          { name: "Step-ups", dosage: "3 × 8–12 each leg, 2 days a week", figure: { pose: "ex-step-up", props: ["step"] } },
          { name: "Tandem and weight-shift balance", dosage: "3 × 30 seconds, daily, beside a support", figure: { pose: "ex-tandem-stand" } },
          { name: "Band rowing and arm work", dosage: "3 × 10, 2 days a week", figure: { pose: "ex-row", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Meets walking or wheelchair goal", "Exercises independently twice a week"]
      },
      {
        name: "Long-term self-management",
        timeframe: "6 months onwards",
        goals: ["Participation in work, leisure and sport", "Maintain fitness and prevent complications"],
        precautions: ["Re-assess after any relapse"],
        exercises: [
          { name: "Aerobic exercise", dosage: "20–30 minutes moderate, 2–3 days a week [r12]", figure: { pose: "ex-treadmill-walk", props: ["treadmill"] } },
          { name: "Strength programme", dosage: "3 sets for major working muscles, 2 days a week [r12]", figure: { pose: "ex-squat" } },
          { name: "Dual-task or obstacle practice", dosage: "10 minutes, 2–3 days a week", figure: { pose: "ex-step-over" } }
        ],
        progressionCriteria: ["Self-manages fatigue and relapse plan", "Outcome measures stable or improving"]
      }
    ]
  },
  returnToSport: {
    criteria: [
      "Neurologically stable and cleared by the neurologist",
      "Safe in the sport's balance, falls and heat demands, or in an adapted form",
      "Bladder, skin and fatigue plan in place"
    ],
    tests: ["10 m walk and 6-minute walk", "Berg Balance Scale", "Sport-specific task trial"]
  },
  prognosis: "In the Stockholm cohort, poor functional outcome occurred in 11% and was associated with age over 50 years, transverse lesions and some CSF findings; relapses occurred in 27% of those with idiopathic myelitis [r6]. In a Chinese cohort, a longitudinally extensive lesion was linked with more disability [r8]. AQP4 antibodies raise recurrence risk [r4].",
  prevention: [
    "No proven primary prevention",
    "Relapse prevention with disease-specific immunotherapy where the cause is relapsing [r4]",
    "Prevent secondary complications: skin, bladder, thrombosis and deconditioning"
  ],
  clinicalPearls: [
    "A sensory level is a cord sign: do not call it sciatica.",
    "Re-check the level at each acute session; you may be the first to see progression.",
    "Ask about vision: it can change the diagnosis.",
    "A hot day can unmask old symptoms without a new attack, but check for infection."
  ],
  related: ["multiple-sclerosis", "spinal-cord-injury", "guillain-barre-syndrome", "metastatic-spinal-cord-compression"],
  references: [
    { id: "r1", citation: "Transverse Myelitis Consortium Working Group. Proposed diagnostic criteria and nosology of acute transverse myelitis. Neurology. 2002;59(4):499-505.", pmid: "12236201", doi: "10.1212/wnl.59.4.499", type: "consensus-statement", year: 2002 },
    { id: "r2", citation: "Wingerchuk DM, Banwell B, Bennett JL, et al. International consensus diagnostic criteria for neuromyelitis optica spectrum disorders. Neurology. 2015;85(2):177-89.", pmid: "26092914", doi: "10.1212/WNL.0000000000001729", type: "consensus-statement", year: 2015 },
    { id: "r3", citation: "Banwell B, Bennett JL, Marignier R, et al. Diagnosis of myelin oligodendrocyte glycoprotein antibody-associated disease: International MOGAD Panel proposed criteria. Lancet Neurol. 2023;22(3):268-282.", pmid: "36706773", doi: "10.1016/S1474-4422(22)00431-8", type: "consensus-statement", year: 2023 },
    { id: "r4", citation: "Scott TF, Frohman EM, De Seze J, et al. Evidence-based guideline: clinical evaluation and treatment of transverse myelitis: report of the Therapeutics and Technology Assessment Subcommittee of the American Academy of Neurology. Neurology. 2011;77(24):2128-34.", pmid: "22156988", doi: "10.1212/WNL.0b013e31823dc535", type: "clinical-practice-guideline", year: 2011 },
    { id: "r5", citation: "Onyekere CP, Igwesi-Chidobe CN. Physiotherapy management of acute transverse myelitis in a pediatric patient in a Nigerian hospital: a case report. J Med Case Rep. 2022;16(1):93.", pmid: "35246251", doi: "10.1186/s13256-022-03301-1", type: "other", year: 2022 },
    { id: "r6", citation: "Jonsson DI, Sveinsson O, Moeini N, et al. Incidence, etiology, and long-term outcome of acute myelitis in Stockholm County, Sweden: a population-based study. Neurol Neuroimmunol Neuroinflamm. 2025;12(6):e200472.", pmid: "40924956", doi: "10.1212/NXI.0000000000200472", type: "cohort", year: 2025 },
    { id: "r7", citation: "Krett JD, Filippatou AG, Barreras P, et al. \"Lupus myelitis\" revisited: a retrospective single-center study of myelitis associated with rheumatologic disease. Neurol Neuroimmunol Neuroinflamm. 2025;12(1):e200329.", pmid: "39442039", doi: "10.1212/NXI.0000000000200329", type: "cohort", year: 2025 },
    { id: "r8", citation: "Li R, Qiu W, Lu Z, et al. Acute transverse myelitis in demyelinating diseases among the Chinese. J Neurol. 2011;258(12):2206-13.", pmid: "21590279", doi: "10.1007/s00415-011-6093-y", type: "cohort", year: 2011 },
    { id: "r9", citation: "D'Amico S, Pavone P, Testa G, et al. Secondary scoliosis as a complication of acute transverse myelitis in a child. J Funct Morphol Kinesiol. 2020;5(2):39.", pmid: "33467256", doi: "10.3390/jfmk5020039", type: "other", year: 2020 },
    { id: "r10", citation: "Balik V, Šulla I. Autonomic dysreflexia following spinal cord injury. Asian J Neurosurg. 2022;17(2):165-172.", pmid: "36120615", doi: "10.1055/s-0042-1751080", type: "systematic-review", year: 2022 },
    { id: "r11", citation: "Berlowitz DJ, Tamplin J. Respiratory muscle training for cervical spinal cord injury. Cochrane Database Syst Rev. 2013;2013(7):CD008507.", pmid: "23881660", doi: "10.1002/14651858.CD008507.pub2", type: "systematic-review", year: 2013 },
    { id: "r12", citation: "Martin Ginis KA, van der Scheer JW, Latimer-Cheung AE, et al. Evidence-based scientific exercise guidelines for adults with spinal cord injury: an update and a new guideline. Spinal Cord. 2018;56(4):308-321.", pmid: "29070812", doi: "10.1038/s41393-017-0017-3", type: "clinical-practice-guideline", year: 2018 },
    { id: "r13", citation: "Harvey LA, Katalinic OM, Herbert RD, et al. Stretch for the treatment and prevention of contractures. Cochrane Database Syst Rev. 2017;1(1):CD007455.", pmid: "28146605", doi: "10.1002/14651858.CD007455.pub3", type: "systematic-review", year: 2017 }
  ],
  animation: {
    title: "How transverse myelitis develops",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 40 } },
          { t: 2, pose: "walk-heel-strike", root: { x: 55 } },
          { t: 3.8, pose: "stand", joints: { kneeR: 22, kneeL: 18, trunk: 14 }, root: { x: 45 } },
          { t: 6, pose: "sit", root: { x: 5 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.5, 6], at: "upperBack" }],
        captions: [
          { t: 0, text: "Back pain and tingling start without any injury." },
          { t: 2.4, text: "Over hours to days the legs feel heavy, numb and unsteady." },
          { t: 4.4, text: "This pattern needs emergency assessment to exclude cord compression." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "upperBack", captions: [{ t: 0, text: "Into the thoracic spinal cord." }] },
      {
        type: "closeup", label: "Inflamed cord", duration: 9, scene: "spinal-cord",
        actions: [
          { t: 0, do: "highlight", target: "whiteMatter" },
          { t: 1.0, do: "camera", at: "cordCentre", zoom: 1.4, dur: 1.2 },
          { t: 1.4, do: "inflame", target: "whiteMatter", amount: 0.8 },
          { t: 2.6, do: "oedema", target: "greyMatter" },
          { t: 2.6, do: "label", target: "greyMatter", at: "anteriorHornRight", text: "Swelling across the cord" },
          { t: 4.4, do: "demyelinate", target: "corticospinalTract" },
          { t: 4.4, do: "label", target: "corticospinalTract", at: "corticospinalLeft", text: "Movement signals slowed" },
          { t: 6.0, do: "demyelinate", target: "spinothalamicTract" },
          { t: 6.0, do: "label", target: "spinothalamicTract", text: "Sensation altered" }
        ],
        captions: [
          { t: 0, text: "The cord carries movement and sensation signals past each level." },
          { t: 1.4, text: "Immune cells and antibodies inflame a segment of the cord." },
          { t: 2.8, text: "Swelling spreads across the cord; MRI shows no compressing mass." },
          { t: 4.4, text: "Myelin is stripped, so signals slow or stop." },
          { t: 6.2, text: "The result is weakness, a sensory level and bladder or bowel change." }
        ]
      },
      {
        type: "micro", label: "Myelin", duration: 9, tissue: "cns-myelin",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.6, stage: "immune-attack" }, { t: 3.2, stage: "demyelination" },
          { t: 4.8, stage: "conduction-block" }, { t: 6.4, stage: "remyelination" }, { t: 7.8, stage: "plasticity" }
        ],
        captions: [
          { t: 0, text: "Myelin lets nerve signals travel quickly." },
          { t: 1.6, text: "The immune system attacks myelin in the cord." },
          { t: 3.2, text: "Myelin is lost from a group of fibres." },
          { t: 4.8, text: "Conduction fails even where the axon is still intact." },
          { t: 6.4, text: "Some myelin repairs after inflammation settles." },
          { t: 7.8, text: "Task practice gives spared pathways something to adapt to." }
        ]
      }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N9" }
};
