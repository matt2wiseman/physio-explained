export default {
  id: "myasthenia-gravis",
  name: "Myasthenia gravis",
  shortName: "Myasthenia gravis",
  aka: ["MG", "autoimmune myasthenia", "ocular myasthenia", "generalised myasthenia"],
  region: "nerve-muscle",
  tissues: ["muscle", "nerve", "lung"],
  onset: "acute-or-gradual",
  mechanismType: ["autoimmune"],
  populations: ["adults of any age", "early-adult women and older men most often", "juvenile forms less common"],
  sports: [],
  urgency: "urgent",
  summary: "An autoimmune block at the nerve–muscle junction causing fluctuating, fatigable weakness of eyes, face, swallowing, limbs or breathing. Usually treatable; a myasthenic crisis is an emergency.",
  keyFacts: [
    { label: "Prevalence", value: "About 12 per 100,000 people worldwide (meta-analysis)" },
    { label: "Hallmark", value: "Weakness that worsens with use and fluctuates through the day" },
    { label: "Antibodies", value: "About 85% of generalised cases have acetylcholine receptor antibodies" },
    { label: "Emergency", value: "Myasthenic crisis (breathing or swallowing failure), in about 15–20% at some time" },
    { label: "Care", value: "Symptom medicine, immunotherapy, thymectomy in selected people, and paced exercise" }
  ],
  overview: "In myasthenia gravis (MG), antibodies attack proteins on the muscle side of the nerve–muscle junction, most often the acetylcholine receptor [r1]. Signals fail more as a muscle keeps working, so weakness fluctuates and fatigues. It may stay in the eyes or become generalised, affecting speech, swallowing, limbs and breathing [r2].\n\nTreatment aims for remission or only mild symptoms with near-normal function [r1]. The physiotherapist helps with safe activity, breathing assessment and support, function and pacing, and watches for signs of worsening. Some medicines and infections can make MG worse, so check them [r2,r3].",

  epidemiology: {
    text: "A meta-analysis estimated worldwide prevalence at about 12.4 per 100,000 [r4]. Onset in women peaks in the third decade, while men have two peaks, in the third and sixth decades [r2]. About 85% of people with generalised MG have acetylcholine receptor antibodies, and some of the rest have muscle-specific kinase (MuSK) antibodies [r2].",
    riskFactors: {
      intrinsic: ["Thymoma or thymic abnormality [r1]", "Other autoimmune disease (clinical convention)"],
      extrinsic: ["Infection can trigger worsening [r5]", "Some medicines, including immune checkpoint inhibitors and penicillamine [r2]"]
    }
  },

  mechanism: {
    summary: "Antibodies reduce the number or function of receptors at the neuromuscular junction, so fewer nerve signals produce a muscle contraction, especially with repeated use.",
    sequence: [
      "The immune system makes antibodies against junction proteins, often the acetylcholine receptor [r1].",
      "Receptors are blocked or lost and the muscle membrane is damaged [r2].",
      "Acetylcholine release naturally falls with repeated firing, so transmission begins to fail.",
      "Weakness appears after use and eases with rest.",
      "Infection, surgery or medicines can tip weakness into crisis [r3,r5]."
    ],
    variants: [
      { name: "Ocular MG", description: "Ptosis and double vision only; may generalise [r3]." },
      { name: "Generalised AChR-antibody MG", description: "Eyes, bulbar, limb and sometimes respiratory weakness [r2]." },
      { name: "MuSK-antibody MG", description: "Often bulbar and neck weakness (clinical convention), with a higher risk of crisis [r5]; pyridostigmine may help less or worsen [r2]." },
      { name: "Thymoma-associated MG", description: "Linked to a thymic tumour; thymus assessment is needed [r1]." },
      { name: "Immune checkpoint inhibitor MG", description: "Often severe with a high rate of respiratory crises; may overlap with myositis and myocarditis [r3]." }
    ]
  },

  anatomy: {
    text: "Each motor nerve ending releases acetylcholine into a narrow gap. Receptors in folds of the muscle membrane respond and trigger contraction, and the enzyme acetylcholinesterase breaks the transmitter down. The thymus, in the chest behind the sternum, takes part in the immune abnormality in many people.",
    structures: [
      { name: "Motor nerve terminal", role: "Releases acetylcholine." },
      { name: "Postsynaptic membrane with acetylcholine receptors", role: "Turns the chemical signal into muscle excitation." },
      { name: "Acetylcholinesterase", role: "Ends the signal; blocked by pyridostigmine." },
      { name: "Eyelid and eye muscles", role: "Commonly the first affected." },
      { name: "Bulbar and respiratory muscles", role: "Swallowing, speech, airway protection and breathing." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Antibodies impair transmission at the postsynaptic membrane, reducing available receptors [r2]. The muscle and nerve are otherwise largely intact, so strength can recover with rest and treatment.\n\nThe usual safety margin of neuromuscular transmission is reduced, which is why some medicines that have little effect on others cause serious weakness in MG [r2].",
    structures: [
      { name: "Acetylcholine receptor", effect: "Blocked, internalised or destroyed [r2]." },
      { name: "Muscle-specific kinase", effect: "Antibodies disturb receptor clustering (general immunology)." },
      { name: "Thymus", effect: "Hyperplasia or thymoma in some people [r1]." }
    ],
    muscles: [
      { name: "Eyelid and extraocular", effect: "Ptosis and diplopia." },
      { name: "Facial, chewing and swallowing", effect: "Fatigue at meals, nasal or slurred speech, aspiration." },
      { name: "Neck and proximal limbs", effect: "Head drop, difficulty with stairs, raising arms." },
      { name: "Diaphragm and intercostals", effect: "Breathlessness and weak cough." }
    ],
    cellular: [
      { phase: "Autoantibody production", timing: "Before symptoms", description: "Immune tolerance is lost [r1]." },
      { phase: "Receptor loss and membrane damage", timing: "Ongoing", description: "Fewer receptors respond to each signal [r2]." },
      { phase: "Use-dependent failure", timing: "Minutes of activity", description: "Weakness with repeated contraction." },
      { phase: "Recovery", timing: "With rest and therapy", description: "Function returns as transmission improves." }
    ],
    systems: [
      { system: "Respiratory", effect: "Weakness or bulbar airway collapse can cause respiratory failure [r5]." },
      { system: "Swallowing and nutrition", effect: "Choking, aspiration and weight loss." },
      { system: "Musculoskeletal", effect: "Deconditioning; bone and muscle effects from long-term corticosteroids (clinical convention)." },
      { system: "Psychological", effect: "Fatigue, anxiety and uncertainty with fluctuation." }
    ]
  },

  grading: {
    system: "Myasthenia Gravis Foundation of America clinical classes (summarised)",
    grades: [
      { grade: "Class I", description: "Ocular weakness only." },
      { grade: "Class II", description: "Mild generalised weakness." },
      { grade: "Class III", description: "Moderate generalised weakness." },
      { grade: "Class IV", description: "Severe generalised weakness." },
      { grade: "Class V", description: "Needs intubation (crisis)." }
    ]
  },

  timeframes: {
    summary: "MG is usually long term with fluctuations. Crisis usually occurs within the first 2–3 years when it occurs [r5]. Day ranges below are illustrative.",
    healing: [
      { phase: "Diagnosis and early treatment", startDay: 0, endDay: 90, description: "Symptom medicine and immunotherapy are started and adjusted." },
      { phase: "Stabilisation", startDay: 90, endDay: 365, description: "Function and activity are rebuilt as control improves." },
      { phase: "Long-term management", startDay: 365, endDay: 1095, description: "Maintenance, relapse prevention and fitness." }
    ],
    milestones: [
      { label: "Higher crisis risk period", day: 365, note: "Most crises fall within the first 2–3 years [r5]" },
      { label: "Ventilator weaning after crisis", day: 30, note: "Most wean within 1 month [r5]" },
      { label: "Early steroid worsening watch", day: 14, note: "Highest in the first 2 weeks of high-dose steroids [r2]" }
    ],
    returnToSport: "Many people return to activity once stable, building gradually and pausing in relapses."
  },

  clinicalPresentation: {
    symptoms: ["Drooping eyelid or double vision", "Fatigue when chewing, talking or swallowing", "Weakness after activity that eases with rest", "Breathlessness, especially lying flat"],
    signs: ["Fatigable ptosis on sustained upgaze", "Facial and neck weakness", "Proximal weakness with repeated testing", "Normal sensation and reflexes", "Weak cough, soft or nasal speech"]
  },

  assessment: {
    subjective: [
      "Pattern of fluctuation and time of day.",
      "Swallow, choking, speech and weight change.",
      "Breathlessness, orthopnoea, weak cough, recent infection.",
      "Medicines, including recent antibiotics or new drugs, and dose timing of pyridostigmine.",
      "Previous crisis, intubation or thymectomy."
    ],
    observation: ["Ptosis, facial expression, head posture.", "Respiratory rate, speech in phrases, accessory muscles.", "Voice change through the session."],
    palpation: ["Chest expansion and abdominal motion when breathing."],
    rangeOfMotion: ["Screen only; range is usually preserved."],
    strength: ["MRC testing with repeated or sustained effort to detect fatigue, without exhausting.", "Neck flexors and extensors, shoulder and hip girdle."],
    neuro: ["Reflexes and sensation to exclude other causes.", "Cranial nerves and eye movements."],
    functional: ["Sit-to-stand repeats, walking distance, arm elevation.", "Six-minute walk if stable."],
    specialTests: [
      { name: "Sustained upgaze and arm hold", purpose: "Show fatigability", procedure: "Look up or hold arms forward and time it; stop if distressed.", positive: "Progressive ptosis or arm drop, recovering with rest (clinical convention).", refs: [] },
      { name: "Ice pack test", purpose: "Bedside support for ocular MG", procedure: "Cold pack on the closed ptotic lid for about 2 minutes.", positive: "Ptosis improves; does not replace antibody testing or neurophysiology (clinical convention).", refs: [] },
      { name: "Single breath count and vital capacity", purpose: "Monitor breathing", procedure: "Count aloud on one breath; measure vital capacity with a good lip seal or mask.", positive: "A falling trend needs urgent medical review (clinical convention).", refs: [] }
    ],
    clinicalRules: [
      { name: "Respiratory escalation", description: "Vital capacity below about 15–20 mL/kg, a fall of about 30% from baseline, or falling inspiratory and expiratory pressures are commonly used prompts for urgent critical care review. The 20 mL/kg, 30 cmH2O, 40 cmH2O and 30% figures come from a study of Guillain–Barré syndrome [r12]; using them in MG is a clinical convention, so follow local policy. MG fluctuates, so one normal reading does not exclude crisis. Do not wait for low oxygen saturation." }
    ],
    outcomeMeasures: [
      { name: "MG Activities of Daily Living (MG-ADL)", use: "Patient-reported function." },
      { name: "Quantitative MG (QMG) score", use: "Clinician-rated weakness and fatigability." },
      { name: "MG-QOL15", use: "Quality of life." },
      { name: "Vital capacity and respiratory pressures", use: "Respiratory trend." }
    ],
    imaging: [
      { modality: "Antibody blood tests and neurophysiology", indication: "Diagnosis", findings: "AChR, MuSK or other antibodies; decrement on repetitive stimulation or increased jitter." },
      { modality: "CT or MRI of chest", indication: "Thymoma screening", findings: "Thymic mass or hyperplasia." }
    ]
  },

  differentials: [
    { name: "Motor neurone disease", id: "motor-neurone-disease", distinguishing: "Wasting, brisk reflexes and progressive weakness without ocular involvement." },
    { name: "Guillain-Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Ascending weakness with areflexia and sensory symptoms." },
    { name: "CIDP", id: "cidp", distinguishing: "Sensory loss and reduced reflexes over 8 weeks or more." },
    { name: "Ischaemic stroke", id: "ischaemic-stroke", distinguishing: "Sudden, fixed focal deficit." },
    { name: "Lambert-Eaton syndrome or myositis", distinguishing: "Different antibodies, reflex changes or raised muscle enzymes." }
  ],
  redFlags: [
    "Breathlessness, weak cough, orthopnoea, struggling to speak in sentences or a falling vital capacity: call an ambulance or emergency team.",
    "New or worse swallowing difficulty, choking or drooling: urgent review; nothing by mouth until assessed.",
    "Head drop or rapid generalised weakness over hours or days: same-day medical review.",
    "Weakness after new antibiotics, magnesium or other medicines, or infection: same-day medical review.",
    "Chest pain, palpitations or muscle pain with a checkpoint inhibitor: emergency assessment for myocarditis [r2,r3].",
    "Sweating, salivation, diarrhoea and weakness with high pyridostigmine intake: possible cholinergic excess [r2]."
  ],

  management: {
    principles: "Aim for remission or minimal symptoms with good function [r1]. Treat by antibody subgroup, monitor breathing and swallowing, avoid or closely watch medicines that worsen MG [r2,r3], and encourage regular activity [r1].",
    medical: [
      { name: "Acetylcholinesterase inhibitor (pyridostigmine)", description: "Symptom relief; less helpful or worsening in some MuSK disease, and excess can increase weakness [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r2"] },
      { name: "Corticosteroids and steroid-sparing immunotherapy", description: "Corticosteroids are first-line immunosuppression in ocular disease not controlled by pyridostigmine [r3]. High starting doses can cause early worsening, so monitor closely in the first weeks [r2].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2", "r3"] },
      { name: "Thymectomy", description: "Consider early in non-thymomatous generalised AChR-antibody MG aged 18–50, when stable [r3]; thymoma is managed surgically.", evidence: "moderate", recommendation: "consider", refs: ["r3"] },
      { name: "Plasma exchange or intravenous immunoglobulin", description: "Fast-acting treatments for exacerbations and crisis [r1]; a recent review prefers plasma exchange in crisis [r5].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r5"] },
      { name: "Biological therapies", description: "Rituximab (especially MuSK disease) and complement inhibitors for selected severe or refractory disease [r3].", evidence: "limited", recommendation: "consider", refs: ["r3"] },
      { name: "Non-invasive ventilation in crisis", description: "Bilevel pressure can avoid intubation if tried before significant carbon dioxide retention; hypercapnia predicted failure in two retrospective studies [r6,r7].", evidence: "limited", recommendation: "consider", refs: ["r6", "r7"] },
      { name: "Medicine review", description: "Avoid if possible or monitor closely: fluoroquinolone, macrolide and aminoglycoside antibiotics, class Ia antiarrhythmics and quinine, magnesium (especially intravenous), neuromuscular blockers and some anaesthetics, botulinum toxin; use care with beta-blockers, calcium channel blockers, statins, lithium, antipsychotics, chloroquine or hydroxychloroquine, gabapentin and sedatives such as benzodiazepines [r2]. Penicillamine and checkpoint inhibitors can cause or worsen MG [r2]. Never stop a needed medicine without the prescriber.", evidence: "limited", recommendation: "recommended", refs: ["r2", "r3"] }
    ],
    physio: [
      { name: "Moderate aerobic and walking exercise when stable", description: "A 40-person trial of 30-minute walking improved quality of life and walking distance without adverse events [r8]. A 45-person rowing trial was well tolerated but did not improve quality of life [r9].", evidence: "limited", recommendation: "recommended", refs: ["r8", "r9"] },
      { name: "Paced, submaximal resistance exercise", description: "Encourage activity [r1]; use short sets with rest and stop before fatigable weakness appears (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: ["r1"] },
      { name: "Respiratory muscle training in stable disease", description: "A 54-person trial of inspiratory training plus aerobic exercise after hospital improved several measures, but it was registered retrospectively [r10]. A Cochrane review found no clear difference in one small MG trial [r11].", evidence: "conflicting", recommendation: "consider", refs: ["r10", "r11"] },
      { name: "Chest care and cough support in exacerbation", description: "Positioning, assisted cough and secretion management with close monitoring; avoid tiring breathing work (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Energy conservation and timing", description: "Plan demanding tasks and therapy at the person's best time, often after medicine, with rests (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Strengthening to failure or hard training in relapse", description: "Avoid: exhaustive work and training during a relapse or active infection (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Know your warning signs: breathing, swallowing, speech and head drop.",
      "Carry a list of medicines to check, and tell every prescriber you have MG.",
      "Get infections treated early; ask which antibiotic is safe.",
      "Regular activity is good; rest before you are exhausted."
    ]
  },

  rehab: {
    overview: "Progress by symptoms and fluctuation, not time. Doses are clinical conventions; recheck before each session.",
    stages: [
      {
        name: "Exacerbation or hospital recovery",
        timeframe: "Unstable or recently in crisis",
        goals: ["Protect breathing and airway", "Prevent complications", "Gentle mobility"],
        precautions: ["Monitor vital capacity, respiratory rate and swallow", "No resistance work while unstable", "Stop if speech weakens or ptosis increases"],
        exercises: [
          { name: "Semi-sitting breathing and positioning", dosage: "3–5 gentle breaths, a few times daily", figure: { pose: "bed-semi", view: "lateral", props: ["hospital-bed"] } },
          { name: "Ankle and leg movements", dosage: "5–10 reps, several times daily", figure: { pose: "ex-bed-ankle-pump", view: "lateral", props: ["hospital-bed"] } },
          { name: "Sit on the edge and stand with help", dosage: "Short bouts with rests", figure: { pose: "bed-edge", view: "lateral", props: ["hospital-bed"] } }
        ],
        progressionCriteria: ["Medically stable", "Swallow and breathing stable for several days"]
      },
      {
        name: "Stable: rebuild fitness",
        timeframe: "Mild or controlled symptoms",
        goals: ["Aerobic capacity", "Functional strength", "Confidence"],
        precautions: ["Exercise at the best time of day", "Rest between sets", "Check infection and new medicines"],
        exercises: [
          { name: "Walking", dosage: "Build to 30 minutes, 3–5 days weekly, moderate effort", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Sit-to-stand", dosage: "1–2 × 8 reps with rest, 2 times weekly", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } },
          { name: "Step-ups with support", dosage: "1–2 × 6–8 each leg", figure: { pose: "ex-step-up", view: "lateral", props: ["step"] } },
          { name: "Arm raises", dosage: "1 × 8 reps, stop before drop", figure: { pose: "ex-shoulder-flexion", view: "lateral" } }
        ],
        progressionCriteria: ["No lasting worsening after sessions", "Symptoms stable over 2 weeks"]
      },
      {
        name: "Maintenance",
        timeframe: "Well controlled, long term",
        goals: ["Regular activity", "Bone and muscle health", "Self-monitoring"],
        precautions: ["Reduce load in heat, illness or relapse"],
        exercises: [
          { name: "Cycling or rowing", dosage: "20–40 minutes, about 3 times weekly", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Lower-limb strength", dosage: "2 × 8–10 reps at submaximal load, twice weekly", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Inspiratory muscle training if advised", dosage: "Set and reviewed by a physiotherapist", figure: { pose: "ex-imt", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Person can adjust load to symptoms", "Fitness maintained without relapse-related setbacks"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Stable symptoms on treatment", "No bulbar or breathing weakness", "Recovers by next day", "Medical clearance for swimming or solo water sports"],
    tests: ["MG-ADL", "Six-minute walk", "Vital capacity"]
  },
  prognosis: "Treatment aims for remission or only mild symptoms with near-normal function [r1], and many people regain good control, including after a crisis [r5]. Crisis occurs in about 15–20%, most weaning from ventilation within a month, with mortality under 5% in US cohorts [r5].",
  prevention: ["Early treatment of infection", "Medicine checks before prescribing [r2]", "Vaccination planning with the neurology team", "Stable pre-operative status before elective surgery [r3]"],
  clinicalPearls: [
    "Oxygen saturation falls late; follow vital capacity and clinical signs (clinical convention).",
    "Bulbar weakness can collapse the airway even when limbs look strong [r5].",
    "Time sessions to the person's medicine peak and retest during the session.",
    "Ptosis returning mid-session is a cue to rest.",
    "New weakness after a medicine change is a drug review until proven otherwise."
  ],
  related: ["motor-neurone-disease", "guillain-barre-syndrome", "cidp", "icu-acquired-weakness", "aspiration-pneumonia"],

  safety: {
    beforeTreatment: [
      "Current symptoms compared with usual: breathing, swallowing, speech, head control.",
      "Vital capacity and respiratory rate if generalised or recently worse; compare with baseline and earlier readings. A normal SpO2 is not reassurance, as it can fall late (clinical convention).",
      "Recent infection, new medicines or missed doses.",
      "Timing of pyridostigmine, previous crisis, and thymectomy wound if recent."
    ],
    stopCriteria: [
      "New breathlessness, weak cough, paradoxical breathing or falling vital capacity: stop, sit up, call for urgent help (clinical convention).",
      "Choking, wet voice or new difficulty swallowing: stop oral intake and seek review.",
      "Increasing ptosis, diplopia, head drop or limb weakness that does not recover with rest (clinical convention).",
      "Chest pain, palpitations or dizziness: stop and seek medical review."
    ],
    precautions: [
      "Myasthenic crisis is respiratory insufficiency needing invasive or non-invasive ventilation [r5]; escalate early. Most episodes build up rather than start suddenly, so act on the trend [r5].",
      "Oxygen alone does not support weak breathing muscles and can hide deterioration (clinical convention).",
      "After thymectomy, follow the surgeon's wound or sternal precautions; pain and chest mechanics can limit breathing [r3].",
      "After intravenous immunoglobulin or plasma exchange, check for headache, calf swelling, chest pain and line sites (clinical convention).",
      "Infections are the commonest trigger [r5]; postpone exercise when unwell.",
      "Check new antibiotics, magnesium and other medicines with the prescriber [r2].",
      "Avoid exhaustive or repeated maximal effort and overheating (clinical convention).",
      "Falls risk rises with fatigue and double vision."
    ]
  },

  references: [
    { id: "r1", citation: "Gilhus NE, Tzartos S, Evoli A, et al. Myasthenia gravis. Nat Rev Dis Primers. 2019;5(1):30.", pmid: "31048702", doi: "10.1038/s41572-019-0079-y", type: "narrative-review", year: 2019 },
    { id: "r2", citation: "Sheikh S, Alvi U, Soliven B, et al. Drugs that induce or cause deterioration of myasthenia gravis: an update. J Clin Med. 2021;10(7):1537.", pmid: "33917535", doi: "10.3390/jcm10071537", type: "narrative-review", year: 2021 },
    { id: "r3", citation: "Narayanaswami P, Sanders DB, Wolfe G, et al. International consensus guidance for management of myasthenia gravis: 2020 update. Neurology. 2021;96(3):114-122.", pmid: "33144515", doi: "10.1212/WNL.0000000000011124", type: "clinical-practice-guideline", year: 2021 },
    { id: "r4", citation: "Salari N, Fatahi B, Bartina Y, et al. Global prevalence of myasthenia gravis and the effectiveness of common drugs in its treatment: a systematic review and meta-analysis. J Transl Med. 2021;19(1):516.", pmid: "34930325", doi: "10.1186/s12967-021-03185-7", type: "meta-analysis", year: 2021 },
    { id: "r5", citation: "Claytor B, Cho SM, Li Y. Myasthenic crisis. Muscle Nerve. 2023;68(1):8-19.", pmid: "37114503", doi: "10.1002/mus.27832", type: "narrative-review", year: 2023 },
    { id: "r6", citation: "Rabinstein A, Wijdicks EF. BiPAP in acute respiratory failure due to myasthenic crisis may prevent intubation. Neurology. 2002;59(10):1647-1649.", pmid: "12451217", doi: "10.1212/01.wnl.0000033797.79530.16", type: "cohort", year: 2002 },
    { id: "r7", citation: "Seneviratne J, Mandrekar J, Wijdicks EFM, et al. Noninvasive ventilation in myasthenic crisis. Arch Neurol. 2008;65(1):54-58.", pmid: "18195139", doi: "10.1001/archneurol.2007.1", type: "cohort", year: 2008 },
    { id: "r8", citation: "Misra UK, Kalita J, Singh VK, et al. Rest or 30-min walk as exercise intervention (RESTOREX) in myasthenia gravis: a randomized controlled trial. Eur Neurol. 2021;84(3):168-174.", pmid: "33839731", doi: "10.1159/000513668", type: "rct", year: 2021 },
    { id: "r9", citation: "Birnbaum S, Porcher R, Portero P, et al. Home-based exercise in autoimmune myasthenia gravis: a randomized controlled trial. Neuromuscul Disord. 2021;31(8):726-735.", pmid: "34304969", doi: "10.1016/j.nmd.2021.05.002", type: "rct", year: 2021 },
    { id: "r10", citation: "Chang CL, Fang TP, Tsai HM, et al. Inspiratory muscle training and aerobic exercise for respiratory muscle strength in myasthenia gravis post-hospitalization- a randomized controlled trial. BMC Pulm Med. 2025;25(1):266.", pmid: "40426137", doi: "10.1186/s12890-025-03733-7", type: "rct", year: 2025 },
    { id: "r11", citation: "Silva IS, Pedrosa R, Azevedo IG, et al. Respiratory muscle training in children and adults with neuromuscular disease. Cochrane Database Syst Rev. 2019;9(9):CD011711.", pmid: "31487757", doi: "10.1002/14651858.CD011711.pub2", type: "systematic-review", year: 2019 },
    { id: "r12", citation: "Lawn ND, Fletcher DD, Henderson RD, et al. Anticipating mechanical ventilation in Guillain-Barré syndrome. Arch Neurol. 2001;58(6):893-898.", pmid: "11405803", doi: "10.1001/archneur.58.6.893", type: "cohort", year: 2001 }
  ],

  animation: {
    title: "How myasthenia gravis causes fatigable weakness",
    phases: [
      {
        type: "moi", label: "Through the day", duration: 7, view: "lateral", environment: "home",
        actors: [{ id: "person", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "person", pose: "stand", root: { x: -40 } },
          { t: 2, actor: "person", pose: "walk-heel-strike", root: { x: -15 } },
          { t: 4, actor: "person", pose: "sit", root: { x: 0 } },
          { t: 5.5, actor: "person", pose: "sit-head-hold" },
          { t: 7, actor: "person", pose: "sit", joints: { neck: 28, trunk: 14 } }
        ],
        props: [{ id: "chair", type: "chair" }],
        highlights: [{ t: [1.5, 4], at: "head" }, { t: [4, 7], at: "neck" }, { t: [5.5, 7], at: "chest" }],
        captions: [
          { t: 0, text: "In the morning, strength can be close to normal." },
          { t: 2, text: "With use, eyelids droop and vision may double." },
          { t: 4, text: "The neck, arms and legs tire and rest helps." },
          { t: 5.5, text: "If swallowing or breathing weakens, it is an emergency." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Zooming in to the muscles of the face." }] },
      {
        type: "closeup", label: "Face muscles", duration: 8, scene: "face-nerve",
        actions: [
          { t: 0, do: "highlight", target: "orbicularisOculi" },
          { t: 0.3, do: "label", target: "orbicularisOculi", text: "Eye muscles" },
          { t: 2.2, do: "highlight", target: "zygomaticus" },
          { t: 2.2, do: "label", target: "zygomaticus", text: "Smiling muscles" },
          { t: 4.2, do: "fade", target: "orbicularisOculi", amount: 0.6 },
          { t: 4.4, do: "fade", target: "zygomaticus", amount: 0.6 }
        ],
        captions: [
          { t: 0, text: "Muscles around the eyes are often affected early." },
          { t: 2.2, text: "Face, chewing and swallowing muscles can follow." },
          { t: 4.2, text: "The muscles themselves are intact, but the signal to them fails with use." },
          { t: 6.2, text: "Rest lets strength return for a while." }
        ]
      },
      {
        type: "micro", label: "Nerve junction", duration: 9, tissue: "neuromuscular-junction", variant: "antibody",
        stages: [{ t: 0, stage: "healthy" }, { t: 2.2, stage: "antibody-block" }, { t: 4.6, stage: "reduced-transmission" }, { t: 6.8, stage: "treatment" }],
        captions: [
          { t: 0, text: "The nerve releases a chemical that switches the muscle on." },
          { t: 2.2, text: "Antibodies block and damage the receptors on the muscle." },
          { t: 4.6, text: "Fewer receptors respond, so the muscle tires quickly." },
          { t: 6.8, text: "Medicines boost the signal or calm the immune attack." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N10" }
};
