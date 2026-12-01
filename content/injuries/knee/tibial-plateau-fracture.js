export default {
  id: "tibial-plateau-fracture",
  name: "Tibial plateau fracture",
  shortName: "Tibial plateau fracture",
  aka: ["proximal tibial fracture", "intra-articular tibial fracture", "bumper fracture", "fender fracture", "Schatzker fracture", "split-depression fracture"],
  region: "knee",
  tissues: ["bone", "cartilage", "meniscus", "ligament"],
  onset: "acute",
  mechanismType: ["fall", "collision", "compression"],
  populations: ["women over 50 (low-energy falls)", "men under 50 (high-energy trauma)", "pedestrians struck by vehicles", "skiers"],
  sports: ["skiing", "motorcycling", "horse riding"],
  urgency: "emergency",
  summary: "An intra-articular proximal tibial fracture from axial load with valgus or varus, after a low-energy fall in older adults or high-energy trauma. Soft tissue injury is very common; watch for compartment syndrome.",
  keyFacts: [
    { label: "Incidence", value: "About 10 per 100,000 per year; peaks at 40–60 years" },
    { label: "Classification", value: "Schatzker I–VI (lateral split → bicondylar)" },
    { label: "Key test", value: "Ottawa knee rules to trigger radiographs (Sn 0.99)" },
    { label: "Imaging", value: "Radiographs then CT for fracture planning; MRI shows soft tissue injury" },
    { label: "Typical recovery", value: "Protected weight-bearing 6–12 weeks; return to sport ~7 months or longer" },
    { label: "Return to sport", value: "About 70% return overall" }
  ],
  overview: "Tibial plateau fractures are intra-articular fractures of the weight-bearing surface of the proximal tibia. They have a bimodal pattern: high-energy injuries in younger men and low-energy falls in older women with osteoporotic bone, with an overall incidence of about 10 per 100,000 per year [r1]. The fracture pattern, described by the Schatzker classification, reflects the direction of force: axial load with valgus produces lateral plateau split and depression fractures, while varus and high-energy axial loads produce medial and bicondylar fractures [r2].\n\nThese are not simply bone injuries. On MRI, almost every operatively treated plateau fracture has associated soft tissue injury, most often to the lateral meniscus, the cruciate and collateral ligaments and the posterolateral corner [r3]. Acute compartment syndrome complicates about 3% overall and is more frequent in bicondylar (Schatzker VI) fractures [r4]. Physiotherapists see these patients after fixation or during non-operative management, where the priorities are early range of motion, protected and progressive weight-bearing, quadriceps recovery and recognition of complications [r8].",

  epidemiology: {
    text: "In a population-based Danish study, the incidence of tibial plateau fractures was 10.3 per 100,000 per year, the mean age was 52.6 years, and the most common pattern was the lateral split-depression (AO 41-B3, 35%). Men under 50 had a higher incidence than women, but incidence rose sharply in women over 50, consistent with osteoporotic fractures from low-energy falls [r1]. In an MRI study of operatively treated fractures, the lateral split-depression (Schatzker II) was the most common pattern (60%) [r3]. Plateau fractures also accompany a quarter of multiligament knee injuries in major trauma [r12].",
    riskFactors: {
      intrinsic: [
        "Female sex and age over 50 (incidence rises markedly [r1]; osteoporosis is the likely reason, potentially modifiable through bone health)",
        "Male sex under 50 (higher incidence than women [r1]; high-energy exposure is the likely reason)",
        "Low bone mineral density and falls risk (modifiable)"
      ],
      extrinsic: [
        "Falls from standing height or from height",
        "Pedestrian struck by a vehicle bumper at knee height",
        "Motor vehicle and motorcycle crashes",
        "Skiing and other high-speed sports"
      ]
    }
  },

  mechanism: {
    summary: "Most plateau fractures result from an axial load through the extended or slightly flexed knee combined with a valgus (or, less often, varus) force. The femoral condyle acts like a hammer on the plateau below it: valgus drives the lateral femoral condyle into the lateral plateau, splitting the cortex and depressing the articular surface. In dense young bone the plateau tends to split; in osteoporotic bone it tends to depress. Varus loading produces medial plateau fractures, which are often higher energy and may be fracture-dislocations; pure high-energy axial loads produce bicondylar fractures [r2].",
    sequence: [
      "The person lands on, or is struck on, the leg with the knee extended or slightly flexed and the foot fixed.",
      "Body weight (or impact energy) is transmitted axially down the femur.",
      "A valgus force (e.g. a bumper striking the lateral knee, or landing with the knee collapsing inward) concentrates load on the lateral compartment.",
      "The lateral femoral condyle impacts the lateral tibial plateau, which is weaker than the medial side.",
      "The cortex splits (Schatzker I) and/or the articular surface is driven down into the soft metaphyseal bone (II–III).",
      "The lateral meniscus may be torn or trapped in the fracture, and the MCL is stretched on the tension (medial) side [r3].",
      "A lipohaemarthrosis forms as marrow fat and blood leak into the joint; the person cannot weight-bear."
    ],
    variants: [
      { name: "Low-energy fall in older adults", description: "A fall from standing height with a valgus twist in osteoporotic bone, typically producing depression or split-depression fractures (clinical convention)." },
      { name: "Bumper (fender) injury", description: "A car bumper strikes the lateral knee of a standing pedestrian, driving it into valgus with axial load." },
      { name: "High-energy axial load", description: "Falls from height or vehicle crashes producing bicondylar fractures (Schatzker V–VI) with high compartment syndrome risk [r4]." },
      { name: "Varus / fracture-dislocation", description: "Medial plateau fractures (Schatzker IV) from varus load can be fracture-dislocations and may carry neurovascular risk (clinical convention). In a series of multiligament knee injuries, 25% had an ipsilateral tibial plateau fracture and 21% had arterial injury [r12]." }
    ]
  },

  anatomy: {
    text: "The tibial plateau consists of the medial and lateral condyles separated by the intercondylar eminence (tibial spines), where the cruciates attach. The medial plateau is larger, concave and stronger; the lateral plateau is smaller, convex and higher, and more often fractures. Each plateau is covered by hyaline cartilage and a meniscus, which together share load. Beneath the thin subchondral plate lies cancellous metaphyseal bone that compacts easily under load, which is why depressed fragments stay depressed and need elevation and bone graft or substitute. The anterior and lateral compartments of the leg lie just below the plateau and the common peroneal nerve winds around the fibular neck (standard anatomy). Compartment syndrome is a recognised complication [r4].",
    structures: [
      { name: "Lateral tibial plateau", role: "Convex weight-bearing surface of the lateral compartment; the most commonly fractured part [r3]" },
      { name: "Medial tibial plateau", role: "Larger, stronger surface carrying most load; fractures here imply higher energy [r2]" },
      { name: "Articular cartilage", role: "Distributes load; injured at impact and the main driver of post-traumatic osteoarthritis" },
      { name: "Menisci", role: "Share and spread load; the lateral meniscus is often torn or trapped in the fracture [r3]" },
      { name: "Collateral and cruciate ligaments", role: "Stability; injured in most operative fractures [r3]" },
      { name: "Leg compartments and common peroneal nerve", role: "At risk from swelling (compartment syndrome) and stretch in high-energy fractures [r4]" }
    ]
  },

  pathophysiology: {
    tissueDamage: "The plateau fails when compressive and shear loads exceed the strength of the subchondral plate and cancellous bone. Cortical splitting and articular depression disrupt joint congruity; a step or gap in the cartilage surface and malalignment both concentrate load and accelerate degeneration. The impact also kills chondrocytes and damages cartilage matrix beyond the visible fracture. Fracture healing in this metaphyseal bone is generally reliable when fragments are reduced and stabilised, but depressed fragments can subside if loaded too early, and articular damage remains (clinical convention). Joint damage matters long term: arthroplasty risk after operative fixation was raised in a matched cohort [r10].\n\nSoft tissue injury is the rule rather than the exception. In 103 operatively treated fractures, only 1% had no soft tissue injury on MRI; 77% had a complete tear or avulsion of at least one cruciate or collateral ligament, 91% had lateral meniscus pathology, 44% medial meniscus tears and 68% posterolateral corner injury [r3]. Bleeding and swelling within the tight leg compartments can raise pressure enough to cause acute compartment syndrome, which occurred in 3.1% of 1119 fractures and was associated with younger age and Schatzker VI fractures [r4].",
    structures: [
      { name: "Tibial plateau (bone)", effect: "Split, depression or both; bicondylar fractures may separate the metaphysis from the diaphysis [r2]" },
      { name: "Articular cartilage", effect: "Impact injury, steps and gaps; long-term risk of osteoarthritis and arthroplasty [r10]" },
      { name: "Lateral meniscus", effect: "Torn, detached or incarcerated in the fracture in most operative cases [r3]" },
      { name: "Ligaments and posterolateral corner", effect: "Cruciate or collateral tear/avulsion in 77% and PLC injury in 68% of operative fractures [r3]" },
      { name: "Leg compartments", effect: "Acute compartment syndrome in about 3%, more often with Schatzker VI fractures [r4]" }
    ],
    muscles: [
      { name: "Quadriceps", effect: "Arthrogenic muscle inhibition can follow knee injury and surgery [r11]; atrophy is expected with pain and weeks of protected weight-bearing (clinical convention)." },
      { name: "Calf and hip muscles", effect: "Disuse atrophy during non-weight-bearing; calf weakness contributes to gait deficits." },
      { name: "Anterior and lateral compartment muscles", effect: "Ischaemic injury if compartment syndrome develops; necrosis and contracture if decompression is delayed [r4]." }
    ],
    cellular: [
      { phase: "Haematoma & inflammation", timing: "0–7 days", description: "Fracture haematoma forms; platelets and inflammatory cells release cytokines and growth factors that recruit mesenchymal cells. Marrow fat and blood fill the joint (lipohaemarthrosis)." },
      { phase: "Repair (soft then hard callus)", timing: "1–12 weeks", description: "Mesenchymal cells differentiate into chondroblasts and osteoblasts. In well-fixed cancellous metaphyseal bone, healing is largely direct, with little visible external callus; the depressed area may be supported by graft or substitute." },
      { phase: "Remodelling", timing: "3 months – 2 years", description: "Woven bone is replaced by lamellar bone along lines of stress. Damaged articular cartilage does not regenerate and is replaced at best by fibrocartilage." }
    ],
    systems: [
      { system: "Vascular", effect: "Compartment syndrome, popliteal artery injury in fracture-dislocations, and venous thromboembolism during immobilisation [r4,r12]." },
      { system: "Nervous system", effect: "Pain, quadriceps inhibition [r11] and, in high-energy fractures, common peroneal nerve injury." },
      { system: "Musculoskeletal chain", effect: "Weeks of protected weight-bearing cause generalised lower-limb deconditioning, reduced balance and altered gait." },
      { system: "Endocrine / bone health", effect: "In older adults, a low-energy plateau fracture may be a fragility fracture and should prompt osteoporosis assessment (clinical convention; incidence rises in women over 50 [r1])." },
      { system: "Psychological", effect: "Fear of falling, prolonged time off work and uncertainty about return to sport may affect recovery (clinical convention)." }
    ]
  },

  grading: {
    system: "Schatzker classification",
    grades: [
      { grade: "Schatzker I", description: "Lateral plateau split without depression; typically younger patients with dense bone [r2].", prognosis: "Good if undisplaced (non-operative) or well fixed" },
      { grade: "Schatzker II", description: "Lateral split with depression of the articular surface; the most common type [r3].", prognosis: "Usually ORIF with elevation and grafting; meniscal injury common [r3]" },
      { grade: "Schatzker III", description: "Pure central depression of the lateral plateau, typically in osteoporotic bone; MRI suggests pure depression without any cortical split is rare [r3].", prognosis: "Elevation and support; risk of subsidence" },
      { grade: "Schatzker IV", description: "Medial plateau fracture, often higher energy; may be a fracture-dislocation with ligament and neurovascular injury (clinical convention).", prognosis: "Guarded; screen pulses and nerves" },
      { grade: "Schatzker V", description: "Bicondylar fracture with the metaphysis and diaphysis still in continuity.", prognosis: "Operative; higher complication risk" },
      { grade: "Schatzker VI", description: "Bicondylar fracture with metaphyseal–diaphyseal dissociation; highest energy.", prognosis: "Schatzker VI was a predictor of compartment syndrome [r4]; higher arthroplasty risk for bicondylar fractures [r10]" }
    ]
  },

  timeframes: {
    summary: "Bony union usually takes several months, and protected loading, cartilage injury and soft tissue damage can slow full recovery. In a systematic review, about 70% of people returned to sport after tibial plateau fracture, and the only study to report a return time gave a median of 6.9 months after ORIF; return times are poorly reported [r9].",
    healing: [
      { phase: "Haematoma & inflammation", startDay: 0, endDay: 7, description: "Fracture haematoma, swelling, compartment risk highest" },
      { phase: "Repair (callus / direct healing)", startDay: 7, endDay: 84, description: "Protected weight-bearing while bone unites; early range of motion" },
      { phase: "Remodelling", startDay: 84, endDay: 540, description: "Bone remodels; strength and function recover; cartilage changes persist" }
    ],
    milestones: [
      { label: "Knee flexion ≥ 90°", day: 28, note: "Early range of motion is encouraged after fixation [r8]; the 90° by about 4 weeks target is clinical convention" },
      { label: "Progressive weight-bearing begins (typical)", day: 42, note: "Earlier in selected cases per surgeon [r7]" },
      { label: "Full weight-bearing (typical)", day: 84 },
      { label: "Return to sport (median, ORIF)", day: 210, note: "Median 6.9 months in one study [r9]" },
      { label: "Return to demanding sport (typical upper range)", day: 365 }
    ],
    returnToSport: "About 70% of patients return to sport, with lower rates after open reduction and internal fixation (60%) and frame fixation (52%) than after arthroscopically assisted fixation (83%); the only reported median return time was 6.9 months after ORIF [r9]. Return is guided by union, strength and function rather than time."
  },

  clinicalPresentation: {
    symptoms: [
      "Immediate knee pain and inability to weight-bear after a fall, a jump or a blow to the side of the knee",
      "Rapid swelling of the knee and upper shin",
      "Pain on any attempt to move the knee",
      "In high-energy injuries: severe leg pain, numbness or tingling in the foot"
    ],
    signs: [
      "Tense haemarthrosis (lipohaemarthrosis on imaging)",
      "Bony tenderness over the proximal tibia and joint line",
      "Valgus or varus deformity or instability",
      "Inability to bear weight for four steps",
      "Bruising, abrasions or fracture blisters over the proximal leg"
    ]
  },

  assessment: {
    subjective: [
      "Mechanism and energy: fall from standing height, fall from height, pedestrian versus car, sport",
      "Ability to weight-bear immediately and since",
      "Leg pain out of proportion, numbness, tingling, or a cold foot",
      "Osteoporosis risk factors and previous fragility fractures",
      "After fixation: surgeon's weight-bearing and range-of-motion instructions, wound status, VTE prophylaxis"
    ],
    observation: ["Swelling, bruising, fracture blisters and skin integrity", "Alignment (valgus/varus)", "After fixation: wound healing and gait with aids"],
    palpation: ["Proximal tibia, joint lines and fibular head", "Compartment tension in the leg", "Distal pulses and capillary refill"],
    rangeOfMotion: ["Do not force range acutely before imaging (the Ottawa rules only ask whether the patient can flex to 90°)", "After fixation: measure flexion and extension at each session; aim for ≥ 90° flexion by about 4 weeks (clinical convention)"],
    strength: ["Quadriceps activation and lag", "Hip and ankle strength during protected weight-bearing", "Later: quadriceps and hamstring limb symmetry"],
    neuro: ["Common peroneal nerve function (dorsiflexion, eversion, dorsal foot sensation) in high-energy fractures"],
    functional: ["Gait with aids within weight-bearing limits", "Sit-to-stand, stairs, balance", "Later: single-leg squat, hop tests if returning to sport"],
    specialTests: [
      { name: "Ottawa knee rules", purpose: "Decide who needs radiographs after acute knee injury", procedure: "Radiograph if any one is present: age ≥ 55; isolated patellar tenderness; fibular head tenderness; inability to flex to 90°; inability to bear weight for four steps both immediately and in the emergency department.", positive: "Any criterion present: obtain radiographs. In a validation study the rule was 100% sensitive for 63 clinically important fractures [r6]; a meta-analysis found pooled sensitivity 0.99 and specificity 0.49 [r5].", sensitivity: "0.99 (95% CI 0.97–1.00)", specificity: "0.49 (95% CI 0.47–0.51)", lrNegative: "0.07", refs: ["r5", "r6"] },
      { name: "Compartment assessment (clinical)", purpose: "Detect evolving acute compartment syndrome", procedure: "Assess pain severity and progression, compartment firmness, and pain on passive stretch of the toes and ankle; repeat regularly in the first 48–72 hours.", positive: "Escalating pain out of proportion, pain on passive stretch and a tense compartment; late signs include sensory loss and weakness. Urgent surgical review.", refs: [] },
      { name: "Ligament stability examination (once safe)", purpose: "Identify associated ligament injuries", procedure: "Varus and valgus stress at 0° and 30°, Lachman and posterior drawer, usually under anaesthesia or after fixation.", positive: "Laxity indicating collateral, cruciate or posterolateral corner injury, which are common [r3].", refs: [] }
    ],
    clinicalRules: [{ name: "Ottawa knee rules", description: "Radiograph if age ≥ 55, isolated patellar tenderness, fibular head tenderness, inability to flex to 90°, or inability to bear weight for four steps [r5,r6]." }],
    outcomeMeasures: [
      { name: "KOOS", use: "Pain, symptoms, function, sport and quality of life after fracture" },
      { name: "Lower Extremity Functional Scale", use: "General lower-limb function during rehabilitation" },
      { name: "Lysholm score", use: "Knee function; widely reported after plateau fixation" },
      { name: "Range of motion and quadriceps strength", use: "Objective markers of recovery [r8]" }
    ],
    imaging: [
      { modality: "Plain radiographs (AP, lateral, obliques)", indication: "Ottawa rules positive or clinical suspicion", findings: "Split and depression fractures, lipohaemarthrosis (fat–fluid level on a cross-table lateral), alignment" },
      { modality: "CT", indication: "All displaced or operative fractures", findings: "Fragment number, depression depth and posterior involvement for surgical planning" },
      { modality: "MRI", indication: "Suspected occult fracture or significant soft tissue injury", findings: "Meniscal tears and incarceration, ligament and posterolateral corner injuries, which occur in nearly all operative fractures [r3]" },
      { modality: "CT angiography / ABI", indication: "Medial (Schatzker IV) or bicondylar fractures with abnormal pulses or fracture-dislocation", findings: "Popliteal artery injury" }
    ]
  },

  differentials: [
    { name: "ACL rupture", id: "acl-rupture", distinguishing: "Non-contact pivot with rapid haemarthrosis but able to bear some weight; no bony tenderness. A Segond fracture is an avulsion, not a plateau fracture." },
    { name: "Knee dislocation (multiligament injury)", id: "knee-dislocation", distinguishing: "Multiplanar laxity and neurovascular risk; medial plateau fracture-dislocations overlap with this injury." },
    { name: "MCL sprain", id: "mcl-sprain", distinguishing: "Valgus mechanism with medial ligament tenderness, can usually bear weight, and Ottawa rules are negative." },
    { name: "Patella fracture", id: "patella-fracture", distinguishing: "Tenderness and swelling over the patella, extensor lag; tibial plateau non-tender." },
    { name: "Tibial and fibular shaft fracture", id: "tibia-fibula-shaft-fracture", distinguishing: "Deformity and tenderness in the shaft rather than at the joint." },
    { name: "Articular cartilage or osteochondral injury", id: "articular-cartilage-defect-knee", distinguishing: "Haemarthrosis after a twist or impact with focal cartilage loss on MRI; no plateau fracture on CT." }
  ],
  redFlags: [
    "Severe or escalating leg pain, pain on passive toe stretch and tense compartments, especially with Schatzker VI or high-energy fractures: suspect acute compartment syndrome. Emergency surgical review for fasciotomy [r4].",
    "Absent or weak pulses, cold foot or ABI < 0.90 with a medial or bicondylar fracture: suspect popliteal artery injury. Emergency vascular assessment (arterial injury occurred in 21% of knees in one multiligament injury series [r12]).",
    "Foot drop or numbness on the dorsum of the foot: common peroneal nerve injury; document and refer urgently.",
    "Open wound over the fracture: open fracture requiring emergency antibiotics and surgery.",
    "After fixation: wound redness, discharge, fever or rising pain (infection); calf swelling or breathlessness (DVT/PE); new deformity or loss of range (loss of reduction). Arrange urgent medical review."
  ],

  management: {
    principles: "Undisplaced, stable fractures are treated non-operatively with early motion and protected weight-bearing. Displaced, depressed or unstable fractures are usually fixed to restore the articular surface, alignment and stability, with timing dictated by the soft tissues (temporary external fixation is common in high-energy fractures; clinical convention) [r2]. Associated meniscal and ligament injuries are frequent, so the surgeon should be aware of them [r3]. After fixation, early range of motion should be encouraged, post-operative immobilisation appears to offer no benefit, and early weight-bearing is increasingly used in selected cases; the surgeon's fixation determines the loading plan [r7,r8]. Older adults also need falls and bone-health assessment (clinical convention).",
    medical: [
      { name: "Open reduction and internal fixation (ORIF)", description: "Elevation of depressed fragments with bone graft or substitute and plate/screw fixation for displaced or unstable fractures; the most common operative treatment in the return-to-sport review [r9]. Support is observational (the 1979 case series [r2] had no readable abstract).", evidence: "limited", recommendation: "recommended", refs: ["r2", "r9"] },
      { name: "Arthroscopically assisted reduction and internal fixation (ARIF)", description: "For selected lateral split/depression fractures; associated with higher return-to-sport rates (83%) than ORIF (60%) in a systematic review of mainly observational studies [r9].", evidence: "limited", recommendation: "consider", refs: ["r9"] },
      { name: "Temporary spanning external fixation and staged surgery", description: "Used in high-energy fractures with poor soft tissues or compartment syndrome until definitive fixation is safe (clinical convention).", evidence: "expert-opinion", recommendation: "consider", refs: [] },
      { name: "Non-operative treatment", description: "Hinged brace, early range of motion and protected weight-bearing for undisplaced, stable fractures or patients unfit for surgery (clinical convention; the only source, r2, had no readable abstract).", evidence: "very-limited", recommendation: "consider", refs: ["r2"] },
      { name: "Fasciotomy for compartment syndrome", description: "Emergency decompression when compartment syndrome is diagnosed (clinical convention; r4 notes prompt fasciotomy but did not test it).", evidence: "expert-opinion", recommendation: "recommended", refs: ["r4"] },
      { name: "Osteoporosis assessment and VTE prophylaxis", description: "Bone-health investigation and treatment in older adults with low-energy fractures (clinical convention), and thromboprophylaxis per protocol during reduced mobility.", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    physio: [
      { name: "Early range-of-motion exercise", description: "Active and active-assisted knee flexion and extension started early after fixation (or as allowed in a brace), progressing range as the surgeon's protocol allows [r8].", evidence: "limited", recommendation: "recommended", refs: ["r8"] },
      { name: "Protected, progressive weight-bearing", description: "Traditionally touch- or partial weight-bearing for about 6–12 weeks (clinical convention); early weight-bearing can be considered safe and effective in selected cases [r7,r8]. Follow the surgeon's instructions.", evidence: "limited", recommendation: "recommended", refs: ["r7", "r8"] },
      { name: "Quadriceps strengthening and proprioceptive training", description: "Isometric then progressive quadriceps strengthening and balance training throughout rehabilitation [r8]. NMES may help overcome inhibition early [r11].", evidence: "limited", recommendation: "recommended", refs: ["r8", "r11"] },
      { name: "Prolonged post-operative immobilisation", description: "Immobilisation after plate fixation does not appear to benefit patients [r8]; stiffness is a recognised risk (clinical convention).", evidence: "limited", recommendation: "not-recommended", refs: ["r8"] },
      { name: "Gait retraining with aids and falls prevention", description: "Teach safe gait within weight-bearing limits and address falls risk in older adults (expert opinion).", evidence: "expert-opinion", recommendation: "recommended", refs: [] }
    ],
    education: [
      "This is a break into the knee joint itself, so the bone, cartilage and often the meniscus or ligaments are involved.",
      "Moving the knee early is safe and important, but loading must follow your surgeon's plan so the joint surface does not sink.",
      "Bone usually takes around 3 months or more to unite, but full recovery of strength and function often takes much longer (clinical convention).",
      "Report increasing leg pain, numbness, a cold foot, wound problems or calf swelling straight away.",
      "Some people develop knee arthritis years later; staying strong and active and keeping a healthy weight help."
    ]
  },

  rehab: {
    overview: "Rehabilitation is criteria- and surgeon-guided. Bone protection determines loading; range of motion starts early because stiffness is common and immobilisation has no proven benefit [r8]. Progress weight-bearing according to the fixation and radiographic healing (earlier weight-bearing is increasingly used in selected cases [r7]), then rebuild quadriceps strength, balance and function. Non-operatively managed undisplaced fractures follow the same stages, usually with a hinged brace.",
    stages: [
      {
        name: "Protect & move",
        timeframe: "Weeks 0–6",
        goals: ["Control swelling and pain", "Full extension and flexion ≥ 90° by about 4 weeks (clinical convention)", "Quadriceps activation", "Safe gait within weight-bearing limits"],
        precautions: ["Weight-bearing as prescribed (often touch or partial)", "No resisted varus/valgus loading", "Monitor compartments early, wound, calf (DVT) and nerve function"],
        exercises: [
          { name: "Quadriceps sets", dosage: "10 × 10 s, 3–4 times daily", figure: { pose: "ex-quad-set", view: "lateral", props: ["mat"] } },
          { name: "Heel slides (active-assisted flexion)", dosage: "2–3 × 15, 3 times daily", cues: "Slide smoothly; stop at a stretch, not pain", figure: { pose: "ex-heel-slide", view: "lateral", props: ["mat"] } },
          { name: "Straight-leg raise", dosage: "3 × 10 once no lag", figure: { pose: "ex-straight-leg-raise", view: "lateral", props: ["mat"] } },
          { name: "Seated ankle range of motion and calf pumps", dosage: "3 × 20 hourly", figure: { pose: "ex-ankle-alphabet", view: "lateral", props: ["chair"] } },
          { name: "Hip strengthening in lying (abduction, bridges within limits)", dosage: "3 × 10", figure: { pose: "ex-bridge", view: "lateral", props: ["mat"] } }
        ],
        progressionCriteria: ["Flexion ≥ 90° and full extension", "Straight-leg raise without lag", "Wound healed", "Surgeon clearance to progress weight-bearing"]
      },
      {
        name: "Load & restore gait",
        timeframe: "Weeks 6–12",
        goals: ["Progress to full weight-bearing", "Normal gait without aids", "Flexion ≥ 120°", "Closed-chain strength"],
        precautions: ["Progress weight-bearing in steps guided by symptoms and radiographs", "Avoid high impact"],
        exercises: [
          { name: "Stationary bike", dosage: "10–20 min daily, low resistance" },
          { name: "Weight-shift and mini squats (as weight-bearing allows)", dosage: "3 × 12", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Seated knee extension", dosage: "3 × 12", figure: { pose: "ex-knee-extension", view: "lateral", props: ["chair"] } },
          { name: "Double-leg calf raise", dosage: "3 × 15", figure: { pose: "ex-calf-raise", view: "lateral" } },
          { name: "Balance training", dosage: "3 × 30 s", figure: { pose: "ex-single-leg-balance", view: "anterior" } }
        ],
        progressionCriteria: ["Full weight-bearing without pain or limp", "Flexion ≥ 120°", "Radiographic union progressing", "Quadriceps LSI ≥ 60–70%"]
      },
      {
        name: "Strength & function",
        timeframe: "Months 3–6",
        goals: ["Quadriceps and hip strength", "Stairs, squatting and kneeling", "Return to work"],
        precautions: ["Introduce impact only after radiographic union and surgeon clearance"],
        exercises: [
          { name: "Leg press and squat with load", dosage: "3–4 × 8–10", figure: { pose: "ex-squat", view: "lateral" } },
          { name: "Step-ups and step-downs", dosage: "3 × 10", figure: { pose: "ex-step-down", view: "anterior", props: ["step"] } },
          { name: "Split squat", dosage: "3 × 8 each side", figure: { pose: "ex-split-squat", view: "lateral", props: ["dumbbell"] } },
          { name: "Sit-to-stand and functional tasks", dosage: "3 × 10" }
        ],
        progressionCriteria: ["Quadriceps LSI ≥ 80%", "Pain-free stairs and squat", "Surgeon clearance for impact"]
      },
      {
        name: "Return to sport & high-level activity",
        timeframe: "Months 6–12",
        goals: ["Running, landing and agility if appropriate", "Return to sport or demanding work"],
        precautions: ["Monitor effusion and pain with impact; adjust load"],
        exercises: [
          { name: "Walk–run progression", dosage: "Every second day, building to 20–30 min" },
          { name: "Jump and hop landings", dosage: "3 × 5", figure: { pose: "ex-hop", view: "lateral" } },
          { name: "Single-leg squat", dosage: "3 × 8", figure: { pose: "ex-single-leg-squat", view: "anterior" } }
        ],
        progressionCriteria: ["Strength and hop LSI ≥ 90%", "No effusion after impact sessions", "Confidence in the knee"]
      }
    ]
  },

  returnToSport: {
    criteria: [
      "Radiographic union and surgeon clearance",
      "Full or functional range of motion without effusion",
      "Quadriceps and hamstring strength ≥ 90% of the other side",
      "Hop test battery ≥ 90% symmetry with good landing quality",
      "Pain-free running and sport-specific drills"
    ],
    tests: ["Hand-held or isokinetic dynamometry LSI", "Hop test battery", "KOOS sport/recreation subscale"]
  },
  prognosis: "Most fractures unite, but function is often not fully restored. About 70% return to sport overall, with lower rates after ORIF and frame fixation [r9]. Post-traumatic osteoarthritis is a major long-term concern: 10 years after operative fixation, 7.3% had undergone total knee arthroplasty compared with 1.8% of matched controls (hazard ratio 5.29), with higher risk in older patients and bicondylar fractures [r10]. Associated meniscal and ligament injuries are common and may contribute to later symptoms [r3]. Compartment syndrome, infection and loss of reduction are the main early complications [r4].",
  prevention: [
    "Falls prevention and osteoporosis assessment and treatment in older adults with low-energy fractures (clinical convention).",
    "Road safety measures for pedestrians and motorcyclists (general advice)."
  ],
  clinicalPearls: [
    "An older adult who 'twisted the knee' and cannot weight-bear needs an X-ray: age ≥ 55 alone meets the Ottawa rules [r6].",
    "A fat–fluid level on a cross-table lateral radiograph means an intra-articular fracture until proven otherwise.",
    "Assume a soft tissue injury. Lateral meniscal and ligament injuries accompany almost every operative plateau fracture [r3].",
    "Schatzker VI fractures and younger patients have the highest compartment syndrome risk; listen to pain [r4].",
    "Move early, load as instructed. Stiffness is preventable, subsidence is avoidable [r7,r8].",
    "A medial plateau fracture may be a knee dislocation in disguise. Check pulses and nerves."
  ],
  related: ["knee-dislocation", "acl-rupture", "mcl-sprain", "meniscal-tear", "acute-compartment-syndrome", "articular-cartilage-defect-knee"],

  references: [
    { id: "r1", citation: "Elsoe R, Larsen P, Nielsen NP, et al. Population-based epidemiology of tibial plateau fractures. Orthopedics. 2015;38(9):e780-6.", pmid: "26375535", doi: "10.3928/01477447-20150902-55", type: "cohort", year: 2015 },
    { id: "r2", citation: "Schatzker J, McBroom R, Bruce D. The tibial plateau fracture. The Toronto experience 1968–1975. Clin Orthop Relat Res. 1979;(138):94-104.", pmid: "445923", type: "cohort", year: 1979 },
    { id: "r3", citation: "Gardner MJ, Yacoubian S, Geller D, et al. The incidence of soft tissue injury in operative tibial plateau fractures: a magnetic resonance imaging analysis of 103 patients. J Orthop Trauma. 2005;19(2):79-84.", pmid: "15677922", doi: "10.1097/00005131-200502000-00002", type: "cohort", year: 2005 },
    { id: "r4", citation: "Deng X, Hu H, Ye Z, et al. Predictors of acute compartment syndrome of the lower leg in adults following tibial plateau fractures. J Orthop Surg Res. 2021;16(1):502.", pmid: "34399816", doi: "10.1186/s13018-021-02660-7", type: "cohort", year: 2021 },
    { id: "r5", citation: "Sims JI, Chau MT, Davies JR. Diagnostic accuracy of the Ottawa Knee Rule in adult acute knee injuries: a systematic review and meta-analysis. Eur Radiol. 2020;30(8):4438-46.", pmid: "32222797", doi: "10.1007/s00330-020-06804-x", type: "meta-analysis", year: 2020 },
    { id: "r6", citation: "Stiell IG, Greenberg GH, Wells GA, et al. Prospective validation of a decision rule for the use of radiography in acute knee injuries. JAMA. 1996;275(8):611-5.", pmid: "8594242", type: "diagnostic-accuracy", year: 1996 },
    { id: "r7", citation: "Canton G, Sborgia A, Dussi M, et al. Early weight bearing in tibial plateau fractures treated with ORIF: a systematic review of literature. J Orthop Surg Res. 2022;17(1):261.", pmid: "35549974", doi: "10.1186/s13018-022-03156-8", type: "systematic-review", year: 2022 },
    { id: "r8", citation: "Iliopoulos E, Galanis N. Physiotherapy after tibial plateau fracture fixation: a systematic review of the literature. SAGE Open Med. 2020;8:2050312120965316.", pmid: "33133602", doi: "10.1177/2050312120965316", type: "systematic-review", year: 2020 },
    { id: "r9", citation: "Robertson GAJ, Wong SJ, Wood AM. Return to sport following tibial plateau fractures: a systematic review. World J Orthop. 2017;8(7):574-87.", pmid: "28808629", doi: "10.5312/wjo.v8.i7.574", type: "systematic-review", year: 2017 },
    { id: "r10", citation: "Wasserstein D, Henry P, Paterson JM, et al. Risk of total knee arthroplasty after operatively treated tibial plateau fracture: a matched-population-based cohort study. J Bone Joint Surg Am. 2014;96(2):144-50.", pmid: "24430414", doi: "10.2106/JBJS.L.01691", type: "cohort", year: 2014 },
    { id: "r11", citation: "Rice DA, McNair PJ. Quadriceps arthrogenic muscle inhibition: neural mechanisms and treatment perspectives. Semin Arthritis Rheum. 2010;40(3):250-66.", pmid: "19954822", doi: "10.1016/j.semarthrit.2009.10.001", type: "narrative-review", year: 2010 },
    { id: "r12", citation: "Becker EH, Watson JD, Dreese JC. Investigation of multiligamentous knee injury patterns with associated injuries presenting at a level I trauma center. J Orthop Trauma. 2013;27(4):226-31.", pmid: "22955332", doi: "10.1097/BOT.0b013e318270def4", type: "cohort", year: 2013 }
  ],

  animation: {
    title: "How a tibial plateau fracture happens",
    phases: [
      {
        type: "moi", label: "Mechanism", duration: 6, view: "anterior", environment: "stairs",
        actors: [{ id: "person", kit: "older-adult" }],
        keyframes: [
          { t: 0, pose: "stand", root: { x: -40, lift: 30, grounded: false } },
          { t: 1.2, pose: "stand", joints: { kneeR: 0, hipR: 8, shoulderL: 40, shoulderR: 30 }, root: { x: -20, lift: 12, grounded: false } },
          { t: 2.2, pose: "landing-stiff", joints: { kneeR: 18, hipR: -8, trunk: -10 }, root: { x: -10 }, ease: "in" },
          { t: 3.2, pose: "valgus-collapse", joints: { kneeR: 22, trunk: -14 }, root: { x: -6 } },
          { t: 4.8, pose: "fall-sideways", root: { x: 10 } }
        ],
        forces: [
          { t: [2.0, 3.6], at: "thighR", dir: "down", label: "Axial load (body weight)", size: "l" },
          { t: [2.1, 3.6], at: "kneeR", dir: "medial", label: "Valgus" }
        ],
        highlights: [{ t: [2.2, 6], at: "kneeR" }],
        impacts: [{ t: 2.3, at: "kneeR" }],
        slowmo: [{ t: [1.9, 3.0], rate: 0.3 }],
        captions: [
          { t: 0, text: "An older adult misses the bottom step." },
          { t: 1.2, text: "They land heavily on the right leg with the knee almost straight." },
          { t: 2.1, text: "Body weight drives straight down the femur as the knee buckles into valgus." },
          { t: 3.0, text: "The lateral femoral condyle hammers into the lateral tibial plateau." },
          { t: 4.2, text: "Immediate pain, rapid swelling and they cannot stand on the leg." }
        ]
      },
      {
        type: "zoom", label: "Zoom in", duration: 1.5, to: "kneeR",
        captions: [{ t: 0, text: "Zooming into the right knee from the front; lateral is on the left of the screen." }]
      },
      {
        type: "closeup", label: "Inside the knee", duration: 10, scene: "knee-anterior",
        actions: [
          { t: 0, do: "highlight", target: "tibia" },
          { t: 1.0, do: "arrow", at: "lateralFemoralCondyle", dir: "inferior", label: "Axial load", size: "l" },
          { t: 1.1, do: "arrow", at: "jointLineLateral", dir: "medial", label: "Valgus", size: "m" },
          { t: 2.4, do: "impact", at: "lateralTibialPlateau" },
          { t: 2.4, do: "fracture", target: "tibia", pattern: "oblique", at: "lateralTibialPlateau", displaced: true },
          { t: 2.6, do: "fracture", target: "tibia", pattern: "impaction", at: "lateralTibialPlateau", displaced: true },
          { t: 2.6, do: "bruise", target: "femur", at: "lateralFemoralCondyle" },
          { t: 3.0, do: "label", target: "tibia", text: "Split-depression (Schatzker II)" },
          { t: 3.8, do: "tear", target: "lateralMeniscus", pattern: "detachment", at: 0.5 },
          { t: 4.0, do: "label", target: "lateralMeniscus", text: "Lateral meniscus torn or trapped" },
          { t: 4.8, do: "stretch", target: "mcl", amount: 0.25, dur: 0.8 },
          { t: 5.6, do: "bleed", target: "jointSpace" },
          { t: 5.8, do: "label", target: "jointSpace", text: "Lipohaemarthrosis" },
          { t: 6.8, do: "camera", at: "lateralTibialPlateau", zoom: 1.7, dur: 1 },
          { t: 9.2, do: "camera", zoom: 1, dur: 0.8 }
        ],
        captions: [
          { t: 0, text: "The lateral tibial plateau is smaller and convex, so it fails first under valgus load." },
          { t: 1.0, text: "Axial load plus valgus concentrates force on the lateral compartment." },
          { t: 2.4, text: "The condyle splits the plateau and drives the joint surface down into soft cancellous bone." },
          { t: 3.8, text: "The lateral meniscus is torn or caught in the fracture in most operative cases." },
          { t: 4.8, text: "On the opposite side, the MCL is stretched by the valgus force." },
          { t: 5.6, text: "Blood and marrow fat leak into the joint: a fat–fluid level on X-ray." },
          { t: 6.8, text: "A step in the joint surface concentrates load; restoring it is the aim of fixation." }
        ]
      },
      {
        type: "micro", label: "Bone healing", duration: 10, tissue: "bone-fracture",
        stages: [
          { t: 0, stage: "healthy" }, { t: 1.2, stage: "fracture" }, { t: 2.6, stage: "haematoma" }, { t: 4.0, stage: "inflammation" },
          { t: 5.5, stage: "soft-callus" }, { t: 7.0, stage: "hard-callus" }, { t: 8.5, stage: "remodelling" }
        ],
        timeLabels: [{ t: 2.6, text: "Hours" }, { t: 4.0, text: "Days 0–7" }, { t: 5.5, text: "Weeks 1–4" }, { t: 7.0, text: "Weeks 4–12" }, { t: 8.5, text: "Months – years" }],
        captions: [
          { t: 0, text: "Healthy cancellous bone: a lattice of trabeculae under a thin subchondral plate." },
          { t: 1.2, text: "Compression crushes trabeculae and breaks the subchondral plate." },
          { t: 2.6, text: "Bleeding from the marrow forms a fracture haematoma." },
          { t: 4.0, text: "Inflammatory cells release signals that recruit bone-forming stem cells." },
          { t: 5.5, text: "A soft callus of cartilage and fibrous tissue bridges the fragments." },
          { t: 7.0, text: "Callus mineralises into woven bone; by about 3 months the fracture can take full load." },
          { t: 8.5, text: "Bone remodels along stress lines, but damaged joint cartilage does not regenerate." }
        ]
      }
    ]
  },

  meta: { lastReviewed: "2026-10", team: "LL4" }
};
