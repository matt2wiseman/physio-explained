export default {
  id: "side-strain",
  name: "Side strain (internal oblique injury)",
  shortName: "Side strain",
  aka: ["internal oblique strain", "cricket side strain", "bowler's side strain", "lateral abdominal wall strain", "oblique muscle tear", "trunk side strain", "rib-margin muscle tear"],
  region: "chest-abdomen",
  tissues: ["muscle"],
  onset: "acute-or-gradual",
  mechanismType: ["non-contact", "overuse"],
  populations: ["fast bowlers in cricket", "baseball pitchers and fielders", "rotational and throwing athletes", "young elite athletes", "rowers and racquet-sport players"],
  sports: ["cricket", "baseball", "tennis", "rowing", "javelin", "golf", "softball", "australian football"],
  urgency: "routine",
  summary: "A tear of the lateral abdominal wall, usually the internal oblique near its attachment to the lower ribs, typically on the side opposite the bowling or throwing arm. Recovery is often slow and recurrence is common.",
  keyFacts: [
    { label: "Typical recovery", value: "Weeks, not days. In first-class fast bowlers the mean return to play was 39 days (SD 14) and 44% needed more than 6 weeks; in Japanese professional baseball it was 27.7 days (range 4–53)" },
    { label: "Return to sport", value: "Criteria-based. No validated criteria exist; an MRI-confirmed muscle tear in bowlers carried about 8 times more likely of more than 6 weeks out" },
    { label: "Key test", value: "Focal tenderness at the lower costal margin plus pain on resisted side flexion toward the painful side (the most consistent findings in a 10-bowler case series; no accuracy data)" },
    { label: "Imaging", value: "MRI or ultrasound can show a tear of the internal oblique from the lower four ribs or costal cartilage; diagnosis is mainly clinical" },
    { label: "Peak age", value: "Young elite athletes: 77% of first injuries in first-class fast bowlers occurred at age 24 or under" },
    { label: "Incidence", value: "More than half of 207 first-class fast bowlers had at least one side strain in their career; recurrence in 30%" }
  ],
  overview: "Side strain is a tear of the lateral abdominal wall musculature, most often the internal oblique, where it attaches to the lower ribs or costal cartilage [r1,r5]. It is most strongly associated with cricket fast bowling and baseball, and typically affects the side opposite the dominant (bowling or throwing) arm [r1,r4]. Magnetic resonance imaging (MRI) in a small case series found injury to the internal oblique, external oblique or transversalis muscle at or near the attachments to the lowest four ribs [r4]. The evidence base is small: a narrative review found only nine papers dedicated to the injury (epidemiology, case studies, small case series and clinical reviews), and none on management [r1].\n\nPresentation is usually sudden. In a case series of 10 first-class pace bowlers, the injury typically occurred during a single delivery, caused considerable pain and stopped the bowler from continuing [r4]. Recovery is prolonged and recurrence is common [r1,r2]. Because the biomechanics are not understood, management in this page draws on imaging cohorts, case series and clinical convention rather than on trials. Statements about treatment and rehabilitation are labelled accordingly.",

  epidemiology: {
    text: "In a retrospective case series of 207 professionally contracted male first-class fast bowlers in Australia and England, more than half had sustained at least one side strain in their career. Of the primary injuries, 77% occurred in bowlers aged 24 or under, and injured bowlers were more likely to have reached first-class volume. Recurrence occurred in 30% of bowlers, and over 30% of these sustained at least one further recurrence. Nearly half of recurrences occurred within 2 years, with a further quarter in the next year [r2]. In Australian first-class cricket from 1995/1996 to 2000/2001, side strains were among the most common injuries, and injury prevalence was 14% for pace bowlers [r10]. In baseball, oblique strain was the fifth most common of the injuries recorded in 49,955 Major and Minor League injuries (n = 1249) [r11]. In a single Japanese professional team over 10 years, 28 internal oblique strains occurred in 23 of 188 players (12.2%), with a significantly higher incidence in fielders than pitchers (p = 0.001) [r6]. The narrative review also notes that incidence appears to be rising [r1].",
    riskFactors: {
      intrinsic: [
        "Young age: 77% of primary side strains in first-class fast bowlers occurred at age 24 or under [r2]",
        "Previous side strain: recurrence occurred in 30% of bowlers, mostly within 2 years [r2]; 21.7% of baseball players had another internal oblique strain at a mean of 36.5 months [r6]",
        "Fielders rather than pitchers in one professional baseball team (higher incidence, p = 0.001) [r6]",
        "No measured physical factor was associated with injury in 207 bowlers: bowling arm, height, active trunk lateral flexion range and side bridge endurance were not associated [r2]. Evidence for modifiable intrinsic risk factors is therefore lacking."
      ],
      extrinsic: [
        "Cumulative first-class bowling volume (injured bowlers were more likely to have reached first-class volume) [r2]",
        "Heavy recent bowling workload: more than 20 match overs in the week before a match was associated with higher risk of bowling injury overall (risk ratio 1.91), not side strain specifically [r10]",
        "Bowling action: shoulder counter-rotation of 12–40 degrees during the delivery stride has been linked to lumbar and muscle injury in fast bowlers (side strain not separately reported) [r8]",
        "Sport with repeated forceful trunk rotation and side flexion: cricket and baseball are the best-described [r1]; rowing, tennis and golf are reported in case or review literature [r12,r16]"
      ]
    }
  },

  mechanism: {
    summary: "Side strain is a tear of the lateral abdominal wall near the lower ribs, occurring most often on the side opposite the bowling or throwing arm [r1,r4]. In fast bowlers it typically happens during a single delivery [r4]. The exact load that tears the muscle has not been established: 'the biomechanics of the injury are not yet understood' [r4]. The bowling action combines trunk lateral flexion, twisting and hyperextension while absorbing ground reaction forces of about five times body weight at front-foot impact [r8], and the lumbar spine flexes, laterally bends and rotates in a complex sequence [r9]. The most plausible explanation, offered here as a hypothesis, is that the non-bowling-side abdominal wall is overloaded by forceful side flexion and rotation as the trunk moves over a braced front leg.",
    sequence: [
      "The bowler runs in and the trunk is rotated back so the shoulders counter-rotate away from the batsman; large counter-rotation is a recognised feature of the mixed action [r8].",
      "At back-foot contact the trunk begins to side flex and rotate toward the target while the lumbar spine is extended [r8].",
      "At front-foot contact the ground reaction force is about five times body weight and the trunk is laterally flexed and hyperextended [r8].",
      "The lateral abdominal wall on the non-bowling side is thought to be highly loaded at this point, as the trunk rotates and side flexes quickly over the braced front leg (hypothesis; the mechanism has not been confirmed) [r4,r9].",
      "Pain is sudden and sharp over the lower ribs on that side, and the bowler usually cannot continue [r4].",
      "MRI most often shows a tear of the internal oblique (less often the external oblique or transversalis) at or near the lower four ribs [r4,r5]."
    ],
    variants: [
      { name: "Acute single-delivery tear (cricket)", description: "Sudden onset during one ball with considerable pain, on the non-bowling arm side [r4]." },
      { name: "Baseball pitcher or batter", description: "Strains are more common on the side contralateral to the pitching or batting side but occurred on either side in a Japanese professional cohort, mostly at the insertion into the lower ribs [r6]." },
      { name: "Tennis serve", description: "A case report describes a left internal oblique tear in a right-handed professional player while serving [r12]." },
      { name: "Iliac crest attachment injury", description: "The lateral abdominal wall can also tear, or be bruised by impact, at its pelvic (iliac crest) attachment. This is rare and was described in four cricketers [r14]." },
      { name: "Gradual-onset or recurrent presentation", description: "Some bowlers report a build-up of side pain rather than a single event. This is poorly described, and recurrence was common in cohorts [r2,r4]." }
    ]
  },

  anatomy: {
    text: "The lateral abdominal wall has three layers: external oblique, internal oblique and transversus abdominis. The internal oblique arises from the thoracolumbar fascia, iliac crest and inguinal ligament and fans upward and medially to the inferior borders of the lower ribs and costal cartilages and to the linea alba. Injuries in athletes are described mostly at the rib attachments and rarely at the pelvic attachments [r14]. Tears of the internal oblique from the lower four ribs or costal cartilage are the typical imaging finding [r5]. The external oblique runs inferomedially over the lower ribs, and the intercostal muscles and neurovascular bundles lie between the ribs just above. The muscles flex, side flex and rotate the trunk, and they brace the trunk during bowling and throwing.",
    structures: [
      { name: "Internal oblique", role: "Middle layer of the lateral abdominal wall. Rotates the trunk to the same side and side flexes it, and its rib attachments are the usual site of side strain [r5]" },
      { name: "External oblique", role: "Superficial layer. Rotates the trunk to the opposite side, flexes it and side flexes it, and can be torn in the same event [r4]" },
      { name: "Transversus abdominis", role: "Deep layer that compresses the abdomen and stabilises the trunk. Described as sometimes injured [r14]" },
      { name: "Ribs 9–11 and costal cartilage", role: "Attachment site of the internal oblique. Periosteal stripping and rib oedema can accompany a tear on MRI [r3]" },
      { name: "Intercostal muscles and nerves", role: "Lie between the ribs, and can mimic or coexist with side strain [r15]" },
      { name: "Iliac crest", role: "Pelvic attachment of the lateral abdominal wall, a rare injury site [r14]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Side strain is a muscle tear at or near the musculotendinous attachment to the lower ribs. On MRI the cricket cohort assessed six parameters: the muscle injured, presence of a muscle tear, rib level of injury, blood or fluid products (haematoma), periosteal stripping and rib oedema. Only the presence of a muscle tear was associated with time to return to play; players with a muscle tear were 8 times more likely to take more than 6 weeks [r3]. The model explained only about half the variation in recovery time, which leaves 47% of the variance unexplained [r3].\n\nThe injury may involve more than muscle. Tearing of the internal oblique from the lower four ribs or costal cartilage is the typical sonographic finding [r5], and periosteal stripping and rib oedema are recognised MRI findings [r3]. Imaging features do not fully predict recovery, so findings should be weighed with the clinical course [r3].",
    structures: [
      { name: "Internal oblique at the lower ribs", effect: "Partial or complete tear of the muscle from its rib or costal cartilage attachments; this is the typical finding [r1,r5]" },
      { name: "External oblique and transversus abdominis", effect: "Can also be injured: in 70% of the 10-bowler series the MRI was consistent with injury to the internal oblique, external oblique or transversalis muscle at or near the lowest four ribs [r4]" },
      { name: "Rib periosteum and bone", effect: "Periosteal stripping and rib oedema can accompany the tear on MRI [r3]" },
      { name: "Haematoma", effect: "Blood or fluid products at the tear were one of the MRI parameters assessed [r3]" }
    ],
    muscles: [
      { name: "Internal and external oblique (injured side)", effect: "Pain-related inhibition and weakness in rotation, side flexion and trunk flexion. In a tennis case report, concentric force of the injured side was 32–72% lower than the other side at baseline [r12]." },
      { name: "Transversus abdominis and rectus abdominis", effect: "Guarding and altered trunk stabilisation are expected clinically; direct evidence was not identified in the sources read." },
      { name: "Contralateral and posterior trunk muscles", effect: "Compensation through the spinal extensors and the other side is plausible and is typically addressed in rehabilitation (clinical reasoning, not studied)." }
    ],
    cellular: [
      { phase: "Injury and haematoma", timing: "0–5 days (typical muscle biology)", description: "Sarcomere and sarcolemma disruption at the attachment, with bleeding and fluid at the tear. Inflammatory cells arrive and clear debris." },
      { phase: "Inflammation and early repair", timing: "Days to about 3 weeks", description: "Macrophages remove necrotic fibres while satellite cells activate and fibroblasts begin to lay down matrix." },
      { phase: "Regeneration and scar formation", timing: "Weeks 2–6 and beyond", description: "New myofibres form and a connective-tissue scar bridges the tear. Larger tears are expected to heal with more scar tissue." },
      { phase: "Remodelling", timing: "Weeks to months", description: "Scar and fibres reorganise along the line of load with progressive loading. Time to complete healing is not defined for this site; recovery in cohorts ranged from days to more than 6 weeks [r3,r6]." }
    ],
    systems: [
      { system: "Nervous system and pain processing", effect: "Acute severe pain stops the bowler [r4]. Pain on deep breathing, coughing or trunk movement reflects the muscle's role in the chest wall and trunk. Central changes were not studied." },
      { system: "Musculoskeletal chain", effect: "The bowling action loads the trunk, lumbar spine and hip together [r8,r9]; strength and control deficits elsewhere can alter trunk loading. This is expected, not proven for side strain." },
      { system: "Vascular and inflammatory", effect: "Haematoma can form at the tear [r3], and local inflammation then drives pain and stiffness." },
      { system: "Respiratory", effect: "The lateral abdominal muscles assist forced expiration, so deep breathing, coughing and sneezing can be painful in the early phase." },
      { system: "Psychological and workload", effect: "Prolonged recovery and recurrence [r2] raise fear of re-injury and a risk of rushing return in busy bowling schedules." }
    ]
  },

  grading: null,

  timeframes: {
    summary: "Recovery is variable and often prolonged. In the cricket MRI cohort the mean time to return to play was 39 days, with 44% needing more than 6 weeks [r3]. In a Japanese professional baseball cohort the mean was 27.7 days (range 4–53) [r6].",
    healing: [
      { phase: "Acute pain and haematoma", startDay: 0, endDay: 7, description: "Bleeding and inflammation at the tear; pain with breathing, rotation and side flexion (typical muscle biology)" },
      { phase: "Early repair", startDay: 3, endDay: 21, description: "Debris cleared, satellite cells and fibroblasts active; protected loading starts when pain allows (clinical convention)" },
      { phase: "Regeneration and scar maturation", startDay: 14, endDay: 56, description: "Myofibre regeneration and scar bridging; progressive trunk loading (clinical convention)" },
      { phase: "Remodelling and return-to-sport loading", startDay: 28, endDay: 120, description: "Scar remodels with load; sport-specific loading before return. Return to play in cohorts ranged from days to over 6 weeks [r3,r6]" }
    ],
    milestones: [
      { label: "Normal breathing and daily activities pain-free", day: 7, note: "Typical clinical target, not drawn from a cited study" },
      { label: "Return to sport: Japanese professional baseball (mean)", day: 28, note: "Mean 27.7 ± 9.7 days (range 4–53) in 28 strains [r6]" },
      { label: "Return to play: cricket fast bowlers (mean)", day: 39, note: "Mean 39 days (SD 14) in a cohort of 57 fast bowlers with 80 MRI-scanned side strains [r3]" },
      { label: "Prolonged return in cricket", day: 42, note: "44% of fast bowlers needed more than 6 weeks [r3]" }
    ],
    returnToSport: "Criteria-based, not time-based. Means were 27.7 days in professional baseball [r6] and 39 days in first-class fast bowlers, with 44% taking more than 6 weeks [r3]. A tear on MRI was linked to players being about 8 times more likely to exceed 6 weeks [r3]. Individual recovery is hard to predict [r3]."
  },

  clinicalPresentation: {
    symptoms: [
      "Sudden sharp pain at the side of the lower chest or upper abdomen during a delivery, throw or swing, usually on the side opposite the dominant arm [r4]",
      "Considerable pain that stops play in the acute case [r4]",
      "Pain with trunk side flexion, rotation, deep breathing, coughing and sneezing (clinical)",
      "Pain on bowling or throwing effort, and difficulty getting out of bed or rolling over in the first days",
      "Some patients describe a more gradual build-up of side pain; this is less well documented"
    ],
    signs: [
      "Focal tenderness over the lower ribs and costal margin [r4]",
      "Pain on resisted side flexion toward the painful side [r4]",
      "Pain on resisted trunk rotation or trunk flexion (clinical)",
      "Possible bruising or palpable defect in larger tears (clinical; not quantified in the sources)",
      "Reduced active trunk side flexion on the injured side, which can be measured [r13]"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: single delivery, throw, serve or stroke, or gradual onset, and which side relative to the dominant arm [r4]",
      "Immediate pain and whether the athlete could continue; sudden severe pain is typical in cricket [r4]",
      "Previous side strain: recurrence occurred in 30% of bowlers and over a third of recurrences clustered within 2 years [r2]",
      "Bowling or throwing workload in recent days and weeks [r10]",
      "Pain with breathing, cough or sneeze, and any pain on palpating a rib or an inspiration-related pain (screen for rib fracture or lung pathology) [r15]",
      "Systemic and red-flag screen: fever, weight loss, chest pain on exertion, abdominal or urinary symptoms, anticoagulant use, trauma"
    ],
    observation: [
      "Posture, guarding and how the athlete moves trunk side flexion and rotation",
      "Bruising or swelling over the lower costal margin or flank; asymmetry in breathing",
      "Bowling or throwing action on video once pain allows: counter-rotation, trunk side flexion and front-leg bracing [r8]"
    ],
    palpation: [
      "Lower costal margin and the inferior borders of ribs 9–12: focal tenderness is a consistent finding [r4]",
      "Palpate along the rib and costal cartilage separately from the muscle belly to separate rib and cartilage pain from muscle pain [r5]",
      "Iliac crest attachment, if tenderness is lower in the flank [r14]",
      "Rib compression (anterior–posterior and lateral) for suspected rib fracture or stress injury; spinous processes and costovertebral joints for referral from the thoracic spine [r15,r18]"
    ],
    rangeOfMotion: [
      "Active trunk lateral flexion toward and away from the injured side, measured by the fingertip-to-floor method. A measure of distance to the floor had good intra- and inter-rater reliability (ICC > 0.84) and was stable over a season in healthy cricketers [r13]",
      "Trunk rotation and extension range in standing, compared side to side (clinical)"
    ],
    strength: [
      "Resisted side flexion toward the painful side: the most consistently painful test in a case series [r4]",
      "Resisted trunk rotation (both directions) and trunk flexion",
      "Side bridge endurance and trunk strength asymmetry. Side bridge endurance did not distinguish bowlers who had had a side strain [r2], so use it for tracking, not prediction",
      "Isokinetic or hand-held testing of trunk rotation and side flexion, if available. In one tennis case report, symmetry within 10% was used as a return criterion [r12]"
    ],
    neuro: [
      "Dermatomal sensation and reflexes of the lower limb if lumbar spine referral is possible",
      "Sensation along the intercostal dermatomes (hyperaesthesia or burning suggests intercostal nerve involvement) [r15]"
    ],
    functional: [
      "Trunk curl-up, side bridge and rotation under control, with pain monitoring",
      "Throwing and bowling simulations: shadow bowling, medicine ball rotational throws, in graded stages",
      "Sport-specific tasks: full run-up and delivery, and repeated overs or innings, once cleared"
    ],
    specialTests: [
      { name: "Palpation of the lower costal margin", purpose: "Localise the injury to the rib attachment of the lateral abdominal wall", procedure: "With the athlete side-lying or supine, palpate along the inferior borders of ribs 9–12 and the costal cartilage, comparing both sides.", positive: "Focal tenderness reproducing the familiar pain. In a series of 10 bowlers this was one of the two most consistent findings; no sensitivity or specificity was reported.", refs: ["r4"] },
      { name: "Resisted side flexion toward the painful side", purpose: "Load the injured lateral abdominal wall", procedure: "With the athlete side-lying on the uninjured side (or standing), resist active trunk side flexion toward the painful side.", positive: "Reproduction of the familiar side pain. This was one of the most consistent tests in the case series; no accuracy statistics were reported.", refs: ["r4"] },
      { name: "Resisted trunk rotation and flexion (curl-up)", purpose: "Load the obliques and rectus abdominis in their main actions", procedure: "Resist trunk rotation to each side from sitting, then trunk flexion with the knees bent, grading pain 0–10.", positive: "Reproduction of the familiar pain on the injured side. This is clinical convention and no accuracy data were identified.", refs: [] },
      { name: "Rib spring or compression test", purpose: "Screen for rib fracture or rib stress injury rather than a muscle tear", procedure: "Apply anterior–posterior and lateral compression to the rib cage and spring over the tender rib.", positive: "Sharp bony pain remote from the muscle belly points to a rib injury. No accuracy data were identified in the sources read.", refs: ["r15", "r18"] }
    ],
    clinicalRules: [
      { name: "No validated clinical rule", description: "No validated diagnostic or prognostic rule for side strain was identified. Diagnosis is clinical, with imaging used mainly to confirm the site and extent [r1]." }
    ],
    outcomeMeasures: [
      { name: "Active trunk lateral flexion (fingertip-to-floor)", use: "A reliable, pragmatic measure used to monitor recovery of side strain, stable over a cricket season (ICC > 0.84) [r13]" },
      { name: "Pain on resisted side flexion, rotation and curl-up (NRS 0–10)", use: "Track irritability and progression through stages [r4]" },
      { name: "Side-to-side trunk strength symmetry", use: "Isokinetic or dynamometer symmetry (within 10% in a tennis case report) as an objective return criterion [r12]" },
      { name: "Tolerance of graded bowling or throwing volume", use: "Count balls or throws and record next-day pain; the injury often recurs when volume rises too quickly [r2]" }
    ],
    imaging: [
      { modality: "MRI", indication: "When the diagnosis is uncertain, in a first-class or professional athlete, or to establish severity and exclude a rib stress injury", findings: "Tear of the internal oblique at the lower ribs; blood or fluid, periosteal stripping and rib oedema may be seen. In bowlers a muscle tear predicted more than 6 weeks to return [r3]. In a 10-bowler series MRI was consistent with muscle injury in 70% [r4]. Reporting reliability varied widely across parameters [r3]." },
      { modality: "Ultrasound", indication: "Dynamic, accessible assessment of the lateral abdominal wall", findings: "Confirms the diagnosis, localises the site and shows tear characteristics of the internal oblique from the lower four ribs or costal cartilage [r5]." },
      { modality: "Radiograph", indication: "Suspected rib fracture after trauma (low sensitivity for stress injury)", findings: "Usually normal in muscle injury; it can show a displaced fracture [r15]." },
      { modality: "CT or ultrasound of the abdomen", indication: "If abdominal swelling, a visceral cause or a rectus sheath haematoma is suspected", findings: "Excludes intra-abdominal pathology or a large wall haematoma [r19]." }
    ]
  },

  differentials: [
    { name: "Rib stress fracture", id: "rib-stress-fracture", distinguishing: "Gradual onset with focal, bony tenderness and pain on rib compression, often in rowers or throwers. Rowing rib stress fractures occurred mostly in ribs 4–8 along the anterolateral and lateral rib cage, higher than the typical side strain site [r16]. MRI shows bone stress rather than a muscle tear [r18]. Rowers with rib stress fractures commonly lose about 4–6 weeks of training (range 1–16 weeks across studies) [r17]." },
    { name: "Rib fracture", id: "rib-fracture", distinguishing: "Direct blow or fall, sharp pain on deep inspiration and rib compression; confirmed by imaging [r15]." },
    { name: "Intercostal muscle strain", id: "intercostal-muscle-strain", distinguishing: "Pain between ribs rather than at the costal margin; pain on deep breathing, twisting or reaching, often from sudden rotation or coughing. It can coexist with side strain [r15]." },
    { name: "Rectus abdominis strain", id: "rectus-abdominis-strain", distinguishing: "Anterior abdominal pain and tenderness over the rectus or its pubic insertion, reproduced by trunk flexion and curl-up, rather than lateral flank pain [r19]." },
    { name: "Costochondritis", id: "costochondritis", distinguishing: "Tenderness at the costochondral or chondrosternal junctions of the upper ribs, usually without an acute athletic event [r15]." },
    { name: "Thoracic facet or costovertebral joint dysfunction", id: "thoracic-costovertebral-sprain", distinguishing: "Posterior paraspinal and rib angle pain, movement-related, with reproduction on spinal palpation and rotation [r15]." },
    { name: "Intercostal neuralgia (intercostal nerve irritation)", distinguishing: "Burning, band-like or shooting pain along a rib, altered skin sensation and pain that is not clearly load-related; compare with muscle tenderness [r15]." },
    { name: "Lumbar referral", id: "lumbar-disc-herniation", distinguishing: "Pain referred from the lumbar spine to the flank, with back pain, neural tension signs and lack of focal costal margin tenderness. Bowling also loads the lumbar spine and can cause spondylolysis in the same population [r8]." },
    { name: "Iliac crest attachment injury or contusion", distinguishing: "Lower tenderness at the iliac crest, usually after impact or a rare lower attachment strain [r14]." },
    { name: "Visceral causes (red flag)", distinguishing: "Pain not reproduced by movement or palpation, systemic features, and gastrointestinal, renal, hepatobiliary, splenic or pulmonary symptoms. Spleen and kidney pathology should be considered after flank trauma." }
  ],
  redFlags: [
    "Pain not reproduced by trunk movement, resisted testing or palpation, or pain with fever, vomiting, jaundice, haematuria or abdominal rigidity: suspect visceral pathology (renal, hepatobiliary, splenic, bowel). Refer for same-day medical assessment.",
    "Chest pain with breathlessness, pleuritic pain, haemoptysis or reduced air entry: suspect pneumothorax, pulmonary embolism or pleurisy. Refer urgently to the emergency department.",
    "Flank or abdominal trauma with tenderness, dizziness or a falling blood pressure: consider splenic, renal or liver injury, or a rib fracture with organ injury. Refer for emergency care.",
    "Progressive abdominal swelling, a firm tender mass or severe pain in a patient on anticoagulants: consider an abdominal wall (rectus sheath) haematoma and arrange urgent imaging [r19].",
    "Constant, night or unrelenting rib pain, unexplained weight loss or a history of cancer: consider rib metastasis, infection or a fracture, and arrange imaging and medical review.",
    "Pain on exertion that radiates to the arm or jaw, with sweating or breathlessness: stop activity and consider a cardiac cause."
  ],

  management: {
    principles: "Management is based on clinical consensus, because the narrative review found no research on the management of side strain [r1]. Confirm the diagnosis and exclude rib fracture or visceral pathology, give a realistic prognosis, protect the injury during the acute phase, then progress trunk loading through rotation, side flexion and bowling or throwing volume in stages [r1,r12]. Recovery in cohorts varied widely, from days to more than 6 weeks, and recurrence is common, so criteria rather than the calendar should guide return [r2,r3,r6]. Share decisions with the athlete, the coach and the medical team, and record bowling or throwing workload to support a staged build-up.",
    medical: [
      { name: "Analgesia (paracetamol, short course of NSAIDs if appropriate)", description: "Short-term pain control so the athlete can breathe, sleep and move. Evidence on its effect in side strain was not identified; use clinical judgement and avoid NSAIDs in people with contraindications.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Ultrasound-guided corticosteroid and local anaesthetic injection into the tear", description: "In three professional baseball pitchers with MRI-confirmed internal oblique tears, pain eased within days and all pitched at full speed within 3 weeks (mean 21 days) of injury, with none re-injured over follow-up of 14–36 months. This is a three-patient case series, without a control group, so it cannot show that the injection speeds recovery [r7].", evidence: "very-limited", recommendation: "consider", refs: ["r7"] },
      { name: "Imaging referral (MRI or ultrasound)", description: "Helpful for diagnosis, to rule out other causes and to counsel on prognosis, because a muscle tear on MRI was associated with players being about 8 times more likely to take more than 6 weeks to return [r3]. The model predicted recovery time in only 53% of cases, so imaging should not be the sole basis for return decisions [r3].", evidence: "limited", recommendation: "consider", refs: ["r3", "r5"] },
      { name: "Surgery", description: "The narrative review identified clinical reviews on imaging, injection and surgery but none that established indications for surgery in side strain [r1]. It is not part of routine care.", evidence: "very-limited", recommendation: "not-recommended", refs: ["r1"] }
    ],
    physio: [
      { name: "Education and activity modification", description: "Explain that this is a muscle tear at the rib attachment, that recovery takes weeks and varies between athletes, and that recurrence is common [r2,r3]. Avoid forceful rotation and side flexion initially but keep the athlete moving and training the rest of the body.", evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r2"] },
      { name: "Graded trunk loading (isometrics to dynamic rotation and side flexion)", description: "Staged loading of the lateral abdominal wall guided by symptoms, building through the actions of the sport. A tennis player with a partial internal oblique tear returned after 8 sessions over 3.5 weeks of kinetic chain isokinetic training, using strength symmetry within 10% and balance as criteria. This is a single case report [r12].", evidence: "very-limited", recommendation: "consider", refs: ["r12"] },
      { name: "Kinetic chain and lumbopelvic strengthening and bowling or throwing re-integration", description: "Hip, trunk and shoulder strengthening and a graded bowling or throwing programme are standard practice, but no trial evidence was identified [r1].", evidence: "expert-opinion", recommendation: "consider", refs: ["r1"] },
      { name: "Monitoring with lateral flexion range and symmetry testing", description: "Use a reliable lateral flexion measure and side-to-side trunk strength testing to track recovery and inform return [r13,r12].", evidence: "limited", recommendation: "consider", refs: ["r13", "r12"] },
      { name: "Manual therapy, soft tissue release and electrophysical agents", description: "May reduce pain in the early phase, but no studies of their effect on recovery time in side strain were identified. They should not replace progressive loading.", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Prolonged complete rest or early return to full bowling", description: "Prolonged rest does not restore capacity, whereas rushing back risks recurrence, which occurs in about 30% of bowlers and is common in the first 2 years [r2]. Neither extreme is supported.", evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r2"] }
    ],
    education: [
      "A side strain is a tear of the muscle where it attaches to the lower ribs. It is a muscle injury, not a rib fracture, but it can be slow to heal.",
      "Recovery varies. Studies in cricketers and baseballers found averages of about 4–6 weeks, but some athletes need longer, so progress is judged by function, not by the calendar [r3,r6].",
      "Gentle movement and breathing exercises are fine and helpful early on. Avoid forceful twisting and bowling or throwing until the physio says it is safe.",
      "Re-injury is common, especially in the first couple of years, so a gradual build-up of bowling or throwing and ongoing trunk strengthening are important [r2].",
      "Return urgently for sudden shortness of breath, chest pain, fever, abdominal swelling or bruising that grows, or pain that is not related to movement."
    ]
  },

  rehab: {
    overview: "No validated rehabilitation protocol exists for side strain, and the narrative review found no studies of management [r1]. The staged programme below is built from clinical convention and a single published case report [r12], and should be adapted to the athlete, sport and the severity of the tear. Progression is criteria-based: pain behaviour, objective strength and the tolerance of graded sport volume decide the stage, not the number of weeks. As a working rule, pain during exercise should stay at or below about 3/10 and settle within 24 hours (clinical convention). Cohorts showed average returns of 27.7 days in baseball and 39 days in cricket, but with wide variability, so some athletes will take much longer [r3,r6].",
    stages: [
      {
        name: "Protect and settle",
        timeframe: "Days 0–7 (or until pain with breathing and daily activity settles)",
        goals: ["Control pain and allow normal breathing and sleep", "Maintain general fitness and lower-body training", "Keep the trunk gently mobile without provoking the tear", "Educate on the expected course and rehabilitation stages"],
        precautions: ["Avoid forceful rotation, side flexion and any bowling or throwing", "Avoid heavy lifting and Valsalva", "Stop and review for breathlessness, abdominal swelling or rising pain"],
        exercises: [
          { name: "Diaphragmatic breathing with rib expansion", dosage: "2 × 5 slow breaths, several times per day", cues: "Breathe into the lower ribs without forcing pain", figure: { pose: "lie-supine", view: "lateral", props: ["mat"] } },
          { name: "Gentle trunk mobility (pain-free range side flexion and rotation)", dosage: "2 × 10 each way, 2–3 times per day", cues: "Stay below discomfort and stop short of the pain" },
          { name: "Transversus abdominis isometric hold (drawing in)", dosage: "10 × 5–10 s, twice daily", cues: "Gentle brace with normal breathing", figure: { pose: "lie-supine", view: "lateral", props: ["mat"] } },
          { name: "Glute bridge", dosage: "2 × 10, daily", cues: "Ribs down, drive through the heels", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } },
          { name: "Walking or stationary cycling", dosage: "20–30 min, daily, below the pain threshold", cues: "Keep arms relaxed; maintain aerobic fitness" }
        ],
        progressionCriteria: ["Pain at rest and with normal breathing at or below 2/10", "Able to cough, sit up and roll without sharp pain", "Pain-free isometric trunk bracing", "Good tolerance of walking and cycling"]
      },
      {
        name: "Restore trunk control",
        timeframe: "Weeks 1–3",
        goals: ["Progress isometric and low-load trunk strength", "Restore pain-free side flexion and rotation range", "Maintain lower-limb strength and conditioning", "Begin gentle loaded rotation"],
        precautions: ["Keep pain at or below about 3/10 and settled within 24 hours (clinical convention)", "Do not progress to rotational power work until isometric holds are pain-free", "Avoid heavy bowling or throwing"],
        exercises: [
          { name: "Dead bug", dosage: "3 × 8 each side, slow", cues: "Ribs down, lower back flat, control the breathing", figure: { pose: "ex-dead-bug", view: "lateral", props: ["mat"] } },
          { name: "Bird dog", dosage: "3 × 8 each side, 3 s hold", cues: "Keep the pelvis level and avoid rotation", figure: { pose: "ex-bird-dog", view: "lateral", props: ["mat"] } },
          { name: "Side plank from the knees, then feet", dosage: "3 × 15–30 s each side, progressing duration", cues: "Hips high, shoulders stacked", figure: { pose: "ex-side-plank", view: "lateral", props: ["mat"] } },
          { name: "Isometric rotation hold against a band (Pallof press)", dosage: "3 × 20–30 s each side", cues: "Resist the rotation, ribs over pelvis" },
          { name: "Active side-flexion and rotation range work", dosage: "3 × 10 each side", cues: "Smooth range without a pinching pain" }
        ],
        progressionCriteria: ["Side plank at least 30 s each side with pain at or below 2/10", "Resisted side flexion and rotation pain at or below 2/10", "Active lateral flexion within about 90% of the other side (clinical convention)", "No next-day flare after sessions"]
      },
      {
        name: "Build strength and rotational capacity",
        timeframe: "Weeks 3–6",
        goals: ["Build trunk strength through rotation, side flexion and anti-rotation", "Restore trunk strength symmetry", "Start low-velocity rotational loading", "Reintroduce running and general sport conditioning"],
        precautions: ["Progress load only if the previous session settled within 24 hours", "Start dynamic rotation slowly before adding speed", "Avoid unrestricted bowling or throwing"],
        exercises: [
          { name: "Cable or band rotational chop and lift", dosage: "3 × 8–10 each side, controlled tempo", cues: "Rotate through the trunk, hips stable" },
          { name: "Weighted side bend or suitcase carry", dosage: "3 × 10 each side or 3 × 20–30 m", cues: "Stay tall, resist leaning", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } },
          { name: "Medicine ball rotational throw to the wall (low load, then moderate)", dosage: "3 × 6–8 each side", cues: "Drive from the legs through the trunk; stop if sharp pain" },
          { name: "Anti-rotation row or single-arm row", dosage: "3 × 8–10 each side", cues: "Ribs stacked over the pelvis", figure: { pose: "ex-row", view: "lateral", props: ["dumbbell"] } },
          { name: "Running progression (jog, then build to sprints)", dosage: "As tolerated, 2–3 times per week, with next-day review", cues: "Relaxed arm swing without a trunk flare" }
        ],
        progressionCriteria: ["Pain on resisted side flexion, rotation and curl-up is absent or at or below 1/10", "Isokinetic or dynamometer trunk strength within about 10% of the other side if testing is available [r12]", "Active lateral flexion symmetric [r13]", "Tolerates running at near full pace and medicine ball throws without a next-day flare"]
      },
      {
        name: "Sport-specific loading",
        timeframe: "Weeks 5–8+ (criteria-based, longer for larger tears)",
        goals: ["Sport-specific rotation, side flexion and deceleration at match intensity", "Graded bowling or throwing volume", "Return to full training and match play", "Establish a maintenance trunk programme"],
        precautions: ["Build bowling or throwing volume in steps and avoid sudden jumps in workload [r2,r10]", "Review after each session: pain at the side during and the next day", "Stop the session if the action alters or pain returns"],
        exercises: [
          { name: "Shadow bowling or throwing without a ball, then with a light ball", dosage: "3 × 6–8 deliveries at 50% effort, then progress", cues: "Smooth action, stay tall, controlled landing", figure: { pose: "bowling-delivery", view: "lateral" } },
          { name: "Graded bowling or throwing programme (effort and ball count)", dosage: "Start at about 50% effort and low volume and build in steps over sessions (clinical convention)", cues: "Track number of deliveries and next-day pain", figure: { pose: "bowling-delivery", view: "lateral" } },
          { name: "Explosive rotational medicine ball throws", dosage: "3 × 5 each side, high speed", cues: "Fast hips-to-shoulders sequencing" },
          { name: "Overhead or serve-type loaded movement (racquet sports)", dosage: "3 × 6–8, progressing speed", cues: "Controlled trunk side flexion and rotation", figure: { pose: "serve-trophy", view: "lateral" } },
          { name: "Maintenance trunk strength (side plank, rotational chop, carries)", dosage: "2 times per week, ongoing", cues: "Keep the loads heavy and the control high" }
        ],
        progressionCriteria: ["Full-intensity bowling or throwing session completed with no pain during or the next day", "Trunk strength and range symmetric", "Completes match-simulation workload (for example a full spell) without symptoms", "Athlete confidence, and agreement with the coach and medical team"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No validated return-to-sport (RTS) criteria for side strain were identified [r1]; the criteria below reflect clinical convention and the single published case report [r12]",
      "No pain at rest, on palpation or on resisted side flexion, rotation and trunk flexion",
      "Active trunk lateral flexion symmetric between sides [r13] and trunk strength within about 10% of the other side where measured [r12]",
      "Completes a graded bowling or throwing programme to full intensity and match workload with no pain during or the next day",
      "Tolerates sport-specific rotation, side flexion and deceleration at full speed",
      "Understanding that a tear on MRI predicts a longer recovery (bowlers about 8 times more likely to take more than 6 weeks), so the timeline should not be forced [r3]"
    ],
    tests: ["Palpation and resisted side flexion, rotation and curl-up", "Active lateral flexion (fingertip-to-floor) [r13]", "Isokinetic or dynamometer trunk strength symmetry [r12]", "Side plank hold times, side to side", "Graded bowling or throwing programme logbook (balls and next-day pain)"]
  },
  prognosis: "Side strain often takes longer to heal than first expected. The mean time to return to play was 39 days (SD 14) in fast bowlers, and 44% needed more than 6 weeks [r3]. In Japanese professional baseball, the mean was 27.7 days (range 4–53) [r6]. Return time varies with the tear: a muscle tear on MRI was associated with players being about 8 times more likely to exceed 6 weeks, but a multifactorial MRI model predicted recovery time in only 53% of cases [r3]. Recurrence is a major issue: it occurred in 30% of fast bowlers, almost half of recurrences within 2 years [r2], and 5 of 23 baseball players (21.7%) had another internal oblique strain at a mean of 36.5 months [r6]. Long-term outcomes beyond recurrence are not well described.",
  prevention: [
    "No intervention has been shown to prevent side strain. The only factor linked to injury in the cricket cohort was first-class bowling volume, and no measured physical factor (lateral flexion range, side bridge endurance, height) was associated [r2].",
    "Manage bowling and throwing workload and avoid sudden rises, since heavy recent bowling raised the risk of bowling injury overall [r10] (clinical reasoning; not shown for side strain).",
    "Maintain trunk strength and control for rotation and side flexion all year, especially in young fast bowlers where most first injuries occur [r2] (expert opinion).",
    "Review bowling technique with a coach, because large shoulder counter-rotation in the mixed action has been linked to lumbar and muscle injury, though not side strain specifically [r8].",
    "After a first side strain, use a prolonged, graded return and a maintenance trunk programme, because recurrence is most frequent in the first 2 years [r2]."
  ],
  clinicalPearls: [
    "Think 'opposite side to the bowling arm' for cricket and baseball, but remember that baseball strains occurred on either side [r4,r6].",
    "Focal tenderness at the lower costal margin plus pain on resisted side flexion toward the painful side were the most consistent findings in a case series, so build the exam around them [r4].",
    "A muscle tear on MRI (or ultrasound) signals a longer recovery (bowlers about 8 times more likely to exceed 6 weeks), but imaging explains only about half of the variation, so do not set a date from the scan alone [r3].",
    "Palpate ribs separately from the muscle: rib stress injury, fracture and intercostal strain all share the territory, and delays in diagnosis can lengthen recovery [r15,r18].",
    "Warn the athlete about recurrence: 30% of fast bowlers had a recurrence, nearly half within 2 years, so make the build-up gradual [r2].",
    "A steroid injection into the tear speeded return in three pitchers, but this is a three-patient case series and should not be generalised [r7]."
  ],
  related: ["rib-stress-fracture", "intercostal-muscle-strain", "rectus-abdominis-strain", "costochondritis", "thoracic-costovertebral-sprain", "spondylolysis"],

  references: [
    { id: "r1", citation: "Nealon AR, Kountouris A, Cook JL. Side strain in sport: a narrative review of pathomechanics, diagnosis, imaging and management for the clinician. J Sci Med Sport. 2017;20(3):261-6.", pmid: "27616432", doi: "10.1016/j.jsams.2016.08.016", type: "narrative-review", year: 2017 },
    { id: "r2", citation: "Nealon AR, Cook JL. Trunk side strain has a high incidence in first-class cricket fast bowlers in Australia and England. Clin J Sport Med. 2018;28(3):284-8.", pmid: "28742615", doi: "10.1097/JSM.0000000000000450", type: "cohort", year: 2018 },
    { id: "r3", citation: "Nealon AR, Docking SI, Lucas PE, et al. MRI findings are associated with time to return to play in first class cricket fast bowlers with side strain in Australia and England. J Sci Med Sport. 2019;22(9):992-6.", pmid: "31239202", doi: "10.1016/j.jsams.2019.05.020", type: "cohort", year: 2019 },
    { id: "r4", citation: "Humphries D, Jamison M. Clinical and magnetic resonance imaging features of cricket bowler's side strain. Br J Sports Med. 2004;38(5):E21.", pmid: "15388565", doi: "10.1136/bjsm.2003.005272", type: "cohort", year: 2004 },
    { id: "r5", citation: "Obaid H, Nealon A, Connell D. Sonographic appearance of side strain injury. AJR Am J Roentgenol. 2008;191(6):W264-7.", pmid: "19020213", doi: "10.2214/AJR.07.3381", type: "cohort", year: 2008 },
    { id: "r6", citation: "Komatsu S, Kaneko H, Nagashima M. Characteristics of internal oblique muscle strain in professional baseball players: a case series. BMC Sports Sci Med Rehabil. 2022;14(1):118.", pmid: "35752868", doi: "10.1186/s13102-022-00510-5", type: "cohort", year: 2022 },
    { id: "r7", citation: "Stevens KJ, Crain JM, Akizuki KH, et al. Imaging and ultrasound-guided steroid injection of internal oblique muscle strains in baseball pitchers. Am J Sports Med. 2010;38(3):581-5.", pmid: "20051499", doi: "10.1177/0363546509350105", type: "cohort", year: 2010 },
    { id: "r8", citation: "Elliott B. Back injuries and the fast bowler in cricket. J Sports Sci. 2000;18(12):983-91.", pmid: "11138988", doi: "10.1080/026404100446784", type: "narrative-review", year: 2000 },
    { id: "r9", citation: "Ferdinands RE, Kersting U, Marshall RN. Three-dimensional lumbar segment kinetics of fast bowling in cricket. J Biomech. 2009;42(11):1616-21.", pmid: "19523637", doi: "10.1016/j.jbiomech.2009.04.035", type: "biomechanical", year: 2009 },
    { id: "r10", citation: "Orchard J, James T, Alcott E, et al. Injuries in Australian cricket at first class level 1995/1996 to 2000/2001. Br J Sports Med. 2002;36(4):270-4.", pmid: "12145117", doi: "10.1136/bjsm.36.4.270", type: "cohort", year: 2002 },
    { id: "r11", citation: "Camp CL, Dines JS, van der List JP, et al. Summative report on time out of play for Major and Minor League Baseball: an analysis of 49,955 injuries from 2011 through 2016. Am J Sports Med. 2018;46(7):1727-32.", pmid: "29629813", doi: "10.1177/0363546518765158", type: "cohort", year: 2018 },
    { id: "r12", citation: "Eriksrud O, Ghelem A, Cabri J. Isokinetic strength training of kinetic chain exercises of a professional tennis player with a minor partial internal abdominal oblique muscle tear - a case report. Phys Ther Sport. 2019;38:23-9.", pmid: "31039484", doi: "10.1016/j.ptsp.2019.04.012", type: "other", year: 2019 },
    { id: "r13", citation: "Nealon A, Cook J, Docking S. A novel method of assessing trunk lateral-flexion range of movement in first-class cricket players. J Athl Train. 2021;56(12):1355-61.", pmid: "33657218", doi: "10.4085/564-20", type: "cohort", year: 2021 },
    { id: "r14", citation: "Mehta CP, Daftary A, Lawande M. Side strain and impact injuries at the iliac crest attachment of lateral abdominal wall musculature in cricketers: an uncommon injury pattern. Indian J Radiol Imaging. 2021;31(2):373-7.", pmid: "34556921", doi: "10.1055/s-0041-1734345", type: "other", year: 2021 },
    { id: "r15", citation: "Gundersen A, Borgstrom H, McInnis KC. Trunk injuries in athletes. Curr Sports Med Rep. 2021;20(3):150-6.", pmid: "33655996", doi: "10.1249/JSR.0000000000000819", type: "narrative-review", year: 2021 },
    { id: "r16", citation: "McDonnell LK, Hume PA, Nolte V. Rib stress fractures among rowers: definition, epidemiology, mechanisms, risk factors and effectiveness of injury prevention strategies. Sports Med. 2011;41(11):883-901.", pmid: "21985212", doi: "10.2165/11593170-000000000-00000", type: "narrative-review", year: 2011 },
    { id: "r17", citation: "D'Ailly PN, Sluiter JK, Kuijer PP. Rib stress fractures among rowers: a systematic review on return to sports, risk factors and prevention. J Sports Med Phys Fitness. 2016;56(6):744-53.", pmid: "26173790", type: "systematic-review", year: 2016 },
    { id: "r18", citation: "Schwanz KL, Karnovsky SC, Malafronte J, et al. Rib bone stress injuries: a narrative review with protocol for rehabilitation and prevention. Curr Sports Med Rep. 2025;24(6):153-63.", pmid: "40472154", doi: "10.1249/JSR.0000000000001256", type: "narrative-review", year: 2025 },
    { id: "r19", citation: "Johnson R. Abdominal wall injuries: rectus abdominis strains, oblique strains, rectus sheath hematoma. Curr Sports Med Rep. 2006;5(2):99-103.", pmid: "16529681", doi: "10.1007/s11932-006-0038-8", type: "narrative-review", year: 2006 }
  ],

  animation: {
    title: "How a side strain happens",
    phases: [
      {
        type: "moi", label: "Bowling delivery", duration: 7, view: "lateral", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-midstance", root: { x: -70 } },
          { t: 1.2, pose: "run-contact", root: { x: -35 } },
          { t: 2.4, pose: "bowling-delivery", root: { x: 0 }, ease: "out" },
          { t: 3.4, pose: "throw-follow-through", root: { x: 20 } },
          { t: 5.2, pose: "stand", root: { x: 20 } }
        ],
        props: [{ id: "ball", type: "ball-cricket", attach: "handR" }],
        forces: [
          { t: [2.2, 3.2], at: "footR", dir: "up", label: "Front-foot ground reaction (about 5 times body weight)" },
          { t: [2.3, 3.3], at: "abdomen", dir: "backward", label: "Side flexion and rotation load on the trunk" }
        ],
        highlights: [{ t: [2.3, 7], at: "abdomen" }],
        impacts: [{ t: 2.6, at: "abdomen" }],
        slowmo: [{ t: [2.1, 3.3], rate: 0.35 }],
        captions: [
          { t: 0, text: "A fast bowler runs in. The shoulders counter-rotate away from the batsman." },
          { t: 1.3, text: "The trunk starts to side flex and rotate as the front foot nears the ground." },
          { t: 2.4, text: "At front-foot contact the trunk is laterally flexed and the ground force is very high." },
          { t: 3.4, text: "The lateral abdominal wall opposite the bowling arm is thought to be overloaded; the exact mechanism is not proven." },
          { t: 4.8, text: "The bowler feels sudden sharp pain at the lower ribs and usually cannot continue." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "abdomen",
        captions: [{ t: 0, text: "Zooming in to the side of the lower chest wall, opposite the bowling arm." }]
      },
      {
        type: "closeup", label: "Inside the side", duration: 10, scene: "thorax-ribs",
        actions: [
          { t: 0, do: "highlight", target: "internalOblique" },
          { t: 0.3, do: "label", target: "internalOblique", text: "Internal oblique" },
          { t: 0.8, do: "fade", target: "externalOblique", to: 0.15, dur: 0.6 },
          { t: 1.2, do: "arrow", at: "rib10Inferior", dir: "inferior", label: "Pull on the rib attachments", size: "m" },
          { t: 1.5, do: "stretch", target: "internalOblique", amount: 0.35, dur: 1.1 },
          { t: 3.0, do: "strain", target: "internalOblique", grade: 2, at: 0.9 },
          { t: 3.0, do: "impact", at: "rib10Inferior" },
          { t: 3.4, do: "pain", at: "rib10Inferior", hold: 3 },
          { t: 4.0, do: "haematoma", target: "internalOblique", at: 0.9 },
          { t: 5.0, do: "label", target: "internalOblique", text: "Tear from the lower ribs and costal cartilage" },
          { t: 6.5, do: "camera", at: "rib10Inferior", zoom: 1.7, dur: 1.0 },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The internal oblique fans up to the inferior borders of the lower ribs and costal cartilage." },
          { t: 1.2, text: "Forceful side flexion and rotation pull on those rib attachments." },
          { t: 3.0, text: "The muscle tears near the ribs. This is the typical site on MRI and ultrasound." },
          { t: 4.0, text: "Bleeding collects at the tear, and the external oblique or transversus can be injured too." },
          { t: 5.5, text: "Rib oedema and periosteal stripping can accompany the tear. A muscle tear predicts a longer return." },
          { t: 7.4, text: "Diagnosis is clinical. Imaging shows the tear but does not fully predict recovery." }
        ]
      },
      {
        type: "micro", label: "Muscle repair", duration: 10, tissue: "muscle",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "contracting" }, { t: 2.0, stage: "eccentric-overstretch" }, { t: 3.0, stage: "sarcomere-disruption" },
          { t: 4.0, stage: "haematoma" }, { t: 5.0, stage: "inflammation" }, { t: 6.0, stage: "satellite-activation" }, { t: 7.2, stage: "regeneration" }, { t: 8.6, stage: "scar" }
        ],
        timeLabels: [{ t: 4.0, text: "0–5 days" }, { t: 6.0, text: "Days to weeks" }, { t: 7.2, text: "Weeks" }, { t: 8.6, text: "Weeks to months" }],
        captions: [
          { t: 0, text: "Healthy muscle: aligned fibres with sarcomeres in series." },
          { t: 2.0, text: "Rapid, forceful loading overstretches the fibres near the attachment." },
          { t: 3.0, text: "Sarcomeres and fibres are disrupted at the tear." },
          { t: 4.0, text: "Blood collects at the tear, then inflammatory cells clear debris." },
          { t: 6.0, text: "Satellite cells activate and begin to form new fibres." },
          { t: 7.2, text: "Regeneration bridges the tear, with some scar." },
          { t: 8.6, text: "Scar remodels with progressive loading. Recovery in cohorts ranged from days to more than 6 weeks." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "SP4" }
};
