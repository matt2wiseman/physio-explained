export default {
  id: "knee-dislocation",
  name: "Knee dislocation (multiligament knee injury)",
  shortName: "Knee dislocation",
  aka: ["multiligament knee injury", "MLKI", "tibiofemoral dislocation", "KD", "bicruciate knee injury", "dislocated knee"],
  region: "knee",
  tissues: ["ligament", "vascular", "nerve"],
  onset: "acute",
  mechanismType: ["collision", "contact", "fall"],
  populations: ["young adult males in high-energy trauma", "motorcyclists and vehicle occupants", "contact-sport athletes", "people with obesity (ultra-low-velocity dislocation)"],
  sports: ["rugby", "american football", "skiing", "motocross", "wrestling"],
  urgency: "emergency",
  summary: "Disruption of two or more major knee ligaments, usually both cruciates, from high- or low-energy trauma. The knee may have spontaneously reduced; popliteal artery and peroneal nerve injury must be excluded.",
  keyFacts: [
    { label: "Urgency", value: "Emergency: limb-threatening popliteal artery injury in about 1 in 5" },
    { label: "Key test", value: "Ankle–brachial index: <0.90 detected all arterial injuries in one prospective series" },
    { label: "Nerve injury", value: "Common peroneal nerve injury in about 25%" },
    { label: "Classification", value: "Schenck anatomic (KD-I to KD-V, with C and N modifiers)" },
    { label: "Typical recovery", value: "Often a year or more (clinical convention); return to any sport about 54%, high-level sport 22–33% [r12]" },
    { label: "Imaging", value: "Radiographs, CT angiography if ABI <0.90 or abnormal pulses, then MRI" }
  ],
  overview: "A knee dislocation is a complete loss of tibiofemoral contact. It typically injures both cruciates, usually with variable collateral involvement, and many dislocated knees reduce spontaneously before assessment, so a knee can look deceptively normal [r1]. Not every multiligament knee injury (MLKI) is a dislocation, but the two are managed with the same vigilance for neurovascular injury [r1]. It is a limb-threatening emergency: across pooled studies, vascular injury occurred in 18% and nerve injury in 25%, and 12% of vascular injuries led to amputation [r2].\n\nThe immediate priorities are reduction, splinting and a documented neurovascular examination with an ankle–brachial index (ABI). An ABI below 0.90 identified every arterial injury requiring surgery in a prospective series [r4]. Most patients then undergo staged or single-stage ligament reconstruction; early surgery generally gives better outcomes than non-operative care or delayed surgery [r9,r10]. The physiotherapist leads a long, carefully protected rehabilitation that balances graft protection with the high risk of stiffness, while monitoring the peroneal nerve, which recovered in about half of complete stretch injuries in one series [r8].",

  epidemiology: {
    text: "Knee dislocations are rare but likely under-recognised because many reduce before arrival. In a level I trauma centre series of 106 multiligament knees, the most common pattern (43%) was ACL plus PCL plus posterolateral corner; 25% had an ipsilateral tibial plateau fracture, 19% a femoral fracture, 25% a peroneal nerve injury, 21% an arterial injury and 16% compartment syndrome [r3]. Pooled data from 862 dislocations show vascular injury in 18% and nerve injury in 25%, with the highest vascular rates in KD-IIIL injuries (32%) and posterior dislocations (25%) [r2]. Ultra-low-velocity dislocations from minor falls in people with obesity are increasingly common and carry high neurovascular risk: in one series 27% had popliteal artery injury and 44% peroneal nerve injury [r6,r7].",
    riskFactors: {
      intrinsic: [
        "Obesity (ultra-low-velocity dislocation from a simple fall or misstep) [r6,r7]",
        "Young adult male (high-energy trauma exposure; clinical convention)",
        "Previous multiligament injury or ligamentous laxity (expert opinion)"
      ],
      extrinsic: [
        "Motor vehicle and motorcycle crashes, pedestrian versus vehicle (clinical convention)",
        "Falls from height",
        "High-speed contact and collision sports, skiing and motocross"
      ]
    }
  },

  mechanism: {
    summary: "Dislocation needs disruption of most of the knee's restraints. High-energy mechanisms (vehicle crashes, falls from height) and sports collisions apply hyperextension, a posterior force on the flexed tibia, or combined varus/valgus with rotation. Hyperextension tends to produce anterior dislocation: the posterior capsule and PCL fail and the popliteal artery, tethered above and below the knee, is stretched. A dashboard blow to the flexed knee produces posterior dislocation, which has a high vascular injury rate [r2]. In people with obesity, a low-energy fall or misstep can dislocate the knee [r6].",
    sequence: [
      "The foot is fixed and the knee near extension (sport) or flexed against a dashboard (vehicle).",
      "A large force drives the knee into hyperextension, or drives the tibia backward, sometimes with varus or valgus and rotation.",
      "The posterior capsule and the cruciate ligaments fail in quick succession; the collateral complexes follow depending on direction.",
      "The tibia displaces completely relative to the femur (anterior, posterior, medial, lateral or rotatory).",
      "The popliteal artery, tethered at the adductor hiatus and the soleal arch, is stretched or torn; intimal tears can thrombose hours later.",
      "The common peroneal nerve is stretched around the fibular neck, especially with varus and posterolateral injury [r3].",
      "The knee often reduces spontaneously as the limb is straightened, leaving gross multidirectional laxity and a deceptively normal shape [r1]."
    ],
    variants: [
      { name: "Anterior (hyperextension) dislocation", description: "Forced hyperextension tears the posterior capsule and PCL, then the ACL; the popliteal artery is placed under traction." },
      { name: "Posterior (dashboard) dislocation", description: "A posterior blow to the flexed proximal tibia, usually in a vehicle; associated with a high vascular injury rate [r2]." },
      { name: "Posterolateral (irreducible) dislocation", description: "The medial femoral condyle buttonholes through the medial capsule, leaving a skin 'dimple' over the medial joint line. It cannot be reduced closed and threatens the skin; it needs urgent open reduction (expert opinion)." },
      { name: "Ultra-low-velocity dislocation", description: "A simple fall or step in a person with obesity; neurovascular injury is common and reduction is often hard to maintain without external fixation [r6,r7]." }
    ]
  },

  anatomy: {
    text: "Knee stability depends on four ligament complexes: the ACL, the PCL, the medial complex (superficial and deep MCL, posterior oblique ligament) and the posterolateral corner (fibular collateral ligament, popliteus, popliteofibular ligament). A dislocation disrupts at least both cruciates or one cruciate and a collateral complex, and the Schenck anatomic classification describes which are torn [r1]. Behind the knee, the popliteal artery is fixed proximally at the adductor hiatus and distally at the fibrous arch of soleus, so it cannot move out of the way when the tibia displaces. The common peroneal nerve runs along the biceps femoris tendon and winds around the fibular neck, where varus and posterolateral injuries stretch it [r3].",
    structures: [
      { name: "ACL and PCL", role: "Primary restraints to anterior and posterior tibial translation; both are torn in most dislocations [r1]" },
      { name: "Medial collateral complex", role: "Resists valgus and external rotation" },
      { name: "Posterolateral corner", role: "Resists varus and external rotation; its injury is strongly linked to peroneal nerve injury [r3]" },
      { name: "Posterior capsule", role: "Resists hyperextension; tears in anterior (hyperextension) dislocations" },
      { name: "Popliteal artery", role: "Main blood supply to the leg below the knee, tethered above and below the joint and vulnerable to stretch, intimal tear and thrombosis [r2]" },
      { name: "Common peroneal nerve", role: "Supplies ankle dorsiflexors and evertors and sensation to the dorsum of the foot; stretched around the fibular neck [r8]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "Dislocation tears multiple ligaments and the capsule over a large area, usually with bleeding into the joint and surrounding tissues. The popliteal artery may be transected, but more often it is stretched, producing an intimal flap that can thrombose over hours. This is why a normal pulse on arrival does not exclude arterial injury, and why serial examination for at least 48 hours has been advocated after KD-IV injuries [r5]. Prolonged ischaemia causes irreversible muscle necrosis and amputation risk (clinical convention; the sources reviewed give no time limit), and compartment syndrome occurred in 16% of one trauma series [r3]; it can also follow revascularisation (clinical teaching). Amputation followed 12% of vascular injuries in pooled data [r2].\n\nThe common peroneal nerve suffers a traction injury that ranges from neuropraxia to a long zone of axonal disruption. Complete stretch injuries recovered spontaneously in about half of patients in one series, while transections did not recover without further surgery [r8]. Ligament healing then follows the usual inflammatory, proliferative and remodelling phases, but the extensive capsular injury and the need for protection make arthrofibrosis a recognised risk (clinical teaching), and recent evidence suggests clinicians may be providing too much protection from early weight-bearing and motion, although an accelerated approach has not been rigorously tested [r11].",
    structures: [
      { name: "Cruciate ligaments", effect: "Usually both ruptured (KD-II to KD-IV); the ACL does not heal and the PCL heals poorly when grossly displaced (clinical teaching)" },
      { name: "Collateral complexes and posterolateral corner", effect: "Torn depending on direction of force; ACL + PCL + PLC was the most common pattern (43%) in one trauma series [r3]" },
      { name: "Popliteal artery", effect: "Intimal tear, thrombosis or transection in about 18%; 80% of these need repair [r2]" },
      { name: "Common peroneal nerve", effect: "Stretch injury or rupture in about 25%, especially with posterolateral injury [r2,r3]" },
      { name: "Bone", effect: "Associated tibial plateau (25%) or femoral (19%) fractures in high-energy injuries; fracture-dislocation is KD-V [r3]" },
      { name: "Menisci and articular cartilage", effect: "Frequently torn or contused, adding to long-term osteoarthritis risk" }
    ],
    muscles: [
      { name: "Quadriceps", effect: "Profound arthrogenic muscle inhibition and atrophy from effusion, pain and immobilisation [r13]." },
      { name: "Ankle dorsiflexors and evertors", effect: "Paralysed or weak if the peroneal nerve is injured, leading to foot drop and risk of equinus contracture [r8]." },
      { name: "Leg compartments", effect: "Ischaemia and reperfusion can cause compartment syndrome and muscle necrosis [r3]." }
    ],
    cellular: [
      { phase: "Haemorrhage & inflammation", timing: "0–5 days", description: "Extensive bleeding into the joint and soft tissues; inflammatory cells infiltrate torn ligaments and capsule. Ischaemic muscle, if present, begins to die within hours." },
      { phase: "Wallerian degeneration (nerve)", timing: "Days – weeks", description: "Distal to an axonal injury, the axon and myelin break down and are cleared by Schwann cells and macrophages, preparing the path for regrowth." },
      { phase: "Proliferation & graft incorporation", timing: "1–12 weeks", description: "Fibroblasts lay down scar in torn collateral structures and capsule; reconstructed grafts revascularise. Capsular scarring drives the risk of stiffness [r11]." },
      { phase: "Remodelling & nerve regeneration", timing: "3–18+ months", description: "Collagen and grafts mature slowly. Regenerating axons grow distally over months, so peroneal nerve recovery is judged over a long period [r8]." }
    ],
    systems: [
      { system: "Vascular", effect: "Popliteal artery injury threatens the limb; delayed thrombosis can occur after an initially normal examination [r2,r5]." },
      { system: "Nervous system", effect: "Peroneal nerve palsy causes foot drop and sensory loss; quadriceps inhibition is profound [r8,r13]." },
      { system: "Whole body (trauma)", effect: "High-energy cases carry intra-abdominal injury (13%), severe head injury (10%) and symptomatic pulmonary embolism (5%) [r3]." },
      { system: "Psychological", effect: "Long recovery, possible permanent foot drop and loss of work or sport affect mood; return to high-level sport is uncommon [r12]." },
      { system: "Long-term joint health", effect: "Residual laxity, stiffness and meniscal and chondral damage increase the risk of osteoarthritis." }
    ]
  },

  grading: {
    system: "Schenck anatomic classification of knee dislocation (Wascher modification)",
    grades: [
      { grade: "KD-I", description: "One cruciate torn with a collateral complex (e.g. ACL + PLC); a dislocation without bicruciate injury.", prognosis: "Best outcomes of the dislocation group" },
      { grade: "KD-II", description: "Both cruciates torn; collateral complexes intact.", prognosis: "Usually reconstructed; good stability achievable" },
      { grade: "KD-III (M or L)", description: "Both cruciates plus the medial (KD-IIIM) or lateral/posterolateral (KD-IIIL) complex. KD-IIIL had the highest pooled vascular injury rate (32%) [r2].", prognosis: "Reconstruction; posterolateral involvement increases peroneal nerve risk [r3]" },
      { grade: "KD-IV", description: "Both cruciates and both collateral complexes. Most flow-limiting arterial injuries in one series were KD-IV [r5].", prognosis: "Poorer return to unmodified work than lower grades [r12]" },
      { grade: "KD-V", description: "Fracture-dislocation. Modifiers: C = arterial injury, N = nerve injury.", prognosis: "Depends on fracture and neurovascular injury; vascular injury lowers return to work [r12]" }
    ]
  },

  timeframes: {
    summary: "Recovery is long. After emergency care and reconstruction (often staged), protected rehabilitation lasts months and return to demanding activity usually takes a year or more (clinical convention). Many people need work modifications and few return to high-level sport [r12].",
    healing: [
      { phase: "Emergency & inflammation", startDay: 0, endDay: 7, description: "Reduction, splinting, vascular assessment; bleeding and inflammation" },
      { phase: "Protection & early repair", startDay: 7, endDay: 42, description: "Scar and graft incorporation; brace, protected weight-bearing, early controlled motion" },
      { phase: "Proliferation & strengthening", startDay: 42, endDay: 180, description: "Graft revascularisation, progressive loading" },
      { phase: "Remodelling & nerve recovery", startDay: 180, endDay: 540, description: "Graft maturation and slow axonal regeneration" }
    ],
    milestones: [
      { label: "Ligament surgery (ideal window)", day: 21, note: "Early surgery (≤3 weeks) gave better outcomes than delayed surgery [r9]" },
      { label: "Full weight-bearing (typical)", day: 56 },
      { label: "Flexion ≥ 120° (stiffness check)", day: 84 },
      { label: "Start running (typical)", day: 180 },
      { label: "Return to sport (earliest, selected patients)", day: 365 }
    ],
    returnToSport: "Return to any sport occurs in about 54% overall and about 59% after surgical treatment, but only 22–33% return to high-level sport [r12]. Return is rarely before 12 months and depends on stability, strength, nerve function and the patient's goals. These are typical ranges; progression is criteria-based."
  },

  clinicalPresentation: {
    symptoms: [
      "Severe pain and inability to bear weight after a high-energy injury, or after a simple fall in a person with obesity",
      "The knee 'came out of place' and may have gone back in",
      "Numbness or tingling in the foot; difficulty lifting the foot",
      "A cold, pale or painful foot (vascular compromise)",
      "Gross instability in every direction once pain allows movement"
    ],
    signs: [
      "Obvious deformity, or a knee that looks normal but is unstable in multiple planes (spontaneously reduced)",
      "Absent, weak or asymmetrical dorsalis pedis and posterior tibial pulses; ABI < 0.90",
      "Popliteal swelling or haematoma; extensive bruising",
      "Foot drop and reduced sensation on the dorsum of the foot",
      "A skin dimple over the medial joint line (irreducible posterolateral dislocation)"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism and energy: vehicle, motorcycle, fall from height, sport collision, or minor fall in a person with obesity",
      "Was the knee deformed, and did it reduce by itself or by someone else?",
      "Foot sensation, ability to move the foot, colour and temperature",
      "Other injuries (head, chest, abdomen, other limbs) in high-energy trauma",
      "Anticoagulant use and venous thromboembolism risk factors"
    ],
    observation: ["Deformity, skin integrity (open injury, dimple sign)", "Colour and capillary refill of the foot", "Popliteal and calf swelling", "Position of rest: the knee may sag posteriorly or into varus/valgus"],
    palpation: ["Dorsalis pedis and posterior tibial pulses compared with the other side", "Calf and leg compartment tension", "Popliteal fossa for expanding haematoma", "Bony tenderness for associated fracture"],
    rangeOfMotion: ["Do not force range in the emergency setting", "After reconstruction: track extension and flexion weekly to catch early arthrofibrosis [r11]"],
    strength: ["Quadriceps activation", "Ankle dorsiflexion, eversion and great-toe extension (peroneal nerve)", "Plantarflexion and toe flexion (tibial nerve)"],
    neuro: ["Common peroneal nerve: dorsiflexion, eversion, great-toe extension, first web space and dorsal foot sensation", "Tibial nerve: plantarflexion, toe flexion, plantar sensation", "Document findings before and after any reduction or splinting"],
    functional: ["Not applicable acutely", "Later: gait, step-down, single-leg control and hop tests when cleared"],
    specialTests: [
      { name: "Ankle–brachial index (ABI)", purpose: "Screen for popliteal artery injury", procedure: "With a Doppler probe and cuff, measure systolic pressure at the ankle (dorsalis pedis or posterior tibial) on the injured side and divide by the brachial systolic pressure.", positive: "ABI < 0.90 indicates arterial injury and the need for vascular imaging and surgical review. In a prospective series, ABI < 0.90 had 100% sensitivity, specificity and positive predictive value for arterial injury requiring surgery [r4].", sensitivity: "100%", specificity: "100%", refs: ["r4"] },
      { name: "Serial pulse examination", purpose: "Detect delayed thrombosis from an intimal tear", procedure: "Palpate distal pulses and check capillary refill, colour and temperature repeatedly, comparing sides.", positive: "Any reduction or asymmetry in pulses or perfusion. Selective arteriography guided by physical examination was safe in a prospective series; serial examination for 48 hours is advised for KD-IV injuries [r5].", refs: [] },
      { name: "Multiplanar laxity examination (once safe)", purpose: "Identify which ligament complexes are torn (Schenck class)", procedure: "Lachman, posterior drawer, varus and valgus stress at 0° and 30°, and dial test, usually under anaesthesia or once pain allows.", positive: "Laxity of both cruciates with or without one or both collateral complexes [r1].", refs: [] }
    ],
    clinicalRules: [{ name: "ABI-guided vascular assessment", description: "In knee dislocation, measure the ABI in every patient. Hard signs of arterial injury (absent pulses, cold pale foot, expanding haematoma): go straight to vascular surgery without waiting for imaging (clinical convention). ABI < 0.90 or abnormal pulses: urgent vascular imaging and surgical review. ABI ≥ 0.90 with normal pulses: admit for serial examination [r4,r5]." }],
    outcomeMeasures: [
      { name: "IKDC Subjective Knee Form", use: "Knee function after multiligament reconstruction [r9]" },
      { name: "Lysholm score", use: "Symptoms and function; used in multiligament outcome reviews [r10]" },
      { name: "Tegner activity scale", use: "Activity level and return to work or sport [r12]" },
      { name: "Range of motion and stress radiographs", use: "Objective monitoring of stiffness and residual laxity" }
    ],
    imaging: [
      { modality: "Plain radiographs (before and after reduction)", indication: "All suspected dislocations", findings: "Direction of dislocation, congruent reduction, associated fractures (KD-V), avulsions (Segond, fibular head)" },
      { modality: "CT angiography (or arteriography)", indication: "ABI < 0.90, abnormal pulses or hard signs of vascular injury", findings: "Popliteal artery occlusion, intimal flap or transection (the ABI study used arteriography for ABI < 0.90 [r4]; CT angiography is current clinical practice)" },
      { modality: "MRI", indication: "Once the limb is safe, to map ligament, meniscal and cartilage injuries for surgical planning", findings: "Cruciate, collateral and capsular tears; posterolateral corner injury; bone bruises" },
      { modality: "Nerve conduction studies / EMG", indication: "Persisting peroneal nerve palsy at about 3 months", findings: "Degree of axonal loss and early signs of reinnervation" }
    ]
  },

  differentials: [
    { name: "Isolated PCL injury", id: "pcl-injury", distinguishing: "Posterior laxity alone, with collaterals stable. Marked (grade III) posterior laxity should prompt a search for combined injury." },
    { name: "Posterolateral corner injury", id: "posterolateral-corner-injury", distinguishing: "Varus and external rotation laxity; may be part of a KD-I or KD-IIIL injury." },
    { name: "Tibial plateau fracture", id: "tibial-plateau-fracture", distinguishing: "Bony tenderness and fracture on radiographs. High-energy plateau fractures can be fracture-dislocations (KD-V) with the same neurovascular risks." },
    { name: "Lateral patellar dislocation", id: "patellar-dislocation", distinguishing: "Often confused by patients ('my knee dislocated'). The patella displaces laterally, the tibiofemoral joint is stable and neurovascular injury is rare." },
    { name: "Acute compartment syndrome", id: "acute-compartment-syndrome", distinguishing: "Can coexist after high-energy injury or revascularisation; pain on passive stretch and a tense compartment." },
    { name: "Tibial and fibular shaft fracture", id: "tibia-fibula-shaft-fracture", distinguishing: "Deformity is below the joint and radiographs show the fracture; check the knee for associated ligament injury." }
  ],
  redFlags: [
    "Hard signs of arterial injury (absent pulses, cold pale foot, expanding or pulsatile popliteal haematoma, bruit or thrill): immediate emergency and vascular surgery referral; delay risks limb loss (amputation followed 12% of vascular injuries in pooled data [r2]); no time limit is given in the sources reviewed, so treat as time-critical (clinical convention).",
    "ABI below 0.90, or pulses that weaken over the first 48 hours: urgent CT angiography and vascular review [r4,r5].",
    "Severe pain out of proportion, a tense leg and pain on passive toe stretch, especially after revascularisation: suspect compartment syndrome and arrange emergency fasciotomy assessment [r3].",
    "A skin dimple over the medial joint line or a dislocation that will not reduce: urgent orthopaedic review for open reduction to protect the skin.",
    "New or worsening foot drop or numbness: document and refer urgently [r8].",
    "Calf swelling, chest pain or breathlessness during recovery: suspect DVT or pulmonary embolism (symptomatic PE in 5% of one trauma series) [r3]."
  ],

  management: {
    principles: "Emergency management comes first: reduce the knee, splint it, and document a full neurovascular examination with an ABI. ABI < 0.90 or abnormal pulses requires urgent vascular imaging and repair; otherwise the patient is observed with serial examinations [r4,r5]. Ligament management is individualised, but surgical treatment gives better function, return to work and return to sport than non-operative care, and surgery within about 3 weeks gives better outcomes than delayed surgery [r9,r10]. Reconstruction is preferred to repair, especially for the posterolateral corner [r9]. An external fixator is used when reduction cannot be maintained, with vascular repair, or in ultra-low-velocity dislocations in people with obesity, where reduction almost always needs external fixation [r7]. Other indications (vascular repair, open injury) are clinical convention. Rehabilitation protects the reconstructed structures in a hierarchy, with emerging evidence that many patients are over-protected, at the cost of stiffness [r11].",
    medical: [
      { name: "Urgent reduction, splinting and vascular assessment", description: "Closed reduction as soon as possible, splinting in slight flexion, ABI in all patients and CT angiography for ABI < 0.90 or abnormal pulses [r4].", evidence: "limited", recommendation: "recommended", refs: ["r4"] },
      { name: "Vascular repair and fasciotomy", description: "Popliteal artery repair or bypass for arterial injury (about 80% of vascular injuries are repaired), with prophylactic fasciotomy often performed after revascularisation [r2].", evidence: "limited", recommendation: "recommended", refs: ["r2"] },
      { name: "Multiligament reconstruction (single-stage or staged)", description: "Surgical reconstruction gives better outcomes than non-operative care; early surgery (≤3 weeks) is generally better than delayed surgery, and reconstruction is more reliable than repair [r9,r10].", evidence: "limited", recommendation: "recommended", refs: ["r9", "r10"] },
      { name: "External fixation", description: "Temporary spanning external fixator; in severely obese patients maintenance of reduction almost always requires one [r7]. Use when reduction cannot be held, after vascular repair or with open injuries (clinical convention).", evidence: "very-limited", recommendation: "consider", refs: ["r7"] },
      { name: "Non-operative treatment (brace or cast)", description: "Associated with lower rates of excellent/good outcomes and return to work and sport than surgery in active patients; reserved for patients unfit for surgery or with low demands [r9].", evidence: "limited", recommendation: "not-recommended", refs: ["r9"] },
      { name: "VTE prophylaxis", description: "Pharmacological and mechanical prophylaxis per trauma protocol given immobilisation and high-energy injury; symptomatic PE occurred in 5% of one trauma series.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Structured, protected post-operative rehabilitation", description: "Phase-based program guided by which structures need most protection (e.g. PCL and posterolateral reconstructions), with early quadriceps activation and controlled range of motion [r11].", evidence: "expert-opinion", recommendation: "recommended", refs: [] },
      { name: "Early controlled range of motion to prevent arthrofibrosis", description: "Prone or supported passive range of motion from early after surgery within surgeon limits; close monitoring of extension and flexion. Excessive protection may contribute to stiffness, but an accelerated approach has not been rigorously tested [r11].", evidence: "very-limited", recommendation: "recommended", refs: ["r11"] },
      { name: "Quadriceps activation strategies (NMES, cryotherapy, compression)", description: "Reduce arthrogenic muscle inhibition early [r13]; a narrative review of knee conditions generally, not MLKI-specific.", evidence: "very-limited", recommendation: "consider", refs: ["r13"] },
      { name: "Peroneal palsy management", description: "Ankle–foot orthosis, daily dorsiflexion stretching to prevent equinus (clinical convention), and serial nerve examination; a prolonged non-operative trial is recommended, with tendon transfer or orthosis if no recovery [r8].", evidence: "limited", recommendation: "recommended", refs: ["r8"] },
      { name: "Prolonged rigid immobilisation without motion", description: "Increases the risk of stiffness and quadriceps atrophy without clear stability benefit (expert opinion).", evidence: "expert-opinion", recommendation: "not-recommended", refs: [] },
      { name: "Graded return to work and sport", description: "Many patients return to work, often with modifications; return to high-level sport is uncommon, so set goals early and realistically [r12].", evidence: "limited", recommendation: "recommended", refs: ["r12"] }
    ],
    education: [
      "A dislocated knee can damage the main artery behind the knee, so blood flow is checked carefully and repeatedly at first.",
      "Most people need surgery to rebuild several ligaments, usually within the first few weeks.",
      "Recovery often takes a year or more. Early movement within safe limits matters because stiffness is a common problem.",
      "If the nerve to the foot was stretched, recovery is slow and can take months; a foot splint helps you walk safely meanwhile.",
      "Report a cold, pale or painful foot, increasing calf tightness, or breathlessness immediately."
    ]
  },

  rehab: {
    overview: "Rehabilitation follows reconstruction and is guided by the surgeon's protocol and the hierarchy of structures needing protection (PCL and posterolateral or medial reconstructions usually take priority over the ACL) [r11]. Typical early restrictions (clinical convention) include a hinged brace, protected weight-bearing for about 6 weeks, prone or supported range of motion to avoid posterior tibial sag, and no resisted hamstring work. Progress on criteria (quiet knee, range, quadriceps control, stable laxity), and watch closely for arthrofibrosis and nerve or vascular complications.",
    stages: [
      {
        name: "Protect, activate & move",
        timeframe: "Weeks 0–6 post-reconstruction",
        goals: ["Protect grafts and repairs", "Full passive extension and progressive flexion to ~90°", "Quadriceps activation", "Manage oedema, pain and foot drop"],
        precautions: ["Brace and weight-bearing per surgeon (often touch-weight-bearing for 6 weeks)", "Support the proximal tibia to prevent posterior sag; prone flexion", "No varus/valgus stress or resisted hamstring work", "Monitor pulses, compartments, wounds, calf (DVT) and nerve function"],
        exercises: [
          { name: "Quadriceps sets", dosage: "10 × 10 s, 3–4 times daily", figure: { pose: "ex-quad-set", view: "lateral", props: ["mat"] } },
          { name: "Straight-leg raise in brace", dosage: "3 × 10", figure: { pose: "ex-straight-leg-raise", view: "lateral", props: ["mat"] } },
          { name: "Prone passive knee flexion", dosage: "2 × 10, 2–3 times daily within limits", cues: "Strap or therapist lifts the shin", figure: { pose: "lie-prone", view: "lateral", props: ["mat"] } },
          { name: "Ankle pumps and calf/dorsiflexion stretch", dosage: "3 × 20 hourly; stretch 3 × 30 s daily", cues: "Prevents equinus with a peroneal palsy", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: ["chair"] } },
          { name: "NMES-assisted quadriceps contraction", dosage: "10–15 contractions daily" }
        ],
        progressionCriteria: ["Full passive extension", "Flexion ≥ 90°", "Straight-leg raise without lag", "Wounds healed and limb neurovascularly stable"]
      },
      {
        name: "Restore range, gait & strength",
        timeframe: "Weeks 6–12",
        goals: ["Progress to full weight-bearing", "Flexion ≥ 120°", "Normal gait (AFO if needed)", "Closed-chain strength"],
        precautions: ["Closed-chain work in a limited arc (about 0–60°) to protect the PCL", "Still no resisted hamstring curls", "Flag flexion < 90° at 8–12 weeks for surgeon review (arthrofibrosis)"],
        exercises: [
          { name: "Stationary bike, low resistance", dosage: "10–20 min daily once flexion allows" },
          { name: "Mini squat / wall sit (0–60°)", dosage: "3 × 12 or 3 × 30–45 s", figure: { pose: "ex-wall-sit", view: "lateral", props: ["wall"] } },
          { name: "Leg press (0–60°)", dosage: "3 × 10–12" },
          { name: "Weight-shift and single-leg balance", dosage: "3 × 30 s", figure: { pose: "ex-single-leg-balance", view: "anterior" } },
          { name: "Double-leg calf raise", dosage: "3 × 15", figure: { pose: "ex-calf-raise", view: "lateral" } }
        ],
        progressionCriteria: ["Full weight-bearing with normal gait", "Flexion ≥ 120°", "Quadriceps LSI ≥ 60–70%", "No increase in laxity on examination"]
      },
      {
        name: "Strength & control",
        timeframe: "Months 3–6",
        goals: ["Progressive strength of quadriceps, hip and (gradually) hamstrings", "Single-leg control", "Begin running toward month 6 if criteria met"],
        precautions: ["Introduce hamstring loading gradually (bridges first)", "Avoid pivoting and contact"],
        exercises: [
          { name: "Squat progressing depth and load", dosage: "4 × 8", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-ups and step-downs", dosage: "3 × 10", figure: { pose: "ex-step-down", view: "anterior", props: ["step"] } },
          { name: "Split squat", dosage: "3 × 8 each side", figure: { pose: "ex-split-squat", view: "lateral", props: ["dumbbell"] } },
          { name: "Bridge progressing to single-leg bridge", dosage: "3 × 12", figure: { pose: "ex-single-leg-bridge", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Quadriceps LSI ≥ 80%", "Single-leg squat with good control", "Pain-free walking and stairs", "Surgeon clearance for running"]
      },
      {
        name: "Function, work & sport",
        timeframe: "Months 6–12+",
        goals: ["Running, landing and agility (if appropriate)", "Return to work with or without modifications", "Long-term strength maintenance"],
        precautions: ["Return to pivoting or contact sport only after surgeon review, typically ≥ 12 months", "Set realistic goals: high-level sport return is uncommon [r12]"],
        exercises: [
          { name: "Walk–run progression", dosage: "Every second day, building to 20–30 min" },
          { name: "Jump and hop landings", dosage: "3–4 × 5", figure: { pose: "ex-hop", view: "lateral" } },
          { name: "Work-specific tasks (lifting, kneeling, ladders)", dosage: "Graded within sessions", figure: { pose: "lift-squat", view: "lateral" } },
          { name: "Heavy strength maintenance", dosage: "2×/week" }
        ],
        progressionCriteria: ["Strength and hop LSI ≥ 85–90% for sport", "Stable laxity", "Safe gait and orthotic strategy if peroneal palsy persists", "Shared decision with surgeon"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Usually not before about 12 months after reconstruction, and with surgeon clearance (clinical convention)",
      "Full or functional range of motion without effusion",
      "Stable multiplanar laxity examination",
      "Quadriceps and hamstring strength ≥ 90% of the other side",
      "Hop test battery ≥ 90% symmetry",
      "Adequate dorsiflexion strength, or a safe orthotic solution"
    ],
    tests: ["Isokinetic or hand-held dynamometry LSI", "Hop test battery", "Stress radiographs", "IKDC Subjective Knee Form and Tegner scale"]
  },
  prognosis: "Function after multiligament knee injury is usually good enough for daily life and most work, but rarely normal. In a systematic review of 524 patients, 53.6% returned to any sport (59.1% in surgically treated cohorts), 22–33% to high-level sport, 88.4% to any work and 62.1% to work with little or no modification; obesity, non-operative treatment, higher Schenck grade and vascular injury predicted poorer outcomes [r12]. Vascular injury carried a 12% amputation rate in pooled data [r2]. About half of complete peroneal nerve stretch injuries recover spontaneously; the rest need an orthosis or tendon transfer [r8]. Stiffness, residual laxity and post-traumatic osteoarthritis are common long-term problems.",
  prevention: [
    "Road safety measures (seat belts, motorcycle protective equipment) reduce high-energy knee trauma (general advice; no knee-specific trials).",
    "Weight management may reduce the risk of ultra-low-velocity dislocation in people with severe obesity (expert opinion)."
  ],
  clinicalPearls: [
    "A knee with gross laxity in more than one plane is a dislocated knee until proven otherwise, even if it looks normal [r1].",
    "A palpable pulse does not exclude arterial injury. Measure the ABI in every case and repeat the vascular examination [r4,r5].",
    "Consider dislocation in a person with obesity who 'just fell' and cannot weight-bear; neurovascular injury is common in these low-energy injuries [r6].",
    "Posterolateral injury and peroneal palsy travel together. Check the nerve before and after every intervention [r3].",
    "Stiffness is the enemy after reconstruction. Measure range at every visit and escalate early if progress stalls [r11].",
    "Set expectations early: most people return to work, but few return to high-level sport [r12]."
  ],
  related: ["pcl-injury", "posterolateral-corner-injury", "acl-rupture", "common-peroneal-nerve-injury", "acute-compartment-syndrome", "tibial-plateau-fracture"],

  references: [
    { id: "r1", citation: "Ockuly AC, Imada AO, Richter DL, et al. Initial evaluation and classification of knee dislocations. Sports Med Arthrosc Rev. 2020;28(3):87-93.", pmid: "32740459", doi: "10.1097/JSA.0000000000000271", type: "narrative-review", year: 2020 },
    { id: "r2", citation: "Medina O, Arom GA, Yeranosian MG, et al. Vascular and nerve injury after knee dislocation: a systematic review. Clin Orthop Relat Res. 2014;472(9):2621-9.", pmid: "24554457", doi: "10.1007/s11999-014-3511-3", type: "systematic-review", year: 2014 },
    { id: "r3", citation: "Becker EH, Watson JD, Dreese JC. Investigation of multiligamentous knee injury patterns with associated injuries presenting at a level I trauma center. J Orthop Trauma. 2013;27(4):226-31.", pmid: "22955332", doi: "10.1097/BOT.0b013e318270def4", type: "cohort", year: 2013 },
    { id: "r4", citation: "Mills WJ, Barei DP, McNair P. The value of the ankle-brachial index for diagnosing arterial injury after knee dislocation: a prospective study. J Trauma. 2004;56(6):1261-5.", pmid: "15211135", doi: "10.1097/01.ta.0000068995.63201.0b", type: "diagnostic-accuracy", year: 2004 },
    { id: "r5", citation: "Stannard JP, Sheils TM, Lopez-Ben RR, et al. Vascular injuries in knee dislocations: the role of physical examination in determining the need for arteriography. J Bone Joint Surg Am. 2004;86(5):910-5.", pmid: "15118031", type: "cohort", year: 2004 },
    { id: "r6", citation: "Vaidya R, Roth M, Nanavati D, et al. Low-velocity knee dislocations in obese and morbidly obese patients. Orthop J Sports Med. 2015;3(4):2325967115575719.", pmid: "26665048", doi: "10.1177/2325967115575719", type: "cohort", year: 2015 },
    { id: "r7", citation: "Smith PJ, Azar FM. Knee dislocations in the morbidly obese patient. Sports Med Arthrosc Rev. 2020;28(3):110-5.", pmid: "32740463", doi: "10.1097/JSA.0000000000000273", type: "narrative-review", year: 2020 },
    { id: "r8", citation: "Ridley TJ, McCarthy MA, Bollier MJ, et al. The incidence and clinical outcomes of peroneal nerve injuries associated with posterolateral corner injuries of the knee. Knee Surg Sports Traumatol Arthrosc. 2018;26(3):806-11.", pmid: "28160014", doi: "10.1007/s00167-016-4417-2", type: "cohort", year: 2018 },
    { id: "r9", citation: "Levy BA, Dajani KA, Whelan DB, et al. Decision making in the multiligament-injured knee: an evidence-based systematic review. Arthroscopy. 2009;25(4):430-8.", pmid: "19341932", doi: "10.1016/j.arthro.2009.01.008", type: "systematic-review", year: 2009 },
    { id: "r10", citation: "Vicenti G, Solarino G, Carrozzo M, et al. Major concern in the multiligament-injured knee treatment: a systematic review. Injury. 2019;50 Suppl 2:S89-S94.", pmid: "30797544", doi: "10.1016/j.injury.2019.01.052", type: "systematic-review", year: 2019 },
    { id: "r11", citation: "Lynch AD, Chmielewski T, Bailey L, et al. Current concepts and controversies in rehabilitation after surgery for multiple ligament knee injury. Curr Rev Musculoskelet Med. 2017;10(3):328-45.", pmid: "28779476", doi: "10.1007/s12178-017-9425-4", type: "narrative-review", year: 2017 },
    { id: "r12", citation: "Everhart JS, Du A, Chalasani R, et al. Return to work or sport after multiligament knee injury: a systematic review of 21 studies and 524 patients. Arthroscopy. 2018;34(5):1708-16.", pmid: "29429563", doi: "10.1016/j.arthro.2017.12.025", type: "systematic-review", year: 2018 },
    { id: "r13", citation: "Rice DA, McNair PJ. Quadriceps arthrogenic muscle inhibition: neural mechanisms and treatment perspectives. Semin Arthritis Rheum. 2010;40(3):250-66.", pmid: "19954822", doi: "10.1016/j.semarthrit.2009.10.001", type: "narrative-review", year: 2010 }
  ],

  animation: {
    title: "How a knee dislocation happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "lateral", environment: "pitch",
        actors: [{ id: "athlete", kit: "athlete" }, { id: "opponent", kit: "opponent", facing: "left" }],
        keyframes: [
          { t: 0, actor: "athlete", pose: "run-midstance", root: { x: -40 } },
          { t: 1.4, actor: "athlete", pose: "stand", joints: { kneeR: 2, trunk: 10 }, root: { x: -15 } },
          { t: 2.4, actor: "athlete", pose: "stand", joints: { kneeR: -25, hipR: -5, trunk: -10 }, root: { x: -18 }, ease: "in" },
          { t: 3.4, actor: "athlete", pose: "stand", joints: { kneeR: -30, trunk: -25 }, root: { x: -25 } },
          { t: 5.0, actor: "athlete", pose: "fall-backward", root: { x: -50 } },
          { t: 0, actor: "opponent", pose: "run-contact", root: { x: 160 } },
          { t: 1.4, actor: "opponent", pose: "sprint-drive", root: { x: 70 } },
          { t: 2.4, actor: "opponent", pose: "tackle-low", root: { x: 30 }, ease: "in" },
          { t: 4.0, actor: "opponent", pose: "tackle-low", root: { x: 44 } },
          { t: 5.0, actor: "opponent", pose: "kneel", joints: { trunk: 14 }, root: { x: 62 } }
        ],
        props: [{ id: "ball", type: "ball-rugby", attach: "handL" }],
        forces: [
          { t: [2.2, 3.8], at: "kneeR", dir: "backward", label: "Hyperextension force", size: "l" },
          { t: [2.4, 3.8], at: "shinR", dir: "forward", label: "Tibia shifts forward" }
        ],
        highlights: [{ t: [2.4, 6], at: "kneeR" }],
        impacts: [{ t: 2.5, at: "kneeR" }],
        slowmo: [{ t: [2.0, 3.3], rate: 0.3 }],
        captions: [
          { t: 0, text: "A rugby player carries the ball with the right foot planted and the knee straight." },
          { t: 1.4, text: "A defender drives low into the front of the knee." },
          { t: 2.2, text: "The knee is forced into severe hyperextension against the fixed foot." },
          { t: 3.0, text: "The posterior capsule and both cruciates fail and the tibia dislocates forward." },
          { t: 4.4, text: "The knee may slip back into place, looking normal while the leg's blood supply is at risk." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "kneeR",
        captions: [{ t: 0, text: "Zooming into the right knee from the side; the popliteal artery runs behind the joint." }]
      },
      {
        type: "closeup", label: "Inside the knee", duration: 10, scene: "knee-sagittal",
        actions: [
          { t: 0, do: "highlight", target: "pcl" },
          { t: 0.1, do: "highlight", target: "acl" },
          { t: 0.3, do: "label", target: "capsule", text: "Posterior capsule" },
          { t: 0.8, do: "arrow", at: "tibialPlateauAnterior", dir: "anterior", label: "Tibia forced forward", size: "l" },
          { t: 1.0, do: "stretch", target: "capsule", amount: 0.4, dur: 1.2 },
          { t: 1.2, do: "stretch", target: "pcl", amount: 0.4, dur: 1.2 },
          { t: 1.4, do: "stretch", target: "acl", amount: 0.35, dur: 1.2 },
          { t: 2.5, do: "tear", target: "capsule" },
          { t: 2.6, do: "tear", target: "pcl", grade: 3, at: 0.5 },
          { t: 2.8, do: "tear", target: "acl", grade: 3, at: 0.5 },
          { t: 2.8, do: "impact", at: "jointCentre" },
          { t: 2.9, do: "move", target: "tibia", dir: "anterior", amount: 0.6, dur: 0.6 },
          { t: 3.4, do: "label", target: "pcl", text: "Both cruciates ruptured" },
          { t: 4.2, do: "arrow", at: "poplitealFossa", dir: "inferior", label: "Popliteal artery stretched", size: "m" },
          { t: 4.4, do: "pulse", target: "capsule" },
          { t: 5.4, do: "bleed", target: "jointSpace" },
          { t: 6.6, do: "reset", target: "tibia", dur: 0.8 },
          { t: 7.0, do: "label", target: "tibia", text: "Spontaneous reduction: looks normal" },
          { t: 7.8, do: "camera", at: "poplitealFossa", zoom: 1.6, dur: 1 },
          { t: 8.2, do: "pain", at: "poplitealFossa" },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "Viewed from the side: the PCL lies behind the ACL, and the posterior capsule closes the joint behind." },
          { t: 0.8, text: "Hyperextension tears the posterior capsule first, then the cruciate ligaments." },
          { t: 2.9, text: "With both cruciates gone, the tibia dislocates forward in front of the femur." },
          { t: 4.2, text: "The popliteal artery, tethered above and below the knee, is stretched and may tear or clot." },
          { t: 5.4, text: "Bleeding fills the joint and soft tissues; the capsule tear lets fluid escape into the calf." },
          { t: 6.6, text: "The knee often relocates by itself, hiding how severe the injury is." },
          { t: 7.8, text: "Check pulses and measure the ankle–brachial index in every case, and repeat the checks." }
        ]
      },
      {
        type: "micro", label: "Nerve injury", duration: 10, tissue: "nerve",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.4, stage: "ischaemia" }, { t: 3.0, stage: "demyelination" },
          { t: 4.6, stage: "axonal-injury" }, { t: 6.3, stage: "wallerian-degeneration" }, { t: 8.0, stage: "regeneration" }
        ],
        timeLabels: [{ t: 1.4, text: "Moment of injury" }, { t: 6.3, text: "Days – weeks" }, { t: 8.0, text: "Months" }],
        captions: [
          { t: 0, text: "The common peroneal nerve winds around the fibular neck, close to the posterolateral knee." },
          { t: 1.4, text: "Traction injures a segment of nerve and its small vessels, starving it of oxygen." },
          { t: 3.0, text: "Milder stretch damages the myelin sheath only: conduction blocks but axons survive." },
          { t: 4.6, text: "Greater stretch tears axons over a long segment of nerve." },
          { t: 6.3, text: "Below the tear, axons and myelin break down and macrophages clear the debris." },
          { t: 8.0, text: "Axons regrow slowly over months; about half of complete stretch injuries recover." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "LL4" }
};
