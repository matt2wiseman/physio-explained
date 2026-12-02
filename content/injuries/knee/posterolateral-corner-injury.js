export default {
  id: "posterolateral-corner-injury",
  name: "Posterolateral corner (LCL/PLC) injury",
  shortName: "Posterolateral corner injury",
  aka: ["PLC injury", "LCL tear", "fibular collateral ligament tear", "FCL injury", "lateral collateral ligament sprain", "posterolateral rotatory instability", "arcuate complex injury"],
  region: "knee",
  tissues: ["ligament", "tendon", "nerve"],
  onset: "acute",
  mechanismType: ["contact", "non-contact", "collision"],
  populations: ["young adult athletes", "contact-sport athletes", "motor vehicle trauma patients", "males more than females"],
  sports: ["soccer", "rugby", "american football", "australian football", "skiing", "wrestling"],
  urgency: "urgent",
  summary: "Injury to the lateral collateral ligament, popliteus tendon and popliteofibular ligament from a varus, hyperextension or external rotation force. Usually combined with cruciate injury; easily missed.",
  keyFacts: [
    { label: "Key test", value: "Varus stress at 0° and 30°; dial test at 30° and 90°" },
    { label: "Imaging", value: "MRI; varus stress radiographs (about 4 mm extra gapping suggests grade III; cadaver data)" },
    { label: "Incidence", value: "9.1% of acute knee haemarthroses; 87% are combined injuries" },
    { label: "Nerve risk", value: "Common peroneal nerve injury in about one in four operated PLC injuries" },
    { label: "Typical recovery", value: "Grade I–II: 6–12 weeks; grade III reconstruction: 9–12 months" },
    { label: "Mechanism", value: "Blow to the anteromedial knee in extension (hyperextension–varus)" }
  ],
  overview: "The posterolateral corner (PLC) is a group of structures that resist varus, external rotation of the tibia and, with the PCL, posterior translation near extension. Its three key static stabilisers are the fibular (lateral) collateral ligament, the popliteus tendon and the popliteofibular ligament. PLC injuries are uncommon in isolation: in a prospective MRI study of acute knee haemarthroses they made up 9.1% of all injuries and 87% occurred with other ligament injuries, usually the ACL or PCL [r1].\n\nMissing a PLC injury has serious consequences. Untreated grade III injuries leave chronic varus and rotational instability, a varus thrust gait and a high risk of cruciate reconstruction failure, and they heal poorly without surgery [r2,r3]. The physiotherapist's roles are to recognise the injury (dial test, varus stress at 0° and 30°), screen the common peroneal nerve and vascular status, refer grade III and combined injuries early, and lead protected rehabilitation after reconstruction [r3].",

  epidemiology: {
    text: "Of 331 consecutive acute knee injuries with a haemarthrosis, ligament injuries occurred in 56%. Posterolateral injury accounted for 16% of all knee ligament injuries and 9.1% of acute haemarthroses, and only 2.1% of ligament-injured patients had an isolated posterolateral injury [r1]. Injury rates have risen with motor vehicle accidents and sport, and the injury is easily overlooked [r4]. In multiligament knee injuries at a level I trauma centre, the most common pattern (43%) was ACL plus PCL plus PLC disruption [r13].",
    riskFactors: {
      intrinsic: [
        "Male sex and young adult age (typical of high-energy and contact injuries; expert opinion)",
        "Physiological varus alignment (expert opinion; increases load on lateral structures)",
        "Previous cruciate injury or reconstruction"
      ],
      extrinsic: [
        "Contact sports with tackles to the anteromedial knee (standard teaching)",
        "Motor vehicle and motorcycle accidents [r4]",
        "Falls or landings into hyperextension"
      ]
    }
  },

  mechanism: {
    summary: "The classic mechanism is a posterolaterally directed blow to the anteromedial proximal tibia with the knee in or near full extension, which forces hyperextension and varus (standard teaching). Non-contact hyperextension–varus (landing or stepping awkwardly), and forced external rotation of the tibia on a flexed knee, also cause PLC injury. The force opens the lateral compartment in the frontal plane while the tibia rotates externally, and the medial compartment is compressed: an anteromedial femoral condyle bone bruise is a common MRI marker of this mechanism [r6].",
    sequence: [
      "The athlete's right foot is planted with the knee close to full extension.",
      "An opponent's knee, boot or shoulder strikes the anteromedial proximal tibia.",
      "The tibia is driven backward and outward: the knee hyperextends and is forced into varus.",
      "The lateral joint opens; the fibular collateral ligament tightens first, then the popliteus tendon and popliteofibular ligament as the tibia externally rotates.",
      "Lateral structures fail, often from the fibular head (with or without an avulsion fragment) or the femoral popliteus attachment.",
      "With greater force the cruciates (ACL and/or PCL) tear and the common peroneal nerve is stretched around the fibular neck.",
      "The medial femoral condyle and tibia impact anteromedially, causing a bone bruise."
    ],
    variants: [
      { name: "Contact hyperextension–varus", description: "A direct blow to the anteromedial tibia with the knee extended, the most common sporting mechanism (standard teaching)." },
      { name: "Non-contact hyperextension", description: "Landing or kicking into hyperextension with a varus moment; may also tear the ACL." },
      { name: "External rotation on the flexed knee", description: "The tibia is forced into external rotation with the knee bent (e.g. a tackle or fall), loading the popliteus complex and PCL." },
      { name: "High-energy trauma / knee dislocation", description: "Motor vehicle or motorcycle accidents producing combined cruciate and PLC injury, frequently with peroneal nerve injury [r13]." }
    ]
  },

  anatomy: {
    text: "The fibular collateral ligament (FCL, often called the LCL) runs from just proximal and posterior to the lateral femoral epicondyle to the lateral aspect of the fibular head. The popliteus tendon arises anterior and distal to the FCL on the lateral femoral condyle, passes deep to the FCL and becomes the popliteus muscle behind the tibia; the popliteofibular ligament connects the popliteus musculotendinous junction to the fibular styloid. Secondary stabilisers include the lateral capsule, the biceps femoris, the iliotibial band and the lateral gastrocnemius [r2,r3]. The common peroneal nerve runs behind the biceps femoris tendon and winds around the fibular neck, where it is vulnerable to stretch. In cadaver sectioning studies, posterolateral injury increases varus and external rotation most at 30° of flexion; adding a PCL injury increases them at 90° as well, which is the basis of the dial test [r5].",
    structures: [
      { name: "Fibular (lateral) collateral ligament", role: "Primary static restraint to varus opening of the knee [r4]" },
      { name: "Popliteus tendon", role: "Part of the posterolateral corner, which is the primary restraint to external tibial rotation [r4]; also a dynamic internal rotator (standard anatomy teaching)" },
      { name: "Popliteofibular ligament", role: "Static restraint to external rotation and posterior translation, linking popliteus to the fibular styloid (standard anatomy teaching)" },
      { name: "PCL", role: "Works with the PLC to resist posterior translation and external rotation, especially at 90° [r5]" },
      { name: "Biceps femoris and iliotibial band", role: "Dynamic and secondary lateral stabilisers; the biceps tendon guides the common peroneal nerve" },
      { name: "Common peroneal nerve", role: "Supplies ankle dorsiflexors and evertors; stretched in varus injuries around the fibular neck [r8]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Varus and external rotation loads exceed the capacity of the lateral structures in sequence. The FCL often fails from its fibular attachment, sometimes avulsing a fragment of fibular head (an 'arcuate' fracture), while the popliteus tends to fail at its femoral attachment or musculotendinous junction. Partial injuries heal with scar like other extra-articular ligaments. In the one non-operative series, grade II sprains generally did well (grade I was not studied) [r9]. Complete (grade III) PLC injuries heal poorly: the torn ends retract in a mobile region, and non-operative treatment of grade III lateral sprains led to persistent lateral laxity, ACL insufficiency, weakness and post-traumatic osteoarthritis at 8 years [r9]. Complete lesions are therefore usually reconstructed [r2].\n\nThe hyperextension–varus mechanism also compresses the medial compartment, and anteromedial femoral condyle bone bruises were found in 56 of 102 knees with acute grade III PLC injury; 19 had tibial plateau fractures [r6]. Traction on the common peroneal nerve as the lateral side opens produces anything from neuropraxia to complete rupture [r8].",
    structures: [
      { name: "Fibular collateral ligament", effect: "Partial or complete tear, often fibular-sided; may avulse the fibular styloid or head (standard teaching)" },
      { name: "Popliteus tendon and popliteofibular ligament", effect: "Tear at the femoral attachment or musculotendinous junction; causes external rotation laxity (standard teaching)" },
      { name: "Cruciate ligaments", effect: "Concomitant ACL and/or PCL tear in most cases; only about 13% are isolated [r1]" },
      { name: "Medial femoral condyle and tibial plateau", effect: "Anteromedial bone bruises; associated plateau fractures in some knees [r6]" },
      { name: "Common peroneal nerve", effect: "Stretch injury or rupture in about a quarter of operated PLC injuries [r8]" }
    ],
    muscles: [
      { name: "Quadriceps", effect: "Arthrogenic muscle inhibition from effusion and pain produces lag and atrophy [r7]." },
      { name: "Biceps femoris and popliteus", effect: "Guarding early; the biceps may be partially avulsed from the fibular head, and popliteus dysfunction reduces dynamic rotational control." },
      { name: "Ankle dorsiflexors and evertors", effect: "Weak or paralysed if the common peroneal nerve is injured (foot drop) [r8]." }
    ],
    cellular: [
      { phase: "Haemorrhage & inflammation", timing: "0–5 days", description: "Bleeding around the lateral structures and into the joint if the capsule or cruciates are torn; inflammatory cells clear damaged tissue." },
      { phase: "Proliferation", timing: "5 days – 6 weeks", description: "Fibroblasts lay down type III collagen. Partial tears bridge; complete tears with retracted ends often heal elongated or not at all, and after about 3 weeks the torn structures become fibrotic scar, making direct repair difficult [r4]. In multiligament-injured knees, surgery within about 3 weeks gave better outcomes than later surgery [r10]." },
      { phase: "Remodelling", timing: "6 weeks – 12+ months", description: "Scar and grafts gradually align and mature; reconstructed tissue needs protection from varus and external rotation for several months [r3]." }
    ],
    systems: [
      { system: "Nervous system", effect: "Common peroneal nerve stretch or rupture causes foot drop and dorsal foot numbness; about half of complete stretch injuries recover spontaneously, transections do not [r8]. Effusion causes quadriceps inhibition [r7]." },
      { system: "Vascular", effect: "In combined injuries and knee dislocations, the popliteal artery may be injured; vascular assessment is mandatory after high-energy injury [r13]." },
      { system: "Musculoskeletal chain", effect: "Chronic PLC deficiency causes a varus thrust in stance, hyperextension, lateral compartment overload and failure of cruciate grafts if the corner is not addressed [r2]." },
      { system: "Psychological", effect: "Long rehabilitation and uncertain return to sport, especially with nerve injury, affect mood and athletic identity." }
    ]
  },

  grading: {
    system: "Clinical grading of varus/rotational laxity (with varus stress radiographs)",
    grades: [
      { grade: "Grade I", description: "Sprain with pain on varus stress but minimal laxity (roughly 0–5 mm extra lateral opening) and a firm end point.", prognosis: "Non-operative care; good outcome expected" },
      { grade: "Grade II", description: "Partial tear with roughly 6–10 mm extra lateral opening and an end point; dial test may be mildly increased.", prognosis: "Non-operative care usually successful, though some residual laxity is common [r9]" },
      { grade: "Grade III", description: "Complete tear: more than about 10 mm of opening without an end point, increased external rotation. In a cadaver study using clinician-applied varus stress radiographs, about 2.7 mm extra gapping suggests an isolated FCL tear and about 4.0 mm a complete PLC injury [r11].", prognosis: "Poor without surgery; reconstruction usually recommended, typically with cruciate reconstruction [r2,r9]" }
    ]
  },

  timeframes: {
    summary: "Partial injuries heal with scar over 6–12 weeks. Complete and combined injuries need surgery, ideally within about 3 weeks, followed by protected rehabilitation and a return to sport at 9–12 months.",
    healing: [
      { phase: "Haemorrhage & inflammation", startDay: 0, endDay: 5, description: "Bleeding, swelling and pain; nerve and vascular status must be checked" },
      { phase: "Proliferation", startDay: 5, endDay: 42, description: "Scar bridges partial tears; grafts begin to incorporate after surgery" },
      { phase: "Remodelling", startDay: 42, endDay: 365, description: "Scar and graft maturation; protect against varus and external rotation for months" }
    ],
    milestones: [
      { label: "Surgery for grade III / combined injury (ideal window)", day: 21, note: "Multiligament evidence favours surgery within about 3 weeks [r10]; repair is only suggested within 3 weeks [r15]; reconstruction appears more reliable [r10,r14]" },
      { label: "Full weight-bearing (post-reconstruction, typical)", day: 42 },
      { label: "Return to sport, grade I–II (typical)", day: 70 },
      { label: "Start running after reconstruction (typical)", day: 150 },
      { label: "Return to sport after reconstruction (earliest)", day: 270 }
    ],
    returnToSport: "Grade I–II injuries typically return in about 6–12 weeks once varus and rotational stability, strength and function are restored. After PLC reconstruction (usually with cruciate reconstruction), return to sport is rarely before 9–12 months. These are typical clinical ranges; progression is criteria-based."
  },

  clinicalPresentation: {
    symptoms: [
      "Posterolateral knee pain after a blow to the inner front of the knee or a hyperextension injury",
      "Instability with the knee near extension: the knee 'buckles back' or 'gives way' when walking, especially on stairs or turning",
      "Numbness over the top of the foot or difficulty lifting the foot (peroneal nerve injury)",
      "Swelling and bruising over the lateral knee"
    ],
    signs: [
      "Tenderness over the fibular head, FCL and posterolateral joint line",
      "Increased varus opening at 30° (and at 0° if combined with cruciate injury)",
      "Increased external rotation on the dial test",
      "Varus thrust or hyperextension in stance (chronic)",
      "Weak ankle dorsiflexion and great-toe extension or reduced sensation on the dorsum of the foot"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism: blow to the anteromedial knee in extension, hyperextension, varus, or external rotation on a flexed knee",
      "Energy: vehicle or motorcycle crash, high-speed collision or knee 'coming out' (possible dislocation)",
      "Instability near extension, buckling into hyperextension, difficulty on stairs",
      "Foot drop, numbness on the dorsum of the foot, cold or pale foot",
      "Previous knee injury or cruciate surgery (failed graft may reflect missed PLC injury)"
    ],
    observation: ["Lateral swelling and bruising", "Standing alignment and gait: varus thrust, hyperextension in stance", "Foot drop or high-stepping gait"],
    palpation: ["Fibular head and FCL (palpable in the figure-of-four position)", "Popliteus and posterolateral joint line", "Biceps femoris tendon at the fibular head", "Distal pulses and capillary refill"],
    rangeOfMotion: ["Compare hyperextension with the other side", "External rotation recurvatum (heel lift test): the knee falls into hyperextension, varus and external rotation when the great toe is lifted"],
    strength: ["Quadriceps activation and lag", "Ankle dorsiflexion, eversion and great-toe extension (peroneal nerve)", "Hamstring strength later"],
    neuro: ["Common peroneal nerve: dorsiflexion (L4–5), eversion, great-toe extension, sensation of the first web space and dorsum of foot", "Document deficits before any surgery or manipulation"],
    functional: ["Gait analysis for varus thrust", "Single-leg stance and squat in later stages", "Hop tests before return to sport"],
    specialTests: [
      { name: "Varus stress test at 0° and 30°", purpose: "FCL integrity and severity of lateral injury", procedure: "Patient supine. Stabilise the femur and apply a varus force at the ankle at 30° of flexion, then in full extension; compare with the other side.", positive: "Increased lateral opening at 30° indicates FCL injury; opening in full extension suggests combined cruciate or capsular injury. In a cadaver study, about 2.7 mm extra gapping on stress radiographs suggested an isolated FCL tear and about 4.0 mm a grade III PLC injury [r11]; clinical validation is lacking.", refs: [] },
      { name: "Dial test (tibial external rotation at 30° and 90°)", purpose: "Distinguish isolated PLC from combined PLC + PCL injury", procedure: "Patient prone (or supine with an assistant). Stabilise the thighs and externally rotate both feet at 30° and then 90° of knee flexion; compare thigh–foot angles.", positive: "At least 10° more external rotation than the other side at 30° only suggests isolated PLC injury; at both 30° and 90° suggests combined PLC and PCL injury. The 10° threshold is clinical convention; the 30°/90° pattern is supported by cadaver sectioning [r5]. Clinical accuracy figures are lacking.", refs: [] },
      { name: "Posterolateral drawer test", purpose: "Posterolateral rotatory instability", procedure: "Knee at 80–90° flexion with the foot in about 15° of external rotation; apply a posterior force to the proximal tibia.", positive: "The lateral tibial plateau rotates posteriorly more than the medial plateau compared with the other side.", refs: [] },
      { name: "External rotation recurvatum test", purpose: "Combined PLC and cruciate injury", procedure: "Patient supine; lift both legs by the great toes.", positive: "The injured knee falls into hyperextension, varus and external rotation.", refs: [] }
    ],
    clinicalRules: [{ name: "Ottawa knee rules", description: "Fibular head tenderness is one of the rule's criteria. Radiograph to look for fibular head ('arcuate') or Segond avulsions; pooled sensitivity 0.99 and specificity 0.49 for fracture [r12]." }],
    outcomeMeasures: [
      { name: "IKDC Subjective Knee Form", use: "Knee function after PLC injury and surgery [r8]" },
      { name: "Lysholm score", use: "Symptoms and function; used in repair-versus-reconstruction studies [r10]" },
      { name: "KOOS", use: "Pain, symptoms, function, sport and quality of life" },
      { name: "Varus stress radiographs", use: "Objective, reproducible measure of lateral gapping before and after treatment [r11]" }
    ],
    imaging: [
      { modality: "Plain radiograph", indication: "All suspected PLC injuries", findings: "Fibular head or styloid avulsion ('arcuate sign'), Segond fracture, tibial plateau fracture; long-leg standing films for varus alignment in chronic cases" },
      { modality: "MRI", indication: "Confirm and map the injury; identify cruciate, meniscal and bone injuries", findings: "FCL, popliteus and popliteofibular ligament tears, biceps avulsion, anteromedial femoral condyle bone bruise, cruciate tears [r6]" },
      { modality: "Varus stress radiographs", indication: "Quantify lateral compartment gapping", findings: "Cadaver data: ≈2.7 mm increase over the intact knee suggests isolated FCL tear; ≈4.0 mm suggests grade III PLC injury [r11]" },
      { modality: "Ankle–brachial index / CT angiography", indication: "High-energy or combined injury, abnormal pulses or suspected dislocation", findings: "Popliteal artery injury requiring vascular surgery" }
    ]
  },

  differentials: [
    { name: "PCL injury", id: "pcl-injury", distinguishing: "Posterior sag and loss of step-off at 90°. Dial test increased at 30° and 90° if combined with a PLC injury." },
    { name: "Knee dislocation (multiligament injury)", id: "knee-dislocation", distinguishing: "Laxity in several planes, high-energy mechanism and risk of popliteal artery injury. Most PLC injuries in trauma are part of this spectrum." },
    { name: "ACL rupture", id: "acl-rupture", distinguishing: "Pivoting mechanism, haemarthrosis and positive Lachman and pivot shift; a missed PLC injury is a recognised cause of ACL graft failure." },
    { name: "Iliotibial band syndrome", id: "itb-syndrome", distinguishing: "Gradual lateral knee pain in runners over the lateral epicondyle, with no trauma and no laxity." },
    { name: "Lateral meniscal tear", id: "meniscal-tear", distinguishing: "Lateral joint-line tenderness and mechanical symptoms without varus laxity or increased external rotation." },
    { name: "Common peroneal nerve injury", id: "common-peroneal-nerve-injury", distinguishing: "Foot drop and dorsal foot numbness; may occur alone from a blow to the fibular neck, but always examine the knee for a PLC injury." }
  ],
  redFlags: [
    "Absent or weaker pulses, a cool pale foot, an expanding popliteal haematoma or ankle–brachial index below 0.9: suspect popliteal artery injury from a knee dislocation. Send to emergency immediately (clinical convention; arterial injury occurred in 21% of multiligament knees [r13]).",
    "Laxity in several planes or a history of the knee 'coming out': treat as a knee dislocation even if reduced. Same-day orthopaedic and vascular assessment.",
    "New or progressing foot drop or numbness: document the deficit and refer urgently for orthopaedic review. About half of complete stretch injuries recover, transected nerves do not, and the cohort authors recommend a prolonged non-operative trial before nerve surgery [r8].",
    "Severe pain, a tense leg and pain on passive toe stretch after high-energy trauma: suspect compartment syndrome. Refer to emergency (clinical convention; compartment syndrome occurred in 16% of multiligament knees [r13]).",
    "Suspected grade III or combined injury: refer for orthopaedic review within days (clinical convention). In multiligament-injured knees, surgery within about 3 weeks gave better outcomes than later surgery [r10], and acute repair is only suggested within 3 weeks [r15]."
  ],

  management: {
    principles: "Management depends on grade and on associated injuries. Isolated partial injuries are treated non-operatively with protection from varus and rotation (often a hinged brace) and progressive rehabilitation; the only non-operative series studied grade II and grade III sprains, with good results in grade II [r9]. Grade III and combined injuries rarely heal adequately without surgery and are usually reconstructed, ideally within about 3 weeks (the evidence is from multiligament-injured knees [r10]) and together with any cruciate reconstruction [r2]. Reconstruction appears more reliable than repair: in multiligament knees, PLC repair failed in 37–40% versus 6–9% for reconstruction [r10,r14], although one later series found low failure rates for both (11% repair, 4.7% reconstruction, not significantly different) [r15]. Repair may still be reasonable for acute distal avulsions with good tissue operated on within 3 weeks [r15]. Peroneal nerve injuries are monitored, as about half of complete stretch injuries recover spontaneously [r8]. Rehabilitation after reconstruction prioritises protecting the graft [r3]; avoiding varus, external rotation and hamstring pull is standard clinical convention.",
    medical: [
      { name: "Anatomical PLC reconstruction (FCL, popliteus, popliteofibular ligament)", description: "Recommended for grade III and combined injuries, usually with cruciate reconstruction. Lower failure rates than primary repair in two small cohort or review studies [r10,r14], but a third series found no significant difference [r15].", evidence: "limited", recommendation: "recommended", refs: ["r10", "r14", "r15"] },
      { name: "Primary repair of avulsed structures", description: "Can be considered for acute distal (fibular-sided) avulsions with good tissue within 3 weeks; higher failure rate than reconstruction overall [r14,r15].", evidence: "limited", recommendation: "consider", refs: ["r14", "r15"] },
      { name: "Hinged knee brace", description: "For grade I–II injuries and after surgery to limit varus and hyperextension during healing; typically locked in extension for the first weeks after reconstruction per surgeon protocol [r3].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Peroneal nerve management", description: "A prolonged trial of non-operative care (observation, ankle–foot orthosis and serial examination) is recommended before surgery; neurolysis or tibialis posterior tendon transfer were used for injuries that did not recover [r8].", evidence: "limited", recommendation: "consider", refs: ["r8"] },
      { name: "Non-operative treatment of grade III injuries", description: "Associated with persistent lateral laxity, cruciate insufficiency, weakness and osteoarthritis at long-term follow-up [r9].", evidence: "limited", recommendation: "not-recommended", refs: ["r9"] }
    ],
    physio: [
      { name: "Protected, criteria-based rehabilitation after reconstruction", description: "Protect the reconstruction from varus, hyperextension and tibial external rotation, restore range and quadriceps function, then progress strength, proprioception and dynamic function [r3].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Non-operative rehabilitation for grade I–II", description: "Brace protection, early range of motion and progressive quadriceps, hip and hamstring strengthening; most partial injuries return to function [r9].", evidence: "limited", recommendation: "recommended", refs: ["r9"] },
      { name: "Quadriceps activation strategies", description: "Cryotherapy, compression and NMES alongside exercise to reduce arthrogenic muscle inhibition [r7].", evidence: "limited", recommendation: "consider", refs: ["r7"] },
      { name: "Early resisted hamstring and tibial external rotation exercise after reconstruction", description: "Biceps femoris contraction externally rotates the tibia and stresses the reconstruction; avoid resisted hamstring work for several months per surgeon protocol [r3].", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Ankle–foot orthosis and dorsiflexor management for peroneal palsy", description: "Maintain ankle dorsiflexion range, prevent equinus contracture and use an AFO for gait while monitoring recovery [r8].", evidence: "limited", recommendation: "recommended", refs: ["r8"] },
      { name: "Gait retraining for varus thrust", description: "Teach slight knee flexion in stance and strengthen hip and quadriceps to reduce hyperextension and varus thrust in chronic or pre-operative cases (expert opinion).", evidence: "expert-opinion", recommendation: "consider", refs: [] }
    ],
    education: [
      "The outer corner of the knee is often injured with the cruciate ligaments. Finding it early matters because complete tears do not heal well on their own.",
      "If surgery is advised, earlier surgery (within about 3 weeks) has tended to give better results in multiligament knee injuries, so do not delay seeking review.",
      "Report any numbness on the top of the foot or difficulty lifting the foot immediately; this nerve can recover, but it needs monitoring.",
      "After reconstruction, avoid letting the knee bend outward or the shin twist outward, and avoid hamstring curls until cleared.",
      "Full recovery after reconstruction usually takes 9–12 months."
    ]
  },

  rehab: {
    overview: "Grade I–II injuries progress through the stages in about 6–12 weeks with a hinged brace in early stages. After PLC reconstruction, the surgeon's protocol overrides these timeframes; typical restrictions include a brace, protected weight-bearing for about 6 weeks, avoiding tibial external rotation and varus, and no resisted hamstring work for several months [r3]. Progression is based on effusion, range, quadriceps control, gait without varus thrust and stable laxity on examination.",
    stages: [
      {
        name: "Protect & activate",
        timeframe: "Weeks 0–2 (post-op: 0–6)",
        goals: ["Protect lateral structures", "Control pain and swelling", "Full extension (not hyperextension) and progressive flexion", "Quadriceps activation without lag"],
        precautions: ["Hinged brace as prescribed; post-op often locked in extension for walking", "Protected weight-bearing after reconstruction (commonly 6 weeks)", "No varus stress, hyperextension or tibial external rotation", "No resisted hamstring exercise", "Monitor peroneal nerve function and calf (DVT)"],
        exercises: [
          { name: "Quadriceps sets", dosage: "10 × 10 s holds, 3–4 times daily", cues: "Tighten the thigh without pushing into hyperextension", figure: { pose: "ex-quad-set", view: "lateral", props: ["mat"] } },
          { name: "Straight-leg raise in brace", dosage: "3 × 10", figure: { pose: "ex-straight-leg-raise", view: "lateral", props: ["mat"] } },
          { name: "Prone passive knee flexion", dosage: "2 × 10, twice daily, within allowed range", cues: "Therapist or strap lifts the shin; keep the foot pointing straight", figure: { pose: "lie-prone", view: "lateral", props: ["mat"] } },
          { name: "Ankle pumps and dorsiflexion range", dosage: "3 × 20 hourly when resting", cues: "Essential if the peroneal nerve is affected", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: ["chair"] } },
          { name: "NMES-assisted quadriceps contraction", dosage: "10–15 contractions daily" }
        ],
        progressionCriteria: ["Straight-leg raise without lag", "Effusion trace or less", "Flexion ≥ 90°", "Weight-bearing status cleared by surgeon (post-op)"]
      },
      {
        name: "Gait & strength",
        timeframe: "Weeks 2–6 (post-op: 6–12)",
        goals: ["Normal gait without varus thrust or hyperextension", "Full range of motion", "Progressive closed-chain strength"],
        precautions: ["Keep loading in the sagittal plane", "Avoid deep squats beyond 70° and pivoting", "Still no resisted hamstring curls after reconstruction"],
        exercises: [
          { name: "Mini squat / wall sit (0–60°)", dosage: "3 × 12 or 3 × 30–45 s", cues: "Knee over second toe; avoid locking back", figure: { pose: "ex-wall-sit", view: "lateral", props: ["wall"] } },
          { name: "Leg press (0–70°)", dosage: "3 × 10–12, progress load" },
          { name: "Step-ups", dosage: "3 × 10", cues: "Soft knee at the top, no snapping back", figure: { pose: "ex-step-up", view: "lateral", props: ["box"] } },
          { name: "Standing hip abduction", dosage: "3 × 15", figure: { pose: "ex-hip-abduction-standing", view: "anterior", props: ["resistance-band"] } },
          { name: "Double-leg calf raise", dosage: "3 × 15", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["Normal gait without varus thrust", "Full range of motion", "Quadriceps LSI ≥ 70%", "No increase in lateral laxity on examination"]
      },
      {
        name: "Strength & control",
        timeframe: "Weeks 6–10 (post-op: months 3–6)",
        goals: ["Restore quadriceps, hip and (gradually) hamstring strength", "Single-leg control", "Return to running (non-operative: earlier)"],
        precautions: ["Introduce hamstring loading progressively (bridges before curls)", "Avoid uncontrolled pivoting"],
        exercises: [
          { name: "Split squat", dosage: "3–4 × 8 each side", figure: { pose: "ex-split-squat", view: "lateral", props: ["dumbbell"] } },
          { name: "Single-leg squat", dosage: "3 × 8", cues: "Control knee position over the foot", figure: { pose: "ex-single-leg-squat", view: "anterior" } },
          { name: "Bridge progressing to single-leg bridge", dosage: "3 × 12", figure: { pose: "ex-single-leg-bridge", view: "lateral", props: ["mat"] } },
          { name: "Single-leg balance with perturbation", dosage: "3 × 30–45 s", figure: { pose: "ex-single-leg-balance", view: "anterior" } },
          { name: "Walk–run progression", dosage: "Every second day, building to 20–30 min" }
        ],
        progressionCriteria: ["Quadriceps LSI ≥ 80–85%", "Pain-free running", "Single-leg squat without varus or valgus collapse", "Stable varus and dial test examination"]
      },
      {
        name: "Return to sport",
        timeframe: "Weeks 10–12+ (post-op: months 6–12)",
        goals: ["Power, agility and cutting", "Contact readiness", "Psychological readiness"],
        precautions: ["Return to contact only after surgeon review following reconstruction"],
        exercises: [
          { name: "Hop and landing progressions", dosage: "3 × 5 each direction", figure: { pose: "ex-hop", view: "lateral" } },
          { name: "Planned then reactive cutting drills", dosage: "2–3 sessions/week", figure: { pose: "cut-plant", view: "anterior" } },
          { name: "Nordic hamstring lowering (late stage)", dosage: "2 × 5, twice weekly", figure: { pose: "ex-nordic", view: "lateral", props: ["mat"] } },
          { name: "Heavy strength maintenance", dosage: "2×/week, 3–5 × 3–6" }
        ],
        progressionCriteria: ["Strength and hop LSI ≥ 90%", "Stable laxity examination", "Full training without symptoms", "Shared decision with athlete and surgeon"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "No effusion, full range and no hyperextension asymmetry",
      "Normal gait without varus thrust",
      "Stable varus stress and dial test examination (or stress radiographs) [r11]",
      "Quadriceps and hamstring strength ≥ 90% of the other side",
      "Hop test battery ≥ 90% symmetry",
      "Adequate dorsiflexor function, or a safe orthotic strategy if peroneal palsy persists"
    ],
    tests: ["Isokinetic or hand-held dynamometry LSI", "Hop test battery", "Varus stress radiographs", "IKDC Subjective Knee Form"]
  },
  prognosis: "Grade II lateral sprains generally did well without surgery, although residual laxity was common (grade I was not studied); grade III sprains treated non-operatively had poor results, with persistent laxity, ACL insufficiency, weakness and osteoarthritis at about 8 years [r9]. In multiligament knee injuries, PLC reconstruction fails less often than repair (6–9% versus 37–40%) [r10,r14], although selected acute distal avulsions repaired within 3 weeks can do well [r15]. Peroneal nerve injury occurs in about 26% of operated PLC injuries; complete stretch injuries recover in about half and transections do not recover without further surgery [r8].",
  prevention: [
    "No PLC-specific prevention trials exist. General neuromuscular and landing training, and rules discouraging tackles to the planted leg, are reasonable (expert opinion).",
    "Recognising and treating PLC injury at the time of cruciate reconstruction prevents later graft failure [r2]."
  ],
  clinicalPearls: [
    "Every cruciate injury deserves a dial test and varus stress at 30°. Most PLC injuries come with a cruciate tear [r1].",
    "Increased external rotation at 30° only means PLC; at 30° and 90° means PLC plus PCL [r5].",
    "Check the common peroneal nerve before and after any examination and document it. About one in four operated PLC injuries have a nerve injury [r8].",
    "An anteromedial femoral condyle bone bruise on MRI should prompt a search for a PLC injury [r6].",
    "Timing matters. Refer suspected grade III injuries quickly; in multiligament-injured knees, surgery within about 3 weeks gave better outcomes [r10], and repair options narrow after 3 weeks [r4].",
    "A varus thrust in stance after a 'healed' knee injury suggests missed posterolateral deficiency."
  ],
  related: ["pcl-injury", "knee-dislocation", "acl-rupture", "common-peroneal-nerve-injury", "meniscal-tear", "itb-syndrome"],

  references: [
    { id: "r1", citation: "LaPrade RF, Wentorf FA, Fritts H, et al. A prospective magnetic resonance imaging study of the incidence of posterolateral and multiple ligament injuries in acute knee injuries presenting with a hemarthrosis. Arthroscopy. 2007;23(12):1341-7.", pmid: "18063179", doi: "10.1016/j.arthro.2007.07.024", type: "cohort", year: 2007 },
    { id: "r2", citation: "Chahla J, Moatshe G, Dean CS, et al. Posterolateral corner of the knee: current concepts. Arch Bone Jt Surg. 2016;4(2):97-103.", pmid: "27200384", type: "narrative-review", year: 2016 },
    { id: "r3", citation: "Lunden JB, Bzdusek PJ, Monson JK, et al. Current concepts in the recognition and treatment of posterolateral corner injuries of the knee. J Orthop Sports Phys Ther. 2010;40(8):502-16.", pmid: "20479535", doi: "10.2519/jospt.2010.3269", type: "narrative-review", year: 2010 },
    { id: "r4", citation: "Shon OJ, Park JW, Kim BJ. Current concepts of posterolateral corner injuries of the knee. Knee Surg Relat Res. 2017;29(4):256-68.", pmid: "29172386", doi: "10.5792/ksrr.16.029", type: "narrative-review", year: 2017 },
    { id: "r5", citation: "Veltri DM, Deng XH, Torzilli PA, et al. The role of the cruciate and posterolateral ligaments in stability of the knee. A biomechanical study. Am J Sports Med. 1995;23(4):436-43.", pmid: "7573653", doi: "10.1177/036354659502300411", type: "biomechanical", year: 1995 },
    { id: "r6", citation: "Geeslin AG, LaPrade RF. Location of bone bruises and other osseous injuries associated with acute grade III isolated and combined posterolateral knee injuries. Am J Sports Med. 2010;38(12):2502-8.", pmid: "20837553", doi: "10.1177/0363546510376232", type: "cohort", year: 2010 },
    { id: "r7", citation: "Rice DA, McNair PJ. Quadriceps arthrogenic muscle inhibition: neural mechanisms and treatment perspectives. Semin Arthritis Rheum. 2010;40(3):250-66.", pmid: "19954822", doi: "10.1016/j.semarthrit.2009.10.001", type: "narrative-review", year: 2010 },
    { id: "r8", citation: "Ridley TJ, McCarthy MA, Bollier MJ, et al. The incidence and clinical outcomes of peroneal nerve injuries associated with posterolateral corner injuries of the knee. Knee Surg Sports Traumatol Arthrosc. 2018;26(3):806-11.", pmid: "28160014", doi: "10.1007/s00167-016-4417-2", type: "cohort", year: 2018 },
    { id: "r9", citation: "Kannus P. Nonoperative treatment of grade II and III sprains of the lateral ligament compartment of the knee. Am J Sports Med. 1989;17(1):83-8.", pmid: "2929843", doi: "10.1177/036354658901700114", type: "cohort", year: 1989 },
    { id: "r10", citation: "Levy BA, Dajani KA, Whelan DB, et al. Decision making in the multiligament-injured knee: an evidence-based systematic review. Arthroscopy. 2009;25(4):430-8.", pmid: "19341932", doi: "10.1016/j.arthro.2009.01.008", type: "systematic-review", year: 2009 },
    { id: "r11", citation: "LaPrade RF, Heikes C, Bakker AJ, et al. The reproducibility and repeatability of varus stress radiographs in the assessment of isolated fibular collateral ligament and grade-III posterolateral knee injuries. An in vitro biomechanical study. J Bone Joint Surg Am. 2008;90(10):2069-76.", pmid: "18829903", doi: "10.2106/JBJS.G.00979", type: "biomechanical", year: 2008 },
    { id: "r12", citation: "Sims JI, Chau MT, Davies JR. Diagnostic accuracy of the Ottawa Knee Rule in adult acute knee injuries: a systematic review and meta-analysis. Eur Radiol. 2020;30(8):4438-46.", pmid: "32222797", doi: "10.1007/s00330-020-06804-x", type: "meta-analysis", year: 2020 },
    { id: "r13", citation: "Becker EH, Watson JD, Dreese JC. Investigation of multiligamentous knee injury patterns with associated injuries presenting at a level I trauma center. J Orthop Trauma. 2013;27(4):226-31.", pmid: "22955332", doi: "10.1097/BOT.0b013e318270def4", type: "cohort", year: 2013 },
    { id: "r14", citation: "Levy BA, Dajani KA, Morgan JA, et al. Repair versus reconstruction of the fibular collateral ligament and posterolateral corner in the multiligament-injured knee. Am J Sports Med. 2010;38(4):804-9.", pmid: "20118498", doi: "10.1177/0363546509352459", type: "cohort", year: 2010 },
    { id: "r15", citation: "McCarthy M, Ridley TJ, Bollier M, et al. Posterolateral knee reconstruction versus repair. Iowa Orthop J. 2015;35:20-5.", pmid: "26361440", type: "cohort", year: 2015 }
  ],

  animation: {
    title: "How a posterolateral corner injury happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "lateral", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }, { id: "opponent", kit: "opponent", facing: "left" }],
        keyframes: [
          { t: 0, actor: "athlete", pose: "run-midstance", root: { x: -30 } },
          { t: 1.4, actor: "athlete", pose: "stand", joints: { kneeR: 3, hipR: 5, trunk: 5 }, root: { x: -10 } },
          { t: 2.4, actor: "athlete", pose: "stand", joints: { kneeR: -12, hipR: -5, trunk: -15 }, root: { x: -12 }, ease: "in" },
          { t: 3.4, actor: "athlete", pose: "stand", joints: { kneeR: -14, trunk: -25 }, root: { x: -18 } },
          { t: 5.0, actor: "athlete", pose: "fall-backward", root: { x: -40 } },
          { t: 0, actor: "opponent", pose: "run-contact", root: { x: 150 } },
          { t: 1.4, actor: "opponent", pose: "kick-backswing", root: { x: 70 } },
          { t: 2.4, actor: "opponent", pose: "kick-contact", root: { x: 45 }, ease: "in" },
          { t: 3.6, actor: "opponent", pose: "kick-follow-through", root: { x: 40 } },
          { t: 5.0, actor: "opponent", pose: "stand", root: { x: 40 } }
        ],
        props: [{ id: "ball", type: "ball-soccer", keyframes: [{ t: 0, x: 30, y: 0 }, { t: 2.4, x: 20, y: 0 }, { t: 4, x: -60, y: 0 }] }],
        forces: [
          { t: [2.2, 3.8], at: "shinR", dir: "backward", label: "Blow to anteromedial tibia: hyperextension", size: "l" },
          { t: [2.3, 3.8], at: "kneeR", dir: "toward-viewer", label: "Varus: knee pushed outward" }
        ],
        highlights: [{ t: [2.4, 6], at: "kneeR" }],
        impacts: [{ t: 2.5, at: "kneeR" }],
        slowmo: [{ t: [2.0, 3.2], rate: 0.3 }],
        captions: [
          { t: 0, text: "A player plants the right leg with the knee almost straight." },
          { t: 1.4, text: "An opponent swings through for the ball and catches the inner front of the shin." },
          { t: 2.2, text: "The blow drives the tibia backward and outward: hyperextension plus varus." },
          { t: 3.0, text: "The lateral side of the knee opens and the tibia twists into external rotation." },
          { t: 4.4, text: "Posterolateral pain, a knee that buckles backward, and sometimes a numb, weak foot." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "kneeR",
        captions: [{ t: 0, text: "Zooming into the right knee, now viewed from the front; lateral is on the left of the screen." }]
      },
      {
        type: "closeup", label: "Inside the knee", duration: 10, scene: "knee-anterior",
        actions: [
          { t: 0, do: "highlight", target: "lcl" },
          { t: 0.2, do: "highlight", target: "popliteusTendon" },
          { t: 0.4, do: "label", target: "lcl", text: "Fibular collateral ligament: resists varus" },
          { t: 1.0, do: "arrow", at: "jointLineMedial", dir: "lateral", label: "Varus force", size: "l" },
          { t: 1.2, do: "stretch", target: "lcl", amount: 0.4, dur: 1.4 },
          { t: 1.3, do: "arrow", at: "jointLineLateral", dir: "lateral", label: "Lateral joint opens", size: "m" },
          { t: 1.5, do: "stretch", target: "popliteusTendon", amount: 0.3, dur: 1.3 },
          { t: 2.8, do: "tear", target: "lcl", grade: 3, at: 0.8 },
          { t: 2.8, do: "impact", at: "fibularHead" },
          { t: 3.2, do: "tear", target: "popliteusTendon", grade: 2, at: 0.2 },
          { t: 3.6, do: "label", target: "popliteusTendon", text: "Popliteus torn: external rotation laxity" },
          { t: 4.4, do: "bruise", target: "femur", at: "medialFemoralCondyle" },
          { t: 4.6, do: "label", target: "femur", text: "Medial condyle bone bruise" },
          { t: 5.4, do: "stretch", target: "pcl", amount: 0.25, dur: 1 },
          { t: 6.6, do: "camera", at: "fibularHead", zoom: 1.6, dur: 1 },
          { t: 7.0, do: "pain", at: "fibularHead" },
          { t: 7.2, do: "label", target: "fibula", text: "Peroneal nerve wraps the fibular neck: check for foot drop" },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The fibular collateral ligament and popliteus tendon form the core of the posterolateral corner." },
          { t: 1.0, text: "Varus and external rotation open the lateral side of the knee." },
          { t: 2.6, text: "The fibular collateral ligament ruptures, here near its fibular head attachment." },
          { t: 3.2, text: "The popliteus tears from the femur, so the tibia now over-rotates outward." },
          { t: 4.4, text: "The medial side is compressed, bruising the medial femoral condyle." },
          { t: 5.4, text: "Most PLC injuries come with an ACL or PCL tear." },
          { t: 6.6, text: "The common peroneal nerve, which wraps around the fibular neck, may be stretched." }
        ]
      },
      {
        type: "micro", label: "Healing", duration: 10, tissue: "ligament",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.0, stage: "loaded" }, { t: 2.0, stage: "overload" }, { t: 3.0, stage: "failure" },
          { t: 4.0, stage: "haemorrhage" }, { t: 5.2, stage: "inflammation" }, { t: 6.7, stage: "proliferation" }, { t: 8.3, stage: "remodelling" }
        ],
        timeLabels: [{ t: 5.2, text: "0–5 days" }, { t: 6.7, text: "5 days – 6 weeks" }, { t: 8.3, text: "6 weeks – 12+ months" }],
        captions: [
          { t: 0, text: "Healthy ligament: crimped type I collagen aligned along the line of load." },
          { t: 1.0, text: "Varus load straightens the crimp and stretches the fibres." },
          { t: 2.0, text: "Beyond the elastic range, fibrils slide and fail." },
          { t: 3.0, text: "In a grade III injury the ligament ruptures and the ends recoil." },
          { t: 4.0, text: "Torn vessels bleed and a clot forms around the lateral knee." },
          { t: 5.2, text: "Neutrophils and macrophages clear debris in the first days." },
          { t: 6.7, text: "Partial tears bridge with scar; retracted complete tears often heal long or not at all." },
          { t: 8.3, text: "Scar or graft remodels over months, so the reconstruction is protected from varus and rotation." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "LL4" }
};
