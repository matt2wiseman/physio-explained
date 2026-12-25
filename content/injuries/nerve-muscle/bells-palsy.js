export default {
  id: "bells-palsy",
  name: "Bell's palsy (facial nerve palsy)",
  shortName: "Bell's palsy",
  aka: ["idiopathic facial paralysis", "facial palsy", "facial nerve palsy", "lower motor neurone facial weakness", "VII nerve palsy"],
  region: "nerve-muscle",
  tissues: ["nerve", "muscle"],
  onset: "acute",
  mechanismType: ["compression", "infective", "vascular"],
  populations: ["adults", "children", "pregnant people", "people with diabetes"],
  sports: [],
  urgency: "urgent",
  summary: "Sudden one-sided facial nerve weakness of unknown cause. Exclude stroke and other causes, protect the eye and get early medical review: steroids work best started within 72 hours.",
  keyFacts: [
    { label: "Typical recovery", value: "Without treatment, function began to return within 3 weeks in 85%, and 71% regained normal facial function [r1]" },
    { label: "Key test", value: "Lower motor neurone pattern: the forehead is weak as well as the lower face; a clinical diagnosis of exclusion [r2]" },
    { label: "Time-critical", value: "Oral steroids within 72 hours of onset for people 16 and over [r2]" },
    { label: "Eye", value: "Protect it whenever closure is incomplete [r2]" },
    { label: "Imaging", value: "Not routine [r2]" }
  ],
  overview: "Bell's palsy is a rapid, one-sided weakness or paralysis of the muscles supplied by the facial nerve, with no identified cause. It is the most common acute disorder of a single nerve. It usually resolves, but can leave lasting problems, and an open eye is at risk of injury [r2].\n\nIt is a diagnosis of exclusion: history and examination must rule out identifiable causes of facial weakness [r2]. Sudden facial weakness can also be a stroke, so check the limbs, speech and vision first.\n\nCorticosteroids improve recovery [r3]. The evidence for physiotherapy is weak: tailored facial exercises may help, mainly in moderate and chronic weakness, on low-quality evidence [r4].",

  epidemiology: {
    text: "Bell's palsy is the most common diagnosis associated with facial weakness and affects both children and adults [r2]. A 25-year Danish series of 2,570 facial palsies included 1,701 cases of Bell's palsy and 869 of other causes [r1].",
    riskFactors: {
      intrinsic: ["Diabetes (commonly cited association)", "Pregnancy, particularly later pregnancy (commonly cited association)"],
      extrinsic: ["Viral reactivation, such as herpes simplex, is a leading hypothesis", "Recent upper respiratory infection is often reported"]
    }
  },

  mechanism: {
    summary: "The leading explanation is inflammation and oedema of the facial nerve inside its narrow bony canal, which compresses it [r3]. Weakness comes on rapidly on one side [r2].",
    sequence: [
      "A trigger, possibly viral, inflames the facial nerve [r3]",
      "The nerve swells inside the bony facial canal [r3]",
      "Pressure reduces blood flow and blocks conduction",
      "Over hours to a few days the whole of one side of the face becomes weak, including the forehead",
      "The eye may not close, and food or drink may escape the mouth [r2]",
      "Most nerves recover; some fibres regrow along the wrong paths, causing synkinesis [r1]"
    ],
    variants: [
      { name: "Incomplete palsy", description: "Some movement remains; 30% at first examination in one Copenhagen hospital series, a proportion that may not apply in primary care [r1]." },
      { name: "Complete palsy", description: "No voluntary movement; 70% at first examination in that series. Do not use this proportion to counsel an individual [r1]." }
    ]
  },

  anatomy: {
    text: "The facial nerve (cranial nerve VII) leaves the brainstem, travels through the temporal bone in the facial canal, exits at the stylomastoid foramen and divides within the parotid gland into temporal, zygomatic, buccal, marginal mandibular and cervical branches. It also carries taste from the front of the tongue, fibres to tear and salivary glands and the nerve to stapedius.",
    structures: [
      { name: "Facial nerve in the facial canal", role: "Motor supply to facial expression muscles" },
      { name: "Terminal branches", role: "Supply forehead, eyelids, cheek, lips and chin" },
      { name: "Orbicularis oculi", role: "Closes the eye and spreads tears" },
      { name: "Orbicularis oris and buccinator", role: "Lip seal, speech and keeping food between the teeth" },
      { name: "Frontalis and zygomaticus", role: "Eyebrow raise and smile" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Swelling in a tight canal compresses the nerve [r3]. Mild injury blocks conduction by local demyelination and recovers quickly. More severe injury damages axons, which degenerate beyond the lesion and must regrow. Regrowth is slow and can be misdirected, producing synkinesis (unwanted movement with an intended one), contracture or crocodile tears [r1,r5].",
    structures: [
      { name: "Facial nerve", effect: "Conduction block, demyelination or axonal degeneration" },
      { name: "Cornea", effect: "Drying and injury when the eye cannot close [r2]" }
    ],
    muscles: [
      { name: "All facial expression muscles on one side", effect: "Weakness or paralysis, including frontalis" },
      { name: "Recovering muscles", effect: "Synkinesis and contracture in some people; 16% and 17% in one untreated series [r1]" },
      { name: "Unaffected side", effect: "May pull the face toward it and overact" }
    ],
    cellular: [
      { phase: "Inflammation and oedema", timing: "First days", description: "Swelling compresses the nerve [r3]" },
      { phase: "Demyelination or degeneration", timing: "First 1–2 weeks", description: "Conduction fails; some axons may degenerate" },
      { phase: "Remyelination", timing: "Weeks", description: "Blocked fibres recover; most people show return within 3 weeks [r1]" },
      { phase: "Regrowth", timing: "Months", description: "Degenerated axons regenerate, sometimes to the wrong muscle; late return in 3–5 months [r1]" }
    ],
    systems: [
      { system: "Nervous", effect: "Altered taste, hyperacusis or ear pain can occur" },
      { system: "Ocular", effect: "Exposure keratopathy risk [r2]" },
      { system: "Eating and speech", effect: "Oral incompetence and unclear lip sounds [r2]" },
      { system: "Psychological", effect: "Distress about appearance and social withdrawal" }
    ]
  },

  grading: {
    system: "House–Brackmann scale (grades I to VI) [r6]; the Sunnybrook system gives a continuous composite score [r7]",
    grades: [
      { grade: "I", description: "Normal function." },
      { grade: "II", description: "Slight weakness; eye closes with little effort." },
      { grade: "III", description: "Obvious but not disfiguring weakness; eye closes completely with effort." },
      { grade: "IV", description: "Disfiguring weakness; eye closure incomplete; no forehead movement." },
      { grade: "V", description: "Barely perceptible movement." },
      { grade: "VI", description: "No movement." }
    ]
  },

  timeframes: {
    summary: "In untreated people, function began returning within 3 weeks in 85% and after 3–5 months in the remaining 15% [r1].",
    healing: [
      { phase: "Acute: swelling and conduction failure", startDay: 0, endDay: 14, description: "Medical treatment and eye protection." },
      { phase: "Early recovery", startDay: 7, endDay: 90, description: "Movement returns in most people." },
      { phase: "Late regeneration", startDay: 90, endDay: 365, description: "Slower return; watch for synkinesis and tightness." }
    ],
    milestones: [
      { label: "Steroid window closes", day: 3, note: "Within 72 hours of onset [r2]" },
      { label: "Most show first return", day: 21, note: "85% [r1]" },
      { label: "Specialist review if incomplete", day: 90, note: "3 months after onset [r2]" }
    ],
    returnToSport: "Usual activity and sport can continue if the eye is protected and there is no other cause; take care with water, dust, wind and contact."
  },

  clinicalPresentation: {
    symptoms: ["Rapid one-sided facial weakness", "Difficulty closing the eye, dry or watering eye", "Drooling, food collecting in the cheek, unclear speech", "Ear or jaw ache, altered taste, sound sensitivity"],
    signs: ["Loss of forehead creases and weak eyebrow raise", "Incomplete eye closure with the eye rolling up", "Flattened nasolabial fold and asymmetrical smile", "Normal limb power, sensation and speech content"]
  },

  assessment: {
    subjective: [
      "Time of onset and how fast it developed; steroid treatment already started or not",
      "Limb weakness, numbness, speech, vision, swallowing, dizziness or hearing change",
      "Ear pain, rash or blisters, recent tick bite, head trauma, previous episodes, cancer history",
      "Eye symptoms, diabetes, pregnancy and concerns about appearance and eating"
    ],
    observation: ["Face at rest and with movement; eye closure and blink", "Ear canal, ear and mouth for vesicles", "Red or painful eye"],
    palpation: ["Parotid region and neck for masses or swelling; facial muscle tone and tightness in later stages"],
    rangeOfMotion: ["Excursion on eyebrow raise, gentle and tight eye closure, smile, snarl and lip pucker", "Jaw and neck movement if stiff or painful"],
    strength: ["Grade movement by region with House–Brackmann or Sunnybrook rather than resisted testing"],
    neuro: ["All cranial nerves, limb power and reflexes, coordination and gait: any other finding means this is not simple Bell's palsy"],
    functional: ["Drinking without spilling, lip sounds, eye closure, photographs or video for change"],
    specialTests: [
      { name: "Forehead involvement", purpose: "Separate lower from upper motor neurone weakness", procedure: "Ask the person to raise the eyebrows and close the eyes tightly.", positive: "Forehead weak as well as lower face suggests a facial nerve lesion. A spared forehead suggests a brain cause, but some brainstem strokes involve the whole side, so it never excludes stroke on its own.", refs: [] },
      { name: "House–Brackmann grading", purpose: "Record severity", procedure: "Observe at rest and on movement and assign grade I to VI.", positive: "Higher grade means worse function.", refs: ["r6"] },
      { name: "Sunnybrook facial grading", purpose: "Track change and synkinesis", procedure: "Score resting symmetry, voluntary movement over five expressions and synkinesis.", positive: "Composite score; changed more continuously than House–Brackmann in the original study.", refs: ["r7"] }
    ],
    clinicalRules: [{ name: "Refer or reassess", description: "New or worsening neurological findings, new eye symptoms, or incomplete recovery 3 months after onset [r2]." }],
    outcomeMeasures: [
      { name: "Sunnybrook Facial Grading System", use: "Change over time [r7]" },
      { name: "House–Brackmann grade", use: "Global severity [r6]" },
      { name: "Facial Disability Index", use: "Patient-reported physical and social function" }
    ],
    imaging: [
      { modality: "No routine imaging or blood tests", indication: "Typical presentation", findings: "Not recommended routinely [r2]" },
      { modality: "MRI or CT", indication: "Atypical, progressive, recurrent or non-recovering palsy", findings: "Tumour, stroke, temporal bone or parotid disease" },
      { modality: "Electrodiagnostic testing", indication: "May be offered for complete paralysis, not for incomplete", findings: "Estimate of nerve degeneration [r2]" }
    ]
  },

  differentials: [
    { name: "Stroke", id: "ischaemic-stroke", distinguishing: "Limb, speech or visual signs, often forehead sparing: call an ambulance" },
    { name: "Ramsay Hunt syndrome (herpes zoster)", distinguishing: "Ear pain, vesicles, hearing loss or vertigo: urgent medical treatment" },
    { name: "Vestibular schwannoma or other tumour", id: "vestibular-schwannoma", distinguishing: "Gradual progression, hearing loss" },
    { name: "Guillain-Barré syndrome", id: "guillain-barre-syndrome", distinguishing: "Often both sides, limb weakness, lost reflexes" },
    { name: "Multiple sclerosis", id: "multiple-sclerosis", distinguishing: "Other neurological episodes and signs" },
    { name: "Ear disease, trauma, parotid tumour or Lyme disease", distinguishing: "History of infection, injury, mass or tick exposure" }
  ],
  redFlags: [
    "Face, arm or speech change that is sudden: call an ambulance (possible stroke)",
    "Forehead spared (only the lower face is weak): treat as stroke until proven otherwise and call an ambulance; forehead weakness does not by itself rule out stroke",
    "Any other cranial nerve, limb or balance sign, or both sides weak: urgent medical assessment [r2]",
    "Vesicles in the ear or mouth, hearing loss or vertigo: same-day medical review",
    "Red, painful eye or blurred vision: same-day eye review [r2]",
    "Weakness still progressing after about 3 days, twitching before the weakness, only one branch affected, recurrence, parotid mass, or head and neck cancer or skin cancer history: urgent investigation for tumour (clinical convention)",
    "Head trauma, ear discharge or swelling and pain behind the ear: urgent medical assessment",
    "Tick exposure in a Lyme disease area, expanding rash, joint pain or both sides affected: medical testing for Lyme disease or another systemic cause",
    "A child with facial weakness: prompt medical assessment to exclude ear infection, Lyme disease, leukaemia and high blood pressure (clinical convention)",
    "Pregnancy: same-day medical review, including a blood pressure check for pre-eclampsia (clinical convention)",
    "No recovery or incomplete recovery at 3 months: facial nerve specialist [r2]"
  ],

  management: {
    principles: "Exclude other causes, get steroids started early and protect the eye [r2]. Then educate, monitor with a consistent grading tool, and offer gentle tailored retraining while being open that the evidence is weak [r4]. Refer if recovery stalls.",
    medical: [
      { name: "Oral corticosteroids", description: "Within 72 hours of onset for people 16 and over. Fewer had incomplete recovery at 6 months or more (17% vs 28%) and less synkinesis.", evidence: "strong", recommendation: "recommended", refs: ["r2", "r3"] },
      { name: "Antiviral added to steroid", description: "May be offered; may have little or no effect on incomplete recovery but probably reduces late sequelae (moderate certainty).", evidence: "conflicting", recommendation: "consider", refs: ["r2", "r5"] },
      { name: "Antiviral alone", description: "Should not be prescribed on its own.", evidence: "strong", recommendation: "not-recommended", refs: ["r2", "r5"] },
      { name: "Eye protection", description: "Lubricating drops and ointment, glasses, and taping or a moisture chamber at night for impaired closure.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Surgical decompression", description: "Guideline could make no recommendation.", evidence: "very-limited", recommendation: "consider", refs: ["r2"] }
    ],
    physio: [
      { name: "Education and eye-care reinforcement", description: "Explain the likely course, check eye protection, and warning signs.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"] },
      { name: "Tailored facial exercises and neuromuscular retraining", description: "Low-quality evidence of benefit, mainly for moderate and chronic weakness and for reducing sequelae in acute cases. The guideline made no recommendation for physical therapy.", evidence: "limited", recommendation: "consider", refs: ["r4", "r2", "r8"] },
      { name: "Electrical stimulation", description: "Sources disagree: a 2026 meta-analysis of acute add-on treatment reported fewer incomplete recoveries (moderate certainty, risk of bias, short follow-up); a 2011 Cochrane review found no clear benefit, and one low-quality trial found worse function at 3 months. Screen contraindications and keep away from the eye.", evidence: "conflicting", recommendation: "consider", refs: ["r9", "r4"] },
      { name: "Low-level laser", description: "Improved scores versus control in a meta-analysis of small trials.", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Acupuncture", description: "Guideline made no recommendation; Cochrane trials were short and at high risk of bias.", evidence: "very-limited", recommendation: "consider", refs: ["r2", "r4"] },
      { name: "Forceful, maximal mass facial exercise (e.g. gum chewing)", description: "Avoid: may reinforce overactivity and mass movement (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "See a doctor straight away: medicine works best in the first 3 days [r2]",
      "Keep the eye moist and protected; pain, redness or blurred vision need urgent care",
      "Most people recover well, though some have lasting weakness or unwanted movements [r1]",
      "Practise gently and precisely in front of a mirror; harder is not better"
    ]
  },

  rehab: {
    overview: "Match exercise to the stage of nerve recovery: protect and educate while flaccid, train small symmetrical movements as activity returns, and separate movements if synkinesis appears. Doses are clinical conventions.",
    stages: [
      {
        name: "Protect (little or no movement)", timeframe: "Days 0–21 (typical)",
        goals: ["Eye safe", "Safe eating and drinking", "Understanding and reassurance"],
        precautions: ["No forceful exercise", "Urgent review for eye symptoms or new signs"],
        exercises: [
          { name: "Eye care routine", dosage: "Drops as prescribed through the day; closure support at night", cues: "Close the upper lid gently with the back of a clean finger; do not rub the eye.", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Gentle facial self-massage", dosage: "2–3 min, 2 times a day", cues: "Light strokes, upward and outward.", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Lip seal for drinking", dosage: "With each drink", cues: "Support the weak corner; sip from the stronger side.", figure: { pose: "sit-desk", view: "lateral", props: ["chair", "desk", "cup"] } }
        ],
        progressionCriteria: ["Visible flicker of movement", "Eye protected and comfortable"]
      },
      {
        name: "Activate (movement returning)", timeframe: "Weeks 2–12 (typical)",
        goals: ["Small symmetrical movements", "No compensation from the other side"],
        precautions: ["Stop if movements spread to other regions", "Short sessions to avoid fatigue"],
        exercises: [
          { name: "Assisted eyebrow raise", dosage: "5–10 slow repetitions, 2–3 times a day", cues: "Mirror; fingers guide, both sides move together.", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Gentle eye closure", dosage: "5–10 repetitions, 2–3 times a day", cues: "Look down and close softly.", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Small closed-lip smile and pucker", dosage: "5–10 repetitions, 2–3 times a day", cues: "Stop before the strong side takes over.", figure: { pose: "sit-desk", view: "lateral", props: ["chair", "desk"] } }
        ],
        progressionCriteria: ["Symmetry improving on Sunnybrook", "Performs without marked compensation"]
      },
      {
        name: "Control and separate", timeframe: "Month 3 onwards if incomplete",
        goals: ["Isolated movement", "Reduce synkinesis and tightness", "Natural expression"],
        precautions: ["Specialist review if recovery is incomplete at 3 months [r2]"],
        exercises: [
          { name: "Smile with eye kept open", dosage: "5–10 slow repetitions, 2 times a day", cues: "Smile only as far as the eye stays relaxed.", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Eye closure with mouth relaxed", dosage: "5–10 repetitions, 2 times a day", cues: "Watch the corner of the mouth in a mirror.", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Cheek and mouth stretches", dosage: "Hold 30 s, 3 times, daily", cues: "Slow and comfortable.", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Relaxation and breathing", dosage: "5 min, daily", cues: "Let the face soften between efforts.", figure: { pose: "ex-deep-breathing", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Person manages synkinesis in daily expression", "Stable scores, with referral if goals are not met"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Other causes excluded by a doctor", "Eye protected for wind, water, dust and balls", "Steroid effects (sleep, mood, glucose) considered"],
    tests: []
  },

  prognosis: "In the untreated Copenhagen series, 71% regained normal facial function, while sequelae were slight in 12%, mild in 13% and severe in 4%; contracture was found in 17% and associated movements in 16% [r1]. Corticosteroids reduce incomplete recovery [r3].",
  prevention: ["No proven prevention"],
  clinicalPearls: [
    "A weak forehead points to the nerve, but always examine the whole nervous system",
    "Look in the ear for blisters",
    "The eye is the urgent physiotherapy problem, not the smile",
    "Steroids started late miss the window: send the person today [r2]",
    "Synkinesis is a sign to slow down and separate movements, not to train harder"
  ],
  related: ["ischaemic-stroke", "guillain-barre-syndrome", "vestibular-schwannoma", "multiple-sclerosis"],

  safety: {
    beforeTreatment: [
      "Confirm a doctor has assessed the person and excluded stroke and other causes [r2]",
      "Check eye closure, redness, pain and vision, and the eye-care plan",
      "Screen for new neurological symptoms, rash, hearing change or dizziness",
      "Before electrical stimulation or laser: pacemaker or implanted device, cochlear implant, pregnancy, epilepsy, active cancer, broken skin, impaired sensation; laser eye protection (clinical convention; follow local policy)"
    ],
    stopCriteria: [
      "New limb, speech, vision or swallowing sign: stop and call an ambulance",
      "Eye pain, redness or blurred vision: stop and arrange same-day eye review",
      "Skin irritation or pain with a modality, or growing synkinesis or spasm: stop and reassess (clinical convention)"
    ],
    precautions: [
      "Do not apply electrodes or laser near the eye",
      "Do not pad or patch an eye that is not fully closed; tape the lid only as taught (clinical convention)",
      "Avoid heat on areas with altered sensation",
      "Check blood glucose plan in people with diabetes taking steroids",
      "Watch food and fluid pooling; refer for swallowing assessment if coughing on intake"
    ]
  },

  references: [
    { id: "r1", citation: "Peitersen E. Bell's palsy: the spontaneous course of 2,500 peripheral facial nerve palsies of different etiologies. Acta Otolaryngol Suppl. 2002;(549):4-30.", pmid: "12482166", type: "cohort", year: 2002 },
    { id: "r2", citation: "Baugh RF, Basura GJ, Ishii LE, et al. Clinical practice guideline: Bell's palsy. Otolaryngol Head Neck Surg. 2013;149(3 Suppl):S1-27.", pmid: "24189771", doi: "10.1177/0194599813505967", type: "clinical-practice-guideline", year: 2013 },
    { id: "r3", citation: "Madhok VB, Gagyor I, Daly F, et al. Corticosteroids for Bell's palsy (idiopathic facial paralysis). Cochrane Database Syst Rev. 2016;7(7):CD001942.", pmid: "27428352", doi: "10.1002/14651858.CD001942.pub5", type: "systematic-review", year: 2016 },
    { id: "r4", citation: "Teixeira LJ, Valbuza JS, Prado GF. Physical therapy for Bell's palsy (idiopathic facial paralysis). Cochrane Database Syst Rev. 2011;2011(12):CD006283.", pmid: "22161401", doi: "10.1002/14651858.CD006283.pub3", type: "systematic-review", year: 2011 },
    { id: "r5", citation: "Gagyor I, Madhok VB, Daly F, et al. Antiviral treatment for Bell's palsy (idiopathic facial paralysis). Cochrane Database Syst Rev. 2019;9(9):CD001869.", pmid: "31486071", doi: "10.1002/14651858.CD001869.pub9", type: "systematic-review", year: 2019 },
    { id: "r6", citation: "House JW, Brackmann DE. Facial nerve grading system. Otolaryngol Head Neck Surg. 1985;93(2):146-7.", pmid: "3921901", doi: "10.1177/019459988509300202", type: "other", year: 1985 },
    { id: "r7", citation: "Ross BG, Fradet G, Nedzelski JM. Development of a sensitive clinical facial grading system. Otolaryngol Head Neck Surg. 1996;114(3):380-6.", pmid: "8649870", doi: "10.1016/S0194-59989670206-1", type: "cohort", year: 1996 },
    { id: "r8", citation: "Shi J, Lu D, Chen H, et al. Efficacy and Safety of Pharmacological and Physical Therapies for Bell's Palsy: A Bayesian Network Meta-Analysis. Front Neurol. 2022;13:868121.", pmid: "35528739", doi: "10.3389/fneur.2022.868121", type: "meta-analysis", year: 2022 },
    { id: "r9", citation: "Choi Y, Kim PW, Ahn E, et al. Electric Stimulation Therapy for Bell's Palsy in the Acute Stage: A Systematic Review and Meta-Analysis. Facial Plast Surg Aesthet Med. 2026;28(3):284-292.", pmid: "41167647", doi: "10.1177/26893614251385556", type: "meta-analysis", year: 2026 },
    { id: "r10", citation: "Lin HW, Chen HC, Lin LF, et al. Laser therapy for Bell's palsy: a systematic review and meta-analysis of randomized trials. Lasers Med Sci. 2024;39(1):282.", pmid: "39546047", doi: "10.1007/s10103-024-04237-2", type: "meta-analysis", year: 2024 }
  ],

  animation: {
    title: "How Bell's palsy weakens one side of the face",
    phases: [
      {
        type: "moi", label: "Onset", duration: 5, view: "anterior", environment: "home",
        actors: [{ id: "athlete", kit: "patient" }],
        keyframes: [
          { t: 0, actor: "athlete", pose: "stand", root: { x: 0 } },
          { t: 2, actor: "athlete", pose: "stand", joints: { neck: 4 }, root: { x: 0 } },
          { t: 4, actor: "athlete", pose: "dizzy-sway", joints: { neck: 2, trunk: 0, shoulderL: 10, elbowL: 8, hipR: 4, hipL: 4 }, root: { x: 0, roll: 0 } }
        ],
        highlights: [{ t: [1.5, 5], at: "head" }],
        captions: [
          { t: 0, text: "A person notices, often on waking or over a day, that one side of the face will not move." },
          { t: 2.5, text: "Arms, legs and speech are normal. Any change there means call an ambulance." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Looking at the right facial nerve from the side." }] },
      {
        type: "closeup", label: "Facial nerve", duration: 10, scene: "face-nerve",
        actions: [
          { t: 0, do: "highlight", target: "facialNerve" },
          { t: 0.4, do: "label", target: "facialNerve", text: "Facial nerve" },
          { t: 2, do: "inflame", target: "facialNerve", amount: 0.8 },
          { t: 2.6, do: "compress", target: "facialNerve", at: "facialCanal" },
          { t: 3, do: "pain", at: "facialCanal" },
          { t: 5, do: "fade", target: "frontalis", to: 0.4 },
          { t: 5.2, do: "label", target: "frontalis", text: "Forehead weak" },
          { t: 5.6, do: "fade", target: "orbicularisOculi", to: 0.4 },
          { t: 5.8, do: "label", target: "orbicularisOculi", text: "Eye will not close" },
          { t: 6.2, do: "fade", target: "zygomaticus", to: 0.4 },
          { t: 6.4, do: "fade", target: "orbicularisOris", to: 0.4 }
        ],
        captions: [
          { t: 0, text: "The facial nerve leaves a narrow bony canal and fans out to the face." },
          { t: 2, text: "Inflammation swells the nerve inside the canal, where there is little room." },
          { t: 5, text: "Signals fail to the whole side: forehead, eyelid and mouth." }
        ]
      },
      {
        type: "micro", label: "Nerve fibres", duration: 9, tissue: "nerve",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.6, stage: "compression" }, { t: 3.2, stage: "ischaemia" }, { t: 4.8, stage: "demyelination" }, { t: 6.8, stage: "regeneration" }],
        captions: [
          { t: 0, text: "Healthy nerve fibres carry signals inside their myelin covering." },
          { t: 1.6, text: "Swelling squeezes the fibres." },
          { t: 3.2, text: "Blood supply to the nerve falls." },
          { t: 4.8, text: "Myelin is damaged and signals are blocked; some axons may also degenerate." },
          { t: 6.8, text: "Fibres recover or regrow. Misdirected regrowth can cause unwanted movements." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N5" }
};
