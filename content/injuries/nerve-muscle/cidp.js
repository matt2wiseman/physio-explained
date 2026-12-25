export default {
  id: "cidp",
  name: "Chronic inflammatory demyelinating polyneuropathy (CIDP)",
  shortName: "CIDP",
  aka: ["CIDP", "chronic inflammatory demyelinating polyradiculoneuropathy", "chronic relapsing polyneuropathy", "immune neuropathy", "autoimmune neuropathy"],
  region: "nerve-muscle",
  tissues: ["nerve", "immune"],
  onset: "gradual",
  mechanismType: ["autoimmune"],
  populations: ["adults, including older adults", "people with progressive or relapsing weakness and numbness"],
  sports: [],
  urgency: "urgent",
  summary: "A treatable immune neuropathy causing weakness, numbness and lost reflexes that progress or relapse over months. Early immunotherapy matters; physiotherapy rebuilds strength, fitness, balance and function.",
  keyFacts: [
    { label: "Incidence", value: "About 0.33 per 100,000 person-years (pooled estimate, high heterogeneity)" },
    { label: "Prevalence", value: "About 2.8 per 100,000" },
    { label: "Course", value: "Progressive or relapsing over months; symptoms still worsening beyond 8 weeks separate it from typical GBS" },
    { label: "Treatment", value: "Immunoglobulin or corticosteroids first; plasma exchange if these fail" },
    { label: "Exercise", value: "Small studies show strength and aerobic fitness can improve alongside treatment" }
  ],
  overview: "Chronic inflammatory demyelinating polyneuropathy (CIDP, also called chronic inflammatory demyelinating polyradiculoneuropathy) is a rare autoimmune disorder of peripheral nerves and nerve roots. Typical CIDP causes weakness and sensory loss in the limbs, and there are recognised variants that are multifocal, focal, distal, motor only or sensory only [r1]. A course that keeps progressing more than 8 weeks after onset is a reason to consider CIDP rather than Guillain–Barré syndrome (GBS) [r2].\n\nCIDP generally responds to immunotherapy, but many people need long-term treatment and some are left with weakness, fatigue or pain [r3,r4]. Physiotherapists help to measure change objectively, so that relapse and treatment response are not judged by symptoms alone, and to rebuild capacity safely.",

  epidemiology: {
    text: "A meta-analysis found a pooled incidence of 0.33 per 100,000 person-years and a prevalence of 2.81 per 100,000, with large differences between studies partly explained by different diagnostic criteria [r5]. Around a third of people do not respond to the currently available treatments, and many partial responders have residual impairment [r4].",
    riskFactors: {
      intrinsic: ["Adult and older age (clinical observation)", "No single proven genetic or constitutional cause"],
      extrinsic: ["No consistent modifiable trigger has been established (clinical consensus)", "A preceding infection is reported less often than in GBS (clinical convention)"]
    }
  },

  mechanism: {
    summary: "Immune mechanisms damage the myelin and, in some people, the nodes of Ranvier or axons of peripheral nerves and roots. Conduction slows or blocks, giving weakness, sensory loss and reduced reflexes that evolve over months.",
    sequence: [
      "Self-tolerance to components of peripheral nerve breaks down.",
      "Immune cells and antibodies damage myelin, mostly in roots and nerve segments.",
      "Conduction slows or blocks, so weakness, numbness and clumsiness develop over weeks to months.",
      "Reflexes are lost and gait and hand function decline.",
      "With ongoing activity, axons can be lost, which limits recovery.",
      "Treatment can halt activity; repair and retraining follow, sometimes with relapses."
    ],
    variants: [
      { name: "Typical CIDP", description: "Symmetrical proximal and distal weakness with sensory involvement [r1]." },
      { name: "CIDP variants", description: "Multifocal, focal, distal, motor or sensory forms, previously called atypical CIDP [r1]." },
      { name: "Autoimmune nodopathies", description: "Antibodies against cell-adhesion molecules at the node of Ranvier define a separate category, often with a poor response to immunoglobulin [r6,r7]." }
    ]
  },

  anatomy: {
    text: "Peripheral nerves carry motor, sensory and autonomic fibres. Schwann cells form myelin around larger axons; at the nodes of Ranvier and the adjoining paranodes, the membrane proteins that keep the insulation attached let impulses jump quickly. Nerve roots leave the spinal cord before joining to form plexuses and nerves.",
    structures: [
      { name: "Myelin sheath", role: "Insulates the axon for fast conduction." },
      { name: "Nodes and paranodes", role: "Regenerate the impulse and anchor myelin to the axon." },
      { name: "Nerve roots and plexuses", role: "Common sites of enlargement and inflammation." },
      { name: "Large sensory fibres", role: "Carry position sense and vibration, which underpin balance." },
      { name: "Motor axons", role: "Drive muscle contraction and trophic support." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Demyelination slows or blocks conduction; repeated demyelination and repair, or secondary axonal loss, leaves persisting deficits (general nerve pathophysiology). A small subset of people have IgG4 antibodies against paranodal proteins, which can respond poorly to intravenous immunoglobulin [r6]. The discovery of antibodies targeting nodal adhesion molecules led to the category of autoimmune nodopathies [r7].",
    structures: [
      { name: "Myelin", effect: "Segmental loss and slowed conduction." },
      { name: "Paranodes", effect: "Antibody-mediated disruption in some people [r6]." },
      { name: "Sensory fibres", effect: "Numbness, sensory ataxia and pain." },
      { name: "Axons", effect: "Loss in long-standing or severe disease limits recovery." }
    ],
    muscles: [
      { name: "Proximal and distal limb muscles", effect: "Weakness affecting stairs, rising from a chair and grip." },
      { name: "Ankle dorsiflexors", effect: "Foot drop and trips." },
      { name: "Hand intrinsics", effect: "Loss of dexterity and grip." },
      { name: "All weak muscles", effect: "Disuse atrophy and lower endurance on top of neuropathic weakness." }
    ],
    cellular: [
      { phase: "Immune activation", timing: "Before and during relapse", description: "Autoreactive immune responses against nerve components [r7]." },
      { phase: "Demyelination and conduction block", timing: "Active phase, weeks to months", description: "Myelin damage slows or blocks impulses (general pathophysiology)." },
      { phase: "Remyelination", timing: "After effective treatment", description: "Schwann cells repair myelin and conduction improves (general nerve biology)." },
      { phase: "Axonal loss and reinnervation", timing: "Months to years", description: "Surviving units sprout; lost axons recover slowly or not at all (general nerve biology)." }
    ],
    systems: [
      { system: "Nervous", effect: "Sensory ataxia, neuropathic pain and fatigue affect balance and confidence." },
      { system: "Musculoskeletal", effect: "Disuse, deconditioning, altered gait and secondary joint strain; corticosteroids add myopathy and bone loss risk (clinical convention)." },
      { system: "Cardiorespiratory", effect: "Reduced fitness; breathing weakness is uncommon but screen when bulbar or proximal weakness is severe (clinical convention)." },
      { system: "Psychological and social", effect: "Uncertainty from fluctuation, repeated infusions, and effects on work and mood." }
    ]
  },

  grading: {
    system: "European Academy of Neurology/Peripheral Nerve Society diagnostic certainty (2021)",
    grades: [
      { grade: "CIDP", description: "Clinical and electrodiagnostic criteria are met [r1]." },
      { grade: "Possible CIDP", description: "A lower level of diagnostic certainty; supportive investigations help [r1]." }
    ]
  },

  timeframes: {
    summary: "CIDP has no fixed healing time. The day ranges show a typical course of induction, recovery and maintenance and differ greatly between people (clinical convention).",
    healing: [
      { phase: "Diagnosis and induction treatment", startDay: 0, endDay: 90, description: "Immunotherapy started and response measured." },
      { phase: "Recovery and reconditioning", startDay: 30, endDay: 365, description: "Function improves as conduction returns; residual deficits emerge." },
      { phase: "Maintenance and monitoring", startDay: 180, endDay: 1825, description: "Dose review, attempts to reduce treatment and watching for relapse." }
    ],
    milestones: [
      { label: "First formal response review", day: 90, note: "Strength, grip and disability scores (clinical convention)" },
      { label: "Consider dose or treatment review", day: 180, note: "Clinical convention" },
      { label: "Annual functional review", day: 365, note: "Clinical convention" }
    ],
    returnToSport: "Return to work, sport and driving depends on stable strength, sensation, balance and fatigue, not on dates; follow local driving rules."
  },

  clinicalPresentation: {
    symptoms: ["Weakness climbing stairs, rising or gripping", "Numbness or tingling in hands and feet", "Unsteadiness, especially in the dark", "Fatigue", "Neuropathic pain in some people"],
    signs: ["Symmetrical proximal and distal weakness in typical CIDP", "Reduced or absent reflexes", "Impaired vibration or joint position sense", "Foot drop or wide-based, unsteady gait"]
  },

  assessment: {
    subjective: [
      "Onset, speed, relapses and remissions.",
      "Timing of infusions or tablets and whether function wears off before the next dose.",
      "Falls, trips, hand function and daily roles.",
      "Fatigue, pain, mood and sleep.",
      "Steroid side effects, diabetes and thrombosis history (affect exercise and treatment)."
    ],
    observation: ["Gait pattern, foot drop and use of aids.", "Muscle wasting in hands and shins.", "Skin and feet in people with sensory loss."],
    palpation: ["Calf tenderness or swelling, especially after immunoglobulin (thrombosis screen).", "Muscle bulk and tone, which is normal or low."],
    rangeOfMotion: ["Ankle dorsiflexion with knee straight.", "Finger and thumb range where hand weakness is present."],
    strength: ["MRC sum score at each visit.", "Grip strength with a dynamometer, recorded at a consistent time in the dosing cycle.", "Sit-to-stand and heel/toe walking as functional strength markers."],
    neuro: ["Reflexes.", "Vibration, joint position and light touch.", "Romberg test for sensory ataxia."],
    functional: ["10 m walk and 6-minute walk.", "Timed sit-to-stand.", "Berg Balance Scale or Mini-BESTest.", "Hand dexterity test such as nine-hole peg."],
    specialTests: [
      { name: "Grip strength dynamometry", purpose: "Track response and relapse", procedure: "Same device, position and time in the treatment cycle; record best of three.", positive: "A meaningful fall from the person's own baseline prompts review; trials have used a gain of 8 kPa or more as one marker of response [r4].", refs: ["r4"] },
      { name: "MRC sum score", purpose: "Overall strength", procedure: "Grade six muscle groups on each side from 0 to 5.", positive: "A fall from baseline suggests relapse (clinical convention).", refs: [] }
    ],
    clinicalRules: [],
    outcomeMeasures: [
      { name: "Adjusted INCAT disability score", use: "Arm and leg disability; a change of 1 point or more defined improvement or relapse in trials [r8,r4]." },
      { name: "Inflammatory Rasch-built Overall Disability Scale (I-RODS)", use: "Patient-reported activity limitation [r4]." },
      { name: "Grip strength and MRC sum score", use: "Objective serial change." },
      { name: "Fatigue Severity Scale", use: "Track fatigue, which training studies have targeted [r9]." }
    ],
    imaging: [
      { modality: "Nerve conduction studies", indication: "Core diagnostic test", findings: "Demyelinating features meeting guideline criteria [r1]." },
      { modality: "Cerebrospinal fluid, MRI or ultrasound of roots and plexus", indication: "Supportive investigations when uncertain", findings: "Raised protein or enlarged or enhancing nerves support the diagnosis [r1]." },
      { modality: "Blood tests including paraprotein and nodal antibodies", indication: "Exclude mimics and identify nodopathy", findings: "May point to another neuropathy or an autoimmune nodopathy [r6]." }
    ]
  },

  differentials: [
    { name: "Guillain–Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Acute, usually plateauing by 4 weeks; progression past 8 weeks favours acute-onset CIDP [r2]." },
    { name: "Charcot–Marie–Tooth disease", id: "charcot-marie-tooth-disease", distinguishing: "Lifelong slow course, family history and foot deformity." },
    { name: "Diabetic neuropathy", id: "diabetic-peripheral-neuropathy", distinguishing: "Length-dependent sensory predominance; diabetes can coexist." },
    { name: "Motor neurone disease", id: "motor-neurone-disease", distinguishing: "Upper motor neurone signs, fasciculation and no sensory loss (compare with motor CIDP)." },
    { name: "Cervical myelopathy", id: "degenerative-cervical-myelopathy", distinguishing: "Brisk reflexes and long tract signs." },
    { name: "Paraprotein-related neuropathy and multifocal motor neuropathy", distinguishing: "Blood and electrodiagnostic results [r6]." }
  ],
  redFlags: [
    "Rapid worsening over days, breathing or swallowing difficulty: call an ambulance or activate the rapid response team.",
    "After immunoglobulin, sudden chest pain, breathlessness, one-sided weakness or a swollen calf: possible thrombosis; emergency review (clinical convention).",
    "Severe headache with neck stiffness after immunoglobulin: urgent medical review (clinical convention).",
    "Fever or signs of infection while on steroids or other immunosuppressants: urgent review.",
    "Clear fall in strength, grip or walking before the next dose: tell the neurology team promptly."
  ],

  management: {
    principles: "Confirm the diagnosis, start immunotherapy, measure response objectively and use the lowest effective treatment. The guideline supports multidisciplinary care for pain [r1]. Physiotherapy sits alongside medical treatment and does not replace it.",
    medical: [
      { name: "Intravenous immunoglobulin (IVIg)", description: "Strongly recommended as initial treatment in typical CIDP and variants, and advised first line for motor CIDP [r1]. In a trial of 117 people, 54% on IVIg versus 21% on placebo improved and maintained it to week 24; headache, fever and raised blood pressure were common adverse events [r8].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r8"] },
      { name: "Corticosteroids", description: "Strongly recommended as an initial option [r1]. Monitor blood glucose, blood pressure, bone health, mood, sleep and proximal muscle weakness. The guideline favours immunoglobulin first for motor CIDP [r1], so report any new weakness after steroids start. Long-term corticosteroids must not be stopped suddenly (clinical convention).", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Plasma exchange", description: "Strongly recommended if immunoglobulin and corticosteroids are ineffective [r1].", evidence: "moderate", recommendation: "recommended", refs: ["r1"] },
      { name: "Subcutaneous immunoglobulin for maintenance", description: "In a trial of 172 people, relapse or withdrawal over 24 weeks was 39% and 33% on two doses versus 63% on placebo [r10].", evidence: "strong", recommendation: "recommended", refs: ["r1", "r10"] },
      { name: "Efgartigimod", description: "Among responders to open-label treatment, relapse occurred in 28% versus 54% on placebo in a phase 2 withdrawal trial [r4]. Availability and funding vary by country.", evidence: "moderate", recommendation: "consider", refs: ["r4", "r7"] },
      { name: "Periodic review of the need for ongoing IVIg", description: "A review notes that a proportion of people show no objective worsening after stopping, so periodic, measured trials of dose reduction are discussed [r3].", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Neuropathic pain medicines", description: "A good practice point, with multidisciplinary management [r1]. Watch for dizziness and sedation.", evidence: "expert-opinion", recommendation: "consider", refs: ["r1"] }
    ],
    physio: [
      { name: "Aerobic and resistance training", description: "In 18 people on subcutaneous immunoglobulin, 12 weeks each of aerobic cycling and resistance training, three times weekly, increased peak oxygen uptake by 11% and knee and elbow strength by 14%; there was no randomised control group [r11]. A systematic review of small studies of GBS and CIDP found improved fatigue and function [r12].", evidence: "limited", recommendation: "recommended", refs: ["r11", "r12"] },
      { name: "Cycle training for severe fatigue", description: "A 12-week programme with 16 people with GBS and 4 with CIDP seemed well tolerated and fatigue fell 20% [r9].", evidence: "very-limited", recommendation: "consider", refs: ["r9"] },
      { name: "Balance, gait and task-specific practice", description: "Target sensory ataxia and foot drop with progressive balance and walking practice (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Orthoses, aids and foot care", description: "Ankle-foot orthosis for foot drop, stick or frame where needed, hand aids, and daily foot checks for sensory loss.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Serial objective monitoring", description: "Record strength, grip and walking at consistent points in the treatment cycle and share trends with the neurologist.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Rest only, or avoiding exercise for fear of relapse", description: "Supervised training studies did not report harm that would justify avoiding exercise; overexertion should still be avoided (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "CIDP is treatable, and measuring strength helps your team choose the right dose.",
      "Exercise helps fitness and strength but is not a substitute for immune treatment.",
      "Note any wearing-off before the next dose and any new symptoms.",
      "Protect numb feet and hands, and light the way at night."
    ]
  },

  rehab: {
    overview: "Work with the treatment cycle. Start below the person's current capacity, progress when there is no next-day loss of strength or unusual fatigue, and step back during relapse. Doses are clinical conventions; the trial used 12-week blocks three times weekly [r11].",
    stages: [
      {
        name: "Active disease or relapse",
        timeframe: "While weakness is progressing or treatment is being established",
        goals: ["Maintain range and safe mobility", "Prevent falls", "Record a clear baseline"],
        precautions: ["No maximal strengthening while weakness is advancing (clinical convention)", "Avoid sessions that cause next-day loss of strength"],
        exercises: [
          { name: "Range of motion and calf stretching", dosage: "3 × 30 s per muscle, daily", figure: { pose: "long-sit", view: "lateral", props: ["mat"] } },
          { name: "Gentle sit-to-stand", dosage: "1–2 × 5 reps, using arms if needed", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Supported walking with an aid", dosage: "Short bouts several times daily", figure: { pose: "stick-walk", view: "lateral", props: ["walking-stick"] } }
        ],
        progressionCriteria: ["Strength stable for at least 2 weeks or improving on treatment (clinical convention)", "Medical team happy to progress"]
      },
      {
        name: "Rebuild strength and fitness",
        timeframe: "Weeks to months after response",
        goals: ["Increase strength and aerobic capacity", "Improve balance and hand function"],
        precautions: ["Increase one variable at a time", "Schedule hard sessions away from infusion days if they cause side effects"],
        exercises: [
          { name: "Cycle ergometer", dosage: "20–30 minutes, 3 times weekly, moderate to somewhat hard (RPE 3–5 of 10)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Knee extension and elbow resistance work", dosage: "2–3 × 8–12 reps, 3 times weekly, each side", cues: "Train each side separately to expose asymmetry.", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Sit-to-stand and step-up", dosage: "2–3 × 8–12 reps", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Tandem and single-leg balance with support", dosage: "3 × 30 s each, daily", figure: { pose: "ex-tandem-stand", view: "anterior" } },
          { name: "Grip and dexterity practice", dosage: "5–10 minutes daily with rests", figure: { pose: "ex-grip", view: "lateral" } }
        ],
        progressionCriteria: ["No next-day weakness", "Gains on grip, sit-to-stand or walk tests", "Balance improving"]
      },
      {
        name: "Community function",
        timeframe: "Months",
        goals: ["Walking endurance", "Work and leisure tasks", "Independent programme"],
        precautions: ["Check feet after longer walks"],
        exercises: [
          { name: "Walking programme", dosage: "Build to 30 minutes, most days", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Tandem walking", dosage: "3–5 lengths, 3 times weekly beside a rail", figure: { pose: "ex-tandem-walk", view: "lateral" } },
          { name: "Task practice", dosage: "Stairs, carrying and reaching, 2–3 times weekly", figure: { pose: "ex-task-reach", view: "lateral" } }
        ],
        progressionCriteria: ["Manages daily demands with stable fatigue", "Can self-monitor and adjust"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Maintain fitness", "Detect relapse early"],
        precautions: ["Report decline before changing training"],
        exercises: [
          { name: "Aerobic activity of choice", dosage: "About 150 minutes a week of moderate activity as tolerated", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Strength sessions", dosage: "2 × weekly", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Home strength and grip check", dosage: "Weekly, same day and time", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Stable measures across treatment cycles", "Knows when to contact the team"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Strength and balance stable across a treatment cycle", "Sensation and vision strategies adequate for the activity", "Tolerates sport-level effort without delayed fatigue"],
    tests: ["6-minute walk test", "Grip strength", "Single-leg balance", "Sport or work task trial"]
  },
  prognosis: "Many people respond to immunotherapy but need long-term treatment; about two-thirds are reported to need long-term IVIg [r10]. Around a third do not respond to current treatments and partial responders often keep some impairment [r4]. Relapse is possible when treatment is reduced or withdrawn [r10,r4].",
  prevention: ["No known way to prevent CIDP", "Prevent falls, foot injury and deconditioning; monitor for relapse"],
  clinicalPearls: [
    "A consistent measure at the same point in the infusion cycle is more useful than how the person feels on the day.",
    "Poor response to immunoglobulin should prompt review of the diagnosis and nodal antibodies [r6].",
    "Unsteadiness in the dark often reflects sensory ataxia; strengthen and also train balance.",
    "Proximal weakness on corticosteroids may be steroid myopathy rather than relapse (clinical convention)."
  ],
  related: ["guillain-barre-syndrome", "charcot-marie-tooth-disease", "diabetic-peripheral-neuropathy", "motor-neurone-disease"],

  safety: {
    beforeTreatment: [
      "Ask about change since the last session, timing of the last infusion or tablet and any new breathing or swallowing symptom.",
      "Screen for relapse or wearing-off: falling grip or MRC score, more trips, harder stairs or rising from a chair, spreading numbness or poorer balance; report a clear change to the neurology team before progressing (clinical convention).",
      "Check for headache, fever, chest pain or calf swelling after immunoglobulin, and blood glucose and blood pressure for people on corticosteroids (clinical convention; follow local policy).",
      "Note apheresis or central line sites after plasma exchange and protect them.",
      "Review falls, foot skin and orthosis fit."
    ],
    stopCriteria: [
      "Chest pain, new breathlessness, new neurological signs or a swollen painful calf: stop and seek emergency care (clinical convention).",
      "New or rapidly increasing weakness, difficulty swallowing or breathlessness lying flat: stop and contact the medical team urgently (clinical convention; follow local policy). If breathing or swallowing is affected, check vital capacity and cough; a normal SpO2 does not exclude respiratory muscle weakness (clinical convention).",
      "Dizziness, faintness or excessive breathlessness during exercise: stop, sit and reassess (clinical convention).",
      "Loss of strength or marked fatigue the next day: reduce load and tell the neurology team (clinical convention)."
    ],
    precautions: [
      "Do not push muscles to failure during active disease (clinical convention).",
      "Sensory loss: check skin after orthoses, exercise and hot or cold applications.",
      "Corticosteroids: protect against high-impact and heavy spinal loading if bone density is low (clinical convention).",
      "Immunosuppression: follow infection-control advice and avoid shared equipment without cleaning.",
      "Have a stable support within reach for all balance work."
    ]
  },

  references: [
    { id: "r1", citation: "Van den Bergh PYK, van Doorn PA, Hadden RDM, et al. European Academy of Neurology/Peripheral Nerve Society guideline on diagnosis and treatment of chronic inflammatory demyelinating polyradiculoneuropathy: report of a joint task force-second revision. Eur J Neurol. 2021;28(11):3556-3583.", pmid: "34327760", doi: "10.1111/ene.14959", type: "clinical-practice-guideline", year: 2021 },
    { id: "r2", citation: "van Doorn PA, Van den Bergh PYK, Hadden RDM, et al. European Academy of Neurology/Peripheral Nerve Society Guideline on diagnosis and treatment of Guillain-Barré syndrome. Eur J Neurol. 2023;30(12):3646-3674.", pmid: "37814552", doi: "10.1111/ene.16073", type: "clinical-practice-guideline", year: 2023 },
    { id: "r3", citation: "Dalakas MC. Update on intravenous immunoglobulin in neurology: modulating neuro-autoimmunity, evolving factors on efficacy and dosing and challenges on stopping chronic IVIg therapy. Neurotherapeutics. 2021;18(4):2397-2418.", pmid: "34766257", doi: "10.1007/s13311-021-01108-4", type: "narrative-review", year: 2021 },
    { id: "r4", citation: "Allen JA, Lin J, Basta I, et al. Safety, tolerability, and efficacy of subcutaneous efgartigimod in patients with chronic inflammatory demyelinating polyradiculoneuropathy (ADHERE): a multicentre, randomised-withdrawal, double-blind, placebo-controlled, phase 2 trial. Lancet Neurol. 2024;23(10):1013-1024.", pmid: "39304241", doi: "10.1016/S1474-4422(24)00309-0", type: "rct", year: 2024 },
    { id: "r5", citation: "Broers MC, Bunschoten C, Nieboer D, et al. Incidence and prevalence of chronic inflammatory demyelinating polyradiculoneuropathy: a systematic review and meta-analysis. Neuroepidemiology. 2019;52(3-4):161-172.", pmid: "30669140", doi: "10.1159/000494291", type: "meta-analysis", year: 2019 },
    { id: "r6", citation: "Querol L, Devaux J, Rojas-Garcia R, et al. Autoantibodies in chronic inflammatory neuropathies: diagnostic and therapeutic implications. Nat Rev Neurol. 2017;13(9):533-547.", pmid: "28708133", doi: "10.1038/nrneurol.2017.84", type: "narrative-review", year: 2017 },
    { id: "r7", citation: "Caballero-Ávila M, Pascual-Goñi E, Lleixà C, et al. The changing landscape of primary autoimmune neuropathies. Nat Rev Neurol. 2025;21(10):544-555.", pmid: "40913126", doi: "10.1038/s41582-025-01133-3", type: "narrative-review", year: 2025 },
    { id: "r8", citation: "Hughes RAC, Donofrio P, Bril V, et al. Intravenous immune globulin (10% caprylate-chromatography purified) for the treatment of chronic inflammatory demyelinating polyradiculoneuropathy (ICE study): a randomised placebo-controlled trial. Lancet Neurol. 2008;7(2):136-144.", pmid: "18178525", doi: "10.1016/S1474-4422(07)70329-0", type: "rct", year: 2008 },
    { id: "r9", citation: "Garssen MPJ, Bussmann JBJ, Schmitz PIM, et al. Physical training and fatigue, fitness, and quality of life in Guillain-Barré syndrome and CIDP. Neurology. 2004;63(12):2393-2395.", pmid: "15623709", doi: "10.1212/01.wnl.0000148589.87107.9c", type: "cohort", year: 2004 },
    { id: "r10", citation: "van Schaik IN, Bril V, van Geloven N, et al. Subcutaneous immunoglobulin for maintenance treatment in chronic inflammatory demyelinating polyneuropathy (PATH): a randomised, double-blind, placebo-controlled, phase 3 trial. Lancet Neurol. 2018;17(1):35-46.", pmid: "29122523", doi: "10.1016/S1474-4422(17)30378-2", type: "rct", year: 2018 },
    { id: "r11", citation: "Markvardsen LH, Overgaard K, Heje K, et al. Resistance training and aerobic training improve muscle strength and aerobic capacity in chronic inflammatory demyelinating polyneuropathy. Muscle Nerve. 2018;57(1):70-76.", pmid: "28345260", doi: "10.1002/mus.25652", type: "cohort", year: 2018 },
    { id: "r12", citation: "De León-Muñoz A, Ávila-Gandía V, Andreu-Caravaca L. Impact of physical exercise programs on fatigue and functional capacity in people with Guillain-Barré syndrome and chronic inflammatory demyelinating polyneuropathy: a systematic review. Arch Phys Med Rehabil. 2026;107(5):1067-1078.", pmid: "41038424", doi: "10.1016/j.apmr.2025.09.013", type: "systematic-review", year: 2026 }
  ],

  animation: {
    title: "How CIDP develops",
    phases: [
      {
        type: "moi", label: "Onset", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient-older" }],
        keyframes: [
          { t: 0, actor: "person", pose: "walk-heel-strike", root: { x: -70 } },
          { t: 2, actor: "person", pose: "foot-drop-walk", root: { x: -30 } },
          { t: 3.8, actor: "person", pose: "stick-walk", root: { x: 0 } },
          { t: 5.5, actor: "person", pose: "stick-walk", joints: { trunk: 10, neck: 14 }, root: { x: 10 } },
          { t: 7, actor: "person", pose: "stick-walk", joints: { trunk: 10, neck: 20 } }
        ],
        props: [{ id: "stick", type: "walking-stick" }],
        highlights: [{ t: [1.5, 7], at: "calfR" }, { t: [3.8, 7], at: "handR" }],
        captions: [
          { t: 0, text: "Over weeks to months, walking slowly becomes harder." },
          { t: 2, text: "The feet catch as ankle muscles weaken." },
          { t: 3.8, text: "Numb feet and hands make balance and buttons difficult." },
          { t: 5.5, text: "Symptoms still worsening after two months need a neurology review." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "calfR", captions: [{ t: 0, text: "Zooming in to a nerve in the leg." }] },
      {
        type: "closeup", label: "The nerve", duration: 9, scene: "peripheral-nerve",
        actions: [
          { t: 0, do: "highlight", target: "nerve" },
          { t: 0.2, do: "camera", at: "distalNerve", zoom: 1.4, dur: 1.2 },
          { t: 0.4, do: "label", target: "nerve", at: "distalNerve", text: "Myelinated nerve" },
          { t: 2.2, do: "inflame", target: "nerve", amount: 0.7 },
          { t: 2.2, do: "label", target: "nerve", at: "distalNerve", text: "Immune attack" },
          { t: 4.2, do: "demyelinate", target: "nerve" },
          { t: 4.2, do: "label", target: "nerve", at: "distalNerve", text: "Signals slow or block" },
          { t: 6.6, do: "reset", target: "nerve", dur: 1.5 },
          { t: 6.6, do: "label", target: "nerve", at: "distalNerve", text: "Treatment allows repair" }
        ],
        captions: [
          { t: 0, text: "Myelin lets signals travel quickly to and from the legs." },
          { t: 2.2, text: "The immune system inflames the nerve and its roots." },
          { t: 4.2, text: "Myelin is damaged, so signals slow or fail to arrive." },
          { t: 6.6, text: "Immune treatment can stop the attack and let myelin repair, though not always fully." }
        ]
      },
      {
        type: "micro", label: "Myelin & axon", duration: 9, tissue: "nerve", variant: "immune-chronic",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.6, stage: "immune-attack" }, { t: 3.2, stage: "demyelination" }, { t: 5, stage: "axonal-injury" }, { t: 6.8, stage: "remyelination" }],
        captions: [
          { t: 0, text: "Healthy Schwann cells wrap the axon in myelin." },
          { t: 1.6, text: "The immune system attacks parts of the nerve." },
          { t: 3.2, text: "Immune damage strips segments of myelin." },
          { t: 5, text: "If activity continues, axons can be lost and recovery becomes limited." },
          { t: 6.8, text: "Treatment lets Schwann cells repair myelin. Lost axons recover slowly or not at all." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N10" }
};
