export default {
  id: "trigeminal-neuralgia",
  name: "Trigeminal neuralgia",
  shortName: "Trigeminal neuralgia",
  aka: ["TN", "tic douloureux", "trifacial neuralgia", "facial nerve pain", "electric shock face pain"],
  region: "headache",
  tissues: ["nerve", "vascular"],
  onset: "gradual",
  mechanismType: ["compression", "vascular", "degenerative"],
  populations: ["more often women and older adults", "people with multiple sclerosis (secondary form)"],
  sports: [],
  urgency: "urgent",
  summary: "Sudden, brief, electric-shock facial pain, often set off by light touch, talking or chewing. Medicines come first; surgery helps some. Physiotherapy supports function, not the nerve itself.",
  keyFacts: [
    { label: "Key features", value: "Sudden, brief, severe attacks in one or more trigeminal divisions [r7], often triggered by trivial stimuli [r8]" },
    { label: "Divisions", value: "The maxillary (cheek) and mandibular (jaw) branches are most affected [r3]" },
    { label: "Peak age", value: "A systematic review found people aged 37 to 67 most affected, about 3 women to 1 man [r3]" },
    { label: "Imaging", value: "MRI is recommended for everyone, because no clinical feature can exclude a secondary cause [r4]" },
    { label: "First-line care", value: "Carbamazepine or oxcarbazepine; surgery if pain is not controlled or drugs are not tolerated [r4]" }
  ],
  overview: "Trigeminal neuralgia is a facial pain disorder with sudden, brief and very severe attacks in the territory of the trigeminal nerve [r7]. Trivial stimuli such as touching the face can trigger them [r8], so people may avoid washing, shaving, brushing their teeth, talking or eating.\n\nIt is classified as classical (vascular compression that changes the nerve root), secondary (caused by another neurological disease such as a tumour or multiple sclerosis) or idiopathic (no cause found) [r5].\n\nThere is no evidence that physiotherapy treats the neuralgia itself. A physiotherapist's role is to recognise it, refer promptly, separate it from jaw and neck disorders, and help people stay active and safe, including when medicines or surgery affect balance.",

  epidemiology: {
    text: "A systematic review of three population-based studies found prevalence in women ranging from 0.03% to 0.3%, about three women to every man, with people aged 37 to 67 most affected; the authors noted the evidence base is small [r3]. A recent review describes higher prevalence in women and older people, with variable incidence estimates and some familial cases [r2].",
    riskFactors: {
      intrinsic: [
        "Female sex and increasing age [r2,r3]",
        "Multiple sclerosis (secondary form) [r5,r6]",
        "Possible genetic predisposition [r2]"
      ],
      extrinsic: [
        "No established lifestyle risk factor",
        "Attack triggers (not causes): touch, chewing, talking, cold wind and tooth brushing (clinical observation)"
      ]
    }
  },

  mechanism: {
    summary: "In classical disease a blood vessel presses on the trigeminal root near the brainstem. The root loses its myelin in that spot and nerve fibres become overexcitable, so a light touch can set off a burst of pain [r2,r7].",
    sequence: [
      "A vessel, plaque or tumour affects the trigeminal root near where it enters the brainstem.",
      "Focal demyelination develops in the root [r2,r7].",
      "Sodium channels are altered and fibres become hyperexcitable [r2,r7].",
      "Ordinary touch or movement of the face triggers a volley of impulses.",
      "The person feels a sudden, brief, electric-shock pain [r7].",
      "Central pain processing changes over time and may maintain symptoms [r2]."
    ],
    variants: [
      { name: "Classical", description: "Vascular compression with morphological change of the root [r5]." },
      { name: "Secondary", description: "Due to an identifiable neurological disease, such as multiple sclerosis or a tumour [r5]." },
      { name: "Idiopathic", description: "No cause identified [r5]." },
      { name: "With continuous pain", description: "Some people also have a background ache between attacks (clinical observation)." }
    ]
  },

  anatomy: {
    text: "The trigeminal nerve is the largest cranial nerve. It carries sensation from the face and mouth and supplies the muscles of mastication. Its three divisions are ophthalmic (V1, forehead and eye), maxillary (V2, cheek and upper jaw) and mandibular (V3, lower jaw). Cell bodies sit in the trigeminal ganglion, and the root enters the pons, connecting with brainstem pain nuclei [r7].",
    structures: [
      { name: "Trigeminal root entry zone", role: "Where the root joins the pons; the usual site of vascular contact" },
      { name: "Trigeminal ganglion", role: "Holds the sensory cell bodies" },
      { name: "Ophthalmic, maxillary and mandibular divisions", role: "Sensation of the upper, middle and lower face" },
      { name: "Trigeminal brainstem nuclei", role: "Relay facial pain and connect with upper neck input" },
      { name: "Muscles of mastication", role: "Jaw movement, supplied by V3" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Neurovascular compression of the root, with morphological change and focal demyelination of primary trigeminal fibres, is a key cause [r2]. Demyelination and altered voltage-gated sodium channels may underlie the attacks, and carbamazepine and oxcarbazepine act on these channels [r7].\n\nContact between a vessel and nerve alone does not confirm the diagnosis [r4].",
    structures: [
      { name: "Trigeminal root", effect: "Compression, atrophy or demyelination [r2]" },
      { name: "Sensory fibres", effect: "Hyperexcitability [r2,r7]" },
      { name: "Central pain networks", effect: "Sensitisation and plasticity; imaging shows changes in pain and emotion regions [r2]" }
    ],
    muscles: [
      { name: "Muscles of mastication", effect: "Guarding and reduced chewing to avoid attacks" },
      { name: "Facial expression muscles", effect: "Wincing or holding the face still; strength is normally intact" },
      { name: "Neck and shoulder muscles", effect: "Tension from protective posture" },
      { name: "General", effect: "Deconditioning and weight loss if eating and activity drop" }
    ],
    cellular: [
      { phase: "Focal demyelination", timing: "Develops over time", description: "Loss of myelin at the compressed root [r2]" },
      { phase: "Channel change and ectopic firing", timing: "Ongoing", description: "Altered sodium channels raise excitability [r7]" },
      { phase: "Central sensitisation", timing: "Variable", description: "Pain processing changes [r2]" }
    ],
    systems: [
      { system: "Nervous", effect: "Paroxysmal neuropathic pain; central changes [r2]" },
      { system: "Psychological", effect: "Studies report mild to moderate depression and moderate to severe anxiety [r8]" },
      { system: "Daily function", effect: "Moderate to severe limitation of daily activities [r8]" },
      { system: "Digestive and nutritional", effect: "Reduced eating and poor oral hygiene from fear of triggers" },
      { system: "Musculoskeletal", effect: "Less activity and more neck and jaw tension" }
    ]
  },

  grading: {
    system: "Diagnostic certainty (Cruccu and colleagues) [r5]",
    grades: [
      { grade: "Possible", description: "Pain paroxysms in a trigeminal distribution" },
      { grade: "Clinically established", description: "Triggered paroxysms" },
      { grade: "Aetiology established", description: "Imaging or neurophysiology shows the cause of classical or secondary neuralgia" }
    ]
  },

  timeframes: {
    summary: "A long-term condition that often runs in bouts with quieter spells (clinical observation). The phases below describe care, not tissue healing.",
    healing: [
      { phase: "Diagnosis", startDay: 0, endDay: 30, description: "Medical assessment, MRI and starting medicine [r4]" },
      { phase: "Medicine adjustment", startDay: 7, endDay: 90, description: "Dose changed by benefit and side effects; specialist review" },
      { phase: "Surgical referral if needed", startDay: 90, endDay: 180, description: "If pain is not controlled or medicines are not tolerated [r4]" },
      { phase: "Long-term follow-up", startDay: 180, endDay: 1825, description: "One cohort compared outcomes over five years [r9]" }
    ],
    milestones: [
      { label: "Medical review and imaging arranged", day: 14, note: "Clinical convention" },
      { label: "Treatment response reviewed", day: 42, note: "Clinical convention" },
      { label: "Activity program established", day: 90, note: "Clinical convention" }
    ],
    returnToSport: "Keep doing activity that does not provoke attacks. Return to driving, work and sport depends on attack control and medicine side effects such as drowsiness or dizziness. Follow local licensing rules."
  },

  clinicalPresentation: {
    symptoms: [
      "Sudden, brief, excruciating attacks in one or more divisions [r7]",
      "Triggered by trivial stimuli [r8] such as light touch, washing, brushing teeth, talking or chewing",
      "Usually one side of the face",
      "Fear of the next attack, avoidance and low mood [r8]"
    ],
    signs: [
      "Neurological examination is often normal in classical disease",
      "Sensory loss, weakness or other signs suggest a secondary cause",
      "The person may avoid letting the face be touched or talk with little movement",
      "Poor oral or facial hygiene on the painful side"
    ]
  },

  assessment: {
    subjective: [
      "Character, duration and frequency of attacks, and the division affected",
      "Triggers and whether there is pain between attacks",
      "Numbness, double vision, hearing change, weakness, balance problems or past neurological episodes (secondary causes) [r5]",
      "Dental history and rash (shingles)",
      "Medicines, side effects, falls, mood, sleep, eating and weight"
    ],
    observation: [
      "Facial movement and guarding during speech",
      "Skin for vesicles or irritation",
      "Gait and alertness (medicine effects)"
    ],
    palpation: [
      "Ask first; avoid known trigger zones",
      "Jaw and neck muscles only if tolerated, to assess other pain sources"
    ],
    rangeOfMotion: [
      "Jaw opening and deviation, within tolerance",
      "Cervical range to screen neck-related pain"
    ],
    strength: [
      "Masseter and temporalis contraction",
      "Limb strength and sit-to-stand"
    ],
    neuro: [
      "Facial sensation in all three divisions and corneal reflex (by a trained clinician)",
      "Other cranial nerves, coordination and reflexes",
      "Refer any deficit [r4]"
    ],
    functional: [
      "Eating, speaking, face care and sleep",
      "Walking balance and falls risk if on antiseizure medicines",
      "Activity level and fitness"
    ],
    specialTests: [
      { name: "History of triggered paroxysms", purpose: "Establish the clinical diagnosis", procedure: "Ask what sets off attacks; do not deliberately provoke severe pain.", positive: "Brief paroxysms in a trigeminal distribution set off by triggers [r5].", refs: ["r5"] },
      { name: "Cranial nerve examination", purpose: "Screen for secondary causes", procedure: "Test sensation, corneal reflex, jaw muscles and neighbouring nerves.", positive: "Any deficit needs urgent medical review.", refs: [] }
    ],
    clinicalRules: [
      { name: "Everyone needs imaging", description: "No clinical characteristic excludes secondary disease, so MRI is recommended; trigeminal reflex testing if MRI is not possible [r4]." }
    ],
    outcomeMeasures: [
      { name: "Attack diary and 0–10 pain rating", use: "Frequency, severity and triggers" },
      { name: "Barrow Neurological Institute pain score", use: "Common surgical outcome score [r10]" },
      { name: "Hospital Anxiety and Depression Scale", use: "Mood screen" },
      { name: "Patient-Specific Functional Scale", use: "Individual activity goals" }
    ],
    imaging: [
      { modality: "MRI with high-resolution trigeminal sequences", indication: "All people with suspected trigeminal neuralgia [r4]", findings: "Vascular contact or root change, tumour or demyelinating plaque" },
      { modality: "Blood tests", indication: "While on carbamazepine or oxcarbazepine (medical team)", findings: "Low sodium or blood count changes" }
    ]
  },

  differentials: [
    { name: "Temporomandibular disorder", id: "tmj-disc-displacement", distinguishing: "Ache with jaw loading, clicking or limited opening rather than shock-like attacks." },
    { name: "Occipital neuralgia", id: "occipital-neuralgia", distinguishing: "Shooting pain in the back of the head in occipital nerve territory." },
    { name: "Cluster headache", id: "cluster-headache", distinguishing: "Attacks lasting much longer, around the eye, with prominent tearing and restlessness." },
    { name: "Dental pain", distinguishing: "Related to a tooth, hot or cold, or biting; dentist review." },
    { name: "Post-herpetic neuralgia or shingles", distinguishing: "Rash history first; herpes zoster is an apparent cause of facial neuralgia [r1]." },
    { name: "Multiple sclerosis", id: "multiple-sclerosis", distinguishing: "Younger age, both sides or other neurological episodes; a cause of secondary neuralgia [r5,r6]." },
    { name: "Giant cell arteritis", distinguishing: "Age over 50 with new head pain, scalp tenderness, jaw claudication or visual symptoms; emergency." }
  ],
  redFlags: [
    "New facial numbness or weakness, hearing loss, double vision or imbalance: urgent medical review for a secondary cause.",
    "Onset under about 40 years, pain on both sides, sensory loss, optic neuritis or other past neurological episodes: raise suspicion of multiple sclerosis or a tumour (clinical convention); MRI is needed in every case [r4].",
    "Sudden severe headache, new weakness, speech change or drooping face: call emergency services.",
    "Age over 50 with new head or face pain, scalp tenderness or jaw pain on chewing: same-day assessment for giant cell arteritis. Any visual loss or double vision: emergency, go now.",
    "Cannot eat or drink because of attacks: urgent medical care; intravenous treatment exists for severe flares [r4].",
    "Suicide risk: severe attacks, low mood and antiseizure medicines all warrant asking directly. Thoughts of self-harm: stay with the person and call emergency services or a crisis team.",
    "On carbamazepine or oxcarbazepine: any new rash needs same-day medical review; blistering, peeling, or rash with fever, facial swelling or sores in the mouth or eyes is an emergency (possible severe skin reaction) [r12].",
    "New confusion, severe drowsiness, seizure or worsening headache and nausea on these medicines: urgent blood sodium check, emergency if severe. Fever, sore throat or unexplained bruising: urgent blood count (clinical convention)."
  ],

  management: {
    principles: "Confirm the diagnosis and cause, control attacks with medicines, consider surgery early when medicines fail, and support mood, nutrition and activity [r4]. Physiotherapy is supportive and should not provoke triggers.",
    medical: [
      { name: "Carbamazepine or oxcarbazepine", description: "First-choice long-term medicines [r4]. The HLA-B*15:02 gene variant greatly raises the risk of severe skin reactions with either drug, and HLA-A*31:01 with carbamazepine [r12]; prescribers may test before starting, particularly in people of Asian ancestry. Both can lower blood sodium, and carbamazepine interacts with many medicines. Physio note: dizziness, drowsiness and unsteadiness can affect exercise and falls risk.", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r12"] },
      { name: "Other or add-on medicines", description: "Lamotrigine, gabapentin, pregabalin, baclofen, phenytoin or botulinum toxin may be used [r4].", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Microvascular decompression", description: "First-line surgery for classical disease [r4]. A meta-analysis of 9 studies found the best pain score in 82.9% immediately and 64.7% at last follow-up [r10]. In a five-year cohort, 59% after decompression and 19% on medicines were pain-free without medication; the groups were not randomised, and only 227 of 626 eligible people completed follow-up [r9].", evidence: "moderate", recommendation: "recommended", refs: ["r4", "r9", "r10"] },
      { name: "Neuroablative procedures", description: "Preferred when MRI shows no vascular contact [r4]; facial numbness is a common effect.", evidence: "limited", recommendation: "consider", refs: ["r4"] },
      { name: "Surgery in multiple sclerosis", description: "Decompression is less effective: about 30% pain-free long term [r6].", evidence: "very-limited", recommendation: "consider", refs: ["r6"] },
      { name: "Psychological and nursing support", description: "Recommended alongside medical and surgical care [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] }
    ],
    physio: [
      { name: "Recognition and referral", description: "Screen facial pain before treating the jaw or neck; refer for diagnosis and MRI [r4].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Graded general activity", description: "Walking, cycling and strength work chosen to avoid triggers such as cold wind. Aims at fitness and mood; no trial shows it reduces attacks.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Balance and falls care", description: "Assess when medicines or surgery cause unsteadiness.", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Relaxation, breathing and pacing", description: "Help people cope with fear and poor sleep, alongside psychology.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Manual therapy, massage or electrotherapy to the face", description: "No good evidence for treating trigeminal neuralgia and they may trigger attacks.", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "The pain comes from an overexcitable nerve, not from damage to your teeth or jaw.",
      "Effective medicines and operations exist; see a doctor if attacks are not controlled.",
      "Do not stop antiseizure medicines suddenly; get medical advice the same day for a new rash.",
      "Have unexplained tooth pain assessed before any extraction.",
      "Staying gently active helps fitness and mood even when you avoid triggers."
    ]
  },

  rehab: {
    overview: "Physiotherapy is supportive and led by the person's triggers. Progress when attacks are controlled and medicines tolerated; scale back during flares. No exercise program has been shown to treat the neuralgia.",
    stages: [
      {
        name: "Flare or acute hospital phase",
        timeframe: "During uncontrolled attacks",
        goals: ["Safety", "Keep moving without triggering pain"],
        precautions: ["Do not touch trigger zones", "Check sedation and balance before mobilising"],
        exercises: [
          { name: "Short walks", dosage: "5–10 minutes, 2–3 times a day", cues: "Avoid draughts; nod rather than talk", figure: { pose: "walk-heel-strike", view: "lateral" } },
          { name: "Seated relaxed breathing", dosage: "5 minutes, several times a day", cues: "Jaw loose, slow breath out", figure: { pose: "sit", view: "lateral", props: ["chair"] } },
          { name: "Sit-to-stand", dosage: "2 × 8, once or twice daily", cues: "Keep breathing; no clenching", figure: { pose: "ex-sit-to-stand", view: "lateral", props: ["chair"] } }
        ],
        progressionCriteria: ["Attacks settling", "Walks safely"]
      },
      {
        name: "Rebuild activity",
        timeframe: "First weeks after control",
        goals: ["Restore routine and fitness"],
        precautions: ["Watch for dizziness from medicines"],
        exercises: [
          { name: "Stationary cycling", dosage: "15–20 minutes, 3 days a week, RPE 3–4 of 10", cues: "Indoors avoids wind triggers", figure: { pose: "ex-static-cycle", view: "lateral", props: ["static-cycle"] } },
          { name: "Lower limb and trunk strength", dosage: "2 × 10, 2 days a week", cues: "Breathe out on effort, teeth apart", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Balance practice", dosage: "4 × 30 s, daily", cues: "Near a bench", figure: { pose: "ex-tandem-stand", view: "lateral", props: ["wall"] } }
        ],
        progressionCriteria: ["Tolerates 20 minutes of activity", "Medicines stable"]
      },
      {
        name: "Long-term self-management",
        timeframe: "Ongoing",
        goals: ["Meet activity guidelines", "Plan for flares"],
        precautions: ["After surgery, follow the surgeon's limits on lifting and exertion"],
        exercises: [
          { name: "Aerobic activity", dosage: "Build towards 150 minutes a week of moderate activity", cues: "Scarf or indoor option in cold wind", figure: { pose: "walk-push-off", view: "lateral" } },
          { name: "Strength circuit", dosage: "2 days a week, major muscle groups", cues: "Progress load gradually", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Relaxation or gentle movement class", dosage: "1–2 times a week", cues: "Skip positions that provoke attacks", figure: { pose: "ex-weight-shift", view: "lateral" } }
        ],
        progressionCriteria: ["Own activity goals met", "Flare plan understood"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Attacks controlled enough for the task", "No disabling drowsiness or dizziness", "Surgeon clearance after decompression"],
    tests: []
  },
  prognosis: "Medicines and surgery help many people, but the course varies. In a five-year cohort, continued pain on medication was reported by 22% after decompression and 49% with medical management; 23% had reduced sensation and 7% hearing impairment after surgery, and 55% of medically treated people had side effects [r9]. Reoperation and other second procedures are options when pain returns [r11].",
  prevention: [
    "No known way to prevent onset",
    "Trigger management and medicine adherence may reduce attacks (clinical convention)"
  ],
  clinicalPearls: [
    "Brief shock-like pain set off by a light touch is neuralgia until shown otherwise.",
    "Referred 'jaw pain' with triggered electric attacks should not be mobilised first; refer.",
    "Ask about balance and drowsiness at every visit while doses are changing.",
    "A young person or both-sided symptoms should prompt a question about multiple sclerosis."
  ],
  related: ["occipital-neuralgia", "tmj-disc-displacement", "cluster-headache", "multiple-sclerosis"],

  safety: {
    beforeTreatment: [
      "Confirm a medical diagnosis and MRI plan [r4]",
      "Trigger zones, current attack frequency and consent before touching the head",
      "Medicines and doses, recent dose changes, rash, sedation, dizziness, falls and latest blood sodium if available",
      "Mood and any thoughts of self-harm",
      "After surgery: wound, headache, leak, hearing and surgical orders"
    ],
    stopCriteria: [
      "New neurological sign: stop and arrange urgent medical review",
      "Severe persistent headache, fever, neck stiffness or clear wound or nasal fluid after surgery: call the surgical team or emergency services",
      "Marked drowsiness, confusion or unsteadiness (clinical convention; follow local policy)"
    ],
    precautions: [
      "Avoid touching or cooling trigger areas",
      "Guard balance work when medicines cause dizziness",
      "Allow non-verbal signals to stop a session"
    ]
  },

  references: [
    { id: "r1", citation: "Cheshire WP. Cranial Neuralgias. Continuum (Minneap Minn). 2015;21(4 Headache):1072-85.", pmid: "26252592", doi: "10.1212/CON.0000000000000194", type: "narrative-review", year: 2015 },
    { id: "r2", citation: "Ashina S, Robertson CE, Srikiatkhachorn A, et al. Trigeminal neuralgia. Nat Rev Dis Primers. 2024;10(1):39.", pmid: "38816415", doi: "10.1038/s41572-024-00523-z", type: "narrative-review", year: 2024 },
    { id: "r3", citation: "De Toledo IP, Conti Réus J, Fernandes M, et al. Prevalence of trigeminal neuralgia: A systematic review. J Am Dent Assoc. 2016;147(7):570-576.e2.", pmid: "27017183", doi: "10.1016/j.adaj.2016.02.014", type: "systematic-review", year: 2016 },
    { id: "r4", citation: "Bendtsen L, Zakrzewska JM, Abbott J, et al. European Academy of Neurology guideline on trigeminal neuralgia. Eur J Neurol. 2019;26(6):831-849.", pmid: "30860637", doi: "10.1111/ene.13950", type: "clinical-practice-guideline", year: 2019 },
    { id: "r5", citation: "Cruccu G, Finnerup NB, Jensen TS, et al. Trigeminal neuralgia: New classification and diagnostic grading for practice and research. Neurology. 2016;87(2):220-8.", pmid: "27306631", doi: "10.1212/WNL.0000000000002840", type: "consensus-statement", year: 2016 },
    { id: "r6", citation: "Sultan H, Sabahi M, Gholamshahi H, et al. Long-term outcomes of microvascular decompression for trigeminal neuralgia in multiple sclerosis: a systematic review and meta-analysis. J Neurosurg. 2026;144(5):1122-1133.", pmid: "41349020", doi: "10.3171/2025.7.JNS243258", type: "meta-analysis", year: 2026 },
    { id: "r7", citation: "Gambeta E, Chichorro JG, Zamponi GW. Trigeminal neuralgia: An overview from pathophysiology to pharmacological treatments. Mol Pain. 2020;16:1744806920901890.", pmid: "31908187", doi: "10.1177/1744806920901890", type: "narrative-review", year: 2020 },
    { id: "r8", citation: "Melek LN, Devine M, Renton T. The psychosocial impact of orofacial pain in trigeminal neuralgia patients: a systematic review. Int J Oral Maxillofac Surg. 2018;47(7):869-878.", pmid: "29526561", doi: "10.1016/j.ijom.2018.02.006", type: "systematic-review", year: 2018 },
    { id: "r9", citation: "Worm J, Heinskou TB, Rochat P, et al. Five-year prospective outcomes of medical management and microvascular decompression in trigeminal neuralgia. J Neurol. 2025;272(10):701.", pmid: "41102594", doi: "10.1007/s00415-025-13447-9", type: "cohort", year: 2025 },
    { id: "r10", citation: "Di Carlo DT, Benedetto N, Perrini P. Clinical outcome after microvascular decompression for trigeminal neuralgia: a systematic review and meta-analysis. Neurosurg Rev. 2022;46(1):8.", pmid: "36481917", doi: "10.1007/s10143-022-01922-0", type: "meta-analysis", year: 2022 },
    { id: "r11", citation: "Baig Mirza A, Fayez F, Georgiannakis A, et al. Recurrent trigeminal neuralgia following MVD: a meta-analysis of second-line treatment strategies. Neurosurg Focus. 2025;59(3):E16.", pmid: "40889405", doi: "10.3171/2025.6.FOCUS25438", type: "meta-analysis", year: 2025 },
    { id: "r12", citation: "Phillips EJ, Sukasem C, Whirl-Carrillo M, et al. Clinical Pharmacogenetics Implementation Consortium Guideline for HLA Genotype and Use of Carbamazepine and Oxcarbazepine: 2017 Update. Clin Pharmacol Ther. 2018;103(4):574-581.", pmid: "29392710", doi: "10.1002/cpt.1004", type: "clinical-practice-guideline", year: 2018 }
  ],

  animation: {
    title: "How trigeminal neuralgia happens",
    phases: [
      {
        type: "moi", label: "An attack", duration: 6, view: "lateral", environment: "home",
        actors: [{ id: "patient", kit: "patient-older" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: 0 } },
          { t: 1.8, pose: "stand", root: { x: 0 }, joints: { shoulderL: 40, elbowL: 130 } },
          { t: 2.4, pose: "head-hold", root: { x: -4 }, ease: "in" },
          { t: 4.0, pose: "head-hold", root: { x: -4 }, joints: { neck: 14 } },
          { t: 6.0, pose: "stand", root: { x: -4 } }
        ],
        impacts: [{ t: 2.4, at: "head" }],
        highlights: [{ t: [2.3, 4.8], at: "head" }],
        captions: [
          { t: 0, text: "A light touch to the face, such as washing or brushing, is about to set it off." },
          { t: 2.4, text: "A sudden electric-shock pain shoots through one side of the face." },
          { t: 4.4, text: "The attack is brief, but the person may avoid touching the face afterwards." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "head", captions: [{ t: 0, text: "Zooming to where the left trigeminal nerve joins the brainstem." }] },
      {
        type: "closeup", label: "Vessel on nerve", duration: 9, scene: "brain-base",
        actions: [
          { t: 0, do: "highlight", target: "trigeminalNerve" },
          { t: 0.3, do: "label", target: "trigeminalNerve", at: "trigeminalRoot", text: "Trigeminal nerve" },
          { t: 0.6, do: "camera", at: "trigeminalRoot", zoom: 1.9, dur: 1.2 },
          { t: 1.2, do: "label", target: "pons", at: "ponsCentre", text: "Brainstem (pons)" },
          { t: 2.4, do: "pulse", target: "basilarArtery" },
          { t: 2.6, do: "arrow", at: "trigeminalRoot", dir: "lateral", label: "Vessel pulsing on root" },
          { t: 3.8, do: "compress", target: "trigeminalNerve", at: "trigeminalRoot" },
          { t: 5.6, do: "demyelinate", target: "trigeminalNerve", at: "trigeminalRoot" },
          { t: 6.8, do: "fire", target: "trigeminalNerve", at: "trigeminalRoot" },
          { t: 6.8, do: "pain", at: "trigeminalRoot" }
        ],
        captions: [
          { t: 0, text: "The trigeminal nerve carries feeling from the face into the brainstem." },
          { t: 2.6, text: "A nearby blood vessel presses on the nerve root." },
          { t: 5.6, text: "The myelin wears away at that spot." },
          { t: 6.8, text: "The bare fibres fire in bursts, felt as shocks in the face." }
        ]
      },
      {
        type: "micro", label: "Myelin damage", duration: 8, tissue: "nerve", variant: "root-contact",
        stages: [{ t: 0, stage: "healthy" }, { t: 1.6, stage: "compression" }, { t: 3.4, stage: "demyelination" }, { t: 5, stage: "cross-firing" }],
        captions: [
          { t: 0, text: "Healthy myelin keeps each signal in its own fibre." },
          { t: 1.6, text: "A blood vessel resting on the root distorts it." },
          { t: 3.4, text: "Myelin is lost at that spot." },
          { t: 5, text: "Bare fibres become overexcitable and fire in bursts. Medicines calm them; surgery can move the vessel." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N8" }
};
