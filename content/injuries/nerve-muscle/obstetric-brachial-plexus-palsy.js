export default {
  id: "obstetric-brachial-plexus-palsy",
  name: "Birth-related brachial plexus palsy",
  shortName: "Birth brachial plexus palsy",
  aka: ["obstetric brachial plexus palsy", "OBPP", "neonatal brachial plexus palsy", "brachial plexus birth injury", "Erb's palsy", "Erb–Duchenne palsy", "Klumpke palsy"],
  region: "nerve-muscle",
  tissues: ["nerve", "muscle", "joint-capsule"],
  onset: "acute",
  mechanismType: ["traction"],
  populations: ["newborn babies", "babies after shoulder dystocia or instrumented delivery", "large-for-dates babies", "children and adolescents living with residual weakness"],
  sports: [],
  urgency: "urgent",
  summary: "A stretch or tear of the brachial plexus around birth, seen as a floppy or weakly moving arm. Many babies recover, but refer to a specialist centre by 1 month so nerve surgery is not delayed.",
  keyFacts: [
    { label: "Incidence", value: "About 2 per 1000 births (pooled 2.1; 95% CI 1.6–2.6)" },
    { label: "Referral", value: "To a multidisciplinary brachial plexus centre by 1 month of age" },
    { label: "Surgery timing", value: "Centre criteria applied from 3 months; earlier for total palsy with signs of root avulsion" },
    { label: "Key sign", value: "Horner's syndrome or a paralysed hand points to severe injury" },
    { label: "Watch", value: "Breathing and feeding (phrenic nerve), and the shoulder joint" }
  ],
  overview: "Birth-related brachial plexus palsy is an injury to the nerves supplying the arm (C5 to T1), thought to happen during labour and delivery [r1]. Newborns with mild and severe injuries look much the same at first, with one flaccid arm, so severity is judged by repeated examination over the first months [r1].\n\nRecovery is often good but is not guaranteed: children with incomplete recovery can have lifelong weakness, joint deformity and a shorter limb [r1]. The physiotherapist's jobs are to refer on time, to record active movement carefully, to keep joints supple, especially the shoulder, and to help the child use the arm as they develop.",

  epidemiology: {
    text: "A guideline meta-analysis put pooled incidence in population samples at 2.1 per 1000 births (95% CI 1.6 to 2.6) [r1]. United States inpatient data gave at least 1.51 per 1000 live births, falling over the study years [r2]. In that study 54% of affected babies had no known risk factor [r2].",
    riskFactors: {
      intrinsic: ["Birth weight over 4.5 kg [r2]", "Large size for gestational age [r1]"],
      extrinsic: ["Shoulder dystocia, the strongest risk factor [r1,r2]", "Forceps delivery [r2]", "Accompanying humeral or clavicle fracture as markers of a difficult birth [r1]"]
    }
  },

  mechanism: {
    summary: "Traction on the plexus, typically when the head and neck are side-flexed away from a shoulder that is held up in the birth canal, stretches, ruptures or pulls out nerve roots. Upper roots are injured most often.",
    sequence: [
      "The baby's shoulder is held up during delivery, for example in shoulder dystocia [r1].",
      "The angle between neck and shoulder widens and the plexus is put on traction.",
      "Nerves are stretched (conduction block), ruptured outside the spine, or avulsed from the spinal cord.",
      "At birth one arm is flaccid or moves less than the other [r1].",
      "Over weeks to months, stretched nerves recover while severe lesions do not.",
      "Muscle imbalance can tighten the shoulder into internal rotation and change joint growth."
    ],
    variants: [
      { name: "Upper plexus (C5–C6, often with C7): Erb's palsy", description: "Weak shoulder abduction and external rotation and weak elbow flexion; the arm rests turned in and extended, with wrist and finger extension also affected when C7 is involved." },
      { name: "Total plexus palsy", description: "The whole arm including the hand is affected; early nerve repair is usually needed [r1]." },
      { name: "Total palsy with Horner's syndrome", description: "Drooping eyelid and small pupil, consistent with T1 root avulsion [r1]." },
      { name: "Lower plexus (Klumpke) pattern", description: "Mainly hand weakness; rare in isolation." }
    ]
  },

  anatomy: {
    text: "The C5–T1 roots join into upper, middle and lower trunks that pass between the scalene muscles and under the clavicle to form the cords and nerves of the arm. The phrenic nerve (C3–C5) to the diaphragm and the sympathetic fibres leaving at T1 lie close by.",
    structures: [
      { name: "C5–C6 roots and upper trunk", role: "Shoulder abduction, external rotation and elbow flexion." },
      { name: "C7 root and middle trunk", role: "Elbow, wrist and finger extension." },
      { name: "C8–T1 roots and lower trunk", role: "Hand function." },
      { name: "Phrenic nerve", role: "Drives the diaphragm." },
      { name: "Glenohumeral joint", role: "Develops its shape in response to balanced muscle pull." }
    ]
  },

  pathophysiology: {
    tissueDamage: "Injury ranges from temporary conduction block, through disrupted axons with variable regrowth, to rupture or root avulsion. In avulsion the root is separated from the motor cell body in the spinal cord and no spontaneous motor recovery is expected [r1].\n\nWhere recovery is slow or incomplete, uneven muscle pull and lost movement lead to contracture and to glenohumeral dysplasia: the humeral head subluxes backwards and the glenoid and head change shape [r3].",
    structures: [
      { name: "Upper trunk", effect: "Most often injured: weak deltoid, spinati and elbow flexors." },
      { name: "Nerve roots", effect: "Avulsion gives the most severe, non-recovering loss [r1]." },
      { name: "Shoulder joint", effect: "Internal rotation contracture, posterior subluxation and dysplasia [r3,r4]." },
      { name: "Clavicle or humerus", effect: "Fracture can occur at the same birth [r5]." },
      { name: "Diaphragm", effect: "Paralysis if the phrenic nerve is injured [r6]." }
    ],
    muscles: [
      { name: "Deltoid, supraspinatus, infraspinatus, biceps", effect: "Weakness or paralysis in upper plexus lesions." },
      { name: "Internal rotators (subscapularis, pectoralis major)", effect: "Relatively stronger and shortened, pulling the shoulder inwards." },
      { name: "Elbow, forearm and hand", effect: "Elbow flexion contracture and altered hand use can develop." }
    ],
    cellular: [
      { phase: "Conduction block", timing: "Days to weeks", description: "Mildest injuries recover rapidly, largely by about 1 month [r1]." },
      { phase: "Wallerian degeneration and regrowth", timing: "Months", description: "Disrupted axons degenerate and regrow along surviving tubes, slowly and sometimes to the wrong muscle." },
      { phase: "Denervation", timing: "Months to years without reinnervation", description: "Muscle wastes and the limb grows less." },
      { phase: "Joint remodelling", timing: "From the first months", description: "Ultrasound can show dysplasia in early infancy [r4]." }
    ],
    systems: [
      { system: "Nervous", effect: "Reduced sensory and motor experience of the arm can delay its use in play and two-handed skills." },
      { system: "Musculoskeletal", effect: "Weakness, joint deformity and limb length difference [r1]." },
      { system: "Respiratory", effect: "Rare diaphragm paralysis, often needing ventilation [r6]." },
      { system: "Development and family", effect: "Effects on the child's development and family life [r1]." }
    ]
  },

  grading: {
    system: "Narakas classification (group descriptions as commonly used; clinical convention)",
    grades: [
      { grade: "I", description: "C5–C6: shoulder and elbow flexion weak.", prognosis: "Best outlook." },
      { grade: "II", description: "C5–C7: adds weak elbow, wrist and finger extension." },
      { grade: "III", description: "C5–T1: total palsy without Horner's syndrome." },
      { grade: "IV", description: "C5–T1 with Horner's syndrome.", prognosis: "Poorest; suggests root avulsion [r1]." }
    ]
  },

  timeframes: {
    summary: "Recovery is watched over months. Referral by 1 month and a surgical decision from about 3 months are the key dates [r1].",
    healing: [
      { phase: "Early recovery of mild lesions", startDay: 0, endDay: 30, description: "Conduction block resolves quickly [r1]." },
      { phase: "Axonal regrowth and surgical decision", startDay: 30, endDay: 270, description: "Serial scoring guides surgery [r1]." },
      { phase: "Later recovery and secondary problems", startDay: 270, endDay: 730, description: "Function develops; shoulder and growth are monitored (clinical convention)." },
      { phase: "Childhood follow-up", startDay: 730, endDay: 3650, description: "Outcomes reviewed yearly after 2 years [r1]." }
    ],
    milestones: [
      { label: "Seen at specialist centre", day: 30, note: "Guideline target [r1]" },
      { label: "Operative criteria applied", day: 90, note: "From 3 months [r1]" },
      { label: "Outcome review", day: 365, note: "Active Movement Scale and limb length [r1]" }
    ],
    returnToSport: "Not applicable in infancy. Later, children are encouraged to join play and sport, with adaptations for shoulder range and strength; after nerve, tendon or bone surgery follow the surgeon's restrictions."
  },

  clinicalPresentation: {
    symptoms: ["One arm moving less than the other from birth [r1]", "Upset when the arm or collarbone is moved, if there is a fracture", "Feeding or breathing difficulty if the phrenic nerve is injured [r6]", "Later: difficulty reaching the mouth, head or back"],
    signs: ["Asymmetrical Moro reflex", "Arm resting beside the body, turned inwards, forearm pronated", "Drooping eyelid and small pupil on the same side (Horner's syndrome) [r1]", "Loss of passive external rotation or a posterior skin-fold asymmetry as the shoulder tightens", "Forgetting or ignoring the arm in play"]
  },

  assessment: {
    subjective: [
      "Birth history: shoulder dystocia, instruments, birth weight, fractures [r1].",
      "What the arm did at birth and how it has changed, week by week.",
      "Breathing, colour, feeding and sleep.",
      "Previous imaging, fracture management, parents' concerns and handling confidence."
    ],
    observation: ["Spontaneous movement in supine, side-lying, prone and supported sitting.", "Eyelids and pupils, head preference or torticollis.", "Chest movement and work of breathing."],
    palpation: ["Clavicle and humerus for swelling, step or callus before moving the arm.", "Humeral head position behind the glenoid."],
    rangeOfMotion: ["Gentle passive range of each joint; shoulder external rotation with the arm by the side and the scapula stabilised.", "Elbow extension, forearm supination and wrist and finger extension."],
    strength: ["Active Movement Scale: scores 15 movements from no contraction to full movement, with and without gravity [r7]."],
    neuro: ["Response to touch and grasp.", "Primitive reflexes: Moro, grasp.", "Lower limbs and tone to exclude a cord or brain cause."],
    functional: ["Hands to midline and mouth, reaching, weight-bearing through the arms, two-handed play.", "Modified Mallet positions in older children."],
    specialTests: [
      { name: "Active Movement Scale (AMS)", purpose: "Serial motor grading in infants", procedure: "Elicit 15 upper limb movements through play and handling, first gravity-eliminated then against gravity [r7].", positive: "Low or unchanging scores on serial testing; reliability between trained raters is good [r7].", refs: ["r7"] },
      { name: "Elbow flexion at 3 months", purpose: "Prognosis", procedure: "Observe active elbow flexion at 3 months of age.", positive: "Absence suggests poorer recovery, but used alone it misclassified 12.8% of infants [r8].", refs: ["r8"] },
      { name: "Toronto test score", purpose: "Better prediction than elbow flexion alone", procedure: "Combine elbow flexion with elbow, wrist, thumb and finger extension at 3 months.", positive: "A low combined score; incorrect prediction fell to 5.2% [r8].", refs: ["r8"] },
      { name: "Passive shoulder external rotation", purpose: "Early sign of contracture or subluxation", procedure: "Supine, elbow at 90° by the side, stabilise the scapula and rotate gently outwards.", positive: "Loss compared with the other side or over time: ask for shoulder imaging (clinical convention).", refs: [] }
    ],
    clinicalRules: [
      { name: "Canadian guideline referral", description: "Examine newborns with arm asymmetry, shoulder dystocia or humeral or clavicle fracture; refer those with the injury to a multidisciplinary centre by 1 month [r1]." }
    ],
    outcomeMeasures: [
      { name: "Active Movement Scale", use: "At 1, 3, 6, 12 and 24 months then yearly [r1]." },
      { name: "Brachial Plexus Outcome Measure", use: "Activity and participation in older children [r1]." },
      { name: "Limb length and circumference", use: "Growth effects [r1]." }
    ],
    imaging: [
      { modality: "Chest X-ray or diaphragm ultrasound", indication: "Breathing or feeding difficulty", findings: "Raised or poorly moving hemidiaphragm; also shows clavicle fracture." },
      { modality: "Shoulder ultrasound", indication: "Persistent palsy or loss of external rotation", findings: "Glenohumeral subluxation and dysplasia [r4]. Do not wait for stiffness: dysplasia can be present by about 3 months [r4]." },
      { modality: "MRI", indication: "Surgical planning or older child's shoulder", findings: "Root avulsion signs; glenoid and humeral head shape [r3]." },
      { modality: "Electrodiagnostic tests", indication: "Specialist use", findings: "Interpret with caution in infants; clinical serial examination leads decisions (clinical convention)." }
    ]
  },

  differentials: [
    { name: "Clavicle fracture (pseudoparalysis)", id: "clavicle-fracture", distinguishing: "Pain on movement and crepitus or callus; can coexist with nerve injury [r5]." },
    { name: "Proximal humeral fracture or physeal injury", id: "physeal-fracture", distinguishing: "Swelling and pain with passive movement." },
    { name: "Septic arthritis or osteomyelitis", id: "septic-arthritis-osteomyelitis", distinguishing: "Arm stops moving after an initially normal period, fever or unwell: emergency." },
    { name: "Cerebral palsy or perinatal stroke", id: "cerebral-palsy", distinguishing: "Leg or face involvement and upper motor neurone signs." },
    { name: "Cervical spinal cord injury", id: "spinal-cord-injury", distinguishing: "Both arms or legs affected, poor breathing, low tone below the level." }
  ],
  redFlags: [
    "Breathing distress or cyanosis: call an ambulance or the neonatal emergency team (clinical convention). Poor feeding or recurrent chest infection: possible diaphragm paralysis; urgent neonatal or paediatric review [r6].",
    "Rapid loss of passive external rotation, a shoulder click, a humeral head felt at the back or an arm that looks shorter: possible posterior subluxation or dislocation; stop stretching and arrange urgent plexus team review and ultrasound (clinical convention).",
    "Drooping eyelid with a small pupil and a flail arm: tell the plexus team now; early surgery is indicated [r1].",
    "Weakness in the legs, both arms or the face, or poor responsiveness: urgent medical review for a cord or brain cause.",
    "A new loss of movement, fever, swelling or a hot joint: same-day emergency assessment.",
    "Unexplained fracture or a history that does not fit: follow child safeguarding procedures."
  ],

  management: {
    principles: "Refer early, measure repeatedly, protect the shoulder and support the family. Therapy keeps the limb ready for reinnervation and encourages use; it does not replace a timely surgical opinion [r1].",
    medical: [
      { name: "Multidisciplinary centre care", description: "Refer by 1 month, with birth history and findings including Horner's syndrome; do not delay referral to collect records. The team includes an experienced therapist and peripheral nerve surgeon, and it should advise therapy delivered elsewhere. A baby whose arm has fully recovered, confirmed by an experienced examiner, does not need referral [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Microsurgical nerve repair", description: "Offered for root avulsion, and for other injuries meeting centre criteria applied from 3 months [r1]. Pooled cohorts showed less impairment than non-operative care, but the evidence is low level with no randomised trials [r1,r9].", evidence: "limited", recommendation: "recommended", refs: ["r1", "r9"] },
      { name: "Secondary shoulder, tendon and bone procedures", description: "For contracture, subluxation or weak external rotation in older children; tendon transfer and humeral osteotomy improved Mallet scores in one series [r10].", evidence: "limited", recommendation: "consider", refs: ["r10"] },
      { name: "Botulinum toxin to internal rotators", description: "Sometimes used with shoulder immobilisation to treat early contracture, by specialist teams.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Diaphragm plication", description: "Used in some infants with phrenic injury and respiratory failure [r6].", evidence: "limited", recommendation: "consider", refs: ["r6"] }
    ],
    physio: [
      { name: "Gentle handling and positioning in the first weeks", description: "Support the arm, avoid it dangling or being pulled on; confirm fracture status before passive movement (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Daily gentle passive range of motion taught to parents", description: "Especially shoulder external rotation with the scapula held, and forearm supination. No specific protocol has good evidence [r1].", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1"] },
      { name: "Active movement and developmental play", description: "Gravity-reduced reaching, hands to midline, weight-bearing and two-handed play, matched to AMS findings (clinical convention).", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Modified constraint-induced movement therapy", description: "To encourage use in older infants and children; studies are few and protocols differ [r11].", evidence: "very-limited", recommendation: "consider", refs: ["r11"] },
      { name: "Splints, taping and electrical stimulation", description: "Used selectively under the team's advice; the evidence is insufficient to recommend any specific non-operative protocol [r1].", evidence: "very-limited", recommendation: "consider", refs: ["r1"] },
      { name: "Waiting for spontaneous recovery without referral", description: "Delays specialist assessment and possible surgery [r1].", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r1"] },
      { name: "Forceful stretching or lifting under the armpits", description: "Risks pain and joint injury (clinical convention).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] }
    ],
    education: [
      "Many babies recover well, but we cannot tell on day one, so regular checks matter [r1].",
      "Dress the affected arm first and undress it last.",
      "Support the arm when lifting; do not lift your baby under the armpits.",
      "Put your baby to sleep on their back with no rolls, wedges or positioning aids in the cot (safe sleep guidance).",
      "Call promptly for breathing or feeding trouble, or if the arm moves less than before.",
      "This injury is not caused by anything you did after the birth."
    ]
  },

  rehab: {
    overview: "Progress with the child's age, nerve recovery and any surgery, not a fixed calendar. Sessions are play-based and parent-delivered. Doses are clinical conventions; after surgery the surgeon's protocol overrides this.",
    stages: [
      {
        name: "Newborn: protect and refer",
        timeframe: "Birth to about 1 month",
        goals: ["Specialist referral made [r1]", "Comfortable, safe handling", "Baseline movement recorded"],
        precautions: ["Check for clavicle or humeral fracture before range exercises; if present, follow medical advice on immobilisation", "Start passive movement, especially of the shoulder, when the team advises; practice varies between centres (clinical convention)", "Monitor breathing and feeding"],
        exercises: [
          { name: "Supported positioning", dosage: "Throughout the day", cues: "Arm resting on the trunk, never trapped. A small roll only while awake and watched, never in the cot." },
          { name: "Gentle hand, wrist and elbow range", dosage: "5 slow reps each at some nappy changes", cues: "Stop if distressed." },
          { name: "Sensory play", dosage: "A few minutes often", cues: "Stroke the arm and bring the hand to the mouth and midline." }
        ],
        progressionCriteria: ["Fracture excluded or healing and cleared", "Settled breathing and feeding"]
      },
      {
        name: "Early infancy: move and measure",
        timeframe: "About 1–6 months",
        goals: ["Full passive range", "Encourage every available movement", "Clear AMS trend for surgical decision"],
        precautions: ["Report plateau in recovery or loss of external rotation promptly", "No forced end-range"],
        exercises: [
          { name: "Passive shoulder external rotation and elbow and forearm range", dosage: "5–10 reps, holding about 10 s, several times daily", cues: "Elbow at the side; hold the shoulder blade." },
          { name: "Side-lying reach (gravity reduced)", dosage: "Short play bouts several times daily", cues: "Only while awake and watched." },
          { name: "Supported tummy time", dosage: "Short bouts, building up", cues: "Only while awake and watched. Support the affected arm under the chest." }
        ],
        progressionCriteria: ["Antigravity movement emerging", "Range maintained", "Surgical plan agreed [r1]"]
      },
      {
        name: "Older infant and toddler: use the arm",
        timeframe: "About 6 months to 3 years",
        goals: ["Two-handed skills", "Weight-bearing and protective reactions", "Shoulder stays centred"],
        precautions: ["Follow post-operative restrictions after nerve or shoulder surgery"],
        exercises: [
          { name: "Two-handed play with large objects", dosage: "10–15 minutes, daily" },
          { name: "Reach up and out to toys", dosage: "Several short bouts daily", figure: { pose: "ex-task-reach", view: "lateral" } },
          { name: "Crawling and arm weight-bearing games", dosage: "Daily as play" }
        ],
        progressionCriteria: ["Uses the arm spontaneously", "Meets developmental motor milestones"]
      },
      {
        name: "Childhood: strength and participation",
        timeframe: "Preschool onwards",
        goals: ["Self-care independence", "Strength, fitness and sport", "Self-management of range"],
        precautions: ["Review if pain, clicking or loss of range appears, especially through growth spurts"],
        exercises: [
          { name: "Band external rotation", dosage: "2–3 × 8–12, 3 times a week", figure: { pose: "ex-shoulder-er-band", view: "anterior", props: ["resistance-band"] } },
          { name: "Band rows", dosage: "2–3 × 8–12, 3 times a week", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Wall slides", dosage: "2 × 8–10", figure: { pose: "ex-wall-slide", view: "lateral", props: ["wall"] } },
          { name: "Swimming or ball games", dosage: "1–2 sessions weekly" }
        ],
        progressionCriteria: ["Child's own goals met", "Stable range and function at review"]
      }
    ]
  },

  returnToSport: {
    criteria: ["Surgeon's clearance after any procedure", "Enough range and strength for the activity", "Pain-free shoulder"],
    tests: ["Modified Mallet positions", "Brachial Plexus Outcome Measure [r1]"]
  },
  prognosis: "In population samples, full recovery was reported in 73% and functional impairment after non-operative care in 18%, and full recovery is probably overestimated [r1]. A referral-clinic series found 92% recovered without surgery [r8]. In another, infants regaining biceps function in the first 3 months had normal function, while recovery in months 4 to 6 was followed by significantly worse function [r10]. A clavicle fracture should not reassure: one large cohort found recovery slightly more likely with it [r12], while a multicentre cohort [r5] and an earlier series [r13] found no predictive value.",
  prevention: ["Obstetric recognition and management of shoulder dystocia; most cases have no known risk factor, so not all are preventable [r2]", "Prevent secondary problems with early referral and shoulder surveillance [r1,r4]"],
  clinicalPearls: [
    "Look at the eyes and watch the breathing in every new referral.",
    "Loss of passive external rotation is often the first sign the shoulder is going wrong.",
    "Score movement, not posture, and repeat at set ages; one examination cannot give a prognosis [r1].",
    "Dysplasia can appear early: in one prospective series half of infants with non-transient palsy had it [r4]."
  ],
  related: ["clavicle-fracture", "peripheral-nerve-injury", "multidirectional-instability", "cerebral-palsy"],

  safety: {
    beforeTreatment: [
      "Fracture status of clavicle and humerus, and medical instructions about immobilisation [r5].",
      "Breathing, oxygen need and feeding; known phrenic palsy [r6].",
      "Any surgery: date, what was repaired or transferred, positions that are not allowed.",
      "Baby fed and settled, with a parent present and involved."
    ],
    stopCriteria: [
      "Colour change, breathing distress, apnoea or desaturation: stop and call for medical help (clinical convention; follow local policy).",
      "Persistent crying or pain response with a movement, new swelling or bruising: stop and seek medical review (clinical convention).",
      "New loss of movement or passive range: stop stretching and contact the plexus team (clinical convention)."
    ],
    precautions: [
      "No traction on the arm, no lifting under the armpits, no forced end range.",
      "Protect the insensate or weak arm from being lain on or caught.",
      "After nerve repair or tendon surgery, follow the surgical immobilisation and movement limits exactly.",
      "Position with care if a hemidiaphragm is paralysed; follow neonatal advice (clinical convention)."
    ]
  },

  references: [
    { id: "r1", citation: "Coroneos CJ, Voineskos SH, Christakis MK, et al. Obstetrical brachial plexus injury (OBPI): Canada's national clinical practice guideline. BMJ Open. 2017;7(1):e014141.", pmid: "28132014", doi: "10.1136/bmjopen-2016-014141", type: "clinical-practice-guideline", year: 2017 },
    { id: "r2", citation: "Foad SL, Mehlman CT, Ying J. The epidemiology of neonatal brachial plexus palsy in the United States. J Bone Joint Surg Am. 2008;90(6):1258-64.", pmid: "18519319", doi: "10.2106/JBJS.G.00853", type: "cross-sectional", year: 2008 },
    { id: "r3", citation: "Reading BD, Laor T, Salisbury SR, et al. Quantification of humeral head deformity following neonatal brachial plexus palsy. J Bone Joint Surg Am. 2012;94(18):e136(1-8).", pmid: "22992884", doi: "10.2106/JBJS.K.00540", type: "cohort", year: 2012 },
    { id: "r4", citation: "Khabyeh-Hasbani N, Robbins V, Gotlieb-Horowitz M, et al. Redefining the Incidence of Infantile Glenohumeral Dysplasia following Brachial Plexus Birth Injury. Plast Reconstr Surg. 2025;156(2):225e-232e.", pmid: "39965162", doi: "10.1097/PRS.0000000000012041", type: "cohort", year: 2025 },
    { id: "r5", citation: "Leshikar HB, Bauer AS, Lightdale-Miric N, et al. Clavicle Fracture Is Not Predictive of the Need for Microsurgery in Brachial Plexus Birth Palsy. J Pediatr Orthop. 2018;38(2):128-132.", pmid: "27137902", doi: "10.1097/BPO.0000000000000770", type: "cohort", year: 2018 },
    { id: "r6", citation: "Rizeq YK, Many BT, Vacek JC, et al. Diaphragmatic paralysis after phrenic nerve injury in newborns. J Pediatr Surg. 2020;55(2):240-244.", pmid: "31757507", doi: "10.1016/j.jpedsurg.2019.10.038", type: "cohort", year: 2020 },
    { id: "r7", citation: "Curtis C, Stephens D, Clarke HM, et al. The active movement scale: an evaluative tool for infants with obstetrical brachial plexus palsy. J Hand Surg Am. 2002;27(3):470-8.", pmid: "12015722", doi: "10.1053/jhsu.2002.32965", type: "diagnostic-accuracy", year: 2002 },
    { id: "r8", citation: "Michelow BJ, Clarke HM, Curtis CG, et al. The natural history of obstetrical brachial plexus palsy. Plast Reconstr Surg. 1994;93(4):675-80.", pmid: "8134425", type: "cohort", year: 1994 },
    { id: "r9", citation: "Pondaag W, Malessy MJA. Evidence that nerve surgery improves functional outcome for obstetric brachial plexus injury. J Hand Surg Eur Vol. 2021;46(3):229-236.", pmid: "32588706", doi: "10.1177/1753193420934676", type: "narrative-review", year: 2021 },
    { id: "r10", citation: "Waters PM. Comparison of the natural history, the outcome of microsurgical repair, and the outcome of operative reconstruction in brachial plexus birth palsy. J Bone Joint Surg Am. 1999;81(5):649-59.", pmid: "10360693", doi: "10.2106/00004623-199905000-00006", type: "cohort", year: 1999 },
    { id: "r11", citation: "Sicari M, Longhi M, D'Angelo G, et al. Modified constraint induced movement therapy in children with obstetric brachial plexus palsy: a systematic review. Eur J Phys Rehabil Med. 2022;58(1):43-50.", pmid: "34747579", doi: "10.23736/S1973-9087.21.06886-6", type: "systematic-review", year: 2022 },
    { id: "r12", citation: "Wall LB, Mills JK, Leveno K, et al. Incidence and prognosis of neonatal brachial plexus palsy with and without clavicle fractures. Obstet Gynecol. 2014;123(6):1288-1293.", pmid: "24807318", doi: "10.1097/AOG.0000000000000207", type: "cohort", year: 2014 },
    { id: "r13", citation: "al-Qattan MM, Clarke HM, Curtis CG. The prognostic value of concurrent clavicular fractures in newborns with obstetric brachial plexus palsy. J Hand Surg Br. 1994;19(6):729-30.", pmid: "7706875", doi: "10.1016/0266-7681(94)90246-1", type: "cohort", year: 1994 }
  ],

  animation: {
    title: "How a birth-related brachial plexus palsy happens",
    phases: [
      {
        type: "moi", label: "Onset", duration: 6.5, view: "lateral", environment: "hospital-ward",
        actors: [{ id: "baby", kit: "child" }],
        keyframes: [
          { t: 0, actor: "baby", pose: "bed-supine" },
          { t: 2, actor: "baby", pose: "bed-supine", joints: { shoulderL: 80, elbowL: 70, hipL: 40, kneeL: 60, shoulderR: 0, elbowR: 0 } },
          { t: 4, actor: "baby", pose: "bed-supine", joints: { shoulderL: 40, elbowL: 110, hipR: 40, kneeR: 60, shoulderR: 0, elbowR: 0 } },
          { t: 6.5, actor: "baby", pose: "bed-supine", joints: { shoulderL: 90, elbowL: 60, shoulderR: 0, elbowR: 0 } }
        ],
        props: [{ id: "bed", type: "hospital-bed" }],
        highlights: [{ t: [1.5, 6.5], at: "armR" }],
        captions: [
          { t: 0, text: "After a difficult birth, one arm lies still while the other moves." },
          { t: 2.6, text: "Mild and severe injuries can look alike at first, so repeated checks matter." }
        ]
      },
      { type: "zoom", label: "Zoom in", duration: 1.5, to: "neck", captions: [{ t: 0, text: "Zooming in to the nerves between the neck and shoulder." }] },
      {
        type: "closeup", label: "Traction", duration: 9, scene: "neck-plexus",
        actions: [
          { t: 0, do: "label", target: "upperTrunk", text: "Upper trunk (C5–6)" },
          { t: 0.8, do: "label", target: "clavicle", text: "Clavicle" },
          { t: 2, do: "arrow", at: "headSide", dir: "up", label: "Head tilted away" },
          { t: 2, do: "arrow", at: "shoulderTip", dir: "down", label: "Shoulder held back" },
          { t: 3.2, do: "stretch", target: "upperTrunk", amount: 0.9 },
          { t: 5, do: "stretch", target: "middleTrunk", amount: 0.6 },
          { t: 5, do: "label", target: "middleTrunk", text: "C7 may also be hurt" },
          { t: 7, do: "label", target: "lowerTrunk", text: "Lower roots: hand" }
        ],
        captions: [
          { t: 0, text: "The arm's nerves run from the neck, past the collarbone." },
          { t: 2, text: "Widening the angle between neck and shoulder pulls the nerves tight." },
          { t: 4, text: "The upper nerves are usually stretched first." },
          { t: 7, text: "If the whole plexus is injured the hand is affected too, a more severe pattern." }
        ]
      },
      {
        type: "micro", label: "Injury & repair", duration: 9, tissue: "nerve",
        stages: [{ t: 0, stage: "healthy" }, { t: 2, stage: "axonal-injury" }, { t: 4.5, stage: "wallerian-degeneration" }, { t: 6.8, stage: "regeneration" }],
        captions: [
          { t: 0, text: "Healthy nerve fibres run inside supporting tubes." },
          { t: 2, text: "A severe stretch breaks fibres inside the nerve." },
          { t: 4.5, text: "The part beyond the break breaks down." },
          { t: 6.8, text: "Fibres can regrow slowly; torn-out roots cannot, so specialists check early." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-12", team: "N12" }
};
