export default {
  id: "ac-joint-injury",
  name: "Acromioclavicular (AC) joint injury",
  shortName: "AC joint injury",
  aka: ["AC joint sprain", "AC joint separation", "acromioclavicular dislocation", "shoulder separation", "AC separation", "Rockwood type III injury", "point of shoulder injury"],
  region: "shoulder",
  tissues: ["ligament", "joint-capsule"],
  onset: "acute",
  mechanismType: ["fall", "contact", "collision"],
  populations: ["young adults, mostly men (trial populations were 91–92% male, mean age about 40 years)", "contact and collision sport athletes", "cyclists and other people who fall onto the shoulder"],
  sports: ["rugby union", "australian football", "ice hockey", "judo", "cycling", "mountain biking", "skiing", "snowboarding"],
  urgency: "urgent",
  summary: "A sprain or dislocation of the joint between the acromion and clavicle, usually from a fall onto the point of the shoulder. Low grades settle without surgery, and the best option for grade III is debated.",
  keyFacts: [
    { label: "Typical recovery", value: "Weeks for grades I–II; grade III commonly 2–3 months or more to regain function (clinical convention); function was better with non-operative care than surgery at 6 weeks to 3 months in trials" },
    { label: "Return to sport", value: "Criteria-based; commonly 2–6 weeks (grade I), 6–12 weeks (grade II) and about 3–4 months (grade III) before contact sport (clinical conventions)" },
    { label: "Key test", value: "Cross-body adduction with observation for clavicular override to detect horizontal instability (consensus-supported; accuracy figures not established)" },
    { label: "Imaging", value: "True AP or bilateral Zanca view is sufficient for diagnosis; axillary view for posterior displacement" },
    { label: "Peak age", value: "Young adults, mean age about 40 years in randomised trials, mostly men" },
    { label: "Incidence", value: "About 9% of injuries to the shoulder girdle; one of the most common shoulder injuries in sport-active people" }
  ],
  overview: "An acromioclavicular (AC) joint injury is a sprain or dislocation of the joint between the acromion and the lateral end of the clavicle. It accounts for about 9% of injuries to the shoulder girdle and is one of the most common shoulder injuries in sporting populations [r1,r2]. Injuries are graded by severity from grade I (a mild sprain) to grade VI (severe dislocation with displacement) [r3], following the Rockwood classification. A Rockwood grade III injury is defined by disruption of both the coracoclavicular (CC) and AC ligaments, and the ISAKOS Upper Extremity Committee suggested splitting it into IIIA (a stable AC joint with no overriding of the clavicle on a cross-body adduction view and no significant scapular dysfunction) and IIIB (an unstable joint with therapy-resistant scapular dysfunction and an overriding clavicle) [r4]. A European Delphi consensus judged the Rockwood classification, as modified by ISAKOS, to be valid [r5].\n\nGrades I and II respond favourably to non-operative care, whereas grades IV to VI often require surgical reconstruction [r1,r3]. Grade III is the controversial group. A Cochrane review of five randomised and one quasi-randomised trial (357 mainly young, male adults with acute dislocation) found low-quality evidence that surgery gave no additional benefit in function, return to former activities (57 of 67 versus 62 of 70) or quality of life at one year, and that function was better at six weeks with conservative treatment; surgery caused more adverse events (45 of 168 versus 16 of 174), mostly in older studies using now-outdated devices [r2]. A meta-analysis of 10 studies of grade III injuries found no significant differences in pain or functional scores, more coracoclavicular ligament ossification and lateral clavicle osteolysis after surgery, but better maintenance of anatomical reduction with surgery [r6]. In a randomised trial of 124 patients with grade III or V dislocations, hook plate surgery and physiotherapy gave similar results at 6, 12 and 24 months, non-operative treatment was better at 3 months, and 11 patients (18%) in the non-operative arm had surgery within 19 months [r7].\n\nThe evidence is not as certain as these results suggest. A fragility analysis of seven randomised trials (362 patients) found that the conclusion that non-operative care is non-inferior is statistically fragile: four trials favoured operative treatment and losses to follow-up exceeded the fragility threshold in three of seven trials [r8]. Few trials included grade IV or V injuries, and the trials analysed did not include grade VI. The practical approach is to grade the injury accurately, start with a supervised non-operative program for grades I to III, and refer early when the injury is high grade, skin is threatened, there is neurovascular compromise, or the shoulder remains unstable and dysfunctional despite rehabilitation.",

  epidemiology: {
    text: "AC joint injuries account for about 9% of injuries to the shoulder girdle [r1] and are among the most common shoulder injuries in sport-active people [r2]. Participants in randomised trials were mainly young men: 91% of 124 patients (mean age 40 years) in a hook plate trial [r7], and 92.3% (mean age 39.2 years) across seven randomised trials analysed for fragility [r8]. Most trials included acute Rockwood grade III injuries, fewer included grade IV or V [r8]. In a retrospective study of severe injuries in elite cyclists, AC joint separations were among the injuries analysed, but it was a small subgroup [r9]. Population incidence rates by age, sex and sport were not obtained in the sources reviewed here.",
    riskFactors: {
      intrinsic: [
        "Male sex and young adult age: trial populations were 91–92% male with a mean age of about 40 years [r7,r8]",
        "Previous AC joint injury (reduces the margin of ligament capacity; clinical reasoning)",
        "Individual variation in ligament anatomy and stiffness, which affects the stability of the joint [r10]"
      ],
      extrinsic: [
        "Contact and collision sports, where falls and blows to the shoulder are common (clinical reasoning; the Cochrane review describes a sport-active population [r2])",
        "Cycling and other sports with falls onto the shoulder [r9]",
        "Falls onto the point of the shoulder with the arm adducted, including falls from height and road traffic crashes (high-energy for grades IV–VI)",
        "Absence of protective padding (unproven benefit)"
      ]
    }
  },

  mechanism: {
    summary: "The usual mechanism is a fall or blow directly onto the point of the shoulder with the arm adducted. The force drives the acromion and scapula downwards relative to the clavicle, which is held up by the sternoclavicular joint and trapezius. The AC joint capsule and ligaments stretch and tear first, then the conoid and trapezoid ligaments, and with greater force the deltotrapezial fascia. Indirect injuries from a fall onto an outstretched arm are less common.",
    sequence: [
      "A fall or collision lands directly on the point of the shoulder (the acromion) with the arm held by the side.",
      "The impact drives the acromion and scapula downwards and medially, while the clavicle is held by the sternoclavicular joint and its muscles.",
      "The AC joint capsule and AC ligaments stretch and then tear: a grade I or II injury, the capsuloligamentous structures that statically stabilise the joint [r11].",
      "If the force continues, the coracoclavicular (conoid and trapezoid) ligaments fail: a grade III injury, with the scapula dropping away from the clavicle so that the clavicle looks elevated [r4].",
      "With higher energy, the deltotrapezial fascia is stripped from the clavicle (grade V), or the clavicle is displaced posteriorly (grade IV) or inferiorly (grade VI).",
      "Instability becomes multidirectional, affecting inferior and anteroposterior translation and rotation, so scapular control and the dynamic stabilisers (trapezius and deltoid) become critical [r10,r11]."
    ],
    variants: [
      { name: "Direct fall onto the point of the shoulder", description: "The classic mechanism in contact sport and cycling; the acromion is driven downwards." },
      { name: "Indirect injury via the outstretched arm", description: "Force transmitted up the arm drives the humeral head into the acromion; less common." },
      { name: "High-energy trauma (grades IV–VI)", description: "Posterior, markedly superior or inferior displacement, sometimes with skin compromise and associated injuries such as coracoid or clavicle fractures and rib injuries." },
      { name: "Horizontal (posterior) instability", description: "Instability in the anteroposterior plane is assessed by clinical override during cross-body adduction; 93% of the ESSKA panel agreed on this test [r5]." },
      { name: "Chronic or re-injury (more than 3 weeks)", description: "The consensus line between acute and chronic injury is 3 weeks, with different surgical approaches in chronic cases [r5]." }
    ]
  },

  anatomy: {
    text: "The shoulder girdle consists of three joints and two mobile regions [r11]. The AC joint is statically stabilised by the AC and coracoclavicular capsuloligamentous structures and dynamically stabilised by the trapezius, deltoid and deltotrapezial fascia. During arm elevation, the clavicle elevates, protracts and rotates posteriorly through the sternoclavicular joint while the scapula tilts posteriorly and rotates upward [r11]. The AC capsule and ligaments control mainly horizontal (anteroposterior) stability, while the conoid and trapezoid ligaments from the coracoid to the clavicle control vertical stability. The subclavian vessels and brachial plexus pass behind the clavicle and over the first rib, which is why high-energy injuries need a neurovascular check.",
    structures: [
      { name: "AC joint capsule and AC ligaments", role: "Static stabilisers [r11], mainly of horizontal (anteroposterior) translation; they fail first (standard anatomy and Rockwood convention, not stated in the abstract)" },
      { name: "Conoid and trapezoid (coracoclavicular) ligaments", role: "Suspend the scapula from the clavicle and control vertical stability; conoid and trapezoid stiffness in a cadaveric model were about 34 and 28 N/mm [r10]" },
      { name: "Trapezius, deltoid and deltotrapezial fascia", role: "Dynamic stabilisers of the AC joint and shoulder girdle [r11]" },
      { name: "Clavicle (distal end)", role: "Strut that holds the scapula and arm away from the chest; elevates with arm elevation [r11]" },
      { name: "Acromion and coracoid process", role: "Scapular attachments of the AC and coracoclavicular ligaments" },
      { name: "Sternoclavicular joint and subclavian vessels and brachial plexus", role: "Proximal pivot of the clavicle and the neurovascular bundle behind it; screened in high-energy injuries" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The injury is ligament failure under a sudden load that exceeds the capacity of the AC joint capsule and then the coracoclavicular ligaments, graded by how many structures fail and by the direction and amount of displacement [r3,r4]. In a cadaveric and computational model, the conoid, trapezoid and AC ligaments had free lengths of about 13.5, 11.8 and 11.0 mm and stiffnesses of about 34.3, 28.4 and 33.8 N/mm; sequential cutting of the coracoclavicular and AC ligaments produced multidirectional instability, and individual anatomy changed the stability of the joint [r10].\n\nOnce the coracoclavicular and AC ligaments fail, the scapula and arm sag away from the clavicle, which alters the scapulohumeral rhythm. The static stabilisers often do not heal back to their original length (clinical convention), so the dynamic stabilisers (trapezius, deltoid and the deltotrapezial fascia), which also stabilise the joint [r11], take on more of the role of controlling it. Non-operative treatment tends to leave some loss of anatomical reduction, whereas surgical treatment was better at maintaining reduction but with more coracoclavicular ligament ossification and lateral clavicle osteolysis in a meta-analysis [r6]. The recurrence rate in a systematic review of surgery was 14% [r12].",
    structures: [
      { name: "AC joint capsule and AC ligaments", effect: "Stretch (grade I) then tear (grade II onwards) by Rockwood convention, with loss of horizontal restraint; sequential cutting in a cadaveric model produced multidirectional instability [r10]" },
      { name: "Conoid and trapezoid ligaments", effect: "Sprain (grade II) then rupture (grade III onwards), allowing the scapula to drop away from the clavicle [r4]" },
      { name: "Deltotrapezial fascia", effect: "Stripped from the distal clavicle in higher-grade injuries (grade V, Rockwood convention), reducing dynamic support; the deltotrapezial fascia is a dynamic stabiliser [r11]" },
      { name: "Distal clavicle and acromion", effect: "Bone bruising or fracture can occur; later osteolysis of the lateral clavicle was more common after surgery [r6]" },
      { name: "Sternoclavicular joint, brachial plexus and subclavian vessels", effect: "Occasionally injured in high-energy trauma; screen neurovascular status" }
    ],
    muscles: [
      { name: "Upper trapezius", effect: "Dynamic stabiliser of the clavicle and scapula [r11]; pain inhibition and altered recruitment after injury (clinical observation)" },
      { name: "Deltoid", effect: "Dynamic stabiliser [r11]; its anterior and middle fibres attach near the AC joint and are disrupted in severe injuries (standard anatomy)" },
      { name: "Scapular stabilisers (serratus anterior, lower trapezius, rhomboids)", effect: "Altered scapular control; therapy-resistant scapular dysfunction defines the IIIB subtype [r4]" },
      { name: "Rotator cuff", effect: "Pain-related inhibition and reduced elevation; maintained strength matters for return to overhead activity (clinical observation)" }
    ],
    cellular: [
      { phase: "Haemorrhage and inflammation", timing: "Days 0–5", description: "Bleeding at the AC joint and torn ligament ends, then neutrophils and macrophages clear debris." },
      { phase: "Proliferation", timing: "Days 5–42", description: "Fibroblasts and new capillaries lay down disorganised type III collagen across the torn ligaments." },
      { phase: "Remodelling", timing: "Week 6 to 12+ months", description: "Collagen is slowly replaced by aligned type I fibres, but the ligaments often heal elongated or scarred (clinical convention), and the clavicle may not return to its original position (loss of anatomic reduction was more frequent with conservative treatment [r6])." },
      { phase: "Late sequelae", timing: "Months to years", description: "Heterotopic ossification of the coracoclavicular ligament, lateral clavicle osteolysis and AC joint osteoarthritis can develop [r6]." }
    ],
    systems: [
      { system: "Nervous system", effect: "Acute nociceptive pain at the AC joint and radiating to the trapezius and neck; brachial plexus traction is uncommon but should be screened in high-energy injuries" },
      { system: "Vascular", effect: "Bleeding and swelling over the joint; subclavian vessel injury is rare but possible in high-energy trauma" },
      { system: "Musculoskeletal chain", effect: "Altered scapular position (drooping shoulder) and rhythm, with the cervical spine and sternoclavicular joint compensating (clinical reasoning; scapular and clavicular kinematics are described in [r11])" },
      { system: "Psychological", effect: "Athletes may be anxious about re-injury and the visible bump; cosmetic dissatisfaction is uncertain [r2]" },
      { system: "Inflammatory", effect: "Acute synovitis of the AC joint and soft-tissue oedema, which settle over weeks" }
    ]
  },

  grading: {
    system: "Rockwood classification (I–VI), as modified by ISAKOS (type III divided into IIIA and IIIB). The descriptions of types I, II and IV–VI are the classic Rockwood definitions (uncited clinical convention); the abstracts reviewed here define only type III and the IIIA/IIIB split [r4].",
    grades: [
      { grade: "Type I", description: "Sprain of the AC ligaments; the coracoclavicular ligaments and deltotrapezial fascia are intact; no displacement.", prognosis: "Grades I and II respond favourably to non-operative management [r1]." },
      { grade: "Type II", description: "AC ligaments torn and the coracoclavicular ligaments sprained or partially torn; the distal clavicle is slightly elevated.", prognosis: "Non-operative management is the consensus [r1,r3]." },
      { grade: "Type IIIA", description: "Both AC and coracoclavicular ligaments are disrupted, but the joint is stable (no overriding of the clavicle on a cross-body adduction view) and there is no significant scapular dysfunction [r4].", prognosis: "Usually managed non-operatively [r4]." },
      { grade: "Type IIIB", description: "Disruption of both ligament groups with an unstable joint: therapy-resistant scapular dysfunction and an overriding clavicle on a cross-body adduction view [r4].", prognosis: "The best treatment is debated [r2]; surgery is often considered if rehabilitation fails (clinical judgement; the ISAKOS statement defines the subtype but does not state treatment outcomes [r4])." },
      { grade: "Type IV", description: "As for type III, with posterior displacement of the clavicle (best seen on an axillary view), sometimes tenting the trapezius.", prognosis: "Often surgical reconstruction [r1,r3]; few randomised trials included type IV [r8]." },
      { grade: "Type V", description: "As for type III, with marked superior displacement of the clavicle and detachment of the deltotrapezial fascia.", prognosis: "Often surgical reconstruction [r1,r3], but a randomised trial in type V found no difference between hook plate surgery and non-operative care at 24 months (Constant score 91 versus 90) [r7]." },
      { grade: "Type VI", description: "Inferior displacement of the clavicle below the acromion or coracoid; rare and high energy.", prognosis: "Surgical reconstruction; neurovascular injury is possible [r1,r3]." }
    ]
  },

  timeframes: {
    summary: "Ligament healing follows the usual sequence of inflammation, proliferation and remodelling, but the clinical recovery of function is faster than structural healing. In randomised trials, function was better with non-operative care than with surgery at 6 weeks to 3 months and similar thereafter [r2,r7]. The ranges below are typical clinical ranges, not trial-derived.",
    healing: [
      { phase: "Inflammation and protection", startDay: 0, endDay: 14, description: "Pain and swelling settle; a sling for comfort for a few days to 2 weeks and early pain-free movement (clinical convention; the trials used a sling with exercise-based rehabilitation [r2])." },
      { phase: "Proliferation and range of motion", startDay: 5, endDay: 42, description: "Active motion and scapular control are restored; collagen is laid down but is still weak." },
      { phase: "Remodelling and strengthening", startDay: 42, endDay: 365, description: "Progressive strengthening of trapezius, deltoid and the scapular muscles; collagen remodels over months, and a visible bump can persist [r6]." }
    ],
    milestones: [
      { label: "Sling weaned (comfort)", day: 14, note: "Typical for grades I–III; follow clinician advice" },
      { label: "Function better with non-operative care than surgery at 6 weeks", day: 42, note: "Low-quality evidence [r2]" },
      { label: "Non-operative better than surgery at 3 months, similar from 6 months", day: 90, note: "Constant score, SSV and QuickDASH in a randomised trial of grade III and V injuries [r7]" },
      { label: "Return to non-contact training", day: 42, note: "Clinical convention for grades I–II, before contact; longer for III" },
      { label: "Return to contact sport (grade III)", day: 120, note: "Criteria-based; commonly about 3–4 months" }
    ],
    returnToSport: "Criteria-based, not time-based. Commonly 2–6 weeks for grade I, 6–12 weeks for grade II and about 3–4 months for grade III before contact or collision sport (clinical conventions); after surgery, follow the surgeon's protocol. Return to pre-injury performance can take longer than return to sport [r9]."
  },

  clinicalPresentation: {
    symptoms: [
      "Pain over the top of the shoulder after a fall or blow, worse with lifting the arm and with reaching across the body",
      "A visible bump or step at the end of the collarbone in higher grades",
      "Pain on carrying loads and on lying on the injured side",
      "Neck and trapezius pain with guarding and a drooped shoulder",
      "Weakness from pain with overhead or pushing activities",
      "Rarely, numbness or tingling in the arm (brachial plexus traction)"
    ],
    signs: [
      "Tenderness and swelling over the AC joint (more extensive bruising in higher grades)",
      "Prominent distal clavicle with a step deformity and a drooping shoulder (grade III and above)",
      "Pain on cross-body adduction and on overhead elevation",
      "Piano-key sign: the distal clavicle springs back after pressure (unstable injuries)",
      "Clavicular override on cross-body adduction in the IIIB subtype and horizontal instability [r4,r5]",
      "Altered scapular position or dyskinesis, which is therapy-resistant in IIIB [r4]"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: direct fall or blow onto the point of the shoulder, collision or bicycle fall, and the energy involved",
      "Location of pain (top of the shoulder, AC joint) and pain with cross-body or overhead movements",
      "Previous AC or shoulder injury, hand dominance, sport, position and work demands",
      "Neurological symptoms, neck pain, chest pain, breathlessness and other injuries from high-energy trauma",
      "Goals and expectations about cosmesis and return to contact sport"
    ],
    observation: [
      "Drooping shoulder, step deformity and prominence of the distal clavicle compared with the other side",
      "Bruising and swelling over the AC joint; skin tenting or abrasion over the distal clavicle",
      "Scapular position and movement during elevation",
      "Arm posture, with the arm guarded against the trunk"
    ],
    palpation: [
      "AC joint line and distal clavicle (tenderness, step, mobility)",
      "Coracoclavicular interval and coracoid process",
      "The full clavicle and the sternoclavicular joint, to exclude fracture or SC injury",
      "Acromion and proximal humerus"
    ],
    rangeOfMotion: [
      "Active and passive shoulder elevation: pain typically increases above 90° of elevation as the clavicle rotates",
      "Horizontal adduction (cross-body) reproduces AC pain",
      "Cervical range of motion to exclude neck-referred pain"
    ],
    strength: [
      "Resisted elevation and horizontal adduction: pain-limited initially",
      "Scapular control and trapezius strength (shrug, scapular retraction)",
      "Rotator cuff strength to exclude concurrent cuff injury"
    ],
    neuro: [
      "Brachial plexus screen: myotomes, dermatomes and reflexes of the upper limb",
      "Axillary nerve: deltoid contraction and lateral shoulder sensation",
      "Distal pulses and capillary refill after significant trauma",
      "Cervical spine screen after high-energy falls"
    ],
    functional: [
      "Dressing, reaching across the body and overhead",
      "Carrying and pushing tasks; push-up tolerance",
      "Sleep position tolerance",
      "Sport-specific tasks such as tackling, throwing and falling"
    ],
    specialTests: [
      { name: "Cross-body adduction test with override", purpose: "AC joint pain and horizontal instability", procedure: "Elevate the arm to 90° and horizontally adduct it across the chest while observing the distal clavicle, or assess the clinical override of the clavicle on the acromion.", positive: "Pain at the AC joint and clinical override of the clavicle indicate horizontal instability. A consensus panel agreed (93%) on clinical override testing during the cross-body test, but accuracy figures were not established.", refs: ["r5"] },
      { name: "Piano-key sign", purpose: "Vertical instability of the distal clavicle", procedure: "With the patient seated and the arm supported, press down on the distal clavicle and observe it spring back.", positive: "The distal clavicle depresses and springs back up, indicating coracoclavicular disruption. Diagnostic accuracy was not established in the sources reviewed.", refs: [] },
      { name: "Bilateral comparison of the distal clavicle height and the scapular position", purpose: "To grade vertical displacement and scapular dysfunction", procedure: "Compare both shoulders in standing from the front and behind, at rest and during elevation.", positive: "An elevated distal clavicle or scapular dyskinesis that does not correct with therapy suggests a IIIB injury [r4].", refs: ["r4"] }
    ],
    clinicalRules: [
      { name: "ISAKOS modification of Rockwood III", description: "IIIA is a stable joint without clavicular override on a cross-body adduction view and without significant scapular dysfunction; IIIB is unstable with therapy-resistant scapular dysfunction and an overriding clavicle [r4]. The ISAKOS committee proposed it to enhance the clinical approach to these injuries; which IIIB injuries benefit from surgery has not been established." },
      { name: "Acute versus chronic", description: "The consensus line between acute and chronic cases is 3 weeks [r5]." },
      { name: "Always exclude an associated injury", description: "Examine the whole clavicle, sternoclavicular joint, coracoid, ribs and neurovascular status after high-energy falls; an apparent AC injury can coexist with a distal clavicle or coracoid fracture." }
    ],
    outcomeMeasures: [
      { name: "Constant–Murley score", use: "Primary outcome in the hook plate versus physiotherapy trial [r7]" },
      { name: "Subjective Shoulder Value (SSV) and QuickDASH", use: "Patient-reported function in randomised trials [r7,r13]" },
      { name: "American Shoulder and Elbow Surgeons (ASES) score", use: "Used in the sling versus brace trial [r13]" },
      { name: "Disabilities of the Arm, Shoulder and Hand (DASH) questionnaire", use: "Function at one year in the Cochrane meta-analysis [r2]" },
      { name: "Coracoclavicular index (CC distance ratio)", use: "Vertical displacement on bilateral AP radiographs [r13]" }
    ],
    imaging: [
      { modality: "Plain radiographs: true AP (or bilateral Zanca) view", indication: "All suspected AC injuries to grade the injury and exclude fracture", findings: "AC joint widening, distal clavicle elevation and coracoclavicular distance compared with the other side; a true AP or bilateral Zanca view is sufficient for diagnosis [r5]; the CC index was calculated from bilateral non-weighted AP radiographs in a trial [r13]" },
      { modality: "Axillary view", indication: "Suspected posterior displacement (grade IV)", findings: "Posterior displacement of the clavicle relative to the acromion (clinical convention)" },
      { modality: "Cross-body adduction view or clinical override", indication: "To distinguish IIIA from IIIB and detect horizontal instability", findings: "Overriding of the clavicle on the cross-body adduction view indicates IIIB [r4,r5]" },
      { modality: "Ultrasound or MRI", indication: "Associated injuries (cuff, labrum, coracoid) or an unclear diagnosis", findings: "Ligament disruption and associated lesions (not routine; clinical convention)" }
    ]
  },

  differentials: [
    { name: "Clavicle fracture", id: "clavicle-fracture", distinguishing: "Bony tenderness and deformity along the shaft or lateral end, with the fracture visible on radiograph; a lateral clavicle fracture can mimic an AC injury." },
    { name: "Sternoclavicular joint injury", id: "sc-joint-injury", distinguishing: "Pain and swelling at the medial end of the clavicle, not the point of the shoulder; posterior displacement is an emergency." },
    { name: "Anterior shoulder dislocation", id: "anterior-shoulder-dislocation", distinguishing: "Loss of the round contour of the shoulder with fixed external rotation and pain in the glenohumeral joint." },
    { name: "Proximal humerus fracture", id: "proximal-humerus-fracture", distinguishing: "Extensive bruising, proximal arm pain and crepitus; confirmed on radiograph." },
    { name: "Traumatic rotator cuff tear", id: "traumatic-rotator-cuff-tear", distinguishing: "Sudden weakness and lag signs after a fall, with pain over the lateral shoulder rather than the AC joint." },
    { name: "Scapular fracture (acromion or coracoid)", distinguishing: "Bony tenderness at the acromion or coracoid, sometimes with a normal-looking AP radiograph; needs further imaging." },
    { name: "Distal clavicular osteolysis or AC joint osteoarthritis", distinguishing: "Gradual onset in weightlifters or older adults, with AC joint tenderness without a clear injury." },
    { name: "Cervical radiculopathy", id: "cervical-radiculopathy", distinguishing: "Neck-related pain, neck movements that reproduce symptoms and dermatomal signs, without AC joint tenderness." }
  ],
  redFlags: [
    "Skin tenting over the distal clavicle, an open wound or threatened skin: urgent orthopaedic review, since high-grade injuries can compromise the skin.",
    "Neurovascular deficit (a cold, pale or pulseless hand, new numbness, brachial plexus weakness): emergency department assessment.",
    "Posterior displacement of the clavicle (grade IV) or a clavicle displaced inferiorly (grade VI): urgent orthopaedic referral.",
    "Chest pain, breathlessness, a thoracic injury or rib fractures after a high-energy fall: emergency department assessment for pneumothorax or other injury.",
    "High-energy mechanism with neck pain or head injury: protect the cervical spine and refer to the emergency department.",
    "Posterior sternoclavicular displacement or signs of airway or vascular compromise (see SC joint injury): emergency.",
    "Persistent instability with therapy-resistant scapular dysfunction (the IIIB-type picture [r4]) after about 3 months of rehabilitation (clinical convention): refer to an orthopaedic shoulder specialist.",
    "Fever, a hot swollen joint or wound drainage after surgery: infection; same-day review."
  ],

  management: {
    principles: "Grade the injury, exclude associated injuries and start with a supervised non-operative program for grades I to III, with early return of movement and progressive strengthening. Grades I and II respond favourably to conservative care, and grades IV to VI often need surgical reconstruction [r1,r3]. Grade III is the contested area. Randomised trials and meta-analyses found no clear functional advantage of surgery at one to two years, a faster early recovery with non-operative care, and more complications with surgery, mostly with older devices [r2,r6,r7]; yet 18% of the non-operative group in one trial needed surgery within 19 months [r7], a fragility analysis suggests the evidence is less certain than it appears [r8], and surgery maintained anatomical reduction better [r6]. Decisions should be shared and based on grade (including IIIA versus IIIB [r4]), scapular function, occupation or sport, and patient priorities (function versus the visible bump). Acute and chronic cases are separated at 3 weeks, and chronic cases may need biological reconstruction [r5].",
    medical: [
      {
        name: "Sling for comfort and analgesia",
        description: "In the trials, non-operative groups used a sling or similar device, with exercise-based rehabilitation [r2]. In a randomised trial of 35 patients with grade III injuries, a brace and a sling gave similar results (Constant score at 12 weeks 81 versus 82; ASES 83 versus 82), with no difference in radiological coracoclavicular index [r13]. Use a sling for comfort for days to about 2 weeks only, with early pain-free movement, plus paracetamol or NSAIDs as needed (clinical convention; no trial compared a sling with no sling).",
        evidence: "expert-opinion", recommendation: "consider", refs: ["r2", "r13"]
      },
      {
        name: "Initial non-operative management for grades I and II",
        description: "Grade I and II separations respond favourably to conservative management [r1]. There is consensus that grades I–III are managed conservatively, although no randomised trials of conservative treatment for grades I–III were found in one review and little evidence defines what conservative care should contain [r3].",
        evidence: "expert-opinion", recommendation: "recommended", refs: ["r1", "r3"]
      },
      {
        name: "Initial non-operative management for grade III",
        description: "A Cochrane review found low-quality evidence that surgery gave no additional benefit in function, return to activities or quality of life at one year, and that function was better at six weeks with conservative care [r2]. A meta-analysis of 10 studies found no significant differences in pain or function scores [r6], and a randomised trial found no difference in the Constant score at 24 months (88 versus 91 for grade III) [r7]. Against this, 18% of non-operative patients in that trial had surgery within 19 months [r7], a systematic review reported that persistence of pain seemed less frequent after surgery [r12], and a fragility analysis found the non-inferiority conclusion fragile [r8].",
        evidence: "limited", recommendation: "consider", refs: ["r2", "r6", "r7", "r8", "r12"]
      },
      {
        name: "Surgical stabilisation for grade III (selected patients)",
        description: "Surgery is a reasonable option for IIIB injuries (therapy-resistant scapular dysfunction and clavicular override [r4]), for people who remain symptomatic after rehabilitation, and for heavy overhead or manual workers (clinical judgement; no source reviewed here tested surgery by subtype). The recurrence rate after surgery was 14% in a systematic review [r12], and adverse events were more frequent (45 of 168 versus 16 of 174), mostly with older devices such as K-wires and hook plates [r2]. In acute cases, the consensus favoured arthroscopically assisted anatomic reconstruction with a suspensory device, without biological augmentation (86.2% and 82.8% agreement) [r5].",
        evidence: "conflicting", recommendation: "consider", refs: ["r2", "r4", "r5", "r12"]
      },
      {
        name: "Surgical reconstruction for grades IV to VI",
        description: "Grades IV to VI often require surgical reconstruction [r1,r3]. The evidence is mostly consensus and observational: few randomised trials included grade IV or V injuries [r8], and one randomised trial in grade V found no difference between hook plate surgery and non-operative treatment at 24 months [r7]. Refer early, particularly for posterior displacement, skin compromise or neurovascular signs.",
        evidence: "expert-opinion", recommendation: "consider", refs: ["r1", "r3", "r7", "r8"]
      },
      {
        name: "Chronic AC instability (more than 3 weeks): biological reconstruction",
        description: "For chronic cases, the ESSKA consensus suggested biological reconstruction of the coracoclavicular and AC ligaments with a tendon graft [r5]. Consensus (Delphi) evidence only.",
        evidence: "expert-opinion", recommendation: "consider", refs: ["r5"]
      },
      {
        name: "Routine hook plate fixation of acute grade III or V injuries",
        description: "A randomised trial of 124 patients concluded that it did not support surgery with a hook plate in acute grade III or V dislocations, because function was no better than with non-operative treatment at 24 months [r7]. The Cochrane review noted more hardware complications with older devices [r2].",
        evidence: "limited", recommendation: "not-recommended", refs: ["r2", "r7"]
      }
    ],
    physio: [
      {
        name: "Supervised progressive rehabilitation (range of motion, scapular control, strengthening)",
        description: "Both groups in the trials had exercise-based rehabilitation [r2], and in the hook plate trial all patients followed the same standardised outpatient program, with function restored at 24 months [r7]. A review found no randomised trials of conservative treatment for grades I–III and developed a best-practice guideline to guide care until trials are available [r3]. Dosages and progressions are expert opinion.",
        evidence: "expert-opinion", recommendation: "recommended", refs: ["r2", "r3", "r7"]
      },
      {
        name: "Training of the dynamic stabilisers (trapezius, deltoid, scapular muscles)",
        description: "The trapezius, deltoid and deltotrapezial fascia dynamically stabilise the AC joint [r11], and therapy-resistant scapular dysfunction is a defining feature of IIIB injuries [r4], so rehabilitation targets scapular control and trapezius and deltoid strength. This is based on anatomy and expert opinion.",
        evidence: "expert-opinion", recommendation: "recommended", refs: ["r4", "r11"]
      },
      {
        name: "Education about the visible bump, expected course and warning signs",
        description: "Explain that function usually returns whether or not the clavicle returns to its original position, that a visible bump may persist, and that cosmetic dissatisfaction was uncertain in the evidence [r2].",
        evidence: "expert-opinion", recommendation: "recommended", refs: ["r2"]
      },
      {
        name: "Brace or strapping to hold the clavicle down",
        description: "In a randomised trial of grade III injuries, a brace that applied a reduction force to the distal clavicle gave no better clinical or radiological outcomes than a sling [r13]. It is not necessary and has a small evidence base (one trial of 35 patients, 12 weeks).",
        evidence: "very-limited", recommendation: "not-recommended", refs: ["r13"]
      },
      {
        name: "Prolonged immobilisation and forced return to contact before function is restored",
        description: "Early recovery was better with non-operative care than with surgery [r2,r7]. Prolonged immobilisation delaying recovery, and early return to collision sport risking re-injury, are clinical reasoning, not trial findings.",
        evidence: "expert-opinion", recommendation: "not-recommended", refs: ["r2", "r7"]
      }
    ],
    education: [
      "An AC joint injury is a ligament sprain or tear at the top of the shoulder. The grade tells us how many ligaments are torn.",
      "Most people regain good shoulder function without surgery, even with a visible bump, and early movement helps recovery.",
      "A small number of people have lingering pain or weakness and may be offered surgery; we will review progress at about 3 months.",
      "Avoid direct loading, falls and contact until your strength and shoulder control are back, and return to sport is criteria-based.",
      "Seek urgent advice for numbness, a cold or pale hand, a worsening bump with tight skin, or chest symptoms."
    ]
  },

  rehab: {
    overview: "Criteria-based and graded by injury type. The program below is for non-operative care or for rehabilitation after surgery once the surgeon allows it. Because no randomised trials of conservative treatment for grades I to III were found in one review [r3], the dosages are clinical conventions, not trial-derived prescriptions. After surgery, follow the surgeon's protocol, which restricts movement and loading for longer.",
    stages: [
      {
        name: "Protect and settle",
        timeframe: "Weeks 0–2 (grades I–II shorter; grade III longer)",
        goals: ["Control pain and swelling", "Maintain elbow, wrist and hand function", "Restore pain-free shoulder movement", "Educate about the injury and expectations"],
        precautions: ["Avoid direct pressure on the AC joint, lifting loads away from the body and cross-body forced adduction", "No contact or falls", "Sling for comfort only, weaned over days to about 2 weeks", "Seek review for numbness, skin tightness or a worsening deformity"],
        exercises: [
          { name: "Pendulum swings", dosage: "3 × 30–60 s, 3 times daily", cues: "Let the arm hang and swing from the trunk", figure: { pose: "ex-pendulum", view: "lateral" } },
          { name: "Elbow, wrist and hand range of motion and grip", dosage: "3 × 15, hourly while awake", cues: "Keep the shoulder relaxed", figure: { pose: "ex-grip", view: "lateral" } },
          { name: "Supported assisted elevation (supine or with the other hand)", dosage: "2 × 10, 2–3 times daily, to the pain-free range", cues: "Stop at the first firm resistance; do not push into pain", figure: { pose: "ex-shoulder-flexion", view: "lateral" } },
          { name: "Scapular setting", dosage: "10 × 5 s, 3–4 times daily", cues: "Draw the shoulder blades back and down; avoid a shrug" }
        ],
        progressionCriteria: ["Resting pain ≤ 3/10", "Pain-free active elevation to at least 90°", "Sling no longer needed for comfort"]
      },
      {
        name: "Restore range and scapular control",
        timeframe: "Weeks 2–6",
        goals: ["Full pain-free active elevation", "Normalise scapulohumeral rhythm", "Begin isometric and low-load scapular strengthening"],
        precautions: ["Avoid cross-body adduction against resistance and heavy pushing", "Pain ≤ 3–4/10 during exercise, settling within 24 hours (clinical convention)"],
        exercises: [
          { name: "Wall slide", dosage: "3 × 8–10, 2 times daily", cues: "Keep the forearms on the wall and the shoulder blade moving", figure: { pose: "ex-wall-slide", view: "lateral", props: ["wall"] } },
          { name: "Active elevation in the scapular plane", dosage: "2 × 10, 2 times daily, no load", cues: "Thumb up, raise to full range if pain-free", figure: { pose: "ex-scaption", view: "lateral" } },
          { name: "Isometric external rotation at the side", dosage: "5 × 10–20 s at about 30–50% effort, daily", cues: "Elbow bent and tucked, press into a wall", figure: { pose: "ex-shoulder-er-band", view: "lateral", props: ["wall"] } },
          { name: "Light row (band)", dosage: "3 × 10–12, 3 times per week", cues: "Squeeze the shoulder blades back and down", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } }
        ],
        progressionCriteria: ["Full or near-full active elevation without hitching", "Pain ≤ 2/10 with daily tasks", "No worsening of the clavicle prominence or instability symptoms"]
      },
      {
        name: "Strengthen the dynamic stabilisers",
        timeframe: "Weeks 6–12",
        goals: ["Build trapezius, deltoid, rotator cuff and scapular strength", "Restore pushing and carrying capacity", "Normalise scapular position under load"],
        precautions: ["Introduce push-ups and overhead loading gradually", "Delay direct impact and cross-body loading until strength and control are good"],
        exercises: [
          { name: "Scaption raise", dosage: "3 × 10–12 with a light dumbbell, 3 times per week", cues: "No shrug, control the lowering", figure: { pose: "ex-scaption", view: "lateral", props: ["dumbbell"] } },
          { name: "Row progression (band or dumbbell)", dosage: "3–4 × 8–12, 3 times per week", cues: "Pause at the end of the pull", figure: { pose: "ex-row", view: "lateral", props: ["resistance-band"] } },
          { name: "Wall or incline push-up plus", dosage: "3 × 8–12, 3 times per week", cues: "Push through the hands and protract at the top", figure: { pose: "ex-press-up", view: "lateral", props: ["wall"] } },
          { name: "Band external rotation at the side", dosage: "3 × 10–15, 3 times per week", cues: "Keep the shoulder blade set", figure: { pose: "ex-shoulder-er-band", view: "lateral", props: ["resistance-band"] } },
          { name: "Prone Y raise", dosage: "3 × 10–12, 2–3 times per week", cues: "Lift with the lower trapezius, not the neck", figure: { pose: "ex-prone-y", view: "lateral", props: ["bench"] } }
        ],
        progressionCriteria: ["Strength about 80% or more of the other side (dynamometry)", "Pain ≤ 2/10 with push-ups and carrying", "Scapular control maintained under load"]
      },
      {
        name: "Return to sport and work",
        timeframe: "Months 3–6 (earlier for grades I–II)",
        goals: ["Restore full strength and endurance", "Prepare for contact, falls and overhead tasks", "Return to sport with criteria met"],
        precautions: ["Contact or collision only when criteria are met", "Consider protective padding and falling technique for contact sport (unproven benefit)"],
        exercises: [
          { name: "Overhead press", dosage: "3–4 × 6–10 at 7–8/10 effort, 2–3 times per week", cues: "Press in the scapular plane, control the lowering", figure: { pose: "ex-overhead-press", view: "lateral", props: ["dumbbell"] } },
          { name: "Push-up progression", dosage: "3 × 8–15, 2–3 times per week", cues: "Straight trunk, protract at the top", figure: { pose: "ex-press-up", view: "lateral", props: ["mat"] } },
          { name: "Farmer or suitcase carry", dosage: "3–4 × 20–40 m, 2 times per week", cues: "Tall posture with the shoulder blades set", figure: { pose: "ex-farmer-carry", view: "lateral", props: ["dumbbell"] } },
          { name: "Sport-specific drills including controlled contact and falling progressions", dosage: "Start at about 25–30% of normal volume and build over 4–8 weeks (clinical convention)", cues: "Quality first, then intensity, then contact", figure: { pose: "serve-trophy", view: "anterior" } }
        ],
        progressionCriteria: ["Passes the strength, range and function criteria (see return to sport)", "Completes sport simulation including contact drills at full intensity with pain ≤ 2/10", "Clearance from the clinician or surgeon"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No resting or night pain, and pain ≤ 2/10 with sport tasks",
      "Full pain-free active range of motion equal to the other side",
      "Strength about 90% or more of the other side for elevation, external rotation and horizontal adduction (clinical convention)",
      "Normal scapular control under load, with no therapy-resistant scapular dysfunction [r4]",
      "Pain-free tolerance of push-ups, carrying and overhead loading",
      "Completes sport-specific drills and controlled contact progression without symptoms",
      "Time: commonly 2–6 weeks (grade I), 6–12 weeks (grade II) and about 3–4 months (grade III) before contact sport (clinical conventions); after surgery, the surgeon's protocol"
    ],
    tests: [
      "Hand-held dynamometry for elevation, external rotation and horizontal adduction compared with the other side",
      "Closed Kinetic Chain Upper Extremity Stability Test",
      "Push-up and carry endurance",
      "Scapular dyskinesis observation during loaded elevation",
      "Constant score, SSV or QuickDASH at baseline and return [r7]"
    ]
  },

  prognosis: "Most people regain good function. In the hook plate trial, patients regained 97% of the Constant score of the uninjured shoulder at 24 months, and 86% rated the result as excellent or good [r7]. In the Cochrane review, return to former activities (sport or work) was similar after surgery and conservative care (57 of 67 versus 62 of 70), and treatment failure was similar (14 of 168 versus 15 of 174), although the evidence was low to very low quality [r2]. Persistent symptoms, mainly discomfort, were the main reason for failure of conservative care, whereas implant complications dominated failures after surgery [r2]. The meta-analysis of type III dislocations found more coracoclavicular ligament ossification and lateral clavicle osteolysis after surgery but better maintenance of reduction [r6], and a systematic review found a 14% recurrence rate after surgery [r12]. Return to the same level of performance is not guaranteed: in a small subgroup of elite cyclists with AC joint separations, only 28.6% returned fully to pre-injury performance, which emphasises the difference between return to sport and return to performance, although the figure comes from a retrospective questionnaire in one sport [r9]. Long-term osteoarthritis rates were not clearly different between surgical and conservative care in a systematic review [r12].",
  prevention: [
    "No intervention has been shown to prevent AC joint injury; evidence for protective padding is limited",
    "Teach falling technique in contact sport, cycling and snow sports (reasonable principle; limited evidence)",
    "Maintain shoulder girdle strength, particularly the trapezius, deltoid and scapular stabilisers, which dynamically support the joint [r11]",
    "After injury, restore strength and scapular control fully before contact to reduce the risk of re-injury (clinical reasoning)",
    "Wear helmets and appropriate protective equipment in cycling and contact sport, which may reduce overall injury severity"
  ],
  clinicalPearls: [
    "Grade III is not one entity. The ISAKOS IIIA/IIIB split uses clavicular override on a cross-body adduction view and therapy-resistant scapular dysfunction to separate stable from unstable injuries [r4,r5]; whether the unstable subtype benefits from surgery is not yet established.",
    "For most grade I to III injuries, start with supervised rehabilitation: trials found no functional advantage of surgery at one to two years, a faster early recovery without it, and more adverse events with surgery [r2,r6,r7].",
    "Be honest about the uncertainty: 18% of non-operative patients in one trial had surgery within 19 months [r7], and a fragility analysis found the non-inferiority finding statistically fragile [r8].",
    "Do not promise a normal-looking shoulder. A prominent distal clavicle often persists, and cosmetic dissatisfaction was uncertain in the evidence [r2].",
    "Train the dynamic stabilisers. Trapezius, deltoid and scapular control compensate for ligament laxity, so progress strength before contact [r11].",
    "Always check the rest of the shoulder girdle after a fall on the shoulder: clavicle, SC joint, coracoid, ribs and neurovascular status."
  ],
  related: ["clavicle-fracture", "sc-joint-injury", "anterior-shoulder-dislocation", "proximal-humerus-fracture", "traumatic-rotator-cuff-tear"],

  references: [
    { id: "r1", citation: "Cote MP, Wojcik KE, Gomlinski G, et al. Rehabilitation of acromioclavicular joint separations: operative and nonoperative considerations. Clin Sports Med. 2010;29(2):213-28.", pmid: "20226315", doi: "10.1016/j.csm.2009.12.002", type: "narrative-review", year: 2010 },
    { id: "r2", citation: "Tamaoki MJ, Lenza M, Matsunaga FT, et al. Surgical versus conservative interventions for treating acromioclavicular dislocation of the shoulder in adults. Cochrane Database Syst Rev. 2019;10(10):CD007429.", pmid: "31604007", doi: "10.1002/14651858.CD007429.pub3", type: "systematic-review", year: 2019 },
    { id: "r3", citation: "Reid D, Polson K, Johnson L. Acromioclavicular joint separations grades I-III: a review of the literature and development of best practice guidelines. Sports Med. 2012;42(8):681-96.", pmid: "22784232", doi: "10.2165/11633460-000000000-00000", type: "narrative-review", year: 2012 },
    { id: "r4", citation: "Beitzel K, Mazzocca AD, Bak K, et al. ISAKOS upper extremity committee consensus statement on the need for diversification of the Rockwood classification for acromioclavicular joint injuries. Arthroscopy. 2014;30(2):271-8.", pmid: "24485119", doi: "10.1016/j.arthro.2013.11.005", type: "consensus-statement", year: 2014 },
    { id: "r5", citation: "Rosso C, Martetschläger F, Saccomanno MF, et al. High degree of consensus achieved regarding diagnosis and treatment of acromioclavicular joint instability among ESA-ESSKA members. Knee Surg Sports Traumatol Arthrosc. 2021;29(7):2325-32.", pmid: "32980887", doi: "10.1007/s00167-020-06286-w", type: "consensus-statement", year: 2021 },
    { id: "r6", citation: "Tang G, Zhang Y, Liu Y, et al. Comparison of surgical and conservative treatment of Rockwood type-III acromioclavicular dislocation: a meta-analysis. Medicine (Baltimore). 2018;97(4):e9690.", pmid: "29369191", doi: "10.1097/MD.0000000000009690", type: "meta-analysis", year: 2018 },
    { id: "r7", citation: "Boström Windhamre H, von Heideken J, Une-Larsson V, et al. No difference in clinical outcome at 2-year follow-up in patients with type III and V acromioclavicular joint dislocation treated with hook plate or physiotherapy: a randomized controlled trial. J Shoulder Elbow Surg. 2022;31(6):1122-36.", pmid: "35007749", doi: "10.1016/j.jse.2021.12.003", type: "rct", year: 2022 },
    { id: "r8", citation: "Althoff AD, Dave U, Cervantes JE, et al. Examining the statistical fragility of randomized trials on operative versus nonoperative treatment of acromioclavicular joint separation using the reverse continuous fragility index. Orthopedics. 2026;49(4):e269-74.", pmid: "42412074", doi: "10.3928/01477447-20260611-01", type: "systematic-review", year: 2026 },
    { id: "r9", citation: "Lambert C, Lambert M, Galandi M, et al. Severe injuries in competitive cycling during an Olympic cycle: injury patterns, time loss, and return-to-performance outcomes. BMC Sports Sci Med Rehabil. 2026;18(1).", pmid: "42983465", doi: "10.1186/s13102-026-02201-x", type: "cohort", year: 2026 },
    { id: "r10", citation: "Flores C, Celik H, Hoenecke H, et al. Subject-specific computational modeling of acromioclavicular and coracoclavicular ligaments. J Shoulder Elbow Surg. 2023;32(3):526-32.", pmid: "36243298", doi: "10.1016/j.jse.2022.09.004", type: "biomechanical", year: 2023 },
    { id: "r11", citation: "Perry NPJ, Omonullaeva NK, Bacevich BM, et al. Acromioclavicular joint anatomy and biomechanics: the significance of posterior rotational and translational stability. Clin Sports Med. 2023;42(4):557-71.", pmid: "37716721", doi: "10.1016/j.csm.2023.05.002", type: "narrative-review", year: 2023 },
    { id: "r12", citation: "Longo UG, Ciuffreda M, Rizzello G, et al. Surgical versus conservative management of type III acromioclavicular dislocation: a systematic review. Br Med Bull. 2017;122(1):31-49.", pmid: "28334148", doi: "10.1093/bmb/ldx003", type: "systematic-review", year: 2017 },
    { id: "r13", citation: "Finsterwald M, Dao Trong ML, Hollo D, et al. Conservative treatment of Rockwood type III acromioclavicular joint separation: a randomized controlled trial sling vs. brace. JSES Int. 2023;7(4):527-31.", pmid: "37426936", doi: "10.1016/j.jseint.2023.02.017", type: "rct", year: 2023 }
  ],

  animation: {
    title: "How an AC joint injury happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "anterior", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }],
        keyframes: [
          { t: 0, pose: "run-midstance", root: { x: -80 } },
          { t: 1.2, pose: "run-contact", root: { x: -35 } },
          { t: 2.3, pose: "fall-sideways", joints: { shoulderR: 15, trunk: 18 }, root: { x: 5 }, ease: "in" },
          { t: 3.4, pose: "fall-sideways", root: { x: 12 } },
          { t: 5.2, pose: "fall-sideways", root: { x: 14 } }
        ],
        forces: [
          { t: [2.0, 3.6], at: "shoulderR", dir: "down", label: "Fall onto the point of the shoulder", size: "m" }
        ],
        highlights: [{ t: [2.2, 6], at: "shoulderR" }],
        impacts: [{ t: 2.6, at: "shoulderR" }],
        slowmo: [{ t: [2.0, 3.1], rate: 0.3 }],
        captions: [
          { t: 0, text: "An athlete is running in a match with the arm held by the side." },
          { t: 1.2, text: "A collision knocks the athlete sideways, and the body begins to fall." },
          { t: 2.3, text: "The athlete lands directly on the point of the right shoulder, with the arm adducted." },
          { t: 3.4, text: "The acromion is driven down, and the shoulder is immediately painful over the AC joint." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "shoulderR",
        captions: [{ t: 0, text: "Zooming into the right shoulder, viewed from the front." }]
      },
      {
        type: "closeup", label: "In the shoulder", duration: 10, scene: "shoulder-girdle",
        actions: [
          { t: 0, do: "highlight", target: "acLigament" },
          { t: 0.3, do: "label", target: "acLigament", text: "AC ligaments" },
          { t: 0.8, do: "label", target: "conoidLigament", text: "Conoid and trapezoid ligaments" },
          { t: 1.4, do: "arrow", at: "shoulderTip", dir: "down", label: "Fall onto the point of the shoulder", size: "m" },
          { t: 2.2, do: "stretch", target: "acLigament", amount: 0.5, dur: 1.0 },
          { t: 3.0, do: "tear", target: "acLigament", grade: 3, at: 0.5 },
          { t: 3.0, do: "impact", at: "acJoint" },
          { t: 3.6, do: "label", target: "acLigament", text: "AC ligaments torn" },
          { t: 4.4, do: "stretch", target: "conoidLigament", amount: 0.4, dur: 1.0 },
          { t: 4.4, do: "stretch", target: "trapezoidLigament", amount: 0.4, dur: 1.0 },
          { t: 5.4, do: "tear", target: "conoidLigament", grade: 3, at: 0.5 },
          { t: 5.4, do: "tear", target: "trapezoidLigament", grade: 3, at: 0.5 },
          { t: 5.6, do: "rotate", target: "clavicle", deg: 8, dur: 1.2 },
          { t: 6.2, do: "label", target: "clavicle", text: "Clavicle rides up: grade III" },
          { t: 7.4, do: "pain", at: "acJoint" },
          { t: 8.4, do: "camera", at: "acJoint", zoom: 1.7, dur: 1 }
        ],
        captions: [
          { t: 0, text: "The AC ligaments join the acromion to the clavicle; the CC ligaments hang the scapula from it." },
          { t: 1.4, text: "A blow to the point of the shoulder drives the acromion downwards." },
          { t: 2.2, text: "The AC ligaments stretch and then tear: a grade I or II injury." },
          { t: 4.4, text: "If the force continues, the conoid and trapezoid ligaments stretch and rupture." },
          { t: 5.6, text: "The scapula drops away from the clavicle, so the clavicle looks elevated: a grade III injury." },
          { t: 7.4, text: "The joint is painful and unstable, and the dynamic stabilisers must take over." }
        ]
      },
      {
        type: "micro", label: "Ligament healing", duration: 9, tissue: "ligament",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "loaded" }, { t: 1.8, stage: "overload" }, { t: 2.6, stage: "failure" },
          { t: 3.5, stage: "haemorrhage" }, { t: 4.7, stage: "inflammation" }, { t: 6.0, stage: "proliferation" }, { t: 7.5, stage: "remodelling" }
        ],
        timeLabels: [{ t: 4.7, text: "Days 0–5" }, { t: 6.0, text: "Days 5–42" }, { t: 7.5, text: "Week 6 to 12+ months" }],
        captions: [
          { t: 0, text: "Healthy ligament: aligned, crimped type I collagen with a few fibroblasts." },
          { t: 1.0, text: "Under load the crimp straightens and the fibres stretch." },
          { t: 1.8, text: "Overload: fibres begin to fail as the load exceeds the ligament's capacity." },
          { t: 2.6, text: "Fibres rupture, leaving frayed, separated ends." },
          { t: 3.5, text: "Torn vessels bleed into the gap." },
          { t: 4.7, text: "Inflammation: neutrophils and macrophages clear debris." },
          { t: 6.0, text: "Fibroblasts lay down disorganised collagen across the gap." },
          { t: 7.5, text: "Remodelling is slow and often leaves the ligament elongated, so the clavicle may not return to place." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "UL3" }
};
