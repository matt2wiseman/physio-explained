export default {
  id: "meningitis-encephalitis",
  name: "Meningitis and encephalitis",
  shortName: "Meningitis & encephalitis",
  aka: ["meningitis", "encephalitis", "meningoencephalitis", "bacterial meningitis", "viral encephalitis", "autoimmune encephalitis", "brain fever"],
  region: "brain",
  tissues: ["brain"],
  onset: "acute",
  mechanismType: ["infective", "autoimmune"],
  populations: ["infants and young children", "adolescents and young adults", "older adults", "people with weakened immunity"],
  sports: [],
  urgency: "emergency",
  summary: "Inflammation of the brain's coverings or of the brain itself, from infection or autoimmunity. A medical emergency first; survivors may need rehabilitation for weakness, balance, hearing, fatigue and cognition.",
  keyFacts: [
    { label: "Emergency", value: "Suspected bacterial meningitis needs hospital care now; European guidance aims for antibiotics within 1 hour of arrival [r1,r12]" },
    { label: "Classic signs", value: "Fever, neck stiffness and altered mental state together occurred in only 44% of adult bacterial meningitis episodes [r2]" },
    { label: "Key test", value: "Lumbar puncture with CSF analysis; bedside neck signs cannot rule meningitis out [r3]" },
    { label: "Imaging", value: "CT or MRI when indicated; MRI and EEG help in encephalitis" },
    { label: "Typical recovery", value: "From full recovery to lasting disability; in anti-NMDA receptor encephalitis some improve for up to 18 months [r4]" }
  ],
  overview: "Meningitis is inflammation of the meninges, the membranes around the brain and spinal cord. Encephalitis is inflammation of the brain tissue, causing altered behaviour, consciousness, seizures or focal signs. They overlap as meningoencephalitis. Causes include bacteria, viruses, fungi, tuberculosis and autoantibodies [r5,r6].\n\nThis is a medical emergency before it is a physiotherapy problem. Physiotherapists need to recognise it, work within infection-control precautions, and later rehabilitate the wide range of effects, including deafness with vestibular loss, weakness, fatigue and cognitive change.",

  epidemiology: {
    text: "Global modelling estimated 2.51 million new cases of meningitis and 236,000 deaths in 2019, with the greatest burden in children under 5 [r7]. In a Dutch study of adults with community-acquired bacterial meningitis, Streptococcus pneumoniae caused 51% of episodes and Neisseria meningitidis 37%, mortality was 21% and outcome was unfavourable in 34% [r2]. In an English study of 203 people with encephalitis, 42% had an infectious cause (herpes simplex virus most often), 21% an acute immune-mediated cause and 37% no identified cause [r8].",
    riskFactors: {
      intrinsic: ["Very young or older age [r2,r7]", "Weakened immune system (deaths from encephalitis were more likely in immunocompromised people) [r8]", "Ear or sinus infection (linked to worse outcome in adults) [r2]"],
      extrinsic: ["Not vaccinated against meningococcus, pneumococcus or Haemophilus (modifiable) [r7]", "Close contact with meningococcal disease, including crowded living", "Travel and insect-borne viruses for some encephalitides"]
    }
  },

  mechanism: {
    summary: "Organisms reach the meninges or brain through the blood, from nearby ears or sinuses, or along nerves. In autoimmune encephalitis antibodies or immune cells attack the brain. Inflammation swells tissue, raises pressure and can injure vessels, nerves and the inner ear.",
    sequence: [
      "An organism enters the blood or spreads from a nearby site, or an immune attack begins.",
      "It crosses into the cerebrospinal fluid or brain tissue.",
      "The immune response inflames the meninges or brain.",
      "Swelling, poor blood flow and seizures cause headache, fever, neck stiffness or confusion.",
      "Without rapid treatment, pressure, sepsis and brain injury progress.",
      "Recovery leaves some people with hearing, balance, motor or cognitive effects."
    ],
    variants: [
      { name: "Bacterial meningitis", description: "Rapid and life-threatening; pneumococcus and meningococcus are leading causes in adults [r2]." },
      { name: "Viral meningitis", description: "Usually milder and self-limiting (clinical convention), though it can still cause prolonged fatigue and headache." },
      { name: "Infectious encephalitis", description: "Herpes simplex and varicella zoster are important treatable causes [r8]." },
      { name: "Autoimmune encephalitis", description: "For example anti-NMDA receptor encephalitis, with behaviour change, seizures and movement disorders; diagnosis starts from the clinical syndrome [r6]." }
    ]
  },

  anatomy: {
    text: "The brain and cord are wrapped in dura, arachnoid and pia, with cerebrospinal fluid in the subarachnoid space. Cranial nerves cross this space, and the inner ear communicates with it, which explains deafness and vestibular loss after meningitis. Herpes encephalitis typically favours the temporal lobes (textbook pattern).",
    structures: [
      { name: "Meninges and subarachnoid space", role: "Protect the brain and hold cerebrospinal fluid" },
      { name: "Temporal lobes and hippocampus", role: "Memory and language" },
      { name: "Basal ganglia and cortex", role: "Movement and thought" },
      { name: "Cochlea and vestibular system", role: "Hearing and balance" },
      { name: "Brainstem and cranial nerves", role: "Eye movement, face, swallow and arousal" }
    ]
  },

  pathophysiology: {
    tissueDamage: "In bacterial meningitis, experimental studies link the severity of subarachnoid inflammation to outcome, which is the rationale for anti-inflammatory corticosteroids [r9]. Oedema, raised pressure, blocked fluid flow, vessel inflammation and septic shock can all injure brain tissue. In encephalitis the inflammation is within the brain itself.",
    structures: [
      { name: "Meninges", effect: "Inflammation causes headache and neck pain" },
      { name: "Brain tissue", effect: "Oedema, seizures, strokes or focal damage" },
      { name: "Inner ear", effect: "Hearing loss and vestibular failure" },
      { name: "Cranial nerves", effect: "Double vision, facial weakness or swallow problems" }
    ],
    muscles: [
      { name: "Neck extensors", effect: "Protective spasm and pain with neck flexion" },
      { name: "Limb muscles", effect: "Weakness or spasticity from brain injury; disuse wasting and critical illness weakness after intensive care" },
      { name: "Movement control", effect: "Ataxia or abnormal movements, particularly in some autoimmune encephalitis" },
      { name: "Respiratory and bulbar muscles", effect: "Weak cough and aspiration risk if consciousness or brainstem is affected" }
    ],
    cellular: [
      { phase: "Invasion or immune trigger", timing: "Hours to days", description: "Organisms or antibodies reach the nervous system." },
      { phase: "Inflammation and oedema", timing: "Hours to days", description: "Cytokines and immune cells raise capillary permeability and pressure." },
      { phase: "Injury", timing: "Days", description: "Low perfusion, clots and seizures damage neurones." },
      { phase: "Recovery and adaptation", timing: "Weeks to many months", description: "Improvement can continue for up to 18 months in anti-NMDA receptor encephalitis [r4]." }
    ],
    systems: [
      { system: "Cardiovascular and sepsis", effect: "Meningococcal or pneumococcal infection can cause septic shock and clotting disorders." },
      { system: "Limbs and skin", effect: "Meningococcal sepsis can cause skin necrosis, amputations and joint complications (established complication)." },
      { system: "Sensory", effect: "Hearing loss; corticosteroids reduced hearing loss and neurological sequelae in bacterial meningitis trials [r9]." },
      { system: "Cognition and mood", effect: "Memory, attention, behaviour and fatigue problems, especially after encephalitis." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "An acute medical phase is followed by rehabilitation that varies from days to more than a year. Day ranges are illustrative.",
    healing: [
      { phase: "Acute treatment and isolation", startDay: 0, endDay: 21, description: "Antimicrobials or immunotherapy, organ support, seizure control" },
      { phase: "Early recovery", startDay: 7, endDay: 60, description: "Mobility, hearing and balance assessment, cognition" },
      { phase: "Rehabilitation", startDay: 14, endDay: 180, description: "Inpatient and outpatient goals" },
      { phase: "Long-term", startDay: 90, endDay: 545, description: "Ongoing gains and adjustment [r4]" }
    ],
    milestones: [
      { label: "Hearing test", day: 14, note: "Arrange before discharge or soon after (clinical convention)" },
      { label: "Follow-up of function and cognition", day: 90, note: "Includes school or work plan (illustrative)" },
      { label: "Late recovery review", day: 540, note: "Some anti-NMDA receptor encephalitis recovery takes up to 18 months [r4]" }
    ],
    returnToSport: "Gradual, after medical clearance, based on fatigue, balance, hearing and seizure status. Follow local driving rules after seizures."
  },

  clinicalPresentation: {
    symptoms: ["Severe headache", "Fever", "Neck stiffness and light sensitivity", "Confusion, unusual behaviour or memory loss", "Nausea and vomiting"],
    signs: ["Altered consciousness", "Focal neurological deficit or seizure", "Non-blanching rash in meningococcal disease", "Infants: fever, irritability, poor feeding, bulging fontanelle"]
  },

  assessment: {
    subjective: ["Cause (organism or antibody), treatment and time course", "Intensive care stay, seizures and current medicines", "New hearing loss, tinnitus, dizziness or vision change", "Fatigue, headache, sleep, mood and memory (ask family too)", "Premorbid function, school or work, home"],
    observation: ["Arousal, attention, behaviour and tolerance of light and noise", "Skin, wounds and peripheries after sepsis", "Gait, head movement and visual reliance"],
    palpation: ["Neck muscle guarding after the acute phase", "Calf swelling and tenderness", "Joint warmth or effusion (septic or reactive arthritis)"],
    rangeOfMotion: ["Neck range once medically settled", "Ankle and hip range after bed rest or with spasticity"],
    strength: ["MRC sum score if ICU weakness is suspected", "Functional strength: sit-to-stand, step-up"],
    neuro: ["Power, tone, reflexes and coordination", "Cranial nerves including eye movements, facial and swallow", "Vestibular: head impulse test, dynamic visual acuity and gaze stability"],
    functional: ["Transfers, gait and stairs with assistance level", "Balance with eyes open and closed and on foam", "6 minute walk test when stable"],
    specialTests: [
      { name: "Neck stiffness, Kernig and Brudzinski signs", purpose: "Traditional meningeal signs (medical screen)", procedure: "Passive neck flexion; hip and knee manoeuvres, performed by the medical team.", positive: "Resistance or pain; a negative test does not exclude meningitis.", sensitivity: "Kernig 5%, Brudzinski 5%, nuchal rigidity 30%", refs: ["r3"] },
      { name: "Head impulse test", purpose: "Vestibular loss", procedure: "Small fast head turns while the person fixes on a target.", positive: "A catch-up saccade suggests reduced vestibular function on that side.", refs: [] },
      { name: "Dynamic visual acuity", purpose: "Functional effect of vestibular loss", procedure: "Compare eye-chart acuity with the head still and moving.", positive: "A marked drop in lines read with head movement.", refs: [] }
    ],
    clinicalRules: [{ name: "Do not wait for the triad", description: "Treat any two of headache, fever, neck stiffness and altered mental state as an emergency; 95% of adult bacterial meningitis episodes had at least two of these four [r2]. Fewer signs do not exclude it, especially in infants and older people." }],
    outcomeMeasures: [
      { name: "Dizziness Handicap Inventory", use: "Effect of vestibular symptoms" },
      { name: "Berg Balance Scale or mini-BESTest", use: "Balance" },
      { name: "6 minute walk test", use: "Endurance" },
      { name: "Fatigue Severity Scale", use: "Fatigue over time" }
    ],
    imaging: [
      { modality: "Lumbar puncture (CSF)", indication: "Diagnosis, after safety checks", findings: "White cells, glucose, protein, cultures, viral PCR, antibodies (clinical convention)" },
      { modality: "CT head", indication: "Before lumbar puncture in selected people with focal signs or reduced consciousness. Give antibiotics first: waiting for CT then lumbar puncture was linked to delayed treatment [r13] (indications follow local policy)", findings: "Mass effect or complication" },
      { modality: "MRI and EEG", indication: "Encephalitis", findings: "Inflammation, often temporal in herpes (textbook pattern); seizure activity. Part of the initial assessment, and can be normal early [r6]" }
    ]
  },

  differentials: [
    { name: "Subarachnoid haemorrhage", id: "subarachnoid-haemorrhage", distinguishing: "Sudden thunderclap headache with neck stiffness" },
    { name: "Migraine", id: "migraine", distinguishing: "Recurrent pattern without fever or altered consciousness" },
    { name: "Sepsis", id: "sepsis", distinguishing: "Systemic infection that may coexist" },
    { name: "Delirium", id: "delirium", distinguishing: "Fluctuating confusion from non-brain illness; consider encephalitis if unexplained" },
    { name: "Ischaemic stroke", id: "ischaemic-stroke", distinguishing: "Sudden focal deficit, usually without fever" },
    { name: "Brain tumour or abscess", id: "brain-tumour", distinguishing: "Mass on imaging" }
  ],
  redFlags: [
    "Fever with headache, neck stiffness, confusion or a non-blanching rash: call an ambulance immediately",
    "Seizure, falling conscious level or new focal sign: activate emergency response",
    "New hearing loss or vertigo after meningitis: urgent audiology and ENT referral (cochlear ossification can follow)",
    "Relapse of behaviour change, seizures or movement disorder after encephalitis: urgent neurology review [r4]",
    "Cold mottled limbs, low blood pressure or rapid breathing: sepsis emergency"
  ],

  management: {
    principles: "Time-critical medical treatment first. Rehabilitation then follows impairments, not the label: protect the person during confusion, manage fatigue and headache, and retrain balance, strength, fitness and daily tasks with family involvement.",
    medical: [
      { name: "Immediate antibiotics (and antivirals when encephalitis is possible)", description: "Empirical treatment started without waiting for scans or results, then adjusted. Delay in antibiotics is linked to worse outcome [r12,r13]; in herpes simplex encephalitis, starting aciclovir more than 2 days after admission predicted a poor outcome [r14]. Never hold up emergency care for physiotherapy or assessment.", evidence: "limited", recommendation: "recommended", refs: ["r1", "r12", "r13", "r14"] },
      { name: "Dexamethasone in bacterial meningitis", description: "A Cochrane review found less hearing loss and neurological sequelae, without a clear mortality fall overall, with benefit in high-income countries. An individual patient data meta-analysis found benefit unproven apart from a hearing signal.", evidence: "conflicting", recommendation: "recommended", refs: ["r9", "r10"] },
      { name: "Immunotherapy in autoimmune encephalitis", description: "Steroids, immunoglobulin or plasma exchange, then second-line drugs; tumour removal if present. Earlier treatment predicted better outcome in anti-NMDA receptor encephalitis.", evidence: "moderate", recommendation: "recommended", refs: ["r4"] },
      { name: "Isolation and contact prophylaxis", description: "Droplet precautions for suspected meningococcal or unknown bacterial meningitis until cleared by infection control (follow local policy).", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Positioning, respiratory care and early mobility when stable", description: "For reduced consciousness or ICU stay: chest care as indicated, sitting and standing once the team clears activity.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Vestibular rehabilitation", description: "Gaze stability, balance and walking with head turns for vestibular loss. No trial specific to meningitis was found.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Task-specific, strength and aerobic training", description: "Graded to fatigue and headache. Rehabilitation trials after encephalitis are lacking: a review of tropical arboviral encephalitis in children found none testing rehabilitation.", evidence: "very-limited", recommendation: "recommended", refs: ["r11"] },
      { name: "Fatigue and cognitive pacing", description: "Short sessions, rests, one instruction at a time, written reminders.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Vigorous exercise during the febrile acute illness", description: "Do not exercise people with active infection and instability; wait for medical clearance.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Get emergency help for fever with headache, neck stiffness, confusion or rash",
      "Tiredness and memory problems can persist and are real",
      "Ask for a hearing test after meningitis",
      "Check vaccinations with a doctor, including for family and close contacts"
    ]
  },

  rehab: {
    overview: "Start from the person's tolerance, then progress by symptoms, stability and function. A common clinical convention is moderate effort with headache and dizziness that settle within an hour or so; frailer people need more help and rests.",
    stages: [
      {
        name: "Acute hospital",
        timeframe: "While medically unstable to first stable days",
        goals: ["Protect skin, chest and joints", "Start upright tolerance when cleared"],
        precautions: ["Isolation precautions", "Seizure, raised pressure and sepsis observations", "Dim light and low noise"],
        exercises: [
          { name: "Positioning and turns", dosage: "Per unit protocol (clinical convention)", figure: { pose: "bed-side", view: "lateral", props: ["hospital-bed", "pillow"] } },
          { name: "Deep breathing and ankle pumps", dosage: "10 reps hourly while awake if safe (clinical convention)", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit on the bed edge", dosage: "A few minutes, building daily", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Afebrile and haemodynamically stable per team", "Tolerates sitting without worsening neurology"]
      },
      {
        name: "Early rehabilitation",
        timeframe: "Weeks 1–8 (typical)",
        goals: ["Walk safely", "Begin gaze and balance retraining", "Daily tasks"],
        precautions: ["Falls risk with vestibular loss, especially in the dark", "Seizure precautions"],
        exercises: [
          { name: "Sit-to-stand", dosage: "2–3 × 8, daily", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Gaze stability (head turns, eyes on target)", dosage: "30–60 s, 3–5 times a day as tolerated (clinical convention)", figure: { pose: "ex-gaze-stability", view: "lateral" } },
          { name: "Standing balance, feet together then tandem", dosage: "3 × 30 s with support near", figure: { pose: "ex-tandem-stand", view: "lateral" } },
          { name: "Short walks", dosage: "5–15 minutes, 2–3 times a day", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Walks safely with planned aid", "Symptoms settle after sessions"]
      },
      {
        name: "Strength and community mobility",
        timeframe: "Weeks to months",
        goals: ["Rebuild fitness", "Walk outdoors, dual-task, stairs"],
        precautions: ["Monitor fatigue the next day"],
        exercises: [
          { name: "Walking with head turns", dosage: "10 minutes daily", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Stationary cycling", dosage: "15–30 minutes, 3 days a week, moderate RPE (clinical convention)", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Strength circuit", dosage: "2 × 10, 2 days a week", figure: { pose: "ex-split-squat", view: "lateral" } },
          { name: "Stepping over obstacles", dosage: "10 minutes, 3 days a week", figure: { pose: "ex-step-over", view: "lateral" } }
        ],
        progressionCriteria: ["Goal walking distance reached", "Stable fatigue pattern for 2 weeks (clinical convention)"]
      },
      {
        name: "Return to roles and self-management",
        timeframe: "Months to more than a year",
        goals: ["School, work, sport and independence"],
        precautions: ["Hearing and balance limits for swimming, heights and traffic"],
        exercises: [
          { name: "Graded running or sport drills", dosage: "2–3 days a week, progressing if symptom-stable", figure: { pose: "ex-hop", view: "lateral" } },
          { name: "Home gaze and balance maintenance", dosage: "3 days a week", figure: { pose: "ex-tandem-walk", view: "lateral" } },
          { name: "General activity", dosage: "Most days, building towards public health targets", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Meets role demands", "Knows relapse signs and whom to call"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Medical clearance", "Stable seizure status", "Adequate balance, hearing and judgement for the activity", "Fatigue manageable with training"],
    tests: ["Balance test", "Dynamic visual acuity", "6 minute walk or graded exercise test"]
  },
  prognosis: "Bacterial meningitis carries substantial mortality and disability: in adults, older age, low consciousness, systemic illness and pneumococcus predicted a poor outcome [r2]. In anti-NMDA receptor encephalitis, 81% of 252 people followed to 24 months had a good outcome and 12% relapsed within 2 years [r4]. Antibody-associated encephalitis had the worst outcome in one English cohort [r8], so results differ by cause and study.",
  prevention: ["Vaccination against meningococcus, pneumococcus and Haemophilus influenzae type b [r7]", "Prompt prophylaxis for close contacts of meningococcal disease", "Insect-bite protection and travel vaccines where relevant"],
  clinicalPearls: [
    "Dizziness or falls in the dark after meningitis suggests vestibular loss: test both sides",
    "Hearing loss changes how you instruct: face the person and check understanding",
    "Behaviour change after encephalitis may be the main disability; involve psychology early",
    "After meningococcal sepsis, check skin, amputation sites and growth plates in children"
  ],
  related: ["sepsis", "delirium", "bilateral-vestibulopathy", "traumatic-brain-injury", "icu-acquired-weakness", "epilepsy"],

  safety: {
    beforeTreatment: ["Check isolation status and wear the required protective equipment. Suspected meningococcal disease needs droplet precautions, usually until 24 hours of effective antibiotic; tuberculosis needs airborne precautions (follow infection control)", "Cough, suction and other airway treatments expose staff to secretions: use a mask and eye protection, and report unprotected exposure to meningococcus, as prophylaxis may be needed (clinical convention)", "After sepsis, check platelets and clotting, blood pressure support, limb and skin perfusion, and serum sodium (clinical convention)", "Check observations, early warning score, conscious level and latest neurology", "Check seizures, raised pressure signs, lumbar puncture headache, platelets and anticoagulation", "Check hearing, vision and swallow status, lines and drains"],
    stopCriteria: ["Falling conscious level, new neurology or seizure: stop and activate the rapid response team", "Fever with haemodynamic change or breathing difficulty (follow local policy)", "Severe or escalating headache or vomiting", "Observations outside ordered limits (clinical convention; follow local policy)", "In autoimmune encephalitis, sudden changes in heart rate, blood pressure or temperature, or slow or shallow breathing: autonomic instability and hypoventilation can occur [r6]"],
    precautions: ["Raised or at-risk intracranial pressure: keep the head up as ordered, no head-down tipping, limit suction and manual chest techniques to clear need; a nurse manages any ventricular or lumbar drain before moving (clinical convention)", "Agitation or psychiatric symptoms: two staff, quiet setting, no forcing; check suicide and absconding risk (clinical convention)", "Low platelets, abnormal clotting or threatened limbs after sepsis: no percussion, deep pressure or compression devices until cleared (clinical convention)", "Droplet or contact precautions per infection control", "Falls precautions for vestibular loss and confusion", "Protect injured skin and limbs after sepsis"]
  },

  references: [
    { id: "r1", citation: "van de Beek D, Cabellos C, Dzupova O, et al. ESCMID guideline: diagnosis and treatment of acute bacterial meningitis. Clin Microbiol Infect. 2016;22 Suppl 3:S37-62.", pmid: "27062097", doi: "10.1016/j.cmi.2016.01.007", type: "clinical-practice-guideline", year: 2016 },
    { id: "r2", citation: "van de Beek D, de Gans J, Spanjaard L, et al. Clinical features and prognostic factors in adults with bacterial meningitis. N Engl J Med. 2004;351(18):1849-59.", pmid: "15509818", doi: "10.1056/NEJMoa040845", type: "cohort", year: 2004 },
    { id: "r3", citation: "Thomas KE, Hasbun R, Jekel J, et al. The diagnostic accuracy of Kernig's sign, Brudzinski's sign, and nuchal rigidity in adults with suspected meningitis. Clin Infect Dis. 2002;35(1):46-52.", pmid: "12060874", doi: "10.1086/340979", type: "diagnostic-accuracy", year: 2002 },
    { id: "r4", citation: "Titulaer MJ, McCracken L, Gabilondo I, et al. Treatment and prognostic factors for long-term outcome in patients with anti-NMDA receptor encephalitis: an observational cohort study. Lancet Neurol. 2013;12(2):157-65.", pmid: "23290630", doi: "10.1016/S1474-4422(12)70310-1", type: "cohort", year: 2013 },
    { id: "r5", citation: "Venkatesan A, Tunkel AR, Bloch KC, et al. Case definitions, diagnostic algorithms, and priorities in encephalitis: consensus statement of the international encephalitis consortium. Clin Infect Dis. 2013;57(8):1114-28.", pmid: "23861361", doi: "10.1093/cid/cit458", type: "consensus-statement", year: 2013 },
    { id: "r6", citation: "Graus F, Titulaer MJ, Balu R, et al. A clinical approach to diagnosis of autoimmune encephalitis. Lancet Neurol. 2016;15(4):391-404.", pmid: "26906964", doi: "10.1016/S1474-4422(15)00401-9", type: "consensus-statement", year: 2016 },
    { id: "r7", citation: "GBD 2019 Meningitis Antimicrobial Resistance Collaborators. Global, regional, and national burden of meningitis and its aetiologies, 1990-2019: a systematic analysis for the Global Burden of Disease Study 2019. Lancet Neurol. 2023;22(8):685-711.", pmid: "37479374", doi: "10.1016/S1474-4422(23)00195-3", type: "cross-sectional", year: 2023 },
    { id: "r8", citation: "Granerod J, Ambrose HE, Davies NW, et al. Causes of encephalitis and differences in their clinical presentations in England: a multicentre, population-based prospective study. Lancet Infect Dis. 2010;10(12):835-44.", pmid: "20952256", doi: "10.1016/S1473-3099(10)70222-X", type: "cohort", year: 2010 },
    { id: "r9", citation: "Brouwer MC, McIntyre P, Prasad K, et al. Corticosteroids for acute bacterial meningitis. Cochrane Database Syst Rev. 2015;2015(9):CD004405.", pmid: "26362566", doi: "10.1002/14651858.CD004405.pub5", type: "meta-analysis", year: 2015 },
    { id: "r10", citation: "van de Beek D, Farrar JJ, de Gans J, et al. Adjunctive dexamethasone in bacterial meningitis: a meta-analysis of individual patient data. Lancet Neurol. 2010;9(3):254-63.", pmid: "20138011", doi: "10.1016/S1474-4422(10)70023-5", type: "meta-analysis", year: 2010 },
    { id: "r11", citation: "Chow C, Dehority W. Long-Term Outcomes in Children Surviving Tropical Arboviral Encephalitis: A Systematic Review. J Trop Pediatr. 2021;67(2):fmab028.", pmid: "34109400", doi: "10.1093/tropej/fmab028", type: "systematic-review", year: 2021 },
    { id: "r12", citation: "Guery B, Calandra T. Early Antimicrobial Therapy for Sepsis: Does Each Hour Really Count? Semin Respir Crit Care Med. 2019;40(4):447-453.", pmid: "31585471", doi: "10.1055/s-0039-1694970", type: "narrative-review", year: 2019 },
    { id: "r13", citation: "Proulx N, Fréchette D, Toye B, et al. Delays in the administration of antibiotics are associated with mortality from adult acute bacterial meningitis. QJM. 2005;98(4):291-8.", pmid: "15760921", doi: "10.1093/qjmed/hci047", type: "cohort", year: 2005 },
    { id: "r14", citation: "Raschilas F, Wolff M, Delatour F, et al. Outcome of and prognostic factors for herpes simplex encephalitis in adult patients: results of a multicenter study. Clin Infect Dis. 2002;35(3):254-60.", pmid: "12115090", doi: "10.1086/341405", type: "cohort", year: 2002 }
  ],

  animation: {
    title: "How meningitis and encephalitis take hold",
    phases: [
      { type: "moi", label: "Onset", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "person", pose: "sit" },
          { t: 2, actor: "person", pose: "sit-head-hold" },
          { t: 4, actor: "person", pose: "slump-right" },
          { t: 6, actor: "person", pose: "slump-right" }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [2, 6], at: "head" }, { t: [2.6, 4], at: "neck" }],
        captions: [
          { t: 0, text: "Illness can begin like flu and worsen within hours." },
          { t: 2, text: "Severe headache, fever and a stiff neck may appear." },
          { t: 4, text: "Confusion or drowsiness is an emergency: call an ambulance." }
        ] },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "The membranes and brain become inflamed." }] },
      { type: "closeup", label: "Inflammation", duration: 10, scene: "brain-lateral",
        actions: [
          { t: 0, do: "highlight", target: "meninges" },
          { t: 0.2, do: "fade", target: "meninges", to: 0.6, dur: 1 },
          { t: 1.2, do: "inflame", target: "meninges", amount: 1 },
          { t: 1.2, do: "unhighlight", target: "meninges" },
          { t: 1.8, do: "label", target: "meninges", at: "motorLeg", text: "Meningitis: inflamed membranes" },
          { t: 4, do: "fade", target: "meninges", to: 0.2, dur: 0.8 },
          { t: 4.2, do: "inflame", target: "temporalLobe", amount: 0.7 },
          { t: 4.6, do: "label", target: "temporalLobe", text: "Encephalitis: brain tissue" },
          { t: 6.6, do: "oedema", target: "frontalLobe", amount: 0.5 },
          { t: 7, do: "label", target: "frontalLobe", text: "Swelling" },
          { t: 8.2, do: "highlight", target: "brainstem" }
        ],
        captions: [
          { t: 0, text: "Three membranes and a layer of fluid surround the brain." },
          { t: 1.2, text: "In meningitis these membranes become inflamed." },
          { t: 4.2, text: "In encephalitis the brain itself is inflamed, changing thought and behaviour." },
          { t: 6.6, text: "Swelling raises pressure inside the skull." },
          { t: 8.2, text: "Fast medical treatment limits damage." }
        ] },
      { type: "micro", label: "Cells and recovery", duration: 10, tissue: "microcirculation",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.8, stage: "infection" }, { t: 3.6, stage: "cytokine-storm" },
          { t: 5.4, stage: "capillary-leak" }, { t: 7, stage: "hypoperfusion" }, { t: 8.6, stage: "recovery" }
        ],
        captions: [
          { t: 0, text: "Small blood vessels supply the membranes and brain." },
          { t: 1.8, text: "Germs (or an immune attack) trigger a response." },
          { t: 3.6, text: "Immune signals flood the area." },
          { t: 5.4, text: "Vessels leak fluid and the tissue swells." },
          { t: 7, text: "Blood supply can fall, injuring nerve cells." },
          { t: 8.6, text: "With treatment inflammation settles, and recovery continues over months." }
        ] }
    ]
  },
  meta: { lastReviewed: "2026-12", team: "N2" }
};
