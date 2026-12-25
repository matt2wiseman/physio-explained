export default {
  id: "occipital-neuralgia",
  name: "Occipital neuralgia",
  shortName: "Occipital neuralgia",
  aka: ["ON", "Arnold's neuralgia", "greater occipital neuralgia", "pinched nerve back of head", "shooting pain back of head"],
  region: "headache",
  tissues: ["nerve"],
  onset: "acute-or-gradual",
  mechanismType: ["compression", "insidious"],
  populations: ["more often women", "people with migraine", "after neck or head trauma"],
  sports: [],
  urgency: "routine",
  summary: "Sharp, shooting or stabbing pain from the upper neck into the back of the head, along the occipital nerves, with a tender or sensitive scalp. Other causes need to be ruled out.",
  keyFacts: [
    { label: "Pain pattern", value: "Shooting, stabbing or sharp pain in the greater, lesser or third occipital nerve areas, often in brief attacks [r1]" },
    { label: "Usual side and nerve", value: "A meta-analysis found one-sided pain in 81% and greater occipital nerve involvement in 98% [r2]" },
    { label: "Diagnosis", value: "Clinical, supported by temporary relief from a nerve block [r1]" },
    { label: "Often with", value: "Co-existing migraine (46%) and past neck trauma (30%) in clinic samples [r2]" },
    { label: "First-line care", value: "Conservative care first, then injections or other procedures [r3]" }
  ],
  overview: "Occipital neuralgia is a nerve pain felt at the back of the head, in the areas supplied by the greater, lesser or third occipital nerves [r1]. Attacks can last seconds to minutes, and the scalp or hair can feel unpleasant or painful when touched [r1].\n\nIt overlaps with cervicogenic headache and migraine, which can also cause neck and occipital pain and may occur together, so careful diagnosis matters [r3,r4].\n\nPhysiotherapy has a plausible role in addressing neck muscle tension, posture, loading habits and confidence, but the research specific to occipital neuralgia is very limited [r5].",

  epidemiology: {
    text: "No population-based studies were identified in a 2025 review of 15 clinic-based studies (579 patients). Pooled results placed presentation in the fifth decade of life, with 73% female [r2]. A narrative review places the peak incidence at 60 to 69 years [r3], which does not match the pooled age, so published figures are uncertain.",
    riskFactors: {
      intrinsic: [
        "Female sex [r2]",
        "Migraine history [r2]",
        "Degenerative change in the upper neck or a nerve lesion [r3]"
      ],
      extrinsic: [
        "Neck or head trauma [r2,r3]",
        "Surgery to the upper neck or scalp (clinical observation)",
        "Sustained neck positions that provoke symptoms (clinical observation)"
      ]
    }
  },

  mechanism: {
    summary: "The occipital nerves come from the upper neck and pass through muscle and fascia to the scalp. Irritation or compression along the way, or a secondary cause, can make them fire and become sensitive. Often no cause is found [r3].",
    sequence: [
      "A nerve is irritated by trauma, tight tissue, a nearby artery, joint change or another lesion [r3,r6], or no cause is found.",
      "The nerve becomes sensitive at points where it passes through muscle or fascia [r6].",
      "Brief sharp or shooting pain travels up the back of the head [r1].",
      "The scalp may become sensitive to light touch [r1].",
      "Neck muscles guard, which may add a dull ache."
    ],
    variants: [
      { name: "Greater occipital", description: "Medial back of the head up to the vertex; by far the most common [r2]." },
      { name: "Lesser occipital", description: "Side of the back of the head, behind the ear." },
      { name: "Third occipital", description: "Lower occiput and upper neck; linked with the C2–3 joint." },
      { name: "Secondary", description: "Due to trauma, compression, giant cell arteritis or tumour [r3]." }
    ]
  },

  anatomy: {
    text: "The greater and lesser occipital nerves arise from the C2 and C3 nerve trunks, and the third occipital nerve from C3 [r3]. A cadaver study described six possible compression points along the greater occipital nerve, from between semispinalis and obliquus capitis inferior to the trapezius insertion and the crossing of the occipital artery [r6]. Ultrasound can show the nerves and guide blocks [r7].",
    structures: [
      { name: "Greater occipital nerve", role: "Sensation to most of the back of the scalp" },
      { name: "Lesser and third occipital nerves", role: "Sensation behind the ear and lower occiput" },
      { name: "Obliquus capitis inferior and semispinalis capitis", role: "Muscles the greater occipital nerve passes around and through [r6]" },
      { name: "Upper trapezius attachment", role: "Fascial exit near the superior nuchal line [r6]" },
      { name: "Occipital artery", role: "Often crosses the nerve [r6]" },
      { name: "C1–C3 joints and nerve roots", role: "Upper neck sources that share these pathways" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Usually no visible tissue damage is found. The problem is thought to be irritation or entrapment of an occipital nerve where it passes through neck muscle and fascia [r6,r7], or a secondary cause such as trauma, nerve root compression, giant cell arteritis or tumour [r3]. Imaging changes in the neck are often incidental [r3].",
    structures: [
      { name: "Occipital nerves", effect: "Irritation and abnormal firing; reduced sensation is common [r2]" },
      { name: "Scalp", effect: "Dysaesthesia or allodynia [r1]" },
      { name: "Upper neck joints", effect: "May contribute or cause similar pain [r3]" }
    ],
    muscles: [
      { name: "Suboccipitals", effect: "Guarding and tenderness" },
      { name: "Semispinalis capitis", effect: "Possible site of nerve compression [r6]" },
      { name: "Upper trapezius", effect: "Tenderness; possible compression at its insertion [r6]" },
      { name: "Deep neck flexors", effect: "May lose endurance with persistent neck pain (clinical observation)" }
    ],
    cellular: [
      { phase: "Irritation", timing: "Onset", description: "Mechanical or other irritation of the nerve [r6]" },
      { phase: "Abnormal firing", timing: "During attacks", description: "The irritated nerve produces brief shooting pain [r1] (mechanism proposed)" },
      { phase: "Sensitisation", timing: "Persisting cases", description: "Lowered firing threshold; touch may hurt (proposed)" }
    ],
    systems: [
      { system: "Nervous", effect: "Neuropathic pain in occipital territories [r1]" },
      { system: "Musculoskeletal", effect: "Guarding and reduced neck movement" },
      { system: "Psychological", effect: "Worry about serious disease, poor sleep and avoidance (clinical observation)" }
    ]
  },

  grading: null,

  timeframes: {
    summary: "The course varies from a short episode to persistent pain. There are no established healing stages; timings below are clinical convention.",
    healing: [
      { phase: "Assessment and settling", startDay: 0, endDay: 14, description: "Exclude other causes; reduce irritation" },
      { phase: "Conservative care", startDay: 7, endDay: 84, description: "Education, activity, medicines and physiotherapy [r3]" },
      { phase: "Procedures if persisting", startDay: 42, endDay: 180, description: "Nerve block, pulsed radiofrequency or specialist options [r3]" }
    ],
    milestones: [
      { label: "Secondary causes considered", day: 0 },
      { label: "Review response to conservative care", day: 42, note: "Clinical convention" },
      { label: "Specialist review if disabling", day: 84, note: "Clinical convention" }
    ],
    returnToSport: "Return as symptoms allow once serious causes are excluded. Build neck positions and contact demands gradually."
  },

  clinicalPresentation: {
    symptoms: [
      "Sharp, shooting or stabbing pain from the upper neck or skull base upwards [r1]",
      "Attacks lasting seconds to minutes, often severe [r1]",
      "Usually one side [r2]",
      "Scalp or hair sensitivity, for example when brushing or lying on a pillow [r1]",
      "A dull ache may persist between attacks"
    ],
    signs: [
      "Tenderness over the affected nerve [r1]",
      "Altered sensation in the nerve territory [r2]",
      "Pressure over the nerve reproducing the pain",
      "Neck movement may be guarded"
    ]
  },

  assessment: {
    subjective: [
      "Onset, trauma, surgery, quality, duration and territory of pain",
      "Sudden or worst-ever headache, fever, neurological symptoms, vascular risk",
      "Age over 50, jaw claudication, visual symptoms, unexplained weight loss, cancer history",
      "Migraine features and headache medicine days",
      "Positions, work and sleep that aggravate"
    ],
    observation: [
      "Head and neck posture",
      "Scalp for rash (shingles) or wounds",
      "Guarding"
    ],
    palpation: [
      "Greater occipital nerve medial to the occipital artery below the nuchal line",
      "Lesser occipital nerve behind the mastoid",
      "Upper cervical joints and muscles, gently"
    ],
    rangeOfMotion: [
      "Active cervical range and symptom response",
      "Flexion–rotation test where safe"
    ],
    strength: [
      "Deep neck flexor endurance",
      "Scapular muscle endurance"
    ],
    neuro: [
      "Scalp sensation",
      "Cranial nerves, upper and lower limb neurological screen and gait"
    ],
    functional: [
      "Sleeping position, desk work, driving head checks and exercise"
    ],
    specialTests: [
      { name: "Occipital nerve palpation", purpose: "Reproduce familiar pain", procedure: "Gentle pressure over each nerve and compare sides.", positive: "Tenderness over the affected branch, one supporting criterion [r1].", refs: ["r1"] },
      { name: "Diagnostic occipital nerve block", purpose: "Support the diagnosis (medical)", procedure: "Local anaesthetic around the suspected nerve.", positive: "Temporary relief [r1]; relief also occurs in other headaches, so it is not specific [r3].", refs: ["r1", "r3"] },
      { name: "Flexion–rotation test", purpose: "Consider an upper cervical source", procedure: "Only after dissection and instability are excluded: fully flex the neck in supine and rotate each way.", positive: "Restricted, painful rotation suggests upper cervical involvement, not neuralgia itself.", refs: [] }
    ],
    clinicalRules: [
      { name: "ICHD-3 criteria", description: "Pain in an occipital nerve territory with at least two of: brief recurring attacks, severe intensity, shooting or stabbing quality; plus scalp dysaesthesia or allodynia and nerve tenderness or trigger points; eased temporarily by nerve block; not better explained otherwise [r1,r3]." }
    ],
    outcomeMeasures: [
      { name: "0–10 pain rating and attack diary", use: "Frequency and severity" },
      { name: "Headache Impact Test (HIT-6)", use: "Effect on life" },
      { name: "Neck Disability Index", use: "Neck-related function" },
      { name: "Patient-Specific Functional Scale", use: "Individual goals" }
    ],
    imaging: [
      { modality: "MRI of brain or cervical spine", indication: "Red flags, neurological signs, atypical or persistent pain, or before some procedures [r3]", findings: "Tumour, Chiari malformation or cord and root disease; incidental wear is common [r3]" },
      { modality: "CT or X-ray", indication: "Suspected bony injury or instability", findings: "Fracture or subluxation [r3]" },
      { modality: "Ultrasound", indication: "To view nerves and guide blocks [r7]", findings: "Possible entrapment site" }
    ]
  },

  differentials: [
    { name: "Cervicogenic headache", id: "cervicogenic-headache", distinguishing: "Dull ache provoked by neck movement or posture, without brief shooting attacks [r3]." },
    { name: "Migraine", id: "migraine", distinguishing: "Longer attacks with nausea and light or sound sensitivity; often coexists [r2,r4]." },
    { name: "Tension-type headache", id: "tension-type-headache", distinguishing: "Pressing, both sides, mild to moderate." },
    { name: "Cervical arterial dysfunction", id: "cervical-arterial-dysfunction", distinguishing: "New, unusual neck or occipital pain with neurological symptoms; emergency." },
    { name: "Cervical radiculopathy", id: "cervical-radiculopathy", distinguishing: "Arm pain, sensory or strength changes; high roots can reach the head." },
    { name: "Giant cell arteritis", distinguishing: "Over 50 with new headache, scalp tenderness, jaw claudication or visual change [r3]." },
    { name: "Posterior fossa or upper neck tumour or malformation", id: "brain-tumour", distinguishing: "Progressive pain, cough-provoked pain or neurological signs [r3]." }
  ],
  redFlags: [
    "Sudden, explosive or worst-ever headache: call emergency services.",
    "New neck or occipital pain with dizziness, double vision, slurred speech, drooping eyelid or unequal pupils, unsteadiness, face or limb weakness or numbness: call emergency services (possible artery dissection or stroke).",
    "New, sudden or unfamiliar neck or occipital pain, even without neurological signs and especially after minor neck trauma or strain: same-day medical assessment for artery dissection; do not treat the neck.",
    "Fever, neck stiffness or drowsiness: emergency assessment for meningitis.",
    "Age over 50 with new headache, scalp tenderness or jaw pain on chewing: same-day medical review for giant cell arteritis. Any visual loss or double vision: emergency.",
    "Neck pain after significant trauma, or with rheumatoid arthritis, Down syndrome or other causes of ligament laxity and a feeling of the head being unsupported, limb tingling, clumsiness or gait change: do not move the neck; immobilise and get urgent imaging for upper cervical instability.",
    "Progressive pain, weight loss, cancer history or new neurological signs: prompt medical investigation."
  ],

  management: {
    principles: "Exclude serious and alternative causes, start with conservative care, and use procedures for persisting pain [r3]. Evidence for most treatments is limited.",
    medical: [
      { name: "Pain medicines", description: "Neuropathic pain medicines or simple analgesia chosen by a doctor; limit frequent analgesic use to avoid medication-overuse headache [r3].", evidence: "expert-opinion", recommendation: "consider", refs: ["r3"] },
      { name: "Occipital nerve block", description: "A meta-analysis of 12 trials in people with occipital headaches (not only neuralgia) found lower pain than before injection at 1–6 weeks, with a smaller change at 12–24 weeks; these before-and-after changes do not show the effect over placebo [r8].", evidence: "limited", recommendation: "consider", refs: ["r8", "r3"] },
      { name: "Pulsed radiofrequency", description: "In a trial of 81 people with occipital neuralgia or migraine with nerve tenderness, it reduced occipital pain more than steroid injection at 6 weeks, with less clear gains in other outcomes [r9].", evidence: "limited", recommendation: "consider", refs: ["r9", "r3"] },
      { name: "Botulinum toxin", description: "Effect is undetermined because blinded studies are lacking [r10].", evidence: "very-limited", recommendation: "consider", refs: ["r10", "r11"] },
      { name: "Occipital nerve stimulation", description: "May be used for medically refractory cases; supporting studies are low-level [r12].", evidence: "limited", recommendation: "consider", refs: ["r12"] },
      { name: "Decompression or nerve surgery", description: "Last resort; no method is clearly superior [r13].", evidence: "very-limited", recommendation: "consider", refs: ["r13", "r11"] }
    ],
    physio: [
      { name: "Education and self-management", description: "Explain the nerve pain, red flags, pillow and desk positions and pacing [r3].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r3", "r5"] },
      { name: "Graded neck and shoulder exercise", description: "Deep neck flexor and scapular endurance within tolerance. No trial specific to this condition [r5].", evidence: "expert-opinion", recommendation: "consider", refs: ["r5"] },
      { name: "Gentle manual therapy", description: "May help muscle tension or a coexisting cervicogenic headache; support is indirect, from cervicogenic headache studies [r14]. Avoid strong pressure on a sensitive nerve.", evidence: "very-limited", recommendation: "consider", refs: ["r14", "r5"] },
      { name: "TENS", description: "Only very low-quality evidence in occipital neuralgia [r5].", evidence: "very-limited", recommendation: "consider", refs: ["r5"] },
      { name: "Acupuncture", description: "A meta-analysis reported benefit over medication; it says further studies are needed to confirm this [r15].", evidence: "very-limited", recommendation: "consider", refs: ["r15"] },
      { name: "High-velocity upper cervical manipulation during an undiagnosed new headache", description: "Do not use before vascular and structural causes are excluded, and not at all with upper cervical instability.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "The pain comes from an irritated nerve; severe pain does not always mean damage.",
      "Sudden or different pain, or new neurological symptoms, needs emergency care.",
      "Change neck position often and keep gently active.",
      "Choose a pillow that does not press on the sore spot.",
      "A nerve block that helps for a while does not guarantee lasting relief."
    ]
  },

  rehab: {
    overview: "Start gently, keep symptoms settling within a few hours, and progress endurance and daily tolerance. The program is based on clinical reasoning rather than trials [r5].",
    stages: [
      {
        name: "Settle",
        timeframe: "Weeks 0–2",
        goals: ["Reduce irritation", "Keep moving"],
        precautions: ["Screen red flags first", "No sustained end-range extension or pressure on the nerve"],
        exercises: [
          { name: "Chin nods", dosage: "8 reps, 3 times a day", cues: "Small movement, no pain spike", figure: { pose: "ex-chin-tuck", view: "lateral" } },
          { name: "Relaxed breathing", dosage: "5 minutes, twice daily", cues: "Shoulders soft", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Easy walking", dosage: "10–20 minutes daily", cues: "Look ahead, arms swing", figure: { pose: "walk-heel-strike", view: "lateral" } }
        ],
        progressionCriteria: ["Attacks less frequent or settling", "Sleep improving"]
      },
      {
        name: "Restore movement and endurance",
        timeframe: "Weeks 2–6",
        goals: ["Comfortable neck range", "Better postural endurance"],
        precautions: ["Flare settles within 24 hours"],
        exercises: [
          { name: "Cervical rotation", dosage: "2 × 8 each way, daily", cues: "Within comfort", figure: { pose: "ex-chin-tuck", view: "lateral" } },
          { name: "Deep neck flexor hold", dosage: "5 × 10 s, daily", cues: "Lengthen back of neck", figure: { pose: "ex-chin-tuck", view: "lateral" } },
          { name: "Band rows", dosage: "2 × 12, 3 days a week", cues: "Neck relaxed", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Wall slides", dosage: "2 × 10, daily", cues: "Ribs down", figure: { pose: "ex-wall-slide", view: "lateral", props: ["wall"] } }
        ],
        progressionCriteria: ["Holds 10 s without symptoms rising", "Desk work tolerated with breaks"]
      },
      {
        name: "Build capacity",
        timeframe: "Weeks 6–12",
        goals: ["Return to usual work and sport"],
        precautions: ["Refer back if pain persists or changes"],
        exercises: [
          { name: "Isometric neck hold", dosage: "5 × 10 s each direction, 3 days a week", cues: "Gentle to moderate effort", figure: { pose: "ex-neck-isometric", view: "anterior" } },
          { name: "Scapular strength", dosage: "3 × 10, 2–3 days a week", cues: "Progress band or weight", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Aerobic exercise", dosage: "Build to 150 minutes a week", cues: "Any enjoyed activity", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } }
        ],
        progressionCriteria: ["Own goals met", "Knows flare plan"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Serious causes excluded", "Comfortable functional neck range", "Sport positions tolerated without a flare"],
    tests: ["Sport-specific head checks and positions without a symptom flare within 24 hours (clinical convention)"]
  },
  prognosis: "Conservative care is the usual first step, followed by injections; relief from local anaesthetic injections is often short-lived [r3] and some cases persist. Long-term natural history is poorly studied; high-quality evidence is lacking [r2,r13].",
  prevention: [
    "No proven prevention",
    "Vary sustained neck positions (clinical convention)",
    "Manage coexisting migraine"
  ],
  clinicalPearls: [
    "Scalp dysaesthesia with shooting pain points toward a nerve source.",
    "A positive block does not rule out migraine or cervicogenic headache [r3].",
    "New occipital pain can be the first sign of artery dissection; screen every time.",
    "Irritable nerve points respond poorly to deep massage."
  ],
  related: ["cervicogenic-headache", "migraine", "trigeminal-neuralgia", "cervical-radiculopathy", "whiplash-associated-disorder"],

  safety: {
    beforeTreatment: [
      "Vascular, trauma, infection and arteritis screen",
      "Before any neck movement test, manual therapy or exercise: screen for artery dissection features and for upper cervical instability (trauma, rheumatoid arthritis, Down syndrome, connective tissue disorder)",
      "Neurological examination including cranial nerves",
      "Recent injections, procedures or implanted stimulator and medical instructions",
      "Consent and agreed limits before touching the scalp or neck"
    ],
    stopCriteria: [
      "Sudden severe or unfamiliar head or neck pain: stop and call emergency services",
      "Dizziness, visual or speech change, weakness or numbness: emergency care",
      "Sustained pain spike or spreading sensory change: stop that technique and reassess"
    ],
    precautions: [
      "No TENS over an implanted stimulator or over the front of the neck",
      "Avoid strong or sustained upper cervical positions",
      "Suspected dissection or instability: no flexion–rotation test, manipulation, mobilisation, traction or neck exercise until medically cleared",
      "Neuropathic pain medicines can cause drowsiness and dizziness: check balance before exercise",
      "After a nerve block, numbness can mask pain; keep loading gentle"
    ]
  },

  references: [
    { id: "r1", citation: "Headache Classification Committee of the International Headache Society (IHS). The International Classification of Headache Disorders, 3rd edition. Cephalalgia. 2018;38(1):1-211.", pmid: "29368949", doi: "10.1177/0333102417738202", type: "consensus-statement", year: 2018 },
    { id: "r2", citation: "Melchior AG, Al-Khazali S, Christensen RH, et al. Epidemiology and clinical features of occipital neuralgia: A systematic review and meta-analysis. Cephalalgia. 2025;45(2):3331024251317595.", pmid: "40017062", doi: "10.1177/03331024251317595", type: "meta-analysis", year: 2025 },
    { id: "r3", citation: "Lefel N, van Suijlekom H, Cohen SPC, et al. 11. Cervicogenic headache and occipital neuralgia. Pain Pract. 2025;25(1):e13405.", pmid: "39219023", doi: "10.1111/papr.13405", type: "narrative-review", year: 2025 },
    { id: "r4", citation: "Mathew PG, Sailesh S. A Pain in the Neck: Occipital Neuralgia vs. Cervicogenic Headache vs. Migrainous Cervicalgia. Curr Pain Headache Rep. 2025;29(1):101.", pmid: "40691746", doi: "10.1007/s11916-025-01419-7", type: "narrative-review", year: 2025 },
    { id: "r5", citation: "Deuel D, Sandgren A, Nelson EO, et al. Conservative Management of Occipital Neuralgia Supported by Physical Therapy: A Review of Available Research and Mechanistic Rationale to Guide Treatment. Curr Pain Headache Rep. 2024;28(12):1321-1331.", pmid: "38958920", doi: "10.1007/s11916-024-01288-6", type: "narrative-review", year: 2024 },
    { id: "r6", citation: "Janis JE, Hatef DA, Ducic I, et al. The anatomy of the greater occipital nerve: Part II. Compression point topography. Plast Reconstr Surg. 2010;126(5):1563-1572.", pmid: "20639804", doi: "10.1097/PRS.0b013e3181ef7f0c", type: "biomechanical", year: 2010 },
    { id: "r7", citation: "Fenech M, Jackson S, Boyle J. Greater, Lesser, and Third Occipital Nerve Entrapment: Sonographic Anatomy and Imaging. Semin Ultrasound CT MR. 2026;47(3-4):198-211.", pmid: "42276431", doi: "10.1053/j.sult.2026.06.004", type: "narrative-review", year: 2026 },
    { id: "r8", citation: "Evans AG, Joseph KS, Samouil MM, et al. Nerve blocks for occipital headaches: A systematic review and meta-analysis. J Anaesthesiol Clin Pharmacol. 2023;39(2):170-180.", pmid: "37564833", doi: "10.4103/joacp.JOACP_62_21", type: "meta-analysis", year: 2023 },
    { id: "r9", citation: "Cohen SP, Peterlin BL, Fulton L, et al. Randomized, double-blind, comparative-effectiveness study comparing pulsed radiofrequency to steroid injections for occipital neuralgia or migraine with occipital nerve tenderness. Pain. 2015;156(12):2585-2594.", pmid: "26447705", doi: "10.1097/j.pain.0000000000000373", type: "rct", year: 2015 },
    { id: "r10", citation: "Jabbari B, Tohidian A. An update on botulinum toxin treatment of painful diabetic neuropathy, post-traumatic painful neuropathy/neuralgia, post-herpetic neuralgia and occipital neuralgia. Toxicon. 2025;255:108237.", pmid: "39798899", doi: "10.1016/j.toxicon.2025.108237", type: "narrative-review", year: 2025 },
    { id: "r11", citation: "Pan W, Peng J, Elmofty D. Occipital Neuralgia. Curr Pain Headache Rep. 2021;25(9):61.", pmid: "34287719", doi: "10.1007/s11916-021-00972-1", type: "narrative-review", year: 2021 },
    { id: "r12", citation: "Staudt MD, Hayek SM, Rosenow JM, et al. Congress of Neurological Surgeons Systematic Review and Evidence-Based Guidelines for Occipital Nerve Stimulation for the Treatment of Patients With Medically Refractory Occipital Neuralgia: Update. Neurosurgery. 2023;93(3):493-495.", pmid: "37458729", doi: "10.1227/neu.0000000000002578", type: "clinical-practice-guideline", year: 2023 },
    { id: "r13", citation: "Howard SD, Karsalia R, Ghenbot Y, et al. A surgical decision aid for occipital neuralgia with literature review and single center case series. Clin Neurol Neurosurg. 2024;236:108082.", pmid: "38101258", doi: "10.1016/j.clineuro.2023.108082", type: "narrative-review", year: 2024 },
    { id: "r14", citation: "Reynolds B, McDevitt A, Kelly J, et al. Manual physical therapy for neck disorders: an umbrella review. J Man Manip Ther. 2025;33(1):18-35.", pmid: "39607420", doi: "10.1080/10669817.2024.2425788", type: "systematic-review", year: 2025 },
    { id: "r15", citation: "Zheng H, Li C, Hu J, et al. Effects of acupuncture in the treatment of occipital neuralgia: A systematic review and meta-analysis. Medicine (Baltimore). 2022;101(48):e31891.", pmid: "36482655", doi: "10.1097/MD.0000000000031891", type: "meta-analysis", year: 2022 }
  ],

  animation: {
    title: "How occipital neuralgia happens",
    phases: [
      {
        type: "moi", label: "A shooting pain", duration: 6, view: "lateral", environment: "office",
        actors: [{ id: "patient", kit: "patient" }],
        props: [{ type: "chair" }, { type: "table" }],
        keyframes: [
          { t: 0, pose: "sit-desk", root: { x: 0 } },
          { t: 2.0, pose: "sit-desk", root: { x: 0 }, joints: { neck: 20 } },
          { t: 2.8, pose: "sit-head-hold", root: { x: 0 }, ease: "in" },
          { t: 4.6, pose: "sit-head-hold", root: { x: 0 } },
          { t: 6.0, pose: "sit-desk", root: { x: 0 } }
        ],
        impacts: [{ t: 2.8, at: "neck" }],
        highlights: [{ t: [2.7, 5.0], at: "head" }],
        captions: [
          { t: 0, text: "Sitting with the neck held in one position at a desk." },
          { t: 2.8, text: "A sharp pain shoots from the top of the neck up the back of the head." },
          { t: 4.6, text: "The scalp can stay tender or sensitive to touch." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Zooming to the nerves at the back of the head." }] },
      {
        type: "closeup", label: "Occipital nerve", duration: 9, scene: "head-trigeminal", view: "lateral", side: "R",
        actions: [
          { t: 0, do: "highlight", target: "greaterOccipitalNerve" },
          { t: 0.3, do: "label", target: "greaterOccipitalNerve", text: "Greater occipital" },
          { t: 1.5, do: "label", target: "suboccipitals", text: "Deep neck muscles" },
          { t: 2.5, do: "highlight", target: "upperTrapezius" },
          { t: 2.6, do: "camera", at: "greaterOccipitalExit", zoom: 2.8, dur: 1.2 },
          { t: 3.2, do: "spasm", target: "upperTrapezius", at: 0.05 },
          { t: 3.4, do: "entrap", target: "greaterOccipitalNerve", at: "greaterOccipitalExit" },
          { t: 3.7, do: "label", target: "greaterOccipitalNerve", at: "greaterOccipitalExit", text: "Nerve squeezed here" },
          { t: 5.2, do: "irritate", target: "greaterOccipitalNerve" },
          { t: 6.2, do: "camera", zoom: 1.2, dur: 1 },
          { t: 6.6, do: "fire", target: "greaterOccipitalNerve" },
          { t: 6.6, do: "pain", at: "occiput" }
        ],
        captions: [
          { t: 0, text: "The greater occipital nerve runs from the upper neck to the scalp." },
          { t: 2.5, text: "It passes around and through neck muscles on the way." },
          { t: 3.4, text: "Pressure or injury may irritate it, though often no cause is found." },
          { t: 6.6, text: "The irritated nerve fires, felt as shooting pain over the back of the head." }
        ]
      },
      {
        type: "micro", label: "Irritated nerve", duration: 7, tissue: "nerve",
        stages: [{ t: 0, stage: "healthy" }, { t: 2.5, stage: "compression" }],
        captions: [
          { t: 0, text: "A healthy nerve glides and carries ordinary feeling from the scalp." },
          { t: 2.5, text: "Squeezing can make it oversensitive. Reducing irritation gives it a chance to settle." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N8" }
};
